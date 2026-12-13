// UNDAGROUND · BOSS SIGNATURES — every boss fight gets its own round-2 minigame built around that boss, a signature-move
// cinematic with its own effects, and a themed knockout splash when the fight ends. Used by ladder.js (fightL) and boss.js (Ben).
(()=>{
const $=s=>document.querySelector(s);
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{AU.play(k)}catch(e){}};
const W=360,H=300,TAU=Math.PI*2;
const wrapA=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
const DISP="'Barlow Condensed','Arial Narrow',Impact,sans-serif",PIX="VT323,'Courier New',monospace";
const T=(x,s,X,Y,sz,col,o)=>{o=o||{};x.font=`${o.w||900} ${sz}px ${o.f||DISP}`;x.textAlign=o.a||'center';x.textBaseline='middle';if(o.st){x.lineWidth=o.st;x.strokeStyle=o.sc||'#000';x.strokeText(s,X,Y)}x.fillStyle=col;x.fillText(s,X,Y)};
const rr=(x,X,Y,w,h,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()};
const heart=(x,X,Y,s)=>{x.beginPath();x.moveTo(X,Y+s*.35);x.bezierCurveTo(X-s*1.1,Y-s*.35,X-s*.45,Y-s*1.05,X,Y-s*.45);x.bezierCurveTo(X+s*.45,Y-s*1.05,X+s*1.1,Y-s*.35,X,Y+s*.35);x.closePath()};
const drop=(x,X,Y,s)=>{x.beginPath();x.moveTo(X,Y-s*1.6);x.quadraticCurveTo(X+s*1.1,Y-s*.1,X,Y+s);x.quadraticCurveTo(X-s*1.1,Y-s*.1,X,Y-s*1.6);x.closePath()};
const poppy=(x,X,Y,s,a)=>{x.save();x.globalAlpha=a;x.fillStyle='#b3101c';for(let i=0;i<4;i++){const an=i*TAU/4+.4;x.beginPath();x.ellipse(X+Math.cos(an)*s*.55,Y+Math.sin(an)*s*.55,s*.62,s*.48,an,0,TAU);x.fill()}x.fillStyle='#0a0506';x.beginPath();x.arc(X,Y,s*.32,0,TAU);x.fill();x.restore()};

// ---------- who does what ----------
const SIG={
 sunny:{move:'CODEINE SUNSET',round:'Slowed down',go:'Pour it slow',pre:'Sunny sinks into the couch, the beat drops to half speed and he holds out a cup. The whole Hollow goes quiet. Keep the pour slow and steady or you lose the room.',line:'Sunny: "Slow… it… down."',mode:'pose',cam:'orbit',ko:['CUP SPILLED','SLOWED DOWN'],col:'#a46bff'},
 jolly:{move:'DIARY ENTRY',round:'Teardrop',go:'Grab the tissues',pre:'Jolly reads your lyrics back to you like a diary entry and the whole Velvet Chapel starts crying. Catch the tears before they hit the floor. Don\'t touch the broken hearts.',line:'Jolly Santuna: "Dear diary. Today I ended a career."',mode:'perform',cam:'rain',ko:['MASCARA RUN','HEARTBROKEN'],col:'#ff8fc8'},
 brick:{move:'BLOWN OUT',round:'Blown out',go:'Turn it up',pre:'brickseason kills the beat and points at the speaker stack. Whoever pushes it into the red without blowing it takes the room.',line:'brickseason: "…louder."',mode:'hype',cam:'shake',ko:['SPEAKER BLOWN','BLOWN OUT'],col:'#ff2a3c'},
 eightd:{move:'EXTRA HOT',round:'Extra hot',go:'Grab the cutter',pre:'eightdangerous slams a pizza on the table and screams "SLICE IT." Six clean cuts while it spins, faster every time. His voice cracks. Nobody laughs.',line:'eightdangerous: "SLICE IT! SLICE IT!!"',mode:'hype',cam:'close',ko:['BURNT CRUST','EXTRA HOT'],col:'#ff7a1f'},
 dstroy:{move:'COMBO BREAKER',round:'Game over',go:'Pick up the controller',pre:'The convention screen switches to a fighting-game HUD with your name on it, and dstroyerr\'s fans start yelling button combos. Enter them before the timer runs out.',line:'dstroyerr: "Why are they yelling button inputs. Why do they KNOW them."',mode:'dance',cam:'side',ko:['GAME OVER','K.O.'],col:'#2affb0'},
 sofanta:{move:'COUNTDOWN',round:'Drop date',go:'Watch the clock',pre:'sofanta puts his album countdown on the big screen. "When it hits zero, it drops." Stop it on exactly zero and the room is yours. The clock goes dark before it gets there.',line:'sofanta: "Any second now. For real this time."',mode:'pose',cam:'flash',ko:['ALBUM DELAYED','MY YEAR'],col:'#ffd36e'},
 fuze:{move:'CRASH OUT',round:'Meltdown',go:'Moderate the chat',pre:'shortfuze goes live in the middle of the battle and the arena screen turns into his chat. Mute his all-caps crash-outs before they hit the top. Don\'t mute your own fans.',line:'shortfuze: "I\'M NOT CRASHING OUT. I\'M INFORMING."',mode:'thumbsdown',cam:'phone',ko:['STREAM ENDED','CRASHED OUT'],col:'#fe2c55'},
 grim:{move:'FREE TRIAL',round:'Trial version',go:'Find the plug',pre:'2grimeyy plays "the beat that\'s gonna change everything" off a laptop that says TRIAL VERSION in red. The speaker is clipping so hard the garage door is rattling. Somebody has to unplug it.',line:'2grimeyy: "Forty-seven layers. You can hear every single one. At the same time."',mode:'dance',cam:'close',ko:['UNPLUGGED','HE WON?? HOW'],col:'#5bd16a'},
 ben:{move:'BLACKOUT',round:'Blackout',go:'Find the poppies',pre:'Ben kills every light in the Blackout Arena. Only the red strobe is left. When it flashes, tap the black poppies before it goes dark again.',line:'Ben Boatson: "Lights out. Let\'s see what you got in the dark."',mode:'perform',cam:'dark',ko:['CROWN TAKEN','LONG LIVE THE KING'],col:'#e0202e'}
};
window.BOSSSIG=SIG;
const NAME=id=>id==='ben'?'Ben Boatson':(window.BOSSES&&BOSSES[id]?BOSSES[id].n:id);

// ---------- the shared minigame shell: a canvas inside the popup, tap / hold / keys, a READY count-in and a grade ----------
function mg(id,o,spd){return new Promise(res=>{
  const s={t:0,ready:1.15,hold:false,done:false,msg:'',msgT:0,sp:spd||1,id};
  s.say=m=>{s.msg=m;s.msgT=.8};
  $('#popTag').textContent='✶ Signature round ✶';$('#popTitle').textContent=o.title;
  $('#popText').innerHTML=`<p>${o.help}</p><div class="bmg" data-b="${id}"><canvas aria-label="${esc(o.title)} minigame"></canvas></div>`;
  $('#popCh').innerHTML=o.btn?`<button class="bmgBtn" type="button">${o.btn}</button>`:'';$('#popCh').onclick=null;
  const pop=$('#pop');pop.classList.remove('rare');pop.classList.add('on','boss');
  const cv=$('#popText .bmg canvas'),x=cv.getContext('2d');let raf=0,last=performance.now(),fin=false;
  const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.max(2,Math.round(r.width*d));cv.height=Math.max(2,Math.round(r.height*d))};fit();
  const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
  const live=()=>s.ready<=0&&!s.done;
  const dn=(px,py,k)=>{if(!live())return;s.hold=true;o.down&&o.down(s,px,py,k)};
  const up=()=>{s.hold=false;if(live()&&o.up)o.up(s)};
  const pd=e=>{e.preventDefault();const p=pt(e);dn(p[0],p[1])};
  cv.addEventListener('pointerdown',pd);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  const bt=$('#popCh .bmgBtn');if(bt)bt.addEventListener('pointerdown',e=>{e.preventDefault();dn(null,null)});
  const isK=k=>k===' '||k==='Enter'||k.startsWith('Arrow');
  const kd=e=>{if(!isK(e.key))return;e.preventDefault();if(e.repeat)return;dn(null,null,e.key)};
  const ku=e=>{if(isK(e.key))up()};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  o.init(s);
  const finish=()=>{const sc=clamp(o.score(s)||0,0,1);s.final=sc;snd(sc>.75?'level':sc>.45?'good':'bad');
    setTimeout(()=>{cancelAnimationFrame(raf);cv.removeEventListener('pointerdown',pd);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);pop.classList.remove('on');res(sc)},1400)};
  const tick=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
    if(s.ready>0){s.ready-=dt;if(s.ready<=0)snd('bass')}else if(!s.done){s.t+=dt;o.update(s,dt);if(o.dur&&s.t>=o.dur)s.done=true}
    if(s.msgT>0)s.msgT-=dt;
    x.setTransform(cv.width/W,0,0,cv.height/H,0,0);x.save();o.draw(x,s);x.restore();hud(x,s,o);
    if(s.done&&!fin){fin=true;finish()}
    raf=requestAnimationFrame(tick)};
  snd('riser');raf=requestAnimationFrame(tick);
})}
function hud(x,s,o){const G=SIG[s.id];
  if(o.dur){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,5);x.fillStyle=G.col;x.fillRect(0,0,W*Math.max(0,1-s.t/o.dur),5)}
  if(s.msgT>0){x.save();x.globalAlpha=Math.min(1,s.msgT*2.5);T(x,s.msg,W/2,H*.42-(.8-s.msgT)*22,30,'#fff',{st:5});x.restore()}
  if(s.ready>0){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,0,W,H);T(x,s.ready>.35?'READY':'GO',W/2,H/2,58,s.ready>.35?'#fff':G.col,{st:6})}
  if(s.final!=null){const g=s.final;x.fillStyle='rgba(0,0,0,.72)';x.fillRect(0,0,W,H);T(x,g>.85?'FLAWLESS':g>.65?'CLEAN':g>.4?'SHAKY':'WASHED',W/2,H/2-12,50,g>.4?G.col:'#bbb',{st:6});T(x,Math.round(g*100)+'%',W/2,H/2+34,24,'#fff',{w:700})}}

// ---------- the eight minigames ----------
const MSR=document.createElement('canvas').getContext('2d');
const GAMES={
// Sunny: hold to pour, keep the lean inside a slowly drifting purple band
sunny:{title:'Slowed down',help:'Hold to pour, let go to let it settle. Keep the purple inside the band. Slow and steady.',btn:'HOLD TO POUR',dur:10,
 init:s=>{s.L=.18;s.inn=0;s.sm=[];s.bb=[]},
 update:(s,dt)=>{s.L=clamp(s.L+(s.hold?.4:-.3)*s.sp*dt,0,1);s.z=.5+.26*Math.sin(s.t*.62*s.sp)+.1*Math.sin(s.t*1.7*s.sp+1);s.ok=Math.abs(s.L-s.z)<.095;if(s.ok)s.inn+=dt;
  if(Math.random()<dt*3)s.sm.push({x:rnd(0,W),y:H+30,r:rnd(30,70),v:rnd(8,18)});s.sm.forEach(p=>p.y-=p.v*dt);s.sm=s.sm.filter(p=>p.y>-80);
  if(Math.random()<dt*4)s.bb.push({x:rnd(160,200),y:262,v:rnd(10,22)});s.bb.forEach(b=>b.y-=b.v*dt);s.bb=s.bb.filter(b=>b.y>265-s.L*195)},
 score:s=>s.inn/10*1.15,
 draw:(x,s)=>{const g=x.createRadialGradient(W/2,H/2,20,W/2,H/2,260);g.addColorStop(0,'#3a1468');g.addColorStop(1,'#07020d');x.fillStyle=g;x.fillRect(0,0,W,H);
  s.sm.forEach(p=>{const r=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);r.addColorStop(0,'rgba(170,110,255,.16)');r.addColorStop(1,'rgba(170,110,255,0)');x.fillStyle=r;x.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)});
  T(x,'0.5x',22,24,18,'#c9a6ff',{a:'left',f:PIX,w:400});T(x,'♪ '+Math.round(70-s.t*1.5)+' BPM',W-14,24,16,'#c9a6ff',{a:'right',f:PIX,w:400});
  // styrofoam cup
  const top=62,bot=268,lt=128,rt=232,lb=146,rb=214,lx=y=>lt+(lb-lt)*(y-top)/(bot-top),rx=y=>rt+(rb-rt)*(y-top)/(bot-top);
  x.fillStyle='#f4f2ec';x.beginPath();x.moveTo(lt,top);x.lineTo(rt,top);x.lineTo(rb,bot);x.lineTo(lb,bot);x.closePath();x.fill();
  const ly=265-s.L*195;x.save();x.beginPath();x.moveTo(lt+4,top);x.lineTo(rt-4,top);x.lineTo(rb-4,bot-3);x.lineTo(lb+4,bot-3);x.closePath();x.clip();
  x.fillStyle='#7a2fd6';x.beginPath();x.moveTo(lx(ly)-10,ly);for(let X=lt;X<=rt;X+=6)x.lineTo(X,ly+Math.sin(X*.08+s.t*2)*2.2);x.lineTo(rt,bot);x.lineTo(lt,bot);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.35)';s.bb.forEach(b=>{x.beginPath();x.arc(b.x,b.y,2,0,TAU);x.fill()});x.restore();
  for(let y=top+14;y<bot;y+=16){x.strokeStyle='rgba(0,0,0,.06)';x.beginPath();x.moveTo(lx(y),y);x.lineTo(rx(y),y);x.stroke()}
  x.fillStyle='#fff';x.fillRect(lt-6,top-8,rt-lt+12,10);
  // the band
  const zy=265-s.z*195,hh=.095*195;x.fillStyle=s.ok?'rgba(200,150,255,.32)':'rgba(200,150,255,.14)';x.fillRect(lt-18,zy-hh,rt-lt+36,hh*2);
  x.strokeStyle=s.ok?'#e2c8ff':'#a46bff';x.lineWidth=2;x.setLineDash([6,5]);x.strokeRect(lt-18,zy-hh,rt-lt+36,hh*2);x.setLineDash([]);
  if(s.hold&&s.ready<=0){x.strokeStyle='#9b4cff';x.lineWidth=6;x.beginPath();x.moveTo(180+Math.sin(s.t*9)*2,0);x.lineTo(180,ly);x.stroke()}
  T(x,s.ok?'SMOOTH':'',W/2,H-14,16,'#e2c8ff',{f:PIX,w:400})}},
// Jolly: catch the tears with a tissue, dodge the broken hearts
jolly:{title:'Teardrop',help:'Tap left, middle or right (or use the arrow keys) to move your tissue. Catch the tears. Dodge the broken hearts.',dur:12,
 init:s=>{s.lane=1;s.cx=180;s.it=[];s.next=.25;s.tot=0;s.got=0;s.bad=0},
 down:(s,px,py,k)=>{if(k==='ArrowLeft')s.lane=Math.max(0,s.lane-1);else if(k==='ArrowRight')s.lane=Math.min(2,s.lane+1);else if(px!=null)s.lane=px<120?0:px<240?1:2;else s.lane=(s.lane+1)%3},
 update:(s,dt)=>{s.cx+=(60+s.lane*120-s.cx)*Math.min(1,dt*16);s.next-=dt;
  if(s.next<=0){s.next=Math.max(.34,.62-.1*(s.sp-1)-s.t*.014);const h=Math.random()<.27;s.it.push({ln:ri(0,2),y:-16,v:120+s.t*7*s.sp+rnd(0,25),h});if(!h)s.tot++}
  s.it.forEach(i=>{i.y+=i.v*dt;if(!i.done&&i.y>=246&&i.y<=274&&Math.abs(60+i.ln*120-s.cx)<40){i.done=1;if(i.h){s.bad++;s.say('💔');snd('bad')}else{s.got++;snd('coin')}}});
  s.it=s.it.filter(i=>!i.done&&i.y<320)},
 score:s=>s.tot?s.got/s.tot-s.bad*.12:0,
 draw:(x,s)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a0718');g.addColorStop(1,'#050104');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.globalAlpha=.25;for(let i=0;i<8;i++){x.fillStyle=['#ff8fc8','#7a1f4a','#ffd6ea','#4a0a26'][i%4];x.beginPath();x.moveTo(180,70);x.arc(180,70,58,i*TAU/8,(i+1)*TAU/8);x.fill()}x.restore();
  x.strokeStyle='rgba(255,143,200,.4)';x.lineWidth=2;x.beginPath();x.arc(180,70,58,0,TAU);x.stroke();
  for(const cx of[24,336]){x.fillStyle='#e8e0d0';x.fillRect(cx-4,220,8,40);x.fillStyle='#ffc46b';x.beginPath();x.ellipse(cx,214+Math.sin(s.t*9+cx)*1.5,4,8,0,0,TAU);x.fill()}
  x.strokeStyle='rgba(255,255,255,.06)';[120,240].forEach(X=>{x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke()});
  s.it.forEach(i=>{const X=60+i.ln*120;if(i.h){x.fillStyle='#0b0b0c';heart(x,X,i.y,15);x.fill();x.strokeStyle='#ff2a5c';x.lineWidth=2;x.stroke();x.beginPath();x.moveTo(X,i.y-8);x.lineTo(X-4,i.y-1);x.lineTo(X+3,i.y+3);x.lineTo(X,i.y+9);x.stroke()}
   else{x.save();x.shadowColor='#bfe6ff';x.shadowBlur=10;x.fillStyle='#d8f0ff';drop(x,X,i.y,8);x.fill();x.restore();x.strokeStyle='rgba(20,10,20,.5)';x.beginPath();x.moveTo(X,i.y-22);x.lineTo(X,i.y-14);x.stroke()}});
  x.fillStyle='#f6f4ef';rr(x,s.cx-36,252,72,26,8);x.fill();for(let k=-2;k<=2;k++){x.beginPath();x.arc(s.cx+k*14,252,7,Math.PI,0);x.fill()}
  T(x,`💧 ${s.got} / ${s.tot}`,12,20,16,'#ffd6ea',{a:'left',f:PIX,w:400})}},
// brickseason: tap fast to keep the volume in the red without blowing the speaker
brick:{title:'Blown out',help:'Tap as fast as you can to push the volume into the red. Past the top, the speaker blows.',btn:'TAP · TAP · TAP',dur:10,
 init:s=>{s.v=.15;s.inn=0;s.stun=0;s.shk=0;s.blows=0},
 down:s=>{if(s.stun>0)return;s.v+=.09;snd('bass');if(s.v>1){s.v=.25;s.stun=.9;s.blows++;s.say('BLOWN!');snd('impact');s.shk=1}},
 update:(s,dt)=>{s.stun=Math.max(0,s.stun-dt);s.v=Math.max(0,s.v-(.22+.06*(s.sp-1))*dt*(1+s.v*.5));s.ok=s.v>=.7&&s.v<=.95;if(s.ok)s.inn+=dt;s.shk=Math.max(s.ok?.35:0,s.shk-dt*2)},
 score:s=>s.inn/10*1.35,
 draw:(x,s)=>{x.fillStyle=s.ok&&Math.floor(s.t*12)%2?'#3a0008':'#070707';x.fillRect(0,0,W,H);
  x.translate(rnd(-1,1)*s.shk*6,rnd(-1,1)*s.shk*6);
  for(let i=0;i<6;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.06*s.v})`;x.fillRect(0,Math.random()*H,W,rnd(1,6))}
  x.fillStyle='#141416';rr(x,46,40,200,236,8);x.fill();x.strokeStyle='#2a2a2e';x.lineWidth=3;x.stroke();
  [[146,105,46],[146,212,52]].forEach(([cx,cy,r],i)=>{const p=r+Math.sin(s.t*44+i)*s.v*4;x.fillStyle='#0a0a0b';x.beginPath();x.arc(cx,cy,r+8,0,TAU);x.fill();
   const g=x.createRadialGradient(cx,cy,2,cx,cy,p);g.addColorStop(0,s.stun>0?'#555':'#3b3b40');g.addColorStop(.25,'#16161a');g.addColorStop(1,'#26262b');x.fillStyle=g;x.beginPath();x.arc(cx,cy,p,0,TAU);x.fill();
   x.fillStyle='#4a4a50';x.beginPath();x.arc(cx,cy,p*.22,0,TAU);x.fill();
   if(s.stun>0||s.blows){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx-p*.6,cy-p*.2);x.lineTo(cx-p*.1,cy+p*.1);x.lineTo(cx+p*.3,cy-p*.4);x.stroke()}});
  // meter
  const mx=280,my=40,mh=236;x.fillStyle='#111';x.fillRect(mx,my,40,mh);for(let i=0;i<24;i++){const f=i/24,y=my+mh-(i+1)*mh/24+1;x.fillStyle=f<s.v?(f>.7?(f>.95?'#fff':'#ff2a3c'):f>.5?'#ffb21f':'#3fd46b'):'#1d1d20';x.fillRect(mx+4,y,32,mh/24-2)}
  x.strokeStyle='#ff2a3c';x.lineWidth=2;x.strokeRect(mx-3,my+mh*(1-.95),46,mh*.25);T(x,'CLIP',mx+20,my-12,14,'#fff',{f:PIX,w:400});
  T(x,Math.round(60+s.v*72)+' dB',146,22,18,s.ok?'#ff2a3c':'#aaa',{f:PIX,w:400});if(s.stun>0)T(x,'💨',146,160,40,'#fff')}},
// eightdangerous: slice the spinning pizza when the glowing line hits the knife
eightd:{title:'Extra hot',help:'Tap when the glowing cut line reaches the knife. Six slices. It spins faster after every cut.',btn:'SLICE',dur:0,
 init:s=>{s.a=rnd(0,TAU);s.w=1.5*s.sp;s.cut=0;s.acc=0;s.cuts=[];s.pep=Array.from({length:11},()=>({a:rnd(0,TAU),r:rnd(18,70)}))},
 down:s=>{const d=Math.abs(wrapA(s.a+s.cut*Math.PI/3+Math.PI/2));const q=Math.max(0,1-d/.5);s.acc+=q;s.cuts.push(s.cut*Math.PI/3);s.cut++;s.w*=1.15;s.fl=.3;s.say(q>.8?'CLEAN':q>.4?'OK':'SLOPPY');snd(q>.4?'good':'bad');if(s.cut>=6)s.done=true},
 update:(s,dt)=>{s.a+=s.w*dt;s.fl=Math.max(0,(s.fl||0)-dt);if(s.t>16)s.done=true},
 score:s=>s.acc/6,
 draw:(x,s)=>{x.fillStyle='#120302';x.fillRect(0,0,W,H);
  for(let i=0;i<18;i++){const X=i*21,h=30+Math.abs(Math.sin(s.t*5+i*1.7))*36;const g=x.createLinearGradient(0,H,0,H-h);g.addColorStop(0,'#ff4a10');g.addColorStop(.6,'#ffb21f');g.addColorStop(1,'rgba(255,220,80,0)');x.fillStyle=g;x.beginPath();x.moveTo(X,H);x.quadraticCurveTo(X+10,H-h*1.2,X+20,H);x.fill()}
  const cx=180,cy=162,R=92;x.save();x.translate(cx,cy);x.rotate(s.a);
  x.fillStyle='#c98a3a';x.beginPath();x.arc(0,0,R,0,TAU);x.fill();x.fillStyle='#b8321e';x.beginPath();x.arc(0,0,R-9,0,TAU);x.fill();x.fillStyle='#f2c14e';x.beginPath();x.arc(0,0,R-13,0,TAU);x.fill();
  s.pep.forEach(p=>{x.fillStyle='#a3201a';x.beginPath();x.arc(Math.cos(p.a)*p.r,Math.sin(p.a)*p.r,8,0,TAU);x.fill()});
  x.strokeStyle='#3a1a08';x.lineWidth=3;s.cuts.forEach(c=>{x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(c)*R,Math.sin(c)*R);x.stroke()});
  if(s.cut<6){const c=s.cut*Math.PI/3;x.strokeStyle=`rgba(255,240,120,${.6+.4*Math.sin(s.t*12)})`;x.lineWidth=4;x.setLineDash([8,6]);x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(c)*R,Math.sin(c)*R);x.stroke();x.setLineDash([])}
  x.restore();
  // the knife, fixed at the top
  x.fillStyle=s.fl>0?'#fff':'#cfd3d8';x.beginPath();x.moveTo(cx-6,cy-R-4);x.lineTo(cx+6,cy-R-4);x.lineTo(cx,cy-R+30);x.closePath();x.fill();x.fillStyle='#2a1a12';x.fillRect(cx-7,cy-R-34,14,30);
  for(let i=0;i<3;i++){x.strokeStyle='rgba(255,255,255,.12)';x.beginPath();const X=110+i*70;x.moveTo(X,60);x.bezierCurveTo(X+10,45-Math.sin(s.t*2+i)*6,X-10,30,X,14);x.stroke()}
  T(x,`🍕 ${s.cut}/6`,12,20,16,'#ffd36e',{a:'left',f:PIX,w:400});T(x,'🌶'.repeat(Math.min(6,s.cut+1)),W-12,20,14,'#fff',{a:'right'})}},
// dstroyerr: fighting-game combos on a D-pad
dstroy:{title:'Game over',help:'Enter each combo on the pad (or the arrow keys) before the timer runs out. Three combos, each one longer.',dur:0,
 init:s=>{s.lv=0;s.lens=[4,5,6];s.seq=dsq(4);s.i=0;s.tl=5.4/s.sp;s.tm=s.tl;s.pts=0;s.err=0;s.php=1;s.lit=-1},
 down:(s,px,py,k)=>{let d=null;if(k&&k.startsWith('Arrow'))d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[k];else if(px!=null)d=padHit(px,py);if(d==null)return;s.lit=d;s.litT=.15;
  if(d===s.seq[s.i]){s.i++;snd('coin');if(s.i>=s.seq.length){s.pts++;s.php=Math.max(0,1-s.pts/3);s.say('COMBO x'+s.seq.length);snd('level');dnext(s)}}else{s.err++;s.i=0;s.say('DROPPED');snd('bad');s.shk=.3}},
 update:(s,dt)=>{s.tm-=dt;s.litT=Math.max(0,(s.litT||0)-dt);s.shk=Math.max(0,(s.shk||0)-dt);if(s.tm<=0){s.pts+=s.i/s.seq.length*.5;s.say('TIME!');snd('bad');dnext(s)}},
 score:s=>s.pts/3,
 draw:(x,s)=>{x.fillStyle='#05060a';x.fillRect(0,0,W,H);x.strokeStyle='rgba(42,255,176,.07)';for(let X=0;X<W;X+=12){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke()}for(let Y=0;Y<H;Y+=12){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke()}
  if(s.shk)x.translate(rnd(-4,4),0);
  T(x,'P1',14,18,20,'#2affb0',{a:'left',f:PIX,w:400});T(x,'DSTROYERR',W-14,18,20,'#ff4fc8',{a:'right',f:PIX,w:400});
  x.fillStyle='#222';x.fillRect(W-150,30,136,10);x.fillStyle='#ff4fc8';x.fillRect(W-150,30,136*s.php,10);
  x.fillStyle='#222';x.fillRect(14,30,136,10);x.fillStyle='#2affb0';x.fillRect(14,30,136*Math.max(0,1-s.err*.15),10);
  // pixel sprite of the boss, bobbing
  const bx=W-60,by=76+Math.round(Math.sin(s.t*6))*2;x.fillStyle='#1d2a44';x.fillRect(bx-6,by-16,12,4);x.fillStyle='#7a4a2a';x.fillRect(bx-5,by-12,10,9);x.fillStyle='#111';x.fillRect(bx-7,by-3,14,14);x.fillStyle='#333';x.fillRect(bx-6,by+11,4,8);x.fillRect(bx+2,by+11,4,8);
  // the combo
  const n=s.seq.length,gw=34,x0=W/2-(n*gw)/2+gw/2;s.seq.forEach((d,i)=>{const X=x0+i*gw,Y=118;x.fillStyle=i<s.i?'#2affb0':i===s.i?'#fff':'#2a2f3a';x.fillRect(X-14,Y-14,28,28);T(x,ARW[d],X,Y+1,20,i<s.i?'#05060a':i===s.i?'#05060a':'#8a93a6',{f:PIX,w:400})});
  x.fillStyle='#222';x.fillRect(W/2-90,142,180,6);x.fillStyle=s.tm<1.5?'#ff2a3c':'#ffd36e';x.fillRect(W/2-90,142,180*Math.max(0,s.tm/(s.tl+s.lv*.6)),6);
  T(x,`ROUND ${Math.min(3,s.lv+1)}`,W/2,86,22,'#fff',{f:PIX,w:400});
  PAD.forEach(([dx,dy],d)=>{const X=PC[0]+dx,Y=PC[1]+dy;x.fillStyle=s.lit===d&&s.litT>0?'#2affb0':'#1a1f2b';x.beginPath();x.arc(X,Y,24,0,TAU);x.fill();x.strokeStyle='#2affb0';x.lineWidth=2;x.stroke();T(x,ARW[d],X,Y+1,22,s.lit===d&&s.litT>0?'#05060a':'#2affb0',{f:PIX,w:400})})}},
// sofanta: stop the album countdown on 0.00, it goes dark before it gets there
sofanta:{title:'Drop date',help:'Stop the album countdown on exactly 0.00. The clock goes dark before it gets there. Three tries.',btn:'STOP',dur:0,
 init:s=>{s.n=0;s.c=3;s.run=true;s.res=[];s.wait=0;s.hide=1.25;s.cf=[]},
 down:s=>{if(!s.run)return;s.run=false;const e=Math.abs(s.c);s.res.push(e);s.last=s.c;const q=Math.max(0,1-e/.55);s.say(e<.06?'IT DROPPED':e<.2?'CLOSE':'DELAYED');snd(q>.6?'cash':'bad');s.wait=1.2;s.fl=.4;if(q>.6)for(let i=0;i<40;i++)s.cf.push({x:180,y:130,vx:rnd(-160,160),vy:rnd(-220,-40),c:pk(['#ffd36e','#fff','#ff8fc8'])})},
 update:(s,dt)=>{s.fl=Math.max(0,(s.fl||0)-dt);s.cf.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=380*dt});s.cf=s.cf.filter(p=>p.y<H+10);
  if(s.run){s.c-=dt*(1+(s.sp-1)*.6+s.n*.12);if(s.c<-.6){s.run=false;s.res.push(.6);s.last=s.c;s.say('DELAYED AGAIN');snd('bad');s.wait=1.2}}
  else{s.wait-=dt;if(s.wait<=0){s.n++;if(s.n>=3)s.done=true;else{s.c=3;s.run=true;s.hide=1.25-s.n*.15}}}},
 score:s=>s.res.reduce((a,e)=>a+Math.max(0,1-e/.55),0)/3,
 draw:(x,s)=>{x.fillStyle='#0b0906';x.fillRect(0,0,W,H);
  x.save();x.shadowColor='#fff6dc';x.shadowBlur=24;x.strokeStyle='#fff6dc';x.lineWidth=8;x.beginPath();x.arc(180,140,92,0,TAU);x.stroke();x.restore();
  x.fillStyle='#000';rr(x,96,62,168,156,8);x.fill();x.strokeStyle='#3a2f18';x.lineWidth=2;x.stroke();
  T(x,'MY YEAR',180,84,22,'#ffd36e');T(x,'THE ALBUM',180,104,12,'#bfae7a',{w:700});
  const hid=s.run&&s.c<s.hide;if(hid){for(let i=0;i<5;i++){x.fillStyle=`rgba(255,211,110,${Math.random()*.15})`;x.fillRect(110,rnd(125,175),140,rnd(2,8))}T(x,'--.--',180,150,50,'#3a3020',{f:PIX,w:400});T(x,'DROP DATE: TBA',180,196,13,'#7a6a40',{f:PIX,w:400})}
  else{const v=s.run?s.c:(s.last||0);T(x,(v<0?'-':'')+Math.abs(v).toFixed(2),180,150,54,s.run?'#fff':Math.abs(v)<.2?'#7dff9a':'#ff5a5a',{f:PIX,w:400});T(x,s.run?'COMING SOON':Math.abs(v)<.06?'OUT NOW':'POSTPONED',180,196,13,'#bfae7a',{f:PIX,w:400})}
  for(let i=0;i<3;i++){x.fillStyle=i<s.res.length?(s.res[i]<.2?'#7dff9a':'#ff5a5a'):i===s.n?'#ffd36e':'#333';x.beginPath();x.arc(156+i*24,250,7,0,TAU);x.fill()}
  s.cf.forEach(p=>{x.fillStyle=p.c;x.fillRect(p.x,p.y,4,7)});
  if(s.fl>0){x.fillStyle=`rgba(255,255,255,${s.fl*1.4})`;x.fillRect(0,0,W,H)}}},
// shortfuze: mute his all-caps crash-outs in the chat, not your fans
fuze:{title:'Meltdown',help:'Tap his ALL-CAPS crash-outs to mute them before they reach the top. Don\'t mute your fans.',dur:12,
 init:s=>{s.m=[];s.next=.2;s.his=0;s.muted=0;s.wrong=0;s.esc=0;s.view=902},
 down:(s,px,py)=>{if(px==null)return;for(let i=s.m.length-1;i>=0;i--){const m=s.m[i];if(m.dead)continue;if(px>=m.x-6&&px<=m.x+m.w+6&&py>=m.y-16&&py<=m.y+8){m.dead=1;m.pop=.3;if(m.his){s.muted++;snd('coin')}else{s.wrong++;s.say('THAT WAS A FAN');snd('bad')}return}}},
 update:(s,dt)=>{s.next-=dt;if(s.next<=0){s.next=Math.max(.3,.55-.08*(s.sp-1)-s.t*.012);const his=Math.random()<.55,t=his?pk(FZ_HIS):pk(FZ_FAN),u=his?'shortfuze':pk(FZ_U);
   MSR.font='700 11px sans-serif';const w=Math.min(250,MSR.measureText(u+'  '+t).width+16);s.m.push({his,t,u,x:rnd(8,W-60-w),y:H+14,w,v:44+s.t*2.6*s.sp});if(his)s.his++}
  s.m.forEach(m=>{if(!m.dead){m.y-=m.v*dt;if(m.y<44){m.dead=1;m.gone=1;if(m.his){s.esc++;s.say('IT GOT OUT');s.gl=.35;snd('bad')}}}else m.pop=(m.pop||0)-dt});
  s.m=s.m.filter(m=>!m.dead||m.pop>0);if(Math.random()<dt*6)s.view+=ri(-1,3);s.gl=Math.max(0,(s.gl||0)-dt)},
 score:s=>s.his?s.muted/s.his-s.wrong*.1:0,
 draw:(x,s)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#3a0a3a');g.addColorStop(1,'#120420');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='rgba(255,80,190,.12)';x.beginPath();x.arc(60,200,120,0,TAU);x.fill();
  x.fillStyle='#fe2c55';rr(x,10,12,42,18,4);x.fill();T(x,'LIVE',31,21,12,'#fff',{w:800,f:'sans-serif'});x.fillStyle='rgba(0,0,0,.5)';rr(x,56,12,58,18,4);x.fill();T(x,'👁 '+s.view,85,21,11,'#fff',{w:700,f:'sans-serif'});
  x.strokeStyle='rgba(254,44,85,.7)';x.setLineDash([5,5]);x.beginPath();x.moveTo(0,44);x.lineTo(W-46,44);x.stroke();x.setLineDash([]);
  // anger meter on the right, fills when his messages get out
  x.fillStyle='#1a0a14';x.fillRect(W-30,52,16,H-70);const a=Math.min(1,s.esc/6);x.fillStyle='#fe2c55';x.fillRect(W-30,52+(H-70)*(1-a),16,(H-70)*a);T(x,'😤',W-22,44,14,'#fff');
  s.m.forEach(m=>{x.save();if(m.dead){x.globalAlpha=Math.max(0,m.pop/.3);}x.fillStyle=m.his?'rgba(254,44,85,.92)':'rgba(0,0,0,.55)';rr(x,m.x,m.y-14,m.w,20,8);x.fill();
   x.font='700 11px sans-serif';x.textAlign='left';x.textBaseline='middle';x.fillStyle=m.his?'#fff':'#ffd36e';x.fillText(m.u,m.x+8,m.y-4);MSR.font='700 11px sans-serif';x.fillStyle='#fff';x.fillText(m.t,m.x+12+MSR.measureText(m.u).width,m.y-4);
   if(m.dead&&!m.gone){x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(m.x+4,m.y-4);x.lineTo(m.x+m.w-4,m.y-4);x.stroke()}x.restore()});
  if(s.gl>0)for(let i=0;i<6;i++){const y=rnd(0,H),h=rnd(4,16);x.drawImage(x.canvas,0,y*x.canvas.height/H,x.canvas.width,h*x.canvas.height/H,rnd(-14,14),y,W,h)}
  T(x,`🔇 ${s.muted}`,14,H-12,14,'#fff',{a:'left',f:PIX,w:400})}},
// 2grimeyy: his beat is clipping so hard somebody has to unplug it. That's the whole round.
grim:{title:'Trial version',help:'His beat is clipping so hard the garage door is rattling. Tap the plug (or the button). That\'s it. That\'s the round.',btn:'UNPLUG IT',dur:0,
 init:s=>{s.pull=0;s.w=0;s.bars=Array.from({length:24},()=>1)},
 down:s=>{if(s.pull)return;s.pull=1;s.w=1.3;s.say('SILENCE');snd('cash')},
 update:(s,dt)=>{if(!s.pull){s.bars=s.bars.map(()=>.75+Math.random()*.25);if(s.t>6){s.pull=1;s.w=1.3;s.say('HIS MOM UNPLUGGED IT');snd('cash')}}else{s.bars=s.bars.map(b=>b*.8);s.w-=dt;if(s.w<=0)s.done=true}},
 score:s=>1,
 draw:(x,s)=>{x.fillStyle=s.pull?'#0c140e':'#1a0606';x.fillRect(0,0,W,H);if(!s.pull&&Math.random()<.5)x.translate(rnd(-3,3),rnd(-2,2));
  s.bars.forEach((b,i)=>{const h=b*120;x.fillStyle=b>.9?'#ff2a3c':'#5bd16a';x.fillRect(20+i*13.5,150-h/2,9,h)});
  x.fillStyle='#ff2a3c';x.fillRect(20,86,320,3);x.fillRect(20,211,320,3);T(x,s.pull?'':'CLIPPING',W/2,74,14,'#ff2a3c',{f:PIX,w:400});
  x.fillStyle='#111';rr(x,92,232,176,44,6);x.fill();x.strokeStyle='#333';x.stroke();T(x,'TRIAL VERSION · SAVE DISABLED',W/2,254,12,'#ff5a5a',{f:PIX,w:400});
  x.fillStyle=s.pull?'#666':'#e8e6e0';x.fillRect(296,256+(s.pull?14:0),16,22);x.fillRect(299,248+(s.pull?14:0),3,8);x.fillRect(306,248+(s.pull?14:0),3,8);
  T(x,'2GRIMEYY · 47 LAYERS',W/2,24,16,'#5bd16a',{f:PIX,w:400})}},
// Ben Boatson: lights out, tap the poppies in the red strobe
ben:{title:'Blackout',help:'Lights out. When the red strobe hits, tap the black poppies before it goes dark again.',dur:12,
 init:s=>{s.p=[];s.next=.4;s.tot=0;s.hit=0;s.miss=0;s.str=0},
 down:(s,px,py)=>{if(px==null)return;let best=null;s.p.forEach(p=>{if(!p.dead&&p.vis>0){const d=Math.hypot(px-p.x,py-p.y);if(d<32&&(!best||d<best.d))best={p,d}}});if(best){best.p.dead=1;best.p.pop=.35;s.hit++;snd('coin')}else{s.miss++;snd('bad')}},
 update:(s,dt)=>{s.next-=dt;if(s.next<=0){s.next=Math.max(.55,1-.12*(s.sp-1)-s.t*.02);s.str=.16;const n=s.t>6?2:1;for(let i=0;i<n;i++){s.p.push({x:rnd(40,W-40),y:rnd(70,H-50),vis:Math.max(.38,.64-.06*(s.sp-1)-s.t*.012),v0:0,pop:0});s.tot++}snd('bass')}
  s.str=Math.max(0,s.str-dt);s.p.forEach(p=>{if(!p.dead)p.vis-=dt;else p.pop-=dt});s.p=s.p.filter(p=>(!p.dead&&p.vis>-.05)||(p.dead&&p.pop>0))},
 score:s=>s.tot?s.hit/s.tot-s.miss*.04:0,
 draw:(x,s)=>{x.fillStyle='#020101';x.fillRect(0,0,W,H);const k=Math.min(1,s.str*6);
  if(k>0){x.fillStyle=`rgba(200,16,30,${k*.55})`;x.fillRect(0,0,W,H)}
  x.fillStyle=`rgba(${40+k*120},0,0,${.6+k*.4})`;for(let i=0;i<14;i++){const X=i*27+8;x.beginPath();x.arc(X,H-8,14,Math.PI,0);x.fill();x.fillRect(X-10,H-8,20,8)}
  s.p.forEach(p=>{if(p.dead){const f=Math.max(0,p.pop/.35);poppy(x,p.x,p.y,18*(1+(1-f)*.6),f)}else if(p.vis>0)poppy(x,p.x,p.y,18,Math.min(1,p.vis*4))});
  // the crown fills as you find them
  const f=s.tot?s.hit/s.tot:0;x.strokeStyle='#c9a43a';x.lineWidth=2;x.beginPath();x.moveTo(150,40);x.lineTo(156,22);x.lineTo(168,34);x.lineTo(180,16);x.lineTo(192,34);x.lineTo(204,22);x.lineTo(210,40);x.closePath();x.stroke();x.save();x.clip();x.fillStyle='#c9a43a';x.fillRect(150,40-24*f,60,24*f);x.restore();
  T(x,`${s.hit} / ${s.tot}`,W/2,56,14,'#c9a43a',{f:PIX,w:400})}}
};
const ARW=['▲','▶','▼','◀'],PC=[180,236],PAD=[[0,-40],[46,0],[0,40],[-46,0]];
const padHit=(px,py)=>{let b=null;PAD.forEach(([dx,dy],d)=>{const dd=Math.hypot(px-PC[0]-dx,py-PC[1]-dy);if(dd<34&&(!b||dd<b.dd))b={d,dd}});return b?b.d:null};
const dsq=n=>Array.from({length:n},()=>ri(0,3));
function dnext(s){s.lv++;if(s.lv>=3){s.done=true;return}s.seq=dsq(s.lens[s.lv]);s.i=0;s.tm=s.tl+s.lv*.6}
const FZ_HIS=['WHO BOOKED THEM','I\'M NOT MAD','PAPERWORK. NOW.','CHAT CLIP THAT','THEY KNOW WHAT THEY DID','MID. MID. MID.','I\'M INFORMING','LOG OFF RN','STOP SAYING THEIR NAME','I\'M SO CALM RN'];
const FZ_FAN=['this is crazy 😭','LETS GOOO','who\'s winning??','W','😭😭😭','clip it','ur goated','bro is cooked','🔥🔥🔥','first'];
const FZ_U=['meechzz','kayy.lows','dripnoodle','sadboyjuice','plugwalk2k','nvrgaaf'];

window.bossGame=(id,spd)=>GAMES[id]?mg(id,GAMES[id],spd||1):timingGame('Round 2 · Crowd control','Land your punchlines inside the zone.',3,spd||1);

// ---------- full-screen effects layer (signature moves and knockouts) ----------
let FXC=null;
function fxCanvas(){if(!FXC){FXC=document.createElement('canvas');FXC.id='bfx';document.body.appendChild(FXC)}return FXC}
const SPAWN={
 sunny:(w,h)=>({k:'smoke',x:rnd(0,w),y:h+60,vx:rnd(-10,10),vy:rnd(-40,-16),r:rnd(50,130),c:pk(['154,92,255','190,120,255','106,47,208'])}),
 jolly:(w,h)=>Math.random()<.75?{k:'tear',x:rnd(0,w),y:-20,vx:0,vy:rnd(220,360),r:rnd(5,9)}:{k:'heart',x:rnd(0,w),y:-20,vx:rnd(-20,20),vy:rnd(120,200),r:rnd(12,22),rot:rnd(-1,1)},
 brick:(w,h)=>({k:'bar',x:0,y:rnd(0,h),vx:0,vy:0,r:rnd(2,14),life:.12}),
 eightd:(w,h)=>({k:'slice',x:rnd(0,w),y:-40,vx:rnd(-30,30),vy:rnd(160,280),r:rnd(18,34),rot:rnd(0,6),vr:rnd(-4,4)}),
 dstroy:(w,h)=>({k:'px',x:rnd(0,w),y:rnd(0,h),vx:0,vy:rnd(-30,30),r:pk([8,12,16]),c:pk(['#2affb0','#ff4fc8','#7fe0ff','#ffd36e']),life:rnd(.3,.9)}),
 sofanta:(w,h)=>Math.random()<.5?{k:'digit',x:rnd(0,w),y:-30,vx:0,vy:rnd(80,160),r:rnd(22,46),t:String(ri(0,9))}:{k:'conf',x:rnd(0,w),y:-10,vx:rnd(-40,40),vy:rnd(120,240),r:rnd(4,8),c:pk(['#ffd36e','#fff','#ff8fc8']),rot:rnd(0,6),vr:rnd(-8,8)},
 fuze:(w,h)=>({k:'chat',x:rnd(8,Math.max(8,w-300)),y:h+20,vx:0,vy:rnd(-160,-90),t:pk(FZ_HIS),r:16}),
 grim:(w,h)=>({k:'note',x:rnd(0,w),y:-30,vx:rnd(-60,60),vy:rnd(90,220),r:rnd(20,40),rot:rnd(-1,1),vr:rnd(-6,6),t:pk(['♪','♫','?!','♬','L'])}),
 ben:(w,h)=>({k:'petal',x:rnd(0,w),y:-20,vx:rnd(-40,40),vy:rnd(60,140),r:rnd(8,14),rot:rnd(0,6),vr:rnd(-3,3)})
};
const RATE={grim:14,sunny:10,jolly:22,brick:30,eightd:7,dstroy:26,sofanta:16,fuze:7,ben:22};
function drawP(x,p){x.save();
  switch(p.k){
  case'smoke':{const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,`rgba(${p.c},.28)`);g.addColorStop(1,`rgba(${p.c},0)`);x.fillStyle=g;x.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2);break}
  case'tear':x.shadowColor='#bfe6ff';x.shadowBlur=12;x.fillStyle='#d8f0ff';drop(x,p.x,p.y,p.r);x.fill();break;
  case'heart':x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle='#0b0b0c';heart(x,0,0,p.r);x.fill();x.strokeStyle='#ff2a5c';x.lineWidth=2;x.stroke();break;
  case'bar':x.fillStyle=`rgba(255,255,255,${Math.random()*.25})`;x.fillRect(0,p.y,x.canvas.width,p.r);break;
  case'slice':x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle='#c98a3a';x.beginPath();x.moveTo(0,-p.r);x.lineTo(p.r*.7,p.r);x.lineTo(-p.r*.7,p.r);x.closePath();x.fill();x.fillStyle='#f2c14e';x.beginPath();x.moveTo(0,-p.r*.7);x.lineTo(p.r*.5,p.r*.8);x.lineTo(-p.r*.5,p.r*.8);x.closePath();x.fill();x.fillStyle='#a3201a';x.beginPath();x.arc(0,p.r*.3,p.r*.16,0,TAU);x.fill();break;
  case'px':x.fillStyle=p.c;x.globalAlpha=Math.max(0,p.life*2);x.fillRect(Math.round(p.x/8)*8,Math.round(p.y/8)*8,p.r,p.r);break;
  case'digit':x.globalAlpha=.55;T(x,p.t,p.x,p.y,p.r,'#ffd36e',{f:PIX,w:400});break;
  case'conf':x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r,p.r,p.r*2);break;
  case'chat':{x.font='800 15px sans-serif';const w=x.measureText('shortfuze  '+p.t).width+20,cw=innerWidth;if(p.x+w>cw-6)p.x=Math.max(6,cw-6-w);x.fillStyle='rgba(254,44,85,.9)';rr(x,p.x,p.y-14,w,26,10);x.fill();x.fillStyle='#fff';x.textAlign='left';x.textBaseline='middle';x.fillText('shortfuze  '+p.t,p.x+10,p.y);break}
  case'note':x.translate(p.x,p.y);x.rotate(p.rot);T(x,p.t,0,0,p.r,'#5bd16a',{st:3,sc:'#000'});break;
  case'petal':x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle='#b3101c';x.beginPath();x.ellipse(0,0,p.r,p.r*.55,0,0,TAU);x.fill();break}
  x.restore()}
let fxRun=null;
// play(id,{dur,ko,text,sub,win}) → resolves when done (or tapped, for a knockout)
function play(id,o){o=o||{};return new Promise(res=>{
  if(fxRun)fxRun.stop();const c=fxCanvas(),x=c.getContext('2d'),G=SIG[id]||SIG.ben,sp=SPAWN[id]||SPAWN.ben;
  const fit=()=>{const d=Math.min(2,window.devicePixelRatio||1);c.width=innerWidth*d;c.height=innerHeight*d;x.setTransform(d,0,0,d,0,0)};fit();
  c.className='on'+(o.ko?' ko':'');let ps=[],t=0,last=performance.now(),raf=0,acc=0,done=false;const dur=o.dur||3;
  const stop=()=>{if(done)return;done=true;cancelAnimationFrame(raf);c.className='';x.clearRect(0,0,c.width,c.height);c.onpointerdown=null;fxRun=null;res()};
  fxRun={stop};if(o.ko)c.onpointerdown=()=>{if(t>.6)stop()};
  const tick=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;t+=dt;const w=innerWidth,h=innerHeight;
    acc+=dt*(RATE[id]||15)*(o.ko?1.6:1);while(acc>=1&&t<dur-.4){acc--;ps.push(Object.assign({life:9},sp(w,h)))}
    ps.forEach(p=>{p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;if(p.vr)p.rot+=p.vr*dt;p.life-=dt});ps=ps.filter(p=>p.life>0&&p.y<h+160&&p.y>-200);
    x.clearRect(0,0,w,h);
    if(o.ko){x.fillStyle=`rgba(0,0,0,${Math.min(.9,t*3)})`;x.fillRect(0,0,w,h)}
    const strobe=(id==='brick'||id==='ben')&&Math.floor(t*10)%3===0;if(strobe){x.fillStyle=id==='ben'?'rgba(200,16,30,.22)':'rgba(255,42,60,.18)';x.fillRect(0,0,w,h)}
    if(id==='sofanta'&&Math.random()<dt*5){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,0,w,h)}
    if(id==='sunny'){x.fillStyle='rgba(60,10,110,.12)';x.fillRect(0,0,w,h)}
    ps.forEach(p=>drawP(x,p));
    if(id==='fuze'&&Math.random()<dt*4){const y=rnd(0,h),hh=rnd(6,30);x.fillStyle='rgba(254,44,85,.25)';x.fillRect(0,y,w,hh)}
    if(o.ko){const k=Math.min(1,(t-.15)*4);if(k>0){const sh=t<.8?rnd(-1,1)*(.8-t)*18:0,big0=Math.min(w*.13,96);x.font=`900 ${big0}px ${DISP}`;const fitK=Math.min(1,w*.9/Math.max(1,x.measureText(o.text).width)),big=big0*fitK*(1+(1-k)*.6);
      x.save();x.globalAlpha=k;T(x,o.text,w/2+sh,h*.44,big,G.col,{st:8,sc:'#000'});T(x,o.sub||'',w/2,h*.44+big*.75,Math.min(22,w*.05),'#fff',{w:700,st:4});x.restore()}}
    if(t>=dur)stop();else raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick)})}
window.BFX={play,stop:()=>{fxRun&&fxRun.stop()}};
// the knockout splash after the last round
window.bossKO=(id,win)=>{const G=SIG[id];if(!G)return Promise.resolve();snd(win?'impact':'bad');if(win)setTimeout(()=>snd('crowd'),400);
  return play(id,{ko:1,dur:2.8,text:G.ko[win?0:1],sub:win?`${NAME(id)} is done.`:`${NAME(id)} wins this one.`})};

// ---------- the signature-move cinematic, played right before round 2 ----------
const lookOf=id=>Object.assign({},DEFLOOK,(RIVALS.find(r=>r.id===id)||{}).look);
const stageOf=id=>{if(id==='ben')return {size:'big',p:[2.4,1.6,.5],s:1.04,pp:[1.3,0,4.6,Math.PI]};const C=window.BOSSES&&BOSSES[id];return C&&C.size==='house'?{size:'house',p:[1.2,.25,.5],s:1,pp:[1,0,3.4,Math.PI]}:{size:'club',p:[2,1,.5],s:1,pp:[1.3,0,4.4,Math.PI]}};
const shake=ms=>{const h=$('#cnHost');if(!h)return;h.classList.remove('bshake');void h.offsetWidth;h.classList.add('bshake');setTimeout(()=>h.classList.remove('bshake'),ms||900)};
const sigCard=(G,id)=>`<div class="bossCard sigCard" style="--sc:${G.col}"><small>✶ Signature move ✶</small><h2>${G.move}</h2><p>${esc(NAME(id))}</p></div>`;
Object.keys(SIG).forEach(id=>{const G=SIG[id];
  CINE[id+'_sig']=(s,c)=>{const sg=stageOf(id);return {scene:'stage',opts:{size:sg.size,screen:G.move,label:G.move,pp:sg.pp,pm:'idle',npcs:[{look:lookOf(id),mode:G.mode,p:sg.p,ry:0,s:sg.s}]},shots:m=>{
    const b=m.N&&m.N[0]?m.N[0].p:sg.p,P=m.P,[X,Y,Z]=b;
    const s2={orbit:{a:[X-1.7,Y+1.45,Z+1.3],b:[X+1.7,Y+1.6,Z+1.3],la:[X,Y+1.5,Z],d:3.2},
      rain:{a:[X,Y+4.4,Z+1.3],b:[X,Y+3.1,Z+.9],la:[X,Y+1.1,Z],d:2.9},
      shake:{a:[X+.5,Y+1.55,Z+1.4],b:[X+.1,Y+1.7,Z+.75],la:[X,Y+1.66,Z],d:2.6,on:()=>shake(2400)},
      close:{a:[X+.25,Y+1.7,Z+1.75],b:[X,Y+1.72,Z+1.2],la:[X,Y+1.72,Z],d:2.6,on:()=>shake(2000)},
      side:{a:[X+3.8,Y+1.1,Z+.3],b:[X+3.1,Y+1.1,Z+.3],la:[X,Y+1.1,Z+.3],d:2.8},
      flash:{a:[X-.9,Y+1.6,Z+1.8],b:[X+.5,Y+1.66,Z+1.5],la:[X,Y+1.55,Z],d:2.8,flash:1},
      phone:{a:[X,Y+1.62,Z+1.65],b:[X+.04,Y+1.62,Z+1.2],la:[X,Y+1.6,Z],d:2.6,card:'<div class="bkLive fzLive"><div class="bkTop"><i>LIVE</i><span>👁 902</span></div></div>'},
      dark:{a:[X-.35,Y+.55,Z+2.3],b:[X-.1,Y+.9,Z+1.6],la:[X,Y+1.6,Z],d:2.8}}[G.cam];
    return [
      {a:[X-.2,Y+1.25,Z+3.4],b:[X,Y+1.45,Z+2.5],la:[X,Y+1.45,Z],d:2.3,card:sigCard(G,id),sfx:'riser',flash:1,on:()=>{G3.setMode(0,G.mode);BFX.play(id,{dur:7.4})}},
      Object.assign({line:G.line,sfx:'bass'},s2),
      {a:[P[0]+.3,P[1]+1.76,P[2]-1.25],b:[P[0]+.14,P[1]+1.72,P[2]-.92],la:[P[0],P[1]+1.63,P[2]],d:1.9,line:'Your move.',on:()=>G3.setMode(0,'idle')}]}}};
});
})();
