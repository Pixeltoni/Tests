// Misst die Schlagzeug-Erkennung an synthetischen Testsongs mit bekannten Treffern: node tests/run.js [stil,stil]  (DS=1: Live-Erkennung)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.addScriptTag({content:fs.readFileSync(path.resolve(__dirname,'testsongs.js'),'utf8')});
const styles=process.argv[2]?process.argv[2].split(','):['dyn','house','hiphop','rock','dnb','lofi'];let tot={};
if(process.env.DS)await p.evaluate(ks=>{window.__DS=1;if(ks)window.__KP=1},process.env.KS);
for(const st of styles){const r=await p.evaluate(async st=>{Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
 const {buf,gt}=await GEN[st]();const {analyze,EL}=__T;const A=await analyze(buf);const ids=EL.map(e=>e.id),o={bpm:A.bpm.toFixed(1)};
 for(const id of ['kick','snare','hat']){const h=A[window.__DS?"dsHits":"hits"][ids.indexOf(id)].map(x=>x[0]),g=gt[id],tol=0.05;
  const tp=g.filter(x=>h.some(y=>Math.abs(y-x)<tol)).length,pp=h.filter(y=>g.some(x=>Math.abs(y-x)<tol)).length;
  const er=h.map(y=>Math.min(...g.map(x=>Math.abs(y-x)))).filter(v=>v<tol).sort((a,b)=>a-b);
  o[id]={R:+(tp/g.length).toFixed(2),P:+(h.length?pp/h.length:0).toFixed(2),n:h.length+'/'+g.length,ms:er.length?Math.round(er[er.length>>1]*1000):-1}}
 return o},st);console.log(st.padEnd(7),r.bpm,['kick','snare','hat'].map(k=>`${k}: R${r[k].R} P${r[k].P} (${r[k].n}) ${r[k].ms}ms`).join(' | '));
 for(const k of ['kick','snare','hat']){tot[k]=tot[k]||{R:0,P:0};tot[k].R+=r[k].R;tot[k].P+=r[k].P}}
const F=k=>{const R=tot[k].R/styles.length,P=tot[k].P/styles.length;return `${k} R${R.toFixed(2)} P${P.toFixed(2)} F${(2*R*P/(R+P||1)).toFixed(2)}`};
console.log('MITTEL ',['kick','snare','hat'].map(F).join(' | '));if(errs.length)console.log(errs);await b.close()})();
