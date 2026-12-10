// Игра: карта глав → глава (карточки, прыжки) → босс-интервью → дальше. Прогресс — localStorage. Звук: audio/<id>.mp3, иначе голос браузера.
const {topics:TOPS,cards:ALL}=buildAll();
const CORE=ALL.filter(c=>c.topic!=='gen').length;const CH=20,app=document.getElementById('app');
const h=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(36);};
const $=s=>app.querySelector(s),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
// главы
const chapters=[];TOPS.forEach(t=>{const cs=ALL.filter(c=>c.topic===t.id);for(let i=0;i<cs.length;i+=CH)chapters.push({topic:t,cards:cs.slice(i,i+CH),n:i/CH});});
chapters.forEach((c,i)=>{const b=BOSSES[c.topic.id]||BOSSES.gen;c.boss=b[c.n%b.length];c.i=i;});
let PH={};fetch('data/photos.json').then(r=>r.ok?r.json():{}).then(j=>PH=j).catch(()=>{});
let S=JSON.parse(localStorage.getItem('cl')||'{}');S.ch=S.ch||{};S.cur=S.cur||0;S.slow=S.slow||0;let save=()=>localStorage.setItem('cl',JSON.stringify(S));
// Прогресс под пользователя Telegram: CloudStorage (синхронизируется между устройствами) + localStorage как запас
const TG=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData?Telegram.WebApp:null,CS=TG&&TG.isVersionAtLeast&&TG.isVersionAtLeast('6.9')?TG.CloudStorage:null;
const _save=save;save=()=>{_save();try{if(CS){const{srs,clip,...r}=S;let j=JSON.stringify(Object.assign(r,{clip}));if(j.length>3900)j=JSON.stringify(r);CS.setItem('cl',j);}}catch(e){}};
if(CS)try{CS.getItem('cl',(err,v)=>{if(err||!v)return;try{const c=JSON.parse(v);const n=o=>Object.keys(o.ch||{}).length;if(n(c)>n(S)||(n(c)===n(S)&&(c.cur||0)>S.cur)){S=Object.assign({ch:{},cur:0,slow:0},c,{srs:S.srs});_save();if(app.querySelector('.map'))mapView();}}catch(e){}});}catch(e){}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
function homeScreen(){if(TG&&TG.addToHomeScreen){TG.addToHomeScreen();return;}alert('iPhone: в Safari нажми «Поделиться» → «На экран Домой».\nВ Telegram: меню ⋯ в приложении → «Добавить на главный экран».');}
const DOOD='<svg viewBox="0 0 44 50" width="42" height="48"><path d="M9 18Q9 4 23 4t14 14v16q0 8-8 8H17q-8 0-8-8z" fill="#9be15d" stroke="#1b1b1b" stroke-width="3" stroke-linejoin="round"/><path d="M10 26h26M10 33h26" stroke="#4a8a1f" stroke-width="2.5"/><rect x="30" y="13" width="13" height="9" rx="4.5" fill="#9be15d" stroke="#1b1b1b" stroke-width="3"/><circle cx="22" cy="15" r="5" fill="#fff" stroke="#1b1b1b" stroke-width="2.5"/><circle cx="24" cy="15.5" r="2.2" fill="#1b1b1b"/><path d="M15 42v5M27 42v5" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round"/></svg>';
const theme=(i,v)=>{document.body.className='t'+(i%7)+(v?' '+v:'');};
const doneN=()=>chapters.filter(c=>S.ch[c.i]).length;
// звук
const au=new Audio();let ok={};
let enVoice=null;const pickVoice=()=>{const v=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));enVoice=v.find(v=>/natural|aria|jenny|samantha|google us/i.test(v.name))||v[0];};
if('speechSynthesis' in window){speechSynthesis.onvoiceschanged=pickVoice;pickVoice();}
async function say(text){bgMusic.duck(true);try{await say0(text);}finally{bgMusic.duck(false);}}
async function say0(text){const id=h(text),r=S.slow?0.8:1;
 if(ok[id]!==false){try{au.pause();au.src=`audio/${id}.mp3`;au.playbackRate=r;await new Promise((res,rej)=>{au.onended=res;au.onerror=rej;au.play().catch(rej);});ok[id]=true;return;}catch(e){ok[id]=false;}}
 await new Promise(res=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(enVoice)u.voice=enVoice;u.lang='en-US';u.rate=.95*r;u.onend=u.onerror=res;speechSynthesis.speak(u);});}
const stop=()=>{au.pause();try{speechSynthesis.cancel()}catch(e){}};
// действия-теги
const ACT=[[/\b(hir\w*|recruit\w*|candidate|offer)\b/i,'найм'],[/\b(onboard\w*|kickoff|welcome)\b/i,'запуск'],[/\b(price\w*|pricing|discount\w*|invoice|budget\w*|salary|fee)\b/i,'деньги'],[/\b(metric\w*|churn|retention|revenue|forecast|numbers?|percent|KPI\w*|OKR\w*)\b/i,'цифры'],[/\b(automat\w*|workflow|process\w*|streamlin\w*|checklist|bottleneck)\b/i,'процесс'],[/\b(prompt|model|AI|API|webhook|LLM)\b/i,'AI'],[/\b(meeting|call|agenda|schedule)\b/i,'встреча'],[/\b(escalat\w*|issue|problem|deadline|risk\w*|mistake)\b/i,'риск'],[/\b(negotiat\w*|compensation|equity)\b/i,'переговоры'],[/\b(feedback|evaluat\w*|rate|rubric)\b/i,'оценка'],[/\b(project|milestone|scope|timeline|launch\w*|plan)\b/i,'проект']];
function mark(t){let out=esc(t),act=null;for(const [re,l] of ACT){const m=t.match(re);if(m){act=act||l;out=out.replace(new RegExp(m[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),x=>`<mark>${x}</mark>`);break;}}return{html:out,act};}
const AS={};ASSOC.trim().split('\n').forEach(l=>{const [w,a]=l.split(' | ');AS[w.toLowerCase()]=a;});
function assoc(c){if(c.as)return esc(c.as);const t=c.en.toLowerCase();const hits=Object.keys(AS).filter(w=>new RegExp('\\b'+w.replace(/[-]/g,'[- ]?')+'\\b').test(t)).slice(0,2);
 const scene=SCENES[c.topic]||[];let s=hits.map(w=>`<b>${w}</b> — ${AS[w]}`).join('<br>');if(!s)s=`Представь: ${(scene[1]||'').replace(/^./,x=>x.toLowerCase())}`;return s;}
// навигация
let ctx={};const wake=()=>{try{navigator.wakeLock&&navigator.wakeLock.request('screen')}catch(e){}};
function mapView(){stop();theme(Math.min(S.cur,chapters.length-1),'vmap');ctx.run=0;
 const nxt=Math.min(S.cur,chapters.length-1);
 app.innerHTML=`<div class="top"><span>${doneN()} / ${chapters.length} глав</span><span><button class="ic ${bgMusic.on?'on':''}" id="mu" title="Музыка">🎵</button> <button class="ic" id="hs" title="На главный экран">📲</button> <button class="ic" id="sl">${S.slow?'🐢':'🐇'}</button></span></div>
 <div class="title">Climb English</div><div class="sub">${CORE} фраз курса: от слов до переговоров. Поднимайся выше.</div>
 <div class="map">${chapters.map((c,i)=>{const d=S.ch[i],cur=i===nxt&&!d,lock=i>nxt&&!d;return(c.topic.id==='gen'&&c.n===0?'<div class="divider">Бонус: твои истории</div>':'')+`<div class="lv ${d?'done':''} ${cur?'cur':''} ${lock?'lock':''}" data-i="${i}">${d?'★'+d.s:i+1}<small>${(SCENES[c.topic.id]||[''])[0]}</small></div>`}).join('')}</div>
 <div class="bar" style="margin-top:18px">${dueList().length?`<button class="go" id="rev" style="flex-basis:100%">🔁 Повтор · ${dueList().length}</button>`:''}<button class="go" id="cont">Продолжить</button><button class="go alt" id="mar">🎧 Аудио</button><button class="go alt" id="clp">🎬 Клипы</button></div>`;
 $('#sl').onclick=()=>{S.slow^=1;save();mapView();};$('#hs').onclick=homeScreen;$('#mu').onclick=async()=>{S.music=bgMusic.on?0:1;save();await bgMusic.toggle();mapView();};
 $('#cont').onclick=()=>intro(nxt);$('#mar').onclick=()=>marathon(nxt);$('#clp').onclick=clipsView;if($('#rev'))$('#rev').onclick=review;
 app.querySelectorAll('.lv').forEach(e=>{if(!e.classList.contains('lock'))e.onclick=()=>intro(+e.dataset.i);});}
// разминка: вспомнить 3 фразы из пройденного (перевод → скажи по-английски → проверь)
function warmup(i,done){const pool=chapters.slice(0,i).filter(c=>S.ch[c.i]).flatMap(c=>c.cards);if(pool.length<3)return done();const pick=pool.sort(()=>Math.random()-.5).slice(0,3);let n=0;
 const step=()=>{if(n>=pick.length)return done();const k=pick[n];app.innerHTML=`<div class="top"><button class="ic" id="back">☰</button><span>🧠 Разминка ${n+1}/3</span><span></span></div><div class="stage"><div class="tags"><span class="tag act">вспомни</span></div><div class="ru" style="font-size:24px;color:var(--ink)">${esc(k.ru)}</div><div class="sub">Скажи это по-английски вслух.</div><div class="en" id="a" hidden>${esc(k.en)}</div></div><div class="bar"><button class="go alt" id="sh">Показать</button><button class="go" id="nx" hidden>Дальше</button></div>`;
  $('#back').onclick=mapView;$('#sh').onclick=()=>{$('#a').hidden=false;$('#sh').hidden=true;$('#nx').hidden=false;say(k.en);};$('#nx').onclick=()=>{n++;step();};};step();}
// повторы по расписанию (1, 3, 7, 21, 45 дней): «вспомни и скажи» и диктант
const INT=[1,3,7,21,45],DAYMS=864e5;
function addSrs(k){S.srs=S.srs||{};if(!S.srs[k.id]){S.srs[k.id]={b:0,due:Date.now()+DAYMS};save();}}
function dueList(){const t=Date.now();return S.srs?ALL.filter(c=>S.srs[c.id]&&S.srs[c.id].due<=t):[];}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=[...Array(a.length+1)].map((_,i)=>[i,...Array(b.length).fill(0)]);for(let j=1;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length];}
function review(){stop();const q=dueList().sort(()=>Math.random()-.5).slice(0,10);if(!q.length)return mapView();let i=0,good=0;const total=q.length;
 const grade=(k,ok)=>{const s=S.srs[k.id];if(ok){s.b=Math.min(s.b+1,INT.length-1);good++;}else{s.b=0;if(!k.retry){k.retry=1;q.push(k);}}s.due=Date.now()+INT[s.b]*DAYMS;save();i++;step();};
 const hd=()=>`<div class="top"><button class="ic" id="back">☰</button><span>🔁 ${Math.min(i+1,total)} / ${total}</span><span></span></div>`;
 function step(){if(i>=q.length){q.forEach(k=>delete k.retry);app.innerHTML=hd()+`<div class="stage"><div class="big">🔁</div><div class="title" style="text-align:center">Готово</div><div class="sub" style="text-align:center">Вспомнил ${good} из ${total}. Забытое вернётся завтра, остальное — через несколько дней.</div></div><div class="bar"><button class="go" id="ok2">На карту</button></div>`;$('#back').onclick=$('#ok2').onclick=mapView;return;}
  const k=q[i],dict=!k.ex&&k.en.split(' ').length<=9&&Math.random()<.5;
  if(!dict){app.innerHTML=hd()+`<div class="stage"><div class="tags"><span class="tag act">вспомни и скажи</span></div><div class="en">${esc(k.ru)}</div><div class="sub">Скажи по-английски вслух, потом проверь себя.</div><div id="ans" hidden><div class="en">${esc(k.en)}</div></div></div><div class="bar"><button class="go alt" id="sh">Показать</button><button class="go alt" id="bad" hidden>Не вспомнил</button><button class="go" id="gd" hidden>Вспомнил</button></div>`;
   $('#back').onclick=mapView;$('#sh').onclick=()=>{$('#ans').hidden=false;$('#sh').hidden=true;$('#bad').hidden=false;$('#gd').hidden=false;say(k.en);};$('#bad').onclick=()=>grade(k,false);$('#gd').onclick=()=>grade(k,true);}
  else{app.innerHTML=hd()+`<div class="stage"><div class="tags"><span class="tag act">диктант</span></div><div class="sub">Послушай и напечатай, что услышал.</div><div class="bar" style="justify-content:flex-start"><button class="ic" id="hear">🔊</button></div><input class="inp" id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div id="res" class="note" hidden></div></div><div class="bar"><button class="go" id="chk">Проверить</button><button class="go" id="nx" hidden>Дальше</button></div>`;
   $('#back').onclick=mapView;$('#hear').onclick=()=>say(k.en);say(k.en);let ok=false;
   $('#chk').onclick=()=>{const a=norm($('#in').value),b=norm(k.en);ok=a===b||(a.length>3&&lev(a,b)<=Math.max(1,Math.floor(b.length/14)));$('#res').hidden=false;$('#res').innerHTML=(ok?'✅ ':'❌ ')+'<b>'+esc(k.en)+'</b><br><small>'+esc(k.ru)+'</small>';$('#chk').hidden=true;$('#nx').hidden=false;};$('#nx').onclick=()=>grade(k,ok);}}
 step();}
// клипы: 5 авторских + сотни автоматических (по реальным субтитрам, задание «какое слово пропущено»)
const TAGN={bizops:'BizOps',csm:'CSM',ai:'AI',nego:'Переговоры',interview:'Интервью',up:'С руководством',metrics:'Метрики',short:'Shorts'};
CLIPS.forEach(c=>c.g=c.role==='CSM'?'csm':'bizops');
let C2=null,cf='all',cpage=1;
async function loadC2(){if(C2)return C2;try{C2=await (await fetch('data/clips2.json')).json();}catch(e){C2=[];}
 C2.forEach(c=>{c.role=TAGN[c.g]||c.g;c.src='YouTube'+(c.sh?' Shorts':'');c.q=c.q.map(x=>({q:'Какое слово пропущено?  «… '+x.c+' …»',a:x.a,r:x.r}));});return C2;}
const ckey=c=>C2&&C2.includes(c)?c.id+':'+c.s:c.id;
async function clipsView(){stop();S.clip=S.clip||{};await loadC2();
 const all=[...CLIPS,...C2],list=all.filter(c=>cf==='all'||c.g===cf);const shown=list.slice(0,cpage*30);
 const done=all.filter(c=>S.clip[ckey(c)]).length;
 app.innerHTML=`<div class="top"><button class="ic" id="back">☰</button><span>🎬 ${done} / ${all.length}</span><button class="ic" id="rnd" title="Случайный">🎲</button></div><div class="title">Клипы</div><div class="sub">Смотри отрезок, потом выбирай слово, которое прозвучало. ${all.length} отрезков, в том числе Shorts.</div>
 <div class="tags" style="margin:10px 0">${['all',...Object.keys(TAGN).filter(g=>all.some(c=>c.g===g))].map(g=>`<button class="tag ${cf===g?'act':''}" data-g="${g}">${g==='all'?'Все':TAGN[g]}</button>`).join('')}</div>
 <div id="cl">${shown.map((c,i)=>`<button class="opt" data-i="${i}"><b>${esc(c.t)}</b><br><small>${c.role} · ${c.sh?'Shorts · ':''}${Math.round(c.e-c.s)} сек · ${S.clip[ckey(c)]?'★'.repeat(S.clip[ckey(c)]):'новый'}</small></button>`).join('')}${list.length>shown.length?'<button class="go alt" id="more" style="width:100%;margin-top:8px">Ещё</button>':''}</div>`;
 $('#back').onclick=mapView;$('#rnd').onclick=()=>{const fresh=list.filter(c=>!S.clip[ckey(c)]);const pool=fresh.length?fresh:list;clip(pool[Math.floor(Math.random()*pool.length)]);};
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{cf=b.dataset.g;cpage=1;clipsView();});
 app.querySelectorAll('#cl .opt').forEach(b=>b.onclick=()=>clip(shown[+b.dataset.i]));const m=$('#more');if(m)m.onclick=()=>{cpage++;clipsView();};}
function clip(c){let n=0,wrong=0;app.innerHTML=`<div class="top"><button class="ic" id="back">←</button><span>${esc(c.t.slice(0,34))}</span><span></span></div><div class="stage"><div class="tags"><span class="tag act">${c.role}</span><span class="tag">${c.src}</span></div><div style="position:relative;padding-top:${c.sh?'100':'56.25'}%;${c.sh?'max-width:260px;margin:0 auto;width:100%':''}"><iframe style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:14px" src="https://www.youtube.com/embed/${c.id}?start=${c.s}&end=${c.e}&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=en&origin=${encodeURIComponent(location.origin)}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div class="sub">Смотри с английскими субтитрами, потом отвечай.</div><a class="go alt" id="yt" style="flex:none;min-width:0;display:flex;align-items:center;justify-content:center;text-decoration:none;height:44px;font-size:16px" href="https://www.youtube.com/watch?v=${c.id}&t=${c.s}s" target="_blank" rel="noopener">▶ Не играет? Открыть на YouTube</a></div><div class="bar"><button class="go" id="ans">Отвечать →</button></div>`;
 $('#back').onclick=clipsView;$('#ans').onclick=()=>q();$('#yt').onclick=e=>{const W=window.Telegram&&Telegram.WebApp;if(W&&W.initData){e.preventDefault();W.openLink($('#yt').href);}};
 function q(){if(n>=c.q.length){const st=wrong===0?3:wrong<=2?2:1;S.clip[ckey(c)]=Math.max(st,S.clip[ckey(c)]||0);save();app.innerHTML=`<div class="top"><button class="ic" id="back">←</button><span>${esc(c.t.slice(0,34))}</span><span></span></div><div class="stage"><div class="big">${'★'.repeat(st)}</div>${c.key?`<div class="tags"><span class="tag act">фраза клипа</span></div><div class="en">${esc(c.key)}</div><div class="ru">${esc(c.keyRu)}</div><div class="sub">Повтори вслух три раза.</div>`:'<div class="sub" style="text-align:center">Отрезок пройден.</div>'}</div><div class="bar">${c.key?'<button class="ic" id="hear">🔊</button>':''}<button class="go alt" id="done">К клипам</button><button class="go" id="nxc">Ещё клип</button></div>`;$('#back').onclick=$('#done').onclick=clipsView;if(c.key){$('#hear').onclick=()=>say(c.key);say(c.key);}$('#nxc').onclick=()=>$('#rndx')||(()=>{const all=[...CLIPS,...C2].filter(x=>(cf==='all'||x.g===cf)&&!S.clip[ckey(x)]);const pool=all.length?all:[...CLIPS,...C2];clip(pool[Math.floor(Math.random()*pool.length)]);})();return;}
  const k=c.q[n],opts=k.a.map((t,j)=>({t,g:j===0})).sort(()=>Math.random()-.5);app.innerHTML=`<div class="top"><button class="ic" id="back">←</button><span>Вопрос ${n+1}/${c.q.length}</span><span></span></div><div class="stage"><div class="bubble">${esc(k.q)}</div><div id="o">${opts.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o.t)}</button>`).join('')}</div><div class="note" id="rn" hidden></div></div><div class="bar"><button class="ic" id="rw">↺</button><button class="go" id="nx" hidden>Дальше</button></div>`;
  $('#back').onclick=clipsView;$('#rw').onclick=()=>clip(c);app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.j];if(o.g){b.classList.add('good');app.querySelectorAll('.opt').forEach(x=>x.onclick=null);if(k.r){$('#rn').hidden=false;$('#rn').innerHTML='<b>'+esc(o.t)+'</b> — '+esc(k.r);}say(o.t);$('#nx').hidden=false;$('#nx').onclick=()=>{n++;q();};}else{b.classList.add('bad');wrong++;b.onclick=null;}});}}
// задания главы: подбери по смыслу ×3, соедини пары ×5
function tasks(){const c=chapters[ctx.i];pickRound(c,0,()=>matchRound(c,boss));}
function pickRound(c,n,done){if(n>=3)return done();const k=c.cards[Math.floor(Math.random()*c.cards.length)],rev=n%2===1;
 const opts=[k,...c.cards.filter(x=>x!==k).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
 app.innerHTML=head(c,c.cards.length)+`<div class="stage"><div class="tags"><span class="tag act">подбери по смыслу ${n+1}/3</span></div><div class="bubble">${esc(rev?k.en:k.ru)}</div><div id="o">${opts.map((o,j)=>`<button class="opt" data-j="${j}">${esc(rev?o.ru:o.en)}</button>`).join('')}</div></div>`;wireHead();if(rev)say(k.en);
 app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.j];if(o===k){b.classList.add('good');app.querySelectorAll('.opt').forEach(x=>x.onclick=null);if(!rev)say(k.en);setTimeout(()=>pickRound(c,n+1,done),rev?600:1300);}else{b.classList.add('bad');b.onclick=null;}});}
function matchRound(c,done){const pick=c.cards.filter(x=>x.en.length<=64).sort(()=>Math.random()-.5).slice(0,5),L=pick.slice().sort(()=>Math.random()-.5),R=pick.slice().sort(()=>Math.random()-.5);let sel=null,left=pick.length;if(!pick.length)return done();
 app.innerHTML=head(c,c.cards.length)+`<div class="stage"><div class="tags"><span class="tag act">соедини пары</span></div><div class="sub">Нажми английское, затем его значение.</div><div class="mcol"><div>${L.map((k,i)=>`<button class="opt m" data-s="L" data-i="${i}">${esc(k.en)}</button>`).join('')}</div><div>${R.map((k,i)=>`<button class="opt m" data-s="R" data-i="${i}">${esc(k.ru)}</button>`).join('')}</div></div></div>`;wireHead();
 app.querySelectorAll('.opt.m').forEach(b=>b.onclick=()=>{if(b.classList.contains('good'))return;const i=+b.dataset.i;
  if(b.dataset.s==='L'){app.querySelectorAll('.opt.m[data-s=L]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel={k:L[i],b};say(L[i].en);}
  else if(sel){if(R[i]===sel.k){b.classList.add('good');sel.b.classList.remove('sel');sel.b.classList.add('good');sel=null;if(--left===0)setTimeout(done,800);}else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500);}}});}

function track(n,pos,bossDone){return`<div class="track" style="--n:${n+1}">${Array.from({length:n+1},(_,i)=>`<div class="plat ${i<pos?'done':''} ${i===n?'boss':''}" style="left:calc(${i}*100%/${n+1})"></div>`).join('')}<div class="dood" id="dd" style="left:calc(${pos}*100%/${n+1} + 4px)">${DOOD}</div></div>`;}
function head(c,pos){theme(c.i);return`<div class="top"><button class="ic" id="back">☰</button><span>${c.topic.icon||''} ${c.topic.title}</span><button class="ic" id="sl">${S.slow?'🐢':'🐇'}</button></div>`+track(c.cards.length,pos);}
function wireHead(){$('#back').onclick=mapView;$('#sl').onclick=()=>{S.slow^=1;save();$('#sl').textContent=S.slow?'🐢':'🐇';};}
function intro(i,skipW){stop();if(!skipW&&i>0&&!S.ch[i])return warmup(i,()=>intro(i,1));const c=chapters[i],sc=SCENES[c.topic.id]||['',''];ctx={i,pos:0,skips:0};
 app.innerHTML=head(c,0)+`<div class="stage"><div class="tags"><span class="tag">Глава ${i+1}</span><span class="tag act">${sc[0]}</span></div><div>${sceneSVG(topicScene(c.topic.id))}</div><div class="title">${c.topic.title}</div><div class="sub">${sc[1]}</div><div class="sub">${c.cards.length} шагов + интервью-босс</div></div><div class="bar"><button class="go" id="start">Поехали</button></div>`;wireHead();$('#start').onclick=()=>card();}
function card(){const c=chapters[ctx.i],k=c.cards[ctx.pos];const m=mark(k.en);const sc=(SCENES[c.topic.id]||[])[0];ctx.help=0;
 app.innerHTML=head(c,ctx.pos)+`<div class="stage"><div class="tags"><span class="tag">${c.topic.icon||""} ${sc}</span>${m.act?`<span class="tag act">${m.act}</span>`:''}</div>
 <div>${PH[k.en.toLowerCase()]?`<div class="photo"><img src="images/${PH[k.en.toLowerCase()].f}" alt="" loading="lazy"><small>Фото: ${esc(PH[k.en.toLowerCase()].by)} · ${PH[k.en.toLowerCase()].lic}</small></div>`:sceneSVG(pickScene(k))}</div><div class="en">${m.html}</div>${k.ex?`<div class="ex">${esc(k.ex)}</div>`:''}<div class="ru" id="ru"></div><div class="note" id="as" hidden></div></div>
 <div class="bar"><button class="ic" id="hear">🔊</button><button class="ic" id="hp">?</button><button class="ic" id="ass">💡</button><button class="ic" id="rec">🎙</button><button class="ic" id="skip">⏭</button><button class="go" id="ok">Повторил ✓</button></div>`;wireHead();
 const sayCard=async()=>{await say(k.en);if(k.ex)await say(k.ex);};$('#hear').onclick=sayCard;$('#hp').onclick=()=>{$('#ru').innerHTML=esc(k.ru)+(k.exRu?'<br><small>'+esc(k.exRu)+'</small>':'');};
 $('#ass').onclick=()=>{const a=$('#as');a.innerHTML='💡 '+assoc(k);a.hidden=!a.hidden;};
 $('#skip').onclick=()=>{ctx.skips++;adv();};$('#rec').onclick=record;$('#ok').onclick=()=>{addSrs(k);adv();};sayCard();}
let mr,mine;async function record(){const b=$('#rec');if(mr&&mr.state==='recording'){mr.stop();return;}if(mine){mine.play();mine=null;b.textContent='🎙';return;}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});mr=new MediaRecorder(st);const ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());mine=new Audio(URL.createObjectURL(new Blob(ch,{type:mr.mimeType})));b.textContent='▶';};mr.start();b.textContent='⏹';}catch(e){alert('Нет доступа к микрофону');}}
function adv(){const c=chapters[ctx.i];ctx.pos++;const dd=$('#dd');if(dd)dd.classList.add('jump');try{TG&&TG.HapticFeedback&&TG.HapticFeedback.impactOccurred('light');}catch(e){}
 setTimeout(()=>{ctx.pos>=c.cards.length?tasks():card();},260);}
function boss(){const c=chapters[ctx.i],b=c.boss;ctx.tries=0;const opts=b.a.map((t,i)=>({t,g:i===0})).sort(()=>Math.random()-.5);
 app.innerHTML=head(c,c.cards.length)+`<div class="stage"><div class="tags"><span class="tag act">босс · интервью</span></div><div>${sceneSVG("mic")}</div><div class="bubble">🎤 ${esc(b.q)}</div><div class="sub">Выбери лучший ответ и повтори его вслух.</div><div id="o">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join('')}</div><div class="note" id="w" hidden></div></div><div class="bar"><button class="ic" id="hear">🔊</button><button class="go" id="nx" hidden>Дальше</button></div>`;wireHead();
 $('#hear').onclick=()=>say(b.q);say(b.q);
 app.querySelectorAll('.opt').forEach(e=>e.onclick=()=>{const o=opts[+e.dataset.i];say(o.t);
  if(o.g){e.classList.add('good');ctx.tries++;const stars=ctx.tries===1?3:ctx.tries===2?2:1;$('#w').hidden=false;$('#w').innerHTML='🎯 <b>Чего хотят:</b> '+b.w+`<br>Звёзд: ${'★'.repeat(stars)}`;app.querySelectorAll('.opt').forEach(x=>x.onclick=null);
   const old=S.ch[ctx.i];S.ch[ctx.i]={s:Math.max(stars,old?old.s:0)};if(ctx.i>=S.cur)S.cur=ctx.i+1;save();$('#nx').hidden=false;$('#nx').onclick=()=>ctx.i+1<chapters.length?intro(ctx.i+1):mapView();}
  else{e.classList.add('bad');ctx.tries++;e.onclick=null;}});}
// аудио-марафон: подряд по всем главам, английский 2 раза с паузой на повтор
function marathon(from){stop();const run=ctx.run=Date.now();const list=chapters.slice(from).flatMap(c=>c.cards);wake();
 app.innerHTML=`<div class="top"><button class="ic" id="back">☰</button><span>🎧 Аудио-режим</span><span></span></div><div class="stage"><div class="en" id="en">…</div><div class="ru" id="ru"></div><div class="sub" id="st"></div></div><div class="bar"><button class="go alt" id="st2">Стоп</button></div>`;
 $('#back').onclick=$('#st2').onclick=()=>{ctx.run=0;stop();mapView();};
 (async()=>{const t0=Date.now();for(let n=0;n<list.length&&ctx.run===run;n++){const k=list[n];$('#en').textContent=k.en;$('#ru').textContent=k.ru;
  for(let r=0;r<2&&ctx.run===run;r++){await say(k.en);await new Promise(z=>setTimeout(z,Math.max(1500,k.en.length*80)));}
  const m=Math.round((Date.now()-t0)/60000);const st=$('#st');if(st)st.textContent=`${n+1}/${list.length} · ${Math.floor(m/60)} ч ${m%60} мин`;}})();}
if(TG){TG.ready();TG.expand();}
mapView();
// фоновая музыка: включается первым касанием (браузеры требуют жест), если не выключена в настройках
let musicTried=0;addEventListener('pointerdown',()=>{if(!musicTried&&S.music!==0&&!bgMusic.on){musicTried=1;bgMusic.toggle(true).then(()=>{if(app.querySelector('#mu'))mapView();});}},{once:false});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&bgMusic.on)bgMusic.resume&&bgMusic.resume();});
