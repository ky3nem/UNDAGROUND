// UNDAGROUND v11.1 · the studio. You make the actual song, start to finish, on one live loop:
//  1. COOK     stack a melody, an 808 and drums by ear. What you keep is the beat you rap on.
//  2. TAKE     sing it with your finger: slide to find the note, hold to sing, let go to breathe, tap the ad-libs
//  3. PUNCH IN redo the weak lines
//  4. PLAYBACK hear the song you just made, pick how the vocal sits, print it
// Beat sessions (mode 'beat') are finger drumming on four pads instead.
// Same contract as before: studioSession(title,{words,bars,bpm,mode,g,by}) resolves to a score from 0 to 1.
// The finished take is left in TAKES.last, and TAKES.play(song) plays a saved one back.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const FAST=()=>window.ST_FAST||1,AUTO=()=>window.ST_AUTO,sleep=ms=>new Promise(r=>setTimeout(r,ms/FAST()));
Object.assign(ACH,{st_one:'One take'});

// =====================================================================
// THE MUSIC
// =====================================================================
const MIN=[0,2,3,5,7,8,10,12],MAJ=[0,2,4,5,7,9,11,12];
// k: the key · dr: kick, snare, hats · bs: 808 rhythm [step, length] · sl/lp/ad: how the vocal moves (slides, leaps, extra ad-libs) · fx: how well each vocal chain suits it
const KIT={
 rage:{bpm:150,k:54,sc:MIN,in:'saw',dr:[[0,3,10],[8],'fast'],bs:[[0,3],[3,5],[10,6]],hard:1,sl:.1,lp:4,ad:.8,fx:{drown:.35,blown:1}},
 jerk:{bpm:142,k:55,sc:MIN,in:'sq',dr:[[0,3,6,10],[4,12],'eight'],bs:[[0,3],[6,3],[10,5]],sl:.12,lp:3,ad:.7,fx:{drown:.4,blown:.95}},
 plugg:{bpm:132,k:53,sc:MAJ,in:'bell',dr:[[0,7,10],[8],'plugg'],bs:[[0,6],[10,6]],sl:.35,lp:2,ad:.3,fx:{drown:1,blown:.25}},
 dark:{bpm:124,k:52,sc:MIN,in:'pad',dr:[[0,7,10],[8],'roll'],bs:[[0,7],[7,3],[10,6]],sl:.3,lp:2,ad:.35,fx:{drown:1,blown:.6}},
 pluggnb:{bpm:134,k:51,sc:MAJ,in:'keys',dr:[[0,6,9],[4,12],'plugg'],bs:[[0,5],[6,3],[9,6]],sl:.45,lp:2,ad:.3,fx:{drown:.95,blown:.2}},
 digi:{bpm:152,k:57,sc:MAJ,in:'chip',dr:[[0,4,8,12],[4,12],'off'],bs:[[0,2],[4,2],[8,2],[12,3]],sl:.15,lp:5,ad:.6,fx:{drown:.65,blown:.9}}};
const PMIN=[[0,5,2,6],[0,3,5,4],[5,6,0,0],[0,2,5,6]],PMAJ=[[3,4,2,5],[0,4,5,3],[3,2,1,4],[0,5,3,4]];
const _=null,ARP=[[0,_,_,2,_,_,1,_,3,_,_,2,_,_,1,_],[3,_,2,_,1,_,0,_,3,_,2,_,1,_,2,_],[0,_,_,_,1,_,2,_,_,_,3,_,_,_,_,_],[2,_,3,_,_,2,_,1,_,_,0,_,1,_,_,_],[0,1,2,_,3,_,2,1,_,_,0,1,2,_,_,_]];
const LOOPN=['COLD HALLWAY','GLASS TEETH','MOTEL POOL','NIGHT BUS','ARCADE RAIN','FAKE DIAMOND','SLEEP DEBT','PORCH LIGHT','STATIC KISS','ELEVATOR 9','GHOST KITCHEN','MALL FOUNTAIN'];
const BASSN=['TRUNK RATTLE','NEIGHBOR HATES IT','SUBFLOOR','LOW TIDE','BLOWN CONE','CEILING DUST'],DRUMN=['FOUR DEEP','PARKING LOT','STAIRWELL','SHOEBOX','BROKEN SAMPLER','LUNCH TABLE'];
const sem=(sc,d)=>sc[((d%7)+7)%7]+12*Math.floor(d/7),kit=R=>KIT[R.g]||KIT.rage,prog=R=>(kit(R).sc===MAJ?PMAJ:PMIN)[R.m[0]];
const low=n=>{while(n>38)n-=12;while(n<26)n+=12;return n};
const midi=(R,l)=>{const s=kit(R).sc,a=Math.floor(l),f=l-a;return R.k+s[cl(a,0,7)]+(f?(s[cl(a+1,0,7)]-s[cl(a,0,7)])*f:0)};
// drums for this recipe, as 16-step rows: the right kit, another genre's kit, or the right kit played by someone falling over
function rows(R){const K=R.d==='alt'?KIT[R.o]||KIT.rage:kit(R),d=K.dr;if(R.d==='off')return [d[0].map(x=>(x+(x%3?1:2))%16),d[1].map(x=>(x+15)%16),d[2],1];return [d[0],d[1],d[2],0]}
const GATE=[1,1,0,1,1,0,1,0,1,1,0,1,1,0,1,1];
// one 16th of the beat. on: which layers are in (m, b, d)
function beatStep(R,i,t,sp,on){if(R.lab)return LAB.step(R.lab,i,t,sp,on);const I=AU.rig.I,K=kit(R),k=i%16,bi=Math.floor(i/16)%4,P=prog(R),d=P[bi],ch=[0,2,4].map(x=>R.k+sem(K.sc,d+x));
  if(on.m&&R.m){const a=ARP[R.m[1]][k],n=a==null?null:R.k+sem(K.sc,d+[0,2,4,7][a]);
    if(K.in==='saw'){if(!k)I.saw(t,ch,sp*16,.13,{gate:GATE,sp,cut:3600,hard:true});if(n!=null)I.saw(t,[n+12],sp*1.4,.055,{cut:4200,voices:[-10,10]})}
    else if(K.in==='pad'){if(!k)I.saw(t,ch.map(x=>x-12),sp*16,.085,{a:.25,cut:850,voices:[-8,8]});if(n!=null)I.sq(t,n,sp*1.8,.045)}
    else if(K.in==='keys'){if(k===0||k===6)I.keys(t,ch.concat(R.k+sem(K.sc,d+6)),sp*(k?9:6),.045);if(n!=null&&k%4===0)I.bell(t,n+12,sp*5,.05)}
    else if(K.in==='bell'){if(!k)I.keys(t,ch,sp*15,.028);if(n!=null)I.bell(t,n+12,sp*5,.075)}
    else{if(!k||k===8)I.keys(t,ch,sp*7,.03);if(n!=null)I.sq(t,n+(K.in==='chip'?12:0),sp*1.3,.06)}}
  if(on.b&&R.b){const hard=K.hard?1:0;if(R.b==='lazy'){if(k===0)I.b(t,low(R.k+sem(K.sc,P[0])),sp*14,.36,null,hard)}
    else K.bs.forEach(([s,l],j)=>{if(s===k){const n=low(R.k+sem(K.sc,d)+(R.b==='off'?1:0));I.b(t,n,sp*l,.4,j===K.bs.length-1&&bi%2?n+12:null,hard)}})}
  if(on.d&&R.d){const r=rows(R),lt=r[3]?sp*(.18+.3*((i*7)%5)/5):0;if(r[0].includes(k))I.k(t+lt,.5);if(r[1].includes(k))I.s(t+lt,.32);
    const h=r[2],q=(bi*7+k)%16;if(h==='fast'){I.h(t+lt,k%2?.05:.09)}else if(h==='eight'){if(k%2===0)I.h(t+lt,.09)}else if(h==='off'){if(k%4===2)I.h(t+lt,.1,true);else if(k%2===0)I.h(t+lt,.05)}
    else if(k%2===0){I.h(t+lt,k%4?.06:.09);if((k===14||k===6)&&q<9)for(let x=1;x<(h==='roll'?4:3);x++)I.h(t+x*sp*2/(h==='roll'?4:3),.05)}}}

// ---------- words ----------
const CPL=[
 ['Mama said be patient, I was moving too fast','Now I\'m in the booth tryna make this one last'],
 ['Pulled up to the function, ice dripping like rain','Everybody looking at the glow on my chain'],
 ['Late nights in the studio, ain\'t seen the sun','Ran it back a hundred times until the verse done'],
 ['Started with a laptop and a cracked mic','Now they play it at the party every night'],
 ['Opps in my comments, they be typing all day','Never see \'em outside, they don\'t know the way'],
 ['Diamonds on my neck and they colder than snow','Sold out every city so they adding a show'],
 ['Everybody switching when the money get tight','Only real ones left when I look to my right'],
 ['Hit the stage running and the crowd went wild','Mama in the front row like I\'m still her child'],
 ['Grew up with nothing but a pen and a pad','Now I\'m buying everything I never had'],
 ['Ride through the city with the windows down','Every block I pass, they know I run the town'],
 ['Haters keep talking but I don\'t hear a thing','Hook so catchy that the whole room sing'],
 ['Started off broke, now I\'m counting it up','Pour it to the top, they can\'t fill my cup'],
 ['Told \'em I was coming, they ain\'t take it for real','Now they hit my phone every day for a deal'],
 ['Basement full of smoke and a beat on loop','Me and all my day ones, it\'s the same old group'],
 ['Out of town show and the van broke down','Still made it to the stage, still the talk of the town'],
 ['Phone on do not disturb, I\'m locked in','Every time I lose I just come back again']];
const HOOKS=['run it back again','they gon\' play it loud','can\'t nobody tell me nothing','all night long','I been on my own','turn the lights off'];
const ADS=['YEAH','WHAT','AYY','HUH','OOH'];
function syls(w){const c=w.toLowerCase().replace(/[^a-z]/g,'');if(!c)return ['a'];const m=c.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]*$|[^aeiouy](?=[^aeiouy]))?/g)||[c];if(m.length>1&&/^[^aeiouyl]+e[sd]?$/.test(m[m.length-1])){const x=m.pop();m[m.length-1]+=x}return m}
const mouth=s=>{const v=(s.match(/[aeiouy]/)||['a'])[0],c=/^[^aeiouy]/.test(s)?s[0]:'';return {v:v==='y'?'i':v,c}};
// a line of lyrics becomes 4 to 7 sung notes over eight beats; the last word is held, then there is room to breathe
function lay(text,mel,K,hook){const ws=text.split(/\s+/).filter(Boolean),last=ws.pop(),G=[];ws.forEach(w=>{const n=syls(w).length,g=G[G.length-1];if(g&&g.n<2&&g.n+n<=3||g&&g.n===2&&n===1&&G.length>4){g.w+=' '+w;g.n+=n}else G.push({w,n})});
  const tot=G.reduce((a,g)=>a+g.n,0),u=Math.min(.5,5.25/Math.max(1,tot));let b=0;const N=[];G.forEach((g,i)=>{const l=Math.max(2,Math.round(g.n*u*8))/8;N.push({b,l,a:mel[i%mel.length],z:mel[i%mel.length],w:g.w,go:0});b+=l});
  const l=cl(6.6-b,.75,hook?2:1.5);N.push({b,l,a:mel[mel.length-1],z:mel[mel.length-1],w:last,go:hook?1:0});
  N.forEach((n,i)=>{if(i<N.length-1&&n.l>=.75&&Math.random()<K.sl){const to=N[i+1].a;if(to!==n.a)n.z=n.a+Math.sign(to-n.a)*Math.min(2,Math.abs(to-n.a))}});
  const end=b+l,ad=end<=5.9&&Math.random()<K.ad?[{b:6.4,w:pk(ADS)},{b:7.2,w:pk(ADS)}]:[{b:7,w:pk(ADS)}];return wire({n:N,ad,c:'',ah:[]})}
// where each syllable starts, in eighths of a beat
function wire(L){L.sy={};L.n.forEach(n=>{const s=n.w.split(/\s+/).flatMap(syls);s.forEach((x,i)=>{L.sy[Math.round((n.b+n.l*i/s.length)*8)]=mouth(x)})});return L}
function motif(K,hi){let v=hi?pk([4,5,6]):pk([1,2,3]);const m=[v];for(let i=0;i<7;i++){let s=Math.random()<.22?pk([K.lp,-K.lp]):pk([1,-1,1,-1,2,-2]);if(v+s>7||v+s<0)s=-s;v=cl(v+s,0,7);if(i>0&&v===m[i-1]&&v===m[Math.max(0,i-2)])v=cl(v+1,0,7);m.push(v)}m[7]=pk(hi?[7,4]:[0,2,4]);return m}
function writeSong(R,full,title){const K=kit(R),c=shuf(CPL).slice(0,full?2:1),A=motif(K),B=motif(K,1),L=[],end=(m,e)=>m.slice(0,7).concat(e),T=title?title.replace(/\s*\(.*?\)\s*/g,' ').trim():pk(['run it up','no sleep','too loud','way up']);
  c.forEach((p,i)=>{L.push(lay(p[0],end(A,A[7]),K));L.push(lay(p[1],end(A,pk([0,2,4])),K))});
  const tw=T.split(/\s+/).length<=2?`${T}, ${T}, ${pk(HOOKS)}`:`${T}, ${pk(HOOKS)}`;L.push(lay(tw,end(B,7),K,1));if(full)L.push(lay(tw,end(B,4),K,1));return L}
// a saved take is small: notes, what was sung, and which ad-libs landed
const pack=(R,sc)=>({lab:R.lab||undefined,g:R.g,k:R.k,bpm:R.bpm,m:R.m,b:R.b,d:R.d,o:R.o,fx:R.fx,sc:Math.round(sc*100),L:R.L.map(l=>({n:l.n.map(n=>[n.b,n.l,n.a,n.z,n.w,n.go]),c:l.c,a:l.ah}))});
const unpack=T=>Object.assign({},T,{L:T.L.map(l=>wire({n:l.n.map(n=>({b:n[0],l:n[1],a:n[2],z:n[3],w:n[4],go:n[5]})),c:l.c,ah:l.a,ad:l.a}))});
// play one 16th of a recorded line through a voice
function singStep(R,V,L,k,t,sp,st){if(!V)return;for(let h=0;h<2;h++){const j=k*2+h,ch=L.c[j]||'-',tt=t+h*sp/2,sy=L.sy[j];if(ch==='-'){if(st.on){V.off(tt);st.on=0}}else{const m=midi(R,parseInt(ch,36)/2);if(!st.on){V.on(tt,m);st.on=1}else if(ch!==st.ch)V.to(tt,m);if(sy)V.syl(tt,sy.v,sy.c,true)}st.ch=ch}
  L.ah.forEach(a=>{if(Math.floor(a.b*4)===k)AU.rig.I.ad(t+(a.b*4-k)*sp,a.w.toLowerCase())})}
const best=(R,av)=>['clean','tuned','drown','blown'].map(f=>[f,mixv(R,f,av)]).sort((a,b)=>b[1]-a[1])[0][0];
const mixv=(R,f,av)=>f==='clean'?(av>=.88?1:av>=.72?.5:.12):f==='tuned'?(av<.8?.85:.72):cl(kit(R).fx[f]+(f==='drown'&&av<.6?.1:0),0,1);
const FXN={clean:['Clean','Nothing to hide behind. Only if the take is perfect.'],tuned:['Tuned','Fixes the weak notes. The safe choice.'],drown:['Drowned','Lost in space. Slow and pretty songs love it.'],blown:['Blown out','In the red. Loud songs love it.']};
const BFX={tight:['Straight','Dead on the grid. Only if your hands were tight.'],swing:['Swung','Leans back. Hides loose timing.'],blown:['Blown out','In the red. Better when the beat is busy.']};

// =====================================================================
// THE ROOM (shared shell: 3D booth on top, the work below)
// =====================================================================
function room(title,steps,quit){
  const el=document.createElement('div');el.className='rbx stx';
  el.innerHTML=`<div class="stHost" id="stHost"></div><div class="stTop"><div class="rbHd"><b>${esc(title)}</b><button type="button" class="rbQuit" id="stQuit">${quit}</button></div>
   <div class="stSteps">${steps.map(s=>`<span>${s}</span>`).join('')}</div></div>
   <div class="stSay"><small id="stWho"></small><b id="stTalk"></b></div>
   <div class="stTime"><i id="stTimeI"></i></div><div class="stArea" id="stArea"></div><div class="stHint" id="stHint"></div>`;
  document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));const Q=s=>el.querySelector(s);
  const A={el,Q,B:0,bpm:140,over:false,fr:null,prev:AU.mode,V:null};
  try{G3.mount(Q('#stHost'));G3.setScene('studio',{v:S.fans>=2e5?'loft':'studio'},S.look)}catch(e){console.error('booth '+e.message)}
  A.step=i=>el.querySelectorAll('.stSteps span').forEach((s,j)=>s.className=j<i?'ok':j===i?'on':'');
  A.say=(w,t)=>{Q('#stWho').textContent=w;Q('#stTalk').textContent=t};A.hint=t=>{Q('#stHint').textContent=t};
  A.bar=v=>{const i=Q('#stTimeI');i.style.width=cl(v*100,0,100)+'%';i.className=v<.25?'hot':''};
  A.mode=(m,e)=>{try{G3.setMode('p',m,e)}catch(x){}};A.shot=(a,b,la,lb,d)=>{try{G3.shot(a,b,la,lb,d)}catch(x){}};A.do=(m)=>{try{G3.act('p',m)}catch(x){}};
  // one clock: real time, gently steered to the audio so the screen and the speakers agree
  let last=performance.now();const f=now=>{if(A.over)return;const dt=Math.min(.06,(now-last)/1000)*FAST();last=now;A.B+=dt*A.bpm/60;const q=FAST()===1&&AU.rig.beat();if(q){const d=q.b-AU.lat*q.bpm/60-A.B;if(Math.abs(d)>.5)A.B+=d;else A.B+=d*Math.min(1,dt*6)}if(A.fr)try{A.fr(dt)}catch(e){console.error('studio '+e.message+' '+(e.stack||'').split('\n')[1]);A.fr=null;A.bail&&A.bail()}requestAnimationFrame(f)};requestAnimationFrame(f);
  A.roll=(bpm,fn)=>{A.bpm=bpm;AU.rig.start(bpm,fn);A.B=-.14*bpm/60};
  const vis=()=>AU.hold(document.hidden);document.addEventListener('visibilitychange',vis);
  const kd=e=>{if(A.kd&&!e.repeat)A.kd(e);else if(A.kr&&e.repeat)A.kr(e)},ku=e=>{if(A.ku)A.ku(e)};document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  {const gc=document.querySelector('.gcChip button');gc&&gc.click()}// a genre clip still playing would sit on top of the session
  AU.music(null);
  A.end=()=>{if(A.over)return;A.over=true;document.removeEventListener('visibilitychange',vis);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);if(A.V)A.V.kill();AU.rig.loud(0);AU.rig.stop();el.classList.remove('on');setTimeout(()=>el.remove(),250);if(A.prev)AU.music(A.prev);else AU.home();refreshHome()};
  return A}
const LOOK={// camera angles on the booth
  desk:A=>A.shot([1.4,1.75,1.2],[.9,1.6,.7],[-1.1,1.25,-1.9],[-1.5,1.25,-1.9],14),
  mic:A=>A.shot([-1.75,1.62,.15],[-2.05,1.6,-.1],[-2.4,1.5,-1.8],[-2.4,1.5,-1.8],16),
  side:A=>A.shot([-3.7,1.6,-.3],[-3.3,1.55,0],[-2.4,1.45,-1.8],[-2.4,1.45,-1.8],12),
  wide:A=>A.shot([-1.2,1.5,1.5],[-2,1.5,1],[-2.3,1.2,-1.8],[-2.4,1.25,-1.8],12)};
function canvas(area){const c=document.createElement('canvas');c.className='stCv';area.innerHTML='';area.appendChild(c);const g={c,x:c.getContext('2d')};g.fit=()=>{const r=c.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);if(!r.width)return;if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}g.w=r.width;g.h=r.height;g.r=r;g.x.setTransform(d,0,0,d,0,0)};g.fit();return g}

// ---------- the vocal ribbon: used for the take, the warm-up, punch-ins and playback ----------
function ribbon(g,R,P){const {x,w,h}=g,sb=P.b,ppb=w<700?w*.19:w*.095,x0=w<700?w*.24:w*.26,T=26,Bt=h-8,lh=(Bt-T)/8,Y=l=>Bt-(l+.5)*lh,X=b=>x0+(b-sb)*ppb,F=getComputedStyle(document.body).getPropertyValue('--disp')||'sans-serif';g.lane=y=>cl((Bt-y)/lh-.5,0,7);
  x.clearRect(0,0,w,h);for(let l=0;l<8;l++){x.fillStyle=l%2?'rgba(255,255,255,.028)':'rgba(255,255,255,.055)';x.fillRect(0,Y(l)-lh/2,w,lh)}
  for(let b=Math.floor(sb-2);b<sb+w/ppb;b++){x.fillStyle=b%4===0?'rgba(255,255,255,.2)':'rgba(255,255,255,.07)';x.fillRect(X(b),T,1,Bt-T)}
  const a0=Math.max(0,Math.floor((sb-3)/8)),a1=Math.min(R.L.length-1,Math.floor((sb+w/ppb)/8)),nh=lh*.8;x.textBaseline='middle';x.textAlign='left';
  for(let i=a0;i<=a1;i++){if(P.only!=null&&i!==P.only)continue;const L=R.L[i],o=i*8;
    L.n.forEach(n=>{const X1=X(o+n.b)+1.5,X2=X(o+n.b+n.l)-1.5;if(X2<-20||X1>w+20)return;const y1=Y(n.a),y2=Y(n.z),past=o+n.b+n.l<sb,sk=()=>{x.beginPath();x.moveTo(X1,y1-nh/2);x.lineTo(X2,y2-nh/2);x.lineTo(X2,y2+nh/2);x.lineTo(X1,y1+nh/2);x.closePath()};
      sk();x.fillStyle=past?'rgba(16,16,16,.8)':n.go?'#3a2c08':'#1c1c1c';x.fill();x.lineWidth=1.5;x.strokeStyle=past?'#444':n.go?'#ffc94a':'#cfcfcf';x.stroke();
      // the words: one line if they fit, two if they don't, white until sung and black on the part you hit
      const t=n.w.toUpperCase(),ww=X2-X1-9,mid=t.lastIndexOf(' ',Math.ceil(t.length*.6)),fit=(q,mx)=>{x.font=`900 20px ${F}`;return Math.min(mx,20*ww/Math.max(1,...q.map(s=>x.measureText(s).width)))};let q=[t],fs=fit(q,Math.min(26,nh*.62));if(mid>0){const q2=[t.slice(0,mid),t.slice(mid+1)],f2=fit(q2,Math.min(22,nh*.42));if(f2>fs)q=q2,fs=f2}fs=Math.max(7,fs);
      const txt=c=>{x.font=`900 ${fs}px ${F}`;x.fillStyle=c;q.forEach((s,i)=>x.fillText(s,X1+5,y1+(y2-y1)*.3+1+(i-(q.length-1)/2)*fs*1.04))};txt(past?'#777':n.go?'#ffdf94':'#fff');
      if(L.ok){x.save();sk();x.clip();x.beginPath();for(let j=Math.round(n.b*8),j1=Math.round((n.b+n.l)*8);j<j1;j++)if(L.ok[j])x.rect(X(o+j/8)-.5,T,ppb/8+1,Bt-T);x.clip();x.fillStyle=n.go?'#ffc94a':'#fff';x.fillRect(X1,T,X2-X1,Bt-T);txt('#000');x.restore()}});
    L.ad.forEach(a=>{const cx=X(o+a.b);if(cx<-40||cx>w+60)return;const hit=a.hit||P.play,cy=(T+Bt)/2,rr=Math.min(26,lh*.95);x.strokeStyle=hit?'#fff':'rgba(255,45,70,.55)';x.lineWidth=1.5;x.setLineDash([5,5]);x.beginPath();x.moveTo(cx,T);x.lineTo(cx,Bt);x.stroke();x.setLineDash([]);x.beginPath();x.arc(cx,cy,rr,0,7);x.fillStyle=hit?'#fff':'#ff2d46';x.fill();x.font=`900 ${rr*.62}px ${F}`;x.textAlign='center';x.fillStyle=hit?'#000':'#fff';x.fillText(a.w,cx,cy+1);if(!hit&&!P.play){x.font='700 10px monospace';x.fillStyle='#ff8a96';x.fillText('TAP',cx,cy+rr+11)}x.textAlign='left'});
    const e=L.n[L.n.length-1],bx=X(o+e.b+e.l+.12);if(!P.play&&bx>0&&bx<w){x.font='700 10px monospace';x.fillStyle='rgba(255,255,255,.55)';x.fillText('LET GO · BREATHE',bx,T+9)}
    // what was sung
    if(L.c){x.lineWidth=3.5;x.lineJoin='round';x.strokeStyle='#ff2d46';x.beginPath();let up=1;for(let j=0;j<64;j++){const ch=L.c[j]||'-',px=X(o+(j+.5)/8);if(ch==='-'||px>x0){up=1;continue}const py=Y(parseInt(ch,36)/2);if(up){x.moveTo(px,py);up=0}else x.lineTo(px,py)}x.stroke()}}
  // fade the past, then the needle and the voice
  const gr=x.createLinearGradient(0,0,x0,0);gr.addColorStop(0,'rgba(3,3,3,.92)');gr.addColorStop(1,'rgba(3,3,3,0)');x.fillStyle=gr;x.fillRect(0,T,x0,Bt-T);x.fillStyle='#fff';x.fillRect(x0-1,T-6,2,Bt-T+6);
  if(P.v!=null){const y=Y(P.v),rad=cl(lh*.42,9,17);if(P.goal!=null){x.strokeStyle='rgba(255,255,255,.5)';x.setLineDash([3,4]);x.lineWidth=2;x.beginPath();x.arc(x0,Y(P.goal),rad+7,0,7);x.stroke();x.setLineDash([])}
    x.beginPath();x.arc(x0,y,rad,0,7);x.fillStyle=P.choke?'#5a0a14':P.sing?(P.good?'#fff':'#ff2d46'):'#222';x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke();if(P.air!=null){x.lineWidth=4;x.strokeStyle=P.air<.28?'#ff2d46':'#fff';x.beginPath();x.arc(x0,y,rad+5,-Math.PI/2,-Math.PI/2+Math.PI*2*P.air);x.stroke()}}
  if(P.msg&&P.msgT>0){x.globalAlpha=Math.min(1,P.msgT*3);x.font=`900 ${Math.min(30,w*.07)}px ${F}`;x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=5;x.strokeText(P.msg,x0+18,T+26);x.fillText(P.msg,x0+18,T+26);x.globalAlpha=1}
  if(P.count){x.font=`900 ${Math.min(120,h*.42)}px ${F}`;x.textAlign='center';x.fillStyle='rgba(255,255,255,.92)';x.strokeStyle='#000';x.lineWidth=8;x.strokeText(P.count,w/2,h/2);x.fillText(P.count,w/2,h/2);x.textAlign='left'}}

// =====================================================================
// THE SESSION
// =====================================================================
const good=s=>s>=.92?'FIRE':s>=.78?'CLEAN':s>=.55?'OKAY':'ROUGH';
const gradeOf=a=>a>.88?'S':a>.74?'A':a>.58?'B':a>.4?'C':'D';
// tiny piano-roll pictures so the choices can be read as well as heard
function pic(R,kind){const K=kit(R),P=prog(R),W=160,H=40,r=(x,y,w,h,f)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h}" fill="${f}"/>`,yy=s=>H-5-((s%12+12)%12)/12*(H-8);let o='';
  if(kind==='d'){const q=rows(R);for(let i=0;i<4;i++)o+=r(i*40,0,1,H,'#444');for(let b=0;b<2;b++){const f=b*80,j=q[3]?2.2:0;q[0].forEach((k,i)=>o+=r(f+k*5+j*(i%2),28,4,9,'#fff'));q[1].forEach(k=>o+=r(f+k*5+j,15,4,9,'#fff'));for(let k=0;k<16;k++)if(q[2]==='fast'||q[2]==='off'?q[2]==='fast'||k%4===2:k%2===0)o+=r(f+k*5+(q[3]?(k*7%5)*.7:0),4,2.4,6,'#999')}}
  else for(let b=0;b<4;b++){const root=sem(K.sc,P[b]);if(kind==='m')ARP[R.m[1]].forEach((a,k)=>{if(a!=null){const s=sem(K.sc,P[b]+[0,2,4,7][a]);o+=r(b*40+k*2.5,H-5-(s+0)/26*(H-6),4.4,3.4,'#fff')}});
    else{o+=r(b*40+1,yy(root)-3,38,9,'#4a4a4a');if(R.b==='lazy')o+=r(b*40+1,yy(sem(K.sc,P[0])),b<4?34:0,3.4,'#fff');else K.bs.forEach(([s,l])=>o+=r(b*40+s*2.5,yy(root+(R.b==='off'?1:0))+(R.b==='off'&&(root%12+12)%12!==11?-3:0),l*2.3,3.4,'#fff'))}}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${o}</svg>`}

window.studioSession=(title,opt)=>new Promise(res=>{
  opt=opt||{};if(opt.mode==='beat')return beatSession(title,opt,res);
  const full=!(opt.bars&&opt.bars<=3),LB=opt.lab||null,ck=full&&!LB,g=LB?LB.p.g:KIT[opt.g]?opt.g:KIT[S&&S.genre]?S.genre:'rage',K=KIT[g],sk=cl((S&&S.skill)||30,0,100),who=(opt.by||pk(['The engineer'])).toUpperCase();
  const R={lab:LB?LB.p:null,g,k:LB?LB.p.k:K.k+pk([-2,-1,0,1,2]),bpm:LB?LB.p.bpm:K.bpm+pk([-3,0,3]),m:[0,0],b:null,d:null,o:pk(Object.keys(KIT).filter(x=>x!==g&&KIT[x].dr[1][0]!==K.dr[1][0])),fx:'tuned',L:[]};
  const steps=ck?['COOK','TAKE','PUNCH IN','PLAYBACK']:['TAKE','PUNCH IN','PLAYBACK'],A=room(title||'Studio session',steps,'Scrap it'),{Q}=A,area=Q('#stArea'),o0=ck?1:0;let beat=LB?LB.tot:0,punched=0,sure=0;
  const close=v=>{if(A.over)return;A.end();res(cl(v,0,1))};A.bail=()=>{TAKES.last=null;close(.4)};
  Q('#stQuit').onclick=()=>{if(!sure){sure=1;Q('#stQuit').textContent='Sure? Tap again';setTimeout(()=>{sure=0;if(!A.over)Q('#stQuit').textContent='Scrap it'},2500);return}AU.play('bad');TAKES.last=null;close(.1)};

  // ---- 1. COOK
  const cook=async()=>{A.step(0);LOOK.desk(A);A.mode('listen');const on={m:1,b:0,d:0};
    const pr=shuf([0,1,2,3]).slice(0,3),ar=shuf([0,1,2,3,4]).slice(0,3),mk=(k,o)=>o.map(v=>({v,R:Object.assign({},R,{[k]:v})}));
    const ST=[['m','PICK A MELODY','No wrong answer. This one sets the mood and the key.',()=>pr.map((p,i)=>[p,ar[i]]),shuf(LOOPN)],['b','FIND THE 808','One of these is in key. Trust your ears, or match the grey bars.',()=>shuf(['ok','lazy','off']),shuf(BASSN)],['d','PICK THE DRUMS','One of these hits. One of these is falling down the stairs.',()=>shuf(['ok','alt','off']),shuf(DRUMN)]];
    const VAL={ok:1,lazy:.6,alt:.65,off:.08},SAY={ok:['That\'s it. Leave it.','Locked. Don\'t touch it.','Oh that knocks.'],lazy:['It works. It\'s sleepy, but it works.'],alt:['Wrong lane, but it bounces.'],off:['That\'s… a choice.','You sure? Okay. You\'re sure.']};let started=0;
    for(const [k,h,hint,mkO,names] of ST){const op=mk(k,mkO());let cur=0,lock=0;on[k]=1;const set=i=>{cur=i;R[k]=op[i].v;paint();AU.play('click')};A.say(h,'Tap to hear it. Tap again to keep it.');A.hint(hint);
      area.innerHTML=`<div class="stLoops">${op.map((q,i)=>`<button type="button" data-i="${i}"><span><b>${names[i]}</b><small>${i+1}</small></span>${pic(q.R,k)}<em>TAP AGAIN TO KEEP</em></button>`).join('')}</div>`;const bt=[...area.querySelectorAll('button')],paint=()=>bt.forEach((b,i)=>b.classList.toggle('on',i===cur));
      R[k]=op[0].v;paint();if(!started){started=1;A.roll(R.bpm,(i,t,sp)=>beatStep(R,i,t,sp,on))}
      const b0=A.B,len=k==='m'?40:56;await new Promise(r=>{const keep=()=>{if(lock)return;lock=1;A.fr=null;r()},hit=i=>{if(lock||!op[i])return;if(i===cur&&bt[i].dataset.h)return keep();set(i);bt.forEach(b=>delete b.dataset.h);bt[i].dataset.h=1};area.onclick=e=>{const b=e.target.closest('button');if(b)hit(+b.dataset.i)};bt[0].dataset.h=1;
        A.kd=e=>{if(/^[123]$/.test(e.key))hit(+e.key-1);else if(e.key==='Enter')keep()};A.fr=()=>{const u=1-(A.B-b0)/len;A.bar(u);if(u<=0)keep()};
        if(AUTO()!=null)setTimeout(()=>{const w=op.findIndex(q=>q.v==='ok');set(w>=0&&Math.random()<AUTO()?w:Math.floor(Math.random()*3));keep()},120/FAST())});if(A.over)return;
      area.onclick=null;A.kd=null;const v=R[k],q=VAL[v];if(q!=null){beat+=q/2;bt[cur].classList.add(q>.8?'good':q>.4?'meh':'bad');A.say(who,pk(SAY[v]));if(q>.8)A.do('nod');else if(q<.2)A.do('facepalm');await sleep(q<.2?1500:1100)}else{bt[cur].classList.add('good');A.say(who,pk(['Yeah. That one.','Good ear.','Okay, I see where this is going.']));await sleep(750)}if(A.over)return}
    A.bar(0)};

  // ---- 2. TAKE. Rolls lines [from, from+n) with one bar of count-in; returns the freshly sung lines
  const roll=(from,n,o)=>new Promise(r=>{o=o||{};const cv=canvas(area),V=A.V=AU.rig.voice(),PV=from?AU.rig.voice():null,st={},all={m:1,b:1,d:1},D=R.L.slice(from,from+n).map(l=>wire({n:l.n,ad:l.ad.map(a=>({b:a.b,w:a.w})),c:'',ah:[],ok:new Array(64).fill(0),wig:0})),old=R.L.slice();for(let i=0;i<n;i++)R.L[from+i]=D[i];
    const F={down:0,y:3,key:0,lane:3},P={b:0,v:3,air:1,sing:0,msg:'',msgT:0,only:n===1?from:null};let lastJ=-1,mute=0,choke=0,sing=0,bot={},wdir=0,wl=3,shotI=-1;const tol=.78+sk/260+(o.warm?.25:0)+(window.perk&&perk('steady')?.2:0),C=[LOOK.mic,LOOK.side,LOOK.wide];
    A.roll(R.bpm,(i,t,sp)=>{const s=i-16+from*32;if(i<16&&i%4===0)AU.rig.I.stick(t,.16);if(s>=0||i>=12&&0)beatStep(R,s,t,sp,all);else if(!from)beatStep(R,i,t,sp,{m:1});if(from&&s<from*32&&s>=0)singStep(R,PV,old[Math.floor(s/32)],s%32,t,sp,st);if(from&&s===from*32&&PV)PV.off(t);
      if(s>=from*32&&s<(from+n)*32){const L=R.L[Math.floor(s/32)],b=(s%32)/4,nn=L.n.find(q=>Math.abs(q.b-b)<.125);if(nn)AU.rig.I.bell(t,midi(R,nn.a)+12,.22,.035)}});// a quiet guide tone on each note
    const press=()=>{const sb=P.b,L=R.L[Math.floor(sb/8)],b=sb-Math.floor(sb/8)*8;if(L&&sb>=from*8-.3)for(const a of L.ad)if(!a.hit&&!a.gone&&Math.abs(a.b-b)<.36){a.hit=1;L.ah.push({b:a.b,w:a.w});mute=1;AU.rig.I.ad(AU.rig.t+.01,a.w.toLowerCase());P.msg=a.w+'!';P.msgT=.6;return}};
    const pos=e=>{const q=cv.c.getBoundingClientRect();F.y=cv.lane?cv.lane(e.clientY-q.top):3};
    cv.c.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.c.setPointerCapture(e.pointerId)}catch(_){}F.id=e.pointerId;F.key=0;pos(e);F.down=1;press()});cv.c.addEventListener('pointermove',e=>{if(F.down&&e.pointerId===F.id)pos(e)});const up=e=>{if(e.pointerId!==F.id)return;F.down=0;mute=0};cv.c.addEventListener('pointerup',up);cv.c.addEventListener('pointercancel',up);
    const mv=e=>{const d=/^(ArrowUp|KeyW)$/.test(e.code)?1:/^(ArrowDown|KeyS)$/.test(e.code)?-1:0;if(d){e.preventDefault();F.y=cl(Math.round(F.y)+d,0,7);return true}};A.kr=e=>{mv(e);if(e.code==='Space')e.preventDefault()};A.kd=e=>{if(mv(e))return;if(e.code==='Space'){e.preventDefault();F.down=1;press()}};A.ku=e=>{if(e.code==='Space'){F.down=0;mute=0}};
    const done=()=>{A.fr=A.kd=A.kr=A.ku=null;if(V)V.kill();if(PV)PV.kill();A.V=null;D.forEach(l=>{l.c=l.c.slice(0,64).padEnd(64,'-');score(l)});r({D,old})};
    A.fr=dt=>{cv.fit();const sb=P.b=A.B-4+from*8,db=dt*A.bpm/60,li=Math.floor(sb/8),L=li>=from&&li<from+n?R.L[li]:null,b=sb-li*8;P.count=sb<from*8?String(Math.min(4,Math.ceil(from*8-sb))):'';P.msgT-=dt;
      if(li!==shotI&&L){shotI=li;C[li%3](A);if(!o.warm)A.say(`LINE ${li+1} OF ${R.L.length}`,L.n.map(q=>q.w).join(' '))}A.bar(1-(sb-from*8)/(n*8));
      const N=L&&L.n.find(q=>b>=q.b&&b<q.b+q.l),goal=N?N.a+(N.z-N.a)*(b-N.b)/N.l:null,ahead=L&&L.n.find(q=>q.b>=b&&q.b-b<.5);
      if(AUTO()!=null&&L){const id=N?li+'-'+N.b:'';if(id&&bot.id!==id){bot.id=id;bot.ok=Math.random()<AUTO()}F.down=N?1:0;if(N)F.y=goal+(bot.ok?(N.go?Math.sin(sb*14)*.6:0):2.4);L.ad.forEach(a=>{if(!a.t&&b>=a.b-.05){a.t=1;if(Math.random()<AUTO())press()}})}
      if(!F.down)mute=0;const want=F.down&&!mute&&sb>from*8-.5;if(choke>0)choke-=db;const now=want&&choke<=0;P.air=cl(P.air+(now?-db/9.5:db/2.2),0,1);if(P.air<=0&&choke<=0){choke=1.2;P.msg='BREATHE';P.msgT=.9;AU.play('bad')}
      const ok=now&&goal!=null&&Math.abs(F.y-goal)<tol,to=ok?goal:F.y;P.v+=(to-P.v)*Math.min(1,dt*30);P.goal=o.warm?(N?goal:ahead?ahead.a:null):null;P.sing=now;P.good=ok;P.choke=choke>0;
      // hold the gold note and wiggle: vibrato
      if(now&&N&&N.go){const d=F.y-wl;if(Math.abs(d)>.22){const s=Math.sign(d);if(s!==wdir){wdir=s;L.wig++;if(L.wig===4){P.msg='VIBRATO';P.msgT=.9;if(V)V.vib(1)}}wl=F.y}}else{wl=F.y;if(V&&L&&L.wig)V.vib(0)}
      const pitch=ok&&N&&N.a!==N.z?Math.round(goal*2)/2:Math.round(ok?goal:F.y);
      if(V){const t=AU.rig.t;if(now&&!sing)V.on(t,midi(R,pitch));else if(!now&&sing)V.off(t);else if(now&&pitch!==P.p)V.to(t,midi(R,pitch))}P.p=pitch;sing=now;
      // write what was sung, an eighth of a beat at a time
      if(sb>=from*8){const J=Math.min((from+n)*64-1,Math.floor(sb*8));if(lastJ<0)lastJ=from*64-1;while(lastJ<J){lastJ++;const q=R.L[Math.floor(lastJ/64)],j=lastJ%64;q.c+=now?(pitch*2).toString(36):'-';if(ok)q.ok[j]=1;const sy=q.sy[j];if(sy&&V)V.syl(AU.rig.t,sy.v,sy.c,now)}if(ok&&lastJ>=0)R.L[Math.floor(lastJ/64)].ok[lastJ%64]=1}
      if(L){L.ad.forEach(a=>{if(!a.hit&&!a.gone&&b>a.b+.36)a.gone=1});if(!L.told){const e=L.n[L.n.length-1];if(b>e.b+e.l+.05){L.told=1;score(L);P.msg=good(L.s);P.msgT=1;if(L.s>.9&&!o.warm)A.do('flexed')}}}
      ribbon(cv,R,P);if(window.ST_HOOK)ST_HOOK(L,b,cv,A);if(sb>=(from+n)*8-.02)done()}});
  // how much of each note was sung on pitch (the first beat-eighth is free), plus ad-libs and vibrato
  const score=L=>{let s=0,w=0;L.n.forEach(n=>{const a=Math.round(n.b*8),z=Math.round((n.b+n.l)*8);let h=0;for(let j=a;j<z;j++)if(L.ok[j]||j===a&&L.ok[j+1]||j===z-1&&L.ok[j-1])h++;n.h=Math.min(1,h/(z-a)*1.08);s+=n.h*(z-a);w+=z-a});L.s=cl(s/w*.88+.12*L.ad.filter(a=>a.hit).length/L.ad.length+(L.wig>=4?.08:0),0,1)};
  const take=async()=>{A.step(o0);R.L=writeSong(R,full,(opt.words||'').trim());A.mode('booth');
    if(S&&!(S.flags&&S.flags.stT)&&AUTO()==null){A.say('WARM UP','Hold anywhere and slide up or down to stay on the words.');A.hint('Follow the dotted ring. Let go when the words stop, so you can breathe.');const keep=R.L.slice();for(let i=0;i<2&&!A.over;i++){const {D}=await roll(0,1,{warm:1});if(D[0].s>.55)break;A.say('ONE MORE','Your voice is the ball. Slide it onto the next word.')}if(A.over)return;R.L=keep;if(S.flags)S.flags.stT=1}
    A.hint(window.matchMedia&&matchMedia('(pointer:fine)').matches?'Hold and drag to sing, or arrows to move and space to sing. Tap the red ad-libs.':'Hold and slide to sing. Let go to breathe. Tap the red ad-libs.');AU.play('scratch');await sleep(300);if(A.over)return;await roll(0,R.L.length)};

  // ---- 3. PUNCH IN
  const avg=()=>R.L.reduce((a,l)=>a+l.s,0)/R.L.length;
  const punch=async()=>{let left=full?2:1;for(;;){A.step(o0+1);A.mode('listen');LOOK.desk(A);const a=avg(),wk=R.L.reduce((m,l,i)=>l.s<R.L[m].s?i:m,0);A.bar(0);
      A.say(who,a>.92?'I wouldn\'t touch it. That\'s the take.':a>.75?`That's close. Line ${wk+1} could be better.`:a>.5?`We can fix it. Start with line ${wk+1}.`:'Okay. So. We\'re gonna punch in.');
      A.hint(left?`Tap a line to redo it. ${left} punch-in${left>1?'s':''} left. The better take is kept.`:'Out of studio time. That\'s the take.');
      area.innerHTML=`<div class="stLines">${R.L.map((l,i)=>`<button type="button" data-i="${i}" ${left?'':'disabled'} class="${i===wk&&l.s<.92?'wk':''}"><i style="width:${Math.round(l.s*100)}%"></i><span>${esc(l.n.map(n=>n.w).join(' '))}</span><b>${good(l.s)}</b></button>`).join('')}</div><div class="stRow"><button type="button" class="cta" id="stKeep">Keep the take · ${Math.round(a*100)}%</button></div>`;
      const i=await new Promise(r=>{area.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='stKeep')r(-1);else if(left)r(+b.dataset.i)};A.kd=e=>{if(e.key==='Enter')r(-1);else if(left&&+e.key>=1&&+e.key<=R.L.length)r(+e.key-1)};if(AUTO()!=null)setTimeout(()=>r(left&&R.L[wk].s<.7?wk:-1),80)});
      area.onclick=null;A.kd=null;if(A.over||i<0)return;left--;punched++;AU.play('scratch');A.mode('booth');A.hint('Listen for your spot, then come in.');const {D,old}=await roll(i,1);if(A.over)return;const up=D[0].s>old[i].s;if(!up)R.L[i]=old[i];A.say(who,up?pk(['There it is.','Better. Way better.','That\'s the one.']):'The first one was better. Keeping it.');A.do(up?'nod':'shrug');AU.play(up?'good':'click');await sleep(1000)}};

  // ---- 4. PLAYBACK
  const play=async()=>{A.step(o0+2);const a=avg();R.fx='tuned';const P=replay(A,area,R,1);A.say('PLAYBACK','That\'s you. Pick how the vocal sits.');
      const row=document.createElement('div');row.className='stFx';row.innerHTML=Object.keys(FXN).map(f=>`<button type="button" data-f="${f}">${FXN[f][0]}</button>`).join('');area.appendChild(row);const cta=document.createElement('div');cta.className='stRow';cta.innerHTML='<button type="button" class="cta" id="stPrint">Print it</button>';area.appendChild(cta);
      const set=f=>{R.fx=f;P.fx(f);row.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));A.hint(FXN[f][1])};set('tuned');row.onclick=e=>{const b=e.target.closest('[data-f]');if(b){AU.play('click');set(b.dataset.f)}};
      await new Promise(r=>{Q('#stPrint').onclick=r;A.kd=e=>{if(e.key==='Enter')r();else if(/^[1-4]$/.test(e.key))set(Object.keys(FXN)[+e.key-1])};if(AUTO()!=null)setTimeout(()=>{if(Math.random()<AUTO())set(best(R,a));r()},80)});A.kd=null;if(A.over)return;
      const mx=mixv(R,R.fx,a),acc=cl(full?beat*.22+a*.6+mx*.18:a*.8+mx*.2,0,1),g=gradeOf(acc);row.remove();cta.remove();const d=document.createElement('div');d.className='stPrintd';
      d.innerHTML=`<b>${g}</b><div>${full?`<p><span>Beat</span><b>${Math.round(beat*100)}%</b></p>`:''}<p><span>Take</span><b>${Math.round(a*100)}%</b></p><p><span>Mix</span><b>${Math.round(mx*100)}%</b></p></div><button type="button" class="cta" id="stCont">Continue</button>`;area.appendChild(d);
      A.say(who,g==='S'?'Don\'t play that for anybody till it drops.':g==='A'?'That\'s a real song. Congratulations.':g==='B'?'It\'s good. It\'s a good song.':g==='C'?'Somebody\'s gonna like it.':'We\'ll fix it in the… no. No we won\'t.');A.hint(opt.keep?'Your take is saved with the song. Play it any time from Vault & discography.':'');
      AU.play(acc>.62?'good':'bad');A.do(acc>.74?'celebrate':acc>.4?'nod':'facepalm');if(full&&!punched&&a>=.93)ach('st_one');TAKES.last=pack(R,acc);
      await new Promise(r=>{Q('#stCont').onclick=r;A.kd=e=>{if(e.key==='Enter'||e.code==='Space'){e.preventDefault();r()}};if(AUTO()!=null)setTimeout(r,80)});close(acc)};

  TAKES.last=null;if(!ck){R.m=[pk([0,1,2,3]),pk([0,1,2,3,4])];R.b=R.d='ok'}
  (async()=>{AU.play('riser');if(ck)await cook();if(A.over)return;await take();if(A.over)return;await punch();if(A.over)return;await play()})().catch(e=>{console.error('studio '+e.message);A.bail()});
});

// the finished song, looping: beat, the exact pitches that were sung, ad-libs, and the ribbon moving with it
function replay(A,area,R,all){const cv=canvas(area),V=A.V=AU.rig.voice(),st={},len=R.L.length*32,on={m:1,b:1,d:1};A.mode('booth');LOOK.wide(A);let sh=-1;
  A.roll(R.bpm,(i,t,sp)=>{if(i<4)return;const s=(i-4)%len;beatStep(R,s,t,sp,on);singStep(R,V,R.L[Math.floor(s/32)],s%32,t,sp,st)});
  A.fr=()=>{cv.fit();const b=A.B-1,sb=b<0?b:b%(len/4),li=Math.floor(sb/8);if(li!==sh&&li>=0){sh=li;[LOOK.wide,LOOK.mic,LOOK.side][li%3](A);if(!all)A.say(`LINE ${li+1} OF ${R.L.length}`,R.L[li].n.map(q=>q.w).join(' '))}const c=li>=0&&R.L[li]?R.L[li].c[Math.floor(sb*8)%64]:'-';ribbon(cv,R,{b:sb,play:1,v:c&&c!=='-'?parseInt(c,36)/2:null,sing:1,good:1})};
  return {fx:f=>{V&&V.fx(f);AU.rig.loud(f==='blown')}}}

window.TAKES={last:null,
  // hand the last take to a song
  keep(g){if(g&&TAKES.last){g.take=TAKES.last;TAKES.last=null}return g},
  play(g){if(!g||!g.take)return;AU.init();const R=unpack(g.take),A=room('"'+g.t+'"',[GN(R.g)+' · your take · '+gradeOf(R.sc/100)],'Close');A.step(0);const P=replay(A,A.Q('#stArea'),R);P.fx(R.fx);A.hint('');A.Q('#stQuit').onclick=()=>{AU.play('close');A.end()};A.bail=A.end;A.kd=e=>{if(e.key==='Escape')A.end()};return A}};

// =====================================================================
// BEAT LAB · finger drumming: play each part in, it loops, stack the next one, then go off
// =====================================================================
const PADS=[['KICK','k'],['SNARE','s'],['HATS','h'],['CHOP','c']];
// two bars each, 16ths
const PATS=[
 ['x.....x...x.....x..x..x...x.....','........x...............x.....x.','x...x...x...x...x...x...x.x.x.x.','..x...x.......x...x.........x...'],
 ['x..x......x.....x..x......x...x.','........x...............x..x....','x...x...x...x.x.x...x...x...x.x.','x.....x...x.........x.....x.....'],
 ['x.....x..x......x.....x..x..x...','....x.......x.......x.......x..x','..x...x...x...x...x...x...x.x.x.','x.......x.x.....x.......x.x.x...']];
function beatSession(title,opt,res){
  const g=S&&KIT[S.trend]?S.trend:'rage',K=KIT[g],R={g,k:K.k,bpm:cl(opt.bpm||132,110,136),m:[pk([0,1,2,3]),0]},want=pk(PATS).map(r=>r.split('').map(c=>c==='x'?1:0)),got=want.map(()=>Array(32).fill(null)),A=room(title||'Beat lab',['PLAY IT IN','GO OFF','PLAYBACK'],'Scrap it'),{Q}=A,area=Q('#stArea');TAKES.last=null;let cur=0,pass=0,free=0,extra=0,err=[],ftaps=[],sw=0,sure=0,flash=[0,0,0,0];
  const close=v=>{if(A.over)return;A.end();res(cl(v,0,1))};A.bail=()=>close(.4);Q('#stQuit').onclick=()=>{if(!sure){sure=1;Q('#stQuit').textContent='Sure? Tap again';setTimeout(()=>{sure=0;if(!A.over)Q('#stQuit').textContent='Scrap it'},2500);return}AU.play('bad');close(.1)};
  const snd=(r,s,t,v)=>{const I=AU.rig.I,P=prog(R),d=P[Math.floor(s/16)%4];if(r===0){I.k(t,.5*v);I.b(t,low(R.k+sem(K.sc,d)),.34,.34*v,null,K.hard)}else if(r===1)I.s(t,.34*v);else if(r===2)I.h(t,.11*v);else{const n=R.k+sem(K.sc,d+[0,2,4,7,4,2][s%6]);I.saw(t,[n,n+7],.2,.13*v,{cut:3400});I.bell(t,n+12,.4,.06*v)}};
  const step=(i,t,sp)=>{if(i<16){if(i%4===0)AU.rig.I.stick(t,.18);return}const a=i-16,s=a%32,t2=t+(sw&&s%2?sp*.34:0);if(s===0)AU.rig.I.keys(t,[0,2,4].map(x=>R.k+sem(K.sc,prog(R)[0]+x)),sp*15,.02);if(s===16)AU.rig.I.keys(t,[0,2,4].map(x=>R.k+sem(K.sc,prog(R)[1]+x)),sp*15,.02);
    got.forEach((r,k)=>{if(r[s]!=null&&a>r[s])snd(k,s,t2,1)});if(!free&&cur<4&&Math.floor(a/64)<4&&want[Math.floor(a/64)][s]&&!(got[Math.floor(a/64)][s]!=null&&a>got[Math.floor(a/64)][s]))snd(Math.floor(a/64),s,t,a%64<32?.4:.16)};
  const pads=()=>{area.innerHTML=`<div class="stGridW"></div><div class="stPads">${PADS.map((p,i)=>`<button type="button" data-p="${i}"><b>${p[0]}</b><small>${i+1}</small></button>`).join('')}</div>`;const cv=canvas(area.querySelector('.stGridW')),bt=[...area.querySelectorAll('.stPads button')];
    const hit=r=>{flash[r]=1;bt[r].classList.add('hit');setTimeout(()=>bt[r].classList.remove('hit'),90);const b=A.B-4,p=b*4,a=Math.round(p),s=((a%32)+32)%32;if(AU.rig.on)snd(r,s,AU.rig.t+.005,1);if(b<-.3)return;
      if(free){ftaps.push(Math.abs(p-a));got[r][s]=a;return}if(r!==cur)return;let m=-1,md=.95;for(let k=0;k<32;k++)if(want[r][k]&&got[r][k]==null){let d=Math.abs(((p%32)+32)%32-k);d=Math.min(d,32-d);if(d<md){md=d;m=k}}if(m>=0){got[r][m]=a+2;err.push(md)}else if(got[r][s]==null&&!want[r][s]){got[r][s]=a+2;extra++}};A.tap=hit;
    area.querySelector('.stPads').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();hit(+b.dataset.p)});A.kd=e=>{const i='1234'.indexOf(e.key)>=0?+e.key-1:['KeyA','KeyS','KeyD','KeyF'].indexOf(e.code);if(i>=0)hit(i)};return {cv,bt}};
  const draw=(cv)=>{cv.fit();const {x,w,h}=cv,L=w<600?44:70,cw=(w-L-4)/32,rh=h/4,b=A.B-4,pos=b<0?0:(b*4)%32;x.clearRect(0,0,w,h);x.textBaseline='middle';for(let r=0;r<4;r++){const live=!free&&r===cur,y=r*rh;x.fillStyle=live?'rgba(255,255,255,.1)':'rgba(255,255,255,.03)';x.fillRect(0,y+2,w,rh-4);x.font='700 10px monospace';x.fillStyle=live||free?'#fff':'#777';x.fillText(PADS[r][0],5,y+rh/2);
      for(let k=0;k<32;k++){const X=L+k*cw,q=got[r][k]!=null,m=want[r][k]&&!free&&(r<=cur),bs=Math.min(rh*.62,34);if(k%4===0){x.fillStyle='rgba(255,255,255,.14)';x.fillRect(X,y+2,1,rh-4)}if(m||q){const near=live&&!q&&Math.abs(pos-k)<1;x.fillStyle=q?(want[r][k]||free?'#fff':'#ff2d46'):near?'#888':'transparent';x.strokeStyle=live&&!q?'#fff':'#666';x.lineWidth=1.5;x.beginPath();x.rect(X+1,y+rh/2-bs/2,Math.max(5,cw*1.5),bs);x.fill();x.stroke()}}}
    x.fillStyle='#ff2d46';x.fillRect(L+pos*cw-1,0,3,h);if(b<0){x.font=`900 ${h*.6}px sans-serif`;x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=8;const n=String(Math.min(4,Math.ceil(-b)));x.strokeText(n,w/2,h/2);x.fillText(n,w/2,h/2);x.textAlign='left'}};
  (async()=>{AU.play('riser');A.step(0);LOOK.desk(A);A.mode('listen');A.hint('Tap the lit pad when the red line crosses a box. You get two passes per part. What you play is what loops.');const {cv,bt}=pads();A.roll(R.bpm,step);let bi=-1;
    await new Promise(r=>{let told=-1;A.fr=()=>{const b=A.B-4,n=Math.floor(b/8);cur=cl(Math.floor(n/2),0,3);pass=n%2;const f=n>=8;if(f!==!!free){free=1;A.step(1);A.hint('Any pad, any time. Stay on the grid and fill it up.');A.do('celebrate')}if(n!==told){told=n;bt.forEach((q,i)=>q.classList.toggle('lit',free||i===cur));if(free)A.say('GO OFF','Your beat. Add whatever it needs.');else A.say(`${PADS[cur][0]} · PASS ${Math.max(0,pass)+1} OF 2`,pass===1?'Last pass. Fill in what you missed.':pk(['Listen, then play along.','Catch the pattern.','Hands ready.']))}
        if(AUTO()!=null&&b>0){const s=Math.floor(b*4);if(s!==bi){bi=s;if(free){if(s%3===0)A.tap(s%4)}else if(want[cur][s%32]&&got[cur][s%32]==null&&Math.random()<AUTO())A.tap(cur)}}
        A.bar(1-((b%16)+16)%16/16);draw(cv);if(n>=9)r()}});if(A.over)return;A.kd=null;A.bar(0);
    const marks=want.flat().filter(Boolean).length,hits=want.reduce((a,r,i)=>a+r.filter((w,k)=>w&&got[i][k]!=null).length,0),tight=err.length?cl(1.15-err.reduce((a,b)=>a+b,0)/err.length*1.1,0,1):0,a=cl(hits/marks*.8+tight*.2-extra*.025,0,1),fb=ftaps.length?cl(ftaps.length/7,0,1)*.6+cl(1.2-ftaps.reduce((x,y)=>x+y,0)/ftaps.length*2,0,1)*.4:.2,busy=cl(got.flat().filter(q=>q!=null).length/marks-.75,0,.5)*2;
    A.step(2);A.mode('dance');LOOK.wide(A);A.say('PLAYBACK','That\'s your beat. How should it sit?');const pw=area.querySelector('.stPads');pw.className='stFx';pw.innerHTML=Object.keys(BFX).map(f=>`<button type="button" data-f="${f}">${BFX[f][0]}</button>`).join('');const cta=document.createElement('div');cta.className='stRow';cta.innerHTML='<button type="button" class="cta" id="stPrint">Bounce it</button>';area.appendChild(cta);free=1;A.fr=()=>draw(cv);
    const val={tight:tight>.72?1:tight>.5?.55:.15,swing:tight>.72?.6:.85,blown:.35+.6*busy};let fx='tight';const set=f=>{fx=f;sw=f==='swing';AU.rig.loud(f==='blown');pw.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));A.hint(BFX[f][1])};set('tight');pw.onclick=e=>{const b=e.target.closest('[data-f]');if(b)set(b.dataset.f)};
    await new Promise(r=>{Q('#stPrint').onclick=r;A.kd=e=>{if(e.key==='Enter')r()};if(AUTO()!=null)setTimeout(r,80)});if(A.over)return;const acc=cl(a*.66+fb*.17+val[fx]*.17,0,1);pw.remove();cta.remove();const d=document.createElement('div');d.className='stPrintd';d.innerHTML=`<b>${gradeOf(acc)}</b><div><p><span>Pattern</span><b>${Math.round(a*100)}%</b></p><p><span>Go off</span><b>${Math.round(fb*100)}%</b></p><p><span>Mix</span><b>${Math.round(val[fx]*100)}%</b></p></div><button type="button" class="cta" id="stCont">Continue</button>`;area.appendChild(d);A.hint('');A.say('BEAT DONE',acc>.74?'Somebody is going to pay for this.':acc>.5?'It knocks. Mostly.':'It has… character.');AU.play(acc>.6?'good':'bad');A.do(acc>.74?'celebrate':'nod');
    await new Promise(r=>{Q('#stCont').onclick=r;A.kd=e=>{if(e.key==='Enter')r()};if(AUTO()!=null)setTimeout(r,80)});close(acc)})().catch(e=>{console.error('beat '+e.message);A.bail()})}
})();
