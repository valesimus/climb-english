// Векторные анимированные сцены (SVG+CSS) в деловом стиле. pick(card) подбирает сцену по смыслу фразы; scene(name) возвращает SVG.
(function(){
const N='#e6f1fb',T='#2dd4bf',O='#fbbf24',G='#7c93ad';
const d=(i,s=.18)=>`style="animation-delay:${(i*s).toFixed(2)}s"`;
const bars=(hs,col,cls)=>hs.map((h,i)=>`<rect class="${cls}" ${d(i)} x="${42+i*30}" y="${92-h}" width="18" height="${h}" rx="3" fill="${col}"/>`).join('');
const S={
chart:`${bars([22,38,52,68],T,'a-grow')}<polyline class="a-draw" points="38,70 68,56 98,44 128,28 160,16" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path class="a-blink" d="M150 14l12 2-6 11z" fill="${O}"/>`,
down:`${bars([68,52,38,22],O,'a-grow')}<polyline class="a-draw" points="38,20 68,34 98,48 128,62 160,76" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`,
gears:`<g class="a-spin" style="transform-origin:78px 56px"><circle cx="78" cy="56" r="24" fill="none" stroke="${T}" stroke-width="10" stroke-dasharray="7 6"/><circle cx="78" cy="56" r="17" fill="${N}"/><circle cx="78" cy="56" r="6" fill="#0f2a44"/></g><g class="a-spin-r" style="transform-origin:126px 44px"><circle cx="126" cy="44" r="17" fill="none" stroke="${O}" stroke-width="9" stroke-dasharray="6 5"/><circle cx="126" cy="44" r="11" fill="${N}"/><circle cx="126" cy="44" r="4" fill="#0f2a44"/></g>`,
people:[60,100,140].map((x,i)=>`<g class="a-float" ${d(i,.3)}><circle cx="${x}" cy="${i===1?34:40}" r="${i===1?13:10}" fill="${i===1?T:N}"/><path d="M${x-(i===1?20:15)} ${i===1?84:82}q${i===1?20:15} -${i===1?36:28} ${i===1?40:30} 0z" fill="${i===1?T:N}" opacity="${i===1?1:.8}"/></g>`).join(''),
chat:`<g class="a-float"><rect x="30" y="22" width="86" height="40" rx="12" fill="${N}"/><path d="M50 62l-6 14 18-14z" fill="${N}"/><circle class="a-blink" cx="55" cy="42" r="4" fill="#0f2a44"/><circle class="a-blink" ${d(1,.3)} cx="73" cy="42" r="4" fill="#0f2a44"/><circle class="a-blink" ${d(2,.3)} cx="91" cy="42" r="4" fill="#0f2a44"/></g><g class="a-float" ${d(2,.4)}><rect x="96" y="56" width="76" height="34" rx="12" fill="${T}"/><path d="M152 90l6 12-16-12z" fill="${T}"/></g>`,
calendar:`<rect x="52" y="20" width="96" height="74" rx="8" fill="${N}"/><rect x="52" y="20" width="96" height="20" rx="8" fill="${O}"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${68+(i%3)*32}" cy="${56+Math.floor(i/3)*20}" r="5" fill="${G}"/>`).join('')}<polyline class="a-draw" points="92,72 100,80 118,60" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
magnifier:`${bars([30,46,60],G,'a-grow')}<g class="a-scan"><circle cx="106" cy="46" r="24" fill="rgba(45,212,191,.15)" stroke="${N}" stroke-width="6"/><line x1="124" y1="64" x2="146" y2="88" stroke="${O}" stroke-width="8" stroke-linecap="round"/></g>`,
checklist:`<rect x="58" y="12" width="84" height="88" rx="8" fill="${N}"/>${[0,1,2].map(i=>`<polyline class="a-draw" ${d(i,.5)} points="70,${34+i*22} 76,${40+i*22} 86,${28+i*22}" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="94" y="${30+i*22}" width="38" height="6" rx="3" fill="${G}"/>`).join('')}`,
shield:`<g class="a-pulse"><path d="M100 14l44 16v28c0 22-18 36-44 44-26-8-44-22-44-44V30z" fill="${N}"/><polyline points="80,56 95,70 124,40" fill="none" stroke="${T}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`,
mail:`<g class="a-float"><rect x="46" y="28" width="108" height="64" rx="8" fill="${N}"/><polyline points="46,34 100,66 154,34" fill="none" stroke="${G}" stroke-width="5" stroke-linejoin="round"/><circle class="a-blink" cx="150" cy="30" r="9" fill="${O}"/></g>`,
rocket:`<g class="a-float" style="animation-duration:1.6s"><path d="M100 10c20 14 24 40 16 62H84c-8-22-4-48 16-62z" fill="${N}"/><circle cx="100" cy="40" r="9" fill="${T}"/><path d="M84 60l-16 20 18-4zM116 60l16 20-18-4z" fill="${O}"/><path class="a-blink" d="M92 74h16l-8 24z" fill="${O}"/></g>`,
scales:`<rect x="97" y="30" width="6" height="62" fill="${G}"/><rect x="66" y="90" width="68" height="8" rx="4" fill="${G}"/><g class="a-tilt"><rect x="42" y="28" width="116" height="6" rx="3" fill="${N}"/><path d="M38 34l-16 30h32zM162 34l-16 30h32z" fill="none" stroke="${N}" stroke-width="3"/><path d="M20 64h36a18 10 0 01-36 0zM144 64h36a18 10 0 01-36 0z" fill="${T}"/></g>`,
target:`<g class="a-pulse"><circle cx="100" cy="55" r="40" fill="none" stroke="${N}" stroke-width="6"/><circle cx="100" cy="55" r="26" fill="none" stroke="${T}" stroke-width="6"/><circle cx="100" cy="55" r="11" fill="${O}"/></g><line class="a-draw" x1="150" y1="14" x2="106" y2="50" stroke="${N}" stroke-width="4" stroke-linecap="round"/>`,
coin:[0,1,2].map(i=>`<ellipse class="a-float" ${d(i,.25)} cx="${70+i*30}" cy="${78-i*14}" rx="26" ry="9" fill="${i%2?O:T}"/><rect class="a-float" ${d(i,.25)} x="${44+i*30}" y="${70-i*14}" width="52" height="8" fill="${i%2?O:T}" opacity=".8"/>`).join('')+`<text class="a-blink" x="148" y="46" font-size="30" font-weight="700" fill="${N}">$</text>`,
doc:`<rect x="62" y="10" width="76" height="92" rx="8" fill="${N}"/>${[0,1,2,3].map(i=>`<rect class="a-grow" ${d(i,.25)} style="transform-origin:left" x="74" y="${26+i*14}" width="${i===3?30:52}" height="6" rx="3" fill="${G}"/>`).join('')}<circle class="a-pulse" cx="124" cy="86" r="11" fill="${T}"/>`,
clock:`<circle cx="100" cy="55" r="40" fill="${N}"/><circle cx="100" cy="55" r="4" fill="#0f2a44"/><line class="a-spin" style="transform-origin:100px 55px" x1="100" y1="55" x2="100" y2="26" stroke="${O}" stroke-width="5" stroke-linecap="round"/><line x1="100" y1="55" x2="120" y2="62" stroke="#0f2a44" stroke-width="5" stroke-linecap="round"/>`,
funnel:`<path d="M44 20h112l-40 40v32h-32V60z" fill="${N}"/>${[0,1,2].map(i=>`<circle class="a-float" ${d(i,.4)} cx="${76+i*22}" cy="${34+(i%2)*6}" r="6" fill="${i===1?O:T}"/>`).join('')}<circle class="a-blink" cx="100" cy="96" r="6" fill="${T}"/>`,
flag:`<line x1="64" y1="14" x2="64" y2="98" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path class="a-tilt" style="transform-origin:64px 24px" d="M64 16h66l-14 16 14 16H64z" fill="${T}"/><path d="M40 98h120" stroke="${N}" stroke-width="4" stroke-linecap="round"/><circle class="a-float" cx="150" cy="86" r="7" fill="${O}"/>`,
puzzle:`<g class="a-slide-r"><path d="M40 36h38v12a8 8 0 010 16v12H40z" fill="${T}"/></g><g class="a-slide-l"><path d="M122 36h38v40h-38V64a8 8 0 000-16z" fill="${O}"/></g>`,
bulb:`<g class="a-pulse"><circle cx="100" cy="44" r="26" fill="${O}"/><rect x="88" y="68" width="24" height="14" rx="4" fill="${N}"/></g>${[-1,0,1].map((k,i)=>`<line class="a-blink" ${d(i,.3)} x1="${100+k*36}" y1="${k?24:2}" x2="${100+k*48}" y2="${k?14:-6}" stroke="${O}" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
headset:`<path d="M54 62a46 46 0 0192 0" fill="none" stroke="${N}" stroke-width="8"/><rect x="46" y="58" width="16" height="28" rx="6" fill="${T}"/><rect x="138" y="58" width="16" height="28" rx="6" fill="${T}"/><path d="M146 84q0 14-26 14" fill="none" stroke="${N}" stroke-width="5"/><circle class="a-pulse" cx="104" cy="98" r="6" fill="${O}"/>`,
chip:`<g class="a-pulse"><rect x="64" y="22" width="72" height="66" rx="10" fill="${N}"/><rect x="82" y="40" width="36" height="30" rx="5" fill="${T}"/></g>${[0,1,2,3].map(i=>`<rect x="${72+i*16}" y="12" width="4" height="10" fill="${G}"/><rect x="${72+i*16}" y="88" width="4" height="10" fill="${G}"/>`).join('')}<circle class="a-blink" cx="100" cy="55" r="5" fill="#0f2a44"/>`,
warning:`<g class="a-blink" style="animation-duration:1.2s"><path d="M100 14l50 82H50z" fill="${O}"/><rect x="96" y="40" width="8" height="30" rx="4" fill="#0f2a44"/><circle cx="100" cy="82" r="5" fill="#0f2a44"/></g>`,
loop:`<g class="a-spin" style="transform-origin:100px 55px"><path d="M100 18a37 37 0 0132 56" fill="none" stroke="${T}" stroke-width="8" stroke-linecap="round"/><path d="M100 92a37 37 0 01-32-56" fill="none" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M134 66l6-18-18 4zM66 44l-6 18 18-4z" fill="${N}"/></g>`,
mic:`<g class="a-pulse"><rect x="86" y="14" width="28" height="48" rx="14" fill="${N}"/></g><path d="M74 48a26 26 0 0052 0M100 74v20M84 94h32" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>${[0,1].map(i=>`<circle class="a-wave" ${d(i,.7)} cx="100" cy="38" r="24" fill="none" stroke="${T}" stroke-width="3"/>`).join('')}`,
globe:`<circle cx="100" cy="55" r="40" fill="${N}"/><g class="a-spin" style="transform-origin:100px 55px;animation-duration:10s"><ellipse cx="100" cy="55" rx="16" ry="40" fill="none" stroke="${T}" stroke-width="4"/><ellipse cx="100" cy="55" rx="30" ry="40" fill="none" stroke="${G}" stroke-width="3"/></g><path d="M60 55h80" stroke="${T}" stroke-width="4"/><circle class="a-blink" cx="136" cy="32" r="6" fill="${O}"/>`,
heart:`<g class="a-pulse"><path d="M100 94C54 62 50 32 74 24c14-4 22 4 26 12 4-8 12-16 26-12 24 8 20 38-26 70z" fill="${O}"/></g>`,
handshake:`<g class="a-slide-r"><rect x="22" y="44" width="70" height="22" rx="11" fill="${T}"/></g><g class="a-slide-l"><rect x="108" y="44" width="70" height="22" rx="11" fill="${N}"/></g><circle class="a-pulse" cx="100" cy="55" r="12" fill="${O}"/>`
};
const R=[
[/\b(?:hir|recruit|candidate|interview|headcount|mentor|team member|onboarded?|culture fit)/,'people'],
[/\b(?:churn|dropp|fell|declin|losing|behind|decreas)/,'down'],
[/\b(?:grew|growth|revenue|increas|doubl|trend|forecast|conversion|metric|number)/,'chart'],
[/\b(?:price|pricing|discount|budget|cost|invoice|salary|fee|margin|profit|payment|expense|compensation|equity|paid)/,'coin'],
[/\b(?:contract|agreement|proposal|terms|legal|clause|document|sop|paperwork|policy|guideline|rubric)/,'doc'],
[/\b(?:confidential|privacy|secure|safe|protect|compliance)/,'shield'],
[/\b(?:meeting|agenda|schedule|calendar|weekly|quarterly|monday|reschedule)/,'calendar'],
[/\b(?:timer|hour|minutes?|urgent|wait|latency|fast|quick)/,'clock'],
[/\b(?:prompt|model|llm|automat|api|webhook|dataset|annotation|\bai\b)/,'chip'],
[/\b(?:audit|review|evaluat|check|analy|measur|assess|data|benchmark)/,'magnifier'],
[/\b(?:checklist|process|workflow|standard|procedure|repeatable|streamlin)/,'checklist'],
[/\b(?:bottleneck|pipeline|funnel|lead)\b/,'funnel'],
[/\b(?:launch|kickoff|pilot|welcome|ship|prototype|start)/,'rocket'],
[/\b(?:goal|priorit|focus|target|okr|objective|success)/,'target'],
[/\b(?:trade-off|balance|fair|both sides|exchange|compromise|negotiat|counteroffer|in return)/,'scales'],
[/\b(?:global|remote|time zone|across)/,'globe'],
[/\b(?:present|slide|big picture|attention|speak up)/,'mic'],
[/\b(?:feedback|explain|question|ask|clarify|rephrase|listen|hear|tell|say)/,'chat'],
[/\b(?:email|message|reply|follow-up|follow up|attached|update|notes|reminder|regards)/,'mail'],
[/\b(?:help|support|customer|client|issue|problem|sorry|apolog|frustrat)/,'headset'],
[/\b(?:milestone|deliver|project|plan|timeline|step)/,'flag'],
[/\b(?:integrat|align|connect|collaborat|coordinat|sync|together|handoff|dependenc)/,'puzzle'],
[/\b(?:idea|learn|suggest|recommend|iterate|reframe)/,'bulb'],
[/\b(?:risk|mistake|fail|delay|miss|concern|pressure)/,'warning'],
[/\b(?:retro|again|circle|loop|recurring|cycle|renew)/,'loop'],
[/\b(?:value|respect|trust|honest|ethic|thank|great|appreciate|pleasure)/,'heart'],
[/\b(?:deal|agree|partner|commit|promise)/,'handshake']];
const TOP={intro:'people',ops:'gears',metrics:'chart',projects:'flag',hiring:'people',pricing:'coin',clients:'headset',ai:'chip',meetings:'calendar',interview:'chat',salary:'coin',etiquette:'handshake',smalltalk:'chat',trainer:'magnifier',async:'mail',problems:'warning',numbers:'chart',words:'bulb',lead:'target',remote:'globe',present:'mic',sales:'handshake',finance:'doc',support:'headset',focus:'clock',culture:'heart',nego:'scales',up:'flag',ethics:'shield','case-ops':'gears','case-csm':'headset','case-ai':'chip',gen:'chart'};
window.pickScene=c=>{const t=(c.en+' '+(c.ex||'')).toLowerCase();for(const[r,n]of R)if(r.test(t))return n;return TOP[c.topic]||'chart';};
window.topicScene=id=>TOP[id]||'chart';
window.sceneSVG=n=>`<svg class="scene" viewBox="0 0 200 110" role="img" aria-label="${n}">${S[n]||S.chart}</svg>`;
// Фоновая музыка: непрерывный аркадный луп (бас + арпеджио + пэд), оригинальный, генерируется в приложении. Свой файл audio/bg.mp3 заменит его.
let ctx,master,lp,timer,on=false,el=null,step=0,nextT=0;
const BPM=108,SP=60/BPM/2,PROG=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],ARP=[0,1,2,1,2,1,0,1],mf=n=>440*Math.pow(2,(n-69)/12);
function note(t,f,dur,type,vol,dest){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.05);}
function sched(){while(nextT<ctx.currentTime+.7){const bar=Math.floor(step/8)%4,i=step%8,ch=PROG[bar];
 if(i%4===0)note(nextT,mf(ch[0]-12),SP*3.4,'triangle',.55,master);
 note(nextT,mf(ch[ARP[i]]+12),SP*1.5,'square',.08,lp);
 if(i===0)ch.forEach(n=>note(nextT,mf(n),SP*7.6,'sine',.16,master));
 if(i%2===1)note(nextT,3000,.025,'square',.018,lp);
 nextT+=SP;step++;}}
window.bgMusic={get on(){return on},
 resume(){try{ctx&&ctx.resume();}catch(e){}},
 async toggle(v){on=v===undefined?!on:v;
  if(!on){clearInterval(timer);if(master)master.gain.setTargetAtTime(0,ctx.currentTime,.3);if(el)el.pause();return on;}
  if(el===null){try{const r=await fetch('audio/bg.mp3',{method:'HEAD'});el=r.ok?Object.assign(new Audio('audio/bg.mp3'),{loop:true,volume:.12}):false;}catch(e){el=false;}}
  if(el){el.play().catch(()=>{});return on;}
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();
  if(!master){master=ctx.createGain();lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2800;const dl=ctx.createDelay();dl.delayTime.value=.28;const fb=ctx.createGain();fb.gain.value=.28;master.connect(lp);lp.connect(ctx.destination);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(ctx.destination);}
  master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(.1,ctx.currentTime,.2);
  nextT=ctx.currentTime+.1;clearInterval(timer);sched();timer=setInterval(sched,200);return on;},
 duck(v){try{if(master&&on)master.gain.setTargetAtTime(v?.025:.1,ctx.currentTime,.15);if(el)el.volume=v?.03:.12;}catch(e){}}};
})();
