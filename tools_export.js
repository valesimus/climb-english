// Выгружает все тексты для озвучки (карточки, примеры слов, боссы, фразы клипов) в cards.json
const fs=require('fs'),vm=require('vm');global.window=global;
for(const f of ['topics','words','gen','cases','all','bosses','more','assoc2','clips'])vm.runInThisContext(fs.readFileSync(__dirname+'/data/'+f+'.js','utf8'));
const h=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(36);};
const out=[],seen=new Set();const add=t=>{const id=h(t);if(!seen.has(id)){seen.add(id);out.push({id,en:t});}};
buildAll().cards.forEach(c=>{add(c.en);if(c.ex)add(c.ex);});
Object.values(BOSSES).flat().forEach(b=>[b.q,...b.a].forEach(add));CLIPS.forEach(c=>add(c.key));
fs.writeFileSync(__dirname+'/cards.json',JSON.stringify(out));console.log(out.length);
