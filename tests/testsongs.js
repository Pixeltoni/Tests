// Synthetische Testsongs mit Ground Truth für tests/run.js
// Testsongs mit Ground Truth: window.GEN[style]() -> {buf, gt:{kick,snare,hat}}
(function(){
const R=()=>Math.random();
function kit(oc,sr,master){
  const nb=oc.createBuffer(1,sr*2,sr),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=R()*2-1;
  const out=master;
  const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)};
  const noise=(t,type,fq,v,d,q=0.8,pan=0)=>{const s=oc.createBufferSource();s.buffer=nb;const fl=oc.createBiquadFilter();fl.type=type;fl.frequency.value=fq;fl.Q.value=q;const g=oc.createGain(),p=oc.createStereoPanner();p.pan.value=pan;env(g,t,0.001,d,v);s.connect(fl).connect(g).connect(p).connect(out);s.start(t,R()*1.5,d+0.05)};
  const osc=(t,type,f0,f1,glide,v,a,d,lp=20000)=>{const o=oc.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+glide);const g=oc.createGain(),f=oc.createBiquadFilter();f.frequency.value=lp;env(g,t,a,d,v);o.connect(f).connect(g).connect(out);o.start(t);o.stop(t+a+d+0.05)};
  return{noise,osc,
    kick:(t,v=0.9,type='edm')=>{if(type==='808'){osc(t,'sine',70,45,0.25,v,0.003,0.9)}else if(type==='acoustic'){osc(t,'sine',110,55,0.06,v,0.001,0.22);noise(t,'bandpass',3500,v*0.25,0.012,1.5)}else if(type==='soft'){osc(t,'sine',90,50,0.08,v,0.008,0.25,300)}else{osc(t,'sine',160,45,0.12,v,0.002,0.33);noise(t,'highpass',2500,v*0.12,0.008)}},
    snare:(t,v=0.45,type='clap')=>{if(type==='clap'){[0,0.011,0.022].forEach(o=>noise(t+o,'bandpass',1500,v*0.7,0.03,1));noise(t+0.03,'bandpass',1500,v*0.5,0.15,1)}else if(type==='rock'){osc(t,'triangle',220,180,0.05,v*0.6,0.001,0.09);noise(t,'highpass',1200,v*0.6,0.18,0.7)}else{noise(t,'bandpass',2000,v,0.17,0.8);osc(t,'sine',200,170,0.05,v*0.4,0.001,0.06)}},
    hat:(t,v=0.15,open=false)=>noise(t,'highpass',open?6500:8000,v,open?0.22:0.04,0.7,(R()-0.5)*0.6),
    ride:(t,v=0.06)=>{noise(t,'bandpass',5500,v,0.6,2);osc(t,'square',5130,0,0,v*0.08,0.001,0.4)},
    pad:(t,fs,d,v=0.04,type='sawtooth',lp=2000)=>fs.forEach(f=>{osc(t,type,f*1.003,0,0,v,0.1,d,lp);osc(t,type,f*0.997,0,0,v,0.1,d,lp)}),
    bass:(t,f,d,v=0.25,lp=400,type='sawtooth')=>osc(t,type,f,0,0,v,0.005,d,lp),
    lead:(t,f,d,v=0.12)=>{const o=oc.createOscillator(),l=oc.createOscillator(),lg=oc.createGain(),fl=oc.createBiquadFilter(),g=oc.createGain();o.type='sawtooth';o.frequency.value=f;l.frequency.value=5.5;lg.gain.value=f*0.012;fl.type='bandpass';fl.frequency.value=1600;fl.Q.value=0.7;env(g,t,0.02,d,v);l.connect(lg).connect(o.frequency);o.connect(fl).connect(g).connect(out);o.start(t);l.start(t);o.stop(t+d+0.1);l.stop(t+d+0.1)},
    vox:(t,f,d,v=0.15)=>{const o=oc.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*0.97,t);o.frequency.linearRampToValueAtTime(f,t+0.06);const g=oc.createGain();env(g,t,0.04,d,v);[[700,6],[1200,7],[2600,9]].forEach(([fq,q],i)=>{const b=oc.createBiquadFilter();b.type='bandpass';b.frequency.value=fq;b.Q.value=q;const bg=oc.createGain();bg.gain.value=[1,0.6,0.3][i]*3;o.connect(b).connect(bg).connect(g)});g.connect(out);o.start(t);o.stop(t+d+0.1)},
    guitar:(t,fs,d,v=0.05)=>{const ws=oc.createWaveShaper(),c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(6*x)}ws.curve=c;const g=oc.createGain(),f=oc.createBiquadFilter();f.frequency.value=3500;env(g,t,0.004,d,v);fs.forEach(fr=>{const o=oc.createOscillator();o.type='sawtooth';o.frequency.value=fr;o.connect(ws);o.start(t);o.stop(t+d+0.05)});ws.connect(f).connect(g).connect(out)}
  };
}
const mf=m=>440*2**((m-69)/12);
async function render(dur,fn){const sr=44100,oc=new OfflineAudioContext(2,Math.ceil(dur*sr),sr);const comp=oc.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.attack.value=0.005;comp.release.value=0.12;const mg=oc.createGain();mg.gain.value=0.9;mg.connect(comp).connect(oc.destination);const gt={kick:[],snare:[],hat:[]};fn(kit(oc,sr,mg),gt);const buf=await oc.startRendering();return{buf,gt}}
window.GEN={
 dyn:()=>{const bpm=126,s=60/bpm,bars=12;return render(bars*4*s+1,(K,gt)=>{const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],bs=[45,41,48,43];
  for(let b=0;b<bars*4;b++){const t=0.1+b*s,c=ch[(b>>2)%4],bar=b>>2,v=bar<4?0.3:1,brk=bar>=6&&bar<8;if(b%4===0)K.pad(t,c.map(mf),4*s,brk?0.06:0.03);
   if(brk){K.lead(t,mf([76,74,72,69][b%4]),s*0.8,0.14);K.vox(t+s/2,mf(72),s*0.4,0.12);continue}
   K.kick(t,0.9*v);gt.kick.push(t);if(b%2){K.snare(t,0.4*v,'clap');gt.snare.push(t)}
   for(let q=0;q<2;q++){const tt=t+q*s/2;K.hat(tt,(q?0.1:0.06)*v,q===1);gt.hat.push(tt)}
   K.bass(t+s/2,mf(bs[(b>>2)%4]),s*0.4,0.22*Math.max(v,0.5));if(bar>=8)K.lead(t,mf([76,74,72,69][b%4]),s*0.8,0.1)}})},
 house:()=>{const bpm=124,s=60/bpm,bars=10;return render(bars*4*s+1,(K,gt)=>{const ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],bs=[45,41,48,43];
  for(let b=0;b<bars*4;b++){const t=0.1+b*s,c=ch[(b>>2)%4];if(b%4===0)K.pad(t,c.map(mf),4*s,0.03);K.kick(t);gt.kick.push(t);if(b%2){K.snare(t,0.4,'clap');gt.snare.push(t)}
   for(let q=0;q<4;q++){const tt=t+q*s/4;if(q===2){K.hat(tt,0.12,true);gt.hat.push(tt)}else{K.hat(tt,q%2?0.07:0.05);gt.hat.push(tt)}}
   K.bass(t+s/2,mf(bs[(b>>2)%4]),s*0.4,0.22);if(b>=16)K.lead(t,mf([76,74,72,69][b%4]),s*0.8,0.1)}})},
 hiphop:()=>{const bpm=88,s=60/bpm,bars=8;return render(bars*4*s+1,(K,gt)=>{const kp=[0,0.75,1.5,2.5,2.75];
  for(let bar=0;bar<bars;bar++){const t0=0.1+bar*4*s;kp.forEach(p=>{const t=t0+p*s;K.kick(t,0.95,'808');gt.kick.push(t)});[1,3].forEach(p=>{const t=t0+p*s;K.snare(t,0.5,'snare');gt.snare.push(t)});
   for(let i=0;i<8;i++){const t=t0+i*s/2;if(bar%2&&i===7){for(let j=0;j<3;j++){const tt=t+j*s/6;K.hat(tt,0.09);gt.hat.push(tt)}}else{K.hat(t,0.1);gt.hat.push(t)}}
   K.pad(t0,[57,60,64].map(mf),4*s,0.025,'triangle',1500);for(let i=0;i<4;i++)K.vox(t0+i*s,mf([69,72,71,67][i]),s*0.8,0.12)}})},
 rock:()=>{const bpm=112,s=60/bpm,bars=8;return render(bars*4*s+1,(K,gt)=>{const ch=[[40,47,52],[45,52,57],[43,50,55],[38,45,50]];
  for(let bar=0;bar<bars;bar++){const t0=0.1+bar*4*s,c=ch[bar%4];[0,2,2.5].forEach(p=>{const t=t0+p*s;K.kick(t,0.85,'acoustic');gt.kick.push(t)});[1,3].forEach(p=>{const t=t0+p*s;K.snare(t,0.55,'rock');gt.snare.push(t)});
   for(let i=0;i<8;i++){const t=t0+i*s/2;K.hat(t,0.08);gt.hat.push(t)}
   for(let i=0;i<8;i++)K.guitar(t0+i*s/2,c.map(mf),s*0.45,0.04);K.bass(t0,mf(c[0]-12),4*s*0.95,0.2,600)}})},
 dnb:()=>{const bpm=172,s=60/bpm,bars=12;return render(bars*4*s+1,(K,gt)=>{const kp=[0,2.5],sp=[1,3];
  for(let bar=0;bar<bars;bar++){const t0=0.1+bar*4*s;kp.forEach(p=>{const t=t0+p*s;K.kick(t,0.9);gt.kick.push(t)});sp.forEach(p=>{const t=t0+p*s;K.snare(t,0.5,'snare');gt.snare.push(t)});
   for(let i=0;i<8;i++){const t=t0+i*s/2;K.hat(t,i%2?0.09:0.06);gt.hat.push(t)}K.bass(t0,mf(33+(bar%2)*3),4*s*0.9,0.18,500)}})},
 lofi:()=>{const bpm=80,s=60/bpm,bars=6;return render(bars*4*s+1,(K,gt)=>{
  for(let i=0;i<Math.floor((bars*4*s)/0.05);i++)if(R()<0.3)K.noise(0.1+i*0.05+R()*0.05,'highpass',3000,0.02*R(),0.003);
  for(let bar=0;bar<bars;bar++){const t0=0.1+bar*4*s;[0,1.75,2.5].forEach(p=>{const t=t0+p*s;K.kick(t,0.5,'soft');gt.kick.push(t)});[1,3].forEach(p=>{const t=t0+p*s+0.02;K.snare(t,0.22,'snare');gt.snare.push(t)});
   for(let i=0;i<8;i++){const t=t0+i*s/2+(i%2?0.035:0);K.hat(t,0.04);gt.hat.push(t)}
   K.pad(t0,[60,64,67,71].map(mf),4*s,0.03,'triangle',1200);K.bass(t0,mf(48),2*s,0.18,250,'sine');K.bass(t0+2*s,mf(45),2*s,0.18,250,'sine')}})}
};
})();
