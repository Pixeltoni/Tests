// Misst die Stem-Trennung (SDR in dB) an einem synthetischen Song mit bekannten Einzelspuren: node tests/stems.js 10 12 0 3 10 3   (BAR=1: Takt-Wiederholung an, MONO=1: Mono-Mix)  (KICK=1: Kick-Zeitpunkte nutzen)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));
const r=await p.evaluate(async(cfg)=>{let seed=3;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const sr=44100,bpm=122,s=60/bpm,bars=16,dur=bars*4*s+0.5,oc=new OfflineAudioContext(8,Math.ceil(dur*sr),sr),mg=oc.createChannelMerger(8);mg.connect(oc.destination);
 const bus=[0,1,2,3].map(i=>{const sp=oc.createChannelSplitter(2),g=oc.createGain();g.channelCount=2;g.channelCountMode='explicit';g.connect(sp);sp.connect(mg,0,2*i);sp.connect(mg,1,2*i+1);return g});
 const nb=oc.createBuffer(1,sr*2,sr),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=R()*2-1;
 const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+d*0.3);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)};
 const pan=(node,pv,out)=>{const p=oc.createStereoPanner();p.pan.value=pv;node.connect(p).connect(out)};
 const noise=(t,type,fq,v,d,q,pv,out)=>{const n=oc.createBufferSource();n.buffer=nb;const f=oc.createBiquadFilter();f.type=type;f.frequency.value=fq;f.Q.value=q;const g=oc.createGain();env(g,t,0.001,d,v);n.connect(f).connect(g);pan(g,pv,out);n.start(t,R(),d+0.05)};
 const osc=(t,type,f0,f1,gl,v,a,d,lp,pv,out,vib)=>{const o=oc.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+gl);if(vib){const l=oc.createOscillator(),lg=oc.createGain();l.frequency.value=5.2;lg.gain.value=f0*0.015;l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+a+d+0.1)}
   const f=oc.createBiquadFilter();f.frequency.value=lp;const g=oc.createGain();env(g,t,a,d,v);o.connect(f).connect(g);pan(g,pv,out);o.start(t);o.stop(t+a+d+0.1)};
 const mf=m=>440*2**((m-69)/12),[D,Bs,V,O]=bus,KT=[];
 const vox=(t,m,d,v)=>{const o=oc.createOscillator();o.type='sawtooth';o.frequency.value=mf(m);const l=oc.createOscillator(),lg=oc.createGain();l.frequency.value=5.5;lg.gain.value=mf(m)*0.02;l.connect(lg).connect(o.frequency);
   const g=oc.createGain();env(g,t,0.05,d,v);[[650,5,1],[1100,6,0.6],[2700,8,0.35]].forEach(([fq,q,a])=>{const f=oc.createBiquadFilter();f.type='bandpass';f.frequency.value=fq;f.Q.value=q;const ga=oc.createGain();ga.gain.value=a*4;o.connect(f).connect(ga).connect(g)});g.connect(V);o.start(t);l.start(t);o.stop(t+d+0.1);l.stop(t+d+0.1)};
 const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],bl=[33,29,36,31],mel=[72,74,76,74,72,69,67,69];
 for(let bt=0;bt<bars*4;bt++){const t=0.1+bt*s,bar=bt>>2,c=ch[bar%4];
  osc(t,'sine',150,45,0.1,0.9,0.002,0.3,20000,0,D);KT.push(t);if(bt%2)[0,0.01,0.02].forEach(o=>noise(t+o,'bandpass',1500,0.35,0.12,0.9,0,D));
  for(let q=0;q<4;q++)noise(t+q*s/4,'highpass',8000,q===2?0.12:0.05,q===2?0.15:0.04,0.7,(q%2?0.3:-0.3),D);
  osc(t+s/2,'sawtooth',mf(bl[bar%4]),0,0,0.25,0.005,s*0.45,350,0,Bs);if(bt%4===0)osc(t,'sine',mf(bl[bar%4]),0,0,0.2,0.01,s*0.9,200,0,Bs);
  if(bt%4===0)c.forEach((m,i)=>{osc(t,'sawtooth',mf(m)*1.004,0,0,0.09,0.15,4*s,2200,-0.8,O);osc(t,'sawtooth',mf(m)*0.996,0,0,0.09,0.15,4*s,2200,0.8,O)});
  if(bt%2===0)osc(t+s*0.75,'square',mf(c[bt%3]+24),0,0,0.04,0.002,s*0.3,3000,0.5,O);
  if(bar>=8&&bar<14)vox(t,[72,74,76,74,72,69,67,69,76,77,79,77,76,74,72,71][bt%16]+(bar>=12?-5:bar>=10?3:0),s*0.9,0.18)}
 const out=await oc.startRendering(),n=out.length,st=[0,1,2,3].map(i=>[out.getChannelData(2*i),out.getChannelData(2*i+1)]),mix=[new Float32Array(n),new Float32Array(n)];
 if(cfg.mono)for(let k=0;k<4;k++)for(let i=0;i<n;i++){const m=(st[k][0][i]+st[k][1][i])/2;st[k][0][i]=st[k][1][i]=m}
 for(let c=0;c<2;c++)for(let i=0;i<n;i++){let v=0;for(let k=0;k<4;k++)v+=st[k][c][i];mix[c][i]=v}
 const res={};
 for(let k=0;k<4;k++){const d=new __T.StemDSP({N:4096,L:cfg.L,F:cfg.F,sr,Fb:cfg.Fb,bar:cfg.bar?4*60/bpm:0});d.g=[0,1,2,3].map(j=>j===k?1:0);if(cfg.kick){d.setKicks(Float64Array.from(KT));d.klead=cfg.kl;d.ktau=cfg.kt;d.kmax=cfg.km;d.kfree=cfg.kf}const ol=new Float32Array(n),or=new Float32Array(n);
   for(let i=0;i+128<=n;i+=128)d.run(mix[0].subarray(i,i+128),mix[1].subarray(i,i+128),ol.subarray(i,i+128),or.subarray(i,i+128),128,i/sr);
   const lat=d.latency;let sp=0,ep=0;for(let i=Math.floor(8*4*s*sr);i+lat<n;i++)for(const [ref,est] of [[st[k][0],ol],[st[k][1],or]]){const e=est[i+lat]-ref[i];sp+=ref[i]*ref[i];ep+=e*e}
   let ee=0;for(let i=0;i<n;i++)ee+=ol[i]*ol[i]+or[i]*or[i];res[['drums','bass','voc','rest'][k]]=(10*Math.log10(sp/ep)).toFixed(1)+' ref'+(10*Math.log10(sp)).toFixed(1)+' est'+(10*Math.log10(ee)).toFixed(1)}
 return res},{L:+(process.argv[2]||10),F:+(process.argv[3]||8),pkc:+(process.argv[4]??0.7),pkr:+(process.argv[5]||3),Lb:+(process.argv[6]||10),Fb:+(process.argv[7]||8),bar:+(process.env.BAR||0),mono:+(process.env.MONO||0),kick:+(process.env.KICK||0),kl:+(process.env.KL||1),kt:+(process.env.KT||0.09),km:+(process.env.KM||0.3),kf:+(process.env.KF||0.3)});
console.log('SDR dB',JSON.stringify(r),errs);await b.close()})();
