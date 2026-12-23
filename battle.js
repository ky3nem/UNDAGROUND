// UNDAGROUND · LIVE BATTLES — every boss is a music battle, never a fight. (rules and puzzles per boss: battlesets.js)
// You rap over the boss's own song on a note highway locked to the beat, and the crowd decides: the ROOM meter is a tug-of-war.
// Three rounds. Each boss bends the music their own way (tempo, breath, silence, darkness...), throws you a puzzle, and trades bars with you.
(()=>{
const $=q=>document.querySelector(q),TAU=Math.PI*2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,k)=>a+(b-a)*k,rr=(a,b)=>a+Math.random()*(b-a),rint=(a,b)=>Math.floor(rr(a,b+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rint(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{AU.play(k)}catch(e){}};
const KEYS=[['KeyA','KeyJ','ArrowLeft','Digit1'],['KeyS','KeyK','ArrowDown','Digit2','Space'],['KeyD','KeyL','ArrowRight','Digit3']],KL=['A','S','D'];
const FONT="'Barlow Condensed','Arial Narrow',Impact,sans-serif",MONO='"Space Mono",monospace';
const CALM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
// how hard each level plays: seconds of warning, timing windows (perfect / good), the accuracy that holds the room, how busy the bars get
const LV={grim:0,sunny:1,jolly:2,brick:3,eightd:3,sofanta:3,dstroy:4,ben:5,fuze:6};
const D=[{lead:1.9,P:.12,G:.24,be:.12,d:0},{lead:1.55,P:.08,G:.16,be:.55,d:1},{lead:1.46,P:.076,G:.15,be:.63,d:1},{lead:1.36,P:.072,G:.143,be:.7,d:2},{lead:1.28,P:.069,G:.137,be:.75,d:2},{lead:1.2,P:.066,G:.13,be:.8,d:3},{lead:1.14,P:.063,G:.126,be:.83,d:3},{lead:1.08,P:.06,G:.122,be:.86,d:4}];
// bars are built from motifs that come back (A A B A), so a good ear pays off
const PATS=[[[0,2],[0,1,2],[0,2,3]],[[0,1,2],[0,1.5,3],[0,1,2,3],[0,2,3]],[[0,1,2,3],[0,1,1.5,3],[0,1.5,2,3],[0,1,2,2.5]],[[0,1,1.5,2,3],[0,.5,1.5,2,3],[0,1,2,2.5,3],[0,.5,1,2,3]],[[0,.5,1,2,2.5,3],[0,1,1.5,2,2.5,3],[0,.5,1.5,2,3,3.5],[0,.75,1.5,2,2.75]]];

let A=null;const FAST=()=>window.BT_FAST||0,AUTO=()=>window.BT_AUTO;

// ---------- writing the bars ----------
function motif(d){const st=pk(PATS[cl(d,0,4)]);let l=rint(0,2),rep=0;const kind=pk(['step','step','zig','pair','jump']),dir=pk([1,-1]);
  return st.map((o,i)=>{if(i){let n;if(kind==='step')n=(l+dir+3)%3;else if(kind==='zig')n=i%2?(l+dir+3)%3:(l-dir+3)%3;else if(kind==='pair')n=i%2?l:(l+dir+3)%3;else n=pk([0,1,2].filter(k=>k!==l));
    if(n===l&&(++rep>1||st[i]-st[i-1]<.6)){n=(l+dir+3)%3;rep=0}l=n}return [o,l]})}
function verse(bars,o){o=o||{};const d=o.d==null?A.d.d:o.d,out=[];let M=null;
  for(let b=0;b<bars;b++){const k=b%4;if(!k||!M)M={A:motif(d),B:motif(d+(o.up?1:0))};const m=k===2?M.B:M.A,last=k===3||b===bars-1;
    m.forEach(([s,l],i)=>{const nx=m[i+1]?m[i+1][0]:4,n={b:b*4+s,l,ph:b>>2,bar:b};
      if(last&&i===m.length-1)n.gold=1;
      else if(nx-s>=1&&Math.random()<(o.hold||0))n.len=Math.max(.6,nx-s-.55);
      out.push(n)});
    if(o.chord&&Math.random()<o.chord){const f=out.find(n=>n.bar===b&&n.b===b*4);if(f&&!f.len){out.push({b:f.b,l:(f.l+(Math.random()<.5?1:2))%3,ph:f.ph,bar:b})}}}
  return out}

// ---------- the clock: beats of the boss's song, counted in units of about 0.4 s ----------
const ups=()=>A.bpm/60*A.rate/A.un;
function clock(dt){if(A.rate!==A.rateT){const n=Math.abs(A.rateT-A.rate)<.02?A.rateT:A.rate+Math.sign(A.rateT-A.rate)*Math.min(Math.abs(A.rateT-A.rate),dt*1.3);if(FAST()||AU.rate(n))A.rate=n;else A.rateT=A.rate}
  A.t+=dt;A.B+=dt*ups();if(FAST())return;const q=AU.beat&&AU.beat();if(q){const d=(q.b-AU.lat*q.bpm/60)/A.un+A.off-A.B;if(Math.abs(d)>.6)A.off-=Math.round(d);else A.B+=d*Math.min(1,dt*6)}}
const nap=s=>new Promise((res,rej)=>{const t=A.t+s;A.fr.push({f:()=>A.t>=t,res,rej})});
const frame=(f)=>new Promise((res,rej)=>A.fr.push({f,res,rej}));// f(dt) every frame until it returns true

// ---------- look and layout ----------
function css(){if($('#bt'))return;const e=document.createElement('div');e.id='bt';e.setAttribute('role','application');e.setAttribute('aria-label','Live battle');
  e.innerHTML=`<div id="btHost"></div><canvas id="btC"></canvas><div class="btTop"><div class="btNames"><b id="btMe"></b><span id="btRd"></span><b id="btHim"></b></div><div class="btRoom" aria-label="The room"><i id="btFill"></i><u></u></div><div class="btSub"><span id="btSub"></span></div></div>
  <div class="btCall" id="btCall" aria-live="polite"></div><div class="btSay" id="btSay"></div>
  <button class="btAb l" id="btQ"><b>Crowd sings</b><i><u></u></i><small></small></button><button class="btAb r" id="btE"><b>Wheel it up</b><i><u></u></i><small></small></button>
  <button id="btPause" aria-label="Pause">II</button><div id="btPz"></div><div id="btCard"></div>`;document.body.appendChild(e);
  const c=$('#btC');c.addEventListener('pointerdown',e=>{if(!A||A.mode!=='hw')return;e.preventDefault();const l=laneAt(e.clientX,e.clientY);if(l<0)return;try{c.setPointerCapture(e.pointerId)}catch(_){}A.ptr[e.pointerId]=l;press(l)});
  const up=e=>{if(!A)return;const l=A.ptr[e.pointerId];if(l==null)return;delete A.ptr[e.pointerId];release(l)};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  $('#btQ').onclick=()=>ability('q');$('#btE').onclick=()=>ability('e');$('#btPause').onclick=()=>pause()}
let G={};
function layout(){const w=innerWidth,h=innerHeight,c=$('#btC'),wide=w>h*1.02,dpr=Math.min(2,window.devicePixelRatio||1)*(w*h>9e5?.85:1);
  c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const x=c.getContext('2d');
  const hw=wide?Math.min(500,w*.42):Math.min(w*.97,540),yT=wide?h*.2:h*.43,yL=wide?h*.8:h*.815;
  G={w,h,x,dpr,wide,cx:w/2,lw:hw/3,yT,yL,pr:cl(h*.052,24,42)};$('#bt').classList.toggle('wide',wide)}
const PV=v=>{const k=Math.pow(Math.max(0,v),1.45);return {y:lp(G.yT,G.yL,k),s:lp(.42,1,k)}};// how far down the highway -> screen
const LXs=(l,s)=>G.cx+(l-1)*G.lw*s;
function laneAt(x,y){if(y<G.yT+30)return -1;const l=Math.floor((x-(G.cx-G.lw*1.5))/G.lw);return l<0?(G.wide&&x<G.cx-G.lw*2.4?-1:0):l>2?(G.wide&&x>G.cx+G.lw*2.4?-1:2):l}

// ---------- hitting the notes ----------
const mul=()=>(1+Math.min(1,A.combo/36)*.6)*(A.t<A.wheel?2.5:1)*A.gain;
function move(v){A.room=cl(A.room+v,0,100);A.mv=v}
function score(n,q){const S=A.sec,w=(n.gold?3:n.w||1)*S.w,v=w*(q-A.be)*(S.wt||1);move(v>0?v*mul():A.t<A.cover?0:v*A.loss);
  A.st.sum+=q*(n.gold?3:1);A.st.n+=n.gold?3:1;S.sum+=q;S.cnt++}
const say=(t,c)=>{A.j={t,c,at:A.t}};
function hitNote(n,l,q){n.st=q===1?2:1;n.hitAt=A.t;score(n,q);A.combo++;A.maxc=Math.max(A.maxc,A.combo);A.hype=cl(A.hype+(q===1?2.6:1.3)*A.hypeK*(n.gold?2:1),0,100);
  if(q===1){A.st.p++;say(n.gold?'PUNCHLINE':'PERFECT',n.gold?'g':'p')}else{A.st.g++;say('GOOD','k')}
  spark(n.x==null?l:n.x,q===1||n.gold,n.gold);AU.hit&&AU.hit(l);A.rules.forEach(r=>r.hit&&r.hit(n,q));
  if(n.gold){G3.crowdPop(.7);G3.punch(3);snd('crowd')}
  if(A.combo===15||A.combo===30||A.combo===50){G3.crowdPop(1);call(`${A.combo} IN A ROW`,'',1);G3.act(0,pk(['shock','refuse','facepalm','scratch']))}
  if(n.cid!=null){const C=A.sec.combos[n.cid];if(C&&++C.k===C.n){move(7*A.gain);A.hype=cl(A.hype+10,0,100);call(`COMBO ×${C.n}`,'g',1);snd('level')}}}
function missNote(n,why){n.st=-1;if(n.opt)return;score(n,0);A.st.m++;A.combo=A.t<A.cover?A.combo:0;A.hype=cl(A.hype-3,0,100);say(why||'MISS','m');A.rules.forEach(r=>r.miss&&r.miss(n));
  if(++A.cold===5){A.cold=0;G3.act(0,pk(['laugh','point','bow']));G3.act('p',pk(['scratch','flinch']))}}
function bad(n,l,t){n.st=-2;move(-w3(n)*A.loss*(A.t<A.cover?0:1));A.combo=0;A.hype=cl(A.hype-5,0,100);A.st.b++;A.st.n++;say(t||'THAT WAS BAIT','m');snd('glitch');G3.shake(.25)}
const w3=n=>A.sec.w*(1.2+A.be*.6);
function press(l,bot){if(!A||A.paused||!A.sec||A.over)return;A.down[l]=1;A.fl[l]=1;for(const r of A.rules)if(r.press&&r.press(l)===false)return;
  const S=A.sec,u=ups();let best=null,bd=9,bt=null,btd=9;
  for(const n of S.notes){if(n.st||(n.l!==l&&!n.any)||n.demo)continue;const d=(n.b-A.B)/u+A.lag;if(d>.4)continue;const a=Math.abs(d);if(n.dont){if(a<btd){btd=a;bt=n}}else if(a<bd){bd=a;best=n;best._d=d}}
  const P=A.d.P*A.win,Gd=A.d.G*A.win;
  if(best&&bd<=Gd){A.cold=0;const q=bd<=P?1:.65;if(!bot&&bd<.11){A.lag=cl(A.lag-best._d*.05,-.09,.09)}
    if(best.len){best.st='h';best.by=l;best.hq=q;best.tk=best.b;hitHead(best,l,q)}else hitNote(best,l,q);return}
  if(bt&&btd<=P*1.3){bad(bt,l,bt.bait);return}
  if(best&&bd<.34){A.combo=0;say('OFF BEAT','m')}A.hype=cl(A.hype-1,0,100)}
function hitHead(n,l,q){A.combo++;A.maxc=Math.max(A.maxc,A.combo);say(q===1?'HOLD IT':'HOLD','p');spark(n.x==null?l:n.x,q===1);AU.hit&&AU.hit(l)}
function release(l){if(!A)return;A.down[l]=0;if(!A.sec)return;for(const n of A.sec.notes)if(n.st==='h'&&n.by===l){const left=n.b+n.len-A.B;if(left>.45){n.st=0;missNote(n,'LET GO EARLY')}else hitNote(n,l,n.hq)}}
const PT=[];function spark(l,big,gold){if(!G.x)return;const P=PV(A.line);for(let i=0;i<(big?12:6);i++){const a=-Math.PI*Math.random(),v=rr(90,big?330:200);PT.push({x:LXs(l,P.s),y:P.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rr(.25,.5),c:gold?'#ffd36e':big?'#fff':A.col})}PT.push({ring:1,x:LXs(l,P.s),y:P.y,t:.3,c:gold?'#ffd36e':'#fff'})}

// ---------- hype: spend half on the crowd covering you, or save up and have the DJ run it back ----------
function ability(k){if(!A||A.paused||A.over||A.mode!=='hw'||!A.sec)return;
  if(k==='q'){if(A.guest){A.guest=0;A.cover=A.t+6;A.wheel=Math.max(A.wheel,A.t+6);A.fx.guest&&A.fx.guest();G3.crowdPop(1.3);snd('crowd');return hud()}
    if(A.hype<50)return snd('click');A.hype-=50;A.cover=A.t+5;call('THE CROWD SINGS IT','',1.2);bark('For five seconds they know every word. You can\'t miss.');snd('crowd');G3.crowdPop(1.3)}
  else{if(A.hype<100)return snd('click');A.hype=0;A.wheel=A.t+8;call('WHEEL IT UP','g',1.2);bark('Everything you land counts more. '+(A.rules.length?'His tricks are off.':'')) ;snd('scratch');G3.crowdPop(1.3);A.clean=A.t+8;A.rules.forEach(r=>r.wheel&&r.wheel())}
  hud()}
const call=(t,c,d)=>{const e=$('#btCall');if(!e)return;e.innerHTML=t;e.className='btCall';void e.offsetWidth;e.className='btCall on '+(c||'');clearTimeout(e._t);e._t=setTimeout(()=>e.className='btCall',(d||1)*1000)};
const bark=(t,d)=>{const e=$('#btSay');if(!e)return;e.textContent=t;e.className='btSay on';clearTimeout(e._t);e._t=setTimeout(()=>e.className='btSay',(d||2.6)*1000)};
let hudK='';function hud(){if(!A)return;const k=[Math.round(A.room*2),Math.round(A.hype),A.guest,A.rd,A.hint,A.mode].join();if(k===hudK)return;hudK=k;
  $('#btFill').style.transform=`scaleX(${A.room/100})`;$('#bt').classList.toggle('hot',A.room>80);$('#bt').classList.toggle('cold',A.room<20);
  $('#btSub').textContent=A.hint||'';const q=$('#btQ'),e=$('#btE'),hw=A.mode==='hw';q.hidden=e.hidden=!hw;
  q.querySelector('b').textContent=A.guest?A.guest:'Crowd sings';q.querySelector('u').style.transform=`scaleX(${A.guest?1:Math.min(1,A.hype/50)})`;q.querySelector('small').textContent=A.key?'Q':'';q.classList.toggle('on',!!A.guest||A.hype>=50);
  e.querySelector('u').style.transform=`scaleX(${A.hype/100})`;e.querySelector('small').textContent=A.key?'E':'';e.classList.toggle('on',A.hype>=100)}

// ---------- drawing the highway ----------
const quad=(x,l,v0,v1,w,fill)=>{const a=PV(v0),b=PV(v1),hw=G.lw*w/2;x.beginPath();x.moveTo(LXs(l,a.s)-hw*a.s,a.y);x.lineTo(LXs(l,a.s)+hw*a.s,a.y);x.lineTo(LXs(l,b.s)+hw*b.s,b.y);x.lineTo(LXs(l,b.s)-hw*b.s,b.y);x.closePath();x.fillStyle=fill;x.fill()};
const txt=(x,s,X,Y,sz,col,o)=>{o=o||{};x.font=`${o.w||900} ${sz}px ${o.f||FONT}`;x.textAlign=o.a||'center';x.textBaseline='middle';if(o.st){x.lineWidth=o.st;x.strokeStyle='#000';x.lineJoin='round';x.strokeText(s,X,Y)}x.fillStyle=col;x.fillText(s,X,Y)};
const LC=['#c9cdd3','#ffffff','#8f959d'];
function draw(dt){const x=G.x;if(!x)return;x.setTransform(G.dpr,0,0,G.dpr,0,0);x.clearRect(0,0,G.w,G.h);if(A.mode!=='hw')return;
  const S=A.sec,B=A.B,lead=A.d.lead*A.leadK*ups(),line=A.line;x.save();
  if(A.jolt>0){A.jolt-=dt;x.translate(rr(-5,5)*A.jolt*2,rr(-5,5)*A.jolt*2)}
  // the road
  const a=PV(0),b=PV(1.22);let g=x.createLinearGradient(0,a.y-30,0,b.y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.12,G.wide?'rgba(0,0,0,.8)':'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,.92)');
  if(G.wide)quad(x,1,0,1.6,3.16,g);else{x.fillStyle=g;x.fillRect(0,a.y-30,G.w,G.h)}
  for(let l=0;l<3;l++){quad(x,l,0,1.22,.985,A.fl[l]>0?`rgba(255,255,255,${.05+A.fl[l]*.16})`:'rgba(255,255,255,.035)');A.fl[l]=Math.max(A.down[l]?.35:0,A.fl[l]-dt*4)}
  x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1;for(let k=0;k<4;k++){x.beginPath();x.moveTo(LXs(k-.5,a.s),a.y);x.lineTo(LXs(k-.5,b.s),b.y);x.stroke()}
  if(S){const Bv=A.vis!=null?A.vis:B;for(let k=Math.floor(Bv);k<Bv+lead;k++){const u=1-(k-Bv)/lead;if(u<0||u>1.2)continue;const p=PV(u*line),bar=((k%4)+4)%4===0;x.strokeStyle=bar?'rgba(255,255,255,.34)':'rgba(255,255,255,.1)';x.lineWidth=bar?1.6:1;x.beginPath();x.moveTo(LXs(-.5,p.s),p.y);x.lineTo(LXs(2.5,p.s),p.y);x.stroke()}}
  A.rules.forEach(r=>r.under&&r.under(x));
  // the hit line
  const L=PV(line),pulse=Math.exp(-((B%1)+1)%1*3.2),pr=G.pr;x.strokeStyle=A.t<A.wheel?'#ffd36e':'#fff';x.lineWidth=2+pulse*2.5;x.beginPath();x.moveTo(LXs(-.5,L.s),L.y);x.lineTo(LXs(2.5,L.s),L.y);x.stroke();
  for(let l=0;l<3;l++){const X=LXs(l,L.s);x.beginPath();x.ellipse(X,L.y,G.lw*.36*L.s,pr*.52*L.s,0,0,TAU);x.fillStyle=A.down[l]?'rgba(255,255,255,.85)':'rgba(0,0,0,.65)';x.fill();x.strokeStyle=A.t<A.cover?'#8fd0ff':LC[l];x.lineWidth=2.5;x.stroke()}
  if(A.key)for(let l=0;l<3;l++)txt(x,KL[l],LXs(l,1),G.yL+pr*1.5,15,'rgba(255,255,255,.55)',{f:MONO,w:700});
  // the notes
  if(S){const Bv=A.vis!=null?A.vis:B;for(let i=S.notes.length-1;i>=0;i--){const n=S.notes[i];if(n.st&&n.st!=='h')continue;const bb=n.b;if(bb-Bv>lead*1.05||Bv-bb>2+(n.len||0))continue;
    let u=1-(bb-Bv)/lead,al=1,X=n.l;const on=A.t>=A.clean;n.mask=0;if(on)for(const r of A.rules){if(r.y)u=r.y(n,u,lead);if(r.x)X=r.x(n,u,X);if(r.a)al*=r.a(n,u)}
    if(n.echo)al*=n.echo;n.x=X;if(u<0||al<=.02)continue;const fade=cl(u*8,0,1)*al*(n.st==='h'?1:cl((1.18-u)*7,0,1));if(fade<=.01)continue;note(x,n,X,(n.st==='h'?Math.max(1,u):u)*line,fade,lead,line,Bv)}}
  A.rules.forEach(r=>r.over&&A.t>=A.clean&&r.over(x));
  // sparks, judgement, combo
  for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.t-=dt;if(p.t<=0){PT.splice(i,1);continue}if(p.ring){x.globalAlpha=p.t/.3;x.strokeStyle=p.c;x.lineWidth=3;x.beginPath();x.ellipse(p.x,p.y,G.lw*(.7-p.t),pr*(1-p.t),0,0,TAU);x.stroke()}else{p.vy+=620*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.globalAlpha=Math.min(1,p.t*4);x.fillStyle=p.c;x.fillRect(p.x-2,p.y-2,4,4)}}x.globalAlpha=1;
  if(A.j&&A.t-A.j.at<.45){const k=(A.t-A.j.at)/.45,C={p:'#fff',g:'#ffd36e',k:'#b9bec5',m:'#ff5a5a'}[A.j.c];x.globalAlpha=1-k*k;txt(x,A.combo>3?`${A.j.t}  ${A.combo}×`:A.j.t,G.cx,G.yT-4-k*10,G.wide?28:25,C,{st:6});x.globalAlpha=1}
  if(S&&S.count>0){const c=Math.ceil(S.b0-B);if(c>0&&c<=4)txt(x,c>3?'READY':String(c),G.cx,PV(.4).y,c>3?44:64,'#fff',{st:7})}
  x.restore()}
function note(x,n,l,v,al,lead,line,Bv){x.globalAlpha=al;const h=.052,w=n.gold?.86:.74;
  if(n.len){const e=(1-(n.b+n.len-Bv)/lead)*line,v0=Math.max(0,e);quad(x,l,v0,v,.3,n.st==='h'?'rgba(255,255,255,.9)':n.col||'rgba(190,196,204,.6)')}
  const p=PV(v);
  if(n.any){// the drop: any pad, right on time
    quad(x,1,v-h-.02,v+h,2.96,'rgba(0,0,0,.8)');quad(x,1,v-h,v+h*.62,2.9,n.fake?'#ff2a3c':'#fff');txt(x,n.fake?'FAKE':'DROP',LXs(1,p.s),p.y-1,22*p.s+2,n.fake?'#fff':'#000');x.globalAlpha=1;return}
  if(n.mask){x.setLineDash([6,5]);x.strokeStyle='#ffd36e';x.lineWidth=2;const R=G.lw*.34*p.s;x.strokeRect(LXs(l,p.s)-R,p.y-9*p.s,R*2,18*p.s);x.setLineDash([]);txt(x,'TBA',LXs(l,p.s),p.y,12*p.s+1,'#ffd36e',{f:MONO,w:700});x.globalAlpha=1;return}
  if(n.ghost){x.globalAlpha=al*.42;quad(x,l,v-h,v+h*.62,w-.06,'#a46bff');quad(x,l+.1,v-h-.02,v+h*.5,w-.06,'rgba(200,160,255,.5)');x.globalAlpha=1;return}
  if(n.dont){// a broken one: leave it alone
    const R=G.lw*.2*p.s;x.strokeStyle=n.col||'#ff4a5a';x.lineWidth=4*p.s;x.beginPath();x.moveTo(LXs(l,p.s)-R,p.y-R*.6);x.lineTo(LXs(l,p.s)+R,p.y+R*.6);x.moveTo(LXs(l,p.s)+R,p.y-R*.6);x.lineTo(LXs(l,p.s)-R,p.y+R*.6);x.stroke();x.lineWidth=1.5;x.setLineDash([5,4]);x.strokeRect(LXs(l,p.s)-G.lw*.36*p.s,p.y-R,G.lw*.72*p.s,R*2);x.setLineDash([]);if(n.lab)txt(x,n.lab,LXs(l,p.s),p.y-R-7,12*p.s+2,'#fff',{st:3});x.globalAlpha=1;return}
  quad(x,l,v-h-.022,v+h,w,'rgba(0,0,0,.75)');quad(x,l,v-h,v+h*.62,w-.06,n.gold?'#ffd36e':n.col||LC[n.l]);quad(x,l,v-h,v-h*.55,w-.06,'rgba(255,255,255,.85)');
  if(n.lab)txt(x,n.lab,LXs(l,p.s),p.y-2,(n.lab.length>2?13:17)*p.s+1,'#000');else if(n.gold)txt(x,'★',LXs(l,p.s),p.y-1,17*p.s,'#000');x.globalAlpha=1}

// ---------- one stretch of the song ----------
// notes are written from beat 0; play() lines them up with the next downbeat and resolves when they've all gone by
function play(o){return new Promise((res,rej)=>{const S={type:o.type||'verse',notes:o.notes.map(n=>Object.assign({st:0},n)).sort((a,b)=>a.b-b.b),sum:0,cnt:0,combos:{},wt:1,count:1,res,rej};
  A.mode='hw';A.rules=(o.rules||[]).filter(Boolean);const lead=A.d.lead*A.leadK*ups();S.b0=Math.ceil((A.B+Math.max(4,lead)+.2)/4)*4;S.bars=o.bars;S.end=S.b0+o.bars*4+(o.tail==null?.8:o.tail);
  const cx={B:()=>A.B-S.b0,bars:o.bars,notes:S.notes};A.rules.forEach(r=>{r.S=cx;r.chart&&r.chart(S.notes,o.bars)});S.notes.sort((a,b)=>a.b-b.b);
  S.notes.forEach(n=>{n.b+=S.b0;if(n.cid!=null)(S.combos[n.cid]=S.combos[n.cid]||{n:0,k:0}).n++});
  const real=S.notes.filter(n=>!n.dont&&!n.demo&&!n.opt);S.w=(o.K||5.6*o.bars)/Math.max(1,real.reduce((a,n)=>a+(n.gold?3:1),0));A.sec=S;A.hint=o.hint||A.rules.map(r=>r.name).filter(Boolean).join(' + ');
  A.rules.forEach(r=>r.start&&r.start());G3.setMode('p','perform');hud()})}
function step(dt){const S=A.sec;if(!S)return;const u=ups(),Gd=A.d.G*A.win;
  A.rules.forEach(r=>r.tick&&r.tick(dt,A.B-S.b0));
  const bot=AUTO();
  for(const n of S.notes){if(n.st&&n.st!=='h')continue;const late=(A.B-n.b)/u;
    if(n.demo){if(late>=0){n.st=3;A.fl[n.l]=1;spark(n.l,0);AU.tone&&AU.tone([57,60,64][n.l],0,.2,.3,'square')}continue}
    if(n.st==='h'){if(A.B>=n.b+n.len){hitNote(n,n.by,n.hq);A.down[n.by]=A.down[n.by]&&!bot?1:0}else A.st.hold=1;continue}
    if(bot!=null&&late>=0&&!n.dont){if(Math.random()<bot){A.lag=0;press(n.l,1);if(!n.len)A.down[n.l]=0}else if(n.st===0)missNote(n);continue}
    if(late-A.lag>Gd){if(n.dont)n.st=-3;else if(A.t<A.cover){n.st=1;hitNote(n,n.l,.65)}else missNote(n)}}
  if(A.room<=0&&!A.free){A.sec=null;stopRules();S.rej('OUT');return}
  if(A.room>=100&&!A.free&&S.type==='verse'&&A.B>S.b0+8){A.sec=null;stopRules();S.res({full:1,acc:S.sum/Math.max(1,S.cnt)});return}
  if(A.B>S.end){A.sec=null;stopRules();S.res({acc:S.sum/Math.max(1,S.cnt)})}}
function stopRules(){A.rules.forEach(r=>r.stop&&r.stop());A.rules=[];A.line=1;A.vis=null;A.rateT=1;AU.muffle();AU.dip();A.down=[0,0,0]}

// trading bars: they rap a phrase, you throw it back from memory (mirror: back to front)
async function trade(o){o=o||{};const n=o.times||2;for(let i=0;i<n;i++){A.cam('him');G3.setMode(0,A.hisMode);G3.setMode('p','idle');
    const bars=2,m=verse(1,{d:Math.max(0,(o.d==null?A.d.d:o.d)-(i?0:1))}).concat(verse(1,{d:Math.max(0,(o.d==null?A.d.d:o.d)-1)}).map(q=>Object.assign(q,{b:q.b+4})));m.forEach(q=>{delete q.gold;delete q.len});
    const him=m.map(q=>({b:q.b,l:q.l,demo:1,col:A.col})),me=m.map(q=>({b:q.b+bars*4,l:o.mirror?2-q.l:q.l,echo:o.echo==null?Math.max(0,.34-A.L*.05):o.echo,w:1.4}));me[me.length-1].gold=1;
    const sw={tick(dt,B){if(!this.d&&B>=bars*4-1){this.d=1;call(o.mirror?'MIRROR IT':'YOUR TURN','',.9);G3.setMode(0,'idle');G3.setMode('p','perform');A.cam('me')}}};
    call(o.mirror?`${A.C.s.toUpperCase()} RAPS IT, YOU FLIP IT`:'LISTEN','',1.3);const p=play({type:'trade',notes:him.concat(me),bars:bars*2,rules:[sw].concat(o.rules||[]),K:11,hint:o.mirror?'Repeat it with left and right swapped':'Watch the bars, then repeat them'});G3.setMode('p','idle');await p}
  G3.setMode(0,'idle')}

// ---------- puzzles live in a panel over the stage ----------
async function puzzle(o){A.mode='pz';hud();const el=$('#btPz');el.innerHTML=`<div class="pzIn" style="--c:${A.col}"><small>${o.tag||'Breakdown'}</small><h3>${o.title}</h3><p>${o.help}</p><div class="pzT"><i></i></div><div class="pzB"></div></div>`;el.classList.add('on');
  A.cam('wide');const box=el.querySelector('.pzB'),bar=el.querySelector('.pzT i');let tl=0,tm=1;
  const Z={el:box,left:1,set(n){tl=A.t+n;tm=n},get t(){return Math.max(0,tl-A.t)},msg(t){const p=el.querySelector('p');p.textContent=t}};const tk={on:1};
  frame(()=>{bar.style.transform=`scaleX(${tm?cl((tl-A.t)/tm,0,1):0})`;return !tk.on}).catch(()=>{});
  let s=0;try{if(AUTO()!=null&&!window.BT_PZ){await nap(.3);s=AUTO()}else s=await o.run(Z)}finally{tk.on=0;el.classList.remove('on');A.mode='hw'}
  s=cl(s,0,1);A.st.pz.push(s);const v=(s-(.3+A.be*.35))*(o.K||30);move(v>0?v*A.gain:v);snd(s>.6?'good':'bad');if(s>.6){G3.crowdPop(1);A.hype=cl(A.hype+s*30,0,100)}call(s>.85?(o.win||'THE ROOM SAW THAT'):s>.5?'NOT BAD':(o.lose||'THAT FELL FLAT'),s>.6?'g':'m',1.3);hud();await nap(1.2);return s}
// wait for a tap on something in a puzzle, or run out of time
const tapOf=(Z,sel,ms)=>new Promise((res,rej)=>{let done=0;const h=e=>{const b=e.target.closest(sel);if(!b||b.disabled||done)return;done=1;Z.el.removeEventListener('click',h);res(b)};Z.el.addEventListener('click',h);
  const kh=e=>{const i='123456789'.indexOf(e.key);if(i<0)return;const b=Z.el.querySelectorAll(sel)[i];if(b&&!b.disabled)b.click()};document.addEventListener('keydown',kh);
  frame(()=>done||A.t>=ms).then(()=>{document.removeEventListener('keydown',kh);if(!done){done=1;Z.el.removeEventListener('click',h);res(null)}}).catch(e=>{document.removeEventListener('keydown',kh);rej(e)})});
// a decision with a clock on it: cards the boss puts in front of you mid-song
async function choose(o){A.mode='pz';hud();const el=$('#btPz');el.innerHTML=`<div class="pzIn" style="--c:${A.col}"><small>${o.tag}</small><h3>${o.title}</h3><p>${o.text}</p><div class="pzT"><i></i></div><div class="pzB pzCards">${o.ch.map((c,i)=>`<button data-i="${i}"><b>${c[0]}</b><span>${c[1]}</span></button>`).join('')}</div></div>`;el.classList.add('on');
  const t=A.t+(o.time||8),bar=el.querySelector('.pzT i');let on=1;frame(()=>{bar.style.transform=`scaleX(${cl((t-A.t)/(o.time||8),0,1)})`;return !on}).catch(()=>{});
  let i=o.def||0;try{if(AUTO()!=null){await nap(.2);i=rint(0,o.ch.length-1)}else{const b=await tapOf({el:el.querySelector('.pzB')},'button',t);if(b)i=+b.dataset.i}}finally{on=0;el.classList.remove('on');A.mode='hw'}snd('click');return i}
// the room asks for something out loud: read what it wants, then rap that kind of verse
const WANT=[['They want something to SCREAM','energy'],['They went quiet. They\'re LISTENING','bars'],['Everybody\'s swaying. They want to MOVE','flow'],['Somebody yelled "SAY SOMETHING"','bars'],['The pit just opened up','energy'],['Two people started dancing. Then ten','flow']];
async function angle(){const w=pk(WANT),i=await choose({tag:'Read the room',title:w[0],text:'Pick how you come in. Give them what they\'re asking for and it hits harder.',time:7,def:2,ch:[['Bars','Fewer notes. Each one weighs more.'],['Energy','Fast and loud. Big swing either way.'],['Flow','Steady. Easy to hold.']]}),k=['bars','energy','flow'][i],ok=k===w[1];
  call(ok?'THAT\'S WHAT THEY WANTED':'NOT WHAT THEY WANTED',ok?'g':'m',1.2);A.hype=cl(A.hype+(ok?12:0),0,100);await nap(.5);
  return {d:A.d.d+(k==='bars'?-1:k==='energy'?1:0),K:(k==='energy'?1.3:k==='bars'?1.1:1)*(ok?1.25:.9),hold:k==='flow'?.3:0,k,ok}}

// ---------- short cards that explain a new trick the first time you meet it ----------
async function teach(id,title,text){S.bt=S.bt||{seen:{},best:{}};if(S.bt.seen[id])return;S.bt.seen[id]=1;if(AUTO()!=null)return;const m=A.mode;A.mode='card';hud();await card(`<small>New</small><h3>${title}</h3><p>${text}</p>`,['Got it']);A.mode=m;hud()}
function card(html,btns){return new Promise((res,rej)=>{const el=$('#btCard');el.innerHTML=`<div class="pzIn" style="--c:${A.col}">${html}<div class="btBtns">${btns.map((b,i)=>`<button data-i="${i}">${b}</button>`).join('')}</div></div>`;el.classList.add('on');A.cardRej=rej;
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.classList.remove('on');el.onclick=null;snd('click');res(+b.dataset.i)};setTimeout(()=>{const b=el.querySelector('button');b&&b.focus()},60)})}
async function pause(){if(!A||A.paused||A.over||A.mode==='card')return;A.paused=true;AU.hold(true);
  const i=await card('<small>Paused</small><h3>Catch your breath</h3><p>The song stops with you.</p>',['Keep going','Walk off stage (you lose)']);AU.hold(false);if(!A)return;A.paused=false;A.last=0;if(i===1)quit()}
function quit(){A.over=1;const S=A.sec;A.sec=null;const f=A.fr;A.fr=[];f.forEach(q=>q.rej('QUIT'));if(S)S.rej('QUIT')}

// ---------- who the camera watches ----------
const SIZE={house:{H:.25},club:{H:1},big:{H:1.6}};
function stage(o){const z=A.size,H=SIZE[z].H,w=innerWidth>innerHeight*1.02,X=w?(z==='house'?1.35:1.9):.72,npcs=[{look:A.look,mode:'idle',p:[X,H,.15],ry:-.22,s:A.scale}];if(A.gl)npcs.push({look:A.gl,mode:'hype',p:[-X-(w?.95:.8),H,-.45],ry:.15});
  G3.mount($('#btHost'));G3.setScene('stage',Object.assign({size:z,screen:(o&&o.screen)||A.C.fight,label:A.C.fight,pp:[-X,H,.15,.22],pm:'idle',npcs},A.sopt),S.look);A.H=H;A.px=X;A.camT=0;A.cam('wide')}
function cam(k,d){if(!A)return;const H=A.H,X=A.px,w=G.wide,d2=d||4.2,far=w?1.25:1,P={
  wide:[[-.7,H+1.75,4.7*far],[.7,H+1.6,4.2*far],[0,H+(w?1.05:1.12),0]],wide2:[[1,H+.55,4.3*far],[-.5,H+.8,4*far],[0,H+1.15,0]],
  me:[[-X-.75,H+1.5,2.3*far],[-X+.1,H+1.55,1.95*far],[-X+(w?.9:.06),H+1.36,.1]],me2:[[-X+.8,H+.6,2.1*far],[-X+.45,H+.9,1.95*far],[-X+(w?.8:0),H+1.3,.1]],
  him:[[X+.75,H+1.5,2.3*far],[X-.1,H+1.55,1.95*far],[X-(w?.9:.06),H+1.36,.1]],him2:[[X-.8,H+.6,2.1*far],[X-.45,H+.9,1.95*far],[X-(w?.8:0),H+1.3,.1]],
  over:[[-X-.5,H+1.85,A.size==='house'?-1:-1.7],[-X-.2,H+1.9,A.size==='house'?-1.05:-1.9],[X*.35,H+1.15,1.6]]}[k]||null;if(!P)return;G3.shot(P[0],P[1],P[2],P[2],d2);A.camT=A.t+d2+rr(.4,1.6)}
const DECK=['wide','me','me2','wide2','him','me','over','wide','him2'];
function direct(){if(A.t>A.camT&&A.mode!=='card'){let k;do{k=pk(DECK)}while(k===A.lastC);A.lastC=k;cam(k,rr(3.6,5.4))}}

// ---------- the main loop ----------
let raf=0;
function loop(ts){raf=requestAnimationFrame(loop);if(!A||A.hid)return;const dt0=A.last?(ts-A.last)/1000:.016;A.last=ts;if(A.paused)return;let k=Math.max(1,FAST()),dt=Math.min(.1,dt0);
  while(k-->0&&A&&!A.paused){clock(dt);step(dt);for(let i=0;i<A.fr.length;i++){const q=A.fr[i];let r=false;try{r=q.f(dt)}catch(e){console.error(e);r=true}if(r){A.fr.splice(i--,1);q.res(r)}}}
  if(!A)return;direct();draw(dt);hud()}
const onKey=e=>{if(!A||A.hid)return;if(e.code==='Escape'){e.preventDefault();return A.paused?0:pause()}if(A.paused||A.mode!=='hw')return;if(e.code==='KeyQ')return ability('q');if(e.code==='KeyE')return ability('e');
  const l=KEYS.findIndex(k=>k.includes(e.code));if(l<0)return;e.preventDefault();if(e.repeat)return;if(!A.key){A.key=1;hudK=''}press(l)},onUp=e=>{if(!A)return;const l=KEYS.findIndex(k=>k.includes(e.code));if(l>=0)release(l)};
const onVis=()=>{if(document.hidden&&A&&!A.hid&&!A.paused&&A.mode!=='card')pause()};
function show(on){A.hid=!on;$('#bt').classList.toggle('on',on);A.last=0;hudK='';if(on){layout();stage(A.scr);if(AU.mode!==A.C.theme)AU.music(A.C.theme)}else{A.sec=null;$('#btPz').classList.remove('on')}}
const ready=async()=>{const t=performance.now();while(!FAST()&&!AU.beat()&&performance.now()-t<1600)await new Promise(r=>setTimeout(r,40));const q=!FAST()&&AU.beat();A.B=q?(q.b-AU.lat*q.bpm/60)/A.un:0;A.off=0;A.rate=A.rateT=1};

// ---------- the battle ----------
// o: {C:boss info, aura, defend, encore, losses} -> {win, rank, acc, room}
async function run(id,o){css();const X=window.BATTLESETS[id],C=o.C,L=cl(LV[id]+(o.encore?1:0)+(o.defend?1:0),0,7),d=Object.assign({},D[L]);
  const beat=S.bosses?Object.keys(S.bosses).filter(k=>S.bosses[k].beat).length:0,ease=Math.min(4,o.losses||0);S.bt=S.bt||{seen:{},best:{}};
  d.lead*=1-.008*Math.min(6,beat)+.03*ease;const theme=C.theme,bpm=AU.bpmOf(theme)||150;
  // your numbers matter a little, your hands matter more: stats move the bar you have to clear by a few points at most
  const pw=cl(((S.skill||0)+(S.rep||0)*.5+(S.clout||0)*.4)/190,0,1),be=Math.max(.1,d.be-.03*ease-.05*pw);
  A={id,X,C,L,d,be,bpm,un:bpm<115?.5:1,rate:1,rateT:1,B:0,off:0,t:0,last:0,room:id==='grim'?62:cl(50+(100-(o.aura||100))*.18,40,60),hype:20,hypeK:1,gain:1+pw*.12,loss:1,win:1+.05*ease,leadK:1,line:1,vis:null,combo:0,maxc:0,cold:0,cover:0,wheel:0,clean:0,down:[0,0,0],fl:[0,0,0],ptr:{},fr:[],rules:[],sec:null,mode:'hw',
    lag:cl(+(localStorage.getItem('undaground.lag')||0)||0,-.09,.09),st:{p:0,g:0,m:0,b:0,n:0,sum:0,pz:[]},rounds:[],col:(window.BOSSSIG&&BOSSSIG[id]||{}).col||'#fff',look:lookOfB(id),size:id==='ben'?'big':C.size,scale:C.scale||1,hisMode:X.mode||'perform',key:matchMedia('(hover:hover) and (pointer:fine)').matches?1:0,fx:{},cam,call,bark,nap,frame,play,verse,trade,puzzle,choose,angle,teach,move,tapOf,sopt:X.stage||{},snd,ups,saved:0};
  $('#btMe').textContent=S.stage;$('#btHim').textContent=C.n;$('#bt').style.setProperty('--c',A.col);
  window.BT_ON=1;const gc=$('.gcChip button');gc&&gc.click();document.addEventListener('keydown',onKey);document.addEventListener('keyup',onUp);document.addEventListener('visibilitychange',onVis);window.addEventListener('resize',layout);
  let win=false,out=null;
  try{A.scr={screen:C.fight};show(true);cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);await ready();
    if(!S.bt.seen.base){await teach('base','How a battle works','It\'s a song, not a fight. Hit the notes on the line: tap the three lanes'+(A.key?' (A, S, D or arrows)':'')+'. The bar on top is the room. Fill it and the crowd is yours. If it empties, you\'re booed off.');
      await teach('base2','Gold, holds and red','Gold notes are punchlines, worth triple. Long notes: keep holding until they end. Crossed-out red ones are bait. Leave them alone.');
      await teach('base3','Two ways to spend hype','Good notes build hype. Spend half on <b>Crowd sings</b> (five seconds where you can\'t miss), or save it all for <b>Wheel it up</b> (his tricks switch off and everything counts more).')}
    for(let r=1;r<=3;r++){A.rd=r;const T=X.rounds[r-1];$('#btRd').innerHTML=[1,2,3].map(k=>`<i class="${A.rounds[k-1]==null?k===r?'now':'':A.rounds[k-1]?'w':'l'}"></i>`).join('');
      A.leadK=(r===3?.94:1)*(A.study===r?1.18:1);call(`<small>Round ${r}</small>${T.name}`,'big',1.9);bark(T.line,3.4);snd('impact');A.cam(r===2?'him':'wide',3);await nap(1.7);
      const go=async()=>{try{await T.run(A)}catch(e){if(e!=='OUT')throw e;await comeback()}};await go();
      const ok=A.room>=50;A.rounds[r-1]=ok?1:0;$('#btRd').children[r-1].className=ok?'w':'l';
      G3.setMode('p',ok?'hype':'idle');G3.setMode(0,ok?'idle':'hype');A.cam(ok?'me':'him',3);G3.act(ok?'p':0,'celebrate');call(r===3?(ok?'THE ROOM IS YOURS':'THE ROOM IS HIS'.replace('HIS',C.p==='her'?'HERS':'HIS')):ok?'YOU TOOK THAT ROUND':`${C.s==='she'?'SHE':'HE'} TOOK THAT ROUND`,ok?'g':'m',1.7);snd(ok?'crowd':'bad');await nap(1.9);
      if(r<3){A.room=50+(A.room-50)*.5;await between(r,o)}}
    win=A.room>=50;
  }catch(e){if(e==='QUIT')out='quit';else if(e==='LOST')out='booed';else{console.error(e);out='error';win=A.room>=50}}
  finally{document.removeEventListener('keydown',onKey);document.removeEventListener('keyup',onUp);document.removeEventListener('visibilitychange',onVis);window.removeEventListener('resize',layout);cancelAnimationFrame(raf);$('#btPz').classList.remove('on');$('#btCard').classList.remove('on');AU.muffle();AU.dip();AU.rate(1);window.BT_ON=0;try{localStorage.setItem('undaground.lag',A.lag.toFixed(3))}catch(e){}}
  const st=A.st,acc=st.n?st.sum/st.n:0,pz=st.pz.length?st.pz.reduce((a,b)=>a+b,0)/st.pz.length:acc,sc=acc*.62+pz*.18+A.rounds.filter(Boolean).length/3*.2;
  let rank=!win?'D':sc>=.92&&!A.saved?'S':sc>=.82&&!A.saved?'A':sc>=.68?'B':'C';const R={win,rank,acc,room:A.room,out,max:A.maxc,saved:A.saved,p:st.p,g:st.g,m:st.m+st.b};
  if(win&&'SABC'.indexOf(rank)<'SABC'.indexOf(S.bt.best[id]||'C')||win&&!S.bt.best[id])S.bt.best[id]=rank;A=null;return R}
// the meter hit zero: one a cappella verse to win the room back. Once.
async function comeback(){if(A.saved)throw 'LOST';A.saved=1;A.free=1;A.combo=0;AU.dip(.08);call('THEY\'RE BOOING','m',1.4);bark('Someone cut the beat. The DJ looks at you. Four bars, no music. Go.');snd('siren');A.cam('me',5);G3.act('p','stretch');await nap(2);
  const r=await A.play({notes:verse(4,{d:Math.max(0,A.d.d-1)}),bars:4,hint:'A cappella. Land these or it\'s over',K:1});AU.dip();A.free=0;if(r.acc<.62)throw 'LOST';A.room=34;call('YOU GOT THEM BACK','g',1.5);G3.crowdPop(1.3);snd('crowd');await nap(1.4)}
// between rounds: their signature move, their minigame, and a decision about how you play the next one
async function between(r,o){const {id,C}=A;show(false);AU.rate(1);
  if(r===1){if(CINE[id+'_sig']){await runCine(id+'_sig',{});window.BFX&&BFX.stop()}AU.music(C.theme);
    if(window.bossGame){const a=AUTO()!=null?AUTO():await bossGame(id,1+A.L*.1);A.st.pz.push(a);const v=Math.round((a-(.25+A.be*.3))*26);A.room=cl(A.room+v,12,88);A.hype=cl(A.hype+a*20,0,100)}
    const i=await popup({boss:1,tag:'Corner · 60 seconds',title:'How do you play round two?',text:`<p>${A.X.corner}</p>`,choices:[['Water. Breathe.','You start the round with more of the room.'],['Study the tape',`Notes give you more warning in round two.`],['Turn the monitors up','Everything you land counts more. So does everything you miss.']],sfx:'tab'});
    if(i===0)A.room=cl(A.room+9,0,92);else if(i===1)A.study=2;else{A.gain*=1.22;A.loss*=1.12}}
  else{A.study=0;if(CINE[id+'_p3'])await runCine(id+'_p3',{});window.BFX&&BFX.stop();AU.music(C.theme);await closer(o)}
  A.scr={screen:r===1?(window.BOSSSIG&&BOSSSIG[id]||{}).move||C.fight:A.X.final||C.fight};if(A.X.restage)A.X.restage(A,r+1);show(true);await ready()}
async function closer(o){const {id,C}=A,best=released().slice().sort((x,y)=>y.q-x.q)[0],vb=vault().slice().sort((x,y)=>y.q-x.q)[0],sb=S.bosses&&S.bosses.sunny,fg=window.friendGuest?friendGuest():null,guest=fg?fg.n:id==='jolly'&&sb&&sb.beat&&rel('sunny')>=20?'Sunny':S.rel.cherry&&S.rel.cherry.r>=40?'Cherry Vendetta':S.rel.tre&&S.rel.tre.r>=50?'Tre':null;
  const ch=[best?['Run your biggest song',`"${esc(best.t)}" · grade ${grade(best.q)} · the crowd already knows it, so you land harder`]:{t:'Run your biggest song',sub:'You haven\'t released anything',lock:1},vb?['Debut a song from the vault',`"${esc(vb.t)}" · grade ${grade(vb.q)} · a gamble. It drops tonight either way`]:{t:'Debut a song from the vault',sub:'Your vault is empty',lock:1},guest?[`Bring out ${guest}`,'One time this round, they take over for six seconds.']:{t:'Bring out a guest',sub:'Nobody close enough to you is in the building',lock:1},['Freestyle it','No plan. Wider timing, faster hype.']];
  const i=AUTO()!=null?(guest?2:3):await popup({boss:1,tag:'Final round',title:'What do you close with?',text:`<p>${C.r3||'Ben closes with his biggest record. Forty thousand phones in the air. What do you close with?'}</p>`,choices:ch,sfx:'crowd'});
  if(i===0){A.gain*=1+best.q/320;A.hype=Math.max(A.hype,40);A.note=`Everybody knew "${best.t}".`}
  else if(i===1){const hit=chance(cl(vb.q/100,.15,.95));releaseSong(vb,true);vb.boost+=2;A.room=cl(A.room+(hit?14:-10),8,90);A.note=hit?`Nobody had heard "${vb.t}" before tonight.`:'Nobody knew the words yet.'}
  else if(i===2){A.guest=guest;const gid=fg?fg.id:guest==='Tre'?'tre':guest==='Sunny'?'sunny':'cherry',lk=(NPC&&NPC[gid]&&NPC[gid].look)||lookSafe(gid);A.gl=lk?Object.assign({},DEFLOOK,lk):null;relAdd(gid,8);A.fx.guest=()=>{call(esc(guest).toUpperCase(),'g',1.4);bark(fg?fg.line:`${guest} ran out from backstage. The roof nearly came off.`,4);A.cam('me',3);G3.act(1,'celebrate');if(fg&&fg.on)fg.on()}}
  else{A.win*=1.18;A.hypeK=1.5}
  if(A.note&&i<2)A.after=A.note}
const lookSafe=id=>{try{return window.lookOf?lookOf(id):null}catch(e){return null}};
const lookOfB=id=>Object.assign({},DEFLOOK,(RIVALS.find(r=>r.id===id)||{}).look);

// the stage stays up behind the knockout splash; close() puts the game back
const close=()=>{$('#bt').classList.remove('on');if(S.opts&&S.opts.cine===false){refreshHome();AU.home()}};
// run it back with somebody you already beat: nothing on the line but your rank, and they play harder
async function again(id,C){if(A||!S||S.dead)return;const old=S.bt&&S.bt.best[id];await popup({boss:1,tag:'✶ Encore ✶',title:`${C.fight}, again`,text:`<p>Same stage, same boss, a level harder. ${old?`Your best rank here is <b>${old}</b>. `:''}You keep everything you won either way.</p>`,choices:['Walk out'],sfx:'impact'});
  const R=await run(id,{C,aura:100,encore:1});if(window.bossKO)await bossKO(id,R.win);close();refreshHome();AU.home();
  const pay=R.win?Math.round((800+S.fans*.004)*BATTLE.RANK[R.rank].m):0;if(R.win){S.money+=pay;add('mood',6);add('hype',4);ach('bt_enc')}else add('mood',-3);rankAch(R);
  await popup({boss:1,tag:'Encore',title:R.win?'Still got it':`${C.n} got that one back`,text:`${BATTLE.line(R)}<p>${R.win?`${usd(pay)} at the door.`:'Nothing lost but some pride.'}</p>`,choices:['Continue'],sfx:R.win?'level':'bad'});render();save()}
const rankAch=R=>{if(R.win&&R.rank==='S')ach('bt_s');if(R.win&&R.saved)ach('bt_come')};
if(typeof ACH!=='undefined')Object.assign(ACH,{bt_s:'No notes',bt_come:'Won them back',bt_enc:'Encore'});
window.BATTLE={run,again,close,rankAch,LV,kit:{cl,lp,rr,rint,pk,shuf,txt,quad,PV:v=>PV(v),X:LXs,get G(){return G},CALM,esc,FONT,MONO},get A(){return A},
  // what a rank is worth on top of the usual payout
  RANK:{S:{m:1.5,t:'Flawless. People will argue about who else could have done that.'},A:{m:1.25,t:'You ran the room.'},B:{m:1.1,t:'Clean win.'},C:{m:1,t:'A win is a win.'}},
  line(R){const k=BATTLE.RANK[R.rank];return `<div class="btRank"><b>${R.rank}</b><div><p>${k?k.t:'The crowd wasn\'t with you tonight.'}</p><p>${Math.round(R.acc*100)}% on beat · longest streak ${R.max} · ${R.p} perfect, ${R.g} good, ${R.m} missed</p></div></div>`}};
})();
