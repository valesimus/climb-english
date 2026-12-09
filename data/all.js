// Сборка единого списка карточек (браузер и Node). id = хэш английского текста → имя аудиофайла audio/<id>.mp3
(function(root){
function h(s){let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return (x>>>0).toString(36);}
const parse=t=>t.trim().split('\n').map(l=>l.split(' | ')).filter(a=>a.length>=2&&a[0].trim()).map(a=>a.map(s=>s.trim()));
function build(){
  const topics=[];const cards=[];const seen=new Set();
  const add=(topic,en,ru,kind)=>{if(seen.has(en))return;seen.add(en);cards.push({id:h(en),en,ru,topic,kind:kind||'phrase'});};
  topics.push({id:'words',title:'Ключевые слова (база)',icon:'🔤',yt:'business english vocabulary operations customer success'});
  parse(root.WORDS).forEach(([w,wr,ex,er])=>{add('words',w,wr,'word');add('words',ex,er);});
  root.TOPICS.forEach(t=>{topics.push({id:t.id,title:t.title,icon:t.icon,yt:t.yt,tone:t.tone});parse(t.lines).forEach(([e,r])=>add(t.id,e,r));});
  const g=root.GEN_TOPIC;topics.push({id:g.id,title:g.title,icon:g.icon,yt:g.yt,tone:g.tone});g.pairs.forEach(([e,r])=>add('gen',e,r));
  return {topics,cards};
}
root.buildAll=build;
})(typeof window!=='undefined'?window:globalThis);
