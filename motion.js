// UNDAGROUND — motion engine: skeleton + skinning, two-bone IK, planted feet, springs, faces and lip-sync,
// personalities, rap performance, social and fight choreography. g3d.js builds the bodies, this file moves them.
const MO=(()=>{
if(!window.THREE)return {ok:false};
const T=THREE,V3=T.Vector3,Q4=T.Quaternion,M4=T.Matrix4,PI=Math.PI,TAU=PI*2,S=Math.sin,Cs=Math.cos,abs=Math.abs;
const cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},ez=t=>{t=cl(t,0,1);return t*t*(3-2*t)},gs=(v,s)=>Math.exp(-(v/s)*(v/s));
const hsh=(n,s)=>{const x=Math.sin(n*127.1+(s||0)*311.7)*43758.5453;return x-Math.floor(x)};
const nz=(t,s)=>{const i=Math.floor(t),f=t-i;return lp(hsh(i,s),hsh(i+1,s),f*f*(3-2*f))*2-1};
const rr=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.random()*a.length|0];
// keyframes: kf(k,[t0,v0,t1,v1,...]) with smooth in-betweens
const kf=(k,a)=>{const n=a.length;if(k<=a[0])return a[1];for(let i=2;i<n;i+=2)if(k<=a[i])return lp(a[i-1],a[i+1],ez((k-a[i-2])/((a[i]-a[i-2])||1e-6)));return a[n-1]};
let X=null;// helpers handed over by g3d.js (materials, primitives, quality flag)

// ---------- skeleton ----------
const SD=['L','R'],BN=['hips','spine','chest','neck','head','chain','hrL','hrR','jaw','lipU','lipD'];
SD.forEach(s=>BN.push('cl'+s,'ar'+s,'el'+s,'ha'+s,'lg'+s,'kn'+s,'ft'+s,'to'+s,'co'+s,'bw'+s,'ir'+s,'ld'+s,'i1'+s,'i2'+s,'m1'+s,'m2'+s,'p1'+s,'p2'+s,'th'+s));
const BI={};BN.forEach((n,i)=>BI[n]=i);
const PAR={spine:'hips',chest:'spine',neck:'chest',head:'neck',chain:'chest',hrL:'head',hrR:'head',jaw:'head',lipU:'head',lipD:'jaw'};
SD.forEach(s=>Object.assign(PAR,{['cl'+s]:'chest',['ar'+s]:'cl'+s,['el'+s]:'ar'+s,['ha'+s]:'el'+s,['lg'+s]:'hips',['kn'+s]:'lg'+s,['ft'+s]:'kn'+s,['to'+s]:'ft'+s,['co'+s]:'head',['bw'+s]:'head',['ir'+s]:'head',['ld'+s]:'head',
  ['i1'+s]:'ha'+s,['i2'+s]:'i1'+s,['m1'+s]:'ha'+s,['m2'+s]:'m1'+s,['p1'+s]:'ha'+s,['p2'+s]:'p1'+s,['th'+s]:'ha'+s}));
const MW=.046,ML=.063;// mouth half width and height in head units
// ---------- who follows which bone (positions are in the bind pose, root space; head parts in head units) ----------
let _i=[0,0,0,0],_w=[0,0,0,0],_n=0;const put=(b,w)=>{if(w>.004&&_n<4){_i[_n]=BI[b];_w[_n++]=w}};
function wTor(x,y,z,D){const a=ss(.97,1.1,y),b=ss(1.1,1.27,y),h=y<.955?ss(.955,.85,y)*(.36+.52*ss(-.05,.08,z)):0,c=ss(.085,.16,abs(x))*ss(1.27,1.4,y)*.7;
  if(h>0){const r=ss(-.07,.07,x);put('hips',1-h);put('lgL',h*(1-r));put('lgR',h*r);return}
  put('hips',1-a);put('spine',a*(1-b));const ch=a*b;put('chest',ch*(1-c));put(x<0?'clL':'clR',ch*c)}
function wArm(s,x,y,D){const ya=y-D.sh,e=ss(-.235,-.365,ya),h=ss(-.545,-.605,ya)*.6,c=ss(-.09,.03,ya)*.72;put('cl'+s,c);put('ar'+s,(1-e)*(1-c));put('el'+s,e*(1-h));put('ha'+s,e*h)}
function wLeg(s,y,D){const yl=y-.92,k=ss(-.365,-.515,yl),f=ss(-.81,-.885,yl)*.55;const hp=ss(.02,.09,yl)*.45;put('hips',hp);put('lg'+s,(1-k)*(1-hp));put('kn'+s,k*(1-f));put('ft'+s,k*f)}
function wFoot(s,x,y,z,D){const t=ss(.075,.125,z)*ss(.14,.06,y),b=ss(.12,.22,y);put('to'+s,t);put('kn'+s,b);put('ft'+s,(1-t)*(1-b))}
function wNeck(y){const a=ss(1.395,1.455,y),b=ss(1.47,1.56,y);put('chest',1-a);put('neck',a*(1-b));put('head',a*b)}
function wChain(x,y,z,D){if(y>D.top+.015){wNeck(y);return}const w=.92*ss(D.top-.03,D.top-.15,y)*ss(.0,.05,z);put('chain',w);put('chest',1-w)}
function jawW(x,y,z){const t=abs(x)/MW,up=.38*ss(.7,1,t)*(1-ss(1.1,2.1,t)),lo=t<1?lp(1,.38,ss(.5,1,t)):up,full=1-ss(.05,.1,abs(x));return (y<ML?lp(lo,full,ss(ML,.038,y)):up*ss(.094,ML,y))*ss(-.055,.005,z)}
function wFace(x,y,z,o){// skin of the face: jaw, lips, mouth corners, brows
  let r=1;if(z>0){const t=abs(x)/MW,s=x<0?'L':'R';
    if(y>.135){const b=.85*gs(abs(x)-.045,.036)*gs(y-.169,.0135);put('bw'+s,b);put('head',1-b);return}
    const c=.8*gs(abs(x)-MW,.0135)*gs(y-ML,.0125);put('co'+s,c);r-=c;
    const e=ss(1.05,.45,t);if(o&&o.up||(!o&&y>=ML)){const l=.8*e*gs(y-.067,.0095)*r;put('lipU',l);r-=l}else{const l=.8*e*gs(y-.057,.0085)*r;put('lipD',l);r-=l}}
  const j=(o&&o.up?jawW(x,ML+1e-5,z):o&&o.lo?jawW(x,ML-1e-5,z):jawW(x,y,z))*r;put('jaw',j);put('head',r-j)}
function wHair(x,y,z){const w=.94*ss(.15,-.12,y),r=ss(-.06,.06,x);put('hrL',w*(1-r));put('hrR',w*r);put('head',1-w)}

// ---------- turn a built character into skinned, merged meshes on one skeleton ----------
const LMAT=new Map();
function lineMat(m){let r=LMAT.get(m.uuid);if(!r){r=m.clone();r.skinning=true;X.patchL(r);r.userData=Object.assign({},m.userData,{keep:1});LMAT.set(m.uuid,r)}return r}
const SIGK=['type','roughness','metalness','envMapIntensity','emissiveIntensity','shininess','flatShading','transparent','opacity','alphaTest','side','depthWrite'];
function sig(m,nc){if(m.userData.hair)return 'H'+m.uuid+(nc?'n':'');if(m.map)return 'T'+m.uuid+(nc?'n':'');const u=m.userData;let k='C';for(const q of SIGK)k+='|'+(typeof m[q]==='number'?Math.round(m[q]*50)/50:m[q]);return k+'|'+(m.emissive?m.emissive.getHex():'')+(m.specular?'s'+m.specular.getHex():'')+'|'+[u.det,u.detS,u.bump,u.rim].join()+(nc?'n':'')}
function skinLines(geo,mat){const l=new T.LineSegments(geo,mat);l.isSkinnedMesh=true;l.bindMode='attached';l.bindMatrix=new M4();l.bindMatrixInverse=new M4();
  l.updateMatrixWorld=function(f){T.LineSegments.prototype.updateMatrixWorld.call(this,f);this.bindMatrixInverse.copy(this.matrixWorld).invert()};l.raycast=()=>{};return l}
function rig(g,d){
  const u=g.userData,B=d.B,HD=X.HD(),HU=1/B.hs;g.updateMatrixWorld(true);
  const wp=o=>new V3().setFromMatrixPosition(o.matrixWorld),hp=(x,y,z)=>new V3(x*B.hs,B.hy+y*B.hs,.006+z*B.hs),D={sh:B.sh,top:B.top,hs:B.hs};
  // bind positions
  const A={hips:new V3(0,.94,0),spine:new V3(0,1.05,-.005),chest:new V3(0,1.19,-.01),neck:new V3(0,1.425,-.008),head:hp(0,.055,-.02),chain:new V3(0,B.top-.01,.03),hrL:hp(-.05,.17,-.03),hrR:hp(.05,.17,-.03),jaw:hp(0,.108,-.012),lipU:hp(0,.068,.1),lipD:hp(0,.056,.1)},RQ={};
  SD.forEach((s,i)=>{const sx=i?1:-1,a=wp(d.arms[i]),h=wp(d.hands[i]);A['cl'+s]=new V3(sx*.035,B.sh+.015,.005);A['ar'+s]=a;A['el'+s]=wp(d.elbows[i]);A['ha'+s]=h;
    A['lg'+s]=wp(d.legs[i]);A['kn'+s]=wp(d.knees[i]);A['ft'+s]=new V3(sx*B.hx,.085,0);A['to'+s]=new V3(sx*B.hx,.02,.105);
    A['co'+s]=hp(sx*MW,ML,.085);A['bw'+s]=hp(sx*.046,.168,.09);A['ir'+s]=hp(sx*.05,.144,.085);A['ld'+s]=hp(sx*.05,.144,.08);
    const f=d.fg[i];['i','m','p'].forEach((k,j)=>{const q=f?f[j===0?0:j===1?1:3]:null;A[k+'1'+s]=q?wp(q[0]):h.clone().add(new V3(0,-.08,0));A[k+'2'+s]=q?wp(q[1]):h.clone().add(new V3(0,-.11,0))});A['th'+s]=d.th[i]?wp(d.th[i]):h.clone().add(new V3(0,-.024,.03));
    if(d.eyes&&d.eyes[i]){A['ld'+s]=wp(d.eyes[i].e);A['ir'+s]=wp(d.eyes[i].e);RQ['ld'+s]=new Q4().setFromEuler(d.eyes[i].e.rotation)}});
  const b={},bp={};BN.forEach(n=>{const o=new T.Bone();o.name=n;b[n]=o});
  BN.forEach(n=>{const p=PAR[n];b[n].position.copy(A[n]);if(p){b[n].position.sub(A[p]);b[p].add(b[n])}bp[n]=b[n].position.clone();if(RQ[n])b[n].quaternion.copy(RQ[n])});
  // which part is what
  const cat=new Map();d.legs.forEach((o,i)=>cat.set(o,['leg',SD[i]]));d.knees.forEach((o,i)=>cat.set(o,['leg',SD[i]]));d.shoes.forEach((o,i)=>cat.set(o,['foot',SD[i]]));cat.set(d.T,['tor']);
  d.arms.forEach((o,i)=>cat.set(o,['arm',SD[i]]));d.elbows.forEach((o,i)=>cat.set(o,['arm',SD[i]]));d.hands.forEach((o,i)=>cat.set(o,['rig','ha'+SD[i]]));
  d.fg.forEach((f,i)=>f&&f.forEach((q,j)=>{const k=j===0?'i':j===3?'p':'m';cat.set(q[0],['rig',k+'1'+SD[i]]);cat.set(q[1],['rig',k+'2'+SD[i]])}));d.th.forEach((o,i)=>o&&cat.set(o,['rig','th'+SD[i]]));
  cat.set(d.H,['hp']);cat.set(d.headMesh,['face']);d.hair.forEach(o=>cat.set(o,['hair']));d.hat.forEach(o=>cat.set(o,[d.mask?'mask':d.hood?'hood':'rig','head']));(d.eyew||[]).forEach(o=>cat.set(o,['rig','head']));d.chains.forEach(o=>cat.set(o,['chain']));cat.set(d.neck,['neck']);
  if(d.eyes)d.eyes.forEach((e,i)=>{e.iris.forEach(o=>cat.set(o,['rig','ir'+SD[i]]));cat.set(e.lid,['rig','ld'+SD[i]])});
  const cOf=o=>{while(o&&o!==g){const c=cat.get(o);if(c)return c;o=o.parent}return ['tor']};
  // split the lips so the mouth can really open (HD faces)
  if(HD&&d.mouth){openMouth(d,cat);g.updateMatrixWorld(true)}
  const G={},v=new V3(),n=new V3(),nm=new T.Matrix3(),ce=new V3();
  const W=(c,x,y,z,o)=>{_n=0;const k=c[0];if(k==='tor')wTor(x,y,z,D);else if(k==='arm')wArm(c[1],x,y,D);else if(k==='leg')wLeg(c[1],y,D);else if(k==='foot')wFoot(c[1],x,y,z,D);else if(k==='rig')put(c[1],1);else if(k==='neck')wNeck(y);else if(k==='chain')wChain(x,y,z,D);
    else{const hx=x*HU,hy=(y-B.hy)*HU,hz=(z-.006)*HU;if(k==='hair')wHair(hx,hy,hz);else if(k==='mask'){const j=jawW(hx,hy<ML?Math.min(hy,.05):hy,hz);put('jaw',j);put('head',1-j)}else if(k==='hood'){const q=ss(.05,-.04,hy)*.6;put('neck',q);put('head',1-q)}else wFace(hx,hy,hz,o)}
    let s=0;for(let i=0;i<_n;i++)s+=_w[i];for(let i=0;i<4;i++){if(i<_n)_w[i]/=s||1;else{_w[i]=0;_i[i]=0}}};
  const bk=(key,mat,line,map)=>G[key]||(G[key]={mat,line,map,hr:!line&&!!mat.userData.hair,P:[],N:[],U:[],C:[],I:[],SI:[],SW:[],n:0});
  const list=[];(function walk(o){if(o===d.mic)return;if(o.isMesh||o.isLineSegments)list.push(o);o.children.slice().forEach(walk)})(g);
  for(const o of list){const geo=o.geometry,pa=geo.attributes.position,na=geo.attributes.normal,uv=geo.attributes.uv,vc=geo.attributes.color,mw=o.matrixWorld,flip=mw.determinant()<0,c=cOf(o),line=!o.isMesh;nm.getNormalMatrix(mw);
    let whole=false,wo=geo.userData.wo||null;
    if(c[0]==='hp'&&!line){geo.computeBoundingSphere();ce.copy(geo.boundingSphere.center).applyMatrix4(mw);whole=true}
    const mats=[].concat(o.material),grp=mats.length>1&&geo.groups.length?geo.groups:[{start:0,count:Infinity,materialIndex:0}],idx=geo.index?geo.index.array:null,tot=idx?idx.length:pa.count;
    for(const gr of grp){const m=mats[gr.materialIndex]||mats[0],nc=!!o.userData.noCast,key=line?'L'+m.uuid:sig(m,nc),q=bk(key,m,line,!!m.map);q.nc=nc;
      const mp=new Int32Array(pa.count).fill(-1),end=Math.min(tot,gr.start+gr.count);
      const vt=k=>{if(mp[k]>=0)return mp[k];v.fromBufferAttribute(pa,k).applyMatrix4(mw);q.P.push(v.x,v.y,v.z);if(!line){n.fromBufferAttribute(na,k).applyMatrix3(nm).normalize();q.N.push(n.x,n.y,n.z);if(q.map||q.hr)q.U.push(uv?uv.getX(k):0,uv?uv.getY(k):0);if(!q.map||q.hr){if(vc)q.C.push(vc.getX(k),vc.getY(k),vc.getZ(k));else q.C.push(m.color.r,m.color.g,m.color.b)}}
        if(whole)W(c,ce.x,ce.y,ce.z);else W(c,v.x,v.y,v.z,wo?wo[k]:null);q.SI.push(_i[0],_i[1],_i[2],_i[3]);q.SW.push(_w[0],_w[1],_w[2],_w[3]);return mp[k]=q.n++};
      if(line)for(let k=gr.start;k<end;k++)q.I.push(vt(idx?idx[k]:k));
      else for(let k=gr.start;k+2<end+0;k+=3){const a=vt(idx?idx[k]:k),b1=vt(idx?idx[k+1]:k+1),c1=vt(idx?idx[k+2]:k+2);if(flip)q.I.push(a,c1,b1);else q.I.push(a,b1,c1)}}}
  // swap the parts for the merged skin
  const used=new Set(),old=new Set();list.forEach(o=>{o.geometry.dispose();[].concat(o.material).forEach(m=>old.add(m))});
  g.children.slice().forEach(o=>g.remove(o));g.add(b.hips);g.updateMatrixWorld(true);
  const sk=new T.Skeleton(BN.map(k=>b[k]),BN.map(k=>{const p=A[k],m=new M4();if(RQ[k])m.makeRotationFromQuaternion(RQ[k]);m.setPosition(p.x,p.y,p.z);return m.invert()}));
  Object.keys(G).forEach(k=>{const q=G[k];if(!q.I.length)return;const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(q.P,3));if(!q.line)ge.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));if(q.map||q.hr)ge.setAttribute('uv',new T.Float32BufferAttribute(q.U,2));if((!q.map||q.hr)&&!q.line)ge.setAttribute('color',new T.Float32BufferAttribute(q.C,3));
    ge.setAttribute('skinIndex',new T.Uint16BufferAttribute(q.SI,4));ge.setAttribute('skinWeight',new T.Float32BufferAttribute(q.SW,4));ge.setIndex(q.I);let mt=q.mat,o;
    if(q.line){o=skinLines(ge,lineMat(mt));o.skeleton=sk;o.renderOrder=0}
    else{if(!q.hr&&(mt.userData.keep||!mt.map)){const c=mt.clone();c.userData=Object.assign({},mt.userData);delete c.userData.keep;if(!mt.map){c.color.setRGB(1,1,1);c.vertexColors=true}mt=X.patchM(c)}mt.skinning=true;o=new T.SkinnedMesh(ge,mt);o.bind(sk,new M4());if(HD){o.castShadow=!q.nc;o.receiveShadow=true}}
    used.add(mt);o.frustumCulled=false;o.userData.skin=1;g.add(o)});
  old.forEach(m=>{if(!used.has(m)&&!m.userData.keep&&!m.map)m.dispose()});
  // rest of the rig: root-space matrices per bone for the solver
  const mW={},qW={};BN.forEach(k=>{mW[k]=new M4();qW[k]=new Q4()});
  // mic sits in the fist, head up past the thumb
  d.mic.position.set(-.024,-.078,.012);d.mic.rotation.set(PI/2-.12,0,0);b.haR.add(d.mic);d.mic.traverse(o=>{if(o.isMesh)o.castShadow=HD});
  u.rig={b,bp,A,mW,qW,sk,HD,ax:abs(A.arR.x),dy:B.sh-1.39,hs:B.hs,lidR:d.lidRest||0,hx:B.hx,L1:.44,L2:.395,U1:.3,U2:.29,micTip:new V3(-.024,-.092,.135),mouth:hp(0,.062,.118).sub(A.head)};
  u.mic=d.mic;return g}
// separate the lips: both lip edges meet exactly on the painted mouth line, the strip between them goes, and there is a mouth behind it
function openMouth(d,cat){const geo=d.headMesh.geometry,p=geo.attributes.position,uv=geo.attributes.uv,W=d.nu+1,r0=d.rowLo,r1=d.rowHi,wo=new Array(p.count).fill(null),q=[0,0,0],ins=[];
  for(let j=0;j<=d.nu;j++){const a=-PI+j/d.nu*TAU;d.hPt(a,ML,0,q);if(q[2]<0||abs(q[0])>MW*1.02)continue;ins.push(j);for(const r of[r0,r1]){const k=r*W+j;p.setXYZ(k,q[0],q[1],q[2]);uv.setY(k,d.hv(ML));wo[k]=r===r0?{lo:1}:{up:1}}}
  const j0=ins[0],j1=ins[ins.length-1],ix=[],ia=geo.index.array;
  for(let k=0;k<ia.length;k+=3){const t=[ia[k],ia[k+1],ia[k+2]];const inM=t.every(v=>{const r=v/W|0,j=v%W;return (r===r0||r===r1)&&j>=j0&&j<=j1&&v<W*(d.rows)})&&t.some(v=>(v/W|0)===r0)&&t.some(v=>(v/W|0)===r1);if(!inM)ix.push(t[0],t[1],t[2])}
  geo.setIndex(ix);geo.userData.wo=wo;p.needsUpdate=true;
  d.headMesh.children.slice().forEach(l=>{const a=l.geometry.attributes.position,o=[];for(let i=0;i<a.count;i+=2){const y=(a.getY(i)+a.getY(i+1))/2,x=(a.getX(i)+a.getX(i+1))/2,z=a.getZ(i);if(z>0&&abs(x)<MW*1.02&&abs(y-ML)<.0052&&y>.0565)continue;for(let k=i;k<i+2;k++)o.push(a.getX(k),a.getY(k),a.getZ(k))}l.geometry=new T.BufferGeometry();l.geometry.setAttribute('position',new T.Float32BufferAttribute(o,3))});
  // inside of the mouth: dark back wall, two rows of teeth, tongue
  const patch=(y0,y1,w,off,ref,nv)=>{const g=new T.PlaneGeometry(1,1,10,nv||4),a=g.attributes.position;for(let i=0;i<a.count;i++){const y=lp(y0,y1,a.getY(i)+.5);const an=Math.asin(cl((a.getX(i)*2)*w/.092,-1,1));d.hPt(an,ref==null?y:ref,off,q);a.setXYZ(i,q[0],y,q[2])}g.computeVertexNormals();return g};
  const mk=(g,m,c)=>{const o=new T.Mesh(g,m);o.receiveShadow=o.castShadow=false;d.H.add(o);cat.set(o,c);return o};
  const dark=X.M('#1c0506',{det:0}),tooth=d.grill==='gold'?X.M('#e0b13c',{shininess:130,specular:0xfff0b0,det:0}):d.grill==='ice'?X.M('#eef9ff',{shininess:150,specular:0xffffff,emissive:0x223344,det:0}):d.grill==='ruby'?X.M('#c4142a',{shininess:130,det:0}):X.M('#ece5d8',{shininess:60,det:0});
  mk(patch(.03,.088,.046,-.0125,null,8),dark,['face']);
  mk(patch(.0565,.0705,.034,-.0052,ML,2),tooth,['rig','head']);mk(patch(.0525,.0605,.03,-.0068,ML,2),tooth,['rig','jaw']);
  if(d.grill==='braces')mk(patch(.0615,.0632,.034,-.0043,ML,1),X.M('#8f969e',{shininess:120,specular:0xffffff,det:0}),['rig','head']);
  const tg=new T.SphereGeometry(1,10,6);d.hPt(0,ML,-.024,q);tg.scale(.021,.0055,.019);tg.translate(0,.0515,q[2]);mk(tg,X.M('#8c3440',{shininess:50,det:0}),['rig','jaw'])}

// ---------- pose channels ----------
// body px..  h=hips s=spine c=chest n=head (rotations) | feet a=left b=right: outward x, lift y, forward z, toe-out w, heel pitch p, knee out k
// arms l/r: wrist target x(outward) y z, elbow swivel s, forearm twist t (+ palm down), wrist flex f, deviation d, space q (0 root, 1 chest, 2 head), finger curls i m k, thumb h
const KEYS='px py pz hx hy hz sx sy sz cx cy cz nx ny nz ax ay az aw ap ak bx by bz bw bp bk lx ly lz ls lt lf ld lq li lm lk lh rx ry rz rs rt rf rd rq ri rm rk rh lc lg rc rg jaw smi wid rnd lup ldn brL brR fur eyx eyy lid mk'.split(' ');
const ARM=['l','r'].map(c=>({x:c+'x',y:c+'y',z:c+'z',s:c+'s',t:c+'t',f:c+'f',d:c+'d',q:c+'q',i:c+'i',m:c+'m',k:c+'k',h:c+'h',c:c+'c',g:c+'g'}));
const LEG=['a','b'].map(c=>({x:c+'x',y:c+'y',z:c+'z',w:c+'w',p:c+'p',k:c+'k'}));
const ARMK=[];ARM.forEach(a=>['x','y','z','s','t','f','d','q','i','m','k','h','c','g'].forEach(k=>ARMK.push(a[k])));const isArm={};ARMK.forEach(k=>isArm[k]=1);
const FACEK='jaw smi wid rnd lup ldn brL brR fur eyx eyy lid'.split(' '),isFace={};FACEK.forEach(k=>isFace[k]=1);
const BODYK=KEYS.filter(k=>!isArm[k]&&!isFace[k]);
const blank=()=>{const p={};for(const k of KEYS)p[k]=0;return p};
const arm=(p,i,x,y,z,s,t,f,d,q)=>{const a=ARM[i];p[a.x]=x;p[a.y]=y;p[a.z]=z;p[a.s]=s||0;p[a.t]=t||0;p[a.f]=f||0;p[a.d]=d||0;p[a.q]=q==null?1:q};
const armTo=(p,i,w,x,y,z,s,t,f,d,q)=>{if(w<=0)return;const a=ARM[i];p[a.x]+=(x-p[a.x])*w;p[a.y]+=(y-p[a.y])*w;p[a.z]+=(z-p[a.z])*w;p[a.s]+=((s||0)-p[a.s])*w;p[a.t]+=((t||0)-p[a.t])*w;p[a.f]+=((f||0)-p[a.f])*w;p[a.d]+=((d||0)-p[a.d])*w;p[a.q]+=((q==null?1:q)-p[a.q])*w};
const fing=(p,i,a,b,c,h)=>{const q=ARM[i];p[q.i]=a;p[q.m]=b==null?a:b;p[q.k]=c==null?(b==null?a:b):c;p[q.h]=h||0};
const fingTo=(p,i,w,a,b,c,h)=>{const q=ARM[i];p[q.i]+=(a-p[q.i])*w;p[q.m]+=(b-p[q.m])*w;p[q.k]+=(c-p[q.k])*w;p[q.h]+=((h||0)-p[q.h])*w};
const mx=(p,k,v,w)=>{p[k]+=(v-p[k])*w};

// ---------- solver: channels -> bones ----------
const _e=new T.Euler(0,0,0,'YXZ'),qa=new Q4(),qb=new Q4(),va=new V3(),vb=new V3(),vc=new V3(),vd=new V3(),ve=new V3(),vf=new V3(),bx=new V3(),by=new V3(),bz=new V3(),mb=new M4(),ONE=new V3(1,1,1);
const setE=(o,x,y,z)=>{_e.set(x,y,z,'YXZ');o.quaternion.setFromEuler(_e)};
function world(R,n,par){const o=R.b[n],m=R.mW[n],q=R.qW[n];mb.compose(o.position,o.quaternion,ONE);if(par){m.multiplyMatrices(R.mW[par],mb);q.multiplyQuaternions(R.qW[par],o.quaternion)}else{m.copy(mb);q.copy(o.quaternion)}}
const at=(m,v)=>v.applyMatrix4(m);
function basis(q,x,y,z){mb.makeBasis(x,y,z);q.setFromRotationMatrix(mb)}
function toSpace(R,q,v){if(q<=0)return v;ve.copy(v).sub(R.A.chest);at(R.mW.chest,ve);v.lerp(ve,Math.min(1,q));if(q>1){vf.copy(R._raw).sub(R.A.head);at(R.mW.head,vf);v.lerp(vf,Math.min(1,q-1))}return v}
function solveArm(R,p,i,tx){const s=SD[i],sx=i?1:-1,a=ARM[i],b=R.b,L1=R.U1,L2=R.U2;
  const Sx=va.copy(R.bp['ar'+s]);at(R.mW['cl'+s],Sx);
  const d=vb.subVectors(tx,Sx);let D=d.length();const mxr=L1+L2-.004;const n=vc.copy(d).multiplyScalar(1/(D||1));if(D>mxr-.03)D=mxr-.03*Math.exp(-(D-mxr+.03)/.03);D=Math.max(D,.09);
  const A=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(1e-6,L1*L1-A*A)),sw=p[a.s];
  const e=vd.set(sx*S(sw),-Cs(sw),-.38).normalize().applyQuaternion(R.qW.chest);e.addScaledVector(n,-e.dot(n));if(e.lengthSq()<1e-5)e.set(0,0,-1);e.normalize();
  const K=ve.copy(Sx).addScaledVector(n,A).addScaledVector(e,h);by.subVectors(Sx,K).normalize();bz.copy(e).multiplyScalar(-1);bz.addScaledVector(by,-bz.dot(by)).normalize();bx.crossVectors(by,bz);
  basis(qa,bx,by,bz);qb.copy(R.qW['cl'+s]).invert();b['ar'+s].quaternion.multiplyQuaternions(qb,qa);
  const phi=PI-Math.acos(cl((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1)),tw=-sx*p[a.t]*.5;
  _e.set(-phi,0,0,'XYZ');b['el'+s].quaternion.setFromEuler(_e);qa.setFromAxisAngle(vf.set(0,1,0),tw);b['el'+s].quaternion.multiply(qa);
  b['ha'+s].quaternion.copy(qa);_e.set(-p[a.d],0,-sx*p[a.f],'XYZ');qb.setFromEuler(_e);b['ha'+s].quaternion.multiply(qb);
  world(R,'ar'+s,'cl'+s);world(R,'el'+s,'ar'+s);world(R,'ha'+s,'el'+s)}
const tgt=new V3(),err=new V3(),mth=new V3();
function solve(c,p){const u=c.userData,R=u.rig,b=R.b,bp=R.bp,hs=R.hs;
  b.hips.position.set(bp.hips.x+p.px,bp.hips.y+p.py,bp.hips.z+p.pz);setE(b.hips,p.hx,p.hy,p.hz);setE(b.spine,p.sx,p.sy,p.sz);setE(b.chest,p.cx,p.cy,p.cz);
  setE(b.neck,p.nx*.42,p.ny*.4,p.nz*.45);setE(b.head,p.nx*.58,p.ny*.6,p.nz*.55);
  for(let i=0;i<2;i++){const sx=i?1:-1,a=ARM[i],s=SD[i],up=p[a.c]+.32*ss(.02,.45,p[a.y]-1.39);setE(b['cl'+s],0,-sx*(p[a.g]+.22*ss(.3,.62,p[a.z])),sx*up)}
  world(R,'hips');world(R,'spine','hips');world(R,'chest','spine');world(R,'neck','chest');world(R,'head','neck');world(R,'clL','chest');world(R,'clR','chest');
  // arms
  for(let i=0;i<2;i++){const sx=i?1:-1,a=ARM[i];tgt.set(sx*p[a.x],p[a.y]+R.dy,p[a.z]);(R._raw=R._raw||new V3()).copy(tgt);toSpace(R,p[a.q],tgt);solveArm(R,p,i,tgt);
    if(i&&p.mk>.01){for(let k=0;k<3;k++){err.copy(R.micTip);at(R.mW.haR,err);mth.copy(R.mouth);at(R.mW.head,mth);err.sub(mth).multiplyScalar(-p.mk);tgt.add(err);solveArm(R,p,1,tgt)}}
    const s=SD[i],F=(n,v)=>{b[n].quaternion.setFromAxisAngle(vf.set(0,0,1),-sx*v)};F('i1'+s,p[a.i]*1.05);F('i2'+s,p[a.i]*1.25);F('m1'+s,p[a.m]*1.05);F('m2'+s,p[a.m]*1.25);F('p1'+s,p[a.k]*1.05);F('p2'+s,p[a.k]*1.25);
    const h=p[a.h];_e.set(h>0?.3*h:h*1.02,0,h>0?-sx*.75*h:-sx*.2*h,'XYZ');b['th'+s].quaternion.setFromEuler(_e)}
  // legs: ankle target rolls over the ball of the foot (heel up) or the heel (toes up)
  for(let i=0;i<2;i++){const sx=i?1:-1,l=LEG[i],s=SD[i],yaw=sx*p[l.w],pt=p[l.p],L1=R.L1,L2=R.L2;
    const fz=pt>0?.105:-.095,cy=Cs(yaw),sy=S(yaw);let oy=.085,oz=-fz;const cp=Cs(pt),sp=S(pt),ry=oy*cp-oz*sp,rz=oy*sp+oz*cp;
    const Ax=sx*(R.hx+p[l.x])+sy*(fz+rz),Ay=ry+p[l.y],Az=p[l.z]+cy*(fz+rz);
    const H=va.copy(bp['lg'+s]);at(R.mW.hips,H);const n=vb.set(Ax,Ay,Az).sub(H);let D=n.length();n.multiplyScalar(1/(D||1));const M=L1+L2-.002;if(D>M-.02)D=M-.02*Math.exp(-(D-M+.02)/.02);D=Math.max(D,.12);
    const ang=yaw*.55+p.hy*.55+sx*p[l.k],f=vc.set(S(ang),0,Cs(ang));f.addScaledVector(n,-f.dot(n));if(f.lengthSq()<1e-5)f.set(0,1,0);f.normalize();
    const A=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(1e-7,L1*L1-A*A)),K=vd.copy(H).addScaledVector(n,A).addScaledVector(f,h);
    by.subVectors(H,K).normalize();bz.copy(f);bz.addScaledVector(by,-bz.dot(by)).normalize();bx.crossVectors(by,bz);basis(qa,bx,by,bz);qb.copy(R.qW.hips).invert();b['lg'+s].quaternion.multiplyQuaternions(qb,qa);
    const th=PI-Math.acos(cl((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1));b['kn'+s].quaternion.setFromAxisAngle(vf.set(1,0,0),th);qa.multiply(b['kn'+s].quaternion);
    _e.set(pt,yaw,0,'YXZ');qb.setFromEuler(_e);b['ft'+s].quaternion.copy(qa.invert()).multiply(qb);b['to'+s].quaternion.setFromAxisAngle(vf.set(1,0,0),-cl(pt,0,.95)*(p[l.y]<.05?1:.5))}
  // face
  const jw=cl(p.jaw,0,1.25);b.jaw.quaternion.setFromAxisAngle(vf.set(1,0,0),jw*.27);
  b.lipU.position.set(bp.lipU.x,bp.lipU.y+(p.lup*.007-p.rnd*.001)*hs,bp.lipU.z+p.rnd*.005*hs);b.lipD.position.set(bp.lipD.x,bp.lipD.y+(-p.ldn*.006+p.rnd*.001)*hs,bp.lipD.z+p.rnd*.005*hs);
  for(let i=0;i<2;i++){const sx=i?1:-1,s=SD[i],k=bp['co'+s];b['co'+s].position.set(k.x+sx*(p.wid*.007+Math.max(0,p.smi)*.004-p.rnd*.017)*hs,k.y+(p.smi*.0095-jw*.011)*hs,k.z+(p.rnd*.007-p.wid*.002-jw*.003)*hs);
    const w=bp['bw'+s],br=i?p.brR:p.brL;b['bw'+s].position.set(w.x-sx*p.fur*.004*hs,w.y+(br*.0085-Math.max(0,p.fur)*.0045)*hs,w.z);b['bw'+s].quaternion.setFromAxisAngle(vf.set(0,0,1),sx*p.fur*.26);
    const r=bp['ir'+s];b['ir'+s].position.set(r.x+cl(p.eyx,-1,1)*.0062*hs,r.y+cl(p.eyy,-1,1)*.0042*hs,r.z+.0004-abs(p.eyx)*.0006);
    if(R.HD){qa.setFromAxisAngle(vf.set(1,0,0),cl(p.lid-cl(p.eyy,-1,1)*.16,-.22,1)*(1.42-R.lidR));_e.set(0,sx*.32,0,'XYZ');b['ld'+s].quaternion.setFromEuler(_e).multiply(qa)}}}

// ---------- personalities: how each person stands, moves, talks and raps ----------
// e energy, w stance width, sl slouch, hd head tilt, chin (+ up), gs gesture size, gr groove, off offbeat amount; hold = resting arms, fid = habits, wk = walk, mv = dance moves, tk = talking hands, rap = stage style, f = resting face
const ST0={e:1,w:.02,sl:.03,hd:0,chin:0,gs:1,gr:.6,off:0,still:0,hold:['loose','loose','pocket','cross'],fid:['look','scratch','roll','phone','fit','dust','neck'],wk:{sw:1,dip:1,arm:1},mv:['two','bounce','lean','wave'],tk:['open','chop','point','both','count','chest','flick'],rap:'cool',f:{}};
const STY={
  me:{e:1,hold:['loose','pocket','loose','front'],fid:['look','scratch','roll','phone','fit','dust','neck','stretch','air'],rap:'rage',mv:['two','bounce','lean','milly','jerk'],f:{lid:.06}},
  sunny:{e:.5,sl:.09,hd:.07,gs:.7,gr:1,hold:['cup','loose','pocket'],fid:['look','neck','nod'],wk:{sw:1.5,dip:1.5,arm:.6},mv:['lean','two','lean','wave'],tk:['open','flick','count'],rap:'slow',f:{lid:.38,smi:.18}},
  jolly:{e:.85,w:0,hd:-.1,gs:.8,hold:['cross','hip','front'],fid:['hair','look','fit','phone'],wk:{sw:1.35,dip:.6,arm:.8,cat:.6},mv:['wave','two','sway'],tk:['open','chest','flick'],rap:'rage',f:{smi:-.18,lid:.14,fur:-.3}},
  brick:{e:1.45,w:.05,sl:.12,chin:-.1,gs:1.35,gr:1.3,hold:['pocket','loose'],fid:['roll','neck','air','dust'],mv:['jump','bounce','milly'],tk:['chop','point','flick'],rap:'rage',f:{fur:.35,lid:.12}},
  eightd:{e:1.55,w:.03,sl:.06,gs:1.3,gr:1.2,hold:['loose','loose'],fid:['scratch','air','look','roll','nose','nod'],wk:{sw:1.2,dip:1.6,arm:1.4},mv:['jerk','bounce','jump','milly'],tk:['chop','count','both','point'],rap:'rage',f:{brL:.35,brR:.2,smi:.15}},
  dstroy:{e:1.2,w:.03,sl:.05,gs:1.1,gr:1.1,hold:['loose','front','pocket'],fid:['hat','scratch','phone','look','air'],mv:['jump','jerk','two'],tk:['both','open','chop'],rap:'rage',f:{brL:.25,brR:.25}},
  grim:{e:1.2,w:.07,sl:-.07,chin:.16,gs:1.6,gr:1.2,off:.37,hold:['hip','chain','loose'],fid:['fit','air','dust','flex','hair'],wk:{sw:2.1,dip:2,arm:1.6},mv:['robot','jerk','milly','two'],tk:['both','point','chest','shrug'],rap:'goof',f:{smi:.35,brL:.75,brR:-.1,lid:.1}},
  ben:{e:.45,w:.05,sl:-.02,chin:-.07,gs:.75,gr:.35,still:.8,hold:['front','front','behind'],fid:['neck','chainfix'],wk:{sw:.7,dip:.6,arm:.6},mv:['lean','bounce'],tk:['point','chop','open'],rap:'dark',f:{fur:.4,lid:.2,smi:-.12}},
  fuze:{e:1.5,w:.05,sl:.05,chin:-.05,gs:1.45,gr:.6,hold:['fists','fists','hip'],fid:['phone','neck','air','roll','face'],wk:{sw:.9,dip:1,arm:1.5},mv:['bounce','jump','jerk'],tk:['point','chop','both','point','flick'],rap:'rage',f:{fur:.95,smi:-.4,lid:.05,brL:-.2,brR:-.2}},
  sofanta:{e:.8,sl:0,hd:.06,chin:.05,gr:1,hold:['pocket','chain','loose'],fid:['fit','look','hair','nod','watch'],wk:{sw:1.3,dip:1.1,arm:.9},mv:['two','lean','milly','wave'],tk:['open','chest','count','flick'],rap:'cool',f:{smi:.4,lid:.12,brL:.2}},
  smudgo:{e:.35,still:.9,chin:.08,gs:.6,gr:.2,hold:['pocket','front'],fid:['neck','look'],mv:['robot','lean'],tk:['flick','open'],rap:'dark',f:{lid:.3,smi:-.1}},
  infant:{e:1.15,w:.03,sl:.07,hd:.06,hold:['pouch','pocket','hip'],fid:['kick','hat','scratch','look','air'],wk:{sw:1.2,dip:1.3,arm:1.1},mv:['two','bounce','jerk'],tk:['point','flick','both','open'],rap:'cool',f:{smi:.22,brL:.3}},
  beam:{e:1.6,w:.05,sl:.02,hd:.12,gs:1.5,gr:1.4,hold:['loose','hip'],fid:['air','flex','scratch','look','stretch','kick'],wk:{sw:1.9,dip:2,arm:1.7},mv:['robot','jump','jerk','milly','wave'],tk:['both','shrug','point','count'],rap:'goof',f:{smi:.55,brL:.5,brR:.5,lid:-.08}},
  webb:{e:.4,still:.7,sl:.02,hold:['cross','cross','front'],fid:['nod','chin','neck'],mv:['bounce','lean'],tk:['open','chop'],gs:.65,rap:'dark',f:{lid:.18}},
  rbmax:{e:1.4,w:.04,gs:1.4,gr:1.1,hold:['loose','front','hip'],fid:['air','phone','look','roll','stretch'],mv:['bounce','two','milly'],tk:['both','open','count','chest'],rap:'cool',f:{smi:.5,brL:.35,brR:.35}},
  bruck:{e:1.7,w:.05,gs:1.6,hold:['loose','fists'],fid:['face','air','look'],tk:['both','point','shrug','chop'],f:{brL:.5,brR:.5,smi:.2}},
  solo:{e:1.35,w:.06,chin:.06,gs:1.35,hold:['fists','loose','cross'],fid:['roll','neck','air','dust'],tk:['point','chop','flick','point'],rap:'rage',f:{fur:.5,smi:.1,brL:.2}},
  scare:{e:.85,sl:.05,gr:1.2,chin:.03,hold:['loose','pocket'],fid:['nod','look','fit','nod'],wk:{sw:1.4,dip:1.3,arm:.8},mv:['two','lean','bounce'],tk:['count','open','flick'],rap:'cool',f:{smi:.15,lid:.2}},
  tre:{e:1.15,w:.03,sl:.03,gs:1.1,gr:1,hold:['loose','pocket','cross'],fid:['dust','look','nod','phone','roll'],mv:['two','bounce','milly','lean'],tk:['open','chest','both','point'],f:{smi:.35,brL:.15,brR:.15}},
  cherry:{e:1.15,w:0,hd:.09,chin:.06,gs:1.2,gr:1.1,hold:['hip','hip','cross'],fid:['hair','fit','phone','look'],wk:{sw:1.6,dip:.6,arm:.9,cat:1},mv:['wave','sway','two','bounce'],tk:['flick','open','point','chest'],rap:'rage',f:{smi:.2,brL:.45,lid:.16}},
  mom:{e:.7,w:-.005,hd:.08,sl:.03,gr:.2,hold:['front','hip','cross'],fid:['look','chin'],tk:['open','chest','point'],mv:['two','sway'],f:{smi:.3,brL:.2,brR:.2,fur:-.2}},
  cop:{e:.7,w:.06,sl:-.04,chin:.04,gr:0,hold:['belt','belt','cross'],fid:['look','neck'],tk:['open','point','chop'],f:{fur:.35,lid:.08}},
  judge:{e:.5,gr:0,still:.6,hold:['front'],fid:['look'],tk:['chop','point'],f:{fur:.35,lid:.2}},
  lawyer:{e:.85,gr:.1,sl:-.03,hold:['front','cross'],fid:['look','phone','watch'],tk:['open','count','chop'],f:{brL:.1}},
  vanta:{e:.6,still:.6,w:.05,chin:-.06,hold:['front','cross','pocket'],fid:['neck','look'],rap:'dark',tk:['point','chop'],f:{fur:.25,lid:.22}},
  kxdd:{e:1.3,sl:.1,gr:1.3,hold:['pocket','loose'],fid:['nod','air','roll'],rap:'rage',mv:['jump','bounce','jerk']},
  hex:{e:1.35,sl:.08,gr:1.2,hold:['loose','pocket'],fid:['air','neck','roll'],rap:'rage',f:{fur:.2}},
  morgue:{e:.6,sl:.13,chin:-.1,hold:['front','loose','pocket'],fid:['neck','look'],rap:'dark',f:{lid:.3,smi:-.2}},
  six:{e:1.25,w:.05,gs:1.2,hold:['loose','chain'],fid:['hat','dust','fit'],mv:['jerk','two','milly'],rap:'cool',f:{smi:.2,brL:.3}},
  glo:{e:.9,sl:.08,gr:1.1,hd:.08,hold:['pouch','pocket'],fid:['nod','scratch','phone'],mv:['two','lean','wave'],rap:'slow',f:{smi:.25,lid:.25}}
};
let WHO=null;const lsig=l=>l?[l.body||'m',l.hair,l.hairCol||'',l.top,l.topCol||'',l.shoes||'',l.skin].join():'';
function who(L){if(!WHO){WHO={};try{if(typeof NPC!=='undefined')Object.keys(NPC).forEach(k=>WHO[lsig(Object.assign({},DEFLOOK,NPC[k]))]=k);if(typeof RIVALS!=='undefined')RIVALS.forEach(r=>WHO[lsig(Object.assign({},DEFLOOK,r.look))]=r.id)}catch(e){}}return WHO[lsig(L)]}
function styleOf(L,me){if(me)return Object.assign({},ST0,STY.me);const id=who(L),h=q=>{const s=lsig(L);let n=7;for(let i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))%9973;return hsh(n,q)};
  if(id&&STY[id])return Object.assign({id},ST0,STY[id]);
  const fem=L.body==='f',b={id,e:.65+h(1)*.8,w:fem?.0:.01+h(2)*.05,sl:.0+h(3)*.09,hd:(h(4)-.5)*.16,gs:.8+h(5)*.6,gr:.4+h(6)*.8,wk:{sw:.8+h(7)*.8,dip:.7+h(8)*.8,arm:.7+h(9)*.6,cat:fem?.6:0},rap:['cool','rage','dark','slow'][h(10)*4|0]};
  const H=['loose','pocket','cross','front','chain','hip'].concat(['hoodie','camohoodie'].includes(L.top)?['pouch','pouch']:[]);b.hold=['loose',H[h(11)*H.length|0],H[h(12)*H.length|0]].concat(fem?['hip']:[]);
  const F=['look','scratch','roll','phone','fit','dust','neck','nod','chin','watch','hair'].concat(L.hat&&L.hat!=='none'?['hat','hat']:[]);b.fid=[0,1,2,3].map(i=>F[h(13+i)*F.length|0]);
  const Mv=['two','bounce','lean','wave','jerk','milly','sway'];b.mv=[0,1,2,3].map(i=>Mv[h(20+i)*Mv.length|0]);b.f={smi:(h(30)-.4)*.4,brL:(h(31)-.3)*.4,brR:(h(32)-.3)*.4,lid:h(33)*.2,fur:(h(34)-.6)*.4};
  return Object.assign({},ST0,b)}

// ---------- clock: everybody moves to the track that is actually playing ----------
const CK={b:0,bpm:84,on:false,g:0,lead:0};
function clock(dt){let q=null;try{q=typeof AU!=='undefined'&&AU.beat?AU.beat():null}catch(e){}
  CK.on=!!q;const bpm=q?q.bpm:92,half=bpm>112?2:1;CK.bpm=bpm/half;CK.b+=dt*bpm/60;if(q){let d=q.b-CK.b;if(abs(d)>1.5)CK.b=q.b;else CK.b+=d*Math.min(1,dt*3)}
  CK.g=CK.b/half}
const dn=g=>.5+.5*Cs(TAU*g);// 1 exactly on the beat, 0 between beats
const hit=(g,k)=>Math.exp(-(g-Math.floor(g))*(k||5));

// ---------- resting arms ----------
const HOLD={
  loose(p,s){const t=s.t;for(let i=0;i<2;i++){const n=nz(t*.35+i*7,s.sd);arm(p,i,.232+n*.008,.828,.045+nz(t*.28+i*3,s.sd+2)*.022,.45,.3,.12,0,1);fing(p,i,.1+n*.06,.28,.38,.12)}},
  pocket(p,s){for(let i=0;i<2;i++){arm(p,i,.19,.935,.07,1.05,.25,.1,0,1);fing(p,i,.15,.2,.25,.1);p[ARM[i].c]+=.05}},
  pouch(p,s){for(let i=0;i<2;i++){arm(p,i,.085,1.03,.165,.95,.35,.25,0,1);fing(p,i,.3,.3,.3,.2)}},
  cross(p,s){arm(p,1,-.07,1.185,.235,.62,.55,.35,0,1);arm(p,0,-.075,1.235,.185,.62,.5,.2,0,1);fing(p,0,.3,.4,.5,.2);fing(p,1,.35,.45,.5,.3);p.lg=p.rg=.16;p.sx+=-.02},
  front(p,s){arm(p,1,-.005,.93,.19,.7,.45,.35,0,1);arm(p,0,.0,.915,.165,.7,.5,.25,0,1);fing(p,0,.5,.6,.6,.3);fing(p,1,.55,.65,.7,.4);p.lg=p.rg=.08},
  behind(p,s){arm(p,1,.02,.95,-.15,.9,-.4,.2,0,1);arm(p,0,.02,.92,-.17,.9,-.4,.2,0,1);fing(p,0,.5);fing(p,1,.5);p.lg=p.rg=-.16;p.cx-=.04},
  hip(p,s){const i=s.side;HOLD.loose(p,s);arm(p,i,.235,1.0,.035,1.55,-.35,-.55,0,1);fing(p,i,.25,.3,.35,-.1);p.hz+=(i?1:-1)*.03;p[ARM[i].c]+=.04},
  chain(p,s){const i=s.side;HOLD.loose(p,s);arm(p,i,.03,1.2,.215,.45,.35,.5,0,1);fing(p,i,.7,.85,.95,.5)},
  belt(p,s){for(let i=0;i<2;i++){arm(p,i,.175,1.0,.12,1.15,.35,.35,0,1);fing(p,i,.5,.6,.7,-.2)}},
  fists(p,s){for(let i=0;i<2;i++){const n=nz(s.t*2.1+i*5,s.sd)*.01;arm(p,i,.25+n,.85,.09,.75,.55,.05,0,1);fing(p,i,1.15,1.2,1.2,.9)}},
  cup(p,s){HOLD.loose(p,s);const sip=s.sip||0;arm(p,1,lp(.17,.05,sip),lp(1.14,1.44,sip),lp(.27,.245,sip),.35,lp(0,-.1,sip),.0,lp(-.1,.35,sip),lp(1,2,sip));fing(p,1,.62,.66,.7,.35);p.nx-=.2*sip;s.prop='cup'}
};
// ---------- little habits (k runs 0..1, w fades the pose in and out) ----------
const FID={
  look:{d:2.6,f(p,s,k,w){const q=S(k*PI)*(s.side?1:-1);p.ny+=q*.75;p.cy+=q*.14;p.nx+=.03}},
  scratch:{d:2.3,f(p,s,k,w){const i=s.side,o=S(s.t*21)*.012;armTo(p,i,w,.1+o,1.66,-.035,1.25,.55,.55,0,2);fingTo(p,i,w,.35,.4,.45,.1);p.nz+=(i?-1:1)*.12*w;p.nx+=.1*w}},
  nose:{d:1.5,f(p,s,k,w){const i=s.side;armTo(p,i,w,.015+S(k*18)*.008,1.52,.2,.5,.8,.5,0,2);fingTo(p,i,w,.4,1,1.1,.3);p.nx+=.1*w}},
  roll:{d:2,f(p,s,k,w){const a=k*TAU*2;p.lc+=(.1+.1*S(a))*w;p.rc+=(.1+.1*S(a))*w;p.lg+=.16*Cs(a)*w;p.rg+=.16*Cs(a)*w;p.nz+=.09*S(a*.5)*w}},
  neck:{d:1.9,f(p,s,k,w){p.nz+=kf(k,[0,0,.22,.36,.34,.4,.4,.33,.62,-.38,.72,-.4,.8,-.32,1,0]);p.lc+=.04*w;p.rc+=.04*w}},
  stretch:{d:3.4,f(p,s,k,w){for(let i=0;i<2;i++){armTo(p,i,w,.13,1.99,.02,1.2,.3,-.5,0,1);fingTo(p,i,w,-.05,-.05,-.05,-.1)}p.cx-=.16*w;p.nx-=.16*w;p.sx-=.06*w;p.ap=p.bp=.3*S(k*PI)*w;p.jaw+=.55*ss(.2,.45,k)*ss(.85,.55,k);p.lid+=.7*w}},
  phone:{d:5.2,f(p,s,k,w){const i=1;armTo(p,i,w,.075,1.235,.3,.3,-.85,.15,.35,1);fingTo(p,i,w,.42,.45,.5,.25+.18*Math.max(0,S(s.t*7)));p.nx+=.4*w;p.ny+=.1*w;p.gz=1-w;p.eyy-=.5*w;s.prop=k>.12&&k<.9?'phone':null;p.smi+=.2*w*(nz(s.t,3)>.1?1:0)}},
  fit:{d:2.8,f(p,s,k,w){p.nx+=.5*w;p.ny+=S(k*TAU)*.22*w;p.sx+=.06*w;p.gz=1-w;p.eyy-=.4*w;p.ap+=.28*S(cl((k-.45)*4,0,1)*PI);for(let i=0;i<2;i++){armTo(p,i,w*.8,.19,1.0,.16,.7,.6,.3,0,1);fingTo(p,i,w,.7,.8,.8,.5)}}},
  dust:{d:1.8,f(p,s,k,w){const i=s.side,q=S(cl((k-.2)*2.2,0,1)*PI*3);armTo(p,i,w,-.155+q*.05,1.44+q*.012,.105,.55,.9,.25,0,1);fingTo(p,i,w,.08,.1,.12,.1);p.ny+=(i?-1:1)*.42*w;p.nx+=.16*w;p.eyy-=.3*w}},
  hat:{d:1.9,f(p,s,k,w){const i=s.side,q=S(cl((k-.25)*2,0,1)*TAU)*.015;armTo(p,i,w,.06,1.72+q,.2,.95,.75,.2,0,2);fingTo(p,i,w,.45,.55,.7,.6);p.nx+=.12*w}},
  hair:{d:1.9,f(p,s,k,w){const i=s.side;armTo(p,i,w,lp(.08,.19,ss(.25,.7,k)),lp(1.73,1.6,ss(.25,.7,k)),lp(.12,-.04,ss(.25,.7,k)),1.3,.3,.1,0,2);fingTo(p,i,w,.15,.2,.25,.05);p.nz+=(i?1:-1)*.14*w;p.ny+=(i?-1:1)*.2*S(k*PI)}},
  watch:{d:2,f(p,s,k,w){armTo(p,0,w,.05,1.24,.3,.75,.95,.05,0,1);fingTo(p,0,w,.8,.9,.9,.6);p.nx+=.36*w;p.ny+=.12*w;p.gz=1-w}},
  chin:{d:3.6,f(p,s,k,w){armTo(p,1,w,.025,1.485,.2,.25,.2,.35,0,2);fingTo(p,1,w,.55,.95,1.05,.25);armTo(p,0,w,-.02,1.17,.2,.55,.8,.2,0,1);p.nx+=.05*w;p.nz+=.05*w;p.eyy+=.35*w}},
  nod:{d:3,f(p,s,k,w){p.nx+=.13*dn(CK.g)*w;p.smi+=.12*w;p.py-=.012*dn(CK.g)*w}},
  air:{d:2.4,f(p,s,k,w){// quietly rapping to themselves
    const c=S(CK.g*TAU*2);armTo(p,1,w,.13,1.24+c*.035,.32+c*.03,.6,.4,.1,0,1);fingTo(p,1,w,.15,.9,.6,.2);p.nx+=.1*dn(CK.g*2)*w;s.mum=Math.max(s.mum||0,w)}},
  kick:{d:1.9,f(p,s,k,w){const q=S(cl((k-.2)/.6,0,1)*PI*2);p.free=1;p.bz+=.13*q*w;p.by+=.05*w*abs(Cs(k*PI*2));p.bp-=.2*w*q;p.px-=.05*w;p.nx+=.3*w;p.gz=1-w*.8}},
  flex:{d:2.6,f(p,s,k,w){for(let i=0;i<2;i++){armTo(p,i,w,.36,1.62,.1,1.35,-.3,.5,0,1);fingTo(p,i,w,1.2,1.2,1.2,.9)}p.cx-=.12*w;p.nx-=.05*w;p.ny+=S(k*TAU)*.5*w;p.smi+=.4*w}},
  face:{d:1.7,f(p,s,k,w){armTo(p,1,w,.02,1.6,.18,.7,.95,.2,0,2);fingTo(p,1,w,.12,.15,.2,.3);p.nx+=.26*w;p.nz+=.07*w;p.lid+=.7*w;p.ny+=S(k*18)*.06*w}},
  chainfix:{d:2,f(p,s,k,w){armTo(p,1,w,.02,1.24+S(k*12)*.012,.215,.45,.35,.5,0,1);fingTo(p,1,w,.7,.9,1,.5);p.nx+=.12*w}}
};
// ---------- talking hands ----------
const TK={
  open(p,i,w,k,s){const g=s.st.gs,o=S(k*PI);armTo(p,i,w,.24+.08*g*o,1.13-.03*o,.33+.03*o,.42,-1.0,-.08,0,1);fingTo(p,i,w,.05,.14,.22,0)},
  chop(p,i,w,k,s){const o=S(k*PI*3)*.06*s.st.gs;armTo(p,i,w,.14,1.17+o,.36,.45,.05,.05,-.1+o*2,1);fingTo(p,i,w,.02,.06,.1,.05);p.nx+=o*.8*w},
  point(p,i,w,k,s){const o=S(k*PI*2)*.025;armTo(p,i,w,.1,1.3+o,.47,.55,.75,-.05+o*3,0,1);fingTo(p,i,w,-.12,1.15,1.2,.7);p.cy+=(i?-1:1)*.1*w},
  both(p,i,w,k,s){const o=S(k*PI)*s.st.gs;for(let j=0;j<2;j++){armTo(p,j,w,.25+.09*o,1.15+.03*o,.31,.45,-1.05,-.1,0,1);fingTo(p,j,w,.02,.1,.18,-.1)}},
  count(p,i,w,k,s){const o=abs(S(k*PI*3))*.02;armTo(p,i,w,.17,1.33+o,.3,.35,-.35,.05,0,1);const n=k*3|0;fingTo(p,i,w,-.1,n>0?-.05:1.2,n>1?0:1.2,.8)},
  chest(p,i,w,k,s){armTo(p,i,w,-.02,1.26,.205,.75,.55,.3,0,1);fingTo(p,i,w,.12,.16,.2,.1);p.nz+=(i?1:-1)*.05*w;p.nx+=.05*w},
  shrug(p,i,w,k,s){for(let j=0;j<2;j++){armTo(p,j,w,.31,1.17,.24,.35,-1.3,-.15,0,1);fingTo(p,j,w,0,.08,.16,-.15)}const o=S(k*PI);p.lc+=.16*o*w;p.rc+=.16*o*w;p.nz+=.12*o*w;p.brL+=.8*o*w;p.brR+=.8*o*w;p.smi-=.2*o},
  flick(p,i,w,k,s){const o=ss(.25,.6,k);armTo(p,i,w,lp(.03,.34,o),lp(1.28,1.2,o),.31,.65,lp(.8,-.2,o),lp(.5,-.35,o),0,1);fingTo(p,i,w,.1,.16,.24,.1);p.ny+=(i?-1:1)*.1*o*w}
};
// ---------- moods and faces ----------
const MOOD={neutral:{},happy:{smi:.6,brL:.25,brR:.25,lid:.06},angry:{fur:.95,brL:-.3,brR:-.3,smi:-.4,lid:.08,lup:.12},sad:{smi:-.5,brL:.3,brR:.3,fur:-.8,lid:.24},tired:{lid:.36,smi:-.16,brL:-.15,brR:-.15},shock:{brL:1.1,brR:1.1,lid:-.2,jaw:.4},cocky:{smi:.38,brL:.6,brR:-.05,lid:.18},pain:{fur:1.1,lid:.62,jaw:.28,wid:.6,smi:-.35},focus:{fur:.45,lid:.1},laugh:{smi:1,brL:.5,brR:.5,lid:.42,wid:.5}};
const LEX=[['laugh',/\b(ha(ha)+|lmao|lol|laugh(s|ed|ing)?|joke)\b/i],['angry',/\b(fight|smoke with|beef|ducking|mad|angry|yell(s|ed|ing)?|scream(s|ed)?|hate|liar|snake|threat|punch|war|disrespect)\b/i],['sad',/\b(cry(ing)?|tears?|miss(ed|ing)? (you|him|her|them)|funeral|goodbye|alone|lonely|empty|sorry|gone|lost|grief|passed away|hospital|quiet car|doesn't? answer)\b/i],['tired',/\b(tired|exhausted|4 am|5 am|no sleep|hungover|sore)\b/i],['shock',/\b(what\?!|no way|wait,? what|speechless|whole room (changes|stops))\b/i],['happy',/\b(smil(e|es|ing|ed)|love you|proud|celebrat|hug(s|ged)?|we did it|won|thank you|grin(s|ning)?|happy)\b/i]];
const moodOf=t=>{for(const [m,r] of LEX)if(r.test(t))return m;return /!{1,}|[A-Z]{4,} [A-Z]{3,}/.test(t)?'hype':null};

// ---------- speech: a line of text becomes mouth shapes ----------
const PH={a:[.85,.25,0,0],e:[.5,.55,0,0],i:[.38,.7,0,0],o:[.72,-.1,.75,0],u:[.36,-.2,.95,0],y:[.32,.45,0,0],w:[.16,-.2,.95,0],r:[.24,0,.45,0],l:[.32,.2,0,0],m:[0,0,0,1],b:[0,0,0,1],p:[0,0,0,1],f:[.08,.15,0,.7],v:[.08,.15,0,.7],h:[.4,.1,0,0],q:[.15,0,.7,0]};
function speech(text,dur){// -> [{t,s:[jaw,wide,round,press]}...], one entry per sound; punctuation leaves a breath
  const q=text.toLowerCase().replace(/&\w+;|<[^>]*>/g,' '),ev=[];let t=0,last='';
  for(const c of q){if(c===last&&/[a-z]/.test(c))continue;last=c;
    if(/[a-z0-9]/.test(c)){const s=PH[c]||[.2,.2,0,0];const v='aeiouy'.includes(c);ev.push({t,s,v});t+=v?1.5:.72}
    else if(/[.!?…]/.test(c)){ev.push({t,s:[.02,0,0,0],p:1});t+=4.2}else if(/[,;:—-]/.test(c)){ev.push({t,s:[.05,0,0,0],p:1});t+=2}else if(c===' ')t+=.35}
  const want=t*.062,k=want>dur?dur/want:1;ev.forEach(e=>{e.t*=.062*k});return {ev,d:t*.062*k}}
const sayTo=(c,text,dur)=>{const s=st8(c);const q=speech(text,Math.max(.6,dur));s.say=Object.assign(q,{t0:s.t+.12,i:0,text,q:/\?/.test(text),x:/!/.test(text)});s.gesT=0;const m=moodOf(text);s.lineMood=m;s.moodT=s.t+dur+.6};
function visNow(s,o){// writes jaw/wide/round/press of the current sound
  const q=s.say;if(!q)return false;const k=s.t-q.t0;if(k>q.d+.1){s.say=null;return false}if(k<0)return false;while(q.i<q.ev.length-1&&q.ev[q.i+1].t<=k)q.i++;const e=q.ev[q.i];o[0]=e.s[0];o[1]=e.s[1];o[2]=e.s[2];o[3]=e.s[3];o[4]=e.p?1:0;return true}
const vz=[0,0,0,0,0];
function rapVis(s,g){// syllables on the sixteenth grid with a pattern that changes every two bars, breaths at the end of the bar
  const n=Math.floor(g*4),f=g*4-n,bar=Math.floor(n/16),pt=Math.floor(bar/2)+s.sd,k=n&15,h=hsh(k*3+7,pt),trip=hsh(1,pt)>.6;
  const rest=k===15||(k===14&&hsh(2,bar+s.sd)>.4)||h<.16;if(rest)return [.06,0,0,0];
  const o=.45+.55*hsh(n,s.sd+3),r=hsh(n,s.sd+5),en=trip?abs(S(f*PI*1.5+.4)):Math.max(0,S(f*PI));return [o*en,r<.35?.6:0,r>.68?.85:0,f<.1&&r>.5?1:0]}

// ---------- stage work ----------
const bodyBounce=(p,s,a)=>{const d=dn(s.g);p.py-=a*(.25+.75*d);p.sx+=a*.5*d;p.cx+=a*.5*d};
function perform(p,s){const st=s.st,g=s.g=CK.g+st.off,en=cl(st.e,.55,1.5),r=st.rap,bt=Math.floor(g),f=g-bt,bar=Math.floor(g/4),d=dn(g),d2=dn(g*2),goof=r==='goof',rage=r==='rage'||goof,slow=r==='slow',dark=r==='dark';
  p.gz=.55;const sway=S(PI*g/2),side=Math.floor(g/8)%2?1:-1,sec=Math.floor(g/16);
  // feet: wide athletic base that re-plants every phrase
  p.plant=1;const lead=.09*side,wd=(rage?.1:.06)+st.w,stp=Math.floor(g/4+.5),sh=(hsh(stp,s.sd)-.5)*(slow||dark?.1:.2);
  p.ax=wd-sh;p.bx=wd+sh;p.az=-lead+(hsh(stp,s.sd+1)-.5)*.1;p.bz=lead+(hsh(stp,s.sd+2)-.5)*.1;p.aw=.28;p.bw=.28;
  p.py-=.03+(rage?.055:.035)*en*(.3+.7*d);p.px+=sway*(slow?.05:.035);p.pz+=.02;
  p.hy=sway*.1;p.hz=sway*.04;p.sx=.09+.07*d*en+(dark?.09:0);p.cx=.05*d;p.sy=-sway*.08;p.cy=sway*.16*en;p.cz=-sway*.05;p.lc=.05*d2;p.rc=.05;
  p.nx+=.05+(rage?.13:.09)*(d2-.35)*en;p.ny+=S(g*.9+s.sd)*.28;p.nz+=-sway*.07;p.nx-=st.chin;
  // drop: every fourth phrase the energy blows up into jumps
  const drop=rage&&((sec+s.sd|0)%2===0)&&((g%16)>=12);s.jump=drop;if(drop)jump(p,s,g,.15*en,1);
  // mic hand
  const call=!goof&&!s.booth&&((g%32)>=30);arm(p,1,.07,1.42,.21,.62+.22*S(g*.6+s.sd),-.05,.2,0,2);fing(p,1,1.0,1.1,1.15,.72);p.mk=call?0:1;
  if(call){armTo(p,1,1,.12,1.46,.6,.8,.2,-.1,0,1);p.nx-=.12;p.ny+=.3}
  // free hand: one idea per two beats
  const n=Math.floor(g/2),q=g/2-n,pick=hsh(n,s.sd+9),G=slow?['low','wave','open','low']:dark?['low','open','fist','point']:goof?['raise','flex','point','wave','chop','head']:rage?['raise','chop','fist','point','low','head']:['chop','wave','sign','open','point','low'];let k=G[pick*G.length|0];if(drop)k='raise';if(call)k='ear';
  const o=S(q*PI),e8=d2;
  if(k==='chop'){arm(p,0,.2,1.24+.09*e8*en,.4,.55,.15,.05,.1,1);fing(p,0,0,.05,.08,0)}
  else if(k==='raise'){arm(p,0,.24,1.8+.1*(1-d),.14,.8,.35,-.25+.5*d,0,1);fing(p,0,.02,.06,.1,-.05);p.lc+=.12;p.cz+=.05}
  else if(k==='fist'){arm(p,0,.2,1.38-.13*e8,.38,.7,.35,.1,0,1);fing(p,0,1.2,1.25,1.25,.95)}
  else if(k==='point'){arm(p,0,.2+.12*S(g*.7),1.4+.05*o,.52,.7,.75,0,0,1);fing(p,0,-.12,1.15,1.2,.75);p.ny+=-.15}
  else if(k==='low'){arm(p,0,.26,1.0-.06*d,.32,.7,1.35,-.35,0,1);fing(p,0,0,.05,.12,-.1)}
  else if(k==='wave'){arm(p,0,.3-.16*S(q*TAU),1.34+.08*S(q*TAU+1),.36,.6,.9+.4*S(q*TAU),.2*S(q*TAU+.7),0,1);fing(p,0,.05,.1,.16,0)}
  else if(k==='sign'){arm(p,0,.15,1.34+.05*e8,.36,.7,-.15,.1,.1,1);fing(p,0,-.1,1.2,-.05,.9)}
  else if(k==='head'){arm(p,0,.075,1.73,.05,1.25,.5,.35,0,2);fing(p,0,.25,.3,.35,.1);p.nx+=.1}
  else if(k==='flex'){arm(p,0,.38,1.62,.1,1.35,-.3,.55,0,1);fing(p,0,1.2,1.2,1.2,.9)}
  else if(k==='ear'){arm(p,0,.13,1.67,.03,1.2,.35,.1,0,2);fing(p,0,.15,.2,.25,0)}
  else{arm(p,0,.32,1.22+.05*o,.3,.45,-1.05,-.1,0,1);fing(p,0,.03,.1,.18,-.05)}
  // face: rapping on the grid
  const v=call?[.35,.4,0,0]:rapVis(s,g);p.jaw=v[0]*(slow||dark?.75:1.05);p.wid=v[1];p.rnd=v[2];if(v[3])p.lup-=.4;p.fur+=rage?.55:.2;p.lid+=slow?.2:.06;p.lup+=rage?.25*v[0]:0;s.voc=1;s.mic=1;s.ex=1}
function booth(p,s){// studio take: no hand mic, one hand on the headphones, working the pocket
  perform(p,s);p.mk=0;s.mic=0;s.jump=false;p.plant=1;p.ax=.05;p.bx=.05;p.az=.05;p.bz=-.05;p.aw=p.bw=.2;p.gz=.2;const g=s.g,d2=dn(g*2);
  if(Math.floor(g/16)%2)arm(p,1,.135,1.665,.03,1.2,.3,.1,0,2);else arm(p,1,.17,1.25+.07*d2,.36,.55,.1,.1,0,1);fing(p,1,.2,.25,.3,.05);p.nx+=.06}
// real jumps: crouch, take off, hang, land soft
function jump(p,s,g,h,w){const f=g-Math.floor(g),air=.46,a0=.24,u=(f-a0)/air;let y=0,c=0;if(u>0&&u<1){y=4*h*u*(1-u)}else c=f<=a0?Cs(f/a0*PI*.5+.0)*.11:ss(a0+air,1,f)*.11;
  if(u>0&&u<1){p.free=1;p.ay+=y*w;p.by+=y*w;p.ap+=.5*S(u*PI)*w;p.bp+=.5*S(u*PI)*w;p.az-=.05*S(u*PI)*w}
  p.py+=(y-c)*w;p.hx+=.1*c/.11*w;p.sx+=.1*c/.11*w;s.air=y}
function hype(p,s){const g=s.g=CK.g+s.st.off+s.sd*.13%.12,n=Math.floor(g/4),k=['both','pump','clap','pump2'][hsh(n,s.sd)*4|0],d=dn(g),en=cl(s.st.e,.6,1.4);p.gz=.7;p.plant=1;p.ax=p.bx=.06+s.st.w;p.aw=p.bw=.25;
  const hop=hsh(n,s.sd+4)<.35+.3*en;if(hop)jump(p,s,g,.1+.07*en,1);else bodyBounce(p,s,.05*en);p.sx-=.03;p.nx-=.06;p.nx+=.1*d;p.ny+=.16*S(g*.7+s.sd);p.cz=.06*S(PI*g);
  const up=(i,a)=>{arm(p,i,.2+.03*a,1.87+.09*(1-a),.12,.75,.3,-.1+.3*a,0,1);fing(p,i,.05,.1,.12,-.05)};
  if(k==='both'){up(0,d);up(1,d)}else if(k==='clap'){const c=ss(.55,1,d);for(let i=0;i<2;i++){arm(p,i,lp(.2,.012,c),1.86,.16,.9,-.1,-.12,0,1);fing(p,i,0,.02,.04,0)}}
  else{const i=k==='pump'?1:0;arm(p,i,.2,1.72+.2*(1-d),.16,.7,.3,.1,0,1);fing(p,i,1.2,1.2,1.25,.95);arm(p,1-i,.25,1.02+.04*d,.2,.6,.3,.1,0,1);fing(p,1-i,.5,.6,.7,.3)}
  p.jaw+=.35+.35*hit(g,3);p.smi+=.55;p.brL+=.4;p.brR+=.4;p.wid+=.35;s.ex=.8}
// ---------- dance: eight-count moves, every character has their own four ----------
const MV={
  two(p,s,g){const a=S(PI*g),d=dn(g);p.free=1;const L=ss(0,.6,a),R=ss(0,.6,-a);p.px=a*.085;p.ax+=.06-R*.0;p.bx+=.06;p.by=.05*L*abs(Cs(PI*g));p.bx-=.09*L;p.bp=.45*L;p.ay=.05*R*abs(Cs(PI*g));p.ax-=.09*R;p.ap=.45*R;
    p.py-=.03+.03*d;p.hz=-a*.09;p.hy=a*.14;p.cz=a*.07;p.sy=-a*.12;for(let i=0;i<2;i++){const m=i?1:-1;arm(p,i,.25+.02*a*m,1.08+.05*d,.26-.1*a*m,.65,.45,.15,0,1);fing(p,i,.8,.9,.95,.5)}p.nz=a*.07;p.nx+=.09*d},
  bounce(p,s,g){const d=dn(g),a=S(PI*g);p.plant=1;p.ax=p.bx=.08;p.py-=.035+.065*d;p.sx=.07+.05*d;p.lc+=.13*Math.max(0,a);p.rc+=.13*Math.max(0,-a);p.cz=a*.08;p.hy=a*.1;const r=g*TAU;for(let i=0;i<2;i++){const q=r+(i?PI:0);arm(p,i,.1+.02*Cs(q),1.17+.05*S(q),.32+.05*Cs(q),.75,.75,.15,0,1);fing(p,i,1,1.05,1.1,.8)}p.nx+=.15*(d-.3);p.nz=-a*.05},
  lean(p,s,g){const a=S(PI*g/2),h=a>0?ss(0,.55,a):-ss(0,.55,-a),d=dn(g);p.plant=1;p.ax=p.bx=.1;p.px=h*.11;p.py-=.05+.02*d;p.hz=-h*.05;p.sz=-h*.14;p.cz=-h*.17;p.nz=-h*.12;p.sx=.05;const i=h>0?1:0;arm(p,i,.36,1.32+.05*d,.2,.6,.35,.1,0,1);fing(p,i,.1,.9,1,.5);arm(p,1-i,.2,.98,.2,.7,.4,.2,0,1);fing(p,1-i,.6,.7,.8,.4);p.nx+=.07*d},
  wave(p,s,g){const a=S(PI*g/2),d=dn(g);p.plant=1;p.ax=p.bx=.05;p.px=a*.06;p.hz=-a*.09;p.hy=a*.1;p.sz=a*.09;p.cz=a*.09;p.py-=.02+.02*d;for(let i=0;i<2;i++){arm(p,i,.2+(i?1:-1)*a*.12,1.82+.05*S(PI*g/2+i),.08,.8,.2,.3*a*(i?1:-1),0,1);fing(p,i,.1,.15,.2,0)}p.nz=a*.12;p.ny=a*.2;p.lid+=.15},
  sway(p,s,g){const a=S(PI*g/2),b=Cs(PI*g/2),d=dn(g);p.plant=1;p.ax=p.bx=.02;p.px=a*.07;p.pz=b*.025;p.hz=-a*.13;p.hy=b*.1;p.sz=a*.12;p.cz=a*.04;p.py-=.025+.015*d;arm(p,0,.16,1.42+.1*a,.22,.95,.3,.25,0,1);arm(p,1,.21,1.02+.05*b,.14,1.2,.2,.2,0,1);fing(p,0,.15,.2,.3,.05);fing(p,1,.2,.25,.35,.1);p.nz=a*.1;p.nx-=.05;p.lid+=.2},
  jerk(p,s,g){const q=g*2,f=q-Math.floor(q),L=Math.floor(q)%2===0,o=S(f*PI),d=dn(q);p.free=1;p.py-=.05+.02*d;const mv=(l,on)=>{const k=LEG[l];p[k.x]=.05;if(on){p[k.z]=lp(.19,-.13,ez(f));p[k.y]=.015*o;p[k.p]=lp(-.1,.45,f);p[k.w]=.35}else{p[k.z]=lp(-.13,.19,ez(f));p[k.y]=.13*o;p[k.p]=.4*o;p[k.w]=.3}};mv(0,L);mv(1,!L);const m=L?o:-o;
    p.hy=m*.2;p.cy=-m*.2;p.sx=.1;for(let i=0;i<2;i++){const a=(i?1:-1)*m;arm(p,i,.24,1.12+.12*a,.24+.1*a,.8,.4,.1,0,1);fing(p,i,.9,1,1,.6)}p.nx+=.1*d},
  milly(p,s,g){const a=S(PI*g),d=dn(g),h=g*PI;p.plant=1;p.ax=p.bx=.09;p.px=a*.05;p.py-=.04+.03*d;p.cy=a*.3;p.sy=a*.1;const o=.5+.5*S(h);arm(p,1,lp(.3,-.06,o),1.62+.16*Cs(h*1),.2+.06*S(h),1.05,.3,.1,0,1);fing(p,1,.3,.4,.5,.2);arm(p,0,.2,1.06+.05*d,.26,.7,.6,.1,0,1);fing(p,0,.9,1,1,.6);p.nx+=.08*d;p.nz=-a*.08},
  jump(p,s,g){p.plant=1;p.ax=p.bx=.08;jump(p,s,g,.15,1);const d=dn(g);for(let i=0;i<2;i++){arm(p,i,.27,1.05+.35*(1-d),.24,.7,.3,.1,0,1);fing(p,i,1,1.1,1.1,.8)}p.nx+=.2*(d-.4);p.sx+=.1},
  robot(p,s,g){const n=Math.floor(g),f=ez(cl((g-n)*4,0,1)),P=k=>{const h=q=>hsh(k*5+q,s.sd);return [h(1)*.2+.12,.95+h(2)*.75,.14+h(3)*.26,h(4)*.25+.1,.95+h(5)*.75,.14+h(6)*.26,(h(7)-.5)*.6,(h(8)-.5)*.5]},A=P(n-1),B=P(n),q=i=>lp(A[i],B[i],f);p.plant=1;p.ax=p.bx=.06;p.py-=.03+.02*dn(g);
    arm(p,0,q(0),q(1),q(2),1,.1,0,0,1);arm(p,1,q(3),q(4),q(5),1,.1,0,0,1);fing(p,0,0,.02,.04,0);fing(p,1,0,.02,.04,0);p.cy=q(6);p.ny=q(7);p.hy=-q(6)*.3}
};
function dance(p,s){const g=s.g=CK.g*(CK.bpm<72?1.5:1)+s.st.off,en=cl(s.st.e,.6,1.3),n=Math.floor(g/8),l=s.st.mv,k=l[(n+(s.sd|0))%l.length];p.gz=.45;if(s.mvK!==k){if(s.mvK)s.blend(.4);s.mvK=k}(MV[k]||MV.two)(p,s,g);p.nx+=.05*(en-1)*dn(g);p.smi+=.3;p.lid+=.05;s.ex=.6;s.springF=3.6}
// ---------- walking and running: heel strike, roll, toe-off, hips and shoulders against each other ----------
function gait(p,s,v,run){const w=s.st.wk,L2=run?1:0;v=Math.max(v,.25);const cad=run?2.75:lp(1.35,1.95,cl(v/1.4,0,1)),f=cad/2;s.ph=(s.ph||0)+s.dt*f;const ph=s.ph%1,st=run?.36:.61,stride=v/f,half=stride*st/2,cat=w.cat||0;p.free=1;
  for(let i=0;i<2;i++){const l=LEG[i],u=(ph+(i?.5:0))%1,sx=i?1:-1;let z,y=0,pt;
    if(u<st){const k=u/st;z=lp(half,-half,k);pt=k<.16?lp(run?.05:-.3,0,k/.16):k>.58?lp(0,run?.75:.68,ez((k-.58)/.42)):0}
    else{const k=(u-st)/(1-st);z=lp(-half,half,k<.5?2*k*k*.92+.0:1-Math.pow(-2*k+2,2)/2*.92);z=lp(-half,half,ez(k));y=(run?.2:.055+.02*w.dip)*S(PI*Math.pow(k,.8));pt=lp(run?.75:.68,run?.05:-.3,ez(k*1.05))}
    p[l.z]=z;p[l.y]=y;p[l.p]=pt;p[l.x]=lp(.0,-.075,cat)+(run?-.03:.005+s.st.w*.4);p[l.w]=run?.04:.1+.06*(w.sw-1)}
  const c=ph*TAU,sw=S(c+TAU*(.25-(st-.5)/2)),bob=Cs(c*2-TAU*st);// sw>0 left foot forward
  p.py+=run?-.05-.035*bob:-.024*w.dip+.015*w.dip*bob;p.px+=(run?.01:.024*w.sw)*S(c-TAU*st/2+PI*.5)*-1;const q=run?.2:.1*w.sw;
  p.hy=sw*q*.8;p.hz=-(run?.04:.05*w.sw+.05*cat)*S(c-TAU*st/2+PI*.5);p.sy=-sw*q*.7;p.cy=-sw*q*.95;p.cz=-p.hz*.8;p.sz=-p.hz*.45;p.hx=run?.16:.03;p.sx=run?.1:.02+s.st.sl*.5;p.cx=run?.02:s.st.sl*.5;
  p.nx+=run?-.12:-.03+.025*bob;p.ny+=0;p.nz=-p.cz*.5;
  for(let i=0;i<2;i++){const a=(i?1:-1)*sw;// opposite arm to leg
    if(run)arm(p,i,.2-.05*Math.max(0,a),1.13+.13*a,.12+.2*a,.45,.2,.1,0,1);else{const A=w.arm*(i===s.side?1:.62);arm(p,i,.225+.01*w.sw,.845+.045*Math.max(0,a)*A,.05+.19*a*A,.45,.3+.2*Math.max(0,a),.15,0,1)}fing(p,i,run?.95:.2,run?1:.35,run?1:.45,run?.7:.15)}
  s.ex=run?1:.35;p.gz=.6}
// ---------- idle: weight shifts, breathing, habits, nodding to whatever is playing ----------
function shift(p,s,a){if(s.t>(s.wT||0)){s.wT=s.t+rr(3.4,9)/(.55+s.st.e*.5);const o=[-1,1,s.ws>0?-1:1,0];s.ws=pk(o.filter(q=>q!==s.ws));s.fo=[rr(-.005,.035),rr(-.05,.05),rr(.08,.3),rr(-.005,.035),rr(-.05,.05),rr(.08,.3)]}
  s.w=s.w==null?s.ws:s.w+(s.ws-s.w)*(1-Math.exp(-s.dt*2.1));const w=s.w*(1-.75*s.st.still)*(a==null?1:a),f=s.fo;p.plant=1;p.ax=.015+s.st.w+f[0];p.az=f[1];p.aw=f[2];p.bx=.015+s.st.w+f[3];p.bz=f[4];p.bw=f[5];
  p.px=w*.046+nz(s.t*.23,s.sd)*.008;p.pz=nz(s.t*.19,s.sd+1)*.008;p.hz=w*.062;p.sz=-w*.055;p.cz=-w*.035+nz(s.t*.21,s.sd+4)*.012;p.hy=-w*.05+nz(s.t*.13,s.sd+2)*.03;p.cy=w*.04+nz(s.t*.17,s.sd+3)*.04;p.nz+=w*.03;p.py-=.012+abs(w)*.006;p[w>0?'ak':'bk']+=abs(w)*.12}
function restArms(p,s){const h=s.st.hold;if(s.t>(s.hT||0)){s.hT=s.t+rr(7,17);const n=h[Math.random()*h.length|0];if(n!==s.hk){s.hk=n;s.side=Math.random()<.5?1:0}}HOLD[s.hold||s.hk](p,s)}
function habits(p,s,rate){if(!s.fd&&s.t>s.fT){const l=s.st.fid,n=l[Math.random()*l.length|0];s.fT=s.t+rr(5,12)/(.5+s.st.e*.5)/(rate||1);if(FID[n]&&n!==s.fl){s.fd={n,t0:s.t,d:FID[n].d*rr(.9,1.2)};s.fl=n;s.side=Math.random()<.5?1:0}}
  if(s.fd){const k=(s.t-s.fd.t0)/s.fd.d;if(k>=1)s.fd=null;else FID[s.fd.n].f(p,s,k,ez(k/.2)*ez((1-k)/.22))}}
function groove(p,s,a){if(!CK.on)return;const g=CK.g+s.st.off,k=s.st.gr*a*(.55+.45*nz(s.t*.08,s.sd+6));if(k<=0)return;p.nx+=.1*k*(dn(g)-.25);p.py-=.011*k*dn(g);p.nz+=.03*k*S(PI*g);p.cz+=.015*k*S(PI*g)}
function idle(p,s){if(s.spd>.42){gait(p,s,s.spd,s.spd>2.1);return}shift(p,s);restArms(p,s);habits(p,s);groove(p,s,1)}
function talk(p,s,seat){if(!seat){if(s.spd>.42){gait(p,s,s.spd);return}shift(p,s,.8);restArms(p,s)}const live=s.say||s.mum>0;p.gz=1;
  if(live||(!s.quiet&&nz(s.t*.45,s.sd+8)>-.15)){if(!s.say)s.mum=Math.max(s.mum||0,1);// no line known: natural bursts of conversation
    if(!s.ges&&s.t>(s.gesT||0)){const l=s.st.tk;let k=l[Math.random()*l.length|0];if(s.lineMood==='angry'&&Math.random()<.65)k=pk(['point','chop','both','point']);if(s.say&&s.say.q&&Math.random()<.5)k=pk(['shrug','open','both']);if(s.say&&s.say.x&&Math.random()<.5)k=pk(['point','both','chop']);s.ges={k,t0:s.t,d:rr(1,1.7)/(.6+.4*s.st.e),i:Math.random()<.68?1:0}}}
  if(s.ges){const k=(s.t-s.ges.t0)/s.ges.d;if(k>=1){s.ges=null;s.gesT=s.t+rr(.15,.9)/s.st.e}else TK[s.ges.k](p,s.ges.i,ez(k/.24)*ez((1-k)/.26),k,s)}
  if(s.say){const q=s.say;p.nx+=.045*S(s.t*5.3+s.sd)*s.st.gs;p.ny+=.05*nz(s.t*1.4,s.sd);p.sx+=.04;p.pz+=.012;if(q.q){p.brL+=.5;p.brR+=.5;p.nz+=.07}if(q.x){p.sx+=.05;p.fur+=.15;p.nx+=.05*nz(s.t*3,2)}}}
function listen(p,s){idle(p,s);if(s.t>(s.ndT||0)){s.ndT=s.t+rr(1.6,4);s.nd=s.t}const k=(s.t-(s.nd||-9))/.7;if(k<1)p.nx+=.11*S(k*TAU)*(1-k*.4)}
// ---------- seats ----------
function sit(p,s,tk){const t=s.t;p.free=1;p.py=-.405;p.pz=-.02;p.plant=0;const b=s.seat||(s.seat=pk(['up','back','fwd','up']));for(let i=0;i<2;i++){const l=LEG[i];p[l.x]=.05+s.st.w+(b==='fwd'?.04:0);p[l.z]=.44+(i?.02:-.01);p[l.w]=.2;p[l.k]=.08}
  const v=tk?'up':b,br=nz(t*.2,s.sd)*.02;
  if(v==='fwd'){p.hx=.25;p.sx=.3;p.cx=.22;p.nx-=.42;for(let i=0;i<2;i++){arm(p,i,.02,.84,.5,.75,.6,.25,0,0);fing(p,i,.5,.6,.7,.3)}arm(p,1,.0,.86,.48,.75,.55,.3,0,0)}
  else if(v==='back'){p.hx=-.2;p.sx=-.06;p.cx=.05;p.nx+=.12;p.az+=.08;p.bz+=.1;for(let i=0;i<2;i++){arm(p,i,.17,.655,.2,.7,1.15,.25,0,0);fing(p,i,.2,.25,.3,.1)}}
  else{p.hx=.02+br;p.sx=.04+s.st.sl;p.cx=.03;for(let i=0;i<2;i++){arm(p,i,.135,.645,.3,.75,1.25,.25,0,0);fing(p,i,.2,.28,.35,.1)}}
  p.cz=nz(t*.17,s.sd+3)*.03;p.cy=nz(t*.13,s.sd+5)*.05;if(CK.on&&s.st.gr>.5){p.bp=.0;p.bp-=.16*dn(CK.g)*(nz(t*.1,s.sd)>-.2?1:0)}
  if(s.scene==='dinner'&&!s.ges&&!s.fd){if(s.t>(s.sT||0)){s.sT=s.t+rr(5,9);s.s0=s.t}const k=(s.t-(s.s0||-9))/2.4;if(k<1){const w=ez(k/.25)*ez((1-k)/.25),q=ss(.2,.45,k)*ss(.85,.62,k);armTo(p,1,w,lp(.14,.04,q),lp(1.05,1.43,q),lp(.34,.24,q),.6,0,0,lp(-.05,.3,q),1+q);fingTo(p,1,w,.75,.8,.9,.4);s.prop=k>.1&&k<.92?'glass':null}}
  if(tk)talk(p,s,1);else{groove(p,s,.7);if(b==='up')habits(p,s,.6)}}
function lift(p,s){// curls: up with intent, down slow, a breather after every set
  const T2=2.3,c=(s.t+s.sd)/T2,rep=Math.floor(c)%8,k=c-Math.floor(c),rest=rep>=6;p.plant=1;p.ax=p.bx=.06;p.aw=p.bw=.18;s.prop='db';p.gz=.35;
  for(let i=0;i<2;i++){const u=rest?0:(i===(Math.floor(c)%2)?ss(0,.38,k)*ss(1,.5,k):0),br=rest?S(s.t*5)*.006:0;arm(p,i,lp(.235,.17,u),lp(.85,1.3,u)+br,lp(.07,.29,u)+.12*S(u*PI),.12,lp(.1,-1.15,u),lp(.05,.45,u),0,1);fing(p,i,1.15,1.2,1.2,.85);p.cz+=(i?-1:1)*.05*u;p[ARM[i].c]+=.06*u;p.fur+=u*.8;p.jaw+=u*.16;p.wid+=u*.5;p.nx-=.06*u}
  if(rest){p.cx+=.05+.03*S(s.t*3.4);p.nx+=.12;p.jaw+=.15+.1*S(s.t*3.4)}s.ex=rest?1:.7;p.py-=.015;p.sx+=.02}
// ---------- photo poses: held, with a clean move from one to the next ----------
const PZ=[
  (p,s)=>{HOLD.pocket(p,s);p.hz=.06;p.px=.04;p.cz=-.05;p.nx-=.1;p.ny+=.25;p.nz-=.05;p.bz=.12;p.bx+=.03},
  (p,s)=>{HOLD.cross(p,s);p.cx-=.05;p.nx-=.09;p.ax=p.bx=.06;p.ny-=.14},
  (p,s)=>{// the crouch: elbows on the knees, hands loose
    p.py=-.52;p.hx=.42;p.sx=.22;p.cx=.05;p.nx-=.5;p.ax=.13;p.bx=.13;p.az=.12;p.bz=.12;p.aw=p.bw=.5;p.ak=p.bk=.28;p.ap=p.bp=.34;p.pz=-.1;arm(p,0,.05,.6,.52,.8,.6,.35,0,0);arm(p,1,.02,.66,.5,.8,.6,.35,0,0);fing(p,0,.3,.4,.5,.2);fing(p,1,-.1,.1,1.1,.6);p.nz+=.05},
  (p,s)=>{HOLD.loose(p,s);arm(p,1,.02,1.49,.21,.35,.2,.35,0,2);fing(p,1,.5,.95,1.05,.2);arm(p,0,-.02,1.17,.2,.55,.8,.2,0,1);p.ny+=.32;p.nx+=.04;p.hz=-.05;p.px=-.04},
  (p,s)=>{HOLD.pocket(p,s);arm(p,1,.1,1.42,.5,.7,.35,-.05,0,1);fing(p,1,-.1,1.2,1.2,.85);p.cy-=.2;p.ny+=.18;p.az=.14;p.sx-=.03},
  (p,s)=>{HOLD.front(p,s);p.ax=p.bx=.09;p.nx+=.05;p.cx+=.03},
  (p,s)=>{HOLD.loose(p,s);arm(p,1,.075,1.74,.17,1.05,.7,.25,0,2);fing(p,1,.5,.6,.7,.5);p.nx+=.22;p.hz=.05;p.px=.04;p.bz=.1;s.prop=null}
];
function pose(p,s){const D=2.7,c=s.t/D+s.sd,n=Math.floor(c);if(s.pzN!==n){if(s.pzN!=null)s.blend(.42);s.pzN=n;s.pz=(hsh(n,s.sd)*PZ.length|0);if(s.pz===s.pzL)s.pz=(s.pz+1)%PZ.length;if(s.pz===2&&s.scene==='runway')s.pz=4;s.pzL=s.pz}
  p.plant=1;p.aw=p.bw=.2;PZ[s.pz](p,s);p.cy+=nz(s.t*.3,s.sd)*.02;p.gz=.8;s.camLook=1;p.lid+=.1;p.lup+=.05;p.nz+=.04*S(s.t*.6)}
// ---------- one-shot actions: they take over the body for a moment, then hand it back ----------
// f(p,s,k,w,t,a): k 0..1 progress, w fade, t seconds in, a the call's extra data (a.o = the other person)
const loc=(s,v,out)=>{const c=s.c,sc=c.scale.x||1,dx=v.x-c.position.x,dz=v.z-c.position.z,r=c.rotation.y,cs=Cs(r),sn=S(r);out.set((dx*cs-dz*sn)/sc,(v.y-c.position.y)/sc,(dx*sn+dz*cs)/sc);return out};
const tv=new V3(),tw=new V3();
// where two people's hands meet: halfway between them
const meet=(s,a,y,off)=>{const c=s.c,o=a.o||c;tv.set((c.position.x+o.position.x)/2,c.position.y+y,(c.position.z+o.position.z)/2);loc(s,tv,tw);tw.x+=off||0;return tw};
const guard=(p,s,w)=>{w=w==null?1:w;const b=S(s.t*7+s.sd)*.5+.5,q=s.gd||0;p.plant=1;mx(p,'ax',.045,w);mx(p,'bx',.075,w);mx(p,'az',.17,w);mx(p,'bz',-.17,w);mx(p,'aw',-.05,w);mx(p,'bw',.75,w);mx(p,'bp',.16,w);mx(p,'py',-.075-.02*b,w);mx(p,'px',nz(s.t*1.1,s.sd)*.035,w);mx(p,'pz',nz(s.t*.9,s.sd+1)*.03,w);mx(p,'hx',.03,w);mx(p,'hz',0,w);mx(p,'sz',0,w);mx(p,'cz',0,w);
  mx(p,'hy',.38,w);mx(p,'sy',.1,w);mx(p,'cy',.1,w);mx(p,'sx',.14,w);mx(p,'cx',.12,w);p.nx=lp(p.nx,-.1+.12,w);armTo(p,0,w,.05,1.42+.012*b-.0*q,.36,.18,.35,.05,0,1);armTo(p,1,w,.075,1.445+.012*b,.24,.16,.3,.1,0,1);fingTo(p,0,w,1.25,1.3,1.3,1);fingTo(p,1,w,1.25,1.3,1.3,1);mx(p,'lc',.08,w);mx(p,'rc',.08,w);p.fur+=.75*w;p.lid+=.1*w;p.jaw+=.05*w};
const fist=(p,i)=>fing(p,i,1.3,1.35,1.35,1.05);
const punch=(i,o)=>(p,s,k,w,t,a)=>{guard(p,s,1);s.springF=15;s.fast=1;const e=kf(k,[0,0,.2,-.18,.36,1,.46,1,.8,0,1,0]),x=Math.max(0,e),b=Math.min(0,e);o(p,x,b,k,s);fist(p,i);p.jaw+=.28*x;p.fur+=.3;p.lup+=.3*x};
const recoil=(p,s,k,amt)=>{const e=kf(k,[0,0,.07,1,.28,.72,1,0]);return e*amt};
const ACT={
  // --- social ---
  dap:{d:2.3,f(p,s,k,w,t,a){// slap, lock, pull in, shoulder bump with a pat on the back, let go
    s.springF=7;const T1=.2,lock=ss(.12,T1,k)*ss(.8,.66,k),bump=ss(.34,.46,k)*ss(.72,.6,k),sh=k>T1&&k<.36?S((k-T1)*70)*.022*(1-(k-T1)/.16):0,m=meet(s,a,1.17+sh+.03*bump,.0),r=ss(0,T1,k)*ss(1,.74,k);
    const wind=ss(0,.09,k)*ss(T1,.1,k);armTo(p,1,r,cl(m.x+.022,-.1,.2),m.y+.16*wind,Math.max(.2,m.z-.058)-.09*wind,.45,lp(.25,-.05,lock),-.05,.0,0);fingTo(p,1,r,lp(.05,.62,lock),lp(.08,.66,lock),lp(.1,.7,lock),lp(-.3,.35,lock));
    p.sx+=.1*r+.05*bump;p.cy+=-.2*r;p.hy-=.08*r;p.pz+=.03*r+.05*bump;p.rg+=.18*r;armTo(p,0,bump,.03,1.36+.02*S(t*19)*bump,.4,1,.35,.35,0,1);fingTo(p,0,bump,.1,.15,.2,.1);p.nz+=.14*bump;p.ny+=.12*bump;p.smi+=.55*w;p.brL+=.3*w;p.brR+=.3*w;p.nx-=.07*ss(0,.12,k)*ss(.3,.12,k)}},
  bump:{d:1.5,f(p,s,k,w,t,a){s.springF=8;const r=ss(0,.28,k)*ss(.85,.5,k),m=meet(s,a,1.2),b=k>.28&&k<.4?S((k-.28)/.12*PI)*.02:0;armTo(p,1,r,cl(m.x+.02,-.08,.2),m.y,Math.max(.2,m.z-.074-b),.5,.45,0,0,0);fingTo(p,1,r,1.3,1.3,1.3,1);p.cy-=.18*r;p.sx+=.06*r;p.smi+=.4*w;p.nx-=.06*S(k*PI)}},
  shake:{d:2.2,f(p,s,k,w,t,a){s.springF=6;const r=ss(0,.24,k)*ss(1,.76,k),pm=k>.26&&k<.72?S((k-.26)*TAU*6)*.026:0,m=meet(s,a,1.08+pm);armTo(p,1,r,cl(m.x+.03,-.08,.2),m.y,Math.max(.2,m.z-.062),.35,.0,0,0,0);const g=ss(.18,.26,k);fingTo(p,1,r,.55*g,.6*g,.6*g,.2*g-.2);p.sx+=.07*r;p.cy-=.13*r;p.nx+=.05*r;p.smi+=.35*w}},
  hug:{d:3,f(p,s,k,w,t,a){s.springF=4.5;const r=ss(0,.24,k)*ss(1,.78,k),in1=ss(.2,.36,k)*ss(.86,.72,k),pat=in1*S(t*13)*.014;armTo(p,1,r,lp(.34,.05,in1),lp(1.3,1.4,in1)+pat,lp(.38,.37,in1),lp(.9,1.2,in1),lp(.1,.35,in1),.3*in1,0,1);armTo(p,0,r,lp(.34,.02,in1),lp(1.18,1.18,in1)-pat,lp(.36,.38,in1),lp(.9,1,in1),lp(.1,.4,in1),.35*in1,0,1);for(let i=0;i<2;i++)fingTo(p,i,r,.1,.14,.2,.1);p.sx+=.08*r+.08*in1;p.pz+=.04*in1;p.nz+=.2*in1;p.ny+=.28*in1;p.nx+=.06*in1;p.lid+=.7*in1;p.smi+=.5*w;p.px+=S(t*2.2)*.018*in1}},
  wave:{d:1.9,f(p,s,k,w,t){armTo(p,1,w,.32+.05*S(t*11),1.68,.2,.45,.95,.0,.22*S(t*11),1);fingTo(p,1,w,-.05,0,.04,-.2);p.smi+=.4*w;p.nx-=.05*w;p.nz+=.06*w}},
  point:{d:1.7,f(p,s,k,w,t,a){s.springF=7;const e=kf(k,[0,0,.18,-.15,.32,1.05,.42,1,1,1])*w,i=a.i==null?1:a.i;armTo(p,i,w,.13,1.38,lp(.3,.58,Math.max(0,e)),.6,.7,-.05+.04*S(t*12),0,1);fingTo(p,i,w,-.14,1.2,1.25,.8);p.cy+=(i?-1:1)*.22*e;p.sx+=.08*e;p.pz+=.03*e}},
  laugh:{d:2.6,f(p,s,k,w,t){const h=abs(S(t*11.5))*w*(1-.35*k),lean=kf(k,[0,0,.2,-.16,.5,.26,.8,.16,1,0]);p.cx+=lean+.05*h;p.sx+=lean*.6;p.nx+=-lean*.7-.1*w+.07*h;p.lc+=.09*h;p.rc+=.09*h;p.py-=.02*h+.03*w;const i=s.side;armTo(p,i,w,.02,1.16+.02*h,.21,.7,.75,.3,0,1);fingTo(p,i,w,.3,.35,.4,.2);p.jaw=Math.max(p.jaw,w*(.4+.4*h));p.smi+=1*w;p.lid+=.55*w;p.brL+=.5*w;p.brR+=.5*w;p.wid+=.6*w;p.gz=1-.5*w}},
  shrug:{d:1.6,f(p,s,k,w,t){TK.shrug(p,1,w,k,s)}},
  facepalm:{d:2.4,f(p,s,k,w,t){FID.face.f(p,s,k,w);p.sx+=.1*w;p.nz+=S(t*4)*.05*w}},
  clap:{d:2.4,f(p,s,k,w,t){s.springF=9;const c=.5+.5*Cs(t*17);for(let i=0;i<2;i++){armTo(p,i,w,lp(.11,.016,c),1.27,.31,.55,-.05,-.05,0,1);fingTo(p,i,w,0,.04,.08,0)}p.nx+=.04*c*w;p.smi+=.5*w}},
  celebrate:{d:3,f(p,s,k,w,t){const g=t*2.1;jump(p,s,g,.16,w);for(let i=0;i<2;i++){armTo(p,i,w,.22,1.8+.08*S(t*9+i),.1,.8,.2,.1,0,1);fingTo(p,i,w,1.2,1.25,1.25,.9)}p.nx-=.2*w;p.jaw+=.7*w;p.smi+=.8*w;p.brL+=.6*w;p.brR+=.6*w;p.wid+=.4*w}},
  bow:{d:2,f(p,s,k,w){const e=S(k*PI);p.hx+=.35*e;p.sx+=.3*e;p.cx+=.15*e;p.nx+=.25*e;armTo(p,1,w,0,1.15,.24,.7,.8,.3,0,1);p.pz-=.06*e}},
  argue:{d:2.6,f(p,s,k,w,t,a){// in their face, finger going
    s.springF=8;const j=S(t*12.5),i=s.side;p.sx+=.13*w;p.pz+=.05*w;p.cy+=.09*S(t*3.1)*w;p.nx+=.05*j*w;p.ny+=.07*S(t*4.3)*w;armTo(p,i,w,.1,1.36+.04*j,.45+.03*j,.6,.6,.12*j,0,1);fingTo(p,i,w,-.14,1.2,1.2,.8);armTo(p,1-i,w,.33,1.12+.03*S(t*5),.22,.5,-.9,-.1,0,1);fingTo(p,1-i,w,.05,.1,.2,0);p.fur+=.9*w;p.lup+=.35*w;p.smi-=.3*w;if(!s.say)s.mum=1}},
  refuse:{d:1.8,f(p,s,k,w,t){p.ny+=.3*S(t*9)*w;armTo(p,1,w,.2,1.28,.42,.5,1.1,-.75,0,1);fingTo(p,1,w,-.05,0,.05,-.1);p.cx-=.06*w;p.brL-=.2*w}},
  give:{d:1.9,f(p,s,k,w,t){armTo(p,1,w,.09,1.16,.46,.4,-1.1,-.05,0,1);fingTo(p,1,w,.3,.36,.42,.15);p.sx+=.06*w;p.cy-=.14*w;p.nx+=.08*w*(1-k)}},
  phone:{d:3.4,f(p,s,k,w,t){FID.phone.f(p,s,.2+.6*k,w)}},
  nod:{d:1.3,f(p,s,k,w,t){p.nx+=.16*S(k*TAU*2)*w+.03*w}},
  look:{d:2.2,f(p,s,k,w,t){FID.look.f(p,s,k,w)}},
  scratch:{d:2.2,f(p,s,k,w,t){FID.scratch.f(p,s,k,w)}},
  think:{d:2.8,f(p,s,k,w,t){FID.chin.f(p,s,k,w)}},
  dust:{d:1.8,f(p,s,k,w,t){FID.dust.f(p,s,k,w)}},
  flexed:{d:2.4,f(p,s,k,w,t){FID.flex.f(p,s,k,w)}},
  lean:{d:2,f(p,s,k,w,t){p.sx+=.16*w;p.pz+=.05*w;p.cx+=.06*w;p.nx-=.12*w;p.ny+=.1*S(t*2)*w}},
  back:{d:1.8,f(p,s,k,w,t){p.sx-=.1*w;p.pz-=.05*w;p.nx-=.03*w;for(let i=0;i<2;i++){armTo(p,i,w,.22,1.24,.34,.6,1.0,-.7,0,1);fingTo(p,i,w,0,.05,.1,-.1)}p.brL+=.6*w;p.brR+=.6*w}},
  // --- fighting ---
  jab:{d:.46,hit:.36,z:'H',f:punch(0,(p,x,b)=>{armTo(p,0,abs(x),-.03,1.52,.72,.95,1.25,0,0,0);p.cy+=.28*x-.05*b;p.hy+=.1*x;p.pz+=.09*x+.03*b;p.az+=.05*x;p.sx+=.05*x;p.lc+=.12*x})},
  cross:{d:.56,hit:.36,z:'H',f:punch(1,(p,x,b)=>{armTo(p,1,abs(x),-.05,1.53,.74,.95,1.3,0,0,0);p.cy-=.62*x-.2*b*-1;p.hy-=.52*x;p.sy-=.2*x;p.pz+=.12*x+.03*b;p.sx+=.06*x;p.bp+=.5*x;p.bw-=.35*x;p.rc+=.14*x})},
  hook:{d:.6,hit:.36,z:'H',f:punch(0,(p,x,b,k)=>{const q=kf(k,[0,0,.2,1,.36,0]);armTo(p,0,x,-.16,1.53,.56,1.5,.9,.1,0,0);armTo(p,0,q*.8,.3,1.42,.24,1.3,.6,0,0,1);p.cy-=.55*x-.45*q;p.hy-=.42*x-.3*q;p.pz+=.07*x;p.ap+=.4*x;p.cz-=.08*x})},
  upper:{d:.68,hit:.4,z:'U',f:punch(1,(p,x,b,k)=>{const q=kf(k,[0,0,.22,1,.38,0]);armTo(p,1,q,.16,1.0,.22,.4,-.6,.1,0,1);armTo(p,1,x,-.05,1.62,.52,.3,-1.35,.15,0,0);p.py-=.1*q;p.py+=.05*x;p.sx+=.12*q-.12*x;p.cy-=.45*x;p.hy-=.4*x;p.pz+=.1*x;p.bp+=.55*x;p.nx-=.1*x})},
  block:{d:.55,f(p,s,k,w,t){guard(p,s,1);s.springF=14;s.fast=1;const e=kf(k,[0,0,.18,1,.55,.9,1,0]),j=recoil(p,s,cl((k-.2)/.8,0,1),1);armTo(p,0,e,.04,1.56,.215,.35,.1,.1,0,1);armTo(p,1,e,.045,1.55,.2,.35,.1,.1,0,1);p.nx+=.22*e;p.sx+=.1*e;p.py-=.03*e;p.pz-=.05*j;p.cx-=.08*j;p.lid+=.35*e;p.lc+=.12*e;p.rc+=.12*e}},
  slip:{d:.6,f(p,s,k,w,t){guard(p,s,1);s.springF=11;s.fast=1;const e=kf(k,[0,0,.3,1,.55,.9,1,0]);p.px+=.11*e;p.sz-=.3*e;p.cz-=.16*e;p.nz+=.3*e;p.py-=.05*e;p.cy+=.22*e;p.nx+=.05*e}},
  duck:{d:.7,f(p,s,k,w,t){guard(p,s,1);s.springF=11;s.fast=1;const e=kf(k,[0,0,.28,1,.55,.9,1,0]),m=S(k*PI*2);p.py-=.2*e;p.sx+=.3*e;p.px+=.08*m;p.nx-=.28*e;p.hx+=.1*e}},
  hitH:{d:.85,f(p,s,k,w,t,a){guard(p,s,1);s.springF=9;s.fast=1;const e=recoil(p,s,k,1),d=a.dir||1;p.nx-=.42*e;p.ny+=.62*e*d;p.nz+=.24*e*d;p.cx-=.16*e;p.cy+=.24*e*d;p.sx-=.1*e;p.pz-=.05*e;p.py-=.03*e;armTo(p,0,e*.7,.2,1.2,.26,.6,.4,0,0,1);armTo(p,1,e*.7,.22,1.16,.2,.6,.4,0,0,1);p.jaw+=.65*e;p.lid+=.8*e;p.fur+=.6*e;p.wid+=.6*e;p.gz=1-e}},
  hitU:{d:1,f(p,s,k,w,t,a){guard(p,s,1);s.springF=9;s.fast=1;const e=recoil(p,s,k,1);p.nx-=.75*e;p.cx-=.26*e;p.sx-=.16*e;p.py+=.03*e;p.pz-=.08*e;p.ap+=.3*e;p.bp+=.3*e;for(let i=0;i<2;i++)armTo(p,i,e*.85,.34,1.22,.12,.7,.3,0,0,1);p.jaw+=.2*e;p.lid+=.9*e;p.gz=1-e}},
  hitB:{d:.9,f(p,s,k,w,t,a){guard(p,s,1);s.springF=9;s.fast=1;const e=recoil(p,s,k,1);p.sx+=.42*e;p.cx+=.3*e;p.nx-=.2*e;p.pz-=.09*e;p.py-=.07*e;armTo(p,0,e,.0,1.12,.2,.7,.7,.2,0,1);armTo(p,1,e*.8,.05,1.1,.18,.7,.7,.2,0,1);p.jaw+=.7*e;p.rnd+=.5*e;p.fur+=.8*e;p.gz=1-e*.6}},
  shove:{d:.8,hit:.36,z:'C',f(p,s,k,w,t){s.springF=11;const x=kf(k,[0,0,.2,-.35,.36,1,.5,1,1,0]),u=Math.max(0,x),b=Math.max(0,-x);p.plant=1;p.az+=.16*w;p.bz-=.12*w;for(let i=0;i<2;i++){armTo(p,i,w,.12,1.32,.24+.36*u-.1*b,.7,1.1,-.75,0,1);fingTo(p,i,w,0,.05,.1,-.05)}p.sx+=.2*u-.06*b;p.pz+=.1*u;p.bp+=.45*u;p.fur+=.9*w;p.jaw+=.4*u;p.py-=.04*w}},
  stagger:{d:1.1,f(p,s,k,w,t){s.springF=6;const e=recoil(p,s,k,1);p.sx-=.24*e;p.cx-=.18*e;p.nx+=.24*e;p.pz-=.1*e;p.py-=.06*e;for(let i=0;i<2;i++){armTo(p,i,e,.42,1.18+.1*S(t*9+i*2),.16,.8,.4,0,0,1);fingTo(p,i,e,0,.05,.1,-.1)}p.brL+=.8*e;p.brR+=.8*e;p.jaw+=.5*e;p.lid-=.12*e}},
  fall:{d:1.25,hold:1,f(p,s,k,w,t){s.springF=8;s.fast=1;down(p,s,k)}},
  getup:{d:2.1,f(p,s,k,w,t){s.springF=5;const a=ss(1,.0,k/.42);if(k<.42){down(p,s,1);const e=ss(0,.42,k);p.hx=lp(p.hx,-.45,e);p.py=lp(p.py,-.76,e);p.sx+=.55*e;p.cx+=.3*e;p.nx+=.1*e;for(let i=0;i<2;i++){armTo(p,i,e,.3,.13,-.25,.4,1.2,-.9,0,0);const l=LEG[i];mx(p,l.z,.42,e);mx(p,l.p,0,e)}}else{const e=ss(.42,1,k);p.plant=0;p.free=1;p.py=lp(-.74,-.02,e);p.hx=lp(.25,0,e)+.35*S(e*PI);p.sx=.35*(1-e);p.cx=.2*(1-e);p.az=.2*(1-e);p.bz=-.12*(1-e);p.bp=.5*(1-e);p.pz=lp(-.2,0,e);armTo(p,0,1-e,.1,.62,.36,.6,1,0,0,0);armTo(p,1,1-e,.25,.75,.1,.6,.6,0,0,0)}p.fur+=.5*w;p.jaw+=.3*w}},
  tackle:{d:1.5,f(p,s,k,w,t){// level change, shoot, drive through the hips
    s.springF=9;s.fast=1;const d=kf(k,[0,0,.18,1,.62,1,1,0]),r=kf(k,[0,0,.2,0,.38,1,.7,1,1,0]);p.py-=.34*d;p.hx+=.35*d;p.sx+=.5*d;p.cx+=.2*d;p.nx-=.75*d;p.az+=.25*d;p.bz-=.28*d;p.bp+=.8*d;p.pz+=.12*r;for(let i=0;i<2;i++){armTo(p,i,d,lp(.3,.1,r),.82,lp(.34,.5,r),.9,.2,.3,0,0);fingTo(p,i,d,.3,.4,.5,.2)}p.fur+=1*w;p.jaw+=.35*d}},
  // --- reactions ---
  shock:{d:1.6,f(p,s,k,w,t){const e=kf(k,[0,0,.1,1,.5,.8,1,0]);p.cx-=.1*e;p.nx-=.1*e;p.pz-=.04*e;for(let i=0;i<2;i++){armTo(p,i,e*.9,.12,1.66,.05,1.15,.4,.3,0,2);fingTo(p,i,e*.9,.2,.25,.3,.1)}p.brL+=1.1*e;p.brR+=1.1*e;p.jaw+=.75*e;p.lid-=.2*e}},
  flinch:{d:.8,f(p,s,k,w,t){s.springF=9;const e=recoil(p,s,k,1);p.sx-=.12*e;p.nx+=.2*e;p.nz+=.15*e;p.pz-=.05*e;armTo(p,0,e,.12,1.45,.3,.6,.9,-.5,0,1);p.lid+=.8*e;p.lc+=.14*e;p.rc+=.14*e}}
};
function down(p,s,k){// knees go, back hits the floor, small bounce, lies there breathing
  const a=ez(k/.3),b=kf(k,[0,0,.18,0,.62,1,.72,.955,.82,1]),br=S(s.t*2.6)*.012;p.plant=0;p.free=1;p.gz=1-a;
  p.py=lp(lp(0,-.22,a),-.83,b);p.pz=lp(lp(0,-.06,a),-.32,b);p.hx=lp(-.1*a,-1.5,b);p.sx=lp(-.16*a,.0,b)+br;p.cx=lp(-.12*a,.05,b);p.nx=lp(.3*a,-.03,b)+kf(k,[.6,0,.66,-.18,.8,0]);p.ny=.35*b;p.hy=.1*b;p.cy=0;p.cz=.06*b;
  p.ax=.05+.06*b;p.bx=.05+.1*b;p.az=lp(0,.34,b);p.bz=lp(0,.12,b);p.ap=lp(.3*a,-.25,b);p.bp=lp(.2*a,.1,b);p.aw=.3;p.bw=.35;p.ak=.1;p.bk=.18*b;
  for(let i=0;i<2;i++){arm(p,i,lp(.34,.5-.08*i,b),lp(1.3,1.24-.2*i,b),lp(.2,-.07,b),1.2,.4+.9*b,.1,0,1);fing(p,i,.25,.35,.4,.1)}
  p.lid+=.9*a;p.jaw+=.35*a+br*4;p.fur+=.4*(1-b)}
// ---------- modes: what the rest of the game asks for ----------
// ---------- poses for pictures with friends (phone.js): i is the arm doing the work, 0 toward the left of the picture, 1 toward the right, 2 both ----------
let LENS=0;
function around(p,s,i){HOLD.loose(p,s);p.plant=1;p.bz=.08;for(let k=0;k<2;k++)if(i===2||i===k){arm(p,k,.6,1.46,-.07,.95,.2,.3,0,1);fing(p,k,.5,.55,.6,.2);p[ARM[k].c]+=.16}if(i<2){p.cz+=(i?-1:1)*.05;p.nz+=(i?-1:1)*.09}p.smi+=.85;p.brL+=.35;p.brR+=.35;p.lup+=.1;s.camLook=1}
function peace(p,s,k){HOLD.pocket(p,s);p.plant=1;const b=S(s.t*1.6)*.006;arm(p,k,.17,1.5+b,.22,.75,.15,-.1,0,1);fing(p,k,-.06,-.06,1.4,1);p.nz+=(k?-1:1)*.1;p.cz+=(k?-1:1)*.03;p.smi+=.7;p.lup+=.12;s.camLook=1}
function bunny(p,s,k){HOLD.pocket(p,s);p.plant=1;arm(p,k,.39,1.86+S(s.t*9)*.008,-.12,1,.2,-.1,0,1);fing(p,k,-.05,-.05,1.4,1);p[ARM[k].c]+=.2;p.cz+=(k?-1:1)*.07;p.smi+=.8;p.jaw+=.12;p.lup+=.2;p.brL+=.3;p.brR+=.3;s.camLook=1}
const MODES={idle,talk,listen,perform,booth,hype,dance,pose,lift,
  around0:(p,s)=>around(p,s,0),around1:(p,s)=>around(p,s,1),around2:(p,s)=>around(p,s,2),peace0:(p,s)=>peace(p,s,0),peace1:(p,s)=>peace(p,s,1),bunny0:(p,s)=>bunny(p,s,0),bunny1:(p,s)=>bunny(p,s,1),
  sit:(p,s)=>sit(p,s,0),sittalk:(p,s)=>sit(p,s,1),walk:(p,s)=>s.spd>.22||s.in>.05||s.scene==='dress'?gait(p,s,Math.max(.5,s.spd)):idle(p,s),run:(p,s)=>gait(p,s,s.spd>.3?s.spd:3,1),
  lie(p,s){p.free=1;p.gz=.15;const b=S(s.t*1.5);p.py=0;p.cx=.03+.02*b;p.nx+=.16;p.ny+=.22*nz(s.t*.22,s.sd);p.ap=p.bp=.55;p.aw=p.bw=.3;p.ax=p.bx=.03;arm(p,0,.26,.86,.05,.6,.3,.1,0,1);arm(p,1,.02,1.1,.17+.012*b,.8,.8,.2,0,1);fing(p,0,.2,.3,.35,.1);fing(p,1,.15,.2,.25,.1);p.lid+=.42+.4*ss(.1,.5,nz(s.t*.3,s.sd+4));p.smi-=.15},
  apose(p,s){p.free=1;p.gz=0;const b=S(s.t*1.6)*.006;p.ax=p.bx=.018;p.aw=p.bw=.06;for(let i=0;i<2;i++){arm(p,i,.52,.93+b,.03,.55,.15,0,0,1);fing(p,i,0,.04,.08,0)}p.cx+=b},
  thumbsdown(p,s){// the fixed cold stare with the thumb going down next to the face
    p.plant=1;p.gz=0;s.camLook=2;const b=S(s.t*1.7)*.008;p.ax=p.bx=.03;HOLD.loose(p,s);const g=kf((s.t-s.mt)/1.1,[0,0,.5,1.05,.7,1]);arm(p,1,.33,1.49+b,.27,1.15,lp(.4,1.55,g),.05,0,1);fing(p,1,1.35,1.4,1.4,-1.0);p.rc+=.1;p.nx-=.1;p.ny-=.1;p.nz+=.09;p.lid+=.16;p.smi-=.2},
  guard:(p,s)=>{shift(p,s,.2);HOLD.loose(p,s);guard(p,s,1);s.springF=7;s.ex=.8},
  down:(p,s)=>down(p,s,1),
  defeat(p,s){// lost the crowd: hands to the head, then a slow slump
    const t=s.t-s.mt,a=ss(0,.5,t)*ss(3.4,2.4,t),b=ss(2.6,3.6,t);shift(p,s,.6);HOLD.loose(p,s);p.gz=.25;p.sx+=.1+.08*b;p.cx+=.1+.08*b;p.nx+=.3+.12*b+.05*S(t*1.8);p.ny+=.12*S(t*1.4);p.lc-=.05*b;p.rc-=.05*b;for(let i=0;i<2;i++){armTo(p,i,a,.095,1.72,.0,1.35,.5,.35,0,2);fingTo(p,i,a,.3,.35,.4,.1)}p.smi-=.55;p.fur-=.5;p.lid+=.22;p.jaw+=.14*a},
  argue:(p,s)=>{talk(p,s);ACT.argue.f(p,s,.5,.75,s.t,{})},
  cheer:(p,s)=>hype(p,s),
  laugh:(p,s)=>{idle(p,s);ACT.laugh.f(p,s,.35+.2*S(s.t*.9),1,s.t,{})},
  phone:(p,s)=>{shift(p,s,.5);HOLD.loose(p,s);FID.phone.f(p,s,.5,1);p.nx+=.02},
  smoke:(p,s)=>{idle(p,s)}
};
// ---------- per-character state ----------
const spr=(s,k,to,f,z,dt)=>{// implicit damped spring, stable at any frame rate
  const o=s.sp[k]||(s.sp[k]=[to,0]),w=TAU*f,d=1+2*z*w*dt+w*w*dt*dt;o[1]=(o[1]+dt*w*w*(to-o[0]))/d;o[0]+=o[1]*dt;return o[0]};
const wrap=a=>{while(a>PI)a-=TAU;while(a<-PI)a+=TAU;return a};
function st8(c){const u=c.userData;if(u.mo)return u.mo;const L=u.look||{},t=rr(5,60);
  const s=u.mo={c,sd:Math.floor(Math.random()*89)+3,st:styleOf(L,u.me),t,dt:.016,mt:t,m:null,p:blank(),out:null,vel:blank(),off:blank(),ofv:blank(),bw:9,sp:{},ws:pk([-1,1]),fo:[.01,.02,.12,.01,-.02,.16],hk:null,side:Math.random()<.5?1:0,fT:t+rr(2,8),wT:t+rr(1,6),hT:0,spd:0,mood:'neutral',mw:0,ex:.3,brP:rr(0,6),blT:t+rr(1,4),bl:-9,gT:0,gt:new V3(),rc:{x:0,z:0,y:0},rt:{x:0,z:0,y:0},ap:{x:0,z:0,y:0},rf:1.5,res:[[0,0,0],[0,0,0]]};
  s.hk=s.st.hold[0];s.blend=d=>{s.bq=Math.max(s.bq||0,d)};return s}
let NOW=0,TS=1,tsT=0,TL=[],DU=[],SPK=null,spkT=0,QUIET=false,CT=null;
const later=(d,f)=>TL.push({t:NOW+d,f});
function act(c,n,o){if(!c||!ACT[n])return;const s=st8(c);s.act=Object.assign({n,t0:s.t,d:ACT[n].d},o||{});if(n==='getup')s.ovr=null;s.fd=null;s.blend(ACT[n].hit||n.startsWith('hit')?.14:.3)}

// ---------- planted feet: a foot stays where it was put until the body has moved on, then it takes a real step ----------
function plant(p,s){const c=s.c,R=c.userData.rig,sc=c.scale.x||1,ry=c.rotation.y,cs=Cs(ry),sn=S(ry),X0=c.position.x,Z0=c.position.z,th=s.fast?.06:.05;
  if(!s.fp)s.fp=[0,1].map(i=>{const l=LEG[i],sx=i?1:-1,o=s.out||p,x=sx*(R.hx+o[l.x]),z=o[l.z];return {x:X0+(x*cs+z*sn)*sc,z:Z0+(-x*sn+z*cs)*sc,w:ry+sx*o[l.w],k:null,y:0,pt:0}});
  for(let i=0;i<2;i++){const l=LEG[i],sx=i?1:-1,f=s.fp[i],o=s.fp[1-i],x=sx*(R.hx+p[l.x]),z=p[l.z],wx=X0+(x*cs+z*sn)*sc,wz=Z0+(-x*sn+z*cs)*sc,wy=ry+sx*p[l.w],er=Math.hypot(wx-f.x,wz-f.z)/sc,ey=abs(wrap(wy-f.w));
    if(er>1.5){f.x=wx;f.z=wz;f.w=wy;f.k=null}
    if(f.k==null){if((er>th||ey>.42)&&(o.k==null||er>.32)){f.k=0;f.x0=f.x;f.z0=f.z;f.w0=f.w;f.e=er;f.d=(s.fast?.17:cl(.3+er*.22,.28,.44))}}
    if(f.k!=null){f.k=Math.min(1,f.k+s.dt/f.d);const u=ez(f.k),lead=s.fast?0:.12;f.x=lp(f.x0,wx+(s.vx||0)*lead,u);f.z=lp(f.z0,wz+(s.vz||0)*lead,u);f.w=f.w0+wrap(wy-f.w0)*u;f.y=S(PI*f.k)*(.028+Math.min(.1,f.e*.2));f.pt=kf(f.k,[0,0,.28,.45,.75,-.14,1,0]);if(f.k>=1){f.k=null;f.y=0;f.pt=0}}
    const dx=(f.x-X0)/sc,dz=(f.z-Z0)/sc;p[l.x]=sx*(dx*cs-dz*sn)-R.hx;p[l.z]=dx*sn+dz*cs;p[l.w]=sx*wrap(f.w-ry);p[l.y]+=f.y;p[l.p]+=f.pt}}

// ---------- where people look ----------
const headW=(c,o)=>{const m=c.userData.rig.mW.head.elements,sc=c.scale.x||1,r=c.rotation.y,cs=Cs(r),sn=S(r),x=m[12],y=m[13]+.1,z=m[14];return o.set(c.position.x+(x*cs+z*sn)*sc,c.position.y+(c.rotation.x?.3:y*sc),c.position.z+(-x*sn+z*cs)*sc)};
const _h=new V3(),_l=new V3();
function chooseLook(s,x){const c=s.c,all=x.all;s.gT=s.t+rr(1.1,3.8);s.gk='away';s.go=null;const others=all.filter(o=>o!==c&&Math.hypot(o.position.x-c.position.x,o.position.z-c.position.z)<5.5&&abs(o.position.y-c.position.y)<1.2);
  const a=s.act&&s.act.o;if(a){s.gk='char';s.go=a;s.gT=s.t+.5;return}
  if(s.camLook){s.gk='cam';return}
  if(SPK&&SPK!==c&&Math.random()<.9&&all.includes(SPK)){s.gk='char';s.go=SPK;return}
  if(SPK===c||s.m==='talk'||s.m==='sittalk'){if(others.length&&Math.random()<.8){s.gk='char';s.go=c!==x.player&&others.includes(x.player)?x.player:pk(others);return}if(!others.length&&Math.random()<.6){s.gk='cam';return}}
  if(s.m==='perform'||s.m==='hype'){const r=c.rotation.y+rr(-.7,.7);s.gk='pt';s.gt.set(c.position.x+S(r)*7,c.position.y-(x.stage?.5:-1.5),c.position.z+Cs(r)*7);return}
  const q=Math.random();if(others.length&&q<.5*(1-.4*s.st.still)+.1){s.gk='char';s.go=pk(others);return}
  if(!others.length&&q<.34){s.gk='cam';return}
  const r=c.rotation.y+rr(-.75,.75);s.gk='pt';s.gt.set(c.position.x+S(r)*4,c.position.y+rr(.7,1.9),c.position.z+Cs(r)*4)}
function gaze(p,s,x){const c=s.c,R=c.userData.rig,dt=s.dt,g=p.gz==null?1:p.gz;if(s.t>s.gT){const o=s.go,k=s.gk;chooseLook(s,x);if((o!==s.go||k!==s.gk)&&Math.random()<.4)s.blT=Math.min(s.blT,s.t)}
  if(s.camLook)s.gk='cam';const T1=s.gk==='char'&&s.go&&s.go.userData.rig?headW(s.go,_h):s.gk==='cam'?_h.copy(x.cam):_h.copy(s.gt);loc(s,T1,_l);const m=R.mW.head.elements,dx=_l.x-m[12],dy=_l.y-m[13]-.1,dz=_l.z-m[14];
  let y=Math.atan2(dx,dz),pt=-Math.atan2(dy,Math.hypot(dx,dz));if(abs(y)>2.1){y=0;pt=0}
  const tY=p.hy+p.sy+p.cy,tP=p.hx+p.sx+p.cx;y=cl(y-tY,-1.35,1.35);pt=cl(pt-tP*.92,-.75,.75);
  if(s.t>(s.sacT||0)){s.sacT=s.t+rr(.4,1.6);s.sx=rr(-.06,.06);s.sy=rr(-.05,.05)}
  const f=s.fast?4:1.5+.5*s.st.e,hy=spr(s,'gy',cl(y,-1.1,1.1)*(s.gk==='away'?.6:.78),f,.95,dt),hp=spr(s,'gp',pt*.82,f,.95,dt);
  p.ny+=hy*g;p.nx+=hp*g;p.eyx+=cl((y-hy)/.52,-1,1)*g+s.sx;p.eyy+=cl(-(pt-hp)/.42,-1,1)*g+s.sy;if(g>.5)p.cy+=hy*.1*g}

// ---------- hair and chains swing after the body ----------
function follow(p,s){const R=s.c.userData.rig,b=R.b,dt=s.dt,h=s.hr||(s.hr={x:0,y:0,z:0,vx:0,vy:0,vz:0,f:0,vf:0,cx:0,cz:0,wx:0,wz:0,lp:null}),pi=p.hx+p.sx+p.cx+p.nx,ro=p.hz+p.sz+p.cz+p.nz,ya=p.hy+p.sy+p.cy+p.ny+s.c.rotation.y,ti=p.hx+p.sx+p.cx,tr=p.hz+p.sz+p.cz,vy=s.vel.py;
  if(h.lp==null){h.lp=pi;h.lr=ro;h.ly=ya;h.lt=ti;h.lq=tr;h.lv=vy}
  const ac=cl((vy-h.lv)/Math.max(dt,.004),-22,22),dy=cl(wrap(ya-h.ly),-.4,.4);h.x-=(pi-h.lp)*.7;h.y-=dy*.75;h.z-=(ro-h.lr)*.7;h.cx-=(ti-h.lt)*.8;h.cz-=(tr-h.lq)*.8+dy*.25;
  h.lp=pi;h.lr=ro;h.ly=ya;h.lt=ti;h.lq=tr;h.lv=vy;
  const sp=(v,k,to,w,z)=>{const d=1+2*z*w*dt+w*w*dt*dt;h[v]=(h[v]+dt*w*w*(to-h[k]))/d;h[k]+=h[v]*dt};
  h.vf-=ac*dt*.55;sp('vx','x',-pi*.5,8.5,.32);sp('vy','y',0,8,.34);sp('vz','z',-ro*.5,8.5,.32);sp('vf','f',0,9,.35);h.wx-=Math.abs(ac)*dt*.9;sp('wx','cx',-ti*.95,10,.22);sp('wz','cz',-tr*.95,9,.2);
  h.x=cl(h.x,-.5,.16);h.y=cl(h.y,-.5,.5);h.z=cl(h.z,-.35,.35);h.f=cl(h.f,-.02,.3);h.cx=cl(h.cx,-.6,.015);h.cz=cl(h.cz,-.4,.4);
  setE(b.hrL,h.x,h.y,h.z-h.f);setE(b.hrR,h.x*.94,h.y*.92,h.z+h.f);setE(b.chain,h.cx,0,h.cz)}

// ---------- things people hold ----------
const PROP={
  phone(){const g=new T.Group();X.add(g,X.BX(.009,.15,.074),X.M('#0b0b0d',{shininess:120,specular:0x888888}));const sc=X.add(g,new T.PlaneGeometry(.068,.142),X.E('#cfe0ff'),-.0062,0,0);sc.rotation.y=-PI/2;for(const [y,h,c] of [[.045,.03,'#ff3a5a'],[0,.045,'#2a2a34'],[-.046,.03,'#3a6aff']]){const q=X.add(g,new T.PlaneGeometry(.056,h),X.E(c),-.0068,y,0);q.rotation.y=-PI/2}g.position.set(-.03,-.1,.03);g.rotation.set(.35,0,.12);return ['haR',g]},
  cup(){const g=new T.Group();X.add(g,X.CY(.036,.028,.115,9),X.M('#f2f0ea',{shininess:20}));X.add(g,X.CY(.037,.037,.006,9),X.M('#e4e1d8'),0,.056,0);g.position.set(-.046,-.078,.012);g.rotation.x=PI/2;return ['haR',g]},
  glass(){const g=new T.Group(),m=X.M('#dfe8ee',{transparent:true,opacity:.35,shininess:150,specular:0xffffff}),w=X.M('#6a0a18',{shininess:120});X.add(g,X.CY(.036,.018,.07,9),m,0,.075,0);X.add(g,X.CY(.03,.016,.038,9),w,0,.062,0);X.add(g,X.CY(.004,.004,.08,5),m,0,0,0);X.add(g,X.CY(.03,.03,.004,9),m,0,-.04,0);g.position.set(-.034,-.085,.03);g.rotation.x=PI/2;return ['haR',g]},
  db(){const mk=()=>{const g=new T.Group(),k=X.M('#141416',{shininess:60,specular:0x444444});X.add(g,X.CY(.013,.013,.2,6),X.M('#9a9ea6',{shininess:120,specular:0xffffff}));for(const q of[-1,1]){X.add(g,X.CY(.062,.062,.045,8),k,0,q*.1,0);X.add(g,X.CY(.05,.05,.03,8),k,0,q*.135,0)}g.rotation.x=PI/2;return g},a=mk(),b=mk();a.position.set(.024,-.082,.005);b.position.set(-.024,-.082,.005);return ['haL',a,'haR',b]}
};
function props(s){const u=s.c.userData,R=u.rig,n=s.prop||null,P=s.pr||(s.pr={});if(n!==s.pn){if(s.pn&&P[s.pn])P[s.pn].forEach(o=>o.visible=false);s.pn=n;if(n){if(!P[n]){const l=PROP[n]();P[n]=[];for(let i=0;i<l.length;i+=2){l[i+1].traverse(o=>{if(o.isMesh)o.castShadow=R.HD});R.b[l[i]].add(l[i+1]);P[n].push(l[i+1])}}P[n].forEach(o=>o.visible=true)}}if(n)for(const o of P[n])if(o.userData.tick)o.userData.tick(o,R,s);
  const mv=!!s.mic&&!n;if(u.mic&&u.mic.visible!==mv)u.mic.visible=mv}

// ---------- the frame ----------
const MK=['jaw','wid','rnd','lup','ldn'],BK=['smi','brL','brR','fur'];
function update(c,rdt,mode,x){if(mode==='perform'&&x.scene==='studio')mode='booth';const u=c.userData,s=st8(c),R=u.rig;if(!R)return;const dt=s.dt=Math.max(.0005,Math.min(.05,rdt)*TS);s.t+=dt;s.scene=x.scene;const p=s.p;
  // walking into the shot: they start a few steps back and arrive on their mark, then settle into standing
  if(mode==='walk'&&!s.came&&!x.spin&&x.scene!=='runway'){s.came=1;s.in=c===x.player&&!x.cine?9:2.6;s.iv=1.15;s.ap.w=0}
  if(s.in>0){s.iv=Math.min(1.2,.28+s.in*1.9);s.in=Math.max(0,s.in-s.iv*dt-.002);const w=s.in,dw=w-(s.apw||0),r=c.rotation.y-s.ap.y;c.position.x-=S(r)*dw;c.position.z-=Cs(r)*dw;s.apw=w;s.ir=r}
  // staging offset (walk-ins for daps, knockback) on top of wherever the scene put them
  const rc=s.rc,rt=s.rt;rc.x=spr(s,'_x',rt.x,s.rf,1,dt);rc.z=spr(s,'_z',rt.z,s.rf,1,dt);rc.y=spr(s,'_y',rt.y,s.rf,1,dt);c.position.x+=rc.x-s.ap.x;c.position.z+=rc.z-s.ap.z;c.rotation.y+=rc.y-s.ap.y;s.ap.x=rc.x;s.ap.z=rc.z;s.ap.y=rc.y;
  if(s.lx!=null){let vx=(c.position.x-s.lx)/dt,vz=(c.position.z-s.lz)/dt,v=Math.hypot(vx,vz);if(v>9)vx=vz=v=0;s.vx=vx;s.vz=vz;s.spd=lp(s.spd,v/(c.scale.x||1),1-Math.exp(-dt*9))}s.lx=c.position.x;s.lz=c.position.z;
  // what are we doing
  let m=s.ovr||mode;if(!MODES[m])m='idle';const mine=SPK===c;
  if(mine){if(m==='idle'||m==='listen')m='talk';else if(m==='sit')m='sittalk'}else if(m==='talk'&&(SPK||QUIET))m='listen';else if(m==='sittalk'&&(SPK||QUIET))m='sit';else if(m==='idle'&&SPK)m='listen';
  if(m!==s.m){if(s.m&&s.out)s.blend(m==='down'?.05:.5);s.m=m;s.mt=s.t;s.ges=null;s.mvK=null;s.pzN=null}
  for(const k of KEYS)p[k]=0;p.gz=1;p.plant=0;p.free=0;s.prop=null;s.mic=0;s.voc=0;s.springF=4.4;s.fast=0;s.camLook=0;s.nol=0;s.ex=.3;s.mum=Math.max(0,(s.mum||0)-dt*2.5);
  MODES[m](p,s);if(LENS&&!s.nol){s.camLook=s.camLook||1;p.gz=Math.max(p.gz,.85)}
  if(s.act){const a=s.act,D=ACT[a.n],t=s.t-a.t0;let k=t/a.d;if(k>=1){if(D.hold){s.ovr='down';s.act=null;down(p,s,1)}else{s.act=null;s.blend(D.hit||a.n.startsWith('hit')?.22:.38)}}else D.f(p,s,k,ez(k/.16)*ez((1-k)/.22),t,a)}
  const stand=m==='idle'||m==='talk'||m==='listen'||(m==='walk'&&s.spd<.2);
  if(stand){const q=s.st.sl;p.sx+=q*.55;p.cx+=q*.6;p.nx-=q*.55;p.nz+=s.st.hd;p.nx-=s.st.chin}
  if(u.tote&&!s.act&&!s.nol){armTo(p,0,m==='down'?0:.88,.25,.835,.02,.4,.35,.05,0,1);fingTo(p,0,1,1,1.05,1.1,.6)}
  if(u.cash!=null&&(stand||m==='pose'||m==='hype')&&!s.act){const i=u.cash;armTo(p,i,.9,.17,1.12+.02*S(s.t*2.2),.31,.5,-.25,.15,0,1);fingTo(p,i,1,.62,.66,.7,.3)}
  // breath
  s.brE=lp(s.brE||.3,s.ex,1-Math.exp(-dt*.5));s.brP+=dt*(1.35+s.brE*3.4);const br=S(s.brP),ba=.5+s.brE*1.1;p.cx-=.014*ba*br;p.sx+=.005*ba*br;p.nx+=.008*ba*br;p.lc+=.014*ba*br;p.rc+=.014*ba*br;
  // mood and face
  const mk=s.lineMood&&s.t<(s.moodT||0)?s.lineMood:s.mood,f=s.st.f,M=MOOD[mk]||MOOD.neutral;for(const k in f)p[k]+=f[k];s.mw=lp(s.mw,mk==='neutral'?0:1,1-Math.exp(-dt*3));for(const k in M)p[k]+=M[k]*s.mw*.85;
  if((mk==='tired'||mk==='sad')&&stand){p.sx+=.05*s.mw;p.cx+=.07*s.mw;p.nx+=.06*s.mw}
  gaze(p,s,x);
  if(visNow(s,vz)){const e=s.say.x?1.15:.95;p.jaw+=vz[0]*.98*e;p.wid+=vz[1]*.7;p.rnd+=vz[2];if(vz[3]){p.jaw*=.15;p.lup-=.35*vz[3];p.ldn-=.5*vz[3]}else{p.lup+=.2*vz[0];p.ldn+=.25*vz[0]}}
  else if(s.mum>.02&&!s.voc){const n=s.t*8.2,i=Math.floor(n),q=hsh(i,s.sd),h=nz(s.t*.9,s.sd+11)>-.35?1:0;p.jaw+=s.mum*h*(q>.25?.15+q*.5:0)*Math.max(.2,S((n-i)*PI));p.wid+=s.mum*(hsh(i,4)-.3)*.7;p.rnd+=s.mum*(hsh(i,6)>.72?.8:0)}
  if(s.t>s.blT){s.bl=s.t;s.blT=s.t+rr(1.7,5.4)*(Math.random()<.14?.08:1)}const bk=(s.t-s.bl)/.17;if(bk<1)p.lid=Math.max(p.lid,bk<.4?ez(bk/.4):ez((1-bk)/.6));
  // feet, then blending
  if(x.spin||c.rotation.x)p.free=1;if(p.plant&&!p.free)plant(p,s);else s.fp=null;
  const o=s.out||(s.out=Object.assign({},p)),first=s.bw===0||!s.go1;s.go1=1;
  if(s.bq&&!first){for(const k of BODYK){s.off[k]=o[k]-p[k];s.ofv[k]=cl(s.vel[k],-6,6)*.5}if(p.plant&&!p.free)for(const l of LEG)for(const q of['x','z','w'])s.off[l[q]]=s.ofv[l[q]]=0;s.bw=4.8/s.bq}s.bq=0;
  const w=s.bw,ed=Math.exp(-w*dt),kv=1-Math.exp(-dt*30);
  for(const k of BODYK){let q=s.off[k],v=s.ofv[k];if(q||v){const j=(v+w*q)*dt;q=(q+j)*ed;v=(v-w*j)*ed;if(abs(q)<1e-5&&abs(v)<1e-4)q=v=0;s.off[k]=q;s.ofv[k]=v}const n=p[k]+q;s.vel[k]=lp(s.vel[k],(n-o[k])/dt,kv);o[k]=n}
  if(first){for(const k of ARMK)s.sp[k]=[p[k],0]}
  const af=s.springF;for(const k of ARMK)o[k]=spr(s,k,p[k],af,.84,dt);
  for(const k of MK)o[k]=spr(s,k,p[k],s.voc?11:10,.9,dt);for(const k of BK)o[k]=spr(s,k,p[k],3.2,.95,dt);o.eyx=spr(s,'eyx',p.eyx,11,1,dt);o.eyy=spr(s,'eyy',p.eyy,11,1,dt);o.lid=p.lid;
  solve(c,o);follow(o,s);props(s);
  // the contact shadow stays under the hips: wider when they go down, smaller when they leave the ground
  const bl=u.blob;if(bl&&!c.rotation.x){const e=R.mW.hips.elements;bl.position.x=e[12];bl.position.z=e[14];const k=e[13]>1?1-Math.min(.35,(e[13]-1)*.8):1+.7*cl((.82-e[13])/.6,0,1);bl.scale.set(k,k,1)}}

// ---------- two people at once ----------
const DUO={dap:{sep:.92,at:.32},bump:{sep:1.05,at:.25},shake:{sep:1.0,at:.3},hug:{sep:.62,at:.28},argue:{sep:.95,at:.2},laugh:{sep:1.15,at:.2}};
function face(a,b,sep){// step towards (or away from) each other until they are sep metres apart, and turn to face
  const A=st8(a),B=st8(b),ax=a.position.x-A.rc.x,az=a.position.z-A.rc.z,bx1=b.position.x-B.rc.x,bz1=b.position.z-B.rc.z,dx=bx1-ax,dz=bz1-az,D=Math.hypot(dx,dz)||1,m=(D-sep*((a.scale.x+b.scale.x)/2))/2,ux=dx/D,uz=dz/D;
  A.rt.x=ux*m;A.rt.z=uz*m;B.rt.x=-ux*m;B.rt.z=-uz*m;A.rt.y=wrap(Math.atan2(ux,uz)-(a.rotation.y-A.rc.y));B.rt.y=wrap(Math.atan2(-ux,-uz)-(b.rotation.y-B.rc.y));return [ux,uz]}
const homeRoot=c=>{const s=st8(c);s.rt.x=s.rt.z=s.rt.y=0;s.rf=1.3};
function duo(a,b,n,o){if(!a||!b||!a.userData.rig||!b.userData.rig)return;const d=DUO[n]||DUO.dap,A=st8(a),B=st8(b);if(abs(a.position.y-b.position.y)>.35)return;for(const s of[A,B])if(s.m==='sit'||s.m==='sittalk'||s.m==='lie')return;A.rf=B.rf=1.7;face(a,b,(o&&o.sep)||d.sep);
  later(d.at,()=>{act(a,n,{o:b});act(b,(o&&o.re)||n,{o:a})});if(n!=='argue'&&!(o&&o.stay))later(d.at+ACT[n].d*.86,()=>{homeRoot(a);homeRoot(b)})}

// ---------- fights: a beat sheet of moves; reactions land on the frame the fist does ----------
const FS={
  win:[[.25,'b','jab','slip'],[.85,'a','jab','block'],[1.3,'a','cross','hitH'],[2,'b','hook','duck'],[2.55,'a','hook','hitB'],[3.2,'b','cross','block'],[3.8,'a','jab','hitH'],[4.15,'a','cross','hitH'],[4.75,'a','upper','ko']],
  lose:[[.25,'a','jab','slip'],[.85,'b','jab','hitH'],[1.45,'a','cross','block'],[2.05,'b','hook','hitB'],[2.7,'a','hook','duck'],[3.25,'b','jab','hitH'],[3.6,'b','cross','hitH'],[4.25,'b','upper','ko']],
  draw:[[.25,'a','jab','block'],[.8,'b','cross','slip'],[1.35,'a','hook','hitH'],[2.05,'b','jab','hitH'],[2.5,'b','cross','block'],[3.1,'a','cross','hitB'],[3.75,'b','hook','hitH'],[4.4,'a','jab','block']],
  brawl:[[.2,'b','shove','stagger'],[1.15,'a','shove','stagger'],[2.05,'b','hook','duck'],[2.6,'a','cross','hitH'],[3.3,'a','tackle','down']],
  jumped:[[.2,'b','shove','stagger'],[1,'b','cross','hitH'],[1.6,'a','hook','block'],[2.15,'b','hook','hitB'],[2.8,'b','upper','ko']]
};
function fight(a,b,k,o){o=o||{};if(!a||!b||!a.userData.rig||!b.userData.rig||a===b)return 0;const A=st8(a),B=st8(b),L=FS[k]||FS.draw;A.rf=B.rf=2;const u=face(a,b,.98);A.ovr=B.ovr='guard';A.lineMood=B.lineMood=null;let end=0;
  const push=(v,m)=>{const s=st8(v),g=v===b?1:-1;s.rf=3;s.rt.x+=u[0]*m*g;s.rt.z+=u[1]*m*g;const q=st8(v===b?a:b);q.rt.x+=u[0]*m*g*.92;q.rt.z+=u[1]*m*g*.92};
  L.forEach(([t,wh,mv,re])=>{const f=wh==='a'?a:b,v=wh==='a'?b:a,D=ACT[mv],h=(D.hit||.45)*D.d;end=Math.max(end,t+D.d);later(t,()=>{act(f,mv,{o:v});X.fx&&X.fx('swing',.3)});
    if(re==='block'||re==='slip'||re==='duck')later(Math.max(0,t+h-.17),()=>act(v,re,{o:f}));
    later(t+h,()=>{const dir=mv==='cross'||mv==='upper'?-1:1;
      if(re==='block'){X.fx&&X.fx('block',.35);push(v,.05)}else if(re==='slip'||re==='duck'){X.fx&&X.fx('miss',.1)}
      else if(re==='ko'||re==='down'){act(v,'fall',{o:f});X.fx&&X.fx('ko',1);TS=.28;tsT=.55;const s=st8(v),g=v===b?1:-1;s.rf=1.4;s.rt.x+=u[0]*.42*g;s.rt.z+=u[1]*.42*g;later(.55,()=>X.fx&&X.fx('ground',.6));later(1.5,()=>{const w=st8(f);w.ovr=null;w.mood='happy';w.brE=1.2;if(!o.cold)act(f,o.cele||pk(['celebrate','flexed'].filter(n=>ACT[n])),{})})}
      else{act(v,re==='hitH'&&mv==='upper'?'hitU':re,{o:f,dir});X.fx&&X.fx(re==='hitB'?'body':re==='stagger'?'shove':'hit',re==='stagger'?.4:.6);push(v,re==='stagger'?.3:.09)}})});
  return end+1.7}

// ---------- lines of dialogue: who is talking, to whom, in what mood ----------
const CUE=[['duo','dap',/\bdap(s|ped)?\b|locks? hands/i],['duo','hug',/\b(hugs?|hugged|embraces?|pulls? you in)\b/i],['duo','shake',/handshake|sha(kes?|king) (your|his|her|their|on it|hands)\b(?! head)/i],['duo','bump',/fist ?bump|pounds? it/i],
  ['act','refuse',/sha(kes?|king) (his|her|their|your) head|says no\b/i],['act','laugh',/\b(laughs?|laughing|laughed|cracks? up|giggl(es?|ing)|chuckles?)\b/i],['act','shrug',/\bshrugs?\b/i],['act','nod',/\bnods?\b/i],['act','wave',/\bwaves? (at|you|back|hello|bye|goodbye|from)\b/i],['act','clap',/\b(claps?|clapping|applau(se|ds?))\b/i],
  ['act','point',/\bpoints? (at|to|a finger|out)\b/i],['act','shoveYou',/\b(shoves?|pushes) (you|him|her|them)\b/i],['act','give',/\b(hands?|slides?|passes) (you|over|him|her|them)\b/i],['act','phone',/\b(checks?|scrolls?|pulls? out|holds? up|stares? at|looks? at) (a|his|her|their|your|the|two)? ?phones?\b/i],
  ['act','argue',/\b(yells?|yelling|screams?|screaming|argu(es?|ing)|snaps at)\b/i],['act','facepalm',/\b(cr(y|ies|ying)|sobs?|tears|wipes? (his|her|their|your) (face|eyes))\b/i],['act','lean',/\bleans? (in|over|closer|across)\b/i],['act','back',/\b(steps? back|backs? (up|away)|flinch(es)?)\b/i],['act','look',/\blooks? (around|over (his|her|their|your) shoulder)\b/i],['act','bow',/\b(bows|takes? a bow)\b/i],['act','think',/\bthinks? (about|it over)|considers?\b/i]];
function cue(tx,P,N,who){for(const [k,n,re] of CUE){const m=tx.match(re);if(!m)continue;const you=/\b(you|both of you)\b/i.test(tx.slice(0,m.index).split(/[.!?] /).pop())&&!/\b(at|to|behind|around|toward|towards|for|with|of|on|past|over|from|next to) you\b/i.test(tx.slice(0,m.index).split(/[.!?] /).pop()),near=N.filter(n=>P&&Math.hypot(n.position.x-P.position.x,n.position.z-P.position.z)<3.4&&abs(n.position.y-P.position.y)<.35);
    if(k==='duo'){if(!P||!near.length)continue;const o=near[0],bad=c=>/sit|lie|down/.test(st8(c).m||'')||/sit|lie|down/.test(c===P?CT.mode:c.userData.mode||'');if(bad(P)||bad(o))continue;later(.35,()=>duo(P,o,n));return [P,o,n]}
    const c=you?P:who&&who!==P?who:near[0]||N[0]||P;if(!c)return null;const s=st8(c);if(/dance|perform|hype|lie/.test(s.m||'')&&n!=='point')return null;
    if(n==='shoveYou'){const a=you?P:near[0],b=a===P?near[0]:P;if(!a||!b)return null;const u=face(a,b,.95);later(.45,()=>act(a,'shove',{o:b}));later(.45+.29,()=>{act(b,'stagger',{o:a});X.fx&&X.fx('shove',.4);const q=st8(b);q.rf=2.6;const g=b===P?-1:1;q.rt.x+=u[0]*.35*(a===P?1:-1);q.rt.z+=u[1]*.35*(a===P?1:-1)});return [a,b,'shove']}
    later(.3,()=>act(c,n,{o:near[0]&&c===P?near[0]:P&&c!==P?P:null}));return null}
  return null}
function say(line,dur){const tx=String(line||'').replace(/\[[^\]]*\]/g,' ').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&');SPK=null;if(!CT)return;QUIET=true;for(const c of CT.all||[]){const s=c.userData.mo;if(s&&!s.ovr&&(s.rt.x||s.rt.z||s.rt.y))homeRoot(c)}if(!tx.trim())return null;
  const q=tx.match(/["“][^"”]*["”]?/g),pre=tx.split(/["“]/)[0].trim(),P=CT.player,N=CT.npcs.filter(n=>n.userData.rig),ms=n=>n.userData.mode||'idle';let who=null;
  if(q&&/:$/.test(pre)&&!/^you\b[^r]/i.test(pre))who=N.find(n=>/talk/.test(ms(n)))||N.find(n=>ms(n)!=='dance'&&ms(n)!=='down')||N[0];
  else if(q&&(/^$/.test(pre)||/^you\b[^r]?/i.test(pre))&&q[0].length>3)who=P;
  let two=null;const act0=q?pre:tx;if(act0)two=cue(act0,P,N,who);
  if(who){SPK=who;spkT=NOW+Math.max(1,dur);sayTo(who,q.join(' ').replace(/["“”]/g,''),dur-.35);const md=st8(who).lineMood;if(md==='laugh'&&!st8(who).act)act(who,'laugh',{d:1.7});if(P&&who!==P){const s=st8(P);s.lineMood=md==='angry'?'focus':md==='laugh'||md==='happy'?'happy':null;s.moodT=s.t+dur+.5}}
  else if(P){const s=st8(P),m=moodOf(tx);if(m&&m!=='hype'){s.lineMood=m;s.moodT=s.t+dur+.8}}
  return two}
function reset(){TL=[];DU=[];SPK=null;QUIET=false;TS=1;tsT=0;NOW=0}
function frame(dt,x){CT=x;clock(dt);if(tsT>0){tsT-=dt;if(tsT<=0)TS=1}else if(TS<1)TS=1;NOW+=Math.min(dt,.1)*TS;if(SPK&&NOW>spkT)SPK=null;for(let i=0;i<TL.length;i++)if(TL[i].t<=NOW){const e=TL.splice(i--,1)[0];try{e.f()}catch(er){}}
  x.all=x.player?[x.player].concat(x.npcs):x.npcs.slice();for(const c of x.all)if(c.userData.rig)update(c,dt,c===x.player?x.mode:c.userData.mode||'idle',x)}
const wv={x:0,z:0};function walkIn(c){const s=st8(c);if(!(s.in>0))return null;wv.x=-S(s.ir||0)*s.in;wv.z=-Cs(s.ir||0)*s.in;return wv}
// a reused character starts over: new mood, new clock, empty hands (the props themselves are kept)
function fresh(c){const u=c.userData,o=u.mo;if(!o)return;if(o.pn&&o.pr&&o.pr[o.pn])o.pr[o.pn].forEach(q=>q.visible=false);delete u.mo;st8(c).pr=o.pr||{}}
return {ok:true,kit:{arm,armTo,fing,HOLD,PROP,ARM,LEG,nz},lens(v){LENS=v?1:0},walkIn,who,fresh,init(x){X=x},rig,frame,say,act:(c,n,o)=>act(c,n,o),duo,fight,reset,later,face,home:homeRoot,mood(c,m){if(c)st8(c).mood=MOOD[m]?m:'neutral'},over(c,m){if(c)st8(c).ovr=m||null},ACT,MODES,FID,st8,nz,hsh,CK,dn,hit,get slow(){return TS},slowmo(k,d){TS=k;tsT=d},ez,ss,kf,rr}
})();
