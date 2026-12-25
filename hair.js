// UNDAGROUND hair: every strand of every style is built here. Locs, twists, braids, curls and straight hair share one kit:
// a highlight that runs along the strand, matted / twisted / braided textures, root-to-tip colour, hair that falls and drapes over the head
// and shoulders, frizz, and a hairline that is painted on the skin so nothing starts at a hard edge.
const HAIRKIT=X=>{
'use strict';
const T=THREE,PI=Math.PI,TAU=PI*2,{hPt,hRow,lin,lerp,sst,gs,shade}=X;
const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(v,a,b)=>v<a?a:v>b?b:v,wr=a=>Math.atan2(Math.sin(a),Math.cos(a));
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const seedOf=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h,31)+s.charCodeAt(i)|0;return h};
const HTOP=.307;
// ---------- hairlines: lowest hair at angle a (0 = front, 1.6 = ear, pi = nape) ----------
const LINE={
 std:[[0,.226],[.5,.223],[.82,.212],[1,.196],[1.16,.176],[1.3,.15],[1.42,.14],[1.5,.166],[1.78,.164],[1.95,.138],[2.4,.12],[3.15,.11]],
 low:[[0,.23],[.5,.226],[.85,.214],[1.05,.196],[1.2,.17],[1.34,.146],[1.44,.142],[1.52,.164],[1.78,.16],[1.95,.13],[2.4,.108],[3.15,.096]],
 up:[[0,.234],[.8,.231],[.85,.204],[1.05,.198],[1.1,.172],[1.3,.152],[1.43,.138],[1.5,.166],[1.78,.164],[1.95,.138],[2.4,.12],[3.15,.112]]};
// scalp paint per style: t hairline, d how dark, s how soft the edge is, f [bare, full] heights of a side fade, p parting
const SCALP={short:{t:'std',d:.9},long:{t:'low',d:.9,p:'mid'},locsback:{t:'std',d:.86,p:'back'},dreads:{t:'low',d:.88},locsshort:{t:'low',d:.88},freeform:{t:'std',d:.9,f:[.135,.2]},spikes:{t:'std',d:.82,f:[.13,.22]},curtain:{t:'low',d:.9},
 twists:{t:'up',d:.9,s:.0016,f:[.135,.215]},mohawk:{t:'std',d:.5,f:[.125,.25]},mullet:{t:'std',d:.9},bob:{t:'low',d:.9},curlylocs:{t:'low',d:.88,p:'mid'},blondtwists:{t:'low',d:.86,p:'mid'},corallocs:{t:'low',d:.88},locpuffs:{t:'std',d:.8,p:'mid'},
 cornrows:{t:'up',d:.8,s:.002,p:'rows'},braids:{t:'low',d:.7,p:'grid'},pigtails:{t:'std',d:.9,p:'mid'},wigcap:{t:'std',d:.5},sponge:{t:'up',d:.9,s:.0016,f:[.13,.215]},shag:{t:'std',d:.9,p:'mid'},starburst:{t:'std',d:.95,p:'mid'},
 curlcrop:{t:'std',d:.9,s:.005,f:[.12,.19]},curlmop:{t:'low',d:.9},buzz:{t:'up',d:.86,s:.0016,f:[.118,.205]},twostrand:{t:'up',d:.72,s:.004,p:'mid'},locmop:{t:'low',d:.9},linedcurls:{t:'up',d:.95,s:.0011,f:[.14,.2],edge:1}};
const rgb=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]};
function scalp(x,W,Hh,L){if(L.hat==='balaclava'){x.fillStyle=L.hatCol||'#0b0b0c';x.fillRect(0,0,W,Hh*.28);return}const s=SCALP[L.hair];if(!s)return;const HD=X.HD(),w=HD?512:128,h=HD?256:64,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h),D=im.data,r=rng(77);
  let b=rgb(L.hairCol);const lum=b[0]*.3+b[1]*.59+b[2]*.11;b=b.map(v=>v*(lum>.35?.42:.8));const tab=LINE[s.t],so=s.s||.0062;
  for(let i=0;i<w;i++){const a=(i+.5)/w*TAU-PI,A=Math.abs(a),e=lin(tab,A);
    for(let j=0;j<h;j++){const y=(1-(j+.5)/h)*HTOP;if(y<e-.02)continue;const n=r(),n2=r();let k=sst(-so,so,y-e+(n-.5)*so*1.1);
      if(s.f&&A>.86){const q=sst(s.f[0],s.f[1],y+(n-.5)*.012),m=sst(.86,1.04,A);k*=lerp(1,.1+.9*q,m)}
      if(k<=0){if(s.edge&&A<1.2&&y>e-.005&&y<e){const o=(j*w+i)*4;D[o]=255;D[o+1]=232;D[o+2]=214;D[o+3]=34}continue}
      if(s.p){const R=hRow(Math.min(y,.3))[0],X0=R*Math.sin(a),fr=Math.cos(a)>0;let pt=0;
        if(s.p==='mid'){if(y>.226&&(fr||y>.27))pt=1-sst(.0012,.0034,Math.abs(X0+.0014*Math.sin(y*260)))}
        else if(s.p==='back'){if(A<2.2)pt=.6*(1-sst(.02,.13,Math.abs(((a*7.2)%1+1)%1-.5)))}
        else if(s.p==='rows'){const q=(X0/.0225+.5+Math.sin(y*150)*.12);pt=1-sst(.02,.085,Math.abs(((q%1)+1)%1-.0)<.5?((q%1)+1)%1:1-((q%1)+1)%1)}
        else if(s.p==='grid'){const row=Math.floor(y/.026),q=(a*5.2+(row%2)*.5),u=((q%1)+1)%1,v=((y/.026)%1+1)%1;pt=1-Math.min(sst(.02,.1,Math.min(u,1-u)),sst(.03,.14,Math.min(v,1-v)))}
        k*=1-.9*pt}
      const al=s.d*k*(k<.95&&n2>k+.35?.45:1)*(.84+.16*n),o=(j*w+i)*4,m=.8+.4*n2;D[o]=b[0]*255*m;D[o+1]=b[1]*255*m;D[o+2]=b[2]*255*m;D[o+3]=al*255}}
  g.putImageData(im,0,0);x.save();x.imageSmoothingEnabled=HD;x.drawImage(c,0,0,W,Hh);x.restore()}
// ---------- textures (shared by everybody, HD only) ----------
const TX={};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;return X.keepTex(t)};
const fib=(x,w,h,n,r,f)=>{x.lineCap='round';for(let i=0;i<n;i++){const X0=r()*w,Y0=r()*h,[dx,dy,b]=f(r),d=r()<.54;x.strokeStyle=d?`rgba(0,0,0,${.12+r()*.3})`:`rgba(255,255,255,${.08+r()*.3})`;x.lineWidth=.5+r()*1.1;for(const ox of[-w,0,w])for(const oy of[-h,0,h]){if(X0+ox<-60||X0+ox>w+60||Y0+oy<-70||Y0+oy>h+70)continue;x.beginPath();x.moveTo(X0+ox,Y0+oy);x.quadraticCurveTo(X0+ox+dx*.5+b,Y0+oy+dy*.5,X0+ox+dx,Y0+oy+dy);x.stroke()}}};
const MAPS={
 // matted loc: fibres wound along the length, with tighter and looser spots
 loc(){return cv(128,256,(x,w,h)=>{const r=rng(3);x.fillStyle='#a9a9a9';x.fillRect(0,0,w,h);for(let i=0;i<9;i++){const y=r()*h,g=x.createLinearGradient(0,y-13,0,y+13);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,y-13,w,26)}
   fib(x,w,h,1500,r,r=>[(r()-.5)*24,12+r()*26,(r()-.5)*16])})},
 // two strands wound round each other
 twist(){return cv(128,128,(x,w,h)=>{const r=rng(5),im=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=((((i/w-(1-j/h))*2)%1)+1)%1,s=Math.sin(q*PI),v=(40+165*Math.pow(s,.62))*(.94+.12*r()),o=(j*w+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=v;im.data[o+3]=255}x.putImageData(im,0,0);
   fib(x,w,h,620,r,r=>[-(7+r()*11),12+r()*20,(r()-.5)*5])})},
 // three-strand plait: rounded lobes leaning into the middle from both sides
 braid(){return cv(128,128,(x,w,h)=>{const r=rng(9);x.fillStyle='#2c2c2c';x.fillRect(0,0,w,h);for(let k=0;k<2;k++)for(let i=-1;i<5;i++)for(const s of[1,-1]){const cx=k*64+32+s*13,cy=i*32+(s>0?0:16);x.save();x.translate(cx,cy);x.rotate(s*-.62);const g=x.createRadialGradient(0,-3,1,0,0,21);g.addColorStop(0,'#d8d8d8');g.addColorStop(.6,'#8f8f8f');g.addColorStop(1,'#303030');x.fillStyle=g;x.beginPath();x.ellipse(0,0,21,11.5,0,0,7);x.fill();
   for(let q=0;q<13;q++){x.strokeStyle=r()<.5?`rgba(0,0,0,${.2+r()*.25})`:`rgba(255,255,255,${.12+r()*.2})`;x.lineWidth=.7;const o=(r()-.5)*17;x.beginPath();x.moveTo(-18,o*.6);x.quadraticCurveTo(0,o,18,o*.6);x.stroke()}x.restore()}})},
 // straight strands
 str(){return cv(256,128,(x,w,h)=>{const r=rng(13);x.fillStyle='#b4b4b4';x.fillRect(0,0,w,h);for(let i=0;i<240;i++){const X0=r()*w,W=.6+r()*2.6;x.fillStyle=r()<.55?`rgba(0,0,0,${.06+r()*.26})`:`rgba(255,255,255,${.05+r()*.24})`;x.fillRect(X0,0,W,h);if(X0+W>w)x.fillRect(X0-w,0,W,h)}})},
 // springy coil: fibres along the curl
 coil(){return cv(64,128,(x,w,h)=>{const r=rng(17);x.fillStyle='#a6a6a6';x.fillRect(0,0,w,h);fib(x,w,h,430,r,r=>[(r()-.5)*7,20+r()*34,(r()-.5)*8])})},
 // everything see-through lives on one sheet: left half straight strands with thinning ends, right top a tuft of frizz, right bottom fuzz along a loc
 alpha(){const k=X.Q()==='medium'?256:512;const t=cv(k,k,(x,w)=>{const r=rng(21);x.scale(w/512,w/512);x.fillStyle='#000';x.fillRect(0,0,512,512);x.lineCap='round';
   for(let i=0;i<190;i++){const X0=4+r()*248,e=r()<.35?.55+r()*.3:.8+r()*.2,dx=(r()-.5)*15,g=150+r()*105|0,W=2+r()*3.4;for(let s=0;s<8;s++){const a=s/8*e,b=(s+1)/8*e+.004;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=W*(1-.72*(a/e)*(a/e));x.beginPath();x.moveTo(cl(X0+dx*a*a,2,254),512-512*a);x.lineTo(cl(X0+dx*b*b,2,254),512-512*b);x.stroke()}}
   for(let i=0;i<46;i++){const g=190+r()*65|0;let X0=384+(r()-.5)*120,Y0=258,an=-PI/2+(X0-384)/95+(r()-.5)*.5,cu=(r()-.5)*.36,ln=16+r()*26|0;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=1.5+r()*1.2;x.beginPath();x.moveTo(X0,Y0);for(let s=0;s<ln;s++){an+=cu+Math.sin(s*.7+i)*.24;X0+=Math.cos(an)*6.4;Y0+=Math.sin(an)*6.4;if(X0<260||X0>508||Y0<4)break;x.lineTo(X0,Y0)}x.stroke()}
   x.fillStyle='#fff';x.fillRect(262,254,246,6);x.save();x.beginPath();x.rect(257,257,254,254);x.clip();
   for(let i=0;i<230;i++){const s=r()<.5?-1:1,g=190+r()*65|0;let X0=384+s*(26+r()*30),Y0=257+r()*254,an=(s>0?0:PI)+(r()-.5)*1.5,cu=(r()-.5)*.8;x.strokeStyle=`rgb(${g},${g},${g})`;x.lineWidth=1.3+r()*.9;x.beginPath();x.moveTo(X0,Y0);const n=5+r()*8|0;for(let q=0;q<n;q++){an+=cu;X0+=Math.cos(an)*7;Y0+=Math.sin(an)*7;x.lineTo(X0,Y0)}x.stroke()}
   x.fillStyle='#fff';x.fillRect(350,257,68,254);x.restore()});t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t}};
const map=k=>TX[k]||(TX[k]=MAPS[k]());
// ---------- the hair material: light wraps softly, and the shine slides along the strand instead of sitting on it like plastic ----------
const KIND={loc:[.05,.05,16,.55],twist:[.075,.09,20,.5],braid:[.09,.1,24,.4],str:[.055,.16,60,.3],coil:[.07,.1,24,.5],wet:[.2,.3,90,.15]};
function hairMat(kind,alpha,o){o=o||{};if(!X.HD()){const m=X.M('#ffffff',{shininess:kind==='wet'?40:kind==='str'?22:12,specular:kind==='wet'?0x202020:kind==='str'?0x121212:0x0c0c0c});return m}
  const K=KIND[kind],med=X.Q()==='medium',p={color:0xffffff,vertexColors:true,roughness:.62,metalness:0,envMapIntensity:kind==='wet'?.5:.16,map:map(alpha?'str':kind==='wet'?'str':kind)};
  if(alpha){p.alphaMap=map('alpha');p.alphaTest=.3;p.alphaToCoverage=true;p.side=T.DoubleSide;delete p.map;p.map=null}else if(!med){p.bumpMap=p.map;p.bumpScale=kind==='str'||kind==='wet'?.0008:.0022}
  const m=new T.MeshStandardMaterial(p);m.extensions={derivatives:true};m.userData={hair:1,det:0,bump:0,rim:.55};
  m.customProgramCacheKey=()=>'hair'+(alpha?'a':'');
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uRim:X.HDU.uRim,uRimK:{value:m.userData.rim},uHS:{value:new T.Vector4(K[0],K[1],K[2],K[3])}});
    sh.fragmentShader='uniform vec3 uRim;uniform float uRimK;uniform vec4 uHS;\n'+sh.fragmentShader
     .replace('#include <lights_physical_pars_fragment>',`#include <lights_physical_pars_fragment>
      vec3 hT;float hN;
      void RE_Direct_Hair(const in IncidentLight dl,const in GeometricContext g,const in PhysicalMaterial pm,inout ReflectedLight rl){
        float nl=dot(g.normal,dl.direction),w=clamp((nl+uHS.w)/(1.+uHS.w),0.,1.);
        rl.directDiffuse+=w*dl.color*pm.diffuseColor;
        vec3 H=normalize(dl.direction+g.viewDir);
        float a=dot(normalize(hT+g.normal*(hN-.06)),H),b=dot(normalize(hT+g.normal*(hN*1.5+.2)),H),vis=smoothstep(-.15,.5,nl);
        float s1=pow(max(0.,1.-a*a),uHS.z),s2=pow(max(0.,1.-b*b),uHS.z*.34);
        rl.directSpecular+=dl.color*vis*(s1*uHS.x*vec3(1.,.97,.93)+s2*uHS.y*(pm.diffuseColor*2.2+.05));}
      #undef RE_Direct
      #define RE_Direct RE_Direct_Hair`)
     .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
      {vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(vUv),s1=dFdy(vUv);vec3 B=q1*s0.x-q0*s1.x;float bl=dot(B,B);hT=bl>1e-22?B/sqrt(bl):vec3(0.,1.,0.);hN=${alpha?'(fract(vUv.x*37.)-.5)*.2':'(texelColor.g-.62)*.55'};}`)
     .replace('#include <alphamap_fragment>',`#include <alphamap_fragment>
      ${alpha?'diffuseColor.rgb*=.3+.95*smoothstep(.55,1.,texture2D(alphaMap,vUv).g);':''}`)
     .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat fres=1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);totalEmissiveRadiance+=uRim*uRimK*pow(fres,3.)*.6;')};
  return m}
// ---------- geometry goes straight into two buffers: solid hair, and see-through strands ----------
const buf=()=>({P:[],N:[],U:[],C:[],I:[],n:0});
const CC=V(0,.14,-.015),_o=V(0,0,0);
// grid of points -> smooth normals, shade by how much each side faces out, colour, uv
function grid(b,Q,m,n,closed,col,uv,ao,flip,NN){const at=(i,j)=>Q[i*(n+1)+j],b0=b.n,d1=V(0,0,0),d2=V(0,0,0),N=V(0,0,0);
  for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){const p=at(i,j);if(NN)N.copy(NN[i*(n+1)+j]);else{const jl=closed?(j===0?n-1:j-1):Math.max(0,j-1),jr=closed?(j===n?1:j+1):Math.min(n,j+1);d1.subVectors(at(i,jr),at(i,jl));d2.subVectors(at(Math.min(m,i+1),j),at(Math.max(0,i-1),j));N.crossVectors(d1,d2);if(flip)N.negate();const l=N.length();if(l>1e-12)N.divideScalar(l);else N.copy(p).sub(CC).normalize()}
    _o.copy(p).sub(CC);if(p.y<.14)_o.y=0;_o.normalize();const k=(ao==null?1:ao)*(.55+.45*cl(N.dot(_o)*.62+.5,0,1)),c=col(i/m,j/n);
    b.P.push(p.x,p.y,p.z);b.N.push(N.x,N.y,N.z);b.C.push(c[0]*k,c[1]*k,c[2]*k);const w=uv(i/m,j/n,i,j);b.U.push(w[0],w[1])}
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){const A=b0+i*(n+1)+j,B=A+n+1;if(flip)b.I.push(A,B,A+1,B,B+1,A+1);else b.I.push(A,A+1,B,B,A+1,B+1)}b.n+=(m+1)*(n+1)}
function frames(P,up){const n=P.length,F=[],t=V(0,0,0);let u=up?up.clone():null;for(let i=0;i<n;i++){t.subVectors(P[Math.min(n-1,i+1)],P[Math.max(0,i-1)]);if(t.lengthSq()<1e-14)t.set(0,-1,0);t.normalize();if(!u){u=V(P[i].x-CC.x,P[i].y-CC.y,P[i].z-CC.z)}u=u.clone().addScaledVector(t,-u.dot(t));if(u.lengthSq()<1e-9){u.set(Math.abs(t.x)<.9?1:0,0,Math.abs(t.x)<.9?0:1);u.addScaledVector(t,-u.dot(t))}u.normalize();F.push([V(0,0,0).crossVectors(t,u).normalize(),u,t.clone()])}return F}
// ---------- what hair rests on: skull, then collar and shoulders (clothes included) ----------
const BD=[[.02,.078,.082,.094],[-.03,.104,.104,.112],[-.08,.138,.12,.122],[-.13,.172,.13,.128],[-.5,.178,.137,.134]];
function push(q,r,dr){let w,f,bk,zc,body=0;if(q.y>.2){const h=.107+r;w=.104+r;zc=-.019;f=(q.z>zc?.098:.143)+r;const k=Math.hypot(q.x/w,(q.y-.2)/h,(q.z-zc)/f);if(k<1&&k>1e-4){q.x/=k;q.y=.2+(q.y-.2)/k;q.z=zc+(q.z-zc)/k}return q}
  if(q.y>.02){const R=hRow(q.y);w=R[0];f=R[1];bk=R[2];zc=R[3];if(q.y<.15&&Math.abs(q.x)<.045&&q.z>0)r+=.016}else{let i=1;while(i<BD.length-1&&q.y<BD[i][0])i++;const a=BD[i-1],b=BD[i],t=cl((q.y-a[0])/(b[0]-a[0]),0,1);w=lerp(a[1],b[1],t);f=lerp(a[2],b[2],t);bk=lerp(a[3],b[3],t);zc=0;body=1}
  if(body&&dr){const W=w+r,Z=(dr>0?f:bk)+r,k=Math.hypot(q.x/W,q.z/((q.z>0?f:bk)+r));if(k<1&&k>1e-4){q.x*=1+(1/k-1)*.22;const x=Math.min(.96,Math.abs(q.x)/W),zt=dr*Z*Math.sqrt(1-x*x);q.z=lerp(q.z,zt,q.z*dr>0?.75:.34)}return q}
  const dz=(q.z>zc?f:bk)+r,k=Math.hypot(q.x/(w+r),(q.z-zc)/dz);if(k<1&&k>1e-4){q.x/=k;q.z=zc+(q.z-zc)/k}return q}
const nrm=p=>V(p.x/1.05,p.y>.2?(p.y-.2):0,(p.z+.019)/(p.z>-.019?1:1.3)).normalize();
const downhill=(p,n)=>{const d=V(0,-1,0).addScaledVector(n,n.y);if(d.lengthSq()<.04)d.add(V(p.x*8,0,(p.z+.02)*8));return d.normalize()};
// ---------- build ----------
function build(H,L){const HD=X.HD(),Q=X.Q(),clay=X.CLAY(),st=L.hair;if(st==='bald')return;
  const fem=L.body==='f',R=rng(seedOf(st)+(fem?5:0)),masked=L.hat==='balaclava'||L.hat==='hood',capped=['trucker','beanie','flowerbeanie','durag','bandana','camo','fitted','backcap','xxlcap','snowbeanie','redbrim'].includes(L.hat),edge=X.EDGE[L.hat]?a=>lin(X.EDGE[L.hat],Math.abs(wr(a))):capped?a=>.17:null;
  if(masked&&st!=='dreads')return;
  const qk=HD?(Q==='medium'?.74:Q==='high'?1:1.15):.42,N=n=>Math.max(1,Math.round(n*qk)),SEG=HD?(Q==='medium'?.017:.0125):.04,SD=HD?(Q==='medium'?6:8):4;
  const s=SCALP[st]||SCALP.short,tab=LINE[s.t],hl=a=>lin(tab,Math.abs(wr(a)));
  const lift=c=>c.map((v,i)=>(v*.98+(clay?0:[.0165,.0142,.0135][i]))*(HD?1.36:1));
  const bc=lift(rgb(L.hairCol)),tc=L.hairTip&&L.hairTip!=='none'?lift(rgb(L.hairTip)):null,mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
  const sun=[bc[0]*1.26+.022,bc[1]*1.2+.014,bc[2]*1.12+.007];// ends dry out a little lighter and warmer than the roots
  const ck=[st,fem?1:0,L.hairCol,L.hairTip,L.hat,Q,clay?1:0].join(),hit=CACHE.get(ck);if(hit){CACHE.delete(ck);CACHE.set(ck,hit);return put(H,hit)}
  const A=buf(),B=buf();let kind='loc';
  const P=(a,y,d)=>{const p=hPt(a,y,d||0,fem,true);return V(p[0],p[1],p[2])};
  const tone=o=>{o=o||{};const j=1+(R()-.5)*(o.var!=null?o.var:.3),ts=(o.ts!=null?o.ts:.75)+(R()-.5)*.14,rt=o.root!=null?o.root:.62,c0=o.c||bc,sn=o.c?o.c.map(v=>v*1.12):(o.sun||sun),sk=o.sk!=null?o.sk:.34,tk=o.tc!==undefined?o.tc:tc;
    return t=>{let c=mix(c0,sn,sk*sst(.45,1,t));if(tk)c=mix(c,tk,sst(ts-.12,ts+.1,t));const k=lerp(rt,1.06,sst(0,.32,t))*j;return [c[0]*k,c[1]*k,c[2]*k]}};
  // a round strand along a path, closed with a rounded tip; rope adds two wound lobes, bump makes it lumpy
  const tube=(pts,r,o)=>{o=o||{};const n=o.n||SD,c=o.col||tone(o),m0=pts.length,F=frames(pts,o.up),q=[],nn=[],ln=[0];for(let i=1;i<m0;i++)ln.push(ln[i-1]+pts[i].distanceTo(pts[i-1]));const Lt=ln[m0-1],pit=o.pitch||r*4.2,ph=R()*9,bp=o.bump!=null?o.bump:.11,rope=o.rope||0,tp=o.taper!=null?o.taper:.12,rt=o.rootR!=null?o.rootR:.8,vs=[];
    const ring=(p,f,rr,l,e)=>{const v=l/pit,z=e||0,z1=Math.sqrt(1-z*z);vs.push(v);for(let j=0;j<=n;j++){const u=j/n,th=u*TAU,k=rr*(rope?1-rope*Math.cos(2*TAU*(u-v)):1),cs=Math.cos(th)*k*(o.fl||1),sn=Math.sin(th)*k;q.push(V(p.x+f[0].x*cs+f[1].x*sn,p.y+f[0].y*cs+f[1].y*sn,p.z+f[0].z*cs+f[1].z*sn));const c1=Math.cos(th)*z1,s1=Math.sin(th)*z1;nn.push(V(f[0].x*c1+f[1].x*s1+f[2].x*z,f[0].y*c1+f[1].y*s1+f[2].y*z,f[0].z*c1+f[1].z*s1+f[2].z*z))}};
    let last=r;for(let i=0;i<m0;i++){const t=ln[i]/Lt;let rr=r*lerp(rt,1,sst(0,.16,t))*(1-tp*t*t)*(1+bp*(Math.sin(ln[i]/r*.9+ph)*.6+Math.sin(ln[i]/r*2.3+ph*2)*.4));if(o.rf)rr*=o.rf(t,ln[i]);last=rr;ring(pts[i],F[i],rr,ln[i])}
    const e=pts[m0-1],f=F[m0-1],tip=o.sharp?[[r*.5,.02]]:HD?[[last*.5,.84],[last*.85,.48],[last,.06]]:[[last*.7,.1]];tip.forEach(([d,k],i)=>ring(e.clone().addScaledVector(f[2],d),f,last*k,Lt+d,o.sharp?.3:[.5,.85,.99][i]));
    const m=vs.length-1,uk=o.uk||1;grid(A,q,m,n,true,(t,u)=>c(Math.min(1,vs[Math.round(t*m)]*pit/Lt)),(t,u,i)=>[u*uk,vs[i]],o.ao,true,nn);
    // fuzz: loose fibres standing off both sides of the strand
    if(HD&&o.fz!==0){const w=(o.fz||2.1)*r,b=B,ks=o.fk||(Q==='medium'?1:2),sk=Q==='medium'?2:1,im=[];for(let i=0;i<m0;i+=sk)im.push(i);if(im[im.length-1]!==m0-1)im.push(m0-1);for(let d=0;d<ks;d++){const b0=b.n,an=R()*PI+d*PI/2,ca=Math.cos(an),sa=Math.sin(an);im.forEach((i,ii)=>{const f=F[i],t=ln[i]/Lt,k=w*lerp(.5,1,sst(0,.12,t))*(i===m0-1?.7:1),sx=(f[0].x*ca+f[1].x*sa)*k,sy=(f[0].y*ca+f[1].y*sa)*k,sz=(f[0].z*ca+f[1].z*sa)*k,p=pts[i],cc=c(t);const z=ln[i]/(w*4.2)+ph,pp=Math.abs(((z%2)+2)%2-1);
          for(const e of[-1,1]){b.P.push(p.x+sx*e,p.y+sy*e,p.z+sz*e);_o.copy(p).sub(CC).normalize();b.N.push(_o.x,_o.y,_o.z);const g=(o.ao==null?1:o.ao)*1.12;b.C.push(cc[0]*g,cc[1]*g,cc[2]*g);b.U.push(e<0?.503:.997,.004+pp*.49);b.n++}
          if(ii){const a=b0+ii*2;b.I.push(a-2,a-1,a,a,a-1,a+1)}})}}};
  // flat lock of straight hair: strands with gaps and thinning ends
  const card=(pts,w,o)=>{o=o||{};const c=o.col||tone(Object.assign({var:.34},o));if(!HD){const F=frames(pts),m=pts.length-1,q=[];pts.forEach((p,i)=>{const t=i/m,k=w*(1-.55*t*t*t);for(const e of[-1,0,1])q.push(V(p.x+F[i][0].x*k*e+F[i][1].x*(e?-.2*k:.1*k),p.y+F[i][0].y*k*e,p.z+F[i][0].z*k*e+F[i][1].z*(e?-.2*k:.1*k)))});grid(A,q,m,2,false,t=>c(t),(t,u)=>[u,t],o.ao);return}
    const F=frames(pts),m=pts.length-1,b=B,b0=b.n,du=o.du||.2,u0=.008+R()*(.482-du),cr=o.cr!=null?o.cr:.3,vm=o.vm||1;pts.forEach((p,i)=>{const t=i/m,f=F[i],k=w*(o.wf?o.wf(t):lerp(.75,1,sst(0,.2,t))*(1-.35*t*t)),cc=c(t);_o.copy(p).sub(CC);if(p.y<.12)_o.y=0;_o.normalize();for(let j=0;j<3;j++){const e=j-1,h=(e?-cr*.6:cr*.4)*k;b.P.push(p.x+f[0].x*k*e+f[1].x*h,p.y+f[0].y*k*e+f[1].y*h,p.z+f[0].z*k*e+f[1].z*h);const nx=f[1].x*.6+_o.x*.6+f[0].x*e*.45,ny=f[1].y*.6+_o.y*.6+f[0].y*e*.45,nz=f[1].z*.6+_o.z*.6+f[0].z*e*.45,l=Math.hypot(nx,ny,nz)||1;b.N.push(nx/l,ny/l,nz/l);const g=(o.ao==null?1:o.ao)*.78;b.C.push(cc[0]*g,cc[1]*g,cc[2]*g);b.U.push(u0+du*j/2,.004+t*vm*.992);b.n++}
      if(i)for(let j=0;j<2;j++){const a=b0+i*3+j;b.I.push(a-3,a-2,a,a,a-2,a+1)}})};
  const friz=(p,d,sz,o)=>{if(!HD)return;o=o||{};const b=B,b0=b.n,s=V(R()-.5,R()-.5,R()-.5).cross(d);if(s.lengthSq()<1e-6)return;s.normalize();const c=tone({root:.8,var:.3})(o.t!=null?o.t:.5),n=nrm(p);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const e=j*2-1;b.P.push(p.x+s.x*sz*.62*e+d.x*sz*i,p.y+s.y*sz*.62*e+d.y*sz*i,p.z+s.z*sz*.62*e+d.z*sz*i);b.N.push(n.x,n.y,n.z);const g=o.ao||1;b.C.push(c[0]*g,c[1]*g,c[2]*g);b.U.push(j?.997:.503,i?.997:.503);b.n++}b.I.push(b0,b0+1,b0+2,b0+2,b0+1,b0+3)};
  // gravity: leaves the scalp the way it is combed, then falls and slides over head, collar and shoulders
  const fall=(p0,d0,len,o)=>{o=o||{};const n=Math.max(3,Math.ceil(len/(o.seg||SEG))),ds=len/n,G=o.g!=null?o.g:17,v=d0.clone().normalize(),out=[p0.clone()],ph=R()*TAU,wv=o.wv||0,wf=o.wf||40,c=o.cl!=null?o.cl:.012,ly=o.ly||0,fr=o.dr!=null?o.dr:Math.cos(Math.atan2(p0.x,p0.z+.02))>-.12?1:-1,q=V(0,0,0);let p=p0.clone();
    for(let i=1;i<=n;i++){const s=i*ds;v.y-=G*ds;if(wv){v.x+=Math.sin(s*wf+ph)*wv;v.z+=Math.cos(s*wf*.83+ph*1.7)*wv}v.normalize();q.copy(p).addScaledVector(v,ds);if(q.y<.075)q.z+=fr*ds*(q.z*fr<.05?.5:.12);push(q,c*sst(-.012,.03,s)+ly*sst(.015,.12,s),fr);v.subVectors(q,p);const l=v.length();if(l>1e-7)v.divideScalar(l);p=q.clone();out.push(p)}return out};
  // roots spread evenly over the scalp, inside the hairline and outside any hat
  const roots=(n,f,o)=>{o=o||{};n=N(n);const top=o.top!=null?o.top:.995,bot=o.bot!=null?o.bot:-.92;for(let i=0;i<n;i++){const t=Math.pow((i+.5)/n,o.pw||1),cz=lerp(top,bot,t),a=wr(i*2.39996+(R()-.5)*.3+(o.off||0)),y=.2+(cz>0?.106:.1)*cz+(R()-.5)*.006;if(y<hl(a)+(o.in!=null?o.in:.007))continue;if(edge&&y>edge(a)-.002)continue;f(a,Math.min(y,.305),i,t)}};
  // a row of strands along the front hairline
  const fringe=(n,w,f)=>{n=N(n);for(let i=0;i<n;i++){const a=lerp(-w,w,(i+.5)/n)+(R()-.5)*.06;f(a,Math.min(.303,hl(a)+.007+(i%3)*.013+R()*.008),i)}};
  const layer=y=>lerp(.003,.021,sst(.19,.3,y));// hair from higher up lies on top of hair from lower down
  // a loc / braid / twist hanging from the scalp down to height yE
  const hang=(a,y,yE,r,o)=>{o=o||{};let p=P(a,y,0);const n=nrm(p),cr=sst(.262,.3,y),d=downhill(p,n).lerp(V(Math.sin(a),0,Math.cos(a)),cr).addScaledVector(n,(o.lift!=null?o.lift:.5)*(1-.8*cr));if(o.dir)d.add(o.dir);if(o.mid&&y>.2)d.add(V((p.x>=0?1:-1)*o.mid,0,0));const len=o.len!=null?o.len:Math.max(.03,(y-yE)*1.06+.02),pts=fall(p,d,len,Object.assign({cl:r*.85,ly:layer(y)*(o.lay!=null?o.lay:1)},o));(o.draw||tube)(pts,r,o);return pts};
  // under a hat hair only shows below its edge
  const under=(n,yE,r,o)=>{for(let i=0;i<N(n);i++){const a=-PI+(i+.5)/N(n)*TAU+(R()-.5)*.08,A0=Math.abs(a);if(A0<(o.a0||1.02))continue;const y=edge(a)-.006,e=typeof yE==='function'?yE(A0,R()):yE;if(y<e+.03)continue;hang(a,y,e,r,Object.assign({lift:.12,lay:.4},o))}};
  // scalp shell: thin at the hairline, full on top
  const cap=(d,o)=>{o=o||{};if(capped&&L.hat!=='bandana'){d=Math.min(d,.0055);o=Object.assign({},o,{dd:null})}const nu=HD?40:16,nv=HD?12:6,q=[],inn=o.in!=null?o.in:HD?.004:-.002,top=.306,c=o.c||bc,kk=o.k!=null?o.k:.6,sh=j=>{const a=-PI+j/nu*TAU;return a};for(let i=0;i<=nv;i++)for(let j=0;j<=nu;j++){const a=sh(j),e=(o.hl||hl)(a)+inn,v=i/nv,y=lerp(e,top,v);let dd=.0015+(d-.0015)*(o.hard?1:sst(0,.032,y-e));if(o.dd)dd+=o.dd(wr(a),y)*sst(0,.02,y-e);const p=P(a,y,dd);p.y+=d*Math.pow(v,6);q.push(p)}
    const cp=q.slice(nv*(nu+1)).reduce((s,p)=>s.add(p),V(0,0,0)).divideScalar(nu+1);for(let j=0;j<=nu;j++)q.push(cp.clone());grid(A,q,nv+1,nu,true,()=>[c[0]*kk,c[1]*kk,c[2]*kk],(t,u,i,j)=>{const p=q[i*(nu+1)+j],K=o.ur||9;return [K*(p.x+p.y*.9)*1.5,K*(p.z+p.y*.6)*.55]},1)};
  // take a ready-made sheet of hair in as solid strands
  const sheet=(g,o)=>{o=o||{};const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,ix=g.index.array,b0=A.n,c=o.col||tone({var:0,root:o.root!=null?o.root:.7});for(let i=0;i<p.count;i++){A.P.push(p.getX(i),p.getY(i),p.getZ(i));A.N.push(n.getX(i),n.getY(i),n.getZ(i));A.U.push(u.getX(i)*(o.ur||4),u.getY(i)*2);const k=o.k||.72,cc=c(cl(u.getY(i),0,1));A.C.push(cc[0]*k,cc[1]*k,cc[2]*k)}for(let i=0;i<ix.length;i++)A.I.push(b0+ix[i]);A.n+=p.count;g.dispose()};
  const locks=(n,len,w,o)=>roots(n,(a,y,i)=>{const p=P(a,y,.003),nn=nrm(p),q=o.f(a,y,p,nn,i);if(!q)return;card(fall(p,q.d,q.len!=null?q.len:len,Object.assign({cl:.006+layer(y)*.6,g:12,seg:HD?.016:.03},o,q)),q.w||w,Object.assign({},o,q))},o);
  const hz=(n,sz,d,o)=>roots(n,(a,y)=>{const p=P(a,y,d*(.7+R()*.5)*(o&&o.side?lerp(o.side,1,sst(.16,.26,y)):1)),nn=nrm(p);nn.x+=(R()-.5)*.5;nn.y+=(R()-.5)*.5;nn.z+=(R()-.5)*.5;friz(p,nn.normalize(),sz*(.7+R()*.6),o)},o);
  const part=(t,s,o)=>{const h=hl(0)+.003,L1=.13,x=.004+((o||0)*.02);let p;if(t<.62){const k=t/.62,y=lerp(h,.3055,Math.pow(k,.7));p=P(0,y,.002)}else{const k=(t-.62)/.38;p=P(PI,lerp(.3055,.24,k*k),.002)}p.x=s*x;return p};
  const spiral=(pts,amp,turns,ph)=>pts.map((p,i)=>{const t=i/(pts.length-1),F=spiral.F[i],k=amp*sst(0,.12,t),a=ph+turns*TAU*t;return p.clone().addScaledVector(F[0],Math.cos(a)*k).addScaledVector(F[1],Math.sin(a)*k)});
  const ringlet=(pts,r,amp,turns,o)=>{spiral.F=frames(pts);tube(spiral(pts,amp,turns,R()*TAU),r,Object.assign({fz:2.4,fk:1,bump:.05,n:HD?(Q==='medium'?5:6):4},o))};
  const curl=(p,d,len,r,o)=>{o=o||{};const n=HD?Math.round((Q==='medium'?4.2:5.6)*(o.tn||1.1)+2):3,pts=[],s=V(R()-.5,R()-.5,R()-.5).cross(d).normalize(),t2=V(0,0,0).crossVectors(d,s),amp=o.amp!=null?o.amp:len*.2,tn=(o.tn||1.1)*TAU,ph=R()*TAU,dr=o.drop||0;for(let i=0;i<=n;i++){const t=i/n,k=amp*Math.min(1,t*2.2),q=p.clone().addScaledVector(d,len*t);q.addScaledVector(s,(Math.cos(ph+t*tn)-Math.cos(ph)*(1-t))*k).addScaledVector(t2,(Math.sin(ph+t*tn)-Math.sin(ph)*(1-t))*k);q.y-=dr*t*t;pts.push(q)}tube(pts,r,Object.assign({n:HD?5:3,fz:o.fz!=null?o.fz:0,bump:.05,taper:.45,pitch:r*6},o))};
  const bez=(a,b,c,d,k)=>{const r=[];for(let j=0;j<=k;j++){const t=j/k,u=1-t,A=u*u*u,Bq=3*u*u*t,C=3*u*t*t,D=t*t*t;r.push(V(a.x*A+b.x*Bq+c.x*C+d.x*D,a.y*A+b.y*Bq+c.y*C+d.y*D,a.z*A+b.z*Bq+c.z*C+d.z*D))}return r};
  const scalpTo=(p,q,k,d)=>{const r=[];for(let i=0;i<=k;i++){const t=i/k,c=p.clone().lerp(q,t);const f=V(c.x,c.y,c.z);// pull the straight line out onto the skull
      if(f.y>.2){const m=Math.hypot(f.x/.104,(f.y-.2)/.107,(f.z+.019)/(f.z>-.019?.098:.143))||1;f.x/=m;f.y=.2+(f.y-.2)/m;f.z=-.019+(f.z+.019)/m}else{const g=hRow(f.y),m=Math.hypot(f.x/g[0],(f.z-g[3])/(f.z>g[3]?g[1]:g[2]))||1;f.x/=m;f.z=g[3]+(f.z-g[3])/m}f.addScaledVector(nrm(f),d);r.push(f)}return r};
  const E={V,P,R,N,HD,Q,A,B,L,fem,hl,edge,capped,masked,bc,tc,tone,mix,tube,card,friz,fall,roots,fringe,hang,under,cap,sheet,locks,hz,ringlet,curl,bez,scalpTo,layer,part,nrm,downhill,clay,lerp,sst,gs,cl,wr,PI,TAU,X,H,SD,SEG,lift,rgb,kind:k=>{kind=k}};
  (STYLES[st]||STYLES.short)(E);
  const made={A,B,kind,st};if(!['locpuffs','pigtails','wigcap'].includes(st)){CACHE.set(ck,made);if(CACHE.size>9)CACHE.delete(CACHE.keys().next().value)}put(H,made)}
function put(H,m){const out=(b,mt,al)=>{if(!b.n)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.U,2));g.setAttribute('color',new T.Float32BufferAttribute(b.C,3));g.setIndex(b.I);const o=X.add(H,g,mt);o.userData.noEdge=1;if(al)o.userData.noCast=1};
  out(m.A,hairMat(m.kind,false));out(m.B,hairMat(m.kind,true),1);HK.last={st:m.st,solid:m.A.n,strands:m.B.n}}
const CACHE=new Map();
const {sin,cos,abs,max,min}=Math;
const locLook=(E,o)=>Object.assign({rope:0,bump:.12,fz:2.2},o||{});
// every style: E is the kit above
const STYLES={
 // tousled crop: short overlapping flaps pushed to one side, tapered at the ears
 short(E){const {V,HD,cap,locks,hz}=E;E.kind('str');cap(.011,{ur:12});if(E.capped)return;
  locks(330,.062,.017,{ts:.7,var:.45,wv:.12,f:(a,y,p,n,i)=>{const A=abs(a),top=E.sst(.21,.27,y);if(A>1.2&&y<.2)return {d:V(0,-1,A>2?-.2:.25).addScaledVector(n,.12),len:.026,w:.013};
   return {d:V(-.8+E.R()*.35,.05,A<1.2?.95:-.15).addScaledVector(n,.35+.3*E.R()),len:.05+.045*top+.02*E.R(),w:.011+.006*E.R(),g:14,ly:.004+.012*E.R()}}});
  hz(30,.03,.012)},
 // straight, centre part, long panels
 long(E){const {V,cap,sheet,card,fall,P,part,X,HD,fem}=E;E.kind('str');cap(.009,{ur:14,dd:(a,y)=>-.007*E.gs(a,0,.06)*E.sst(.22,.27,y)+.008*E.gs(abs(a),.42,.22)*E.sst(.2,.27,y)});if(E.capped&&!E.edge)return;
  const jag=(b,k)=>a=>a==null?b:b-.05*Math.pow(abs(sin(a*k)),.6);
  sheet(X.ribbonG(1.72,2*Math.PI-1.72,.272,.1,jag(-.36,9),.017,.006,{fem,sp:.14,bz:a=>-.112-.012*abs(cos(a))}),{ur:9,k:.6});
  for(let i=0,n=E.N(150);i<n;i++){const s=i%2?1:-1,t=((i>>1)+.5)/(n/2),front=t<.42,ac=s*(t<.5?E.lerp(1.0,1.6,t*2):E.lerp(1.6,3.08,t*2-1)),q=E.capped?P(ac,E.edge(ac)-.004,.003):part(t,s,E.R());
   const yE=front?-.25-.07*E.R():-.35-.09*E.R(),z=E.lerp(.75,-1.1,t),pts=fall(q,E.capped?V(s*.25,-1,0):V(s*1.1,.0,z),(q.y-yE)*1.08+(E.capped?0:.05),{cl:.006+.004*E.R(),ly:.012+.012*E.R(),g:front?13:11,seg:HD?.026:.05,dr:front?1:-1});card(pts,.013+.009*E.R(),{ts:.78,var:.42,wf:t=>.8+.3*t-.45*t*t*t})}},
 // locs pulled back into a high bunch, lengths falling behind
 locsback(E){const {V,P,N,HD,tube,cap,hang,bez,scalpTo,R}=E;cap(.006,{k:.5});const r=.0105;
  if(!E.capped){const G=P(Math.PI,.288,.012),n=N(34);
   for(let i=0;i<n;i++){const a=E.lerp(-1.95,1.95,(i+.5)/n)+(R()-.5)*.05,y=E.hl(a)+.004+((i%2)?.02:0),p=P(a,y,.002),e=G.clone().add(V((R()-.5)*.05,(R()-.3)*.02,0));tube(scalpTo(p,e,HD?16:6,r*.75),r,locLook(E,{ts:1.2,root:.75}))}
   E.friz(G,V(0,1,0),.05);tube([V(-.034,G.y+.018,G.z+.02),V(-.02,G.y+.03,G.z+.002),V(.02,G.y+.03,G.z+.002),V(.034,G.y+.018,G.z+.02)],.012,{fz:0,var:0,root:.5});
   const nf=N(24);for(let i=0;i<nf;i++){const t=(i+.5)/nf,ph=Math.PI*(.55+t*.9)+(R()-.5)*.2,dx=sin(ph)*.8,dz=cos(ph),h=.065+R()*.05,o=G.clone().add(V((R()-.5)*.05,.02+R()*.012,(R()-.5)*.02));
    const b=bez(o,V(o.x+dx*.03,o.y+h*1.5,o.z+dz*.03),V(o.x+dx*.085,o.y+h*.9,o.z+dz*.09),V(o.x+dx*.105,o.y-.01-R()*.05,o.z+dz*.115),HD?9:4),e=b[b.length-1],f=E.fall(e,V(dx*.2,-1,dz*.2),.05+R()*.24,{cl:.02,dr:-1});tube(b.concat(f.slice(1)),r*(.9+R()*.3),locLook(E,{ts:.8}))}}
  const nb=N(30);for(let i=0;i<nb;i++){const a=Math.PI+((i+.5)/nb-.5)*2.6,y=E.capped?E.edge(a)-.005:.27-.09*((i*7)%5)/5;hang(a,y,-.12-R()*.16,r*(.9+R()*.3),locLook(E,{ts:.62,dr:-1,lift:.3}))}},
 // long dreads: a few over the forehead, the rest down past the shoulders
 dreads(E){const {V,P,N,HD,tube,cap,hang,roots,R}=E;
  if(E.masked){if(E.L.hat==='hood')return;for(let i=0;i<13;i++){const a=i/13*E.TAU,p=P(a,.285,0),n=E.nrm(p);tube(E.fall(p,V(n.x*1.1,.9,n.z*1.1),  .085+R()*.045,{g:11,cl:.02}),.0118,locLook(E,{ts:.6}))}return}
  cap(.008);if(E.capped){E.under(84,(A,q)=>-.2-q*.2,.0115,locLook(E,{ts:.82}));return}
  E.fringe(17,.82,(a,y)=>hang(a,y,.19+R()*.03,.0098*(.85+R()*.3),locLook(E,{ts:.6,lift:.55,dir:V(sin(a)*.9+(R()-.5)*.4,0,.5)})));
  roots(112,(a,y)=>{const A=abs(a),r=.0108*(.85+R()*.35);if(A<.8&&y<.28)return; hang(a,y,A<1.7?-.2-R()*.14:-.26-R()*.2,r,locLook(E,{ts:.82,lift:.55,mid:A<1.2?1.1:0}))},{pw:1.25})},
 // short locs: a loose fringe, sides to the jaw
 locsshort(E){const {V,cap,hang,roots,R}=E;cap(.008);const yE=(A,q)=>A<1.55?.06-q*.05:A<2.3?.0-q*.05:-.03-q*.05;if(E.capped){E.under(80,yE,.0098,locLook(E,{ts:.65}));return}
  E.fringe(26,.88,(a,y)=>hang(a,y,.2-R()*.035,.0092*(.85+R()*.3),locLook(E,{ts:.7,lift:.55,dir:V((R()-.5)*.7,0,.5)})));
  roots(128,(a,y)=>{const A=abs(a),r=.0098*(.85+R()*.35);if(A<.85&&y<.28)return;hang(a,y,A<.85?.205-R()*.03:yE(A,R()),r,locLook(E,{ts:.7,lift:.5}))},{pw:1.25})},
 // freeform: thick uneven locs standing up and leaning out
 freeform(E){const {V,P,tube,cap,roots,hz,R}=E;cap(.01,{k:.55});if(E.capped)return;roots(58,(a,y)=>{const p=P(a,y,.001),n=E.nrm(p),r=.0115+R()*.0095,d=n.clone().add(V((R()-.5)*.5,.75+R()*.3,(R()-.5)*.5));tube(E.fall(p,d,.06+R()*.085,{g:3.5+R()*3,cl:.012,wv:.12,wf:50}),r,locLook(E,{ts:.72,bump:.2,taper:-.12,fz:2}))},{bot:-.1,in:.012});hz(40,.035,.012)},
 // liberty spikes: combed up into points, strands visible all the way
 spikes(E){const {V,P,tube,cap,roots,R}=E;E.kind('str');cap(.01,{k:.6,ur:14});if(E.capped)return;roots(40,(a,y)=>{const p=P(a,y,-.004),n=E.nrm(p),d=n.clone().multiplyScalar(1).add(V(0,.55,0)).normalize(),len=.1+R()*.055,w=.019+R()*.006,pts=[];for(let i=0;i<=7;i++){const t=i/7;pts.push(p.clone().addScaledVector(d,len*t).add(V(0,-.012*t*t,0)))}
   tube(pts,w,{ts:.62,sharp:1,bump:.03,taper:0,rootR:1.35,rf:t=>Math.pow(1-t,.8)*.97+.03,uk:2,pitch:.2,fz:0});for(let k=0;k<2;k++)E.friz(P(a,y,.006),d,.05)},{bot:.05,in:.014})},
 // emo fringe swept over one eye
 curtain(E){const {V,P,cap,card,fall,locks,N,HD,R}=E;E.kind('str');cap(.012,{ur:13});if(E.capped){return}
  for(let i=0,n=N(84);i<n;i++){const t=(i+.5)/n,k=R(),a0=E.lerp(.95,.1,t),y=min(.303,E.hl(a0)+.012+k*.07),p=P(a0,y,.003),l=.15+.105*sin(.4+t*2.3)+R()*.02+k*.03;card(fall(p,V(-1.05,.0,.7),l,{cl:.007,ly:.008+R()*.014,g:9.5,seg:HD?.016:.04,dr:1}),.011+R()*.007,{ts:.78,var:.4})}
  locks(190,.2,.015,{ts:.8,f:(a,y,p,n)=>{const A=abs(a);if(A<.95&&a>-.6)return null;return {d:E.downhill(p,n).addScaledVector(n,.35).add(V(a<0?-.2:.2,0,0)),len:max(.05,y-(A<1.8?.055:.02)+R()*.03),cl:.007,ly:.004+.016*E.sst(.2,.3,y)}}})},
 // short two-strand twists, faded sides
 twists(E){const {V,P,tube,cap,roots,R}=E;E.kind('twist');cap(.006,{k:.45});if(E.capped)return;roots(150,(a,y)=>{const p=P(a,y,.001),n=E.nrm(p),d=n.clone().add(V((R()-.5)*.7,.35+R()*.3,(R()-.5)*.6));if(abs(a)<.8)d.z+=.35;tube(E.fall(p,d,.05+R()*.035,{g:9,cl:.008}),.0078,{rope:.13,pitch:.024,ts:.66,fz:1.9,taper:.2})},{bot:-.12,in:.004})},
 // mohawk: a standing ridge, shaved sides
 mohawk(E){const {V,P,tube,cap,card,N,HD,R}=E;E.kind('str');if(E.capped){cap(.006);return}
  const n=N(64);for(let i=0;i<n;i++){const t=(i+.5)/n,fr=t<.42,x=(R()-.5)*.036,y=fr?E.lerp(.245,.306,t/.42):E.lerp(.306,.13,(t-.42)/.58),p=P(fr?x*6:Math.PI+x*6,min(y,.303),-.003);p.x=x;const d=E.nrm(p);d.x=x*5;d.y+=.35;d.normalize();const l=(.12+.035*R())*(1-.35*E.sst(.75,1,t))*(fr?E.lerp(.75,1,t/.42):1),k=[];for(let j=0;j<=6;j++){const q=p.clone().addScaledVector(d,l*j/6);q.z-=.012*(j/6)*(j/6);k.push(q)}
   tube(k,.012,{sharp:1,ts:.6,bump:.04,taper:0,rootR:1.1,rf:t=>Math.pow(1-t,.7)*.95+.05,uk:2,pitch:.2,fz:0,up:V(1,0,0),fl:1.5});if(HD&&i%2===0){card(k.map(q=>q.clone().add(V((R()-.5)*.016,0,0))),.02,{ts:.6,wf:t=>1-.4*t})}}},
 mullet(E){const {V,P,cap,card,fall,locks,N,HD,R}=E;E.kind('str');cap(.012,{ur:13});
  if(!E.capped)locks(150,.08,.015,{ts:.75,wv:.15,f:(a,y,p,n)=>{const A=abs(a);if(A>2.1&&y<.24)return null;if(A>1.15&&y<.2)return {d:V(0,-1,-.7).addScaledVector(n,.15),len:.04,w:.012};return {d:A<1?V((R()-.5)*.7,.2,1).addScaledVector(n,.5):E.downhill(p,n).addScaledVector(n,.6),len:.06+R()*.035}}});
  for(let i=0,n=N(80);i<n;i++){const a=Math.PI+((i+.5)/n-.5)*2.7,y=E.capped?E.edge(a)-.004:.27-.12*R(),p=P(a,y,.003);card(fall(p,E.downhill(p,E.nrm(p)).addScaledVector(E.nrm(p),.4),y+.07+R()*.09,{cl:.01+R()*.014,wv:.16,wf:30,dr:-1,seg:HD?.02:.05}),.016+R()*.008,{ts:.72})}},
 // sharp bob with a full fringe
 bob(E){const {V,P,cap,card,fall,locks,sheet,X,fem,N,HD,R}=E;E.kind('str');cap(.012,{ur:14});
  sheet(X.ribbonG(.98,2*Math.PI-.98,.27,.12,a=>.045,.02,.008,{fem,sp:.05}),{ur:9,k:.6});
  if(!E.capped)for(let i=0,n=N(44);i<n;i++){const t=(i+.5)/n,a=E.lerp(-.98,.98,t),p=P(a*.55,.302,.003);card(fall(p,V(sin(a)*.8,.05,1),.158+.004*R(),{cl:.008,ly:.008+R()*.008,g:13,seg:HD?.016:.04}),.012+R()*.004,{ts:.75,sk:.2,vm:.8,wf:t=>1})}
  for(let i=0,n=N(120);i<n;i++){const s=i%2?1:-1,a=s*E.lerp(.95,3.1,((i>>1)+.5)/(n/2)),y=E.capped?E.edge(a)-.004:.302-.03*R(),p=P(E.capped?a:a*.8,y,.003);card(fall(p,E.downhill(p,E.nrm(p)).addScaledVector(E.nrm(p),.35),y-.035+R()*.006,{cl:.01,ly:.012+R()*.008,g:14,seg:HD?.02:.05,dr:0}),.014+R()*.006,{ts:.78,sk:.25,vm:.8,wf:t=>1})}},
 // curly dreads: springy coils to the shoulders
 curlylocs(E){const {V,P,cap,roots,ringlet,fall,hz,R}=E;E.kind('coil');cap(.01,{k:.5});const go=(a,y,len,o)=>{const p=P(a,y,.001),n=E.nrm(p),cr=E.sst(.262,.3,y),d=E.downhill(p,n).lerp(V(sin(a),0,cos(a)),cr).addScaledVector(n,.75*(1-.7*cr));if(!E.capped&&abs(a)<1.2)d.x+=(p.x>=0?1:-1)*1.15;const pts=fall(p,d,len,Object.assign({cl:.014,ly:.008+E.layer(y),seg:E.HD?(E.Q==='medium'?.0095:.0075):.03},o));ringlet(pts,.0082*(.85+R()*.4),.0105,len/.05,{ts:.75,fz:2.8})};
  if(E.capped){for(let i=0,n=E.N(40);i<n;i++){const a=-Math.PI+(i+.5)/n*E.TAU;if(abs(a)>1.05)go(a,E.edge(a)-.005,.17+R()*.08)}return}
  roots(104,(a,y)=>{const A=abs(a);if(A<.8&&y<.255)return go(a,y,.12+R()*.05);go(a,y,y-(A<1.6?-.02:-.06)+R()*.06)});hz(26,.04,.02)},
 // rope twists parted down the middle, to the jaw
 blondtwists(E){const {V,cap,hang,roots,HD,R}=E;E.kind('twist');cap(.007,{k:.5});const T={rope:.09,pitch:.04,seg:HD?(E.Q==='medium'?.012:.009):.04,ts:.85,fz:1.9,bump:.05},yE=(A,q)=>A<1.6?.055-q*.045:A<2.4?.03-q*.05:.01-q*.05;if(E.capped){E.under(78,yE,.0102,T);return}
  roots(120,(a,y)=>{const A=abs(a);hang(a,y,yE(A,R()),.0106*(.9+R()*.25),Object.assign({mid:A<1.3?1.25:0,lift:.6},T))},{pw:1.2})},
 // chunky rope locs with air between them and a broken fringe
 corallocs(E){const {V,cap,hang,roots,HD,R}=E;E.kind('twist');cap(.01,{k:.5});const T={rope:.09,pitch:.056,seg:HD?(E.Q==='medium'?.014:.0105):.04,ts:.36,fz:1.8,bump:.12},yE=(A,q)=>A<1.55?-.0-q*.045:A<2.3?-.04-q*.05:-.08-q*.06;if(E.capped){E.under(46,yE,.0155,T);return}
  roots(74,(a,y)=>{const A=abs(a),r=.0152*(.9+R()*.25);if(A<.85)hang(a,y,.205+R()*.03,r,Object.assign({lift:1.1,dir:V((R()-.5)*.9,.2,.6),g:14,lay:1.5},T));else hang(a,y,yE(A,R()),r,Object.assign({lift:.8,g:14,lay:1.6},T))})},
 // thin locs tied into two high bunches that fan out like fountains
 locpuffs(E){const {V,P,N,HD,tube,cap,bez,scalpTo,hang,X,H,clay,R}=E;cap(.006,{k:.55});if(E.capped)return;const tie=X.M('#141214',{shininess:30});
  for(const sx of[-1,1]){const G=P(sx*1.22,.29,0),C=V(G.x*1.12,G.y+.012,G.z+.004);X.add(H,X.CY(.018,.021,.014,HD?12:6),tie,C.x,C.y+.008,C.z);
   const nr=N(26);for(let i=0;i<nr;i++){const a=sx*E.lerp(.03,3.05,(i+.5)/nr),y=E.hl(a)+.004+(i%3)*.012,p=P(a,y,.001);tube(scalpTo(p,V(C.x,C.y-.004,C.z),HD?11:4,.0055),.0068,locLook(E,{fz:1.7,fk:1,ts:1.2}))}
   const nf=N(78);for(let i=0;i<nf;i++){const ph=i*2.39996,j=R(),k=R();let hx=cos(ph)*.5+sx*.8,hz=sin(ph)*.8-.05;const hl=Math.hypot(hx,hz)||1;hx/=hl;hz/=hl;const out=max(0,hx*sx),inw=max(0,-hx*sx),vert=i%3===0?1:0,len=(.08+j*.1)*(.55+.65*out)*(vert?.7:1),up=.055+k*.05-inw*.015+vert*.05,dr=(.04+j*.11)*(.35+out)*(vert?.35:1),o=V(C.x+cos(ph)*.012,C.y+.012,C.z+sin(ph)*.012);
    tube(bez(o,V(o.x+hx*len*.15,o.y+up,o.z+hz*len*.15),V(o.x+hx*len*.62,o.y+up*1.1,o.z+hz*len*.62),V(o.x+hx*len,o.y+up*.4-dr,o.z+hz*len),HD?11:4),.0082,locLook(E,{ts:.8,fz:1.9,fk:1,n:HD?6:4}))}}
  for(let i=0,n=N(18);i<n;i++){const t=(i+.5)/n-.5,b=P(t*1.5,.316-abs(t)*.02,0),k=R(),l=(R()-.5)*.03;tube(bez(b,V(b.x+l,b.y+.04+k*.02,b.z-.005),V(b.x+l*2+t*.03,b.y+.065+k*.02,b.z-.03),V(b.x+l*3+t*.05,b.y+.045,b.z-.06-k*.02),HD?7:3),.0078,locLook(E,{fk:1}))}
  for(const sx of[-1,1])for(let j=0;j<4;j++)hang(sx*(1.2+j*.07),.215-j*.004,(sx>0?.03:.085)-j*.02,.0075,locLook(E,{ts:.7,fk:1,lay:.3,lift:.3}));
  for(let j=0;j<8;j++)hang(Math.PI+(j/7-.5)*1.2,.15,.045-R()*.02,.0075,locLook(E,{ts:.7,fk:1,lay:.3,dr:-1}))},
 // cornrows straight back with clean parts, ending in plaits
 cornrows(E){const {V,P,N,HD,tube,X,R}=E;E.kind('braid');const nr=HD?9:7,yf=[.238,.247,.256,.265,.274,.282,.289,.295,.3,.304,.306],yb=[.303,.297,.288,.277,.264,.248,.23,.212,.194,.176,.16,.146,.136];
  const aAt=(x0,y,back)=>{const r=X.hRow(y)[0]||1e-3,a=Math.asin(E.cl(x0/r,-.97,.97));return back?(a>=0?Math.PI-a:-Math.PI-a):a};
  for(let i=0;i<nr;i++){const x0=(i-(nr-1)/2)*(HD?.0225:.029),t=x0/.09,zz=y=>sin(y*150)*.0016,mk=(y,b)=>{const lim=X.hRow(y)[0]*.95;return P(aAt(E.cl(x0+zz(y),-lim,lim),y,b),y,.0035)};let row=E.capped?[]:yf.filter(y=>y>E.hl(aAt(x0,y,0))+.004&&X.hRow(y)[0]>abs(x0)*.98).map(y=>mk(y,0));row=row.concat(yb.filter(y=>X.hRow(y)[0]>abs(x0)*.98&&(!E.capped||y<E.edge(3)-.004)).map(y=>mk(y,1)));
   if(row.length<3)continue;const c=new THREE.CatmullRomCurve3(row),L0=c.getLength(),pts=c.getSpacedPoints(Math.max(4,Math.round(L0/(HD?.011:.035))));const e=pts[pts.length-1],q=E.fall(e,V(0,-1,-.15),e.y+.1+R()*.08,{cl:.008,dr:abs(t)>.6?1:-1});
   const all=pts.concat(q.slice(1)),Lt=L0+(e.y+.12);tube(all,.0092,{pitch:.034,ts:.9,bump:.03,fz:1.45,fk:1,fl:1.18,up:V(0,1,.2),rootR:1,rf:t=>t*Lt<L0?.45+.55*E.sst(0,.022,t*Lt):E.lerp(1,.82,(t*Lt-L0)/(Lt-L0))})}},
 // box braids: thin, even, long
 braids(E){const {V,cap,hang,roots,R}=E;E.kind('braid');cap(.003,{k:.4,in:.012});const T={pitch:.021,ts:.85,bump:.02,fz:1.35,fk:1,taper:.25};if(E.capped){E.under(70,(A,q)=>-.3-q*.14,.0072,T);return}
  roots(116,(a,y)=>{const A=abs(a);hang(a,y,A<1.7?-.26-R()*.12:-.32-R()*.14,.0072,Object.assign({mid:A<1.5?1.7:.2,lift:.45},T))},{pw:1.2})},
 // two round afro puffs, slicked back with a centre part
 pigtails(E){const {V,P,N,HD,tube,cap,curl,friz,scalpTo,X,H,A,R}=E;E.kind('coil');cap(.01,{ur:14,k:.62,dd:(a,y)=>-.006*E.gs(a,0,.05)*E.sst(.24,.28,y)});if(E.capped)return;
  for(const sx of[-1,1]){const c=P(sx*1.25,.29,.066),T=P(sx*1.25,.285,.012);if(HD)for(let i=0,n=N(26);i<n;i++){const a=sx*E.lerp(.06,3.0,(i+.5)/n),p=P(a,E.hl(a)+.003,.002);tube(scalpTo(p,T,9,.0085),.0062,{fz:1.6,fk:1,var:.4,ts:1.3,bump:.03,rootR:.4,fl:1.7})}
   const rg=X.add(H,new THREE.TorusGeometry(.026,.0085,HD?8:4,HD?18:8),X.M('#141214',{shininess:40}),T.x,T.y+.004,T.z);rg.quaternion.setFromUnitVectors(V(0,0,1),c.clone().sub(T).normalize());
   tube([c.clone().add(V(0,-.05,0)),c.clone().add(V(0,-.02,0)),c.clone().add(V(0,.02,0)),c.clone().add(V(0,.05,0))],.066,{n:HD?12:8,fz:0,var:0,root:.35,sk:0,tc:null,rf:t=>.45+.55*sin(t*Math.PI)});
   for(let i=0,n=N(270);i<n;i++){const z=1-2*(i+.5)/n,q=Math.sqrt(1-z*z),ph=i*2.39996,d=V(cos(ph)*q,z,sin(ph)*q);curl(c.clone().addScaledVector(d,.054),d.add(V((R()-.5)*.5,(R()-.5)*.5,(R()-.5)*.5)).normalize(),.034+R()*.016,HD?.0056:.013,{ts:.4,amp:.0095,tn:1.5,root:.4,fz:HD?3:0,fk:1,taper:.45})}
   for(let i=0;i<N(170);i++){const z=1-2*(i+.5)/N(170),q=Math.sqrt(1-z*z),ph=i*2.39996+1,d=V(cos(ph)*q,z,sin(ph)*q);friz(c.clone().addScaledVector(d,.07),d,.046,{t:.9})}}
  for(let i=0,n=N(22);i<n;i++){const a=E.lerp(-1.2,1.2,(i+.5)/n);curl(P(a,E.hl(a)+.004,.004),V((R()-.5)*.8,-.6,.7).normalize(),.02+R()*.014,.0035,{amp:.007,tn:1.4})}},
 // nylon wig cap, natural curls escaping behind the ears
 wigcap(E){const {V,P,N,HD,curl,friz,X,H,clay,fem,R}=E;E.kind('coil');const cm=X.M(clay?'#5c5c60':'#1a181a',HD?{shininess:28,specular:0x1c1c1c}:{shininess:30});cm.userData.det=.12;cm.userData.detS=160;
  X.SM(H,X.shellG(.008,X.hlF([[0,.228],[.9,.218],[1.35,.19],[1.8,.152],[2.4,.12],[3.15,.1]]),{fem,dd:(a,y)=>.0014*abs(sin(a*17+y*55))*E.sst(.24,.3,y)}),cm);if(E.capped)return;
  for(let i=0,n=N(86);i<n;i++){const s=i%2?1:-1,a=s*E.lerp(1.68,3.12,R()),y=E.lerp(.155,.1,E.sst(1.6,3.1,abs(a)))+(R()-.5)*.02,p=P(a,y,.001),d=E.nrm(p).add(V((R()-.5)*.8,-.5+(R()-.5)*.6,-.2)).normalize();curl(p,d,.022+R()*.018,HD?.0046:.009,{amp:.008,tn:1.3});if(i%4===0)friz(p,d,.03)}},
 // sponge twists: dense, springing every way, faded sides
 sponge(E){const {V,P,N,HD,tube,cap,roots,R}=E;E.kind('twist');cap(.006,{k:.4});if(E.capped)return;roots(230,(a,y)=>{const p=P(a,y,0),n=E.nrm(p),sd=E.sst(.27,.2,y),d=n.clone().add(V((R()-.5)*.8,.25-.2*sd,(R()-.5)*.8));if(abs(a)<.8)d.z+=.25;tube(E.fall(p,d,(.044+.026*R())*(1-.5*sd),{g:7,cl:.004,seg:HD?.009:.03}),.0068,{rope:.12,pitch:.019,ts:.72,fz:1.9,fk:1,n:HD?6:4,taper:.25})},{bot:-.12,in:.003})},
 // split-dye shag: light on top, black underneath, curtain bangs
 shag(E){const {V,P,cap,card,fall,N,HD,lift,rgb,clay,R}=E;E.kind('str');cap(.013,{ur:13});const dk=E.tc||null;
  if(!E.capped||E.edge){for(let i=0,n=N(64);i<n;i++){const s=i%2?1:-1,a=s*E.lerp(1.35,3.12,((i>>1)+.5)/(n/2)),y=E.capped?E.edge(a)-.004:.2+.03*R(),p=P(a,y,.002);card(fall(p,E.downhill(p,E.nrm(p)).addScaledVector(E.nrm(p),.3),y+.05+R()*.05,{cl:.008+R()*.007,wv:.14,wf:32,seg:HD?.02:.05}),.021,{ts:.05,ao:.85})}}
  if(E.capped)return;for(let i=0,n=N(92);i<n;i++){const s=i%2?1:-1,a=s*E.lerp(1.0,3.08,((i>>1)+.5)/(n/2)),p=P(a*.8,.304-.05*R(),.003);card(fall(p,E.downhill(p,E.nrm(p)).addScaledVector(E.nrm(p),.6).add(V(s*.4,0,0)),p.y-.035+R()*.05,{cl:.009,ly:.012+R()*.014,g:13,wv:.15,wf:30,seg:HD?.02:.05}),.015+R()*.006,{ts:.74,wf:t=>1-.4*t*t})}
  for(const s of[-1,1])for(let i=0,n=N(34);i<n;i++){const k=(i+.5)/n,p=E.part(k*.5,s,R());card(fall(p,V(s*1.35,.03,.42-k*.5),.225+R()*.05,{cl:.007,ly:.01+R()*.014,g:9.5,wv:.08,wf:26,seg:HD?.018:.05,dr:1}),.012+R()*.006,{ts:.72,var:.42,wf:t=>1-.45*t*t})}},
 // wet spikes exploding out of a slicked cap
 starburst(E){const {V,P,N,HD,tube,cap,friz,R}=E;E.kind('wet');cap(.011,{ur:12,k:.85,dd:(a,y)=>-.005*E.gs(a,0,.05)*E.sst(.23,.29,y)});if(E.capped)return;const C0=V(0,.17,-.02),n=N(158);
  for(let i=0;i<n;i++){const v=(i+.5)/n,a=E.wr(i*2.39996),A=abs(a),y=.305-v*(A>1.6?.17:.135);if(A<1&&y<.258)continue;if(A<1.6&&y<.2)continue;const p=P(a,min(y,.304),0),d=p.clone().sub(C0).normalize();if(A<1.25){d.z*=.3;d.y+=.35}d.y+=.12;d.x+=sin(i*7.3)*.14;d.z+=cos(i*5.1)*.1;d.normalize();
   const len=(.15+.15*R())*(A>1.4&&A<2.5?1.15:1),dr=(.025+.045*R())*(1-max(0,d.y)*.8),pts=[],sd=V(R()-.5,R()-.5,R()-.5).multiplyScalar(.03);for(let k=0;k<=7;k++){const t=k/7;pts.push(p.clone().addScaledVector(d,len*t).addScaledVector(sd,t*t).add(V(0,-dr*t*t*(len/.2),0)))}
   tube(pts,(.0088+.004*R()),{sharp:1,bump:.02,taper:0,rootR:1.5,rf:t=>Math.pow(1-t,.85)*.97+.03,uk:1,pitch:.16,fz:0,n:HD?6:4,fl:1.35})}},
 // short curls: tight little coils over a soft crop
 curlcrop(E){const {V,P,cap,roots,curl,hz,HD,R}=E;E.kind('coil');const back=E.L.hat==='backcap';cap(E.capped&&!back?.007:.009,{k:.5});
  roots(430,(a,y)=>{const p=P(a,y,.004),n=E.nrm(p),sd=E.sst(.26,.17,y);curl(p,n.add(V((R()-.5)*1.5,(R()-.5)*1.3-.15,(R()-.5)*1.5)).normalize(),(.02+R()*.012)*(1-.45*sd),HD?.0042:.0105,{amp:.0068,tn:1.35,ts:.5,root:.55})},{in:.001,bot:-.8});
  if(!E.capped)hz(70,.022,.012)},
 // big loose curly mop with ringlets over the forehead and a halo of frizz
 curlmop(E){const {V,P,cap,roots,curl,ringlet,fall,hz,HD,N,R}=E;E.kind('coil');cap(E.capped?.01:.034,{k:.42});
  roots(370,(a,y)=>{const A=abs(a),p=P(a,y,E.capped?.006:.022),n=E.nrm(p),fr=A<.9&&y<.255;curl(p,n.add(V((R()-.5)*1.1,(R()-.4)*.9,(R()-.5)*1.1)).normalize(),(fr?.036:.056)+R()*.026,HD?.0068:.017,{amp:.0128,tn:1.75,drop:.014,ts:.5,root:.45,fz:HD?2.3:0,fk:1,taper:.3})},{in:.002});
  if(E.capped)return;for(let i=0,n=N(34);i<n;i++){const a=E.lerp(-.95,.95,(i+.5)/n)+(R()-.5)*.06,p=P(a,E.hl(a)+.014,.026),q=fall(p,V(sin(a)*.4,-.1,.9),.055+R()*.035,{g:20,cl:.02,seg:HD?.006:.02});ringlet(q,.0062,.0085,1.7,{ts:.5})}
  for(let i=0,n=N(60);i<n;i++){const s=i%2?1:-1,a=s*E.lerp(1.05,3.1,R()),p=P(a,E.hl(a)+.006,.016);ringlet(fall(p,E.nrm(p).add(V(0,-.5,0)),.05+R()*.03,{g:12,cl:.02,seg:HD?.007:.02}),.0068,.0095,1.5,{ts:.5})}
  hz(220,.05,.06,{t:.85,side:.6})},
 // buzz: the cut is on the skin itself, with a whisper of length on top
 buzz(E){const {cap,roots,curl,friz,P,V,HD,R}=E;E.kind('coil');if(!HD){cap(.004);return}cap(.0028,{k:.55,in:.012,ur:16,vr:7});if(!E.capped)roots(260,(a,y)=>{const p=P(a,y,.0005);friz(p,E.nrm(p).add(V((R()-.5)*.8,.1,(R()-.5)*.8)).normalize(),.0085)},{in:.003,bot:-.25})},
 // NEW: long two-strand locs, parted in the middle, dark at the root and brown and curly at the ends
 twostrand(E){const {V,P,N,HD,tube,cap,hang,roots,friz,bc,R}=E;E.kind('twist');cap(.004,{k:.42,in:.02});const br=E.tc||[E.lerp(bc[0],.40,.62),E.lerp(bc[1],.235,.62),E.lerp(bc[2],.155,.62)];
  const SG=HD?(E.Q==='medium'?.0135:.0095):.04,T={seg:SG,rope:.09,pitch:.06,bump:.09,fz:1.85,c:E.mix(bc,br,.16),tc:br,ts:.5,sk:.22,taper:-.06,rootR:.62},finish=(pts,r)=>{tube(pts,r,T);const e=pts[pts.length-1],k=pts[pts.length-3]||pts[0];if(HD){const d=e.clone().sub(k).normalize();for(let j=0;j<2;j++)friz(e.clone().addScaledVector(d,-.012),d.clone().add(V((R()-.5)*.7,(R()-.5)*.3,(R()-.5)*.7)).normalize(),.034,{t:1})}},hangPts=(a,y,yE,r,A)=>hang(a,y,yE,r,{draw:()=>0,wv:.05,wf:24,seg:SG,mid:A<1.4?1.3:.1,lift:.45});
  if(E.capped){E.under(62,(A,q)=>-.2-q*.12,.0132,T);return}
  for(let i=0,n=N(42);i<n;i++){const s=i%2?1:-1,t=((i>>1)+.3+.4*R())/(n/2),p=E.part(t*.85,s,.3+R());const r=.0108*(.86+R()*.3),f=t<.5,yE=f?-.18-R()*.12:-.22-R()*.14,pts=E.fall(p,V(s*1.5,.05,E.lerp(.42,-1,t)),(p.y-yE)*1.06+.05,r,{cl:r*.85,ly:.021,g:15,wv:.05,wf:24,seg:SG,dr:f?1:-1});finish(pts,r)}
  roots(76,(a,y)=>{const A=abs(a),r=.0108*(.86+R()*.3);if(A<.72||y>.292)return;finish(hangPts(a,y,A<1.7?-.17-R()*.13:-.22-R()*.15,r,A),r)},{in:.01})},
 // NEW: a big round mop of thin locs that falls over the eyes
 locmop(E){const {V,P,cap,roots,tube,fall,hz,HD,R}=E;cap(E.capped?.008:.02,{k:.4});const T=locLook(E,{ts:.7,fz:2.1,fk:1,n:HD?6:4,bump:.14});
  if(E.capped){E.under(120,(A,q)=>A<1.6?.05-q*.06:.0-q*.06,.0078,T);return}
  const front=(a,y,k)=>{const p=P(a,y,.004),n=E.nrm(p);tube(fall(p,V((R()-.5)*.7+sin(a)*.55,.35*R()*k,.95).addScaledVector(n,.45+.55*R()),.118+.07*R()+k*.06,{g:13+R()*4,cl:.007,ly:.01+R()*.026+.012*k,wv:.05,wf:40}),.0064*(.85+R()*.45),T)};
  E.fringe(48,1.0,(a,y)=>front(a,y+.012*R(),E.sst(.24,.3,y)));
  roots(330,(a,y)=>{const A=abs(a),up=E.sst(.2,.3,y);if(A<1.0&&y<.275)return;if(A<.9||(y>.292&&cos(a)>.1))return front(a,y,1);
   const p=P(a,y,.004),n=E.nrm(p),st=R()<.3*up,l=st?.045+.025*R():(.125+.06*R()+.03*up)*E.lerp(1,.62,E.sst(.27,.3,y));tube(fall(p,n.clone().multiplyScalar(st?.8:1.15).add(V((R()-.5)*.7,st?.8:.3*R()+.2*up*R(),(R()-.5)*.7)),l,{g:st?9:10+R()*8,cl:.01,ly:.01+R()*.022,wv:.08,wf:44}),.0064*(.85+R()*.45),T)},{in:.003,bot:-.97,pw:1.1});
  roots(64,(a,y)=>{const p=P(a,y,.006);tube(fall(p,V((R()-.5)*1.7,.75,(R()-.5)*1.7+.25),.05+.045*R(),{g:14+R()*10,cl:.012,ly:.016+R()*.012,wv:.1,wf:50}),.0064*(.85+R()*.4),T)},{bot:.8,top:1});
  hz(90,.035,.04)},
 // NEW: high frizzy curls over a sharp line-up
 linedcurls(E){const {V,P,cap,roots,curl,hz,HD,friz,R}=E;E.kind('coil');cap(E.capped?.008:.024,{k:.34,in:.002});
  if(E.capped){roots(200,(a,y)=>{const p=P(a,y,.004);curl(p,E.nrm(p).add(V((R()-.5),-.2,(R()-.5))).normalize(),.03,HD?.0055:.011,{amp:.008,tn:1.3})},{in:.001});return}
  roots(360,(a,y,i)=>{const A=abs(a),p=P(a,y,.006),n=E.nrm(p),top=E.sst(.2,.285,y),low=E.sst(.225,.17,y);if(low>.6&&R()<.4)return;const d=n.clone().add(V((R()-.5)*.8,.2+.42*top,(R()-.5)*.8));if(A<.9)d.z-=.12;d.normalize();
   const l=(.052+.046*top+.03*R())*(1-.6*low);curl(p,d,l,HD?.0062:.017,{amp:.0088,tn:2,drop:.01,ts:.45,root:.45,fz:HD?3:0,fk:HD&&E.Q!=='medium'?2:1,taper:.4,bump:.16})},{in:.0015,bot:-.72});
  hz(260,.05,.042,{t:.8,bot:-.4,side:.3});hz(230,.045,.07,{t:.95,bot:-.2,side:.3});hz(80,.036,.09,{t:1,bot:.2,side:.4})}
};
const HK={build,scalp,STYLES,SCALP,LINE,last:null};
return HK};
