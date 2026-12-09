const fs=require('fs'),vm=require('vm');global.window=global;
for(const f of ['topics','words','gen','cases','all','bosses','clips'])vm.runInThisContext(fs.readFileSync(__dirname+'/data/'+f+'.js','utf8'));
const out=buildAll().cards.map(c=>({id:c.id,en:c.en}));const seen=new Set(out.map(c=>c.id));
const h=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(36);};
Object.values(BOSSES).flat().forEach(b=>[b.q,...b.a].forEach(t=>{const id=h(t);if(!seen.has(id)){seen.add(id);out.push({id,en:t});}}));
CLIPS.forEach(c=>{const id=h(c.key);if(!seen.has(id)){seen.add(id);out.push({id,en:c.key});}});
fs.writeFileSync(__dirname+'/cards.json',JSON.stringify(out));console.log(out.length);
