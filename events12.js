// UNDAGROUND · v12.1 — forty more things that can happen to you, each with a cutscene that's actually directed:
// new places, more angles, people who move when they talk, and a second scene for a lot of the choices you make.
// Everybody and everywhere in here is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LK=o=>Object.assign({},DEFLOOK,o||{}),R=window.REQ;
const free=s=>!s.jail&&!s.dead,SN=()=>String(S.stage||'you');
const gain=(a,b)=>{const g=Math.round(a+S.fans*b);add('fans',g);return fmt(g)};
const pay=n=>{S.money+=Math.round(n);return usd(Math.round(n))};
Object.assign(ACH,{e12_tab:'Paid in full',e12_mole:'Found the leak',e12_key:'Key to the city',e12_gate:'Gate E12',e12_five:'Top five',e12_wrong:'Track one'});

// =====================================================================
// PLACES
// =====================================================================
const KT=typeof G3!=='undefined'&&G3.ok&&G3.kit;
if(KT){const {SCENES,mk,amb,pl,dl,add,BX,CY,CN,SPH,M,E,tex}=KT,T=THREE,PI=Math.PI,A=(p,g,m,x,y,z,rx,ry,rz)=>{const o=add(p,g,m,x,y,z);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);return o},gl={shininess:50,specular:0x2a2a2a},ch={shininess:110,specular:0x8a8a8a};
 const chk=(a,b,r,n)=>tex(32,32,x=>{x.fillStyle=a;x.fillRect(0,0,32,32);x.fillStyle=b;x.fillRect(0,0,16,16);x.fillRect(16,16,16,16)},r||n);
 const sign=(t,w,h,c,bg,f)=>tex(w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=c;x.font=f;x.textAlign='center';x.textBaseline='middle';t.split('\n').forEach((l,i,a)=>x.fillText(l,w/2,h/2+(i-(a.length-1)/2)*h/(a.length+.5)))});
 const box=(s,w,h,d,c,f)=>{A(s,BX(w,.1,d),f,0,-.05,0);A(s,BX(w,h,.1),c,0,h/2,-d/2);A(s,BX(.1,h,d),c,-w/2,h/2,0);A(s,BX(.1,h,d),c,w/2,h/2,0)};
 const chair=(s,x,z,ry,c)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;s.add(g);const m=M('#c4c8cc',ch);A(g,BX(.44,.05,.42),M(c,gl),0,.45,0);A(g,BX(.44,.46,.05),M(c,gl),0,.76,-.21,-.12);for(const a of[-1,1])for(const b of[-1,1])A(g,CY(.012,.012,.46,5),m,a*.18,.22,b*.16);return g};
 // somebody sitting with their back to us
 const back=(s,x,y,z,c,h)=>{A(s,CY(.17,.21,.52,9),M(c),x,y+.72,z);A(s,SPH(.115,10,8),M(h),x,y+1.13,z);A(s,SPH(.123,10,8),M('#120e0c'),x,y+1.16,z+.015)};
 SCENES.e12_barber=o=>{const s=mk('#0d0a09',6,18);amb(s,'#8a7a6c',.7);pl(s,0xfff0d8,1.2,7,0,2.5,.4);const wd=M('#5a3a26',gl),wl=M('#7d2222'),cr=M('#c9ccd0',ch);
  box(s,6.4,2.9,5,wl,M('#ffffff',{map:chk('#e8e4da','#1c1a1a',[8,6]),shininess:80}));A(s,BX(6.4,.9,.06),wd,0,.45,-2.42);
  for(let i=-1;i<2;i++){A(s,BX(1.35,1.15,.04),M('#c9ccd0',ch),i*1.75,1.75,-2.42);A(s,BX(1.24,1.04,.045),E('#ffffff',{map:tex(64,54,x=>{const g=x.createLinearGradient(0,0,64,54);g.addColorStop(0,'#8c969c');g.addColorStop(.45,'#3f484d');g.addColorStop(.5,'#a8b2b6');g.addColorStop(1,'#4c565b');x.fillStyle=g;x.fillRect(0,0,64,54);x.fillStyle='rgba(125,34,34,.35)';x.fillRect(0,30,64,24)})}),i*1.75,1.75,-2.415);
   for(let j=0;j<5;j++)A(s,SPH(.035,8,6),E('#fff0c8'),i*1.75-.5+j*.25,2.38,-2.38);A(s,BX(1.3,.05,.3),wd,i*1.75,1.02,-2.28);for(let j=0;j<4;j++)A(s,CY(.03,.03,.16+j%2*.06,8),M(pk(['#2a6fb0','#d8d4cb','#111','#b0001a','#d9b24a']),gl),i*1.75-.4+j*.13,1.13,-2.28)}
  const seat=(x,z,ry)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;s.add(g);const b=M('#17120f',{shininess:70,specular:0x444444});A(g,CY(.3,.33,.06,20),cr,0,.03,0);A(g,CY(.06,.07,.34,12),cr,0,.2,0);A(g,BX(.56,.1,.54),b,0,.41,0);A(g,BX(.54,.62,.1),b,0,.76,-.3,-.14);A(g,BX(.26,.18,.08),b,0,1.16,-.36,-.14);for(const q of[-1,1]){A(g,BX(.08,.05,.44),cr,q*.31,.64,-.02);A(g,CY(.015,.015,.22,6),cr,q*.31,.53,.1)}A(g,BX(.42,.03,.2),cr,0,.18,.42)};seat(0,-.45,0);seat(1.75,-1.35,-.5);
  A(s,BX(.6,.09,2.2),wd,-2.7,.45,-.6);A(s,BX(.08,.7,2.2),wd,-3.02,.85,-.6);const pole=A(s,CY(.09,.09,.7,14),M('#ffffff',{map:tex(32,64,x=>{x.fillStyle='#f2efe8';x.fillRect(0,0,32,64);x.lineWidth=6;for(let i=-1;i<5;i++){x.strokeStyle=i%2?'#c01525':'#1f4a9a';x.beginPath();x.moveTo(0,i*18+20);x.lineTo(32,i*18);x.stroke()}}),shininess:90}),2.95,1.8,.7);
  [['PRICES\nFADE 30\nLINE 15\nTALK FREE','#f2efe8','#121212'],['NO CREDIT\nNO CRYING','#120808','#d9b24a']].forEach((q,i)=>A(s,BX(.05,.62,.8),E('#ffffff',{map:sign(q[0],160,124,q[1],q[2],'900 23px sans-serif')}),3.14,1.7-i*0,-1.5+i*1.1));
  return {s,P:[0,0,-.42],ry:.05,mode:'sit',spots:[[.66,0,-.72,-.5],[-2.62,0,-.75,1.45],[-2.62,0,.05,1.45]],cam:{p:[.55,1.6,2.35],t:[-.15,1.1,-.5]},far:3.6,label:'The shop',key:{c:0xfff0d8,i:1,o:[.9,2.8,1.5]},rim:{c:0xff6040,i:.7},upd(t){pole.rotation.y=t*1.4}}};
 SCENES.e12_booth=o=>{const s=mk('#0b0a0f',6,20);amb(s,'#6c6676',.65);pl(s,0xffdca8,1,5,0,2.1,.5);const nr=pl(s,0xff2a5a,1.1,5,-1.2,1.9,-1),rd=M('#8c1a22',{shininess:70,specular:0x5a2a2a}),wl=M('#3a4a4c'),cr=M('#c9ccd0',ch);
  A(s,BX(7,.1,9),M('#ffffff',{map:chk('#d8d2c2','#7a2026',[8,11]),shininess:80}),0,-.05,2);A(s,BX(7,1,.1),wl,0,.5,-1.75);A(s,BX(7,.6,.1),wl,0,2.8,-1.75);A(s,BX(7,1.5,.03),E('#ffffff',{map:tex(160,48,x=>{x.fillStyle='#07080f';x.fillRect(0,0,160,48);for(let i=0;i<26;i++){x.fillStyle=pk(['rgba(255,190,110,.5)','rgba(255,60,60,.4)','rgba(210,225,255,.35)']);x.beginPath();x.arc(Math.random()*160,18+Math.random()*26,1+Math.random()*3,0,7);x.fill()}x.strokeStyle='rgba(200,215,235,.28)';x.lineWidth=.6;for(let i=0;i<70;i++){const a=Math.random()*160,b=Math.random()*48;x.beginPath();x.moveTo(a,b);x.lineTo(a-1,b+4+Math.random()*7);x.stroke()}})}),0,1.75,-1.74);for(const q of[-1.75,0,1.75])A(s,BX(.05,1.5,.08),cr,q,1.75,-1.7);
  const ne=A(s,BX(1.05,.36,.02),E('#ffffff',{map:sign('ALL NITE',160,54,'#ff3a68','#07080f','italic 900 32px sans-serif')}),-1.15,2.12,-1.66);
  for(const q of[-1,1]){A(s,BX(.56,.44,1.25),rd,q*.86,.22,0);A(s,BX(.16,.78,1.25),rd,q*1.2,.82,0);A(s,BX(.18,.04,1.27),cr,q*1.2,1.22,0);for(let i=0;i<4;i++)A(s,BX(.012,.6,.012),M('#5a0f16'),q*1.115,.84,-.48+i*.32)}
  A(s,BX(.86,.045,1.1),M('#a59f90'),0,.755,0);A(s,BX(.88,.03,1.12),cr,0,.735,0);A(s,CY(.04,.05,.72,10),cr,0,.36,0);for(const q of[-1,1]){A(s,CY(.12,.1,.018,18),M('#f2efe8',gl),q*.25,.79,.16);A(s,CY(.045,.035,.09,12),M('#f2efe8',gl),q*.28,.825,-.14)}A(s,BX(.12,.03,.09),M('#c98a3a'),.25,.81,.16);A(s,CY(.028,.032,.17,10),M('#b0101a',gl),-.03,.86,-.4);A(s,CY(.028,.032,.17,10),M('#d9a81a',gl),.06,.86,-.42);A(s,BX(.1,.13,.05),cr,.0,.84,-.5);
  A(s,CN(.24,.2,18),M('#b03018',gl),0,2.06,0);A(s,SPH(.06,8,6),E('#fff0c8'),0,1.96,0);A(s,CY(.006,.006,.9,4),M('#111'),0,2.6,0);
  return {s,P:[-.72,0,0],ry:PI/2,mode:'sit',spots:[[.72,0,0,-PI/2],[.05,0,-1.05,0]],cam:{p:[.12,1.55,2.75],t:[0,1.02,0]},open:1,far:4.6,label:'All Nite · 4 AM',key:{c:0xffe4c0,i:.95,o:[.3,2.6,1.7]},rim:{c:0xff3a68,i:1},upd(t){const f=Math.sin(t*23)>.94||Math.sin(t*3.1)>.99?.25:1;nr.intensity=1.1*f;ne.material.color.setScalar(f)}}};
 SCENES.e12_gate=o=>{const s=mk('#b9a7a0',12,40);amb(s,'#9c98a4',.85);dl(s,0xffc890,.7,-5,3,-4);const cr=M('#b8bcc2',ch),fl=M('#ffffff',{map:chk('#a9a6a4','#9b9896',[9,7]),shininess:40});A(s,BX(.1,4.6,14),M('#8a8c94'),-8.9,2.3,-1);A(s,BX(.1,4.6,14),M('#8a8c94'),8.9,2.3,-1);A(s,BX(18,4.6,.1),M('#7c7e88'),0,2.3,5.6);[[-8.8,-2.5,'FLY\nSOMEWHERE','#0f2a4a'],[-8.8,1.2,'LOST A BAG?\nSO DID WE','#7a1f2a'],[8.8,-2,'E9 - E20\n→','#2a2a2e'],[8.8,1.6,'WAIT\nHERE','#c98a1a']].forEach(q=>A(s,BX(.06,1.5,2.4),E('#ffffff',{map:sign(q[2],160,100,'#f2efe8',q[3],'900 24px sans-serif')}),q[0],1.9,q[1]));
  A(s,BX(18,.1,14),fl,0,-.05,-1);A(s,BX(18,4.6,.05),E('#ffffff',{map:tex(128,40,x=>{const g=x.createLinearGradient(0,0,0,40);g.addColorStop(0,'#5a6a94');g.addColorStop(.5,'#e59a78');g.addColorStop(.75,'#f6cf9a');g.addColorStop(.76,'#5c5a5e');g.addColorStop(1,'#48484c');x.fillStyle=g;x.fillRect(0,0,128,40)})}),0,2.3,-7.4);
  const w=M('#eceae4',ch),pg=new T.Group();pg.position.set(-1.2,1.75,-6.6);s.add(pg);A(pg,CY(.62,.62,6.4,18),w,0,0,0,0,0,PI/2);A(pg,SPH(.62,16,12),w,-3.2,0,0);A(pg,CN(.62,1.6,18),w,4,.1,0,0,0,-PI/2);A(pg,BX(1.1,1.3,.08),M('#b0001a'),3.7,1,0,0,0,-.35);A(pg,BX(1.2,.07,3),w,.2,-.25,1);A(pg,CY(.24,.22,.8,12),M('#6a6c72',ch),-.2,-.5,.9,0,0,PI/2);for(let i=0;i<14;i++)A(pg,BX(.12,.16,.02),M('#20242c'),-2.6+i*.4,.16,.6);A(pg,BX(6.2,.05,.02),M('#b0001a'),0,-.08,.625);
  for(let i=-4;i<5;i++)A(s,BX(.09,4.6,.14),M('#54585e'),i*2,2.3,-5);A(s,BX(18,.1,.16),M('#54585e'),0,1.0,-5);A(s,BX(18,.4,.3),M('#54585e'),0,4.4,-5);
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=-3.6+i*.62+(i>2?3.4:0),z=-1.9-r*1.3;A(s,BX(.52,.07,.5),M('#22252b',gl),x,.45,z);A(s,BX(.52,.52,.06),M('#22252b',gl),x,.78,z-.25,-.16);A(s,BX(.04,.2,.4),cr,x+.3,.6,z)}for(const x of[-3,2.3])for(let r=0;r<2;r++)A(s,BX(2,.05,.08),cr,x,.38,-1.9-r*1.3);
  A(s,BX(2.7,1.05,.08),M('#0c0c0e',gl),2.5,3.1,-3.2);A(s,BX(2.58,.94,.03),E('#ffffff',{map:tex(180,66,x=>{x.fillStyle='#060708';x.fillRect(0,0,180,66);x.font='700 11px monospace';[['MIAMI','E09','ON TIME','#c8ccd2'],[o.city||'HOME','E12',o.st||'CANCELLED','#ff4a4a'],['CHICAGO','E14','BOARDING','#c8ccd2'],['PORTLAND','E15','DELAYED','#ffb84a']].forEach((q,i)=>{x.fillStyle=q[3];x.fillText(String(q[0]).toUpperCase().slice(0,10),6,16+i*14.5);x.fillText(q[1],88,16+i*14.5);x.fillText(q[2],118,16+i*14.5)})})}),2.5,3.1,-3.14);A(s,BX(.9,.36,.06),E('#ffffff',{map:sign('E12',80,32,'#111','#f2c94c','900 24px sans-serif')}),-1.4,3.1,-3.2);
  A(s,BX(.42,.62,.24),M('#1a1a1d',gl),-.62,.34,.1,0,.3);A(s,CY(.01,.01,.5,5),cr,-.72,.85,.03);A(s,CY(.01,.01,.5,5),cr,-.5,.85,-.03);
  return {s,P:[0,0,0],ry:.1,mode:'idle',spots:[[1.12,0,.25,-1.1],[-1.5,0,-.6,1],[2,0,-.9,-1]],cam:{p:[.8,1.6,3],t:[.2,1.2,-.4]},far:4.2,label:'Gate E12',key:{c:0xffd8b0,i:.8,o:[-1.6,3,1.8]},rim:{c:0xffa070,i:1},post:{lo:'#1a1a2c',hi:'#ffe2c4',thr:.95,bloom:.5,exp:.86}}};
 SCENES.e12_lift=o=>{const s=mk('#030304',3,12);amb(s,'#7c7f86',.55);const L=pl(s,o.stuck?0xffb060:0xf2f6ff,1.5,4,0,2.15,.1),st=M('#868b92',gl),dk=M('#3c3f45',ch),br=M('#b08d4a',ch);
  A(s,BX(2.1,.08,1.7),M('#ffffff',{map:chk('#2a2320','#4c3f36',[4,3]),shininess:80}),0,-.04,0);for(let i=0;i<5;i++)A(s,BX(.4,2.4,.05),i%2?st:M('#6e737a',gl),-.82+i*.41,1.2,-.85);for(const q of[-1,1]){A(s,BX(.05,2.4,1.7),st,q*1.03,1.2,0);A(s,CY(.018,.018,1.4,8),br,q*.96,.95,-.05,PI/2);A(s,BX(.16,2.5,.12),dk,q*1.12,1.2,.86)}A(s,CY(.018,.018,1.8,8),br,0,.95,-.78,0,0,PI/2);
  A(s,BX(2.1,.06,1.7),dk,0,2.42,0);const lp=A(s,BX(1.2,.02,.7),E(o.stuck?'#ffb060':'#f4f8ff'),0,2.38,0);A(s,BX(2.5,.3,.1),dk,0,2.6,.86);A(s,BX(.02,.9,.24),dk,.995,1.25,.42);for(let i=0;i<14;i++)A(s,CY(.022,.022,.012,10),E(i===6?'#ffb84a':'#d8d4c8'),.982,1.58-Math.floor(i/2)*.1,.36+(i%2)*.12,0,0,PI/2);
  const nm=A(s,BX(.34,.17,.02),E('#ffffff',{map:sign(o.fl||'14',64,32,'#ff3a2a','#0a0405','900 24px monospace')}),0,2.6,.92);
  return {s,P:[-.4,0,-.25],ry:.22,mode:'idle',spots:[[.44,0,-.28,-.3]],cam:{p:[.02,1.5,1.95],t:[0,1.28,-.25]},open:1,far:3.4,label:o.stuck?'Between 14 and 15':'Going up',key:{c:0xfff0dc,i:.85,o:[.2,2.7,1.8]},rim:{c:o.stuck?0xff8030:0xa0c0ff,i:.8},post:{vig:.5},upd(t){if(!o.stuck)return;const f=Math.sin(t*27)>.93||Math.sin(t*4.7)>.985?.2:1;L.intensity=1.5*f;lp.material.color.set('#ffb060').multiplyScalar(f)}}};
 SCENES.e12_radio=o=>{const s=mk('#0a080a',5,16);amb(s,'#6a5f68',.62);pl(s,0xffe0b8,1.2,5,0,2.2,.5);const rl=pl(s,0xff2030,.9,4,0,2.2,-1.2),bk=M('#131316',ch),fo=[M('#2a2430'),M('#211c27')];
  A(s,BX(6,.1,8),M('#2a2226'),0,-.05,1.5);A(s,BX(6,2.9,.1),M('#1d1920'),0,1.45,-2);for(let i=0;i<12;i++)for(let j=0;j<4;j++)if(Math.abs(i-5.5)>2.6||j<1)A(s,BX(.34,.34,.08),fo[(i+j)%2],-1.98+i*.36,.95+j*.36,-1.92);A(s,BX(1.75,.95,.04),M('#243038',{shininess:140,specular:0xaaaaaa}),0,1.78,-1.92);A(s,BX(1.6,.03,.03),E('#6a8a9a'),0,1.32,-1.88);A(s,BX(.4,.3,.03),E('#3a5a4a'),-.45,1.55,-1.9);
  A(s,BX(.86,.28,.07),bk,0,2.52,-1.86);A(s,BX(.78,.21,.02),E('#ffffff',{map:sign('ON AIR',128,36,'#fff4ea','#c01020','900 26px sans-serif')}),0,2.52,-1.815);
  A(s,BX(2.5,.07,.72),M('#4a3022',gl),0,.77,.42);A(s,BX(2.4,.7,.05),M('#1a1416'),0,.38,.72);A(s,BX(2.3,.3,.012),E('#ffffff',{map:sign((o.st||'99.5 THE BASEMENT').toUpperCase(),256,34,'#f2efe8','#120d10','900 21px sans-serif')}),0,.42,.75);
  for(const q of[-1,1]){A(s,CY(.05,.05,.02,12),bk,q*.36,.815,.34);A(s,CY(.01,.01,.14,6),bk,q*.36,.88,.34);A(s,CY(.03,.03,.1,12),bk,q*.36,.95,.32,-.6);A(s,SPH(.038,10,8),M('#2c2c30'),q*.36,1.0,.28);A(s,CY(.04,.032,.1,12),M(q<0?'#b0001a':'#e8e4da',gl),q*1.02,.86,.5)}A(s,BX(.62,.05,.34),bk,0,.83,.42,.12);for(let i=0;i<8;i++){A(s,BX(.022,.02,.05),M('#d8d4cb'),-.24+i*.068,.868,.4+(i*37%5)*.02,.12);A(s,SPH(.01,6,5),E(i%3?'#5aff8a':'#ff4a4a'),-.24+i*.068,.87,.32)}
  for(const q of[-1,1])chair(s,q*.58,-.18,-q*.5,'#17171a');
  return {s,P:[-.58,0,-.12],ry:.5,mode:'sit',spots:[[.58,0,-.12,-.5],[1.75,0,-.8,-.7]],cam:{p:[.25,1.62,2.35],t:[0,1.15,-.1]},open:1,far:4.1,label:(o.st||'99.5 The Basement')+' · live',key:{c:0xffe8cc,i:.95,o:[.6,2.7,1.8]},rim:{c:0xff3040,i:1},upd(t){rl.intensity=.8+Math.sin(t*2)*.1}}};
 SCENES.e12_store=o=>{const s=mk('#0e1011',6,20);amb(s,'#8a9490',.75);pl(s,0xf0fff4,1.1,7,0,2.6,.2);const fr=pl(s,0x8fd0ff,.8,4,-1.2,1.5,-1.4),wl=M('#8f9a8a'),mt=M('#a8adb0',ch),SC=['#c01525','#e8a81a','#1f5a9a','#2f8a4a','#e8e4da','#7a2a8a','#e0601a'];
  box(s,6.4,2.9,5,wl,M('#ffffff',{map:chk('#c8c4b8','#a29c8e',[10,8]),shininess:60}));
  for(let i=0;i<3;i++){const x=-2.4+i*.86;A(s,BX(.84,2.1,.5),M('#17191b',gl),x,1.05,-2.2);A(s,BX(.74,1.8,.02),E('#ffffff',{map:tex(48,110,q=>{q.fillStyle='#bfe2f2';q.fillRect(0,0,48,110);for(let r=0;r<5;r++){q.fillStyle='#4a5a62';q.fillRect(0,20+r*22,48,2);for(let k=0;k<7;k++){q.fillStyle=pk(SC);q.fillRect(2+k*6.6,6+r*22,4.6,14)}}})}),x,1.1,-1.94);A(s,BX(.03,.5,.03),mt,x+.32,1.15,-1.91)}
  for(let r=0;r<4;r++){A(s,BX(.4,.03,3),mt,-2.95,.4+r*.42,.3);for(let i=0;i<13;i++)A(s,BX(.17,.2+(i*7%3)*.04,.18),M(SC[(i*3+r*5)%7],gl),-2.9,.53+r*.42,-1.05+i*.225)}
  A(s,BX(1.9,1,.6),M('#5a4028',gl),1.75,.5,-.55);A(s,BX(2,.05,.72),M('#d8d2c4',gl),1.75,1.02,-.55);A(s,BX(.42,.24,.34),M('#2a2c30',gl),2.15,1.16,-.55);A(s,BX(.3,.02,.14),E('#8affa8'),2.15,1.29,-.5,.5);A(s,BX(.34,.4,.02),M('#c8d8dc',{transparent:true,opacity:.18,shininess:180,specular:0xffffff}),1.35,1.25,-.25);for(let i=0;i<6;i++)A(s,BX(.09,.16,.05),M(SC[i%7],gl),1.0+i*.12,1.12,-.3);A(s,CY(.08,.08,.2,14),M('#e8c84a',{transparent:true,opacity:.7}),.98,1.14,-.6);
  for(let r=0;r<3;r++){A(s,BX(2,.03,.22),mt,1.9,1.55+r*.38,-2.34);for(let i=0;i<12;i++)A(s,CY(.045,.045,.22,8),M(SC[(i*5+r*2)%7],gl),1.02+i*.16,1.68+r*.38,-2.34)}A(s,BX(1.1,.34,.03),E('#ffffff',{map:sign(o.sign||'NO TABS',150,44,'#fff','#b0101a','900 28px sans-serif')}),1.9,2.68,-2.2);A(s,BX(.6,.42,.03),E('#ffffff',{map:sign('ATM\n(BROKE)',90,62,'#111','#f2c94c','900 20px sans-serif')}),-.1,2.2,-2.43);
  return {s,P:[.15,0,.15],ry:.35,mode:'idle',spots:[[1.5,0,-1.15,-.45],[-1.25,0,.35,1.1]],cam:{p:[-.75,1.62,2.75],t:[.55,1.18,-.4]},far:3.9,label:o.name||'Corner store',key:{c:0xf4fff4,i:.95,o:[-.6,2.8,1.8]},rim:{c:0x90d0ff,i:.8},upd(t){fr.intensity=Math.sin(t*41)>.97?.4:.8}}};
 SCENES.e12_chapel=o=>{const s=mk('#0c0908',7,24);amb(s,'#7a6656',.65);pl(s,0xffd9a0,1.3,8,0,3.2,-1);const cd=pl(s,0xff9a40,.8,4,0,1.3,-2.6),wd=M('#4a2e1c',gl),wl=M(o.dark?'#3c3630':'#8a7a66');
  A(s,BX(9,.1,11),M('#3a2a22',gl),0,-.05,1);A(s,BX(1.3,.02,8),M(o.dark?'#2a1a1c':'#7a1a24'),0,.01,1.5);A(s,BX(9,5,.1),wl,0,2.5,-3.4);A(s,BX(.1,5,11),wl,-4.4,2.5,1);A(s,BX(.1,5,11),wl,4.4,2.5,1);A(s,BX(5.4,.3,2.2),wd,0,.15,-2.3);
  const gls=tex(64,110,x=>{x.fillStyle='#0c0a10';x.fillRect(0,0,64,110);const cs=['#c0283a','#e8a83a','#2a5ab0','#2f8a5a','#7a3aa0','#e8dcc0'];for(let i=0;i<10;i++)for(let j=0;j<17;j++){x.fillStyle=cs[(i*3+j*5+(i*j)%4)%6];x.beginPath();x.moveTo(i*6.6+1,j*6.6+1);x.lineTo(i*6.6+5.8,j*6.6+1+(i%2));x.lineTo(i*6.6+5.4,j*6.6+5.8);x.lineTo(i*6.6+1,j*6.6+5.2);x.fill()}x.fillStyle='#e8dcc0';x.beginPath();x.arc(32,34,11,0,7);x.fill();x.fillStyle='#0c0a10';x.beginPath();x.arc(32,34,8.6,0,7);x.fill()});
  for(const x of[-2.5,0,2.5]){A(s,BX(1.1,2.3,.05),wd,x,2.75,-3.34);A(s,BX(.96,2.1,.055),E(o.dark?'#9a9aa8':'#ffffff',{map:gls}),x,2.75,-3.33)}
  A(s,BX(.6,1.02,.4),wd,0,.81,-1.35);A(s,BX(.68,.05,.5),wd,0,1.34,-1.33,.24);A(s,BX(.4,.02,.3),M('#e8e2d2'),0,1.375,-1.32,.24);A(s,CY(.006,.006,.2,5),M('#111'),.12,1.46,-1.42,.4);A(s,SPH(.026,8,6),M('#222'),.12,1.56,-1.38);
  for(let i=0;i<8;i++){const x=(i-3.5)*.34+(i>3?.5:-.5);A(s,CY(.022,.022,.14+(i*3%4)*.05,8),M('#efe6cf'),x,.98,-3);A(s,SPH(.018,6,6),E('#ffc060'),x,1.1+(i*3%4)*.03,-3)}A(s,BX(3.8,.62,.3),wd,0,.61,-3);
  for(const q of[-1,1])for(let i=0;i<14;i++)A(s,SPH(.07+(i%3)*.02,7,6),M(o.dark?pk(['#e8e6e0','#c8c4d0','#8a8a96']):pk(['#e8e6e0','#e8a0b0','#b0304a','#f2d8a0'])),q*1.95+Math.sin(i*2.1)*.24,.75+(i%5)*.12,-1.75+Math.cos(i*1.7)*.16);for(const q of[-1,1])A(s,CY(.2,.13,.4,12),M('#8a7a5a',gl),q*1.95,.5,-1.75);
  for(let r=0;r<3;r++)for(const q of[-1,1]){const z=.5+r*1.05;A(s,BX(2.6,.07,.42),wd,q*2.2,.45,z);A(s,BX(2.6,.62,.06),wd,q*2.2,.72,z+.22);for(let i=0;i<4;i++)if((i*5+r*3+q)%4)back(s,q*(1.2+i*.62),0,z+.02,o.dark?pk(['#121214','#1c1a20','#0c0c0e']):pk(['#2a3450','#5a2a3a','#3a3a3d','#7a6a4a','#e0d8c8']),pk(['#6e432a','#c48b62','#45291a','#e0b28c']))}
  return {s,P:[0,.3,-1.8],ry:0,mode:'idle',spots:[[1.05,.3,-1.7,-.6],[-1.05,.3,-1.75,.6]],cam:{p:[1,2,1.9],t:[.05,1.45,-1.8]},far:4.9,label:o.dark?'The chapel on Dunmore':'Somebody\'s wedding',key:{c:0xffe6c0,i:1,o:[1,3.4,2.4]},rim:{c:o.dark?0x8090c0:0xffb060,i:.9},post:o.dark?{sat:.75,vig:.45}:{sat:1.02},upd(t){cd.intensity=.75+Math.sin(t*9)*.06+Math.sin(t*13)*.05}}};
 SCENES.e12_class=o=>{const s=mk('#14120e',7,20);amb(s,'#8c8472',.75);pl(s,0xfff4dc,1.2,8,0,2.8,.6);const wd=M('#7a5230',gl);box(s,8,3.2,7,M('#b8ab8c'),M('#6a5238',gl));
  A(s,BX(4.8,1.5,.06),wd,0,1.8,-3.42);A(s,BX(4.6,1.32,.07),M('#ffffff',{map:tex(230,66,x=>{x.fillStyle='#22382e';x.fillRect(0,0,230,66);for(let i=0;i<70;i++){x.fillStyle='rgba(230,240,230,.05)';x.fillRect(Math.random()*230,Math.random()*66,30,3)}x.fillStyle='#e6ece2';x.font='italic 700 13px Georgia,serif';(o.bd||'What does he MEAN\nby "skrt"?\n1. grief  2. capital  3. the sea').split('\n').forEach((l,i)=>x.fillText(l,12,20+i*18));x.strokeStyle='#e6ece2';x.beginPath();x.ellipse(178,17,34,12,0,0,7);x.stroke()}),det:0}),0,1.8,-3.41);A(s,BX(4.6,.05,.12),wd,0,1.08,-3.35);
  A(s,BX(1.7,.06,.8),wd,-1.75,.78,-2.1);A(s,BX(1.6,.72,.05),wd,-1.75,.4,-1.75);for(let i=0;i<4;i++)A(s,BX(.3,.05,.22),M(['#7a1f1f','#1f3a5a','#d8cfb8','#2c4a36'][i]),-2.1,.84+i*.05,-2.1,0,i*.2);A(s,SPH(.05,8,6),M('#b0101a',gl),-1.4,.86,-2);
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=(i-2)*1.25,z=1.05+r*1.15;A(s,BX(.62,.035,.42),wd,x,.74,z-.36);A(s,CY(.012,.012,.74,5),M('#777'),x+.26,.37,z-.36);if((i+r*2)%5!==2)back(s,x,0,z,pk(['#5d6a7a','#7a2a3a','#3a3a3d','#c9b77a','#2e4a3a']),pk(['#6e432a','#c48b62','#e0b28c']))}A(s,CY(.22,.22,.04,20),M('#f2efe4'),2.9,2.6,-3.42,PI/2);
  return {s,P:[-.35,0,-1.5],ry:.15,mode:'idle',spots:[[1.05,0,-1.75,-.45],[-1.7,0,-.6,.8]],cam:{p:[.4,1.75,1.75],t:[.2,1.3,-1.8]},far:4.4,label:'LIT 340 · room 12',key:{c:0xfff2d8,i:.95,o:[-.8,2.9,2]},rim:{c:0xffd8a0,i:.6}}};
 SCENES.e12_green=o=>{const s=mk('#0c0a0c',6,20);amb(s,'#80727c',.75);pl(s,0xffe6c8,1.3,7,0,2.5,.9);const wl=M('#4a5a50'),wd=M('#4a3222',gl),rd=M('#7a1f2a',gl);box(s,7,2.9,5,wl,M('#ffffff',{map:chk('#5a4a44','#4e403b',[7,5])}));
  A(s,BX(2.4,.95,.05),wd,-1.5,1.55,-2.44);A(s,BX(2.2,.78,.055),E('#ffffff',{map:tex(96,34,x=>{const g=x.createLinearGradient(0,0,96,34);g.addColorStop(0,'#7c8a86');g.addColorStop(.5,'#39443f');g.addColorStop(1,'#66726c');x.fillStyle=g;x.fillRect(0,0,96,34)})}),-1.5,1.55,-2.435);for(let i=0;i<9;i++)A(s,SPH(.035,8,6),E('#fff0c8'),-2.6+i*.275,2.08,-2.38);A(s,BX(2.4,.06,.42),wd,-1.5,.82,-2.22);
  A(s,BX(1.9,.4,.8),rd,1.7,.3,-1.9);A(s,BX(1.9,.55,.2),rd,1.7,.75,-2.24);for(const q of[-1,1])A(s,BX(.2,.62,.84),rd,1.7+q*1.02,.4,-1.9);[['TONIGHT','#f2efe8','#b0001a',.62],['NO GUESTS\nNO GOSSIP','#111','#f2c94c',1.62],['LOADING\nIN 6PM','#f2efe8','#18181b',2.55]].forEach(q=>A(s,BX(.62,.82,.03),E('#ffffff',{map:sign(q[0],96,128,q[1],q[2],'900 17px sans-serif')}),q[3],1.95,-2.43));
  A(s,BX(1.5,.05,.6),wd,-2.55,.78,.2,0,PI/2);A(s,BX(1.4,.72,.04),M('#1c1a1c'),-2.28,.4,.2,0,PI/2);for(let i=0;i<9;i++)A(s,CY(.035,.035,.2,8),M(pk(['#d8e8f0','#c01525','#2f8a4a']),gl),-2.65+(i%3)*.1,.9,-.35+Math.floor(i/3)*.13);A(s,CY(.2,.2,.05,18),M('#d8d4c8',gl),-2.55,.83,.5);for(let i=0;i<7;i++)A(s,SPH(.05,7,5),M(['#e8a83a','#7a9a3a','#c0402a'][i%3],gl),-2.55+Math.cos(i)*.1,.89,.5+Math.sin(i)*.1);
  return {s,P:[0,0,.1],ry:0,mode:'idle',spots:[[1.15,0,.35,-1.1],[-1.4,0,-.35,1.2],[.6,0,-1.35,-.3]],cam:{p:[-.35,1.65,3.1],t:[0,1.2,-.1]},far:4,label:o.label||'Green room',key:{c:0xffecd4,i:1,o:[-.5,2.7,1.8]},rim:{c:0xff5070,i:.7}}};
}

// =====================================================================
// THE DIRECTOR: a cutscene is a list of [camera, line, what happens]
// =====================================================================
// cameras: wide push pull me mid low them over rev two top · add a number for the second or third person (them1)
const asp=()=>{const h=document.getElementById('cnHost');return Math.max(.42,h&&h.clientHeight?h.clientWidth/h.clientHeight:innerWidth/Math.max(1,innerHeight))};
const v=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
function frame(m,k,i){const Z=window.SHOTS,N=m.N&&m.N[i],h=Z.headP(m),ry=m.ry||0;let c=m.cam;if(m.far&&asp()<.75){const d=[c.p[0]-c.t[0],c.p[1]-c.t[1],c.p[2]-c.t[2]],z=cl(m.far/Math.hypot(...d),1,1.45);c={p:v(c.t,d,z),t:c.t}}if(!N&&/them|over|rev|two/.test(k))k='mid';
  const pt=Math.max(1,.85/asp()>1.6?1.35:.85/asp()>1.1?1.15:1);
  if(k==='wide'){if(!m.far||asp()>=.75)return Z.wide(m);const d=[c.p[0]-c.t[0],c.p[1]-c.t[1],c.p[2]-c.t[2]],a=v(c.t,d,1.12);a[1]+=.2;return {a,b:v(c.t,d,.97),la:c.t.slice()}}
  if(k==='push'){const d=[c.p[0]-c.t[0],c.p[1]-c.t[1],c.p[2]-c.t[2]];return {a:v(c.t,d,1.12),b:v(c.t,d,.74),la:c.t.slice()}}
  if(k==='pull'){const d=[c.p[0]-c.t[0],c.p[1]-c.t[1],c.p[2]-c.t[2]];return {a:v(c.t,d,.8),b:v(c.t,d,1.25),la:c.t.slice()}}
  if(k==='me')return m.st?{a:Z.front(h,ry,1.02,1.02),b:Z.front(h,ry,.86,.84),la:[h[0],h[1]-.05,h[2]]}:Z.closeP(m);if(m.st&&k==='mid')return {a:Z.front(h,ry,1.5,1.5),b:Z.front(h,ry,1.3,1.25),la:[h[0],h[1]-.24,h[2]]};if(k==='mid')return {a:Z.front(h,ry,2.3*pt,.75),b:Z.front(h,ry,1.95*pt,.4),la:[h[0],h[1]-.28,h[2]]};
  if(k==='low'){const a=Z.front(h,ry,1.55,-.5),b=Z.front(h,ry,1.4,.2);a[1]=b[1]=m.P[1]+.62;return {a,b,la:[h[0],h[1]-.12,h[2]]}}
  if(k==='top'){const a=Z.front(h,ry,1.7,.4),b=Z.front(h,ry,1.2,-.1);a[1]=h[1]+1.2;b[1]=h[1]+.95;return {a,b,la:[h[0],h[1]-.35,h[2]]}}
  if(k==='them'){const n=Z.headN(m,i),r0=N.o.rotation.y,w=Math.atan2(h[0]-n[0],h[2]-n[2])-r0,dw=Math.atan2(Math.sin(w),Math.cos(w));let o;for(let f=.5;f>=0;f-=.1){const r=r0+dw*f;o={a:Z.front(n,r,1.3,-.3),b:Z.front(n,r,1.02,-.12),la:n};if([o.a,o.b].every(q=>Math.hypot(q[0]-m.P[0],q[2]-m.P[2])>.62))break}return o}if(k==='over')return Z.ots(m,i);
  const n=Z.headN(m,i);let dx=h[0]-n[0],dz=h[2]-n[2];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
  if(k==='rev'){const sx=-dz,sz=dx,q=(c.p[0]-n[0])*sx+(c.p[2]-n[2])*sz>0?1:-1;return {a:[n[0]-dx*.95+sx*q*.72,n[1]+.22,n[2]-dz*.95+sz*q*.72],b:[n[0]-dx*.75+sx*q*.6,n[1]+.17,n[2]-dz*.75+sz*q*.6],la:[h[0],h[1]-.06,h[2]]}}
  if(k==='two'){const mx=(h[0]+n[0])/2,mz=(h[2]+n[2])/2,my=Math.min(h[1],n[1])-.16;let sx=-dz,sz=dx;if((c.p[0]-mx)*sx+(c.p[2]-mz)*sz<0){sx=-sx;sz=-sz}const r=cl((L/2+.36)/(.466*asp()),1.5,m.far&&m.open?m.far:2.75),hw=r*.466*asp(),th=Math.acos(cl((hw-.27)/(L/2),.3,1)),ct=Math.cos(th),sn=Math.sin(th),ex=sx*ct-dx*sn,ez=sz*ct-dz*sn;return {a:[mx+ex*r*1.1,my+.24+sn*.12,mz+ez*r*1.1],b:[mx+ex*r*.95,my+.14+sn*.12,mz+ez*r*.95],la:[mx,my-.04,mz]}}
  return Z.wide(m)}
const bigCard=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub||''}</p></div>`;
const op_sc=(m,o,op)=>(typeof o.scene==='function'?o.scene(S,{}):o.scene)==='studio'&&!op.pp;
function mkCut(id,o){CINE[id]=(s,c)=>{c=c||{};const op=Object.assign({},typeof o.opts==='function'?o.opts(s,c):o.opts||{}),B=o.b(s,c).filter(Boolean);return {scene:typeof o.scene==='function'?o.scene(s,c):o.scene,opts:op,music:o.music===undefined?'calm':o.music,fx:o.fx,shots:m=>{m.st=op_sc(m,o,op);if(o.fill&&m.N&&m.N[0]&&KT&&m.s)KT.pl(m.s,0xffe6d0,.85,3.2,m.N[0].p[0]*.35+m.P[0]*.65,2.05,m.N[0].p[2]*.35+m.P[2]*.65+.25);const base=(m.N||[]).map(n=>n.o.userData.mode||'idle');
  return B.map(([k,line,x],bi)=>{x=x||{};const q=k.match(/^([a-z]+)(\d?)$/),i=+(q[2]||0),f=frame(m,q[1],i),say=/^(?!you\b)[^":]{1,40}:\s*["“]/i.test(line||''),sp=x.sp!=null?x.sp:i;
   return Object.assign(f,{d:x.d||cl(1.45+String(line||'').length*.044,2,4.8),line:line||'',card:x.card||'',sfx:x.sfx||(bi===0?'whoosh':undefined),flash:x.flash,on:()=>{(m.N||[]).forEach((n,j)=>{const b=base[j],u=n.o.userData;u.mode=say&&j===sp?window.SHOTS.talkOf(b):b==='talk'?'listen':b==='sittalk'?'sit':b});
     const P=G3.npc('p'),nn=j=>m.N&&m.N[j]&&m.N[j].o;try{if(x.me&&P)MO.act(P,x.me);if(x.them&&nn(sp))MO.act(nn(sp),x.them);if(x.also)x.also.forEach(([j,a])=>nn(j)&&MO.act(nn(j),a));if(x.mood&&P)MO.mood(P,x.mood);if(x.tm&&nn(sp))MO.mood(nn(sp),x.tm);if(x.duo&&nn(sp))MO.duo(P,nn(sp),x.duo);if(x.pm)G3.setMode('p',x.pm);if(x.shake)G3.shake(x.shake)}catch(e){}}})})}}}}
window.mkCut=mkCut;

// =====================================================================
// PEOPLE
// =====================================================================
const P={
 barb:LK({skin:'#5a3822',hair:'buzz',beard:'full',top:'polo',topCol:'#17171a',bottom:'slim',botCol:'#1a1a1d',shoes:'runner',shoeCol:'#eee'}),
 otis:LK({skin:'#6e432a',hair:'bald',hairCol:'#cfcfcf',beard:'full',eyes:'specs',top:'polo',topCol:'#7a6a3a',bottom:'slim',botCol:'#4a4438',shoes:'boots',shoeCol:'#3a2a1a'}),
 cust:LK({skin:'#9a6440',hair:'twists',top:'jersey',topCol:'#2a3a6a',bottom:'sweats',botCol:'#222',shoes:'hitop'}),
 newb:LK({skin:'#c48b62',hair:'curtain',top:'hoodie',topCol:'#4a5a4a',bottom:'slim',botCol:'#222',shoes:'skate',shoeCol:'#ddd'}),
 nad:LK({body:'f',skin:'#8a5a3a',hair:'braids',hairCol:'#1a1010',top:'polo',topCol:'#c9d8d4',bottom:'slim',botCol:'#1a1a1d',shoes:'runner',shoeCol:'#eee'}),
 uncle:LK({skin:'#5a3822',hair:'buzz',hairCol:'#777',beard:'stache',top:'blazer',topCol:'#6a4a2a',bottom:'slim',botCol:'#2a2a2e',shoes:'boots',neck:'cuban'}),
 tsa:LK({body:'f',skin:'#6e432a',hair:'bob',top:'suit',topCol:'#24406a',bottom:'cargo',botCol:'#1a2230',shoes:'boots'}),
 fan:LK({body:'f',skin:'#e0b28c',hair:'pigtails',hairCol:'#3a2a1a',top:'bandtee',topCol:'#0b0b0c',bottom:'stack',botCol:'#1d2a44',shoes:'platform',shoeCol:'#111'}),
 kidf:LK({skin:'#8a5a3a',hair:'curlcrop',top:'hoodie',topCol:'#d6702a',bottom:'sweats',botCol:'#333',shoes:'runner',shoeCol:'#eee'}),
 mag:LK({skin:'#e0b896',hair:'short',hairCol:'#9a9a9a',beard:'stache',top:'blazer',topCol:'#2a1a4a',bottom:'slim',botCol:'#111',shoes:'boots'}),
 exec:LK({body:'f',skin:'#c9a07a',hair:'long',hairCol:'#1a1210',top:'suit',topCol:'#d8d4cb',bottom:'slim',botCol:'#d8d4cb',shoes:'boots',shoeCol:'#111'}),
 dj:LK({skin:'#7a4b30',hair:'locsshort',hat:'backcap',hatCol:'#b0001a',top:'ziphood',topCol:'#2a2a2e',bottom:'cargo',botCol:'#111',shoes:'hitop'}),
 jock:LK({body:'f',skin:'#e6c2a0',hair:'mullet',hairCol:'#b0402a',eyes:'slim',top:'bomber',topCol:'#0b0b0c',bottom:'cargo',botCol:'#333',shoes:'platform'}),
 vance:LK({skin:'#a87c5a',hair:'short',hairCol:'#8a8a8a',beard:'full',top:'longtee',topCol:'#5a4a3a',bottom:'slim',botCol:'#3a3a3a',shoes:'boots'}),
 bride:LK({body:'f',skin:'#8d5a3c',hair:'long',hairCol:'#1a1010',top:'corset',topCol:'#f4f1ea',bottom:'skirt',botCol:'#f4f1ea',shoes:'platform',shoeCol:'#f4f1ea',neck:'tennis'}),
 groom:LK({skin:'#6e432a',hair:'buzz',top:'suit',topCol:'#16161a',bottom:'slim',botCol:'#16161a',shoes:'boots'}),
 widow:LK({body:'f',skin:'#5a3822',hair:'bob',hairCol:'#b8b8b8',top:'blazer',topCol:'#121214',bottom:'flare',botCol:'#121214',shoes:'boots'}),
 cur:LK({body:'f',skin:'#d8b08c',hair:'bob',hairCol:'#c8c0b0',eyes:'specs',top:'longtee',topCol:'#111',bottom:'flare',botCol:'#111',shoes:'boots'}),
 cello:LK({body:'f',skin:'#e0b896',hair:'curlmop',hairCol:'#6a3a1a',eyes:'specs',top:'longtee',topCol:'#5a6a4a',bottom:'slim',botCol:'#2a2a2e',shoes:'skate'}),
 mayor:LK({skin:'#c9a07a',hair:'short',hairCol:'#6a5a4a',top:'suit',topCol:'#1d2a44',bottom:'slim',botCol:'#1d2a44',shoes:'boots'}),
 sign:LK({body:'f',skin:'#a66b48',hair:'locsshort',top:'longtee',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c',shoes:'runner',shoeCol:'#0b0b0c'}),
 prof:LK({skin:'#e0b896',hair:'short',hairCol:'#8a7a6a',beard:'full',eyes:'specs',top:'blazer',topCol:'#6a5a3a',bottom:'slim',botCol:'#4a3a2a',shoes:'boots',shoeCol:'#4a2a1a'}),
 scalp:LK({skin:'#c48b62',hair:'mullet',hat:'trucker',hatCol:'#3a5a3a',top:'leather',topCol:'#2a1a12',bottom:'slim',botCol:'#1d2a44',shoes:'boots',neck:'cuban'}),
 dad:LK({skin:'#7a4b30',hair:'twists',top:'tee',topCol:'#8a9aa8',bottom:'sweats',botCol:'#444',shoes:'runner'}),
 tv:LK({body:'f',skin:'#c9a07a',hair:'bob',hairCol:'#c8a868',top:'suit',topCol:'#b0001a',bottom:'slim',botCol:'#b0001a',shoes:'boots'}),
 // the three people who know where you are at all times
 paige:LK({body:'f',skin:'#c48b62',hair:'cornrows',top:'polo',topCol:'#1a1a1d',bottom:'cargo',botCol:'#5a5a4a',shoes:'runner',shoeCol:'#eee',eyes:'specs'}),
 dolo:LK({skin:'#e0b28c',hair:'long',hairCol:'#2a1a10',hat:'beanie',hatCol:'#7a4a2a',top:'ziphood',topCol:'#3a4a3a',bottom:'cargo',botCol:'#222',shoes:'boots'}),
 juke:LK({skin:'#45291a',hair:'freeform',top:'tee',topCol:'#e8e6e0',bottom:'sweats',botCol:'#b0001a',shoes:'slide',shoeCol:'#eee',neck:'silver'})};
const critic=()=>window.LIVE&&LIVE.look('needle')||P.prof;
const rv=s=>pk((s.rivals||[]).filter(r=>!r.boss)),rl=r=>LK(r&&r.look);
const LV={ok:()=>window.LIVE&&!LIVE.locked(),t:'your live back from the app'};
const HM=()=>homeScene()[0],HO=x=>Object.assign({},homeScene()[1],x||{});

// =====================================================================
// CUTSCENES
// =====================================================================
const C=mkCut,D=(k,a)=>Object.assign({},k,a);
C('e12_barber',{scene:'e12_barber',opts:{npcs:[{look:P.barb,mode:'talk'},{look:P.otis,mode:'sit'},{look:P.cust,mode:'sit'}]},music:'nite',b:s=>[
 ['push','Saturday. Every chair is full and nobody came here for a haircut.'],
 ['them','Barber: "Settle this. Top five out the city. Go."',{them:'point'}],
 ['them1','Mr. Otis: "I\'ve been in this chair since 1981. There\'s only four."',{them:'shrug'}],
 ['two','Barber: "What about the one sitting right here with the bib on?"',{them:'laugh'}],
 ['me','The clippers stop. Everybody looks at the back of your head.',{sfx:'flat',mood:'focus'}]]});
C('e12_barber2',{scene:'e12_barber',opts:{npcs:[{look:P.barb,mode:'hype'},{look:P.otis,mode:'sit'},{look:P.cust,mode:'sit'}]},music:'rage',b:()=>[
 ['low','You stand up with half a haircut and the cape still on.',{me:'celebrate',sfx:'riser'}],
 ['them','Barber: "OHHH! Lock the door! Lock the DOOR!"',{sfx:'crowd',shake:.3}],
 ['them1','Mr. Otis takes off his glasses. "...Five," he says. "There\'s five."',{sfx:'impact',card:''}]]});
C('e12_line',{scene:'e12_barber',opts:{label:'A different barber',npcs:[{look:P.newb,mode:'talk'}]},music:null,b:()=>[
 ['wide','Your guy is on vacation. His nephew is "pretty much licensed."'],
 ['them','Nephew: "Hold still. You moved. Did you move?"',{them:'shock'}],
 ['me','You did not move.',{mood:'angry',sfx:'flat'}],
 ['top','It starts about an inch further back than it did this morning.',{sfx:'glitch'}],
 ['them','Nephew: "It\'s kind of... regal?"',{them:'shrug'}]]});
C('e12_booth',{scene:'e12_booth',opts:(s,c)=>({npcs:[{look:rl(c.r),mode:'sit'}]}),music:'calm',b:(s,c)=>[
 ['wide','4 AM. One booth open. Somebody\'s already in it.',{sfx:'whoosh'}],
 ['them',`${c.r.n}: "Everywhere else is closed. Don't make it weird."`,{tm:'tired'}],
 ['two','You sit down. Nobody says anything for a whole glass of water.'],
 ['rev',`${c.r.n}: "You ever get home and it's just... loud? With nobody in it?"`,{tm:'sad'}],
 ['me','You came in here with something to say. You can\'t find it.']]});
C('e12_booth2',{scene:'e12_booth',opts:(s,c)=>({npcs:[{look:rl(c.r),mode:'sit'}]}),music:'calm',b:(s,c)=>[
 ['two','Two plates. Then two more. The sun comes up behind the gas station.'],
 ['them',`${c.r.n}: "I had your first tape on my wall. If you tell anybody I'll deny it."`,{tm:'happy'}],
 ['me','"I had your second one."',{mood:'happy'}],
 ['pull','You\'re still going to try to end each other\'s careers. After breakfast.',{sfx:'level'}]]});
C('e12_nadine',{scene:'e12_booth',opts:{label:'All Nite · your usual',npcs:[{look:P.nad,mode:'sit'},{look:P.nad,mode:'idle',p:[4,0,4]}]},music:'calm',b:()=>[
 ['push','The waitress sits down across from you like she\'s been waiting ten years to.'],
 ['them','Nadine: "Lunch table. Tenth grade. You had one good line and I had all the rest."',{tm:'cocky'}],
 ['me','You remember. She used to end people before the bell.',{mood:'shock'}],
 ['rev','Nadine: "I got two kids and a double tomorrow. I still write on the order pad."'],
 ['them','She slides it over, face down.',{sfx:'tab'}]]});
C('e12_nadine2',{scene:'studio',opts:{label:'Her first time in a booth',pp:[-1.15,0,-.75,-2.3],npcs:[{look:D(P.nad,{top:'hoodie',topCol:'#8a8a88'}),mode:'perform',p:[-2.4,0,-1.8,0]}]},music:'rage',b:()=>[
 ['wide','She came straight from work. She still smells like syrup.'],
 ['over','Nadine: "Is this on? Okay. Don\'t look at me."',{tm:'focus'}],
 ['me','One take. You forgot you were supposed to go after her.',{me:'facepalm',sfx:'crowd'}]]});
C('e12_uncle',{scene:'e12_booth',opts:{label:'Family dinner, sort of',npcs:[{look:P.uncle,mode:'sit'}]},music:'nite',b:()=>[
 ['wide','Your uncle ordered for the table. There are two of you. There are nine plates.'],
 ['them','Uncle Ray: "I\'m not asking for money."',{tm:'cocky'}],
 ['two','Uncle Ray: "I\'m offering you a seat on the ground floor. Of a boat."',{them:'give'}],
 ['me','It\'s a drawing of a boat.',{mood:'tired'}]]});
C('e12_tsa',{scene:'e12_gate',opts:s=>({city:s.city,st:'BOARDING',label:'Security · lane 3',npcs:[{look:P.tsa,mode:'talk'},{look:P.kidf,mode:'idle',s:.85}]}),music:null,b:()=>[
 ['wide','You take off the shoes, the belt, both rings and the chain. It takes nine minutes.'],
 ['them','Agent: "Sir, the machine\'s saying this is... pewter?"',{them:'look',sfx:'notify'}],
 ['me','"It\'s gold."',{mood:'focus'}],
 ['over','Agent: "The machine\'s pretty sure."',{them:'shrug'}],
 ['them1','A kid behind you has been filming since the shoes.',{sfx:'flash',flash:1}]]});
C('e12_gate',{scene:'e12_gate',opts:s=>({city:s.city,npcs:[{look:P.fan,mode:'talk'},{look:P.kidf,mode:'idle'},{look:P.dad,mode:'idle'}]}),music:'calm',b:s=>[
 ['push','CANCELLED. Two hundred people sit down on the floor at the same time.',{sfx:'flat'}],
 ['them',`Fan: "Wait. Wait wait wait. Are you ${SN()}?"`,{them:'shock'}],
 ['wide','It goes down the row of seats like a wave.',{sfx:'crowd'}],
 ['over','Fan: "My little brother\'s missing his birthday. Could you, like... do anything?"',{them:'argue'}]]});
C('e12_gate2',{scene:'e12_gate',opts:s=>({city:s.city,pm:'perform',label:'Gate E12 · sold out',npcs:[{look:P.fan,mode:'hype'},{look:P.kidf,mode:'dance'},{look:P.dad,mode:'hype'}]}),music:'rage',b:()=>[
 ['low','You climb on a luggage cart. Somebody\'s dad is holding it still.',{sfx:'riser'}],
 ['wide','No mic. No beat. Two hundred people clapping on the two and four, mostly.',{sfx:'crowd',shake:.2}],
 ['them1','The kid is front row. He\'s going to tell people about this until he\'s ninety.'],
 ['mid','Gate agent, over the speaker: "He\'s actually pretty good."',{card:bigCard('One night only','GATE E12','no refunds'),sfx:'impact'}]]});
C('e12_bag',{scene:'e12_gate',opts:s=>({city:s.city,st:'BAGGAGE 4',label:'Baggage claim',npcs:[{look:P.mag,mode:'talk',p:[3.4,0,-2.2]}]}),music:'nite',b:()=>[
 ['wide','Right color. Right size. Right dent in the corner.'],
 ['top','You open it. Eleven scarves tied together. A saw. A pigeon, calm.',{me:'shock',sfx:'glitch'}],
 ['me','This is not your bag.',{mood:'shock'}],
 ['wide','Somewhere in this airport there\'s a magician holding your hard drive.',{sfx:'riser'}]]});
C('e12_bag2',{scene:'stage',opts:s=>({size:'club',screen:esc(SN().toUpperCase()),label:'That night',pm:'perform'}),music:'rage',b:()=>[
 ['low','Second verse. You pull the scarf out of your sleeve. It keeps going.',{sfx:'crowd'}],
 ['wide','It\'s still going.',{sfx:'crowd'}],
 ['me','The pigeon comes out on the drop. Nobody was ready. You weren\'t ready.',{sfx:'impact',flash:1,me:'celebrate'}]]});
C('e12_lift',{scene:'e12_lift',opts:{stuck:1,npcs:[{look:critic(),mode:'talk'}]},music:null,b:()=>[
 ['wide','It stops between fourteen and fifteen. The light goes orange.',{sfx:'impact',shake:.5}],
 ['them','Nolan Pryce: "Of course."',{tm:'tired'}],
 ['two','The man who gave you a 3.1 is standing eleven inches away.',{sfx:'flat'}],
 ['me','He pressed the alarm. The alarm is also broken.'],
 ['them','Nolan Pryce: "Well. You could play me something. I can\'t leave."',{them:'shrug'}]]});
C('e12_lift2',{scene:'e12_lift',opts:{stuck:1,npcs:[{look:critic(),mode:'listen'}]},music:'calm',b:()=>[
 ['two','You put one earbud in his ear. Three minutes and nine seconds.'],
 ['them','He plays it again without asking.',{them:'nod'}],
 ['them','Nolan Pryce: "I don\'t change scores."',{tm:'focus'}],
 ['me','The doors open. He gets off on the wrong floor.',{sfx:'level',mood:'happy'}]]});
C('e12_pitch',{scene:'e12_lift',opts:{fl:'1',npcs:[{look:P.exec,mode:'listen'}]},music:'nite',b:()=>[
 ['push','The doors were closing. You put your foot in them.',{sfx:'impact'}],
 ['them','She runs the building. She runs the four buildings next to it.'],
 ['two','Executive: "Twenty-two."',{sfx:'tick'}],
 ['me','Twenty-two floors. About forty seconds. She presses the button.',{sfx:'heart',mood:'focus'}]]});
C('e12_prank',{scene:'e12_radio',opts:{npcs:[{look:P.dj,mode:'sit'}]},music:null,b:()=>[
 ['wide','Morning show. Six AM. They gave you a muffin.'],
 ['them','DJ Kilo: "We got a caller on line two. Says it\'s your mother."',{tm:'cocky'}],
 ['me','A voice that is almost your mom: "Baby, why did you tell them about the rash?"',{mood:'shock',sfx:'notify'}],
 ['two','DJ Kilo is holding his own mouth shut with both hands.',{tm:'laugh'}]]});
C('e12_quiz',{scene:'e12_radio',opts:{st:'88.1 Left of the Dial',npcs:[{look:P.jock,mode:'sit'}]},music:null,b:()=>[
 ['wide','College radio. A couch that\'s seen things. Forty listeners, all of them mean.'],
 ['them','Host: "Love the shirt. Huge band for me."',{tm:'happy'}],
 ['me','You bought the shirt yesterday. It was on a mannequin.',{mood:'focus'}],
 ['them','Host: "Name three songs."',{sfx:'impact',tm:'cocky'}]]});
C('e12_payola',{scene:'e12_radio',opts:{npcs:[{look:P.dj,mode:'sit'},{look:P.exec,mode:'idle'}]},music:'dark',b:()=>[
 ['push','He turns the red light off first. That\'s how you know.',{sfx:'click'}],
 ['them','DJ Kilo: "Record\'s great. Everybody\'s record is great."'],
 ['rev','DJ Kilo: "Some records come with a handshake."',{them:'give'}],
 ['me','He writes a number on the back of your own cover art.',{sfx:'tab',mood:'focus'}]]});
C('e12_tab',{scene:'e12_store',opts:{name:'Vance\'s',npcs:[{look:P.vance,mode:'talk'}]},music:'calm',b:()=>[
 ['wide','Same bell on the door. Same cat. Different cat.'],
 ['them','Mr. Vance: "Look at this. Mister television."',{them:'laugh'}],
 ['over','He reaches under the register and comes up with a green notebook.',{sfx:'tab'}],
 ['them','Mr. Vance: "Two honey buns, one grape soda. 2014. \'I\'ll get you Friday.\'"',{them:'point'}],
 ['me','There are four pages.',{mood:'shock'}]]});
C('e12_tab2',{scene:'e12_store',opts:{name:'Vance\'s',sign:'PAID UP',npcs:[{look:P.vance,mode:'idle'},{look:P.kidf,mode:'idle',s:.85}]},music:'calm',b:()=>[
 ['wide','You put the money on top of the notebook. The whole notebook. Everybody in it.',{sfx:'cash'}],
 ['them','He turns the pages for a while. He knows every name.',{tm:'sad'}],
 ['them1','Kid: "So I don\'t owe for the chips?"',{sp:1}],
 ['them','Mr. Vance: "You owe for TODAY\'S chips."',{them:'point',tm:'happy',sfx:'level'}]]});
C('e12_chips',{scene:'e12_store',opts:{name:'A gas station you\'ve never been in',sign:'2 FOR $1',npcs:[{look:P.cust,mode:'talk'}]},music:'nite',b:()=>[
 ['push','Bottom shelf. Between the pork rinds and the birthday candles.'],
 ['top','It\'s you. It\'s your face, on a bag of chips. Your left eye is in the wrong place.',{me:'shock',sfx:'glitch'}],
 ['them','Clerk: "Those? Those move. Kids say they taste like purple."',{them:'shrug'}],
 ['me','Nobody has ever asked you about chips.',{mood:'angry'}]]});
C('e12_cam',{scene:'e12_store',opts:{name:'CAM 02 · 03:11',npcs:[{look:P.vance,mode:'hype'},{look:P.cust,mode:'hype'}]},music:null,fx:'vhs',b:()=>[
 ['wide','Three in the morning. The freezer is humming in B flat. You start humming back.'],
 ['low','You\'re rapping about sandwich prices to two people and a mop.',{pm:'perform',sfx:'beat'}],
 ['over','Clerk: "Do the part about the ham again."',{them:'point'}],
 ['wide','Camera two got all of it.',{sfx:'flash',flash:1}]]});
C('e12_wed',{scene:'e12_chapel',opts:{npcs:[{look:P.bride,mode:'talk'},{look:P.groom,mode:'idle'}]},music:'calm',b:()=>[
 ['push','They paid you to do one song at the reception. They moved it to the ceremony.'],
 ['them','Bride: "It has to be THAT one. It\'s our song."',{tm:'happy'}],
 ['me','That one has eleven words you can\'t say in here.',{mood:'shock'}],
 ['two','Her grandmother is in the front row. She\'s already smiling at you.',{sp:0,also:[[1,'shrug']]}]]});
C('e12_wed2',{scene:'e12_chapel',opts:{pm:'talk',npcs:[{look:P.bride,mode:'idle'},{look:P.groom,mode:'idle'}]},music:null,b:()=>[
 ['wide','The room is quiet. You hear a voice say "I object."',{sfx:'flat'}],
 ['them','Bride: "What?"',{them:'shock'}],
 ['them1','Groom: "WHAT?"',{sp:1,them:'shock'}],
 ['me','It was your voice. You don\'t know these people.',{mood:'shock',me:'shock',sfx:'impact'}]]});
C('e12_eul',{scene:'e12_chapel',opts:{dark:1,npcs:[{look:P.widow,mode:'idle'}]},music:'calm',fx:'mono',b:()=>[
 ['pull','Mr. Cole ran a studio out of a garage. He let you record for free for two years.'],
 ['them','Mrs. Cole: "He kept a list of everybody who said they\'d pay him back."',{tm:'sad'}],
 ['two','Mrs. Cole: "He never showed it to anyone. He just liked the names."',{tm:'happy'}],
 ['me','Your name is first. The date is from before you were any good.',{mood:'sad'}]]});
C('e12_eul2',{scene:'e12_chapel',opts:{dark:1,pm:'talk',npcs:[{look:P.widow,mode:'idle'}]},music:'calm',fx:'mono',b:()=>[
 ['mid','"He told me my first song was terrible. Then he fixed the mic and said, again."'],
 ['them','Mrs. Cole laughs with her hand over her face.',{them:'facepalm'}],
 ['wide','You tell them about the space heater, and the cat, and how he never once looked at the clock.'],
 ['me','You don\'t remember walking back to your seat.',{mood:'sad'}]]});
C('e12_wax',{scene:'photo',opts:s=>({label:'Hall of Icons · wing B',npcs:[{look:D(LK(s.look),{clay:1}),mode:'idle',p:[.95,0,0,0]},{look:P.cur,mode:'talk',p:[-1.05,0,.45,1]}]}),music:'nite',b:()=>[
 ['push','They pull the sheet off. Somebody\'s phone flashes. Somebody coughs.',{sfx:'flash',flash:1}],
 ['them','The hands are good.',{sfx:'flat'}],
 ['them1','Curator: "We worked from photographs. Several of them were of you."',{sp:1}],
 ['them','It looks like you heard a noise downstairs.',{me:'think'}]]});
C('e12_clone',{scene:()=>HM(),opts:()=>HO({label:'3.1 million plays'}),music:null,fx:'vhs',b:()=>[
 ['push','There\'s a new song by you. It came out last night. You were asleep.'],
 ['me','It\'s your voice. It\'s your ad-libs. It says "baby" the way you say "baby."',{mood:'shock',sfx:'glitch'}],
 ['top','Top comment: "finally, a return to form."',{sfx:'notify'}],
 ['me','The worst part is the bridge. The bridge is good.',{me:'facepalm',sfx:'flat'}]]});
C('e12_cello',{fill:1,scene:()=>HM(),opts:()=>HO({label:'1:20 AM · your door',npcs:[{look:P.cello,mode:'talk'}]}),music:null,b:()=>[
 ['push','Three knocks. You turn it down. Two more knocks.',{sfx:'tick'}],
 ['them','Neighbor: "Your 808 is flat."',{tm:'angry'}],
 ['me','"...What?"',{mood:'shock'}],
 ['over','Neighbor: "Every night. It\'s eleven cents flat. I play cello. I\'m begging you."',{them:'argue'}]]});
C('e12_key',{scene:'office',opts:s=>({label:`${esc(s.city)} · City Hall`,exec:P.mayor,npcs:[{look:P.tv,mode:'idle',p:[-1.3,0,-.3]}]}),music:'nite',b:s=>[
 ['wide',`${esc(s.city)}. City Hall. They found a podium and a very large key.`],
 ['me','Eight years ago you got a ticket forty feet from here for "loitering."',{mood:'focus'}],
 ['top','The mayor says your name into the microphone like it\'s a street.',{sfx:'crowd'}],
 ['pull','It\'s heavy. It\'s made of painted wood. Everybody is clapping.',{sfx:'flash',flash:1,me:'bow'}]]});
C('e12_holo',{scene:'office',opts:{label:'Innovation floor',exec:P.exec,npcs:[{look:P.exec,mode:'talk',p:[-1.1,0,-.5]}]},music:'dark',b:()=>[
 ['push','A dark room. A table. A tiny you, made of light, standing on it.',{sfx:'riser'}],
 ['them','Executive: "Eighty cities. Same night. It never gets sick."',{tm:'happy'}],
 ['me','"Those are for dead people."',{mood:'shock'}],
 ['them','Executive: "They were. Isn\'t that sad? We\'re opening it up."',{them:'shrug',sfx:'flat'}]]});
C('e12_sign',{scene:'stage',opts:s=>({size:'venue',screen:esc(SN().toUpperCase()),label:'Third song',pm:'perform',npcs:[{look:P.sign,mode:'perform',rel:[2.1,.4,0]}]}),music:'rage',b:()=>[
 ['low','Best show of the run. They\'re screaming. You close your eyes.',{sfx:'crowd'}],
 ['me','You open them. Nobody is looking at you.',{mood:'shock',sfx:'flat'}],
 ['them','The sign language interpreter is doing your second verse. She\'s doing it better.',{sfx:'crowd',tm:'focus'}],
 ['wide','She just did the 808 with her knees. Eight thousand people lost their minds.',{sfx:'impact',shake:.4}]]});
C('e12_sign2',{scene:'stage',opts:s=>({size:'venue',screen:'ENCORE',label:'Encore',pm:'perform',npcs:[{look:P.sign,mode:'perform',rel:[1.05,.15,-.2]}]}),music:'rage',b:()=>[
 ['wide','You walk over, take her hand and pull her to the middle.',{sfx:'crowd'}],
 ['two','You cut the vocals. She does the whole last verse in silence.',{sfx:'flat'}],
 ['wide','Eight thousand people do it back to her with their hands. Nobody makes a sound.',{sfx:'level',d:4.2}]]});
C('e12_wrong',{scene:'stage',opts:()=>({size:'club',screen:'UNTITLED_FINAL_2',label:'The wrong file'}),music:null,b:()=>[
 ['wide','The lights drop. The DJ hits play.',{sfx:'riser'}],
 ['me','That\'s not the intro. That\'s you. You\'re fourteen.',{mood:'shock',sfx:'glitch',me:'shock'}],
 ['low','Fourteen-year-old you, out of nine thousand dollars of speakers: "I got two girlfriends and a jet ski."',{sfx:'crowd'}],
 ['top','You did not have a jet ski. You did not have either girlfriend.',{me:'facepalm'}]]});
C('e12_wrong2',{scene:'stage',opts:()=>({size:'club',screen:'JET SKI',label:'Every single word',pm:'perform'}),music:'rage',b:()=>[
 ['low','You know every word. God help you, you know every word.',{sfx:'beat'}],
 ['wide','By the second hook they know it too.',{sfx:'crowd',shake:.3}],
 ['me','"JET SKI! JET SKI! JET SKI!"',{card:bigCard('Track one','JET SKI','written on the bus, 8th grade'),sfx:'impact',flash:1}]]});
C('e12_class',{scene:'e12_class',opts:{npcs:[{look:P.prof,mode:'talk'}]},music:'calm',b:()=>[
 ['push','You snuck into the back. He saw you anyway. Now you\'re at the front.'],
 ['them','Professor: "When the author says \'skrt,\' he is mourning his father."',{them:'point'}],
 ['me','You were in a car. The car turned.',{mood:'shock'}],
 ['them','Professor: "We\'re so lucky to have him. Tell us about the sea."',{tm:'happy',them:'give'}],
 ['wide','Thirty pens go up.',{sfx:'tick'}]]});
C('e12_scalp',{scene:'street',opts:{label:'Outside your own show',sign:'SOLD OUT',dry:1,npcs:[{look:P.fan,mode:'talk',p:[1,0,1.1]},{look:P.scalp,mode:'idle',p:[-1.1,0,1]}]},music:'nite',b:()=>[
 ['wide','Line around the block. You came out the side door for air.'],
 ['them','Fan: "I paid nine hundred. It\'s fine. I sold my bed."',{tm:'tired'}],
 ['them1','Man in a leather jacket: "Tickets, tickets, who needs tickets. You need tickets?"',{sp:1,them:'give'}],
 ['me','He\'s trying to sell you a ticket to see you.',{mood:'angry',sfx:'impact'}]]});
C('e12_baby',{scene:'e12_gate',opts:{st:'ON TIME',npcs:[{look:P.dad,mode:'talk'}]},music:'calm',b:(s,c)=>[
 ['wide','A man you\'ve never met walks up with a baby on his chest and tears in his eyes.'],
 ['them',`Dad: "We named her after your song."`,{tm:'happy'}],
 ['me','"Aw. Which one?"',{mood:'happy'}],
 ['them',`Dad: "${esc(c.g?c.g.t:'Skit 2')}."`,{sfx:'impact',tm:'happy'}],
 ['me','That\'s the worst one. That\'s the worst one you ever made.',{mood:'shock',sfx:'flat'}]]});
C('e12_momlive',{fill:1,scene:()=>HM(),opts:()=>HO({label:'LIVE · 61,204 watching',npcs:[{look:LK(NPC.mom),mode:'talk'}]}),music:null,fx:'vhs',b:()=>[
 ['push','You come home. Your mom is yelling at your ring light.'],
 ['them','Mom: "And YOU, WetSocks. Does your job know you\'re on here?"',{them:'argue',tm:'angry',sfx:'crowd'}],
 ['me','She\'s been live for two hours. She has a list.',{mood:'shock'}],
 ['two','Mom: "Baby, sit down. This boy says you can\'t sing."',{them:'point'}]]});
C('e12_call',{scene:()=>HM(),opts:()=>HO({label:'Midnight · 212 notifications'}),music:'dark',b:(s,c)=>[
 ['push','Your phone buzzes off the table. Then it keeps buzzing on the floor.',{sfx:'notify'}],
 ['me',`${esc(c.r.n)} is live. There's a whiteboard. Your name is at the top.`,{mood:'focus'}],
 ['top','There are bullet points. There are sub-bullet points.',{sfx:'type'}],
 ['me','Forty thousand people are asking where you are.',{sfx:'heart',mood:'angry'}]]});
C('e12_panel',{scene:'photo',opts:{label:'"Is Rap Okay?" · live taping',npcs:[{look:P.tv,mode:'talk',p:[.95,0,.4,-.9]},{look:critic(),mode:'idle',p:[-1,0,.4,.9]}]},music:null,b:()=>[
 ['wide','They said it was an interview. There are three chairs and one of them is his.'],
 ['them','Host: "Joining us, the critic who called you \'a man shouting at a dryer.\'"',{tm:'happy'}],
 ['them1','Nolan Pryce: "I stand by the dryer."',{sp:1,them:'shrug'}],
 ['me','The little red light comes on. You\'re live in nineteen states.',{sfx:'impact',mood:'focus'}]]});
C('e12_sleep',{scene:()=>HM(),opts:()=>HO({label:'LIVE · 6 hours 12 minutes',pm:'lie'}),music:'calm',fx:'mono',b:()=>[
 ['wide','You put the phone down for a second. You forgot to end the live.'],
 ['push','Ninety thousand people are watching you sleep.',{sfx:'notify'}],
 ['wide','Chat is whispering. In text. "shhh he\'s in REM."'],
 ['push','You say something. You say it clearly. It\'s the name of the album.',{sfx:'impact'}]]});
C('e12_expod',{scene:'e12_radio',opts:s=>({st:'Closure Pod',label:'A podcast you weren\'t invited to',npcs:[{look:LK(s.fam&&s.fam.exLook||{body:'f',hair:'braids'}),mode:'sit'},{look:P.jock,mode:'idle'}]}),music:null,b:s=>[
 ['push','You\'re only here to drop off a hard drive. The door\'s open.'],
 ['them',`${esc(s.flags.exN||'Your ex')}: "So he's crying, right, and he's holding the rotisserie chicken."`,{tm:'laugh'}],
 ['me','You told exactly one person about the chicken.',{mood:'shock',sfx:'flat'}],
 ['two','They look up. The host looks up. The host slides a third mic over.',{sfx:'impact'}]]});
C('e12_shirt',{scene:'street',opts:{label:'Night market',sign:'TEES 2/25',dry:1,npcs:[{look:P.scalp,mode:'talk',p:[1,0,1.1]}]},music:'nite',b:(s,c)=>[
 ['push','A rack of shirts. They all have the same sentence on them.'],
 ['me',`"${esc(c.q)}"`,{mood:'shock',sfx:'glitch'}],
 ['them','Vendor: "Some rapper said it on live. Can\'t keep \'em in."',{them:'shrug'}],
 ['two','Vendor: "You\'d be a large."',{them:'point'}]]});
C('e12_rem',{scene:'club',opts:(s,c)=>({label:'They\'re playing the sound',npcs:[{look:P.cust,mode:'dance'}]}),music:'nite',b:(s,c)=>[
 ['wide','The DJ drops something and the whole room does the same dance.'],
 ['me',`It's ${esc(c.n)}. From the live. The part where you had nothing to say.`,{mood:'shock',sfx:'glitch'}],
 ['them','They\'re doing your face. There\'s a move that\'s just your face.',{sfx:'crowd'}],
 ['me','It\'s a really good dance.',{me:'facepalm'}]]});
C('e12_van',{scene:'street',opts:{label:'Loading dock · 2 AM',npcs:[{look:P.kidf,mode:'talk',p:[1,0,1.3]}]},music:'calm',b:()=>[
 ['wide','Everyone else went home. There\'s a kid sitting on your amp.'],
 ['them','Kid: "I took three buses. The show was eighteen and up."',{tm:'sad'}],
 ['me','He can\'t be more than thirteen. He knows the set list. He\'s holding the set list.'],
 ['over','Kid: "It\'s okay. I could kind of hear it through the wall."',{tm:'happy'}]]});
C('e12_van2',{scene:'street',opts:{label:'One more',dry:1,pm:'perform',npcs:[{look:P.kidf,mode:'hype',p:[1.1,0,1.5]}]},music:'rage',b:()=>[
 ['low','You plug the amp back in. The whole set. For one.',{sfx:'bass'}],
 ['them','He knows every word, and he does the ad-libs better than your hype man.',{sfx:'crowd'}],
 ['wide','At four in the morning you drive him home. His grandmother makes you eat.',{sfx:'level'}]]});
C('e12_pigeon',{scene:'mansion',opts:{label:'Billionaire\'s son\'s 16th birthday',npcs:[{look:P.kidf,mode:'talk'},{look:P.exec,mode:'idle'}]},music:'nite',b:()=>[
 ['wide','Three hundred thousand dollars of flowers. One teenager, on his phone.'],
 ['them1','Mother: "He\'s SO excited. Tyler. Tyler. Look up."',{sp:1}],
 ['them','Tyler: "I asked for the other guy."',{tm:'tired',sfx:'flat'}],
 ['me','You\'ve been paid. The question is what for.',{mood:'focus'}]]});
C('e12_night',{scene:'hospital',opts:{label:'Children\'s wing · visiting hours are over',pp:[.7,0,.4,-.6],pm:'talk',npcs:[{look:P.nad,mode:'talk',p:[-1.1,0,.2]}]},music:'calm',b:()=>[
 ['wide','No cameras. You told your team if anybody posted this you\'d fire them.'],
 ['them','Nurse: "Room six wants a song about a dinosaur."',{tm:'happy'}],
 ['me','"What kind of dinosaur?"',{mood:'focus'}],
 ['them','Nurse: "He says you should know."',{them:'shrug',sfx:'level'}]]});

// the leak
const MOLE={paige:['Paige','your assistant',P.paige],dolo:['Dolo','your camera guy',P.dolo],juke:['Juke','your cousin',P.juke]},MK=Object.keys(MOLE);
const LIES=[['you\'re making a country album','COUNTRY ALBUM CONFIRMED. SOURCES SAY THERE IS A FIDDLE'],['you\'re getting your teeth turned into pianos','PIANO TEETH. ALL 88. INSIDER SAYS "HE\'S SERIOUS"'],['you\'re buying a used submarine','HE BOUGHT A SUBMARINE. IT\'S USED. IT\'S ORANGE'],['you\'re quitting to become a dentist','RETIRING? "HE LOVES TEETH," SAYS SOURCE CLOSE TO THE ARTIST'],['your next song is eleven minutes of rain','NEXT SINGLE IS ELEVEN MINUTES OF RAIN. SOURCE: "IT\'S HIS BEST"'],['you have a secret twin named Doug','WHO IS DOUG? THE TWIN THEY DON\'T WANT YOU TO MEET']];
const ml=()=>S.flags.mole||null;
C('e12_mole1',{scene:'e12_green',opts:()=>({label:'Green room · nobody\'s talking',npcs:[{look:P.paige,mode:'idle'},{look:P.dolo,mode:'idle'},{look:P.juke,mode:'idle'}]}),music:'dark',b:()=>[
 ['push','THE DRIP LINE just posted what you said last night. In this room. To three people.',{sfx:'notify'}],
 ['them','Paige: "It wasn\'t me. I have an NDA. I WROTE the NDA."',{them:'argue'}],
 ['them1','Dolo: "I film everything. That doesn\'t mean I send it."',{sp:1,them:'refuse'}],
 ['them2','Juke: "Why\'s everybody looking at me? I\'m family. I\'m eating."',{sp:2,them:'shrug'}],
 ['me','One of them is lying to you.',{mood:'angry',sfx:'impact'}]]});
C('e12_mole2',{scene:'e12_green',opts:()=>({label:'Three secrets',npcs:[{look:P.paige,mode:'listen'},{look:P.dolo,mode:'listen'},{look:P.juke,mode:'listen'}]}),music:'dark',b:()=>{const m=ml()||{tell:{paige:0,dolo:1,juke:2}},L=k=>LIES[m.tell[k]][0];return [
 ['push','You get each of them alone. You tell each of them something different.',{sfx:'riser'}],
 ['over',`To Paige: "${L('paige').replace(/^you're/,'I\'m').replace(/^your/,'my').replace(/^you have/,'I have')}."`,{d:4.4,them:'shock',sfx:'tick'}],
 ['over1',`To Dolo: "${L('dolo').replace(/^you're/,'I\'m').replace(/^your/,'my').replace(/^you have/,'I have')}."`,{sp:1,d:4.4,them:'nod',sfx:'tick'}],
 ['over2',`To Juke: "${L('juke').replace(/^you're/,'I\'m').replace(/^your/,'my').replace(/^you have/,'I have')}."`,{sp:2,d:4.4,them:'think',sfx:'tick'}],
 ['me','Remember who heard what. Now you wait.',{mood:'cocky',sfx:'heart'}]]}});
C('e12_mole3',{scene:'e12_booth',opts:(s,c)=>({label:'You asked them to meet you',npcs:[{look:(MOLE[c.k]||MOLE.juke)[2],mode:'sit'}]}),music:'dark',b:(s,c)=>{const n=(MOLE[c.k]||MOLE.juke)[0];return [
 ['wide','You put the phone on the table with the post open. You don\'t say anything.'],
 ['them',`${n}: "What's this? ...Oh."`,{tm:'shock',sfx:'flat'}],
 ['me','"I only told one person that."',{mood:'focus'}],
 ['them',{paige:'Paige: "They pay more than you do. I have a spreadsheet. I\'m so tired."',dolo:'Dolo: "It started with one photo. It was a good photo. They said I had an eye."',juke:'Juke: "I thought it was a fan page! They sent me a HAT!"'}[c.k]||'"..."',{tm:'sad'}]]}});
C('e12_mole4',{scene:'e12_booth',opts:(s,c)=>({label:'You asked them to meet you',npcs:[{look:(MOLE[c.k]||MOLE.juke)[2],mode:'sit'}]}),music:'dark',b:(s,c)=>{const n=(MOLE[c.k]||MOLE.juke)[0];return [
 ['wide','You put the phone on the table with the post open.'],
 ['them',`${n}: "You think I did this."`,{tm:'sad'}],
 ['me','You go back over it. Who heard what. You feel it go cold in your stomach.',{mood:'shock',sfx:'heart'}],
 ['wide',`${n} leaves money for the coffee. That's the worst part.`,{sfx:'flat'}]]}});

// =====================================================================
// EVENTS
// =====================================================================
const hs=()=>released(),worst=()=>hs().slice().sort((a,b)=>a.q-b.q)[0],buzz=n=>{if(window.addBuzz&&window.cityBuzz)try{addBuzz(S.city,n)}catch(e){}};
const BADQ=['I\'M NOT YELLING, THIS IS MY INSIDE HAT','ASK MY LAWYER WHAT A LAWYER IS','I PAY TAXES IN THREE DIFFERENT MOODS','YOU CAN\'T CANCEL ME, I\'M ON A FAMILY PLAN'];
const EV=[
{id:'e12_barber',w:4,cd:20,c:s=>free(s)&&s.fans>=1500,cine:'e12_barber',t:'Top five',x:()=>'The whole barbershop is arguing about whether you\'re top five out of the city. You\'re in the chair. You have half a haircut.',ch:[
 ['Stand up and do the verse',s=>{cine('e12_barber2');add('rep',7);buzz(9);ach('e12_five');const g=gain(150,.015);return `Cape on, clippers off, sixteen bars. Mr. Otis gave you the fifth spot in writing, on a receipt. +${g} fans.`},R.skill(45)],
 ['Let Mr. Otis decide',s=>{if(chance(.35+s.rep/160)){add('rep',5);buzz(5);return '"I didn\'t like you," he said. "Then I drove home with it on." The shop went quiet. That\'s a yes.'}add('rep',-2);add('mood',-3);add('skill',2);return '"Seven." Seven. He explained why for forty minutes. The bad part is he had good points.'}],
 ['Tip everybody and say nothing ($200)',s=>{s.money-=200;add('rep',3);add('mood',4);return 'You paid for four haircuts and left with yours half done. They argued about that instead.'},R.money(200)]]},
{id:'e12_line',w:3,cd:36,c:s=>free(s)&&s.fans>=3000,cine:'e12_line',t:'He pushed it back',x:()=>'The new barber moved your hairline. Your cover shoot is tomorrow.',ch:[
 ['Go live and show everybody',s=>{add('clout',8);const g=gain(300,.025);add('mood',-2);return `You showed it from every angle. A museum asked for a photo. +${g} fans and a nickname you'll never lose.`},LV],
 ['Shoot the whole cover from behind',s=>{const g=makeSong({t:pk(['DON\'T LOOK','PUSHED BACK','HAT SEASON'])});g.q=clamp(g.q+5,5,99);add('hype',7);return `The back of your head became the cover. People called it "vulnerable." You made "${g.t}" about it. Grade ${grade(g.q)}.`}],
 ['Sit back down and let him fix it',s=>{if(chance(.4)){add('rep',2);return 'He fixed it. He cried. You cried. He\'s your barber now.'}add('mood',-8);add('clout',3);return 'It got worse. There\'s a term for it now and the term is your name.'}]]},
{id:'e12_booth',w:4,cd:16,c:s=>free(s)&&s.fans>=1000&&(s.rivals||[]).some(r=>!r.boss),pre:s=>({r:rv(s)}),cine:'e12_booth',t:'Same booth',x:(s,c)=>`It's 4 AM and ${esc(c.r.n)} is eating pancakes alone. There's one seat left.`,ch:[
 ['Put the phones away and eat',(s,c)=>{cine('e12_booth2',{r:c.r});relAdd(c.r.id,26);add('mood',10);add('rep',2);return `You talked till seven. ${esc(c.r.n)} tips 40%. You didn't want to know that about them.`}],
 ['Lean a phone on the ketchup and settle it live',(s,c)=>{LIVE.start(c.r.id,{big:1.3});return ''},LV],
 ['Ask them for a verse, right now, on a napkin',(s,c)=>{if(rel(c.r.id)>-20||chance(.4)){relAdd(c.r.id,12);s.inv.feat=c.r.n;return `Eight bars, in syrup. ${esc(c.r.n)} is on your next song.`}relAdd(c.r.id,-5);return 'They ate the napkin. They looked at you and ate it.'}]]},
{id:'e12_nadine',w:3,once:1,c:s=>free(s)&&s.fans>=5000,cine:'e12_nadine',t:'The order pad',x:()=>'Nadine used to be better than you. She might still be. There are sixteen bars on the back of a breakfast ticket.',ch:[
 ['Put her on a song',s=>{cine('e12_nadine2');const g=makeSong({t:pk(['ORDER PAD','DOUBLE SHIFT','TENTH GRADE'])});g.q=clamp(g.q+13,5,99);add('rep',6);add('mood',6);return `She washed you on your own song. "${g.t}" is in the vault. Grade ${grade(g.q)}. She split the check.`},R.rep(20)],
 ['Leave a $2,000 tip',s=>{s.money-=2000;add('mood',8);add('rep',3);return 'She ran after you into the parking lot to give it back. You lost that argument. You won the next one.'},R.money(2000)],
 ['Tell her the honest truth: keep writing',s=>{add('skill',3);add('mood',4);return 'You traded lines until her break ended. You stole one. She let you. She counted.'}]]},
{id:'e12_uncle',w:3,cd:26,c:s=>free(s)&&s.money>=8000,cine:'e12_uncle',t:'The ground floor of a boat',x:()=>'Uncle Ray has an investment opportunity. It\'s a drawing of a boat. It\'s a restaurant. On the boat.',ch:[
 ['Give him $5,000 and call it a gift',s=>{s.money-=5000;add('mood',5);if(s.rel.mom)relAdd('mom',10);if(chance(.22)){const m=pay(31000);return `The boat WORKED. There's a line. Your cut was ${m}. He will never let you forget it.`}return 'There is no boat. There was a very good party. Your mom called to say thank you.'},R.money(5000)],
 ['Give him a job selling merch',s=>{add('rep',3);const m=pay(1500+s.fans*.03);return `He sold ${m} of shirts in one night. He told every single customer he raised you.`}],
 ['Say no, and stay for dinner',s=>{add('mood',-2);if(s.rel.mom)relAdd('mom',-4);add('rep',1);return '"I respect that," he said, and ordered dessert on your card.'}]]},
{id:'e12_tsa',w:3,cd:40,c:s=>free(s)&&s.fans>=4000,cine:'e12_tsa',t:'The machine\'s pretty sure',x:()=>'Airport security scanned your chain. It\'s pewter. A kid got it on video.',ch:[
 ['Buy a real one before you land ($12,000)',s=>{s.money-=12000;add('clout',6);return 'You wore the receipt around your neck next to it. That got more likes than the chain.'},R.money(12000)],
 ['"Pewter\'s back."',s=>{if(chance(.45+s.clout/250)){add('clout',10);const g=gain(200,.02);return `You said it with your whole chest. By Friday two people you've never met were wearing pewter. +${g} fans.`}add('clout',-3);add('hype',5);return 'Pewter is not back.'}],
 ['Find the jeweler',s=>{add('heat',4);const m=pay(3000);if(s.thug)s.thug.real=Math.min(100,(s.thug.real||0)+3);return `He gave you ${m} and a very long hug. He's selling pewter to four other rappers you know.`}]]},
{id:'e12_gate',w:3,cd:30,c:s=>free(s)&&s.fans>=8000,cine:'e12_gate',t:'Gate E12',x:()=>'The flight\'s cancelled. Two hundred people are stuck here until morning, and they just figured out who you are.',ch:[
 ['Get on the luggage cart',s=>{cine('e12_gate2');ach('e12_gate');const g=gain(900,.05);add('rep',6);add('mood',8);buzz(8);return `Fourteen songs and a birthday. The pilot asked for a picture. +${g} fans.`},R.energy(1)],
 ['Buy pizza for the whole gate ($1,800)',s=>{s.money-=1800;add('rep',5);add('mood',6);return 'Ninety pizzas through security. The agent held up one slice to the light and nodded.'},R.money(1800)],
 ['Hood up. Sleep on your bag',s=>{add('health',-2);return 'You slept from two to four. There\'s a photo of it. You look about nine years old.'}]]},
{id:'e12_bag',w:3,cd:40,c:s=>free(s)&&s.fans>=6000,cine:'e12_bag',t:'Not your bag',x:()=>'You have a magician\'s suitcase. A magician has your hard drive. The pigeon seems fine.',ch:[
 ['Use everything in tonight\'s show',s=>{cine('e12_bag2');add('clout',9);add('hype',10);const g=gain(400,.03);return `Nobody has ever pulled a verse out of a hat before. +${g} fans. The pigeon stayed for the encore.`},R.energy(1)],
 ['Track down the magician',s=>{const u=vault();add('rep',3);add('mood',5);if(u.length){const g=pk(u);g.q=clamp(g.q+8,5,99);return `He'd listened to all of it on the train. He had one note, on "${esc(g.t)}." He was right. Grade ${grade(g.q)}.`}return 'You met at a rest stop and traded bags like spies. He did a trick with your car keys. You still don\'t know how.'}],
 ['Keep the pigeon',s=>{s.flags.pigeon=1;add('mood',12);return 'His name is Encore. He has his own seat.'}]]},
{id:'e12_lift',w:3,cd:30,c:s=>free(s)&&s.fans>=6000,cine:'e12_lift',t:'Between 14 and 15',x:()=>'You\'re stuck in an elevator with the critic who gave you a 3.1. Help is "on the way." It\'s been an hour.',ch:[
 ['Play him the new one',s=>{cine('e12_lift2');add('rep',9);const g=gain(400,.03);return `Two weeks later there was a second review. No score. One line: "I was stuck with it for three hours, and then I wasn't, and I missed it." +${g} fans.`},{ok:()=>vault().length>0&&S.skill>=40,t:'40 flow and an unreleased song'}],
 ['There\'s one bar of signal. Go live',s=>{LIVE.start('needle',{big:1.35});return ''},LV],
 ['Share your chips',s=>{add('mood',5);add('skill',2);return 'He used to play bass. He told you about the barn. You can\'t tell anybody about the barn.'}]]},
{id:'e12_pitch',w:3,cd:36,c:s=>free(s)&&s.fans>=2500,cine:'e12_pitch',t:'Twenty-two floors',x:()=>'The most powerful person in the business is in this elevator and you have forty seconds.',ch:[
 ['Rap for twenty-two floors',s=>{const m=pay(9000+s.fans*.12);add('clout',7);add('hype',8);return `She held the door on twenty-two until you finished. She wrote a check in the hallway. ${m}, for a song on a show you've never heard of.`},R.skill(50)],
 ['Say "nice shoes" and nothing else',s=>{add('mood',4);if(chance(.5)){add('clout',8);return '"Everybody pitches me in here," she said. "Come upstairs." You had lunch. She told four people about you.'}return '"Thank you," she said. The doors opened. That was the whole thing.'}],
 ['Press every button',s=>{add('clout',5);add('rep',2);const m=pay(3000+s.fans*.04);return `Now you had six minutes. She laughed on nine. By sixteen she'd offered you ${m} to stop.`}]]},
{id:'e12_prank',w:3,cd:30,c:s=>free(s)&&s.fans>=2000&&s.rel.mom,cine:'e12_prank',t:'Line two',x:()=>'A morning show is pranking you with a fake phone call from your mom. The real one listens to this station.',ch:[
 ['Play along, harder than them',s=>{add('clout',6);const g=gain(150,.015);return `You put the "rash" on speaker, gave it a name and dedicated a song to it. DJ Kilo had to leave the room. +${g} fans.`},R.skill(30)],
 ['Call your real mom. Put her on',s=>{relAdd('mom',8);add('rep',5);add('mood',6);return 'She did nine minutes on respect. DJ Kilo apologized to her, to you, and to his own mother, who called in.'},R.rel('mom',40,'Mom')],
 ['Walk out with the muffins',s=>{add('rep',-1);add('mood',3);return 'You took all of them. It was a full tray. It\'s the most played clip of the year.'}]]},
{id:'e12_quiz',w:3,cd:40,c:s=>free(s)&&s.fans>=800,cine:'e12_quiz',t:'Name three songs',x:()=>'You\'re wearing a band\'s shirt. You\'re on the radio. You\'ve never heard the band.',ch:[
 ['Name three. You actually did the homework',s=>{add('rep',7);return '"The first one, the live one, and the one they don\'t play anymore." She put her coffee down. "...Okay," she said. "Okay."'},R.rep(35)],
 ['Make up three',s=>{if(chance(.4+s.skill/250)){add('clout',7);return '"\'Gravel Lung.\' \'My Father\'s Boat.\' \'Untitled (Tuesday).\'" The band heard about it. Those are real songs now.'}add('rep',-4);add('clout',3);return '"\'The... Shirt Song.\'" There was a long silence. Forty people remember it exactly.'}],
 ['"It was on a mannequin."',s=>{add('rep',4);add('mood',4);return 'She laughed so hard she missed a break. She burned you a CD with nine songs on it. It\'s really good.'}]]},
{id:'e12_payola',w:3,cd:30,c:s=>free(s)&&s.fans>=5000&&hs().length>0,pre:()=>({g:hs().slice(-1)[0]}),cine:'e12_payola',t:'A handshake',x:(s,c)=>`DJ Kilo will put "${esc(c.g.t)}" in rotation for $5,000. Nobody has to know.`,ch:[
 ['Pay him ($5,000)',(s,c)=>{s.money-=5000;c.g.boost=(c.g.boost||1)*2;add('hype',8);if(chance(.3)){window.cancelAdd&&cancelAdd(9);add('rep',-6);return `Heavy rotation for three weeks. Then somebody found the notebook with everyone's names in it. Yours has a little star.`}return `"${esc(c.g.t)}" plays every ninety minutes. You heard it at a car wash. You felt weird about it.`},R.money(5000)],
 ['Bring him something he can\'t say no to',(s,c)=>{c.g.boost=(c.g.boost||1)*2.2;add('rep',5);return 'You turned the red light back on yourself and played it. The phones lit up. He tore up the number.'},R.hit(68)],
 ['Tell the whole city, on his own mic',s=>{add('rep',8);add('clout',6);add('hype',8);return 'You leaned over and read the number out loud, on air. He\'s doing weekends in a different state now.'},R.rep(40)]]},
{id:'e12_tab',w:3,once:1,c:s=>free(s)&&s.money>=600&&s.fans>=2000,cine:'e12_tab',t:'The green notebook',x:()=>'Mr. Vance kept your tab from when you were a kid. It\'s $212.40. He\'s not asking. He just thought you\'d like to see it.',ch:[
 ['Pay off everybody in the notebook ($7,500)',s=>{s.money-=7500;cine('e12_tab2');ach('e12_tab');add('rep',12);add('mood',14);buzz(12);return 'A hundred and nine names. He closed early, for the first time since his wedding.'},R.money(7500)],
 ['Pay yours, with interest ($500)',s=>{s.money-=500;add('mood',7);add('rep',3);return 'He gave you change. You tried to say keep it. He looked at you until you took the change.'},R.money(500)],
 ['Dispute the honey buns',s=>{add('mood',5);add('clout',3);return '"One. It was ONE honey bun." You were there for two hours. There was a witness. You lost.'}]]},
{id:'e12_chips',w:3,once:1,c:s=>free(s)&&s.fans>=15000,cine:'e12_chips',t:'Tastes like purple',x:()=>'Somebody is selling chips with your face on the bag. The eye is wrong. They\'re selling really well.',ch:[
 ['Make it official ($10,000)',s=>{s.money-=10000;s.biz=s.biz||{};const m=pay(26000+s.fans*.06);add('clout',7);return `You bought the company. There were two guys and a fryer. First month: ${m}. You kept the eye the way it was.`},R.money(10000)],
 ['Sign every bag in the store',s=>{add('rep',4);const g=gain(300,.02);return `Four hundred bags. Your hand cramped into a claw. Somebody resold one for nine hundred dollars. +${g} fans.`}],
 ['Send a lawyer',s=>{const m=pay(9000+s.fans*.02);add('rep',-1);return `${m} and a written apology. The new bag has a drawing of a raccoon on it. It looks more like you.`}]]},
{id:'e12_cam',w:4,cd:30,c:s=>free(s)&&s.fans<120000&&s.months>=2,cine:'e12_cam',t:'Camera two',x:()=>'Security footage of you freestyling about sandwich prices has two million views. You\'re wearing slippers.',ch:[
 ['Record it for real',s=>{const g=makeSong({t:pk(['HAM','CAMERA TWO','SLIPPERS','$6.99'])});g.q=clamp(g.q+9,5,99);add('hype',12);return `You kept the freezer hum. "${g.t}" is in the vault and people are already asking. Grade ${grade(g.q)}.`}],
 ['Do the video in the same store',s=>{add('clout',6);buzz(7);const g=gain(400,.04);return `Same slippers. Same mop. The mop has a fan page. +${g} fans.`},R.energy(1)],
 ['Never go back there',s=>{add('mood',-3);const g=gain(150,.02);return `They put a plaque where you were standing. +${g} fans.`}]]},
{id:'e12_wed',w:3,cd:36,c:s=>free(s)&&s.fans>=4000&&hs().length>0,cine:'e12_wed',t:'It\'s our song',x:()=>'You\'re at the front of a church. They want the dirtiest song you\'ve ever made. Grandma is ready.',ch:[
 ['Do a clean version, live, off the top',s=>{const m=pay(6000+s.fans*.05);add('rep',6);add('skill',1);return `You replaced eleven words with "blessings." It might be better. ${m}, and Grandma asked where she can buy it.`},R.skill(45)],
 ['Do it exactly how you wrote it',s=>{const m=pay(6000+s.fans*.05);if(chance(.55)){add('clout',8);return `Grandma knew every word. EVERY word. She did the ad-lib. ${m}.`}add('clout',5);window.cancelAdd&&cancelAdd(5);return `The organist left. The groom's side left. The bride had the best day of her life. ${m}.`}],
 ['Object',s=>{cine('e12_wed2');add('clout',9);add('rep',-3);add('mood',-3);return 'You don\'t know why you did it. It was quiet, and there was a gap. They got married anyway. You\'re blocked by a caterer.'}]]},
{id:'e12_eul',w:3,once:1,c:s=>free(s)&&s.fans>=3000&&s.months>=10,cine:'e12_eul',t:'First name on the list',x:()=>'Mr. Cole let you record in his garage for free when nobody else would. His wife is asking if you\'d say a few words.',ch:[
 ['Say a few words',s=>{cine('e12_eul2');add('rep',8);add('mood',-3);add('skill',3);return 'You went over time. He never cared about that.'}],
 ['Pay for the garage to stay open ($15,000)',s=>{s.money-=15000;add('rep',12);add('mood',6);add('prod',3);buzz(8);return 'It\'s still free. There\'s a new list on the wall. The first name on it is a girl who\'s eleven and very good.'},R.money(15000)],
 ['Play the song he hated',s=>{add('mood',8);add('rep',4);return 'The terrible one. The first one. His whole family knew it. He\'d been playing it for people for years.'}]]},
{id:'e12_wax',w:2,once:1,c:s=>free(s)&&s.fans>=60000,cine:'e12_wax',t:'Several of them were of you',x:()=>'You\'re in a wax museum. That\'s supposed to be you. The hands are good.',ch:[
 ['Switch places with it for a day',s=>{add('clout',11);const g=gain(1500,.04);return `You stood still for three hours. Then you sneezed. Forty people screamed, one proposed. +${g} fans.`},R.energy(1)],
 ['Buy it ($9,000)',s=>{s.money-=9000;add('mood',8);return 'It\'s in your hallway. You\'ve called the police on it twice.'},R.money(9000)],
 ['Tell them it\'s perfect',s=>{add('rep',4);return 'She cried. She\'d been up for six days on the ears. You went back and looked at the ears. They\'re good ears.'}]]},
{id:'e12_clone',w:3,cd:40,c:s=>free(s)&&s.fans>=20000&&hs().length>=2,cine:'e12_clone',t:'A return to form',x:()=>'A computer made a song with your voice. It has 3.1 million plays. Everybody thinks it\'s your best work in years.',ch:[
 ['Steal it back: record it yourself, better',s=>{const g=makeSong({t:pk(['NOT ME','RETURN TO FORM','BABY (HUMAN VERSION)'])});g.q=clamp(g.q+12,5,99);add('rep',5);return `You sang it with a cold, on purpose. No machine gets a cold. "${g.t}" is in the vault. Grade ${grade(g.q)}.`},R.skill(55)],
 ['Say it was you',s=>{const g=gain(2000,.05);add('clout',8);if(chance(.45)){window.cancelAdd&&cancelAdd(10);add('rep',-9);return `+${g} fans. Then a nineteen-year-old in Leeds posted the file with a timestamp and a photo of his cat.`}return `+${g} fans. You've had to learn it. You have to do it at every show now, forever.`}],
 ['Get it taken down',s=>{add('rep',3);add('hype',-3);return 'Gone by noon. People are mad at you for taking down your song, which wasn\'t yours.'}]]},
{id:'e12_cello',w:3,once:1,c:s=>free(s)&&s.home!=='mansion',cine:'e12_cello',t:'Eleven cents flat',x:()=>'Your neighbor isn\'t mad about the noise. Your neighbor is mad about the tuning.',ch:[
 ['Hand over the laptop',s=>{add('prod',6);const g=makeSong({t:pk(['ELEVEN CENTS','STRINGS','APARTMENT 4B'])});g.q=clamp(g.q+10,5,99);return `Four minutes with the 808. Then the cello came down the hall in slippers. "${g.t}" is in the vault. Grade ${grade(g.q)}.`}],
 ['"It\'s supposed to be flat."',s=>{add('rep',2);add('mood',3);return 'You held eye contact for a long time. Neither of you won. It\'s still flat. It\'s a style now.'}],
 ['Turn it up',s=>{add('heat',4);add('mood',5);add('hype',2);return 'At six in the morning you learned how loud a cello is through a wall.'}]]},
{id:'e12_key',w:3,once:1,c:s=>free(s)&&(s.fans>=90000||(window.cityBuzz&&cityBuzz(s.city)>=75)),cine:'e12_key',t:'Key to the city',x:s=>`${esc(s.city)} is giving you the key to the city. It's made of painted wood. It's bigger than your leg.`,ch:[
 ['Ask for something real instead: a free studio for kids',s=>{ach('e12_key');add('rep',14);buzz(16);return 'You said it into the microphone, with the cameras on, so they couldn\'t say no. It opens in the fall. It\'s got your name on it, spelled right.'},R.rep(45)],
 ['Take the key and say thank you',s=>{ach('e12_key');add('clout',8);add('rep',4);buzz(10);const g=gain(800,.02);return `You tried it on four doors on the way out. +${g} fans.`}],
 ['Bring up the loitering ticket',s=>{ach('e12_key');add('rep',6);add('clout',6);add('heat',-10);return '"It was forty dollars," you said. The mayor paid it, in cash, on the podium. The cop who wrote it asked for a photo.'}]]},
{id:'e12_holo',w:2,once:1,c:s=>free(s)&&s.fans>=250000,cine:'e12_holo',t:'It never gets sick',x:()=>'They want to send a hologram of you on tour. You\'re alive. You\'re right there.',ch:[
 ['Take the money',s=>{const m=pay(180000+s.fans*.08);add('rep',-9);add('mood',-6);return `${m}. You went to see it in Tulsa. It was good. A woman next to you was crying. You didn't know what to say to her.`}],
 ['Tour with it. Battle it',s=>{const m=pay(60000+s.fans*.05);add('clout',12);add('rep',5);return `Every night it does your old songs and every night you beat it. ${m}. In Denver you lost. You still think about Denver.`},R.skill(65)],
 ['Unplug it',s=>{add('rep',8);add('mood',6);return 'You pulled the cord out yourself. The little you looked right at you before it went. They said it can\'t do that.'}]]},
{id:'e12_sign',w:3,cd:50,c:s=>free(s)&&s.fans>=12000,cine:'e12_sign',t:'She did the 808',x:()=>'Your show\'s sign language interpreter is getting a bigger reaction than you are. She deserves it.',ch:[
 ['Bring her to center stage',s=>{cine('e12_sign2');add('rep',10);add('clout',6);const g=gain(700,.045);return `She's on every date now, and she gets the last bow. +${g} fans, a lot of them people who'd never been to a show that was for them.`}],
 ['Ask her to teach you the hook',s=>{add('rep',6);add('skill',1);add('mood',5);return 'It took you a week. You did it wrong the first night and told three thousand people you love soup. They signed it back.'},R.energy(1)],
 ['Turn up the pyro',s=>{add('health',-4);add('clout',2);return 'She signed "fire." She signed it so well that it got a bigger cheer than the fire.'}]]},
{id:'e12_wrong',w:3,once:1,c:s=>free(s)&&s.fans>=2500,cine:'e12_wrong',t:'Two girlfriends and a jet ski',x:()=>'The DJ played the wrong file. It\'s the first song you ever made. You were fourteen. The whole room can hear it.',ch:[
 ['Do it. Every word',s=>{cine('e12_wrong2');ach('e12_wrong');add('rep',8);add('clout',7);const g=gain(500,.04);return `They made you do it twice. There's a petition for the jet ski. +${g} fans.`}],
 ['Blame the DJ',s=>{add('rep',-3);add('hype',5);return '"That\'s my little cousin," you said. The song says your name four times.'}],
 ['Stop the show and tell them about it',s=>{add('rep',5);add('mood',7);return 'You told them about the closet and the sock over the mic. You could hear people putting their phones down.'}]]},
{id:'e12_class',w:3,once:1,c:s=>free(s)&&s.fans>=25000,cine:'e12_class',t:'LIT 340',x:()=>'A college is teaching a class on your lyrics. The professor has it all wrong. The students are writing it down.',ch:[
 ['Agree with everything. Add the sea',s=>{add('rep',6);add('clout',6);return '"The car," you said, "is my father." Somebody dropped a pen. There\'s going to be a book.'}],
 ['Tell them it was a car',s=>{add('rep',4);add('mood',5);return '"It\'s a car noise." The room was silent. Then a kid in the back raised her hand: "But why did you need it to be a car?" You\'ve been thinking about that for a month.'}],
 ['Take the final',s=>{if(chance(.4)){add('skill',4);return 'B minus. He said your reading was "a bit literal."'}add('skill',2);add('clout',5);return 'You failed a class about yourself. You framed it.'},R.energy(1)]]},
{id:'e12_scalp',w:3,cd:30,c:s=>free(s)&&s.fans>=10000,cine:'e12_scalp',t:'Who needs tickets',x:()=>'A fan sold their bed to pay a scalper $900 for your show. The scalper is standing right there. He\'s trying to sell you one.',ch:[
 ['Buy every ticket he has and hand them down the line ($4,000)',s=>{s.money-=4000;add('rep',9);add('mood',7);const g=gain(300,.02);return `Thirty-one tickets. He threw in his jacket. +${g} fans, and somebody bought that kid a bed.`},R.money(4000)],
 ['Walk the whole line in through the side door',s=>{add('rep',10);add('heat',7);add('hype',9);return 'The fire marshal had a word with you. The word was four hundred. It was the best show you\'ve ever done.'}],
 ['Go live with him. Ask him his name',s=>{add('clout',7);add('rep',4);return 'He said "Gary" before he could stop himself. Eleven thousand people said hi to Gary. Gary gave the money back.'},LV]]},
{id:'e12_baby',w:3,once:1,c:s=>free(s)&&hs().length>=3,pre:()=>({g:worst()}),cine:'e12_baby',t:'Which one?',x:(s,c)=>`A couple named their daughter after "${esc(c.g.t)}." It's the worst song you've ever put out. She has very big eyes.`,ch:[
 ['Go back and make the song deserve it',(s,c)=>{c.g.q=clamp(c.g.q+22,5,92);c.g.boost=(c.g.boost||1)*1.5;add('rep',4);return `You redid the whole thing in one night. "${esc(c.g.t)}" is a ${grade(c.g.q)} now. She'll never know how close it was.`},R.energy(1)],
 ['Hold the baby. Say nothing',s=>{add('mood',9);add('rep',4);return 'She grabbed your chain and wouldn\'t let go. You stood there for twenty minutes. You missed your flight.'}],
 ['Ask if there\'s still time to change it',s=>{add('rep',-4);add('clout',5);return 'There was not still time to change it.'}]]},
{id:'e12_momlive',w:4,cd:40,c:s=>free(s)&&s.fans>=1500&&s.rel.mom&&rel('mom')>=20,cine:'e12_momlive',t:'She has a list',x:()=>'Your mom has been live on your account for two hours, arguing with your haters one at a time. She\'s undefeated.',ch:[
 ['Sit down and take the next one together',s=>{relAdd('mom',8);LIVE.start('troll',{big:1.6,m:62,easy:1});return ''},LV],
 ['Get her some water and let her cook',s=>{relAdd('mom',10);add('rep',6);const g=gain(400,.04);return `She went for five hours. WetSocks apologized. WetSocks is coming to dinner. +${g} fans.`}],
 ['Take the phone',s=>{relAdd('mom',-9);add('rep',-3);add('clout',4);return '"I was WINNING," she said. You have more followers than ever and they all want to know where she is.'}]]},
{id:'e12_call',w:5,cd:10,c:s=>free(s)&&s.fans>=600&&(s.rivals||[]).some(r=>!r.boss)&&window.LIVE&&!LIVE.locked(),pre:s=>({r:rv(s)}),cine:'e12_call',t:'There\'s a whiteboard',x:(s,c)=>`${esc(c.r.n)} is live right now, going through everything that's wrong with you, with a marker.`,ch:[
 ['Join the live',(s,c)=>{LIVE.start(c.r.id,{big:1.5});return ''}],
 ['Send one pizza to the address in the background',(s,c)=>{s.money-=Math.min(s.money,25);add('clout',7);relAdd(c.r.id,-4);return `It arrived on camera. Pineapple. ${esc(c.r.n)} said "who sent this" and then, quieter, "...how did they know."`}],
 ['Go to sleep',(s,c)=>{add('mood',4);add('rep',2);add('hype',-2);return `They talked to nobody for three hours and misspelled your name in marker. You slept great.`}]]},
{id:'e12_panel',w:3,cd:36,c:s=>free(s)&&s.fans>=15000&&window.LIVE&&!LIVE.locked(),cine:'e12_panel',t:'Is rap okay?',x:()=>'It\'s not an interview. It\'s a debate, on TV, against the critic who said you sound like a dryer.',ch:[
 ['Debate him',s=>{LIVE.start('needle',{big:1.8});return ''}],
 ['Bring out a dryer',s=>{add('clout',10);const g=gain(600,.03);return `You'd planned it for weeks. You turned it on and did a verse over it. It was in key. +${g} fans. He clapped, once.`},R.prod(45)],
 ['Agree with him about everything',s=>{add('rep',4);add('mood',3);return 'He had nine more points and nowhere to put them. The host went to commercial early.'}]]},
{id:'e12_sleep',w:3,cd:50,c:s=>free(s)&&s.fans>=3000,cine:'e12_sleep',t:'Ninety thousand people watched you sleep',x:()=>'You fell asleep on live and said the name of your next album out loud. Nobody can un-hear it.',ch:[
 ['Keep the name',s=>{add('hype',16);const g=gain(300,.03);return `It was "Soup Weather." It's called "Soup Weather" now. +${g} fans.`}],
 ['Go live again. Tell them what it was about',s=>{add('clout',5);add('rep',4);add('mood',4);return 'There was a lake, and your teeth were small. Six people had the same dream. You made a group chat.'},LV],
 ['Sell eight hours of it as an album',s=>{const m=pay(2500+s.fans*.06);add('clout',6);return `"Eight Hours." It's just you breathing. ${m}. It's the only thing you've made that your aunt likes.`}]]},
{id:'e12_expod',w:3,cd:30,c:s=>free(s)&&s.age>=18&&!!s.flags.exN&&s.fans>=3000,cine:'e12_expod',t:'The rotisserie chicken',x:s=>`${esc(s.flags.exN)} is telling your whole relationship to a podcast. You just walked in on it. There's a mic for you.`,ch:[
 ['Sit down. Tell your side',s=>{LIVE.start('ex',{big:1.4});return ''},LV],
 ['Explain the chicken',s=>{add('clout',7);add('rep',3);add('mood',2);return '"My dog had died. It was the only thing open." Nobody talked for a second. Then your ex passed you the water.'}],
 ['Leave the hard drive and go',s=>{add('rep',3);add('mood',-4);return 'You could hear them laughing down the stairs. Then you heard one of them say, "No, he was good, though."'}]]},
{id:'e12_shirt',w:4,cd:40,c:s=>free(s)&&s.onlive&&(s.onlive.l+s.onlive.w)>=2,pre:()=>({q:pk(BADQ)}),cine:'e12_shirt',t:'You\'d be a large',x:(s,c)=>`Somebody's selling shirts with a thing you yelled on live: "${esc(c.q)}." You don't remember saying it. It sounds like you.`,ch:[
 ['Sell the official one',s=>{const m=pay(4000+s.fans*.09);add('clout',4);return `${m}. Your grandmother has two.`}],
 ['Buy the whole rack ($800)',s=>{s.money-=800;add('mood',5);add('rep',3);return 'You gave them out at a bus stop. For a week the whole route looked like a movement.'},R.money(800)],
 ['Sample it',s=>{const g=makeSong({t:pk(['INSIDE HAT','FAMILY PLAN','THREE MOODS'])});g.q=clamp(g.q+7,5,99);return `You put it through a pitch shifter. "${g.t}" is in the vault. Grade ${grade(g.q)}.`},R.prod(35)]]},
{id:'e12_rem',w:7,cd:14,c:s=>free(s)&&s.onlive&&s.onlive.last&&!s.onlive.last.win&&s.months-s.onlive.last.m<=4&&s.onlive.last.id!=='mom'&&window.LIVE&&!LIVE.locked(),pre:s=>({n:s.onlive.last.n,id:s.onlive.last.id}),cine:'e12_rem',t:'They\'re doing your face',x:(s,c)=>`The clip of you losing to ${esc(c.n)} is a dance now. It's everywhere. It's good.`,ch:[
 ['Call them back. Rematch',(s,c)=>{LIVE.start(c.id,{big:1.7});return ''}],
 ['Learn the dance. Post it',s=>{add('clout',9);add('mood',5);const g=gain(300,.03);return `You're not even the best one at it. +${g} fans. The clip is yours now.`},R.energy(1)],
 ['Leave the club',s=>{add('mood',-5);return 'The guy at the coat check did the face when he gave you your coat.'}]]},
{id:'e12_van',w:3,once:1,c:s=>free(s)&&s.fans>=4000,cine:'e12_van',t:'Through the wall',x:()=>'A kid took three buses to your show and couldn\'t get in. He listened to it through a wall. He\'s not even upset.',ch:[
 ['Do the whole set again, right here',s=>{cine('e12_van2');add('rep',9);add('mood',14);s.energy=Math.max(0,s.energy-1);return 'Nobody filmed it. Nobody knows. You know.'},R.energy(1)],
 ['Give him the set list and a ride home',s=>{add('rep',5);add('mood',8);return 'His grandmother opened the door with a bat. Then she saw the set list. Then there was soup.'}],
 ['Put his name on the list for life',s=>{add('rep',6);add('mood',6);return 'You wrote it on the wall by the door where the promoter can\'t miss it. He\'s been to four shows. He brings his own earplugs.'}]]},
{id:'e12_pigeon',w:2,cd:36,c:s=>free(s)&&s.fans>=70000,cine:'e12_pigeon',t:'He asked for the other guy',x:()=>'You\'re the surprise at a billionaire\'s kid\'s birthday. The kid wanted somebody else. You\'ve already cashed the check.',ch:[
 ['Win him over',s=>{const m=pay(45000);add('clout',5);return `It took six songs and a skateboard. At the end he said "that was mid" with tears in his eyes. ${m}.`},R.skill(60)],
 ['Go sit with him and ask what he likes',s=>{const m=pay(45000);add('rep',6);add('mood',7);return `Trains. He likes trains. You did forty minutes on trains. ${m}. His mother didn't know about the trains.`}],
 ['Take the check and the flowers',s=>{const m=pay(45000);add('rep',-3);return `${m} and nine hundred orchids. Your apartment smelled like a funeral for a month.`}]]},
{id:'e12_night',w:3,cd:40,c:s=>free(s)&&s.fans>=6000,cine:'e12_night',t:'Room six',x:()=>'You\'re at a children\'s hospital after hours. No cameras. Room six wants a song about a dinosaur, and he has notes.',ch:[
 ['Write it on the spot',s=>{add('mood',14);add('skill',3);add('rep',3);return 'It\'s about an ankylosaurus who can\'t find his keys. He made you change the ending twice. The new ending is better.'}],
 ['Come back every month',s=>{s.flags.roomsix=1;add('mood',10);add('rep',5);return 'You never posted about it. A nurse told somebody, and they told somebody, and nobody ever posted about it either.'},R.energy(1)],
 ['Pay for the music room ($20,000)',s=>{s.money-=20000;add('rep',8);add('mood',10);return 'There\'s a drum kit in there now. The night shift has some feelings about the drum kit.'},R.money(20000)]]},
// the leak, in three parts
{id:'e12_mole1',w:4,once:1,c:s=>free(s)&&s.fans>=9000&&!s.flags.mole,cine:'e12_mole1',t:'Somebody\'s talking',x:()=>'A gossip page keeps posting things only your people know. Three of them were in the room: <b>Paige</b>, your assistant. <b>Dolo</b>, your camera guy. <b>Juke</b>, your cousin.',ch:[
 ['Set a trap',s=>{const t=shuf([0,1,2,3,4,5]);s.flags.mole={st:1,at:s.months+1,who:pk(MK),tell:{paige:t[0],dolo:t[1],juke:t[2]},out:[]};return 'Three people. Three different lies. Whichever one shows up on that page tells you who\'s been selling you.'}],
 ['Ask them straight, and believe them',s=>{s.flags.mole={st:9};add('mood',-4);add('rep',2);const f=Math.round(s.fans*.01);add('fans',-f);return `They all swore. The page posted that you asked. ${fmt(f)} people left over what came out next, and then it stopped, all by itself. You never found out.`}]]},
{id:'e12_mole2',w:70,c:s=>free(s)&&ml()&&ml().st===1&&s.months>=ml().at,cine:'e12_mole2',t:'Three secrets',x:()=>'You told each of them something nobody would ever make up. Keep it straight in your head: who heard what?',ch:[
 ['I\'ve got it',s=>{s.flags.mole.st=2;s.flags.mole.at=s.months+1;return 'Now it\'s just a matter of which one of you turns out to be interesting.'}],
 ['Go over it one more time',s=>{const m=s.flags.mole;m.st=2;m.at=s.months+1;return MK.map(k=>`<b>${MOLE[k][0]}</b> thinks ${LIES[m.tell[k]][0]}.`).join('<br>')+'<br>Don\'t write it down. That\'s how this started.'}]]},
{id:'e12_mole3',w:70,c:s=>free(s)&&ml()&&ml().st===2&&s.months>=ml().at,t:'The Drip Line',x:()=>{const m=ml();return `<p>It's up. Forty thousand shares.</p><div class="drip"><small>THE DRIP LINE · EXCLUSIVE</small><b>${LIES[m.tell[m.who]][1]}</b></div><p>Only one person heard that from you.</p>`},ch:MK.map(k=>[`It was ${MOLE[k][0]}`,s=>{const m=s.flags.mole;if(k===m.who){cine('e12_mole3',{k});m.st=3;m.at=s.months;ach('e12_mole');setTimeout(()=>0,0);enqueue(()=>moleEnd(k));return ''}cine('e12_mole4',{k});m.st=9;add('rep',-5);add('mood',-12);const f=Math.round(s.fans*.012);add('fans',-f);return `It wasn't ${MOLE[k][0]}. ${MOLE[k][0]} never told anybody anything. It was ${MOLE[m.who][0]}, who sent flowers, and then sold the flowers story. You lost two people and ${fmt(f)} fans.`}])}
];
async function moleEnd(k){const n=MOLE[k][0],i=await popup({tag:'The leak',title:`It was ${n}`,text:`<p>${n} can't look at you. You could end this a few different ways.</p>`,choices:[['Forgive it','They\'ll never do it again'],['Keep '+n+' close and feed the page lies','Free hype, every month'],['Let them go','Quietly'],['Make it public, on live','Chat will want this']]});let t='';
  if(i===0){add('rep',6);add('mood',8);S.energy+=1;S.flags.mole.loyal=k;t=`You split the pancakes. ${n} hasn't missed a day since. They carry your phone like it's an egg.`}
  else if(i===1){S.flags.mole.feed=k;add('hype',10);t='So far this week you\'re buying a lighthouse, you\'re allergic to Tuesdays, and Doug is out of prison.'}
  else if(i===2){add('mood',-5);add('rep',3);const f=gain(150,.01);t=`You paid out the month and shook hands. You didn't tell anyone why. It got around anyway, and it made you look good. +${f} fans.`}
  else{add('clout',9);add('rep',-4);add('hype',12);const g=gain(500,.035);t=`You read the messages out loud for an hour. It was a huge night. +${g} fans. You drove home with the radio off.`}
  log(`The leak was <b>${n}</b>.`,'big');render();await popup({tag:'Outcome',title:'The leak',text:t,choices:['Continue'],sfx:'tab'});render();save()}
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S||S.dead||S.jail>0)return;const f=S.flags;if(f.mole&&f.mole.feed){add('hype',4);if(S.months%4===0)log(pk(['THE DRIP LINE says you bought a lighthouse. You did not buy a lighthouse.','THE DRIP LINE says Doug is out of prison. Doug isn\'t real.','THE DRIP LINE says you only eat things that are beige.','THE DRIP LINE has an exclusive about your "moon phase." You don\'t have one.']),'')}if(f.pigeon)add('mood',1);if(f.roomsix)add('mood',2)};
EVENTS.push(...EV);window.EV12=EV;
})();
