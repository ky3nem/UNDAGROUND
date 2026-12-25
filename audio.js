// UNDAGROUND — audio engine: synthesized tracks and SFX, plus sampled loops (bgm.js: home loop, themes.js: boss themes)
const AU=(()=>{
let AN=null,C=null,M,MU,FX,NB,CURVE,CURVE2,padF,DUCK,RV,timer=null,mode=null,step=0,nt=0,bar=0,SBP={},SRC=null,SG=null;
const on={sfx:true,music:true};
const mtof=n=>440*Math.pow(2,(n-69)/12);
try{const s=JSON.parse(localStorage.getItem('undaground.audio')||'{}');if(s.sfx===false)on.sfx=false;if(s.music===false)on.music=false}catch(e){}
// iPhone: play like a music app, so the silent switch doesn't mute the game (sound turned off in the menu still wins)
function session(){try{if(navigator.audioSession)navigator.audioSession.type=on.sfx||on.music?'playback':'ambient'}catch(e){}}
let held=false;function wake(){if(C&&!held&&C.state!=='running'&&C.state!=='closed')try{const p=C.resume();p&&p.catch&&p.catch(()=>{})}catch(e){}}
function init(){
  if(C){if(C.state!=='running'&&!held)C.resume();return}
  session();try{C=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  M=C.createGain();M.gain.value=.9;AN=C.createAnalyser();AN.fftSize=2048;M.connect(AN);
  const comp=C.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;M.connect(comp);comp.connect(C.destination);
  MU=C.createGain();MU.gain.value=on.music?.3:0;MU.connect(M);
  FX=C.createGain();FX.gain.value=on.sfx?.8:0;FX.connect(M);
  padF=C.createBiquadFilter();padF.type='lowpass';padF.frequency.value=900;padF.Q.value=4;padF.connect(MU);
  NB=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  CURVE=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;CURVE[i]=Math.tanh(x*5)}
  CURVE2=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;CURVE2[i]=Math.sign(x)*Math.min(1,Math.abs(x)*9)*.9}
  DUCK=C.createGain();DUCK.connect(MU);
  RV=C.createConvolver();const L=C.sampleRate*2.4|0,ir=C.createBuffer(2,L,C.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}RV.buffer=ir;
  const rg=C.createGain();rg.gain.value=.38;RV.connect(rg);rg.connect(MU);
  padF.disconnect();padF.connect(DUCK);
}
function env(g,t,v,a,dur){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(v,.0002),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(dur,a+.01))}
function o(type,f,t,dur,v,dest,f2,a){if(!C)return;const x=C.createOscillator(),g=C.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(f2)x.frequency.exponentialRampToValueAtTime(f2,t+dur);env(g,t,v,a||.005,dur);x.connect(g);g.connect(dest||FX);x.start(t);x.stop(t+dur+.05)}
function n(t,dur,v,type,freq,dest,q,f2,a){if(!C)return;const s=C.createBufferSource();s.buffer=NB;const f=C.createBiquadFilter();f.type=type||'highpass';f.frequency.setValueAtTime(freq||4000,t);if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+dur);if(q)f.Q.value=q;const g=C.createGain();env(g,t,v,a||.003,dur);s.connect(f);f.connect(g);g.connect(dest||FX);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}
function e808(t,f,dur,v,dest){if(!C)return;const x=C.createOscillator(),g=C.createGain(),d=C.createWaveShaper();d.curve=CURVE;x.type='sine';x.frequency.setValueAtTime(f*3,t);x.frequency.exponentialRampToValueAtTime(f,t+.07);env(g,t,v,.004,dur);x.connect(d);d.connect(g);g.connect(dest||FX);x.start(t);x.stop(t+dur+.05)}
const SFX={
  click(){const t=C.currentTime;o('square',1500,t,.035,.04,null,800)},
  tab(){const t=C.currentTime;o('triangle',480,t,.09,.12,null,760);n(t,.05,.05,'highpass',7000)},
  open(){const t=C.currentTime;n(t,.22,.1,'bandpass',500,null,2,3500)},
  close(){const t=C.currentTime;n(t,.18,.08,'bandpass',3000,null,2,400)},
  notify(){const t=C.currentTime;o('sine',988,t,.15,.14);o('sine',1480,t+.08,.3,.11)},
  good(){const t=C.currentTime;[0,3,7,12,15].forEach((k,i)=>o('triangle',mtof(73+k),t+i*.06,.35,.12))},
  bad(){const t=C.currentTime;o('sawtooth',110,t,.8,.1,null,40);o('sawtooth',117,t,.8,.07,null,42);n(t,.6,.08,'lowpass',500)},
  cash(){const t=C.currentTime;o('square',1318,t,.07,.06);o('square',1760,t+.07,.35,.06);n(t,.05,.1,'highpass',6000);n(t+.1,.05,.08,'highpass',7000)},
  bass(){const t=C.currentTime;e808(t,41,1.6,.6)},
  impact(){const t=C.currentTime;e808(t,36,2.2,.75);n(t,1.4,.45,'lowpass',1200,null,0,60);o('sawtooth',mtof(37),t,2,.03,null,null,.02)},
  crowd(){const t=C.currentTime,d=3.2;for(let i=0;i<3;i++)n(t+i*.08,d,.2,'bandpass',600+i*600,null,.7,null,.7);for(let i=0;i<8;i++)o('sawtooth',280+Math.random()*500,t+Math.random()*d*.5,.6,.012,null,null,.15)},
  glitch(){const t=C.currentTime;for(let i=0;i<16;i++)o('square',150+Math.random()*3200,t+i*.032,.028,.07)},
  siren(){const t=C.currentTime;const x=C.createOscillator(),g=C.createGain(),l=C.createOscillator(),lg=C.createGain(),f=C.createBiquadFilter();x.type='sawtooth';x.frequency.value=760;l.frequency.value=2.3;lg.gain.value=230;l.connect(lg);lg.connect(x.frequency);f.type='lowpass';f.frequency.value=1800;env(g,t,.05,.15,3.2);x.connect(f);f.connect(g);g.connect(FX);x.start(t);l.start(t);x.stop(t+3.3);l.stop(t+3.3)},
  whoosh(){const t=C.currentTime;n(t,.8,.22,'bandpass',250,null,3,5000,.35)},
  flash(){const t=C.currentTime;n(t,.09,.28,'highpass',5000);o('square',2600,t,.02,.05)},
  heart(){const t=C.currentTime;e808(t,52,.3,.5);e808(t+.22,52,.3,.38)},
  scratch(){const t=C.currentTime;n(t,.12,.3,'bandpass',700,null,6,4200);n(t+.13,.16,.3,'bandpass',4200,null,6,500)},
  riser(){const t=C.currentTime;n(t,2.2,.2,'bandpass',300,null,4,6000,2);o('sawtooth',90,t,2.2,.04,null,900,2)},
  type(){const t=C.currentTime;o('square',2300+Math.random()*500,t,.012,.015)},
  boot(){const t=C.currentTime;e808(t,34,3.5,.65);o('sine',mtof(61),t+.1,3.4,.05,null,null,1.2);o('sine',mtof(68),t+.3,3.2,.04,null,null,1.2);o('sine',mtof(73),t+.5,3,.03,null,null,1.2);n(t,3,.07,'bandpass',2400,null,9,200,1.4)},
  flat(){const t=C.currentTime;o('sine',990,t,2.6,.07,null,null,.01)},
  level(){SFX.good();SFX.bass()},
  hit(){const t=C.currentTime;e808(t,45,.22,.7);n(t,.09,.5,'lowpass',1900,null,0,200);n(t,.035,.35,'bandpass',2600,null,1)},
  tap(){const t=C.currentTime;n(t,.06,.32,'bandpass',900,null,1,300);e808(t,50,.12,.3)},
  slap(){const t=C.currentTime;n(t,.045,.42,'bandpass',1700,null,.9);n(t+.012,.06,.16,'bandpass',900,null,1)},
  coin(){const t=C.currentTime;o('square',988,t,.06,.05);o('square',1319,t+.06,.2,.05)},
  adlib(){adlib(C.currentTime,null,FX)}
};

// ---------- instruments ----------
// formant "voice" for ad-libs (yeah / what / huh / ayy / slatt-style chops) — synthesized, no samples
const VOW={a:[750,1200,2500],e:[500,1900,2500],i:[300,2300,3000],o:[500,850,2400],u:[330,900,2300]};
const ADL=[['yeah',[['i',.05],['e',.08],['a',.2]],1.0,-5,'n'],['what',[['u',.05],['a',.17]],1.15,-2,'t'],['huh',[['a',.12]],.9,-6,'h'],['ayy',[['a',.1],['e',.08],['i',.12]],1.1,3,''],['ooh',[['u',.35]],1.2,0,''],['skrr',[['e',.2]],1.5,8,'r']];
function adlib(t,which,dest){if(!C)return;dest=dest||DUCK;const A=which?ADL.find(a=>a[0]===which):ADL[(Math.random()*ADL.length)|0];
  const pitch=A[2]*(150+Math.random()*40),dur=A[1].reduce((s,v)=>s+v[1],0);
  if(A[4]==='h'||A[0]==='huh')n(t,.06,.18,'bandpass',1400,dest,1);
  const src=C.createOscillator();src.type='sawtooth';src.frequency.setValueAtTime(pitch,t);src.frequency.exponentialRampToValueAtTime(pitch*Math.pow(2,A[3]/12),t+dur);
  const vib=C.createOscillator(),vg=C.createGain();vib.frequency.value=6;vg.gain.value=pitch*.02;vib.connect(vg);vg.connect(src.frequency);
  const shp=C.createWaveShaper();shp.curve=CURVE;const g=C.createGain();env(g,t,.32,.015,dur);
  const out=C.createGain();out.gain.value=1;
  [0,1,2].forEach(k=>{const f=C.createBiquadFilter();f.type='bandpass';f.Q.value=k?9:6;let tt=t;A[1].forEach(([v,d],j)=>{const fr=VOW[v][k];if(j===0)f.frequency.setValueAtTime(fr,tt);else f.frequency.linearRampToValueAtTime(fr,tt+.04);tt+=d});const fg=C.createGain();fg.gain.value=[1,.7,.35][k];src.connect(f);f.connect(fg);fg.connect(g)});
  g.connect(shp);shp.connect(out);out.connect(dest);const rs=C.createGain();rs.gain.value=.5;out.connect(rs);rs.connect(RV);
  // echo throw
  const dl=C.createDelay(1);dl.delayTime.value=.19;const fb=C.createGain();fb.gain.value=.35;out.connect(dl);dl.connect(fb);fb.connect(dl);const dg=C.createGain();dg.gain.value=.4;dl.connect(dg);dg.connect(dest);setTimeout(()=>{try{dl.disconnect();fb.disconnect()}catch(e){}},(t-C.currentTime+dur+2)*1000);
  src.start(t);vib.start(t);src.stop(t+dur+.05);vib.stop(t+dur+.05);
  if(A[4]==='t')n(t+dur,.04,.2,'highpass',4000,dest);if(A[4]==='r')n(t,dur,.12,'bandpass',2500,dest,3);
}
// detuned supersaw through distortion; optional 16th gate pattern
function saw(notes,t,dur,v,o2){if(!C)return;o2=o2||{};const g=C.createGain(),f=C.createBiquadFilter(),sh=C.createWaveShaper();sh.curve=o2.hard?CURVE2:CURVE;f.type='lowpass';f.frequency.setValueAtTime(o2.cut||3200,t);if(o2.sweep)f.frequency.exponentialRampToValueAtTime(o2.sweep,t+dur);f.Q.value=2;
  const pre=C.createGain();pre.gain.value=.22;const oscs=[];
  notes.forEach(nn=>{const det=o2.voices||[-14,-5,5,14];det.forEach(d=>{const x=C.createOscillator();x.type='sawtooth';x.frequency.value=mtof(nn);x.detune.value=d;x.connect(pre);oscs.push(x)})});
  pre.connect(sh);sh.connect(f);f.connect(g);
  if(o2.gate){const sp=o2.sp;g.gain.setValueAtTime(0,t);for(let k=0;k<o2.gate.length&&k*sp<dur;k++){const tt=t+k*sp;if(o2.gate[k]){g.gain.setValueAtTime(v,tt);g.gain.setTargetAtTime(v*.25,tt+sp*.45,.02)}else g.gain.setValueAtTime(0,tt)}g.gain.setValueAtTime(0,t+dur)}
  else env(g,t,v,o2.a||.01,dur);
  g.connect(o2.dest||DUCK);if(o2.rv){const r=C.createGain();r.gain.value=o2.rv;g.connect(r);r.connect(RV)}
  oscs.forEach(x=>{x.start(t);x.stop(t+dur+.05)});
}
function bell(nn,t,dur,v,dest){o('sine',mtof(nn),t,dur,v,dest||DUCK);o('triangle',mtof(nn+12),t,dur*.5,v*.35,dest||DUCK);const r=C.createGain();r.gain.value=.6;r.connect(RV);o('sine',mtof(nn),t,dur,v*.6,r)}
function sq(nn,t,dur,v,dest,crush){const x=C.createOscillator(),g=C.createGain(),f=C.createBiquadFilter();x.type='square';x.frequency.value=mtof(nn);f.type='lowpass';f.frequency.value=crush?2200:3800;env(g,t,v,.004,dur);x.connect(f);if(crush){const s=C.createWaveShaper();s.curve=CURVE2;f.disconnect();x.disconnect();x.connect(s);s.connect(f)}f.connect(g);g.connect(dest||DUCK);const r=C.createGain();r.gain.value=.35;g.connect(r);r.connect(RV);x.start(t);x.stop(t+dur+.05)}
// gliding, distorted 808
function b808(t,nn,dur,v,glide,dist){if(!C)return;const x=C.createOscillator(),g=C.createGain(),d=C.createWaveShaper(),lp=C.createBiquadFilter();d.curve=dist>1?CURVE2:CURVE;x.type='sine';const f=mtof(nn);
  x.frequency.setValueAtTime(f*2.6,t);x.frequency.exponentialRampToValueAtTime(f,t+.05);if(glide!=null){x.frequency.setValueAtTime(f,t+dur*.62);x.frequency.exponentialRampToValueAtTime(mtof(glide),t+dur*.92)}
  const pre=C.createGain();pre.gain.value=dist?1.5+dist:1;lp.type='lowpass';lp.frequency.value=dist>1?900:500;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v,t+dur*.85);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  x.connect(pre);pre.connect(d);d.connect(lp);lp.connect(g);g.connect(MU);x.start(t);x.stop(t+dur+.05)}
function kick(t,v){o('sine',150,t,.12,v,MU,45);n(t,.015,v*.5,'highpass',3000,MU);if(DUCK){DUCK.gain.cancelScheduledValues(t);DUCK.gain.setValueAtTime(.35,t);DUCK.gain.setTargetAtTime(1,t+.02,.07)}}
function snare(t,v,clap){n(t,clap?.16:.22,v,'bandpass',clap?1500:1900,MU,clap?1.2:.8);if(clap){n(t+.012,.12,v*.8,'bandpass',1500,MU,1.2);n(t+.024,.14,v*.7,'bandpass',1400,MU,1.2)}else o('triangle',220,t,.09,v*.45,MU,140);const r=C.createGain();r.gain.value=.25;r.connect(RV);n(t,.1,v*.6,'bandpass',2000,r)}
function hat(t,v,open){n(t,open?.18:.03,v,'highpass',open?7000:8800,MU)}

// ---------- tracks (originals, styled after the 2025 rage / vamp / plugg sound) ----------
const TR={
  door:{name:'KICK THE DOOR (prod. 8danBeats)',sample:1,src:'door',bpm:156,gain:2.2},
  ben:{name:'PROMO (prod. omatbeatzz) · Ben Boatson theme',sample:1,src:'ben',bpm:148,gain:1.1},
  sunny:{name:'pluggnb beat (prod. luvmarko) · Sunny theme',sample:1,src:'sunny',bpm:140,gain:2.0},
  jolly:{name:'Jolly Santuna theme',sample:1,src:'jolly',bpm:93,gain:3.2},
  infant:{name:'prod. xay3k · Infantladen theme',sample:1,src:'infant',bpm:132,gain:2.4},
  beam:{name:'prod. 100K · Beamdull600 theme',sample:1,src:'beam',bpm:152,gain:1.1},
  webb:{name:'CRASH OUT (prod. DJ HARMOR) · Webbsplurg theme',sample:1,src:'webb',bpm:168,gain:1.1},
  smudgo:{name:'Smudgo intro loop',sample:1,src:'smudgo',bpm:128,gain:1.3},
  eightd:{name:'type beat (prod. jamxxl4) · eightdangerous theme',sample:1,src:'eightd',bpm:143,gain:1.5},
  brick:{name:'type beat (prod. xhj3) · brickseason theme',sample:1,src:'brick',bpm:149,gain:1.5},
  sofanta:{name:'type beat (prod. starfinesse_) · sofanta theme',sample:1,src:'sofanta',bpm:125,gain:1.25},
  solo:{name:'EverythingK instrumental (prod. ProdbyB3_) · Solo theme',sample:1,src:'solo',bpm:150,gain:1.45},
  rbmax:{name:'jerk type beat (prod. drippxyblue) · Recordboymax theme',sample:1,src:'rbmax',bpm:179,gain:1.0},
  fuze:{name:'type beat (prod. dmntxo) · shortfuze theme',sample:1,src:'fuze',bpm:169,gain:1.3},
  grim:{name:'2grimeyy theme (clip supplied by the player)',sample:1,src:'grim',bpm:153,gain:.3},
  scare:{name:'boohavinn type beat (prod. lazermade) · scaretakinn theme',sample:1,src:'scare',bpm:127,gain:.3},
  dstroy:{name:'type beat (prod. RollieRevenge) · dstroyerr theme',sample:1,src:'dstroy',bpm:153,gain:2.6},
  vamp:{name:'VAMPIRE MASS',bpm:150,key:54,b:30,chords:[[0,3,7],[0,3,7],[-4,0,3],[-2,2,5]],
    lead:[12,0,7,0,15,0,7,12,19,0,15,0,12,10,7,3],leadI:'saw',kick:[0,10],snr:[8],clap:false,hats:'roll',
    bass:[[0,6],[7,3,1],[10,6,null,1]],pad:'saw',adl:[[3,14],[7,6]]},
  rage:{name:'CHAOS ENGINE',bpm:162,key:52,b:28,chords:[[0,3,7,12],[-4,0,3,8],[-7,-3,0,5],[-5,-2,2,7]],
    gate:[1,1,0,1,1,0,1,0,1,1,0,1,1,0,1,1],lead:null,kick:[0,3,10],snr:[8],clap:true,hats:'fast',
    bass:[[0,3],[3,3],[6,4,1],[10,6,null,1]],pad:'gate',adl:[[1,14],[3,4],[5,14],[7,0]]},
  dark:{name:'NARCOTIC',bpm:140,key:45,b:33,chords:[[0,3,7],[1,5,8],[0,3,7],[-2,1,5]],
    lead:[12,null,12,15,null,13,12,null,8,null,7,null,12,null,null,null],leadI:'sq',kick:[0,7,10],snr:[8],clap:false,hats:'roll',
    bass:[[0,7],[7,3],[10,6,null,1]],pad:'dark',adl:[[3,12]]},
  calm:{name:'CLOUD 6',bpm:128,key:51,b:39,chords:[[0,4,7,11],[-3,0,4,7],[5,9,12,16],[2,5,9,12]],
    lead:[16,null,19,null,23,null,19,16,null,null,14,null,12,null,null,null],leadI:'bell',kick:[0,10],snr:[8],clap:true,hats:'plugg',
    bass:[[0,6,null,1],[10,6,null,1]],pad:'soft',adl:[[3,8]]},
  nite:{name:'LAST NITE',bpm:155,key:55,b:31,chords:[[0,3,7],[0,3,7],[-2,2,5],[-4,0,3]],
    lead:[24,22,19,15,24,22,19,15,22,19,15,12,22,19,17,15],leadI:'saw',kick:[0,6,10],snr:[8],clap:true,hats:'roll',
    bass:[[0,4],[6,3,1],[10,6,null,1]],pad:'gate2',gate:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1],adl:[[1,6],[3,14],[7,14]]}
};
const RADIO=['door','vamp','nite','rage','dark','calm'];let rIdx=0;
try{rIdx=+(localStorage.getItem('undaground.radio2')||0)%RADIO.length}catch(e){}
function sched(s,t,sp){
  const P=TR[mode];if(!P)return;const k=s%16,bi=Math.floor(s/16),ch=P.chords[bi%P.chords.length],root=P.key,sec=bar%16,brk=sec===15&&k>=8,intro=bar<1;
  // chords / pads (once per bar)
  if(k===0){const notes=ch.map(i=>root+i);
    if(P.pad==='gate'||P.pad==='gate2')saw(notes,t,sp*16,.22,{gate:P.gate,sp,cut:intro?900:4200,rv:.25,hard:true});
    else if(P.pad==='saw')saw(notes.map(x=>x-12),t,sp*16,.12,{a:.2,cut:1400,sweep:intro?700:2600,rv:.4});
    else if(P.pad==='dark')saw(notes.map(x=>x-12),t,sp*16,.1,{a:.3,cut:800,rv:.5,voices:[-8,8]});
    else if(P.pad==='soft')notes.forEach(x=>o('triangle',mtof(x),t,sp*16*.95,.025,padF,null,.5));
  }
  // lead
  if(P.lead&&!intro&&P.lead[k]!=null){const nn=root+P.lead[k]+(P.chords.length&&bi%4===3&&P.leadI!=='bell'?-2:0);
    if(P.leadI==='saw')saw([nn],t,sp*1.6,.13,{cut:3800,rv:.3,voices:[-10,0,10]});
    else if(P.leadI==='sq')sq(nn,t,sp*1.8,.07,DUCK,true);
    else bell(nn,t,sp*5,.07)}
  if(P.pad==='gate'&&bar%2===1&&k%4===2&&!intro)saw([root+24+ch[(k/4|0)%ch.length]],t,sp*.9,.08,{cut:5000,rv:.4,voices:[-12,12]});
  if(brk){if(k===8)adlib(t,pick2(['what','huh','yeah']));if(k===12)n(t,sp*4,.15,'bandpass',400,MU,3,6000,sp*4);return}
  if(intro&&k%4)return;
  // drums
  if(P.kick.includes(k))kick(t,.35);
  if(P.snr.includes(k))snare(t,.34,P.clap);
  const hs=P.hats;
  if(hs==='plugg'){if(k%2===0)hat(t,k%4?.05:.08);if(k===14&&bi%2)for(let r=1;r<3;r++)hat(t+r*sp*2/3,.05)}
  else if(hs==='fast'){hat(t,k%2?.05:.09);if(k===12&&bi%2===0)for(let r=1;r<4;r++)hat(t+r*sp/4,.05)}
  else{if(k%2===0)hat(t,.08);const roll=(bi*7+k)%16;if((k===6||k===14)&&roll<9){const nn=roll<4?6:3;for(let r=1;r<nn;r++)hat(t+r*sp*2/nn,.05)}else if(k%2)hat(t,.03)}
  if(k===4&&bar%4===3)hat(t,.05,true);
  // 808 with glides
  P.bass.forEach(([st,len,gl,toNext])=>{if(st!==k)return;const nn=P.b+ch[0];let glide=null;if(gl)glide=nn+12;if(toNext){const nx=P.chords[(bi+1)%P.chords.length][0];if(nx!==ch[0])glide=P.b+nx}b808(t,nn,sp*len,.5,glide,mode==='calm'?0:mode==='rage'?2:1)});
  // ad-libs on phrase spots
  if(!intro)P.adl.forEach(([b2,st])=>{if(sec%8===b2&&k===st)adlib(t)});
}
const pick2=a=>a[(Math.random()*a.length)|0];
function tick(){if(!mode)return;const sp=60/TR[mode].bpm/4;while(nt<C.currentTime+.12){sched(step,nt,sp);nt+=sp;step=(step+1)%64;if(step%16===0)bar++}}
// sampled loops: each decoded once from its base64 (bgm.js / themes.js), then looped sample-accurately in the middle copy
const BG=k=>k==='door'?window.BGM:(window.BGMS||{})[k];
function loadBGM(k){if(SBP[k])return SBP[k];return SBP[k]=new Promise(async res=>{try{if(k!=='door'&&!BG(k)&&window.BGMWAIT)await BGMWAIT;const B=BG(k);if(!B)return res(null);const bin=atob(B.src.split(',')[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const p=C.decodeAudioData(u.buffer,b=>res(b),()=>res(null));if(p&&p.catch)p.catch(()=>res(null))}catch(e){res(null)}})}
// boss battles (battle.js) bend the music live: tempo, a muffling filter, and a mute that keeps the clock running
let LPF=null,DIP=null;function bus(){if(!LPF){LPF=C.createBiquadFilter();LPF.type='lowpass';LPF.frequency.value=20000;DIP=C.createGain();LPF.connect(DIP);DIP.connect(MU)}return LPF}
function rate(r){if(!SRC||!C||!SRC.bps)return false;const t=Math.max(C.currentTime,SRC.t0);SRC.b0+=(t-SRC.t0)*SRC.r*SRC.bps;SRC.t0=t;SRC.r=r;SRC.playbackRate.setValueAtTime(r,t);return true}
function muffle(hz){if(C)bus().frequency.setTargetAtTime(hz||20000,C.currentTime,.08)}
function dip(v){if(C){bus();DIP.gain.setTargetAtTime(v==null?1:v,C.currentTime,.03)}}
function tone(m,dl,dur,v,type){if(C&&on.sfx)o(type||'triangle',mtof(m),C.currentTime+Math.max(0,dl||0),dur||.22,v||.22,FX)}
function hold(p){held=!!p;if(C)try{p?C.suspend():C.resume()}catch(e){}}
function stopSample(){if(!SRC)return;const s=SRC,g=SG;SRC=SG=null;try{g.gain.cancelScheduledValues(C.currentTime);g.gain.setTargetAtTime(0,C.currentTime,.06);s.stop(C.currentTime+.35)}catch(e){}}
function startSample(m){const k=TR[m].src||m;loadBGM(k).then(b=>{if(mode!==m||SRC)return;if(!b){mode=null;music(m==='door'?'vamp':'dark');return}
  const B=BG(k),s=C.createBufferSource(),g=C.createGain(),L=Math.min(B.loop,b.duration/2),a=Math.min(B.at||L/2,b.duration-L);s.buffer=b;s.loop=true;s.loopStart=a;s.loopEnd=a+L;
  g.gain.setValueAtTime(0,C.currentTime);g.gain.linearRampToValueAtTime(TR[m].gain||1,C.currentTime+.05);s.connect(g);g.connect(bus());s.start(C.currentTime+.02);s.t0=C.currentTime+.02;s.b0=0;s.r=1;s.bps=TR[m].bpm/60;SRC=s;SG=g})}
function music(m){if(!C)return;if(m&&!TR[m])m='dark';if(m===mode)return;mode=m||null;if(timer){clearInterval(timer);timer=null}stopSample();if(!mode)return;
  if(TR[mode].sample){startSample(mode);return}nt=C.currentTime+.06;step=0;bar=0;timer=setInterval(tick,25)}
let homeK=null;function setHome(k){homeK=k&&TR[k]?k:null}
function home(){music(homeK||RADIO[rIdx])}
// one-shot voice clip over the music (the music ducks under it)
let voxT=0;function vox(k){if(!C||!on.sfx||performance.now()-voxT<1200)return;voxT=performance.now();loadBGM(k).then(b=>{if(!b)return;const s=C.createBufferSource(),g=C.createGain(),t=C.currentTime+.02;s.buffer=b;g.gain.value=(BG(k).gain||1)*1.1;s.connect(g);g.connect(FX);s.start(t);
  if(on.music){MU.gain.cancelScheduledValues(t);MU.gain.setTargetAtTime(.1,t,.04);MU.gain.setTargetAtTime(.3,t+b.duration,.15)}})}
// a longer clip with a stop handle (genre clips): ducks the music until it ends or is stopped
function clip(k){if(!C||!on.sfx)return Promise.resolve(null);if(C.state!=='running'&&!held)try{C.resume()}catch(e){}return loadBGM(k).then(b=>{if(!b)return null;const s=C.createBufferSource(),g=C.createGain(),t=C.currentTime+.03;s.buffer=b;g.gain.value=BG(k).gain||1;s.connect(g);g.connect(FX);s.start(t);
  if(on.music){MU.gain.cancelScheduledValues(t);MU.gain.setTargetAtTime(.03,t,.05);MU.gain.setTargetAtTime(.3,t+b.duration,.2)}
  let st=0;return {dur:b.duration,stop:()=>{if(st)return;st=1;try{g.gain.setTargetAtTime(0,C.currentTime,.04);s.stop(C.currentTime+.3)}catch(e){}if(on.music){MU.gain.cancelScheduledValues(C.currentTime);MU.gain.setTargetAtTime(.3,C.currentTime,.2)}}}})}
function next(){rIdx=(rIdx+1)%RADIO.length;try{localStorage.setItem('undaground.radio2',rIdx)}catch(e){}home();return TR[RADIO[rIdx]].name}
function save(){session();try{localStorage.setItem('undaground.audio',JSON.stringify(on))}catch(e){}}
function setOn(k,v){on[k]=v;save();if(!C)return;if(k==='music')MU.gain.setTargetAtTime(v?.3:0,C.currentTime,.1);if(k==='sfx')FX.gain.setTargetAtTime(v?.8:0,C.currentTime,.05)}
function play(k){if(!C||!on.sfx)return;try{SFX[k]&&SFX[k]()}catch(e){}}
function ad(w){if(C&&on.sfx)adlib(C.currentTime,w,FX)}
// scheduled backing kit for the rhythm game (plays on the SFX bus so it works with music off)
function drumAt(k,dl,nn){if(!C||!on.sfx)return;const t=C.currentTime+Math.max(0,dl);
  if(k==='k'){o('sine',150,t,.12,.5,FX,45);n(t,.015,.2,'highpass',3000,FX)}
  else if(k==='s'){n(t,.16,.3,'bandpass',1500,FX,1.2);n(t+.012,.12,.22,'bandpass',1500,FX,1.2)}
  else if(k==='h')n(t,.03,.07,'highpass',8800,FX);
  else if(k==='b')e808(t,mtof(nn||30),.5,.45,FX);
  else if(k==='p'){const g=C.createGain();g.gain.value=1;g.connect(FX);saw((nn||[54,57,61]).map(x=>x),t,1.55,.09,{dest:g,cut:1800,rv:.3})}}
function hit(lane){if(!C||!on.sfx)return;const t=C.currentTime;if(lane===0)adlib(t,pick2(['yeah','what','huh','ayy']),FX);else if(lane===1){n(t,.16,.32,'bandpass',1500,FX,1.2);n(t+.014,.12,.25,'bandpass',1500,FX,1.2);n(t+.028,.14,.2,'bandpass',1400,FX,1.2)}else{e808(t,41,.45,.6)}}
// ---------- the recording rig (studio.js) ----------
// A loop built layer by layer on its own bus, plus a synthesized voice that can be sung live or scheduled from a saved take.
const rig=(()=>{let R=null,IN=null,DRY,WET,OUT,DK,RS,tm=null;
  function build(){if(IN||!C)return;IN=C.createGain();OUT=C.createGain();DRY=C.createGain();DRY.gain.value=.74;WET=C.createGain();WET.gain.value=0;const sh=C.createWaveShaper(),lp=C.createBiquadFilter();sh.curve=CURVE;lp.type='lowpass';lp.frequency.value=6500;
    IN.connect(DRY);DRY.connect(OUT);IN.connect(sh);sh.connect(lp);lp.connect(WET);WET.connect(OUT);OUT.connect(M);DK=C.createGain();DK.connect(IN);
    RS=C.createGain();const cv=C.createConvolver(),cg=C.createGain();cv.buffer=RV.buffer;cg.gain.value=.55;RS.connect(cv);cv.connect(cg);cg.connect(OUT)}
  function pump(){if(!R||!C)return;const sp=15/R.bpm,lim=C.currentTime+.16;for(;;){const t=R.t0+R.i*sp;if(t>lim)break;const i=R.i++;if(t>C.currentTime-.02)try{R.fn(i,t,sp)}catch(e){console.error('rig '+e.message)}}}
  const start=(bpm,fn)=>{stop();if(!C)return;build();if(C.state!=='running'&&!held)try{C.resume()}catch(e){}const t=C.currentTime;OUT.gain.cancelScheduledValues(t);OUT.gain.setValueAtTime(on.sfx||on.music?.85:0,t+.01);DK.gain.cancelScheduledValues(t);DK.gain.setValueAtTime(1,t);R={bpm,fn,t0:t+.14,i:0};tm=setInterval(pump,25);pump()};
  // stop: whatever is already ringing fades with the bus
  function stop(){if(tm){clearInterval(tm);tm=null}if(R&&C&&OUT){const t=C.currentTime;OUT.gain.cancelScheduledValues(t);OUT.gain.setTargetAtTime(0,t,.04)}R=null}
  const loud=v=>{if(!C||!IN)return;const t=C.currentTime;DRY.gain.setTargetAtTime(v?.2:.74,t,.03);WET.gain.setTargetAtTime(v?.42:0,t,.03)};
  const I={
    k(t,v){o('sine',150,t,.13,v,IN,45);n(t,.015,v*.45,'highpass',3000,IN);DK.gain.setValueAtTime(.4,t);DK.gain.setTargetAtTime(1,t+.02,.07)},
    s(t,v){n(t,.16,v,'bandpass',1500,IN,1.2);n(t+.012,.12,v*.75,'bandpass',1500,IN,1.2);n(t+.024,.14,v*.6,'bandpass',1400,IN,1.2);n(t,.08,v*.35,'bandpass',2000,RS)},
    h(t,v,op){n(t,op?.16:.03,v,'highpass',op?7000:8800,IN)},
    stick(t,v){o('square',1900,t,.03,v,IN,1200);n(t,.02,v,'highpass',5000,IN)},
    b(t,nn,dur,v,gl,hard){const x=C.createOscillator(),g=C.createGain(),d=C.createWaveShaper(),lp=C.createBiquadFilter(),f=mtof(nn);d.curve=hard?CURVE2:CURVE;x.type='sine';x.frequency.setValueAtTime(f*2.6,t);x.frequency.exponentialRampToValueAtTime(f,t+.05);if(gl!=null){x.frequency.setValueAtTime(f,t+dur*.62);x.frequency.exponentialRampToValueAtTime(mtof(gl),t+dur*.92)}
      lp.type='lowpass';lp.frequency.value=hard?950:600;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v,t+dur*.85);g.gain.exponentialRampToValueAtTime(.0001,t+dur);x.connect(d);d.connect(lp);lp.connect(g);g.connect(IN);x.start(t);x.stop(t+dur+.05)},
    saw(t,ns,dur,v,op){saw(ns,t,dur,v,Object.assign({dest:DK},op))},
    bell(t,nn,dur,v){o('sine',mtof(nn),t,dur,v,DK);o('triangle',mtof(nn+12),t,dur*.5,v*.35,DK);o('sine',mtof(nn),t,dur,v*.5,RS)},
    keys(t,ns,dur,v){ns.forEach((x,i)=>{o('triangle',mtof(x),t+i*.012,dur,v,DK,null,.01);o('sine',mtof(x+12),t+i*.012,dur*.5,v*.3,DK);o('sine',mtof(x),t,dur,v*.3,RS)})},
    sq(t,nn,dur,v){const x=C.createOscillator(),g=C.createGain(),f=C.createBiquadFilter();x.type='square';x.frequency.value=mtof(nn);f.type='lowpass';f.frequency.value=2600;env(g,t,v,.004,dur);x.connect(f);f.connect(g);g.connect(DK);const q=C.createGain();q.gain.value=.35;g.connect(q);q.connect(RS);x.start(t);x.stop(t+dur+.05)},
    ad(t,w){adlib(t,w,IN)}};
  // the singer: two saws through moving formants, with a tuned double, a space send and a blown-out path
  const FXV={clean:[1,.12,0,0,0],tuned:[.9,.22,.16,0,.55],drown:[.8,1.6,.5,0,.4],blown:[.35,.15,.1,.3,.4]};
  function voice(){if(!C)return null;build();const t=C.currentTime,g=C.createGain(),mx=C.createGain(),a=C.createOscillator(),b=C.createOscillator(),b2=C.createGain(),vib=C.createOscillator(),vg=C.createGain(),sum=C.createGain();sum.gain.value=2.7;a.type=b.type='sawtooth';b.detune.value=13;b2.gain.value=0;a.connect(mx);b.connect(b2);b2.connect(mx);vib.frequency.value=5.6;vg.gain.value=4;vib.connect(vg);vg.connect(a.detune);vg.connect(b.detune);
    const F=[0,1,2].map(k=>{const f=C.createBiquadFilter(),q=C.createGain();f.type='bandpass';f.Q.value=k?8:5;f.frequency.value=VOW.a[k];q.gain.value=[1.25,.95,.5][k];mx.connect(f);f.connect(q);q.connect(g);return f}),bd=C.createBiquadFilter(),bg=C.createGain();bd.type='lowpass';bd.frequency.value=420;bg.gain.value=.16;mx.connect(bd);bd.connect(bg);bg.connect(g);
    g.gain.value=0;const dry=C.createGain(),sp=C.createGain(),ec=C.createGain(),hot=C.createGain(),sh=C.createWaveShaper(),dl=C.createDelay(1.2),fb=C.createGain(),pre=C.createGain();sh.curve=CURVE2;pre.gain.value=3;dl.delayTime.value=.32;fb.gain.value=.38;
    g.connect(dry);dry.connect(sum);g.connect(sp);sp.connect(RS);g.connect(ec);ec.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(sum);g.connect(pre);pre.connect(sh);sh.connect(hot);hot.connect(sum);sum.connect(OUT);a.start(t);b.start(t);vib.start(t);let gl=.012;
    const api={on(t,m){const f=mtof(m);[a,b].forEach(x=>x.frequency.setTargetAtTime(f,t,.002));g.gain.setTargetAtTime(.34,t,.012)},
      to(t,m){const f=mtof(m);[a,b].forEach(x=>x.frequency.setTargetAtTime(f,t,gl))},off(t){g.gain.setTargetAtTime(0,t,.022)},
      // a new syllable: dip, consonant, new mouth shape
      syl(t,v,c,sung){if(sung){g.gain.setTargetAtTime(.1,t-.02<C.currentTime?C.currentTime:t-.02,.008);g.gain.setTargetAtTime(.34,t+.018,.012)}const V=VOW[v]||VOW.a;F.forEach((f,k)=>f.frequency.setTargetAtTime(V[k],t,.018));if(c&&sung)n(t,.035,/[sxz]/.test(c)?.1:.06,c==='h'?'bandpass':'highpass',/[sxz]/.test(c)?6500:c==='h'?1500:3200,IN)},
      vib(x){vg.gain.setTargetAtTime(x?38:4,C.currentTime,.05)},
      fx(k){const e=FXV[k]||FXV.tuned,t=C.currentTime;[dry,sp,ec,hot,b2].forEach((q,i)=>q.gain.setTargetAtTime(e[i]*(q===hot?.5:1),t,.04));gl=k==='clean'?.03:.005},
      kill(){const t=C.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.03);[a,b,vib].forEach(x=>{try{x.stop(t+.3)}catch(e){}});setTimeout(()=>{try{sum.disconnect();sp.disconnect();fb.disconnect()}catch(e){}},1600)}};api.fx('tuned');return api}
  return {start,stop,I,voice,loud,get on(){return !!R},get t(){return C?C.currentTime:0},beat(){return R&&C&&C.state==='running'?{b:(C.currentTime-R.t0)*R.bpm/60,bpm:R.bpm}:null}}})();
// where the music is right now, in beats, so the whole cast can move to it
let bt0=0,bar0=0;function beat(){if(rig.on)return rig.beat();if(!C||!mode||C.state!=='running'||!TR[mode])return null;const b=TR[mode].bpm;if(TR[mode].sample){if(!SRC)return null;return {b:(SRC.b0||0)+(C.currentTime-(SRC.t0||0))*(SRC.r||1)*b/60,bpm:b}}return {b:(bar*16+step%16)/4-(nt-C.currentTime)*b/60,bpm:b}}
return {rig,beat,rate,muffle,dip,tone,hold,wake,get held(){return held},get lat(){return C?(C.outputLatency||C.baseLatency||0):0},bpmOf:k=>TR[k]?TR[k].bpm:0,get an(){return AN},get t(){return C?C.currentTime:0},drumAt,init,play,music,home,setHome,next,vox,clip,ad,hit,setOn,on,get mode(){return mode},get track(){return TR[homeK||RADIO[rIdx]].name},get now(){return mode&&TR[mode]?TR[mode].name:''}};
})();
