# Строит data/clips2.json: отрезки видео по реальным субтитрам + задания «какое слово пропущено». Видео не скачиваются.
import json,re,random,time,urllib.request,urllib.parse,sys
from youtube_transcript_api import YouTubeTranscriptApi
random.seed(7)
ids=json.load(open("tools_clips_ids.json"))
# словарь терминов: из words.js + дополнительные
terms={}
for l in open("data/words.js",encoding="utf-8").read().split("\n"):
    p=[x.strip() for x in l.split(" | ")]
    if len(p)==4 and re.match(r"^[A-Za-z][A-Za-z \-']*$",p[0]): terms[p[0].lower()]=p[1]
extra="""kpi|ключевой показатель|okr|цели и ключевые результаты|roi|возврат инвестиций|crm|система учёта клиентов|saas|софт по подписке|nps|индекс лояльности|csat|удовлетворённость клиентов|arr|годовая повторяющаяся выручка|mrr|месячная повторяющаяся выручка|lifetime value|пожизненная ценность клиента|roadmap|дорожная карта|backlog|список задач|sprint|короткий цикл работы|playbook|свод правил действий|discovery call|разведочный звонок|value proposition|ценностное предложение|counteroffer|встречное предложение|anchoring|якорение|concession|уступка|batna|лучшая альтернатива переговорам|win-win|выгодно обеим сторонам|deadlock|тупик|compromise|компромисс|rlhf|обучение по обратной связи людей|labeling|разметка|accuracy|точность|bias|предвзятость|evaluation|оценка|time to value|время до ценности|champion|внутренний сторонник|executive sponsor|спонсор из руководства|accountability|подотчётность|transparency|прозрачность|prioritization|приоритизация|scalability|масштабируемость|efficiency|эффективность|productivity|продуктивность|collaboration|сотрудничество|mentorship|наставничество|stakeholders|заинтересованные стороны|retention rate|показатель удержания|churn rate|показатель оттока|cross-sell|перекрёстная продажа|escalation|эскалация|handoff|передача|negotiation|переговоры|leverage|рычаг влияния|expectations|ожидания|feedback|обратная связь|onboarding|ввод в работу|renewals|продления|pipeline|воронка|forecast|прогноз|workflow|рабочий процесс|framework|структура подхода|bottleneck|узкое место|milestone|веха|deliverables|результаты работы|bandwidth|свободный ресурс|ownership|ответственность|alignment|согласованность|buy-in|принятие идеи""".split("|")
for i in range(0,len(extra),2): terms.setdefault(extra[i].strip().lower(),extra[i+1].strip())
tl=sorted(terms,key=len,reverse=True)
pat=re.compile(r"\b("+"|".join(re.escape(t) for t in tl)+r")\b",re.I)
def clean(s): return re.sub(r"\s+"," ",re.sub(r"\[.*?\]|>>","",s.replace("\n"," "))).strip()
def windows(segs,short):
    out=[];i=0
    while i<len(segs):
        j=i;
        while j<len(segs) and segs[j]["s"]+segs[j]["d"]-segs[i]["s"]<(60 if short else 55): j+=1
        if segs[min(j,len(segs)-1)]["s"]-segs[i]["s"]>=(18 if short else 40) or short:
            text=" ".join(clean(x["t"]) for x in segs[i:j])
            out.append((segs[i]["s"],segs[j-1]["s"]+segs[j-1]["d"],text))
        i=j+1 if not short else len(segs)
    return out
def questions(text):
    words=text.split();found=[]
    for m in pat.finditer(text):
        t=m.group(1).lower()
        if t not in [f[0] for f in found]: found.append((t,m.start()))
    qs=[]
    for t,pos in found[:3]:
        pre=text[:pos].split()[-12:];post=text[pos+len(t):].split()[:7]
        ctx=" ".join(pre)+" _____ "+" ".join(post)
        d=random.sample([x for x in terms if x!=t and abs(len(x)-len(t))<9] or [x for x in terms if x!=t],3)
        a=[t]+d
        qs.append({"c":ctx.strip(),"a":a,"r":terms[t]})
    return qs,len(found)
import os
res=json.load(open('data/clips2.json',encoding='utf-8')) if os.path.exists('data/clips2.json') else []
have={r['id'] for r in res};log=[];blocked=False
for tag,lst in ids.items():
    for vid in lst:
        if blocked or vid in have: continue
        try:
            e=urllib.request.urlopen("https://www.youtube.com/oembed?format=json&url="+urllib.parse.quote("https://www.youtube.com/watch?v="+vid),timeout=15)
            meta=json.load(e)
        except Exception as ex: log.append((vid,"noembed"));continue
        try: t=YouTubeTranscriptApi().fetch(vid,languages=["en","en-US","en-GB"])
        except Exception as ex:
            if type(ex).__name__ in ('IpBlocked','RequestBlocked'): print('YouTube блокирует запросы: запусти позже'); blocked=True; continue
            log.append((vid,'notr'));time.sleep(.5);continue
        segs=[{"s":x.start,"d":x.duration,"t":x.text} for x in t]
        short=tag=="short" or (segs and segs[-1]["s"]<75)
        ws=windows(segs,short);scored=[]
        for s,e2,txt in ws:
            qs,n=questions(txt)
            if qs: scored.append((n,s,e2,qs))
        scored.sort(key=lambda x:-x[0]);picked=[]
        for n,s,e2,qs in scored:
            if all(abs(s-p[1])>70 for p in picked): picked.append((n,s,e2,qs))
            if len(picked)>=(1 if short else 4): break
        for n,s,e2,qs in picked:
            res.append({"id":vid,"s":int(s),"e":int(e2)+2,"t":meta.get("title","")[:80],"g":tag,"sh":1 if short else 0,"q":qs})
        log.append((vid,len(picked)));time.sleep(2)
json.dump(res,open("data/clips2.json","w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
from collections import Counter
print("clips",len(res),"videos",len({r['id'] for r in res}),"by tag",dict(Counter(r['g'] for r in res)),"fail",[l for l in log if l[1] in("noembed","notr")][:40])
