// Игра: карта глав → глава (карточки, прыжки) → босс-интервью → дальше. Прогресс — localStorage. Звук: audio/<id>.mp3, иначе голос браузера.
const {topics:TOPS,cards:ALL}=buildAll();
const CORE=ALL.filter(c=>c.topic!=='gen').length;const CH=20,app=document.getElementById('app');
const h=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(36);};
const $=s=>app.querySelector(s),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
// главы
const chapters=[];TOPS.forEach(t=>{const cs=ALL.filter(c=>c.topic===t.id);for(let i=0;i<cs.length;i+=CH)chapters.push({topic:t,cards:cs.slice(i,i+CH),n:i/CH});});
chapters.forEach((c,i)=>{const b=BOSSES[c.topic.id]||BOSSES.gen;c.boss=b[c.n%b.length];c.i=i;});
let S=JSON.parse(localStorage.getItem('cl')||'{}');S.ch=S.ch||{};S.cur=S.cur||0;S.slow=S.slow||0;let save=()=>localStorage.setItem('cl',JSON.stringify(S));
// Прогресс под пользователя Telegram: CloudStorage (синхронизируется между устройствами) + localStorage как запас
const TG=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData?Telegram.WebApp:null,CS=TG&&TG.isVersionAtLeast&&TG.isVersionAtLeast('6.9')?TG.CloudStorage:null;
const _save=save;save=()=>{_save();try{CS&&CS.setItem('cl',JSON.stringify(S));}catch(e){}};
if(CS)try{CS.getItem('cl',(err,v)=>{if(err||!v)return;try{const c=JSON.parse(v);const n=o=>Object.keys(o.ch||{}).length;if(n(c)>n(S)||(n(c)===n(S)&&(c.cur||0)>S.cur)){S=Object.assign({ch:{},cur:0,slow:0},c);_save();if(app.querySelector('.map'))mapView();}}catch(e){}});}catch(e){}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
function homeScreen(){if(TG&&TG.addToHomeScreen){TG.addToHomeScreen();return;}alert('iPhone: в Safari нажми «Поделиться» → «На экран Домой».\nВ Telegram: меню ⋯ в приложении → «Добавить на главный экран».');}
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
function mapView(){stop();ctx.run=0;
 const nxt=Math.min(S.cur,chapters.length-1);
 app.innerHTML=`<div class="top"><span>${doneN()} / ${chapters.length} глав</span><span><button class="ic ${bgMusic.on?'on':''}" id="mu" title="Музыка">🎵</button> <button class="ic" id="hs" title="На главный экран">📲</button> <button class="ic" id="sl">${S.slow?'🐢':'🐇'}</button></span></div>
 <div class="title">Climb English</div><div class="sub">${CORE} фраз курса: от слов до переговоров. Поднимайся выше.</div>
 <div class="map">${chapters.map((c,i)=>{const d=S.ch[i],cur=i===nxt&&!d,lock=i>nxt&&!d;return(c.topic.id==='gen'&&c.n===0?'<div class="divider">Бонус: твои истории</div>':'')+`<div class="lv ${d?'done':''} ${cur?'cur':''} ${lock?'lock':''}" data-i="${i}">${d?'★'+d.s:i+1}<small>${(SCENES[c.topic.id]||[''])[0]}</small></div>`}).join('')}</div>
 <div class="bar" style="margin-top:18px"><button class="go" id="cont">Продолжить</button><button class="go alt" id="mar">🎧 Аудио</button><button class="go alt" id="clp">🎬 Клипы</button></div>`;
 $('#sl').onclick=()=>{S.slow^=1;save();mapView();};$('#hs').onclick=homeScreen;$('#mu').onclick=async()=>{await bgMusic.toggle();mapView();};
 $('#cont').onclick=()=>intro(nxt);$('#mar').onclick=()=>marathon(nxt);$('#clp').onclick=clipsView;
 app.querySelectorAll('.lv').forEach(e=>{if(!e.classList.contains('lock'))e.onclick=()=>intro(+e.dataset.i);});}
// разминка: вспомнить 3 фразы из пройденного (перевод → скажи по-английски → проверь)
function warmup(i,done){const pool=chapters.slice(0,i).filter(c=>S.ch[c.i]).flatMap(c=>c.cards);if(pool.length<3)return done();const pick=pool.sort(()=>Math.random()-.5).slice(0,3);let n=0;
 const step=()=>{if(n>=pick.length)return done();const k=pick[n];app.innerHTML=`<div class="top"><button class="ic" id="back">☰</button><span>🧠 Разминка ${n+1}/3</span><span></span></div><div class="stage"><div class="tags"><span class="tag act">вспомни</span></div><div class="ru" style="font-size:24px;color:var(--ink)">${esc(k.ru)}</div><div class="sub">Скажи это по-английски вслух.</div><div class="en" id="a" hidden>${esc(k.en)}</div></div><div class="bar"><button class="go alt" id="sh">Показать</button><button class="go" id="nx" hidden>Дальше</button></div>`;
  $('#back').onclick=mapView;$('#sh').onclick=()=>{$('#a').hidden=false;$('#sh').hidden=true;$('#nx').hidden=false;say(k.en);};$('#nx').onclick=()=>{n++;step();};};step();}
// клипы
function clipsView(){stop();S.clip=S.clip||{};app.innerHTML=`<div class="top"><button class="ic" id="back">☰</button><span>🎬 Клипы</span><span></span></div><div class="title">Смотри и отвечай</div><div class="sub">Короткие отрывки реальных интервью. Посмотри и ответь, что было сказано.</div><div id="cl">${CLIPS.map((c,i)=>`<button class="opt" data-i="${i}"><b>${c.t}</b><br><small>${c.role} · ${Math.round((c.e-c.s))} сек · ${S.clip[c.id]?'★'.repeat(S.clip[c.id]):'новый'}</small></button>`).join('')}</div>`;$('#back').onclick=mapView;app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>clip(+b.dataset.i));}
function clip(i){const c=CLIPS[i];let n=0,wrong=0;app.innerHTML=`<div class="top"><button class="ic" id="back">←</button><span>${c.t}</span><span></span></div><div class="stage"><div class="tags"><span class="tag act">${c.role}</span><span class="tag">${c.src}</span></div><div style="position:relative;padding-top:56.25%"><iframe style="position:absolute;inset:0;width:100%;height:100%;border:2px solid var(--ink);border-radius:14px" src="https://www.youtube.com/embed/${c.id}?start=${c.s}&end=${c.e}&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=en" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><div class="sub">Смотри с субтитрами, потом отвечай.</div></div><div class="bar"><button class="go" id="ans">Отвечать →</button></div>`;
 $('#back').onclick=clipsView;$('#ans').onclick=()=>q();
 function q(){if(n>=c.q.length){const st=wrong===0?3:wrong<=2?2:1;S.clip[c.id]=Math.max(st,S.clip[c.id]||0);save();app.innerHTML=`<div class="top"><button class="ic" id="back">←</button><span>${c.t}</span><span></span></div><div class="stage"><div class="big">${'★'.repeat(st)}</div><div class="tags"><span class="tag act">фраза клипа</span></div><div class="en">${esc(c.key)}</div><div class="ru">${esc(c.keyRu)}</div><div class="sub">Повтори вслух три раза.</div></div><div class="bar"><button class="ic" id="hear">🔊</button><button class="go" id="done">К клипам</button></div>`;$('#back').onclick=$('#done').onclick=clipsView;$('#hear').onclick=()=>say(c.key);say(c.key);return;}
  const k=c.q[n],opts=k.a.map((t,j)=>({t,g:j===0})).sort(()=>Math.random()-.5);app.innerHTML=`<div class="top"><button class="ic" id="back">←</button><span>Вопрос ${n+1}/${c.q.length}</span><span></span></div><div class="stage"><div class="bubble">${esc(k.q)}</div><div id="o">${opts.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o.t)}</button>`).join('')}</div></div><div class="bar"><button class="ic" id="rw">↺ Ещё раз</button><button class="go" id="nx" hidden>Дальше</button></div>`;
  $('#back').onclick=clipsView;$('#rw').onclick=()=>clip(i);app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.j];if(o.g){b.classList.add('good');app.querySelectorAll('.opt').forEach(x=>x.onclick=null);$('#nx').hidden=false;$('#nx').onclick=()=>{n++;q();};}else{b.classList.add('bad');wrong++;b.onclick=null;}});}}

function track(n,pos,bossDone){return`<div class="track" style="--n:${n+1}">${Array.from({length:n+1},(_,i)=>`<div class="plat ${i<pos?'done':''} ${i===n?'boss':''}" style="left:calc(${i}*100%/${n+1})"></div>`).join('')}<div class="dood" id="dd" style="left:calc(${pos}*100%/${n+1} + 4px)"><i></i><b></b></div></div>`;}
function head(c,pos){return`<div class="top"><button class="ic" id="back">☰</button><span>${c.topic.icon||''} ${c.topic.title}</span><button class="ic" id="sl">${S.slow?'🐢':'🐇'}</button></div>`+track(c.cards.length,pos);}
function wireHead(){$('#back').onclick=mapView;$('#sl').onclick=()=>{S.slow^=1;save();$('#sl').textContent=S.slow?'🐢':'🐇';};}
function intro(i,skipW){stop();if(!skipW&&i>0&&!S.ch[i])return warmup(i,()=>intro(i,1));const c=chapters[i],sc=SCENES[c.topic.id]||['',''];ctx={i,pos:0,skips:0};
 app.innerHTML=head(c,0)+`<div class="stage"><div class="tags"><span class="tag">Глава ${i+1}</span><span class="tag act">${sc[0]}</span></div><div>${sceneSVG(topicScene(c.topic.id))}</div><div class="title">${c.topic.title}</div><div class="sub">${sc[1]}</div><div class="sub">${c.cards.length} шагов + интервью-босс</div></div><div class="bar"><button class="go" id="start">Поехали</button></div>`;wireHead();$('#start').onclick=()=>card();}
function card(){const c=chapters[ctx.i],k=c.cards[ctx.pos];const m=mark(k.en);const sc=(SCENES[c.topic.id]||[])[0];ctx.help=0;
 app.innerHTML=head(c,ctx.pos)+`<div class="stage"><div class="tags"><span class="tag">${c.topic.icon||""} ${sc}</span>${m.act?`<span class="tag act">${m.act}</span>`:''}</div>
 <div>${sceneSVG(pickScene(k))}</div><div class="en">${m.html}</div>${k.ex?`<div class="ex">${esc(k.ex)}</div>`:''}<div class="ru" id="ru"></div><div class="note" id="as" hidden></div></div>
 <div class="bar"><button class="ic" id="hear">🔊</button><button class="ic" id="hp">?</button><button class="ic" id="ass">💡</button><button class="ic" id="rec">🎙</button><button class="ic" id="skip">⏭</button><button class="go" id="ok">Повторил ✓</button></div>`;wireHead();
 const sayCard=async()=>{await say(k.en);if(k.ex)await say(k.ex);};$('#hear').onclick=sayCard;$('#hp').onclick=()=>{$('#ru').innerHTML=esc(k.ru)+(k.exRu?'<br><small>'+esc(k.exRu)+'</small>':'');};
 $('#ass').onclick=()=>{const a=$('#as');a.innerHTML='💡 '+assoc(k);a.hidden=!a.hidden;};
 $('#skip').onclick=()=>{ctx.skips++;adv();};$('#rec').onclick=record;$('#ok').onclick=adv;sayCard();}
let mr,mine;async function record(){const b=$('#rec');if(mr&&mr.state==='recording'){mr.stop();return;}if(mine){mine.play();mine=null;b.textContent='🎙';return;}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});mr=new MediaRecorder(st);const ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());mine=new Audio(URL.createObjectURL(new Blob(ch,{type:mr.mimeType})));b.textContent='▶';};mr.start();b.textContent='⏹';}catch(e){alert('Нет доступа к микрофону');}}
function adv(){const c=chapters[ctx.i];ctx.pos++;const dd=$('#dd');if(dd)dd.classList.add('jump');try{TG&&TG.HapticFeedback&&TG.HapticFeedback.impactOccurred('light');}catch(e){}
 setTimeout(()=>{ctx.pos>=c.cards.length?boss():card();},260);}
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
