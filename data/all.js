// Сборка списка карточек (браузер и Node). id = хэш английского текста → audio/<id>.mp3. Слово + пример = одна карточка.
(function(root){
function h(s){let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return (x>>>0).toString(36);}
const parse=t=>t.trim().split('\n').map(l=>l.split(' | ')).filter(a=>a.length>=2&&a[0].trim()).map(a=>a.map(s=>s.trim()));
function build(){
  const topics=[];const cards=[];const seen=new Set();const cnt={};
  const asMap={};parse(root.ASSOC||'').forEach(([w,a])=>asMap[w.toLowerCase()]=a);
  const keys={};(root.ASSOC2||'').trim().split('\n').forEach(l=>{const i=l.indexOf(' | ');if(i>0)keys[l.slice(0,i).trim().toLowerCase()]=l.slice(i+3).trim();});
  const add=(topic,en,ru,extra)=>{if(seen.has(en))return;seen.add(en);cnt[topic]=(cnt[topic]||0)+1;
    let as=(extra&&extra.as)||null;if(!as){const l=en.toLowerCase();const k=Object.keys(keys).filter(k=>l.startsWith(k)).sort((a,b)=>b.length-a.length)[0];if(k)as=keys[k];}
    cards.push(Object.assign({id:h(en),en,ru,topic,n:cnt[topic]-1,as},extra&&{ex:extra.ex,exRu:extra.exRu}));};
  topics.push({id:'words',title:'Ключевые слова (база)',icon:'🔤',yt:'business english vocabulary operations customer success'});
  parse(root.WORDS).forEach(([w,wr,ex,er])=>add('words',w,wr,{ex,exRu:er,as:asMap[w.toLowerCase()]}));
  root.TOPICS.forEach(t=>{topics.push({id:t.id,title:t.title,icon:t.icon,yt:t.yt,tone:t.tone});parse(t.lines).forEach(([e,r])=>add(t.id,e,r));});
  const g=root.GEN_TOPIC;topics.push({id:g.id,title:'Бонус: '+g.title,icon:g.icon,yt:g.yt,tone:g.tone});g.pairs.forEach(([e,r])=>add('gen',e,r));
  return {topics,cards};
}
root.buildAll=build;
})(typeof window!=='undefined'?window:globalThis);
