// UNDAGROUND · CAMERA POSES (v11.5) — four full setups for the phone camera: the pose, what's in your hands,
// the place, and where the lens sits. Every prop is generic and every mark is a microphone.
'use strict';
const SHOTS={};
(()=>{
if(!window.G3&&typeof G3==='undefined')return;
const K=G3.kit,Q=typeof MO!=='undefined'&&MO.kit;if(!K||!Q)return;
const {SCENES,mk,amb,pl,dl,add,BX,CY,CN,SPH,M,E,tex,softTex,rr,pk}=K,{arm,fing,HOLD,PROP,ARM,LEG,nz}=Q,T=THREE,S=Math.sin,PI=Math.PI;
const V=(x,y,z)=>new T.Vector3(x,y,z),grp=(p,x,y,z)=>{const g=new T.Group();g.position.set(x||0,y||0,z||0);if(p)p.add(g);return g};
const gloss={shininess:130,specular:0x999999},satin={shininess:70,specular:0x4a4a50};

// ---------- props ----------
// built with the barrel along +z and the sights up +y; the hand closes around the origin
function pistol(o){o=o||{};const g=new T.Group(),bk=M('#17171a',satin),sl=M(o.slide||'#1c1c20',o.slide?gloss:satin),dk=M('#070708'),st=M('#8d9198',gloss);
  add(g,BX(.027,.031,.19),sl,0,.043,.052);add(g,BX(.0255,.02,.158),bk,0,.018,.058);
  for(const s of[-1,1])for(let i=0;i<6;i++)add(g,BX(.0012,.024,.0032),dk,s*.0138,.044,-.034+i*.0075);
  add(g,BX(.0012,.013,.04),st,.0138,.0505,.045);add(g,BX(.004,.006,.006),dk,0,.061,.138);add(g,BX(.018,.007,.007),dk,0,.061,-.036);
  const mz=add(g,CY(.0085,.0085,.012,8),st,0,.043,.146);mz.rotation.x=PI/2;const ho=add(g,CY(.0055,.0055,.002,8),dk,0,.043,.1525);ho.rotation.x=PI/2;
  const gr=grp(g,0,.012,-.012);gr.rotation.x=.3;add(gr,BX(.029,.1,.047),bk,0,-.045,0);for(const s of[-1,1])for(let i=0;i<7;i++)add(gr,BX(.001,.0035,.034),dk,s*.0147,-.018-i*.0095,0);
  if(o.ext){add(gr,BX(.021,.17,.036),bk,0,-.17,.001);for(let i=0;i<5;i++)add(gr,BX(.0225,.003,.037),dk,0,-.115-i*.026,.001);add(gr,BX(.027,.014,.044),bk,0,-.258,.002)}else add(gr,BX(.03,.011,.05),bk,0,-.1,.002);
  const tg=add(g,new T.TorusGeometry(.021,.0032,6,16),bk,0,-.008,.038);tg.rotation.y=PI/2;tg.scale.set(1.15,.95,1);add(g,BX(.005,.022,.006),dk,0,-.004,.034).rotation.x=-.25;
  if(o.rail){add(g,BX(.025,.026,.06),bk,0,-.006,.112);for(const [y,z] of[[-.002,.094],[-.002,.11],[-.011,.102]])for(const s of[-1,1]){const c=add(g,CY(.0042,.0042,.002,6),M('#c9a24a',gloss),s*.0132,y,z);c.rotation.z=PI/2}
    const l=add(g,CY(.0095,.0095,.012,10),o.lens||st,0,-.006,.146);l.rotation.x=PI/2}
  g.scale.setScalar(o.k||1.18);return g}
// short carbine, leaned on things
function carbine(){const g=new T.Group(),bk=M('#121214',satin),d2=M('#1d1d21',satin);
  add(g,BX(.045,.075,.24),bk,0,0,0);add(g,BX(.042,.048,.3),d2,0,.008,.27);for(let i=0;i<7;i++)for(const s of[-1,1])add(g,BX(.002,.016,.022),M('#050506'),s*.0215,.008,.16+i*.036);
  const b=add(g,CY(.009,.009,.2,8),bk,0,.01,.51);b.rotation.x=PI/2;const f=add(g,CY(.014,.014,.05,8),bk,0,.01,.62);f.rotation.x=PI/2;
  add(g,BX(.02,.014,.5),bk,0,.045,.12);add(g,BX(.012,.045,.012),bk,0,.07,.4);add(g,BX(.016,.04,.03),bk,0,.07,-.06);
  const t=add(g,CY(.015,.015,.18,8),bk,0,.0,-.2);t.rotation.x=PI/2;add(g,BX(.038,.11,.13),d2,0,-.02,-.3);add(g,BX(.034,.03,.12),d2,0,.0,-.24);
  const gr=add(g,BX(.032,.1,.04),d2,0,-.075,-.08);gr.rotation.x=.35;for(let i=0;i<3;i++){const m=add(g,BX(.027,.07,.055),d2,0,-.07-i*.058,.075+i*.014);m.rotation.x=-.12-i*.14}
  return g}
const micArt=(x,cx,cy,k,a,c)=>{x.save();x.translate(cx,cy);x.rotate(a||0);x.scale(k,k);x.fillStyle=c;x.beginPath();x.arc(0,-9,6.4,0,7);x.fill();x.fillRect(-5.2,-3.6,10.4,2.6);x.beginPath();x.moveTo(-3.8,-.2);x.lineTo(3.8,-.2);x.lineTo(2.2,17);x.lineTo(-2.2,17);x.closePath();x.fill();x.restore()};
const billT=()=>tex(96,42,x=>{x.fillStyle='#c6c9ae';x.fillRect(0,0,96,42);x.strokeStyle='#6f8463';x.lineWidth=1.6;x.strokeRect(2.5,2.5,91,37);x.lineWidth=.5;x.strokeRect(5,5,86,32);x.fillStyle='#b9c4a2';x.beginPath();x.ellipse(48,21,13,15,0,0,7);x.fill();x.lineWidth=1;x.stroke();micArt(x,48,18,.72,.35,'#33452f');
  x.fillStyle='#3f5a3a';x.font='bold 11px serif';x.textAlign='center';for(const [a,b] of[[13,14],[83,14],[13,37],[83,37]])x.fillText('20',a,b);x.fillStyle='rgba(63,90,58,.55)';for(let i=0;i<4;i++){x.fillRect(22,14+i*4,11,1);x.fillRect(63,14+i*4,11,1)}x.fillStyle='#2f7a45';x.beginPath();x.arc(70,29,4.2,0,7);x.fill()});
// a prop can place itself in the character's own space: b is the bone it hangs on
const _m=new T.Matrix4(),_i=new T.Matrix4(),_p=new T.Vector3(),_q=new T.Quaternion(),_s=new T.Vector3(),_x=new T.Vector3(),_y=new T.Vector3(),_z=new T.Vector3();
function place(o,R,b,pos,fw,up){const k=o.userData.k||1;_z.copy(fw).normalize();_y.copy(up).addScaledVector(_z,-up.dot(_z)).normalize();_x.crossVectors(_y,_z);_m.makeBasis(_x,_y,_z).setPosition(pos);_i.copy(R.mW[b]).invert();_m.premultiply(_i);_m.decompose(o.position,o.quaternion,_s);o.scale.setScalar(k)}
const palm=(R,b,x,y,z,out)=>(out||V()).set(x,y,z).applyMatrix4(R.mW[b]);

// the laser: a hot thread at the gun that opens into a wide green bar by the time it reaches the lens
const addM=(c,o,ma)=>{const m=E(c,{transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});if(ma)m.map=ma;return m};
function beam(L){const g=new T.Group(),c=(a,b,cl,o,l0,l1)=>{const q=new T.CylinderGeometry(b,a,l1-l0,18,1,true);q.rotateX(PI/2);q.translate(0,0,(l0+l1)/2);const m=new T.Mesh(q,addM(cl,o));m.renderOrder=5;m.castShadow=m.receiveShadow=false;g.add(m);return m};
  const so=c(.004,.052,'#0f7a06',.92,0,L);so.material.blending=T.NormalBlending;c(.008,.07,'#12a008',.16,0,L);c(.0026,.008,'#58c8ff',.7,0,L*.2);c(.008,.0004,'#58c8ff',.7,L*.2,L*.55);
  const sp=(k,cl,o)=>{const m=new T.Sprite(new T.SpriteMaterial({map:softTex('dot'),color:cl,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false}));m.scale.setScalar(k);m.renderOrder=6;g.add(m);return m};sp(.42,'#1cff10',.5);sp(.16,'#5cff3a',.9);sp(.05,'#f2fff0',1);return g}

PROP.pzlaser=()=>{const g=pistol({rail:1,lens:E('#7dff5a')});g.userData.k=1.18;const b=beam(2.1);b.position.set(0,-.006,.153);g.add(b);const aim=V(.16,.35,1.72),p=V(),u=V();
  g.userData.tick=(o,R)=>{palm(R,'haL',.03,-.075,.03,p);place(o,R,'haL',p,_s.copy(aim).sub(p).clone(),u.set(0,1,0))};
  const c=cig(1);return ['haL',g,'haR',c]};
function cig(thin){const g=new T.Group(),r=thin?.0042:.0095,l=thin?.085:.13;const b=add(g,CY(r,r*(thin?1:.8),l,8),M(thin?'#efeae0':'#5a3418',{shininess:18}),0,0,0);b.rotation.x=PI/2;if(!thin)for(let i=0;i<4;i++){const w=add(g,CY(r*1.05,r*1.05,.002,8),M('#43240e'),0,0,-.04+i*.024);w.rotation.x=PI/2;w.rotation.z=.4}
  const t=add(g,CY(r*.95,r*.95,.008,8),E(thin?'#ff6a2a':'#b8482a'),0,0,l/2+.003);t.rotation.x=PI/2;if(thin){const f=add(g,CY(r*1.03,r*1.03,.024,8),M('#c98a4a'),0,0,-l/2+.01);f.rotation.x=PI/2;g.position.set(-.012,-.135,.006);g.rotation.set(.2,-.5,0)}return g}
PROP.pzcash=()=>{const g=new T.Group(),m=M('#ffffff',{map:billT(),shininess:12,side:T.DoubleSide,det:0}),n=34,W=.172,H=.075;
  for(let L=0;L<2;L++)for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*(L?4.5:4.2)+(L?.05:0),h=grp(g,0,0,-L*.02-i*.0011);h.rotation.z=-a;const q=new T.PlaneGeometry(W,H,6,1),p=q.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,Math.pow(Math.abs(p.getX(j)/W),2)*.012);q.computeVertexNormals();q.rotateZ(PI/2);const b=add(h,q,m,.006*S(i*2.1),W/2-.012+.006*S(i*3.7+L),0);b.rotation.z=.05*S(i*5.3);b.rotation.y=.16}
  const a=V(),b=V(),u=V(),f=V();g.userData.k=1.32;g.userData.tick=(o,R)=>{palm(R,'haL',.02,-.085,0,a);palm(R,'haR',-.02,-.085,0,b);a.add(b).multiplyScalar(.5);const mm=R.mW.head.elements;f.set(0,.3,1).normalize();u.set(0,1,-.3);a.y+=.03;a.z-=.03;place(o,R,'haL',a,f,u)};return ['haL',g]};
PROP.pzback=()=>{const g=pistol({slide:'#a9adb4',ext:1,rail:1,lens:M('#15151a',gloss)});g.userData.k=1.3;const p=V(),f=V(),u=V();
  // flat across the face, upside down: barrel past the ear, the long magazine up past the hat (picture axes turned into the body's own)
  g.userData.tick=(o,R,s)=>{const r=s.c.rotation.y,c=Math.cos(r),n=S(r);palm(R,'haR',-.03,-.06,.02,p);const a=.33;f.set(Math.cos(a)*c,S(a),Math.cos(a)*n);u.set(S(a)*c,-Math.cos(a),S(a)*n);place(o,R,'haR',p,f,u)};
  const cg=cig(0);cg.position.set(.022,-.1,.03);cg.rotation.set(1.25,.35,0);return ['haR',g,'haL',cg]};

// ---------- poses ----------
const br=(s,k)=>S(s.t*1.5)*(k||.005);
Object.assign(MO.MODES,{
  // one hand up with the laser, the other hanging with a smoke
  pzlaser(p,s){p.plant=1;s.camLook=1;HOLD.loose(p,s);p.ax=.035;p.bx=.04;p.aw=.16;p.bw=.26;p.bz=.05;p.az=-.03;p.px=.014;p.hz=.03;p.sz=-.03;p.hy=.06;p.sx+=.03;p.cx+=.05;p.cy=-.05;p.nx+=.05;p.nz-=.05;
    arm(p,0,.16,1.2+br(s),.27,.72,.12,.0,-.1,1);fing(p,0,.55,.95,1.05,.55);arm(p,1,.262,.835,.05,.5,.35,.1,0,1);fing(p,1,.22,.3,.55,.3);p.lid+=.05;p.smi-=.1;s.prop='pzlaser'},
  // leaned back on the steps, both hands out like finger guns
  pzstairs(p,s){p.free=1;s.camLook=1;p.py=-.46;p.hx=-.12;p.hy=.12;p.sx=.02;p.sy=-.2;p.cx=.1;p.cy=-.24;p.cz=.02;p.sz=.02;p.nx+=.06;p.nz+=.01;
    p.ax=-.03;p.az=.63;p.aw=.16;p.ak=-.05;p.bx=-.02;p.bz=.5;p.bw=.3;p.bk=.02;p.ap=.1;
    arm(p,0,.27,1.42+br(s),.5,.9,.7,-.15,.05,1);fing(p,0,.1,1.25,1.35,-.25);arm(p,1,.36,1.48+br(s,.004),.5,.75,-.5,-.2,.05,1);fing(p,1,.04,.95,1.15,-.35);p.lid+=.1;p.smi-=.12},
  // folded over in the car door, a whole fan of bills where the face should be
  pzcash(p,s){p.free=1;s.nol=1;p.gz=0;p.py=-.36;p.hx=.1;p.sx=.17;p.cx=.15;p.nx=.06+br(s,.01);for(const l of LEG){p[l.x]=.025;p[l.w]=.14;p[l.k]=.02}p.az=.58;p.bz=.64;p.bx=.05;
    for(let i=0;i<2;i++){arm(p,i,.045,1.67,.32,.12,-1.5,.1,.25,1);fing(p,i,.12,.1,.16,.2)}p.lg=p.rg=.1;s.prop='pzcash'},
  // slouched in the back seat, one hand over the face with the piece, cigar on the knee
  pzback(p,s){p.free=1;s.nol=1;p.gz=0;p.py=-.45;p.hx=-.16;p.sx=.1;p.cx=.16;p.nx=.3+br(s,.01);p.ny=.32;p.nz=.05;p.ax=.07;p.bx=.1;p.az=.5;p.bz=.4;p.aw=.2;p.bw=.35;p.bk=.18;p.ak=.05;
    arm(p,1,.13,1.715,.22,.12,-1.2,.05,.0,2);fing(p,1,.1,.08,.12,.35);arm(p,0,.02,.8+br(s),.4,.75,.55,.2,0,0);fing(p,0,.55,.6,.75,.45);s.prop='pzback'}
});

// ---------- places ----------
const plank=(c,n)=>tex(64,64,x=>{x.fillStyle=c;x.fillRect(0,0,64,64);for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)';x.fillRect(rr(0,64),rr(0,64),rr(3,14),.5)}},n);
const speck=(base,cols,n,rep,sz)=>tex(128,128,x=>{x.fillStyle=base;x.fillRect(0,0,128,128);for(let i=0;i<n;i++){x.fillStyle=pk(cols);x.globalAlpha=rr(.5,1);x.beginPath();x.ellipse(rr(0,128),rr(0,128),rr(sz*.5,sz),rr(sz*.4,sz*.8),rr(0,3),0,7);x.fill()}x.globalAlpha=1},rep);
const brick=(a,rep)=>tex(64,64,x=>{x.fillStyle='#b9aa98';x.fillRect(0,0,64,64);for(let r=0;r<8;r++)for(let c=-1;c<3;c++){x.fillStyle=pk(a);x.fillRect(c*24+(r%2?12:0)+.8,r*8+.8,22.4,6.6);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(c*24+(r%2?12:0)+.8,r*8+6,22.4,1.4)}for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.08)';x.fillRect(rr(0,64),rr(0,64),1,1)}},rep);

SCENES.pz_kitchen=()=>{const s=mk('#0a0c0d',7,20);amb(s,'#7a838c',.62);pl(s,0xd6e2ee,.8,8,.7,2.35,1.7);const gl=pl(s,0x3cff1e,.55,.85,-.14,1.1,.46);
  const wall=M('#7b8186',{shininess:8}),wh=M('#c9cccf',{shininess:35}),kn=M('#2a2a2d',gloss);
  add(s,BX(6,.1,5),M('#ffffff',{map:plank('#1a1412',[4,4]),shininess:50}),0,-.05,.6);add(s,BX(6,3,.1),wall,0,1.5,-.78);add(s,BX(.1,3,5),wall,-1.72,1.5,1);add(s,BX(3.4,.13,.03),wh,1.2,.065,-.715);
  // counter down the left side, white cabinets under it
  add(s,BX(.86,.84,2.5),wh,-1.24,.45,.42);add(s,BX(.8,.1,2.5),M('#1a1a1c'),-1.24,.05,.42);
  const top=M('#ffffff',{map:speck('#6b6662',['#8d8780','#4a4643','#a39c94','#2f2c2a'],1500,[3,6],1.3),shininess:55});add(s,BX(.94,.05,2.56),top,-1.21,.905,.42);add(s,BX(.94,.1,.03),top,-1.21,.98,-.71);
  for(let i=0;i<3;i++){const z=-.42+i*.78;add(s,BX(.02,.19,.7),M('#d3d6d8',{shininess:40}),-.8,.77,z);add(s,BX(.02,.54,.33),M('#d3d6d8',{shininess:40}),-.8,.37,z-.18);add(s,BX(.02,.54,.33),M('#d3d6d8',{shininess:40}),-.8,.37,z+.18);
    for(const [y,zz,v] of[[.77,z,0],[.5,z-.05,1],[.5,z+.05,1]]){const h=add(s,new T.TorusGeometry(.045,.006,6,12,PI),kn,-.788,y,zz);h.rotation.set(0,PI/2,v?PI/2:PI);h.scale.y=.6}}
  // on the counter: jars, a bag, wrappers, scissors
  const jar=add(s,CY(.075,.075,.19,10),M('#7a1416',{shininess:90,specular:0x888888}),-1.12,1.03,.28);add(s,CY(.078,.078,.025,10),M('#5a0c0e',gloss),-1.12,1.13,.28);add(s,SPH(.13,9,7),M('#121512',satin),-1.42,1.09,-.5).scale.set(1,1.15,1);add(s,CY(.05,.07,.1,9),M('#121512',satin),-1.42,1.26,-.5);
  const bg=add(s,new T.IcosahedronGeometry(.17,2),M('#6f757a',{transparent:true,opacity:.72,shininess:140,specular:0xffffff}),-.98,1.07,-.02);{const p=bg.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=1+.13*S(p.getX(i)*61+p.getY(i)*47)+.1*S(p.getZ(i)*83);p.setXYZ(i,p.getX(i)*k*.85,p.getY(i)*k*1.05,p.getZ(i)*k)}bg.geometry.computeVertexNormals()}
  add(s,CY(.028,.028,.15,8),M('#1a1210',gloss),-1.2,1,-.55);add(s,CY(.02,.02,.05,8),M('#0a0a0a'),-1.2,1.1,-.55);add(s,CY(.02,.022,.1,8),M('#c2324a',gloss),-1.02,.98,.62);add(s,CY(.018,.018,.03,8),M('#efeff2'),-1.02,1.045,.62);
  for(const [x,z,r,c] of[[-.88,.38,.4,'#b5651d'],[-.81,.24,-.3,'#5a3a78']]){const w=add(s,BX(.12,.012,.15),M(c,{shininess:120,specular:0xffffff}),x,.94,z);w.rotation.set(.06,r,.09)}
  for(const q of[-1,1]){const b=add(s,BX(.012,.006,.16),M('#8d9198',gloss),-1.06,.938,.86);b.rotation.y=1.2+q*.16;const h=add(s,new T.TorusGeometry(.024,.007,6,12),M('#141416'),-1.15+(q>0?.02:0),.94,.83+q*.03);h.rotation.x=PI/2}
  // the wall: a socket, the painting and a month being crossed off
  add(s,BX(.085,.13,.012),M('#d9dcde'),-.98,1.2,-.725);add(s,BX(.045,.05,.05),M('#f2f3f4'),-.99,1.225,-.7);const cb=add(s,new T.TorusGeometry(.13,.005,5,18,PI*1.1),M('#eceef0'),-1.08,1.16,-.7);cb.rotation.z=2.2;
  const art=add(s,BX(.9,.8,.035),M('#ffffff',{map:tex(120,100,x=>{x.fillStyle='#4e9a3c';x.fillRect(0,0,120,100);for(let i=0;i<260;i++){x.fillStyle=pk(['rgba(40,110,30,.35)','rgba(110,180,80,.3)','rgba(30,90,40,.3)']);x.fillRect(rr(12,96),rr(-5,98),rr(8,26),rr(2,6))}x.fillStyle='#a02a36';x.fillRect(0,0,17,100);x.fillRect(103,0,17,100);micArt(x,60,46,2.7,.3,'#e0b53a');micArt(x,60,46,2.2,.3,'#a01e2c');x.save();x.translate(60,46);x.rotate(.3);x.scale(2.2,2.2);x.beginPath();x.arc(0,-9,5.6,0,7);x.clip();x.strokeStyle='#e0b53a';x.lineWidth=.8;for(let i=-3;i<4;i++){x.beginPath();x.moveTo(-8+i*2.6,-17);x.lineTo(8+i*2.6,-1);x.moveTo(8+i*2.6,-17);x.lineTo(-8+i*2.6,-1);x.stroke()}x.restore();x.save();x.translate(60,46);x.rotate(.3);x.fillStyle='#e0b53a';x.fillRect(-12,-8.6,24,2);x.fillRect(-12,-2.4,24,2);x.restore()}),shininess:10,det:0}),-.62,1.8,-.715);art.rotation.z=-.02;
  add(s,BX(1.35,.95,.03),M('#cfd4d8',{shininess:60}),1.0,1.8,-.715);add(s,new T.PlaneGeometry(1.29,.89),M('#ffffff',{map:tex(150,104,x=>{x.fillStyle='#e9edf0';x.fillRect(0,0,150,104);x.fillStyle='#1f7a5a';x.font='bold 13px "Comic Sans MS","Marker Felt",cursive';x.fillText('AUGUST',36,14);x.strokeStyle='#8f969c';x.lineWidth=.6;for(let i=0;i<=7;i++){x.beginPath();x.moveTo(6+i*19.8,22);x.lineTo(6+i*19.8,100);x.stroke()}for(let i=0;i<=5;i++){x.beginPath();x.moveTo(6,22+i*15.6);x.lineTo(144.6,22+i*15.6);x.stroke()}x.strokeStyle='#23865f';x.fillStyle='#23865f';x.font='6px sans-serif';for(let r=0;r<5;r++)for(let c=0;c<7;c++){const n=r*7+c-3;if(n<1||n>31)continue;x.fillText(n,8+c*19.8,30+r*15.6);if(n<18){x.lineWidth=1.3;x.beginPath();x.moveTo(8+c*19.8,36+r*15.6);x.lineTo(24+c*19.8,24+r*15.6);x.stroke()}}x.beginPath();x.arc(96,75,8,0,7);x.stroke();micArt(x,96,74,.45,.3,'#23865f')}),shininess:10,specular:0x111111,det:0}),1.0,1.8,-.695);
  const rf=carbine();rf.position.set(-.48,.42,.02);rf.rotation.set(-1.45,-.35,0);s.add(rf);
  return {s,P:[.16,0,0],ry:0,mode:'pzlaser',fix:1,hand:.35,cam:{p:[.12,1.66,2.12],t:[-.03,1.02,0]},label:'The kitchen',key:{c:0xe6eef6,i:.62,o:[1,2.8,1.5]},rim:{c:0x9ab4c8,i:.5},post:{lo:'#0c1416',hi:'#e8f4f0',sat:1.08,exp:.95,thr:.9,bloom:.7},upd(t){gl.intensity=.55+S(t*23)*.03}}};

SCENES.pz_stairs=()=>{const s=mk('#8b8a80',9,26);amb(s,'#b8b8ae',1);dl(s,0xfff4e2,.75,-1.6,4,3);
  const RI=.19,RU=.31,ag=M('#ffffff',{map:speck('#57493a',['#9b8468','#7c6549','#b7a58a','#3d3228','#6e6a62','#c7b9a0','#8a5f3c'],2600,[5,1],1.5),shininess:14}),ps=M('#66717a',{shininess:45}),wd=M('#ffffff',{map:plank('#7d6f66',[1,3])}),rd=M('#4b2a1e',{shininess:30});
  for(let k=-2;k<9;k++){add(s,BX(1.75,.09,RU+.02),ag,0,k*RI-.045,-k*RU-RU/2);add(s,BX(1.78,RI-.03,.026),ps,0,k*RI-RI/2-.012,-k*RU+.012);add(s,BX(1.78,.026,.05),ps,0,k*RI-.008,-k*RU+.004)}
  // yellow lap siding up the right side, brick at the foot of it
  const sd=M('#ffffff',{map:plank('#b09a57',[3,1]),shininess:14});for(let i=0;i<20;i++){const b=add(s,BX(.05,.2,5.2),sd,.74,.2+i*.17,-2.35);b.rotation.z=.12}add(s,BX(.12,3.4,.13),M('#b5a05e'),.71,1.5,.27);add(s,BX(.3,3.4,1.8),M('#ffffff',{map:brick(['#7a3a26','#8e4a30','#5f2c1e','#96573c'],[2,4])}),.86,1.2,1.24);
  const an=Math.atan2(RI,RU);for(const [x,y,m,w] of[[.66,1.15,rd,.055],[.66,.02,rd,.045],[-.7,.5,wd,.13],[-.7,.02,wd,.1]]){const b=add(s,BX(w,.1,5.4),m,x,y+1.2,-2.0);b.rotation.x=an;b.position.y=y+2.0*RI/RU}for(let i=0;i<3;i++){add(s,BX(.12,1,.12),wd,-.7,.05+i*1.1*RI/RU,.35-i*1.1)}
  const g=pistol({k:1.35});g.position.set(-.2,RI*1+.022,-RU*1-.12);g.rotation.set(0,1.85,PI/2);s.add(g);
  return {s,P:[.03,RI,-RU*3-.1],ry:.42,mode:'pzstairs',fix:1,hand:.35,cam:{p:[-.3,1.95,.92],t:[.08,.87,-.72]},label:'Out back',key:{c:0xfff2e0,i:1.1,o:[-1,3.4,1.6]},rim:{c:0xffffff,i:.35},post:{lo:'#1a1712',hi:'#fff4dc',sat:.98,con:1.1,exp:.95,thr:.97,bloom:.35,vig:.32}}};

SCENES.pz_carside=()=>{const s=mk('#9aa3a8',10,30);amb(s,'#b4bcc4',.95);dl(s,0xfff0d2,1.15,-2.2,5,3.5);
  const bk=M('#0a0b0e',{shininess:190,specular:0xffffff}),ld=M('#141416',{shininess:45}),pl_=M('#1b1b1e',{shininess:25}),gs=M('#0c1014',{transparent:true,opacity:.62,shininess:200,specular:0xffffff}),cr=M('#c9ccd1',gloss),ru=M('#0b0b0c');
  add(s,BX(12,.1,10),M('#ffffff',{map:speck('#303135',['#47484c','#222326','#5a5b60','#3a3b3f'],3600,[13,11],.8),shininess:10}),0,-.05,1);const ln=add(s,BX(5,.012,.17),M('#d5d6d3'),-.3,.004,.78);ln.rotation.y=-.62;
  add(s,BX(10,3.6,.15),M('#ffffff',{map:brick(['#a34f35','#b7623f','#8c3f2a','#c0714c'],[7,5])}),-1,1.8,-3.1);
  const c=grp(s,0,0,0);
  // sill, floor, front end, windshield, roof
  add(c,BX(3.4,.17,.16),bk,.35,.27,-.03);add(c,BX(1.28,.025,.1),cr,-.02,.365,-.02);add(c,BX(3,.06,1.6),ld,.4,.25,-.85);add(c,BX(1.75,.52,1.72),bk,-1.54,.62,-.86);const hd=add(c,BX(1.6,.06,1.62),bk,-1.57,.92,-.86);hd.rotation.z=.07;
  const wh=grp(c,-1.54,.33,.03);const ty=add(wh,CY(.33,.33,.2,14),ru,0,0,-.06);ty.rotation.x=PI/2;const rm=add(wh,CY(.23,.23,.21,10),cr,0,0,-.05);rm.rotation.x=PI/2;
  const ap=add(c,BX(.95,.065,.075),bk,-.42,1.21,-.06);ap.rotation.z=.56;const ws=add(c,BX(1.02,.015,1.5),gs,-.44,1.2,-.86);ws.rotation.z=.56;add(c,BX(2.5,.06,1.6),bk,1.12,1.47,-.86);add(c,BX(2.5,.07,.06),bk,1.12,1.45,-.06);add(c,BX(.12,1.12,.08),bk,.52,.92,-.05);
  // rear door
  add(c,BX(1.1,.58,.1),bk,1.13,.62,0);add(c,BX(1.05,.44,.03),gs,1.13,1.18,-.04);add(c,BX(1.12,.03,.04),cr,1.13,.93,.03);add(c,BX(.2,.035,.03),cr,.8,.8,.07);add(c,BX(.11,.09,.004),M('#e8eaec'),.53,.62,-.004);
  // open front door: the lining faces the seat
  const d=grp(c,-.62,0,.04);d.rotation.y=-1.62;add(d,BX(1.12,.62,.07),bk,.56,.63,.05);add(d,BX(1.08,.6,.05),pl_,.55,.64,-.02);add(d,BX(.8,.07,.09),ld,.55,.72,-.07);add(d,BX(.85,.16,.07),ld,.5,.43,-.06);add(d,BX(.12,.03,.03),cr,.78,.84,-.06);const sk=add(d,CY(.1,.1,.02,14),M('#26262a'),.24,.5,-.06);sk.rotation.x=PI/2;add(d,BX(1.05,.02,.03),cr,.55,.95,.04);const dg=add(d,BX(.98,.42,.015),gs,.6,1.17,.02);add(d,BX(.05,.44,.04),bk,1.1,1.16,.02);const mr=add(d,BX(.12,.14,.2),bk,.12,1.04,.16);
  // seat (it faces the front of the car), dash, wheel, freshener
  add(c,BX(.62,.18,.58),ld,-.02,.4,-.46);const sb=add(c,BX(.17,.72,.56),ld,.36,.8,-.48);sb.rotation.z=-.22;add(c,BX(.12,.2,.28),ld,.48,1.24,-.48);for(let i=0;i<4;i++)add(c,BX(.63,.004,.008),M('#4a4a50'),-.02,.492,-.3-i*.1);
  add(c,BX(.42,.34,1.5),pl_,-.6,.86,-.84);for(let i=0;i<4;i++)add(c,BX(.02,.008,.13),cr,-.385,.9+i*.022,-.2);const sw=add(c,new T.TorusGeometry(.18,.016,8,22),ld,-.33,.95,-.62);sw.rotation.y=PI/2;add(c,BX(.55,.14,.22),pl_,.0,.42,-.9);add(c,BX(.12,.02,.1),cr,-.1,.5,-.9);
  const fr=add(c,new T.PlaneGeometry(.09,.13),M('#ffffff',{map:tex(32,46,x=>{x.clearRect(0,0,32,46);micArt(x,16,20,1.35,0,'#101012');x.fillRect(15.4,0,1.2,6)}),transparent:true,side:T.DoubleSide}),-.32,1.27,-.55);
  return {s,P:[0,0,-.2],ry:0,mode:'pzcash',fix:1,hand:.35,cam:{p:[.1,2.0,1.75],t:[.0,.8,.08]},label:'Outside the spot',key:{c:0xfff0d8,i:1.35,o:[-1.2,3.6,1.6]},rim:{c:0xffffff,i:.4},post:{lo:'#12161c',hi:'#fff2d8',sat:1.04,con:1.12,exp:.95,thr:.97,bloom:.4,vig:.3},upd(t){fr.rotation.z=S(t*1.3)*.05}}};

SCENES.pz_back=()=>{const s=mk('#040405',5,16);amb(s,'#7c7c86',.85);pl(s,0xffffff,1.5,4.2,-.15,1.45,1.35);
  const lt=M('#ffffff',{map:tex(64,64,x=>{x.fillStyle='#1b1b1e';x.fillRect(0,0,64,64);x.fillStyle='#0a0a0b';for(let i=0;i<16;i++)for(let j=0;j<16;j++){x.beginPath();x.arc(i*4+(j%2?2:0),j*4+2,.75,0,7);x.fill()}},[5,5]),shininess:55}),ld=M('#2a2a2f',{shininess:70,specular:0x555555}),pn=M('#1a1a1e',{shininess:50}),cr=M('#c6c9ce',gloss),sew=M('#7d7d84');
  add(s,BX(4,.08,3),M('#0a0a0b'),0,.0,0);
  // door on the far side: glass, trim, pull, armrest
  add(s,BX(2.6,.78,.1),pn,-.35,.56,-.6);add(s,BX(2.6,.1,.16),ld,-.35,.98,-.57);add(s,BX(1.9,.5,.02),E('#ffffff',{map:tex(64,24,x=>{const g=x.createLinearGradient(0,0,0,24);g.addColorStop(0,'#5d7d86');g.addColorStop(.5,'#3a5058');g.addColorStop(.62,'#0c1012');g.addColorStop(1,'#050607');x.fillStyle=g;x.fillRect(0,0,64,24);x.fillStyle='rgba(180,210,220,.16)';x.fillRect(6,2,22,8);x.fillStyle='rgba(0,0,0,.5)';for(let i=0;i<7;i++)x.fillRect(30+i*2.4,9,1.2,9)})}),-.45,1.28,-.64);
  add(s,BX(2.6,.07,.14),pn,-.35,1.58,-.6);const fp=add(s,BX(.08,.62,.1),pn,.52,1.3,-.6);fp.rotation.z=.3;const tr=add(s,BX(1.05,.035,.03),cr,-.42,.86,-.535);tr.rotation.z=-.03;add(s,BX(.22,.075,.03),M('#050506'),-.42,.86,-.515);const hn=add(s,BX(.17,.022,.03),cr,-.42,.865,-.495);hn.rotation.z=-.08;add(s,BX(1.5,.09,.16),ld,-.4,.66,-.5);add(s,BX(1.5,.006,.01),sew,-.4,.708,-.425);const sp=add(s,CY(.13,.13,.02,16),M('#242428'),-.75,.42,-.54);sp.rotation.x=PI/2;
  // the seat in front, and the bench
  const fs=grp(s,-1.02,0,-.12);fs.rotation.z=-.16;add(fs,BX(.24,.86,.62),ld,0,.75,0);add(fs,BX(.16,.24,.34),ld,.04,1.36,0);for(const z of[-.29,.29])add(fs,BX(.26,.82,.008),sew,0,.75,z*1.075);
  add(s,BX(.72,.26,1.9),lt,.16,.33,.05);add(s,BX(.7,.1,1.9),ld,.12,.18,.05);const sb=add(s,BX(.24,.86,1.9),lt,.62,.8,.05);sb.rotation.z=-.24;add(s,BX(.14,.2,.34),ld,.8,1.3,-.1);for(let i=0;i<4;i++){const q=add(s,BX(.7,.006,.008),sew,.16,.462,-.5+i*.35)}
  add(s,BX(4,.06,3),pn,0,1.78,0);
  // lemonade with a yellow cap, and somebody's cup
  const bt=grp(s,.2,.5,.5);add(bt,CY(.052,.052,.13,12),M('#d8dcc0',{transparent:true,opacity:.5,shininess:170,specular:0xffffff}),0,.065,0);add(bt,CY(.036,.052,.045,12),M('#d8dcc0',{transparent:true,opacity:.5,shininess:170,specular:0xffffff}),0,.152,0);const cp=add(bt,CY(.045,.045,.03,14),M('#f0c81e',{shininess:60}),0,.19,0);const ct=add(bt,CY(.042,.042,.001,16),M('#ffffff',{map:tex(48,48,x=>{x.fillStyle='#f3cf2a';x.fillRect(0,0,48,48);x.strokeStyle='#fff7c2';x.lineWidth=2;x.beginPath();x.arc(24,24,20,0,7);x.stroke();for(let i=0;i<8;i++){x.save();x.translate(24,24);x.rotate(i*PI/4);x.beginPath();x.moveTo(0,-5);x.lineTo(5,-17);x.lineTo(-5,-17);x.closePath();x.stroke();x.restore()}micArt(x,24,23,.7,.3,'#7a5a00')}),det:0}),0,.2065,0);
  add(s,CY(.055,.045,.13,12),M('#ececee',{shininess:30}),.33,.52,.72);
  return {s,P:[.22,0,-.08],ry:-1.2,mode:'pzback',fix:1,hand:.35,cam:{p:[-.1,1.3,1.42],t:[.02,1.0,-.1]},label:'Back seat',key:{c:0xffffff,i:1.25,o:[-.1,1.55,1.4]},rim:{c:0xaebccc,i:.4},post:{lo:'#0a0c12',hi:'#ffffff',sat:.98,con:1.2,exp:1.04,thr:.95,bloom:.5,vig:.5}}};

// what the camera app needs: the set, its name, where the lens goes for each zoom (fit, half, face), and what's in the frame
Object.assign(SHOTS,{
 pzlaser:{s:'pz_kitchen',n:'Kitchen',gun:1,any:1,z:[[[.16,1.6,1.0],[.14,1.5,0]],[[.14,1.64,1.5],[.04,1.22,0]],[[.12,1.66,2.12],[-.03,1.02,0]]]},
 pzstairs:{s:'pz_stairs',n:'Out back',gun:1,z:[[[-.1,1.72,.02],[.02,1.3,-.95]],[[-.2,1.8,.35],[.04,1.0,-.85]],[[-.3,1.95,.92],[.08,.87,-.72]]]},
 pzcash:{s:'pz_carside',n:'The whip',z:[[[.06,1.7,1.05],[0,1.25,.1]],[[.1,1.9,1.4],[0,1.0,.1]],[[.1,2.0,1.75],[.0,.8,.08]]]},
 pzback:{s:'pz_back',n:'Back seat',gun:1,z:[[[-.06,1.42,.95],[.08,1.2,-.1]],[[-.1,1.44,1.2],[.05,1.08,-.1]],[[-.1,1.3,1.42],[.02,1.0,-.1]]]}
});
})();
