# Скачивает по одному открытому фото (CC0/PD/CC-BY, Openverse) на слово-ассоциацию. Автор и лицензия пишутся в data/photos.json и показываются в приложении.
import json,re,time,urllib.request,urllib.parse,os
Q={"bottleneck":"bottle neck","workflow":"assembly line","stakeholder":"business people meeting table","deliverable":"package delivery box","milestone":"milestone stone road","scope":"binoculars","scope creep":"ivy creeping wall","leverage":"lever crowbar","onboarding":"welcome aboard ship","churn":"butter churn","retention":"hand holding hand","pipeline":"oil pipeline","forecast":"weather forecast clouds","runway":"airport runway","headcount":"crowd of people","margin":"notebook page margin","overhead":"overhead power lines","benchmark":"park bench","scalable":"ladder climbing","cross-functional":"team puzzle pieces","alignment":"ducks in a row","buy-in":"handshake","ownership":"house keys","handoff":"relay race baton","escalate":"escalator","prioritize":"priority sign","delegate":"delegation hands","streamline":"bullet train","mitigate":"umbrella rain","iterate":"spiral staircase","validate":"approved stamp","implement":"tools hammer wrench","facilitate":"workshop whiteboard","coordinate":"orchestra conductor","negotiate":"business handshake","retain":"hands holding","acquire":"shopping cart","onboard":"boarding airplane","upsell":"stairs going up","renewal":"seedling spring","sla":"stopwatch","touchpoint":"touchscreen finger","pain point":"bandage","use case":"toolbox","adoption":"adoption dog shelter","health score":"stethoscope","success plan":"trophy","check-in":"hotel reception desk","deprecate":"old rusty computer","integration":"puzzle pieces","prompt":"teleprompter","hallucination":"desert mirage","fine-tuning":"guitar tuning pegs","dataset":"data center servers","annotation":"handwritten notes","benchmarking":"measuring tape","guardrails":"road guardrail","workaround":"detour sign","trade-off":"seesaw","bandwidth":"network cable","ramp up":"wheelchair ramp","deep dive":"scuba diver","takeaway":"takeaway coffee cup","low-hanging fruit":"apple tree low branch","north star":"north star night sky","on the same page":"two people reading book","moving forward":"walking forward road","heads-up":"warning sign","touch base":"baseball base","reach out":"reaching hand","follow up":"footprints sand","ballpark":"baseball stadium","commitment":"wedding rings","compliance":"rule book","due diligence":"magnifying glass documents","vendor":"street vendor","headcount ":"crowd","forecast ":"weather","churn ":"butter churn","bandwidth ":"cable","commitment ":"rings"}
words=[l.split(" | ")[0].strip().lower() for l in open("data/words.js",encoding="utf-8").read().split("\n") if l.count(" | ")==3]
out=json.load(open("data/photos.json",encoding="utf-8")) if os.path.exists("data/photos.json") else {}
for w in words:
    if w in out or w not in Q: continue
    slug=re.sub(r"[^a-z0-9]+","-",w).strip("-")
    try:
        u="https://api.openverse.org/v1/images/?"+urllib.parse.urlencode({"q":Q[w],"license":"cc0,pdm,by","page_size":5,"mature":"false"})
        d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"learning-app"}),timeout=30))
        for r in d.get("results",[]):
            try:
                req=urllib.request.Request(r["thumbnail"],headers={"User-Agent":"learning-app"});resp=urllib.request.urlopen(req,timeout=30);b=resp.read()
                if len(b)<3000 or len(b)>350000 or not (b[:3]==b"\xff\xd8\xff" or b[:4]==b"\x89PNG"): continue
                ext="jpg" if b[:2]==b"\xff\xd8" else "png";open(f"images/{slug}.{ext}","wb").write(b)
                out[w]={"f":f"{slug}.{ext}","by":(r.get("creator") or "unknown")[:40],"lic":r["license"].upper(),"src":r.get("foreign_landing_url","")};break
            except Exception: continue
    except Exception as ex: print("fail",w,str(ex)[:50])
    time.sleep(1.2)
json.dump(out,open("data/photos.json","w",encoding="utf-8"),ensure_ascii=False,indent=0)
print("photos",len(out),"of",len(words))
