// UNDAGROUND — PS2-style renderer: low internal resolution, vertex snapping, flat shading, fog.
const G3=(()=>{
if(!window.THREE){const n=()=>{};return {ok:false,render:n,scene:null,mount:n,setMode:n,setEdges:n,fov:n,edges:false,setScene:()=>({P:[0,0,0],H:0,N:[]}),shot:n,camReset:n,swap:n,yaw:n,canvas:document.createElement('canvas'),label:()=>'',quality:'retro',qualityName:'Retro PS2',setQuality:n,cycleQuality:()=>'retro',wire:false,setWire:n,clay:false,setClay:n,sheet:false,setSheet:n,view:n,say:n,act:n,duo:n,fight:()=>0,shake:n,punch:n,mood:n,over:n,home:n,later:(d,f)=>setTimeout(f,d*1000),npc:()=>null,crowdPop:n,slowmo:n,cue:n,pair:n,warm:n}}
const V=(a)=>new THREE.Vector3(a[0],a[1],a[2]);
// ---------- quality tiers ----------
const QS=['ultra','high','medium','retro'],QN={ultra:'Ultra',high:'High',medium:'Medium',retro:'Retro PS2'};
let Q=(()=>{try{const v=localStorage.getItem('undaground.quality');if(QS.includes(v))return v}catch(e){}const mob=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)||Math.min(screen.width,screen.height)<700;return mob?'medium':'high'})();
let HD,SHADOWS,REFL,ULTRA;function qflags(){HD=Q!=='retro';ULTRA=Q==='ultra';SHADOWS=Q==='ultra'||Q==='high';REFL=SHADOWS}qflags();
const R=new THREE.WebGLRenderer({antialias:false,stencil:false,powerPreference:'high-performance'});
R.debug.checkShaderErrors=!!window.G3_NODYN;// reading shader logs stalls the GPU, so only the test pages do it
R.setPixelRatio(1);
const GL2=R.capabilities.isWebGL2;
const HALF=GL2&&!!R.getContext().getExtension('EXT_color_buffer_float');
R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const ANISO=Math.min(8,R.capabilities.getMaxAnisotropy());
const cv=R.domElement;cv.className='gl';
const cam=new THREE.PerspectiveCamera(50,4/3,.05,400);
const snapU={value:new THREE.Vector2(160,120)};
const VS='#include <project_vertex>\n  { vec4 sp=gl_Position; sp.xy=floor(sp.xy/sp.w*uSnap+.5)/uSnap*sp.w; gl_Position=sp; }';
function patch(m){if(HD)return m;m.onBeforeCompile=sh=>{sh.uniforms.uSnap=snapU;sh.vertexShader='uniform vec2 uSnap;\n'+sh.vertexShader.replace('#include <project_vertex>',VS)};return m}
// HD surface shader: procedural grime / fabric grain, micro-bump, fresnel rim, planar reflections
const HDU={tRefl:{value:null},uTexMat:{value:new THREE.Matrix4()},uRim:{value:new THREE.Color(0)}};
const NOISE=`
float hn3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hn3(i),hn3(i+vec3(1,0,0)),f.x),mix(hn3(i+vec3(0,1,0)),hn3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hn3(i+vec3(0,0,1)),hn3(i+vec3(1,0,1)),f.x),mix(hn3(i+vec3(0,1,1)),hn3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 hdBump(vec3 sp,vec3 sn,vec2 d){vec3 sx=dFdx(sp),sy=dFdy(sp);vec3 r1=cross(sy,sn),r2=cross(sn,sx);float det=dot(sx,r1);vec3 g=sign(det)*(d.x*r1+d.y*r2);return normalize(abs(det)*sn-g);}
`;
function patchHD(m){
  const u=m.userData,rf=!!u.refl,bump=GL2&&u.bump!==0&&Q!=='medium';
  m.customProgramCacheKey=()=>'hd'+(rf?'r':'')+(bump?'b':'');
  m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,{uRim:HDU.uRim,uRimK:{value:u.rim||0},uDet:{value:u.det!=null?u.det:1},uDetS:{value:u.detS||3},uBump:{value:u.bump!=null?u.bump:.012}});
    if(rf)Object.assign(sh.uniforms,{tRefl:HDU.tRefl,uTexMat:HDU.uTexMat,uRefl:{value:u.refl},uWet:{value:u.wet||0}});
    sh.vertexShader='varying vec3 vLP;\n'+(rf?'uniform mat4 uTexMat;varying vec4 vRP;\n':'')+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position;')
      .replace('#include <project_vertex>','#include <project_vertex>\n'+(rf?'vRP=uTexMat*modelMatrix*vec4(transformed,1.);':''));
    let f=sh.fragmentShader;
    f='varying vec3 vLP;uniform vec3 uRim;uniform float uRimK,uDet,uDetS,uBump;\n'+(rf?'uniform sampler2D tRefl;uniform float uRefl,uWet;varying vec4 vRP;\n':'')+NOISE+f;
    f=f.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 dp=vLP*uDetS;float gN=vn3(dp)*.55+vn3(dp*2.7+7.1)*.3+vn3(dp*8.3+3.)*.15;
      diffuseColor.rgb*=mix(1.,.7+.6*gN,uDet);
      ${rf?'float wm=uWet>.5?smoothstep(.5,.6,vn3(vLP*.5+1.3)*.75+vn3(vLP*2.3)*.25):1.;diffuseColor.rgb*=1.-.4*wm*uWet;':''}`)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(gN-.5)*.55*uDet,.04,1.);${rf?'roughnessFactor=max(roughnessFactor,.34);':''}`)
     .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(bump?`{float bH=vn3(dp*3.1)*.6+vn3(dp*9.7)*.4;${rf?'bH*=1.-wm;':''}normal=hdBump(-vViewPosition,normal,vec2(dFdx(bH),dFdy(bH))*uBump);}`:''))
     .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat fres=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);totalEmissiveRadiance+=uRim*uRimK*pow(fres,2.5);')
     .replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+(rf?'{vec2 ruv=vRP.xy/vRP.w+(vec2(vn3(vLP*5.),vn3(vLP*5.+9.))-.5)*.014;vec3 rc=texture2D(tRefl,ruv).rgb;reflectedLight.indirectSpecular+=rc*(.18+.82*pow(fres,3.))*uRefl*wm;}':''));
    sh.fragmentShader=f};
  return m}
const OKEYS=['shininess','specular','flatShading','det','detS','bump','rim'];
function std(base,o){o=Object.assign({},o||{});const sh=o.shininess!=null?o.shininess:4,sp=o.specular!=null?new THREE.Color(o.specular).r:0;
  const ud={det:o.det,detS:o.detS,bump:o.bump,rim:o.rim};OKEYS.forEach(k=>delete o[k]);
  const col=new THREE.Color(base.color!=null?base.color:0xffffff),lum=col.r*.3+col.g*.59+col.b*.11;
  if(o.roughness==null)o.roughness=sh>=140?.07:sh>=100?.13:sh>=60?.24:sh>=30?.4:.84;
  if(o.metalness==null)o.metalness=sp>=.4&&lum>.3?.95:0;
  if(o.envMapIntensity==null)o.envMapIntensity=o.metalness>.5?.9:.35;
  const m=new THREE.MeshStandardMaterial(Object.assign(base,o));Object.keys(ud).forEach(k=>{if(ud[k]!=null)m.userData[k]=ud[k]});return patchHD(m)}
const noUD=o=>{if(!o)return o;const r={};for(const k in o)if(!['det','detS','bump','rim','keep'].includes(k))r[k]=o[k];return r};
const M=(c,o)=>HD?std({color:c},o):patch(new THREE.MeshPhongMaterial(Object.assign({color:c,flatShading:true,shininess:4,specular:0x0a0a0a},noUD(o)||{})));
const EBOOST=1.45;
const E=(c,o)=>{const m=new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));if(HD&&!m.map&&!(m.transparent&&m.opacity<.5))m.color.multiplyScalar(EBOOST);return patch(m)};
// rounded (bevelled) boxes in HD: edges catch light like real objects
let BEV=.16;
function RBX(w,h,d,r){const g=new THREE.BoxGeometry(w,h,d,3,3,3),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv,hw=w/2,hh=h/2,hd=d/2,ix=hw-r,iy=hh-r,iz=hd-r,v=new THREE.Vector3(),c=new THREE.Vector3();
  const rm=(a,H)=>Math.abs(a)>H-1e-6?a:Math.sign(a)*(H-r);
  for(let i=0;i<p.count;i++){const nx=n.getX(i),ny=n.getY(i);let U=uv.getX(i),W=uv.getY(i);
    const su=Math.abs(nx)>.5?d:w,sv=Math.abs(ny)>.5?d:h;const fu=x=>Math.abs(x-1/3)<.01?r/su:Math.abs(x-2/3)<.01?1-r/su:x,fv=x=>Math.abs(x-1/3)<.01?r/sv:Math.abs(x-2/3)<.01?1-r/sv:x;uv.setXY(i,fu(U),fv(W));
    v.set(rm(p.getX(i),hw),rm(p.getY(i),hh),rm(p.getZ(i),hd));c.set(Math.max(-ix,Math.min(ix,v.x)),Math.max(-iy,Math.min(iy,v.y)),Math.max(-iz,Math.min(iz,v.z)));
    const dv=v.clone().sub(c);if(dv.lengthSq()>1e-12){dv.normalize();v.copy(c).addScaledVector(dv,r);n.setXYZ(i,dv.x,dv.y,dv.z)}p.setXYZ(i,v.x,v.y,v.z)}
  return g}
const BX=(w,h,d)=>{if(HD){const r=Math.min(w,h,d)*BEV;if(r>.003)return RBX(w,h,d,Math.min(r,.06))}return new THREE.BoxGeometry(w,h,d)};
const SEG=s=>HD?Math.max(10,Math.round((s||7)*2)):(s||7);
const CY=(a,b,h,s,hs,open)=>new THREE.CylinderGeometry(a,b,h,SEG(s),hs||1,open||false),CN=(r,h,s)=>new THREE.ConeGeometry(r,h,HD?Math.max(8,(s||5)*2):(s||5));
const SPH=(r,w,h,a,b,c,d)=>new THREE.SphereGeometry(r,HD?w*2:w,HD?h*2:h,a,b,c,d);
function add(p,g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);p.add(o);return o}
// canvas textures: HD draws them at 4x with smooth filtering, mipmaps, anisotropy and (optionally) a fabric/grime overlay
function grain(x,W,H,k,kind){x.save();x.setTransform(1,0,0,1,0,0);const n=W*H/(kind==='fabric'?5:9);for(let i=0;i<n;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';x.fillRect(Math.random()*W|0,Math.random()*H|0,1,1)}
  if(kind==='fabric'){x.globalAlpha=.06;x.strokeStyle='#000';x.lineWidth=1;for(let i=-H;i<W;i+=3){x.beginPath();x.moveTo(i,0);x.lineTo(i+H,H);x.stroke()}}x.restore()}
function tex(w,h,f,rep,kind){const k=HD?Math.max(1,Math.min(4,Math.floor(2048/Math.max(w,h)))):1;const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.scale(k,k);f(x,w,h);if(HD&&kind)grain(x,w*k,h*k,k,kind);
  const t=new THREE.CanvasTexture(c);if(HD){t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=ANISO}else{t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.generateMipmaps=false}
  if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
function shade(hex,a){const c=new THREE.Color(hex);if(a<0)c.multiplyScalar(1+a);else c.lerp(new THREE.Color('#ffffff'),a);return '#'+c.getHexString()}
const rr=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.floor(Math.random()*a.length)];
const shiny={shininess:60,specular:0x444444};
// soft sprite textures (shared, never disposed)
function keepTex(t){t.__keep=1;return t}
const SOFT={};function softTex(kind){if(SOFT[kind])return SOFT[kind];const S=64,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
  if(kind==='dot'){const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,S,S)}
  else if(kind==='blob'){const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,S,S)}
  else if(kind==='smoke'){for(let i=0;i<14;i++){const X=rr(16,48),Y=rr(16,48),R=rr(8,22),g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,S,S)}}
  else if(kind==='flame'){const g=x.createRadialGradient(32,40,0,32,40,30);g.addColorStop(0,'rgba(255,255,230,1)');g.addColorStop(.3,'rgba(255,190,60,.9)');g.addColorStop(.65,'rgba(255,70,10,.5)');g.addColorStop(1,'rgba(120,0,0,0)');x.fillStyle=g;x.fillRect(0,0,S,S)}
  else if(kind==='moon'){const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,250,235,1)');g.addColorStop(.32,'rgba(255,248,230,1)');g.addColorStop(.36,'rgba(200,190,220,.35)');g.addColorStop(1,'rgba(120,100,160,0)');x.fillStyle=g;x.fillRect(0,0,S,S);x.fillStyle='rgba(150,140,150,.35)';[[27,28,3],[36,36,2.4],[34,25,1.6],[28,38,1.8]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()})}
  const t=new THREE.CanvasTexture(c);return SOFT[kind]=keepTex(t)}

// ---------- textures ----------
function star(x,cx,cy,c){x.fillStyle=c;x.fillRect(cx,cy-1,1,3);x.fillRect(cx-1,cy,3,1)}
function eyesOn(x){x.fillStyle='#e9e2d6';x.fillRect(7,13,6,3);x.fillRect(19,13,6,3);x.fillStyle='#1a0e09';x.fillRect(9,13,3,3);x.fillRect(21,13,3,3);x.fillStyle='#fff';x.fillRect(10,13,1,1);x.fillRect(22,13,1,1)}
function faceTex(L){return tex(32,32,x=>{
  x.fillStyle=L.skin;x.fillRect(0,0,32,32);const dk=shade(L.skin,-.3),dd=shade(L.skin,-.55);
  x.fillStyle=dk;x.fillRect(0,0,32,2);x.fillRect(14,15,4,5);x.fillRect(5,17,2,2);x.fillRect(25,17,2,2);
  x.fillStyle='#120b08';x.fillRect(6,10,8,2);x.fillRect(18,10,8,2);
  if(L.face==='slit'){x.fillStyle=L.skin;x.fillRect(10,10,1,2);x.fillRect(21,10,1,2)}
  eyesOn(x);
  if(L.lash==='smoky'){x.fillStyle=shade(L.skin,-.5);x.fillRect(6,12,8,1);x.fillRect(18,12,8,1);x.fillStyle=shade(L.skin,-.3);x.fillRect(7,11,6,1);x.fillRect(19,11,6,1)}
  if(L.body==='f'){x.fillStyle=L.skin;x.fillRect(6,11,8,1);x.fillRect(18,11,8,1);x.fillStyle='#0a0506';x.fillRect(6,12,2,1);x.fillRect(24,12,2,1);x.fillRect(5,13,2,1);x.fillRect(25,13,2,1);x.fillRect(7,12,6,1);x.fillRect(19,12,6,1);
    x.fillStyle='#6a1626';x.fillRect(12,23,8,1);x.fillStyle='#8a2236';x.fillRect(13,24,6,1);x.fillStyle=shade(L.skin,.18);x.fillRect(5,16,3,1);x.fillRect(24,16,3,1)}
  else{x.fillStyle=dd;x.fillRect(11,23,10,2);x.fillStyle=dk;x.fillRect(12,25,8,1)}
  if(L.grill==='braces'){x.fillStyle='#f1ede4';x.fillRect(12,23,8,1);x.fillStyle='#8d949c';for(let i=12;i<20;i+=2)x.fillRect(i,23,1,1)}
  else if(L.grill&&L.grill!=='none'){x.fillStyle=L.grill==='ice'?'#e6f7ff':L.grill==='ruby'?'#c4142a':'#f0c040';x.fillRect(12,23,8,1)}
  const ink='#16090b';
  if(L.face==='stars'){star(x,7,20,ink);star(x,24,20,ink);star(x,4,7,ink)}
  if(L.face==='tear'){x.fillStyle=ink;x.fillRect(9,18,1,2);x.fillRect(8,19,3,1)}
  if(L.face==='script'){x.fillStyle=ink;for(let i=7;i<25;i+=2)x.fillRect(i,5+(i%4?0:1),1+(i%3?1:0),1)}
  if(L.face==='cross'){x.fillStyle=ink;x.fillRect(23,18,1,4);x.fillRect(22,19,3,1)}
  const mt='#d0d5dc';
  if(L.pierce==='lip'||L.pierce==='multi'){x.fillStyle=mt;x.fillRect(13,24,1,2)}
  if(L.pierce==='nose'||L.pierce==='multi'){x.fillStyle=mt;x.fillRect(17,19,1,1)}
  if(L.pierce==='brow'||L.pierce==='multi'){x.fillStyle=mt;x.fillRect(24,9,1,2);x.fillRect(25,9,1,1)}
  if(L.pierce==='monroe'){x.fillStyle=mt;x.fillRect(12,21,1,1)}
  if(L.pierce==='dermals'){x.fillStyle=mt;[[13,17],[19,17],[16,20],[12,21],[20,21],[12,25],[20,25],[16,27],[14,28],[18,28]].forEach(([a,b])=>x.fillRect(a,b,1,1))}
})}
const balaTex=(L,c)=>tex(32,32,x=>{x.fillStyle=c;x.fillRect(0,0,32,32);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<32;i+=2)x.fillRect(0,i,32,1);x.fillStyle=L.skin;x.fillRect(5,11,22,7);eyesOn(x);x.fillStyle='#120b08';x.fillRect(6,11,8,1);x.fillRect(18,11,8,1)});
const teeTex=(k,c)=>tex(32,32,x=>{x.fillStyle=c;x.fillRect(0,0,32,32);const ink=new THREE.Color(c).getHSL({}).l>.5?'#111':'#eee';
  if(k==='jersey'){x.fillStyle=ink;x.font='bold 15px sans-serif';x.textAlign='center';x.fillText(''+pk([0,1,6,9,13,23,66]),16,22);x.fillRect(0,0,32,2)}
  else{x.fillStyle='#b0001a';x.beginPath();x.arc(16,13,7,0,7);x.fill();x.fillStyle=ink;x.fillRect(12,11,3,3);x.fillRect(17,11,3,3);x.fillRect(13,17,6,1);x.font='bold 7px serif';x.textAlign='center';x.fillText(pk(['VOID','DEATH','SAINTS','VAMP','RUIN']),16,28)}},null,'fabric');
const meshTex=c=>tex(16,16,x=>{x.clearRect(0,0,16,16);x.fillStyle=c;for(let i=0;i<16;i+=2){x.fillRect(i,0,1,16);x.fillRect(0,i,16,1)}},[4,6]);
const plaidTex=c=>tex(16,16,x=>{x.fillStyle=c;x.fillRect(0,0,16,16);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,4,16,3);x.fillRect(4,0,3,16);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,11,16,1);x.fillRect(11,0,1,16)},[2,4],'fabric');
const cityTex=()=>tex(64,40,x=>{const g=x.createLinearGradient(0,0,0,40);g.addColorStop(0,'#05050c');g.addColorStop(1,'#2a0f22');x.fillStyle=g;x.fillRect(0,0,64,40);x.fillStyle='#ddd';x.fillRect(50,6,2,2);
  for(let i=0;i<16;i++){const w=rr(3,8)|0,h=rr(8,30)|0,X=rr(0,60)|0;x.fillStyle='#07060a';x.fillRect(X,40-h,w,h);for(let k=0;k<h/3;k++)if(Math.random()<.35){x.fillStyle=pk(['#ffcf7a','#ff3a4a','#9fb6ff']);x.fillRect(X+((Math.random()*w)|0),40-h+k*3+1,1,1)}}});
const winTex=()=>tex(32,64,x=>{x.fillStyle='#0d0b10';x.fillRect(0,0,32,64);for(let y=2;y<64;y+=5)for(let X=2;X<32;X+=5){x.fillStyle=Math.random()<.25?pk(['#ffd38a','#ff5a5a','#a9c0ff','#fff1c9']):'#16131a';x.fillRect(X,y,3,3)}},[2,3]);
const posterTex=t=>tex(32,44,x=>{x.fillStyle=pk(['#0b0b0b','#5d0a12','#e8e6e0']);x.fillRect(0,0,32,44);x.fillStyle=pk(['#b0001a','#111','#ddd']);x.fillRect(4,6,24,22);x.fillStyle='#fff';x.font='9px serif';x.textAlign='center';x.fillText(t,16,38)});
const dawTex=()=>tex(32,24,x=>{x.fillStyle='#0d0d14';x.fillRect(0,0,32,24);for(let i=0;i<7;i++){x.fillStyle=pk(['#b0001a','#ff5a6a','#6a7cff','#ddd']);x.fillRect(rr(0,20)|0,3+i*3,rr(4,12)|0,2)}});
const foamTex=()=>HD?tex(16,16,x=>{x.fillStyle='#141414';x.fillRect(0,0,16,16);[[0,0],[8,8]].forEach(([a,b])=>{[['#202020',[a,b,a+8,b,a+4,b+4]],['#0c0c0c',[a,b+8,a+8,b+8,a+4,b+4]],['#181818',[a,b,a,b+8,a+4,b+4]],['#111',[a+8,b,a+8,b+8,a+4,b+4]]].forEach(([c,q])=>{x.fillStyle=c;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.lineTo(q[4],q[5]);x.fill()})});[[8,0],[0,8]].forEach(([a,b])=>{[['#202020',[a,b,a,b+8,a+4,b+4]],['#0c0c0c',[a+8,b,a+8,b+8,a+4,b+4]],['#181818',[a,b,a+8,b,a+4,b+4]],['#111',[a,b+8,a+8,b+8,a+4,b+4]]].forEach(([c,q])=>{x.fillStyle=c;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.lineTo(q[4],q[5]);x.fill()})})},[7,2.5]):tex(8,8,x=>{x.fillStyle='#101010';x.fillRect(0,0,8,8);x.fillStyle='#1c1c1c';x.fillRect(0,0,4,4);x.fillRect(4,4,4,4)},[14,5]);
const checkTex=(a,b,n)=>tex(8,8,x=>{x.fillStyle=a;x.fillRect(0,0,8,8);x.fillStyle=b;x.fillRect(0,0,4,4);x.fillRect(4,4,4,4)},[n,n]);
function textTex(t,w,h,fg,bg,font){return tex(w,h,x=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font=font||`${h*.55|0}px UnifrakturMaguntia, serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2,w-8)})}

// ---------- character kit: quad-ring lofts in the topology of a game base mesh ----------
// every body part is a grid of quads (rings around, rows along) so the model reads like a model-sheet base mesh
let WIRE=true;try{WIRE=localStorage.getItem('undaground.wire')!=='0'}catch(e){}
let CLAY=false;
const WMAT={};function wireMat(){const k=(HD?'h':'r')+(CLAY?'c':'');if(WMAT[k])return WMAT[k];const m=new THREE.LineBasicMaterial({color:CLAY?0x2a2a2e:0x050506,transparent:true,opacity:CLAY?.72:HD?.3:.42,depthWrite:false});if(!HD)patch(m);m.userData.keep=1;return WMAT[k]=m}
const gs=(v,c,s)=>{const d=(v-c)/s;return Math.exp(-d*d)},sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
function lin(tab,x){if(x<=tab[0][0])return tab[0][1];for(let i=1;i<tab.length;i++)if(x<=tab[i][0]){const a=tab[i-1],b=tab[i],t=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t}return tab[tab.length-1][1]}
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
// quad grid: fn(u,v,out,i,j) writes x,y,z (out[3] = texture v). u runs around a closed seam unless o.open
function surfG(nu,nv,fn,o){o=o||{};const W=nu+1,cnt=W*(nv+1),P=new Float32Array(cnt*3),UV=new Float32Array(cnt*2),q=[0,0,0,NaN],I=[];
  for(let i=0;i<=nv;i++)for(let j=0;j<=nu;j++){const k=i*W+j;q[3]=NaN;fn(j/nu,i/nv,q,i,j);P[k*3]=q[0];P[k*3+1]=q[1];P[k*3+2]=q[2];UV[k*2]=j/nu;UV[k*2+1]=isNaN(q[3])?i/nv:q[3]}
  for(let i=0;i<nv;i++)for(let j=0;j<nu;j++){const A=i*W+j,B=A+W;I.push(B,A,B+1,A,A+1,B+1)}
  const pos=Array.from(P),uv=Array.from(UV);
  const cap=(row,up)=>{let cx=0,cy=0,cz=0;for(let j=0;j<nu;j++){const k=row*W+j;cx+=P[k*3];cy+=P[k*3+1];cz+=P[k*3+2]}const c=pos.length/3;pos.push(cx/nu,cy/nu,cz/nu);uv.push(.5,row?1:0);for(let j=0;j<nu;j++){const a=row*W+j,b=a+1;if(up)I.push(c,a,b);else I.push(c,b,a)}};
  if(o.cap0)cap(0,false);if(o.cap1)cap(nv,true);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(I);
  if(o.split!=null){const s=Math.min(nv,o.split)*nu*6;g.addGroup(0,s,0);g.addGroup(s,I.length-s,1)}
  g.computeVertexNormals();const N=g.attributes.normal;
  if(!o.open)for(let i=0;i<=nv;i++){const a=i*W,b=a+nu;const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}
  if(o.wire!==false){const wl=[],e=o.we||.0011,wc=o.wc||1,wr=o.wr||1;const pt=k=>{wl.push(P[k*3]+N.getX(k)*e,P[k*3+1]+N.getY(k)*e,P[k*3+2]+N.getZ(k)*e)};
    for(let i=0;i<=nv;i++){if(i%wr&&i!==nv)continue;for(let j=0;j<nu;j++){pt(i*W+j);pt(i*W+j+1)}}
    const jm=o.open?nu:nu-1;for(let j=0;j<=jm;j++){if(j%wc&&j!==nu)continue;for(let i=0;i<nv;i++){pt(i*W+j);pt((i+1)*W+j)}}
    g.userData.wire=new Float32Array(wl)}
  return g}
// re-orient a built geometry (and its wire lines); a mirroring basis flips the triangle order so faces stay outward
function xformG(g,m,mirror){g.applyMatrix4(m);const w=g.userData.wire;if(w){const v=new THREE.Vector3();for(let i=0;i<w.length;i+=3){v.set(w[i],w[i+1],w[i+2]).applyMatrix4(m);w[i]=v.x;w[i+1]=v.y;w[i+2]=v.z}}
  if(mirror){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}g.index.needsUpdate=true}return g}
// mesh + its quad lines
function SM(p,geo,m,x,y,z){const o=add(p,geo,m,x,y,z);if(geo.userData.wire){o.userData.noEdge=1;if(WIRE){const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(geo.userData.wire,3));const l=new THREE.LineSegments(lg,wireMat());l.userData.wireL=1;l.raycast=()=>{};o.add(l)}}return o}
// rings: {y,w (half width), f (front depth), b (back depth), x,z (centre), p (superellipse: 2 round, higher boxier), s(a) radial multiplier}
const RG=(y,w,f,b,o)=>Object.assign({y,w,f,b:b==null?f:b},o||{});
function ringAt(RS,y){if(y<=RS[0].y)return Object.assign({},RS[0],{y});for(let i=1;i<RS.length;i++)if(y<=RS[i].y){const a=RS[i-1],b=RS[i],t=(y-a.y)/((b.y-a.y)||1);
    const s=a.s||b.s?(q=>lerp(a.s?a.s(q):1,b.s?b.s(q):1,t)):null;return {y,w:lerp(a.w,b.w,t),f:lerp(a.f,b.f,t),b:lerp(a.b,b.b,t),x:lerp(a.x||0,b.x||0,t),z:lerp(a.z||0,b.z||0,t),p:lerp(a.p||2,b.p||2,t),xi:lerp(a.xi||0,b.xi||0,t),s}}
  return Object.assign({},RS[RS.length-1],{y})}
function cut(RS,y0,y1,step){const ys=new Set([y0,y1]);RS.forEach(r=>{if(r.y>y0&&r.y<y1)ys.add(r.y)});if(step&&HD)for(let y=y0+step;y<y1-step*.5;y+=step)ys.add(+y.toFixed(4));return [...ys].sort((a,b)=>a-b).map(y=>ringAt(RS,y))}
const inf=(RS,d,o)=>RS.map(r=>Object.assign({},r,{w:r.w+d,f:r.f+d,b:r.b+d},o||{}));
const infk=(RS,k,d)=>RS.map(r=>Object.assign({},r,{w:r.w*k+d,f:r.f*k+d,b:r.b*k+d}));
function rPt(r,a,d,out){const sa=Math.sin(a),ca=Math.cos(a),e=2/(r.p||2);let x=r.w*Math.sign(sa)*Math.pow(Math.abs(sa),e),z=(ca>=0?r.f:r.b)*Math.sign(ca)*Math.pow(Math.abs(ca),e);const k=r.s?r.s(a):1;x*=k;z*=k;if(d){const l=Math.hypot(x,z)||1e-6;x+=x/l*d;z+=z/l*d}out=out||[0,0,0];out[0]=(r.x||0)+x;out[1]=r.y;out[2]=(r.z||0)+z;return out}
function loftG(RS,n,o){o=o||{};n=HD?n:Math.max(6,Math.round(n*.25)*2);
  return surfG(n,RS.length-1,(u,v,q,i)=>{const a=-Math.PI+u*Math.PI*2;rPt(RS[i],a,o.d?o.d(a,RS[i].y,i):0,q);if(o.v)q[3]=o.v(RS[i].y,i)},o)}
// swept tube / ribbon along a path; wh(t,i) -> [half width (sideways), half thickness (along 'up')]
function sweepG(pts,wh,n,o){o=o||{};const N=pts.length,C=o.c||new THREE.Vector3(0,.16,-.01);
  const P=pts.map(p=>p.isVector3?p:new THREE.Vector3(p[0],p[1],p[2]));
  const F=P.map((p,i)=>{const t=new THREE.Vector3().subVectors(P[Math.min(N-1,i+1)],P[Math.max(0,i-1)]);if(t.lengthSq()<1e-12)t.set(0,-1,0);t.normalize();
    let up=o.up?o.up.clone():new THREE.Vector3().subVectors(p,C);up.addScaledVector(t,-up.dot(t));if(up.lengthSq()<1e-8){up.set(Math.abs(t.y)<.9?0:1,Math.abs(t.y)<.9?1:0,0);up.addScaledVector(t,-up.dot(t))}up.normalize();
    return [new THREE.Vector3().crossVectors(t,up).normalize(),up]});
  n=HD?n:Math.max(4,Math.round(n/2));
  return surfG(n,N-1,(u,v,q,i)=>{const a=u*Math.PI*2,s=F[i][0],up=F[i][1],w=wh(i/(N-1),i),cs=Math.sin(a)*w[0],cu=Math.cos(a)*w[1];q[0]=P[i].x+s.x*cs+up.x*cu;q[1]=P[i].y+s.y*cs+up.y*cu;q[2]=P[i].z+s.z*cs+up.z*cu},o)}

// ---------- body proportions (taken from the two base-mesh sheets: slim limbs, narrow sloped shoulders, big head) ----------
const bust=k=>a=>1+k*(gs(a,.46,.34)+gs(a,-.46,.34));
const BODY={
 m:{hx:.085,shx:.165,sh:1.39,hy:1.51,hs:1.13,
  pel:[RG(.79,.03,.008,.014),RG(.815,.08,.024,.036),RG(.85,.125,.05,.064),RG(.885,.147,.073,.09),RG(.92,.151,.086,.098)],
  tor:[RG(.96,.149,.088,.094),RG(1.04,.148,.089,.092),RG(1.13,.152,.094,.094),RG(1.22,.16,.1,.095,{p:2.3}),RG(1.3,.164,.098,.092,{p:2.4}),RG(1.36,.167,.09,.088,{p:2.4}),RG(1.395,.153,.079,.081,{p:2.3}),RG(1.418,.125,.07,.073,{p:2.2}),RG(1.44,.081,.058,.061),RG(1.46,.052,.046,.048)],
  th:[RG(-.47,.05,.05,.048),RG(-.41,.052,.052,.05),RG(-.29,.061,.06,.06),RG(-.15,.071,.07,.075),RG(-.03,.079,.078,.085),RG(.07,.08,.08,.086)],
  sn:[RG(-.41,.034,.036,.036),RG(-.33,.037,.037,.039),RG(-.22,.047,.045,.053),RG(-.12,.054,.05,.064),RG(-.03,.052,.05,.056),RG(.04,.05,.05,.048)],
  up:[RG(-.31,.034,.036),RG(-.27,.036,.038),RG(-.17,.042,.044),RG(-.07,.048,.05),RG(-.015,.051,.054,.054,{xi:.006}),RG(.01,.045,.05,.05,{xi:.014}),RG(.024,.03,.038,.038,{xi:.026})],
  fo:[RG(-.29,.026,.021),RG(-.24,.028,.024),RG(-.14,.035,.032),RG(-.05,.039,.037),RG(.03,.035,.036)],
  neck:[RG(1.4,.05,.048),RG(1.47,.045,.046),RG(1.53,.042,.044),RG(1.6,.04,.042)]},
 f:{hx:.08,shx:.148,sh:1.375,hy:1.49,hs:1.1,
  pel:[RG(.79,.03,.008,.014),RG(.815,.08,.024,.038),RG(.85,.13,.05,.068),RG(.885,.153,.073,.096),RG(.92,.158,.087,.104)],
  tor:[RG(.96,.152,.086,.098),RG(1.02,.13,.08,.086),RG(1.08,.119,.077,.08),RG(1.15,.126,.084,.083,{s:bust(.05)}),RG(1.21,.134,.096,.085,{s:bust(.12)}),RG(1.27,.138,.096,.084,{s:bust(.08)}),RG(1.33,.143,.085,.081),RG(1.37,.13,.074,.075),RG(1.394,.106,.064,.067),RG(1.418,.072,.053,.056),RG(1.44,.046,.043,.045)],
  th:[RG(-.47,.048,.048,.046),RG(-.41,.05,.05,.048),RG(-.29,.06,.058,.06),RG(-.15,.073,.071,.077),RG(-.03,.082,.08,.088),RG(.07,.083,.082,.09)],
  sn:[RG(-.41,.032,.034,.034),RG(-.33,.035,.035,.037),RG(-.22,.045,.043,.05),RG(-.12,.052,.048,.06),RG(-.03,.05,.048,.054),RG(.04,.048,.048,.046)],
  neck:[RG(1.38,.046,.044),RG(1.45,.041,.042),RG(1.51,.038,.04),RG(1.58,.036,.038)]}};
BODY.f.up=BODY.m.up.map(r=>Object.assign({},r,{w:r.w*.88,f:r.f*.88,b:r.b*.88,xi:(r.xi||0)*.9}));BODY.f.fo=BODY.m.fo.map(r=>Object.assign({},r,{w:r.w*.88,f:r.f*.88,b:r.b*.88}));
['m','f'].forEach(k=>{const B=BODY[k];{const t=B.th,l=t[t.length-1];t.splice(t.length-1,1,RG(.015,l.w*.95,l.f*.97,l.b*.98),RG(.055,l.w*.72,l.f*.82,l.b*.86))}B.full=B.pel.concat(B.tor);B.top=B.tor[B.tor.length-1].y});

// ---------- sculpted head: rings from chin to crown with brow ridge, sockets, cheekbones, lips, chin ----------
// proportions measured off the sheets: big cranium, features in the lower half (eyes at ~47% of head height),
// broad nose, wide full lips, rounded chin, heavy low brows
const HROWS=[[0,.032,.016,.02,.06],[.012,.048,.028,.04,.052],[.025,.062,.04,.06,.04],[.04,.073,.053,.08,.028],[.063,.087,.069,.1,.014],[.09,.096,.085,.118,.002],[.12,.1,.093,.128,-.006],[.15,.102,.097,.136,-.012],[.18,.104,.098,.141,-.016],[.21,.104,.097,.143,-.019],[.24,.099,.092,.138,-.022],[.265,.088,.082,.124,-.024],[.285,.07,.064,.1,-.025],[.298,.045,.04,.064,-.025],[.306,.01,.01,.012,-.025]];
function hRow(y){const R=HROWS;let i=1;while(i<R.length-1&&y>R[i][0])i++;const a=R[i-1],b=R[i],p0=R[Math.max(0,i-2)],p3=R[Math.min(R.length-1,i+1)],h=b[0]-a[0],t=Math.max(0,Math.min(1,(y-a[0])/h));
  const t2=t*t,t3=t2*t,h00=2*t3-3*t2+1,h10=t3-2*t2+t,h01=-2*t3+3*t2,h11=t3-t2,out=[0,0,0,0];
  for(let c=1;c<5;c++){const ma=(b[c]-p0[c])/((b[0]-p0[0])||1)*h,mb=(p3[c]-a[c])/((p3[0]-a[0])||1)*h;out[c-1]=h00*a[c]+h10*ma+h01*b[c]+h11*mb}return out}
// face landmarks in head units (x across the face, y up from the chin); RF maps x to angle around the head
const RF=.1,FX={eye:[.05,.144],brow:.166,noseB:.089,mouth:.063,lipT:.076,lipB:.049,mw:.046,chinC:.037};
function hShape(a,y,fem){const A=Math.abs(a);let k=1;
  k-=.085*gs(A,.5,.2)*gs(y,.144,.017);            // eye sockets
  k+=.04*gs(y,.164,.009)*gs(A,.45,.32);           // heavy brow ridge
  k+=.03*gs(A,.78,.22)*gs(y,.105,.025);           // cheekbones
  k-=.015*gs(A,.45,.1)*gs(y,.08,.012);            // nasolabial fold
  const lp=fem?1.45:1;
  k+=.1*lp*gs(a,0,.36)*gs(y,.071,.0062);           // upper lip
  k+=.11*lp*gs(a,0,.33)*gs(y,.0545,.0068);         // lower lip
  k-=.045*gs(a,0,.42)*gs(y,.063,.0028);            // mouth line
  k-=.02*gs(A,.5,.06)*gs(y,.063,.008);             // mouth corners
  k-=.018*gs(a,0,.3)*gs(y,.039,.005);              // chin crease
  k+=.03*gs(a,0,.42)*gs(y,.02,.011);               // chin
  k-=.025*gs(A,1.1,.25)*gs(y,.2,.03);              // temples
  return k}
function hPt(a,y,d,fem,feat,out){const r=hRow(y),sa=Math.sin(a),ca=Math.cos(a),x=r[0]*sa,z=(ca>=0?r[1]:r[2])*ca,L=Math.hypot(x,z)||1e-6,k=feat?hShape(wrapA(a),y,fem):1,s=(L*k+(d||0))/L;out=out||[0,0,0];out[0]=x*s*(fem?.96:1);out[1]=y;out[2]=r[3]+z*s;return out}
const HTOP=.307,hv=y=>Math.max(0,Math.min(1,y/HTOP));
const HYS=[0,.006,.012,.019,.026,.032,.037,.042,.047,.052,.056,.06,.064,.068,.072,.077,.083,.089,.095,.102,.11,.118,.125,.131,.137,.142,.147,.152,.157,.162,.167,.173,.182,.195,.21,.228,.248,.266,.282,.294,.302,.307],
  HYS_R=[0,.014,.03,.045,.056,.064,.072,.085,.1,.118,.134,.152,.168,.19,.22,.25,.275,.296,.307];
function headG(fem,plain){const ys=plain?[0,.03,.07,.12,.17,.22,.26,.29,.307]:HD?HYS:HYS_R,n=plain?(HD?12:8):HD?44:18;
  return surfG(n,ys.length-1,(u,v,q,i)=>{hPt(-Math.PI+u*Math.PI*2,ys[i],0,fem,!plain,q);q[3]=hv(ys[i])},{cap0:1,cap1:1,wr:HD&&!plain?2:1,wc:HD&&!plain?2:1,wire:!plain})}
const headGeo=()=>headG(false,true);
const fA=x=>x/RF;
// shells that hug the head (hair caps, beanies, masks): hl(a) = lowest edge at angle a
const hlF=tab=>a=>lin(tab,Math.abs(wrapA(a)));
function shellG(d,hl,o){o=o||{};const fem=!!o.fem,open=o.a0!=null,top=o.band?null:(o.top||.306),n=HD?(o.n||36):Math.max(8,(o.n||36)>>1),nv=HD?(o.nv||12):Math.max(2,(o.nv||12)>>1);
  return surfG(n,nv,(u,v,q)=>{const a=open?lerp(o.a0,o.a1,u):-Math.PI+u*Math.PI*2,h=hl(a),y=o.band?h+o.band*v:lerp(h,top,o.pw?Math.pow(v,o.pw):v);let dd=d;
    if(o.amp)dd+=o.amp*Math.sin(a*7.3+y*41)*Math.sin(a*3.7-y*67+1.3);if(o.dd)dd+=o.dd(wrapA(a),y,v);hPt(a,Math.min(y,.306),dd,fem,true,q);if(!o.band&&top>=.3)q[1]+=d*Math.pow(v,6);if(o.hv)q[3]=hv(Math.max(0,y))},
    {cap1:!open&&!o.band&&top>=.3,open,wr:o.wr||(HD?2:1),wc:o.wc||(HD?2:1),wire:o.wire})}

// thick hair panel: follows the scalp from yTop down to yb, then hangs to lenF(a); closed loop cross-section (outer dO, inner dI)
function ribbonG(a0,a1,yTop,yb,lenF,dO,dI,o){o=o||{};const q2=[0,0,0];
  return surfG(HD?40:14,HD?18:8,(u,v,q)=>{const outer=u<=.5,w=outer?u*2:(1-u)*2,a=lerp(a0,a1,w),e=Math.min(w,1-w),d=lerp((dO+dI)/2,outer?dO:dI,sst(0,.1,e));
    const L0=lenF(null),Ls=yTop-yb,Lh=yb-L0,S=v*(Ls+Lh),fm=o.fem!=null?o.fem:false;
    if(S<=Ls)hPt(a,yTop-S,d,fm,true,q);
    else{const t=(S-Ls)/Lh,yy=v>=1?lenF(a):yb-Lh*t;hPt(a,yb,d,fm,true,q2);let x=q2[0]*(1+(o.sp||0)*sst(0,.6,t)),z=q2[2];
      if(o.flat){const F=o.flat,k=sst(0,.45,t);x=lerp(x,lerp(F[0],F[1],w),k);z=lerp(z,F[2]+(outer?F[3]*sst(0,.1,e):0),k)}
      if(o.fz)z+=o.fz*sst(0,.5,t);if(o.bz){const bz=o.bz(a)+(outer?0:dO-dI);z=lerp(z,Math.min(z,bz),sst(0,.35,t))}
      q[0]=x;q[1]=yy;q[2]=z}
    q[3]=v},{cap1:1,wr:HD?2:1,wc:HD?2:1,wire:true})}
// ---------- fabric textures ----------
function stitch(x,x0,y0,x1,y1,c){x.save();x.strokeStyle=c||'rgba(214,150,70,.75)';x.lineWidth=.45;x.setLineDash([1.2,.9]);x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.restore()}
function twill(x,w,h,a){x.save();x.globalAlpha=a||.12;x.strokeStyle='#fff';x.lineWidth=.5;for(let i=-h;i<w;i+=1.6){x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.stroke()}x.globalAlpha=(a||.12)*.8;x.strokeStyle='#000';for(let i=-h+.8;i<w;i+=1.6){x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.stroke()}x.restore()}
function denimWrap(c,sl){return wrapTex(c,x=>{twill(x,128,64,.13);
  const g=x.createRadialGradient(64,40,2,64,40,40);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,64);
  if(sl){stitch(x,0,2,128,2);stitch(x,0,60,128,60);return}
  stitch(x,0,16,128,16);stitch(x,0,17.5,128,17.5);stitch(x,62,0,62,64);stitch(x,66,0,66,64);[32,96].forEach(X=>stitch(x,X,0,X,64));stitch(x,0,58,128,58);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,59,128,5)})}
function denimLeg(c){return tex(64,64,x=>{x.fillStyle=c;x.fillRect(0,0,64,64);twill(x,64,64,.13);const g=x.createLinearGradient(16,0,48,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,20,64,44);
  x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=.6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(24+i*3,44-i);x.lineTo(30+i*2,40-i*2);x.stroke()}[16,48].forEach(X=>stitch(x,X,0,X,64))},null,'fabric')}
// fitted v-neck: the neckline is cut out of the texture (the skin torso shows through)
function vteeWrap(c){return wrapTex(c,x=>{[32,96].forEach(X=>stitch(x,X,0,X,64,'rgba(0,0,0,.2)'));stitch(x,0,61,128,61,'rgba(0,0,0,.2)');
  x.strokeStyle=shade(c,-.2);x.lineWidth=2;x.beginPath();x.moveTo(49,0);x.lineTo(64,18);x.lineTo(79,0);x.stroke();x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(50,-1);x.lineTo(64,16.5);x.lineTo(78,-1);x.closePath();x.fill();x.restore()})}
// plain black tee with a lowercase slogan across the chest
function sloganWrap(c){return wrapTex(c,x=>{[32,96].forEach(X=>stitch(x,X,0,X,64,'rgba(255,255,255,.07)'));const l=new THREE.Color(c).getHSL({}).l;x.fillStyle=l>.5?'#151515':'#f1efe9';
  x.font='bold 7px Arial, Helvetica, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('early exit.',64,17);x.font='bold 2.2px Arial, sans-serif';x.fillText('made in the underground',64,22)})}
function gothTee(c){return tex(64,64,x=>{x.fillStyle=c;x.fillRect(0,0,64,64);x.save();x.translate(32,36);x.fillStyle='#f1efe9';x.font='bold italic 10px Georgia,serif';x.textAlign='center';x.scale(1,1.2);x.fillText('SMUDGE',0,0);x.restore();
  x.strokeStyle='#f1efe9';x.lineWidth=1;x.beginPath();for(const [a,b,c2,d] of [[12,27,8,21],[52,27,56,21],[22,28,21,23],[42,28,43,23],[32,40,32,45],[16,39,12,44],[48,39,52,44]]){x.moveTo(a,b);x.lineTo(c2,d)}x.stroke()},null,'fabric')}
// v8.4 streetwear: hooded canvas work jacket, red camo jaw hoodie, rhinestone skyline tee, halftone face tee (all fictional prints)
const fineWash=(x,a,n)=>{for(let i=0;i<(n||5000);i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${Math.random()*a})`;x.fillRect(Math.random()*128,Math.random()*64,.35+Math.random()*.5,.3)}};
function workWrap(c,plain){return wrapTex(c,x=>{fineWash(x,.09,6000);for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.035})`;x.fillRect(Math.random()*128,Math.random()*64,4+Math.random()*10,.25)}
  [32,96].forEach(X=>stitch(x,X,0,X,64,'rgba(255,255,255,.12)'));if(plain)return;
  x.save();x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=.45;x.setLineDash([1,.8]);x.beginPath();x.moveTo(45,60);x.lineTo(49,43);x.lineTo(79,43);x.lineTo(83,60);x.stroke();x.restore();
  x.fillStyle='rgba(0,0,0,.35)';x.fillRect(49,43.4,30,.8);x.fillStyle='#cdd84a';x.fillRect(70,40.6,4,1.2);
  const W='SINNERS';x.font='900 6.2px Impact,"Arial Black",sans-serif';x.textAlign='center';x.textBaseline='middle';
  for(let i=0;i<W.length;i++){const t=(i-(W.length-1)/2)/((W.length-1)/2),ax=64+t*18.5,ay=21+5.5*t*t;x.save();x.translate(ax,ay);x.rotate(t*.45);x.scale(1,1.45);
    x.lineJoin='round';x.lineWidth=.9;x.strokeStyle='#f1f1ee';x.strokeText(W[i],0,0);x.fillStyle='#101012';x.fillText(W[i],0,0);x.restore()}})}
function redCamo(seed){const R=SR(seed||913);return tex(64,64,x=>{x.fillStyle='#b3141d';x.fillRect(0,0,64,64);
  const blob=(c,n,s0)=>{x.fillStyle=c;for(let i=0;i<n;i++){const cx=R()*64,cy=R()*64,r=s0*(.55+R());for(let j=0;j<6;j++){const a=R()*6.28,d=r*R()*.9,rr=r*(.4+R()*.5),e=.6+R()*.5,ro=R()*3;for(const ox of[-64,0,64])for(const oy of[-64,0,64]){x.beginPath();x.ellipse(cx+Math.cos(a)*d+ox,cy+Math.sin(a)*d+oy,rr,rr*e,ro,0,6.283);x.fill()}}}};
  blob('#780b13',13,5.2);blob('#de2f38',11,4.2);blob('#4f060c',10,3.4);blob('#c21a24',7,3)},[1,1],'fabric')}
function camoHoodWrap(){const t=redCamo().image;return wrapTex('#b3141d',x=>{x.drawImage(t,0,0,64,64);x.drawImage(t,64,0,64,64);
  x.save();x.strokeStyle='rgba(60,0,6,.55)';x.lineWidth=.5;x.setLineDash([1,.7]);x.beginPath();x.moveTo(47,61);x.lineTo(50,46);x.lineTo(78,46);x.lineTo(81,61);x.stroke();x.restore();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,60,128,4)})}
function skyWrap(c){return wrapTex(c,x=>{fineWash(x,.14,7000);x.save();x.translate(64,9);x.scale(.86,.86);x.translate(-64,0);
  const g=x.createLinearGradient(0,6,0,50);g.addColorStop(0,'rgba(50,30,110,0)');g.addColorStop(.35,'rgba(110,70,175,.42)');g.addColorStop(.7,'rgba(205,95,160,.26)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(37,6,54,46);
  const R=SR(77);x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<14;i++)x.fillRect(38+R()*52,8+R()*20,.5,.5);
  for(let i=0;i<17;i++){const bx=37+i*3.2+R()*1.2,bw=2.2+R()*2.6,bh=7+R()*19;x.fillStyle=`rgb(${34+R()*30|0},${30+R()*24|0},${44+R()*30|0})`;x.fillRect(bx,54-bh,bw,bh);x.fillStyle='rgba(255,226,170,.75)';for(let k=0;k<bh/2.1;k++)for(let q=0;q<2;q++)if(R()<.4)x.fillRect(bx+.4+q*1.1,54-bh+1+k*2.1,.5,.6)}
  x.fillStyle='#4e4258';x.fillRect(51,24,4.2,30);x.fillRect(52.2,18,1.8,6);x.fillRect(52.85,12,.5,6);x.fillStyle='rgba(255,120,200,.55)';x.fillRect(51.6,25,3,1);
  x.fillStyle='#6a5546';x.fillRect(59,46,10,8);x.fillStyle='rgba(255,200,120,.8)';[60.5,63,65.5].forEach(X=>x.fillRect(X,49,1.2,2.5));
  x.fillStyle='#bcb0a0';x.beginPath();x.moveTo(60.5,46);x.lineTo(62.2,33);x.lineTo(63.4,30.5);x.lineTo(65,31);x.lineTo(66.3,34);x.lineTo(67.6,46);x.fill();x.beginPath();x.arc(63.9,29.2,1.3,0,6.3);x.fill();x.fillRect(65.6,22.5,1,9);x.fillStyle='#ffb347';x.fillRect(65.3,20.6,1.6,2);
  const o=document.createElement('canvas');o.width=128;o.height=64;const ox=o.getContext('2d');const F='900 13px "Arial Black",Impact,sans-serif';
  ox.font=F;ox.textAlign='center';ox.textBaseline='middle';ox.fillText('GHOSTS',64,14.5);for(let i=0;i<9;i++){const X=43+i*5.2+(i%3);ox.fillRect(X,18,1.6,2+((i*5)%4));ox.beginPath();ox.arc(X+.8,20.5+((i*5)%4),1,0,6.3);ox.fill()}
  x.save();x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=2;x.drawImage(o,0,0);x.restore();x.globalCompositeOperation='source-atop';
  const d=ox.getImageData(0,0,128,64).data;x.globalCompositeOperation='source-over';
  const gm=document.createElement('canvas');gm.width=128;gm.height=64;const gx=gm.getContext('2d');gx.drawImage(o,0,0);gx.globalCompositeOperation='source-in';gx.fillStyle='#78c25a';gx.fillRect(0,0,128,64);x.drawImage(gm,0,0);
  x.fillStyle='#f6fbff';for(let yy=0;yy<64;yy+=1.5)for(let xx=0;xx<128;xx+=1.5){const jx=xx+(R()-.5)*.6,jy=yy+(R()-.5)*.6,i=((jy|0)*128+(jx|0))*4+3;if(d[i]>140&&R()<.55){x.beginPath();x.arc(jx,jy,.32,0,6.3);x.fill()}}
  x.save();x.translate(64,21);x.rotate(-.1);x.font='italic 600 7.5px "Brush Script MT","Segoe Script","Lucida Handwriting",cursive';x.textAlign='center';x.fillStyle='#f4f4f4';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=1.5;x.fillText('Double Dead',0,0);x.restore();
  x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=.35;[[44,9],[57,7],[71,10],[84,8],[50,20]].forEach(([X,Y])=>{x.beginPath();x.moveTo(X-2.2,Y);x.lineTo(X+2.2,Y);x.moveTo(X,Y-2.2);x.lineTo(X,Y+2.2);x.stroke()});x.restore()})}
function desireWrap(c){return wrapTex(c,x=>{fineWash(x,.06,3000);
  const o=document.createElement('canvas');o.width=128;o.height=64;const ox=o.getContext('2d');ox.fillStyle='#fff';ox.beginPath();
  [[85,1],[80,7],[79.4,10.5],[73.6,11.6],[76,14.6],[72.6,17.6],[75,19.8],[72.8,22.2],[75.4,27.4],[80.6,32],[78.4,42],[76.4,64],[97,64],[97,1]].forEach(([X,Y],i)=>i?ox.lineTo(X,Y):ox.moveTo(X,Y));ox.closePath();ox.fill();
  ox.globalCompositeOperation='destination-out';const sh=(X,Y,rx,ry,a)=>{ox.fillStyle=`rgba(0,0,0,${a})`;ox.beginPath();ox.ellipse(X,Y,rx,ry,0,0,6.3);ox.fill()};
  sh(94,8,9,10,.95);sh(83,12,2.6,1.6,.85);sh(90,23,6,8,.75);sh(86,36,6,4,.55);sh(92,50,6,14,.45);sh(77,20,1.4,.7,.7);
  const d=ox.getImageData(0,0,128,64).data,R=SR(51),SX=-10;x.fillStyle='#f2f2ee';
  for(let yy=4;yy<64;yy+=.7)for(let xx=60;xx<97;xx+=.7){const i=((yy|0)*128+(xx|0))*4+3,v=d[i]/255;if(v>.05&&R()<v*1.05-.05+(R()-.5)*.25){x.fillRect(xx+SX,yy,.55,.55)}}
  const CX=88.5+SX;x.strokeStyle='#efefea';x.lineWidth=.55;x.beginPath();x.arc(CX,24,3.6,0,6.3);x.stroke();for(let i=0;i<22;i++){const a=i/22*6.28;x.fillRect(CX+Math.cos(a)*4.1-.2,24+Math.sin(a)*4.1-.2,.4,.4)}
  x.font='bold 4.6px "Courier New",Courier,monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#efefea';x.fillText('U',CX,24.3);
  x.font='bold 6.5px "Courier New",Courier,monospace';x.textAlign='left';x.fillText('Desire',44,43);x.fillStyle=c;for(let i=0;i<40;i++)x.fillRect(44+Math.random()*26,40+Math.random()*6,.4,.4)})}
// black tank top, worn thin: scattered rips and holes cut right through it
function tankTex(c){return tex(64,64,x=>{x.fillStyle=c;x.fillRect(0,0,64,64);wash(x,64,64,.12);const r=SR(9);
  x.strokeStyle='rgba(255,255,255,.05)';for(let i=0;i<64;i+=2){x.beginPath();x.moveTo(i,0);x.lineTo(i,64);x.stroke()}
  for(let i=0;i<70;i++){const X=r()*64,Y=10+r()*54,w=1+r()*2.4,h=1+r()*2;x.clearRect(X,Y,w,h);x.fillStyle='rgba(120,120,120,.35)';x.fillRect(X-.6,Y+h,w+1,.6)}
  for(let i=0;i<8;i++){const X=r()*64,Y=20+r()*40;x.clearRect(X,Y,3+r()*3,1.2)}},[2,1],'fabric')}
// black tee with a big green circle emblem: camo fill, a crown mark, made-up ring text
function emblemWrap(c){return wrapTex(c,x=>{fineWash(x,.06,1500);x.save();x.translate(64,26);
  x.fillStyle='#f2f1ea';x.beginPath();x.arc(0,0,15,0,6.3);x.fill();x.fillStyle='#1f6b3a';x.beginPath();x.arc(0,0,14,0,6.3);x.fill();
  x.fillStyle='#f2f1ea';x.beginPath();x.arc(0,0,9.2,0,6.3);x.fill();x.save();x.beginPath();x.arc(0,0,9,0,6.3);x.clip();const r=SR(23);
  for(let i=0;i<26;i++){x.fillStyle=['#2f8a4c','#1f6b3a','#7fbf6a','#164a2a'][i%4];x.beginPath();x.ellipse(-10+r()*20,-10+r()*20,1.5+r()*2.6,1+r()*1.8,r()*3,0,6.3);x.fill()}x.restore();
  x.fillStyle='#0d0d0d';x.beginPath();[[-5.5,3],[-6,-3.5],[-3,-.5],[0,-5],[3,-.5],[6,-3.5],[5.5,3]].forEach(([X,Y],i)=>i?x.lineTo(X,Y):x.moveTo(X,Y));x.closePath();x.fill();x.fillRect(-5.5,3.6,11,1.6);
  x.fillStyle='#f2f1ea';x.font='bold 3.1px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';
  const ring=(t,a0,sp,rad,flip)=>{[...t].forEach((ch,i)=>{const a=a0+i*sp;x.save();x.rotate(a);x.translate(0,flip?rad:-rad);if(flip)x.rotate(Math.PI);x.fillText(ch,0,0);x.restore()})};
  const t1='QUEEN CITY',t2='NIGHT SHIFT';ring(t1,-(t1.length-1)*.13/2,.13,11.6,0);ring(t2,(t2.length-1)*.13/2,-.13,11.6,1);
  x.fillText('✶',-11.6,0);x.fillText('✶',11.6,0);x.restore()})}
// black tee with a red heavy-metal style print (made-up name)
function arcadeWrap(c){return wrapTex(c,x=>{fineWash(x,.06,1500);x.save();x.translate(64,24);x.textAlign='center';x.lineJoin='round';
  const g=x.createLinearGradient(0,-9,0,2);g.addColorStop(0,'#ffd23a');g.addColorStop(1,'#e8441c');
  x.font='bold 9px Impact, Arial Black, sans-serif';x.lineWidth=2.2;x.strokeStyle='#1a1410';x.strokeText('HI SCORE',0,0);x.fillStyle=g;x.fillText('HI SCORE',0,0);
  const px=(X,Y,a,col)=>{x.fillStyle=col;a.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='#')x.fillRect(X+i*1.3,Y+j*1.3,1.3,1.3)}))};
  const inv=['..#....#..','...#..#...','..######..','.##.##.##.','##########','#.######.#','#.#....#.#','...##.##..'];
  px(-21,5,inv,'#7fd35a');px(8,5,inv,'#e8441c');x.fillStyle='#f2efe8';x.font='bold 4px monospace';x.fillText('PLAYER 1  000990',0,20);x.restore()})}
// v9.1 big-print tee: two lines of heavy red block letters across the chest (made-up words), slightly cracked like a worn print
function maxTeeWrap(c){return wrapTex(c,x=>{[32,96].forEach(X=>stitch(x,X,0,X,64,'rgba(255,255,255,.06)'));const red=CLAY?'#d9d9dc':'#c8262b';x.fillStyle=red;x.textBaseline='alphabetic';
  x.font='900 8.2px "Archivo Black","Arial Black",Arial,sans-serif';x.textAlign='center';x.save();x.translate(64,37);x.scale(1,1.3);x.fillText('ONE MORE',0,0);x.restore();
  x.textAlign='left';x.save();x.translate(48,48.5);x.scale(1,1.3);x.fillText('TAKE',0,0);x.restore();
  x.globalCompositeOperation='destination-over';x.globalCompositeOperation='source-atop';x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<260;i++){const X=40+Math.random()*48,Y=24+Math.random()*28;x.fillRect(X,Y,Math.random()*1.6,.35)}x.globalCompositeOperation='source-over'})}
function redPrintWrap(c){return wrapTex(c,x=>{fineWash(x,.05,1500);x.save();x.translate(64,26);x.textAlign='center';x.lineJoin='round';
  x.font='bold 11px Impact, Arial Black, sans-serif';x.lineWidth=2.2;x.strokeStyle='#f2efe8';x.strokeText('LOST',0,0);x.fillStyle='#c4141f';x.fillText('LOST',0,0);
  x.font='bold 9px Impact, Arial Black, sans-serif';x.lineWidth=1.8;x.strokeText('SIGNAL',0,12);x.fillStyle='#c4141f';x.fillText('SIGNAL',0,12);
  x.fillStyle='#c4141f';for(let i=0;i<14;i++){const X=-24+i*3.6;x.fillRect(X,15,.8,2+((i*7)%5))}x.restore()})}
// v9.2: heather-grey zip hoodie, the white tee under it (small made-up red bomb patch), a made-up monogram belt
function heatherWrap(c){return wrapTex(c,x=>{for(let i=0;i<9000;i++){const v=Math.random();x.fillStyle=v<.5?`rgba(255,255,255,${Math.random()*.16})`:`rgba(0,0,0,${Math.random()*.14})`;x.fillRect(Math.random()*128,Math.random()*64,.4+Math.random()*1.4,.3)}
  [32,96].forEach(X=>stitch(x,X,0,X,64,'rgba(0,0,0,.14)'))})}
function zipTeeTex(c){return tex(64,128,x=>{x.fillStyle=c;x.fillRect(0,0,64,128);for(let i=0;i<700;i++){x.fillStyle=`rgba(0,0,0,${Math.random()*.035})`;x.fillRect(Math.random()*64,Math.random()*128,.5+Math.random(),.3)}
  if(CLAY)return;x.save();x.translate(49,26);x.scale(.72,.72);x.fillStyle='#c9161f';x.beginPath();x.arc(0,1.5,5.2,0,Math.PI*2);x.fill();x.fillRect(-1.8,-5.2,3.6,2.6);
  x.strokeStyle='#2a1a12';x.lineWidth=.9;x.beginPath();x.moveTo(0,-5);x.quadraticCurveTo(1.6,-8.4,4,-8.6);x.stroke();x.fillStyle='#ffb21f';x.beginPath();x.arc(4.4,-8.8,1.3,0,Math.PI*2);x.fill();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(-1.8,-.4,1.3,0,Math.PI*2);x.fill();x.restore()},null,'fabric')}
function beltTex(){return tex(128,16,x=>{x.fillStyle=CLAY?'#9a9a9e':'#c8bc95';x.fillRect(0,0,128,16);if(CLAY)return;x.fillStyle='#7c6a45';
  for(let i=0;i<16;i++){const X=4+i*8,Y=i%2?5:11;if(i%2){x.save();x.translate(X,Y);x.rotate(Math.PI/4);x.fillRect(-1.6,-1.6,3.2,3.2);x.restore()}else{x.beginPath();x.arc(X,Y,1.9,0,Math.PI*2);x.fill();x.fillStyle='#c8bc95';x.beginPath();x.arc(X,Y,.8,0,Math.PI*2);x.fill();x.fillStyle='#7c6a45'}}
  x.fillStyle='rgba(60,45,25,.5)';x.fillRect(0,0,128,1);x.fillRect(0,15,128,1)})}
// python-style snakeskin print for the open overshirt: dark-ringed blotches on a pale scaled ground
function snakeWrap(c){let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};return wrapTex(c,x=>{
  x.strokeStyle='rgba(0,0,0,.16)';x.lineWidth=.4;for(let yy=0;yy<64;yy+=2.4)for(let xx=(yy/2.4)%2?1.6:0;xx<128;xx+=3.2){x.beginPath();x.moveTo(xx,yy+1.2);x.lineTo(xx+1.6,yy);x.lineTo(xx+3.2,yy+1.2);x.stroke()}
  for(let i=0;i<78;i++){const X=R()*128,Y=R()*64,rw=1.6+R()*3.4,rh=1.2+R()*2.3,an=R()*3;for(const o of[-128,0,128]){x.save();x.translate(X+o,Y);x.rotate(an);
    x.fillStyle='#16161a';x.beginPath();x.ellipse(0,0,rw+.9,rh+.8,0,0,7);x.fill();x.fillStyle=R()<.5?'#7d7d80':'#a4a4a6';x.beginPath();x.ellipse(0,0,rw,rh,0,0,7);x.fill();
    x.fillStyle='rgba(20,20,24,.55)';for(let k=0;k<3;k++){x.beginPath();x.arc((R()-.5)*rw,(R()-.5)*rh,.6+R()*.8,0,7);x.fill()}x.restore()}}
  for(let i=0;i<70;i++){const X=R()*128,Y=R()*64;x.fillStyle='rgba(20,20,24,.5)';x.fillRect(X,Y,1+R()*1.5,.8)}})}
// original tote print: small chevrons and dots, no letters or marks
function toteTex(c){return tex(64,64,x=>{x.fillStyle=c;x.fillRect(0,0,64,64);x.strokeStyle=shade(c,-.45);x.lineWidth=1.1;
  for(let y=0;y<64;y+=8)for(let X=(y/8)%2?4:0;X<64;X+=8){x.beginPath();x.moveTo(X,y+5);x.lineTo(X+2.5,y+2);x.lineTo(X+5,y+5);x.stroke()}
  x.fillStyle=shade(c,.35);for(let y=4;y<64;y+=8)for(let X=(y/8|0)%2?0:4;X<64;X+=8)x.fillRect(X+1.5,y+1.5,1.2,1.2)},[3,3],'fabric')}
function plainWrap(c,sl){return wrapTex(c,x=>{if(sl)return;[32,96].forEach(X=>stitch(x,X,0,X,64,'rgba(0,0,0,.25)'));stitch(x,0,60,128,60,'rgba(0,0,0,.22)')})}
function shoeTex(c,s){const lt=new THREE.Color(c).getHSL({}).l>.5;return tex(64,32,x=>{x.fillStyle=c;x.fillRect(0,0,64,32);const ln=lt?'rgba(0,0,0,.28)':'rgba(255,255,255,.18)';
  x.fillStyle=lt?'rgba(0,0,0,.06)':'rgba(255,255,255,.05)';x.fillRect(0,0,64,6);x.fillRect(0,26,64,6);
  stitch(x,0,6,64,6,ln);stitch(x,0,26,64,26,ln);
  [[10,22],[42,54]].forEach(([a,b])=>{x.strokeStyle=ln;x.lineWidth=.6;x.beginPath();x.moveTo(a,8);x.quadraticCurveTo((a+b)/2,20,b,9);x.stroke();stitch(x,a,10,b,11,ln)});
  x.fillStyle=ln;for(let i=0;i<10;i++)for(let k=0;k<3;k++)x.fillRect(28+k*3,4+i*.6+((i%2)*1.5),.6,.6);
  if(s==='runner'){x.fillStyle='#b0001a';x.fillRect(12,12,10,3);x.fillRect(44,12,10,3)}},null,'fabric')}
function rad(x,cx,cy,r,c){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}
function star5(x,cx,cy,r,c){x.fillStyle=c;x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath();x.fill()}
// paint straight onto the head in head units: x across the face (arc length at RF), y up from the chin
function faceSpace(x,w,h){x.translate(w/2,h);x.scale(w/(2*Math.PI*RF),-h/HTOP)}
function balaWrapHD(c){return tex(256,128,x=>{x.fillStyle=c;x.fillRect(0,0,256,128);
  for(let i=0;i<256;i+=1.6){x.fillStyle=(i/1.6|0)%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.18)';x.fillRect(i,0,.8,128)}
  for(let i=0;i<1200;i++){x.fillStyle='rgba(255,255,255,.04)';x.fillRect(Math.random()*256,Math.random()*128,.6,.4)}
  x.save();faceSpace(x,256,128);
  const slot=()=>{x.beginPath();x.moveTo(-.09,.15);x.quadraticCurveTo(0,.168,.09,.15);x.quadraticCurveTo(.098,.14,.09,.128);x.quadraticCurveTo(0,.118,-.09,.128);x.quadraticCurveTo(-.098,.14,-.09,.15);x.closePath()};
  x.lineWidth=.006;x.strokeStyle='rgba(0,0,0,.45)';slot();x.stroke();x.lineWidth=.0025;x.strokeStyle='rgba(255,255,255,.08)';slot();x.stroke();
  x.globalCompositeOperation='destination-out';x.fillStyle='#000';slot();x.fill();x.restore()})}
// the painted face: brows, lid creases, lash lines, lips, folds and ink, laid over the sculpted features
function headPaint(L){const fem=L.body==='f',sk=L.skin,W=HD?256:128,Hh=HD?128:64;return tex(W,Hh,x=>{
  x.fillStyle=sk;x.fillRect(0,0,W,Hh);
  let g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(0,0,0,.2)');g.addColorStop(.3,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.2)');x.fillStyle=g;x.fillRect(0,0,W,Hh);
  g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'rgba(0,0,0,.08)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(.9,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.32)');x.fillStyle=g;x.fillRect(0,0,W,Hh);
  if(HD)for(let i=0;i<W*Hh/8;i++){x.fillStyle=Math.random()<.5?'rgba(255,230,220,.035)':'rgba(60,20,10,.04)';x.fillRect(Math.random()*W,Math.random()*Hh,.5,.5)}
  x.save();faceSpace(x,W,Hh);
  const R=(cx,cy,r,c)=>rad(x,cx,cy,r,c),dk=a=>`rgba(40,12,8,${a})`,lt=a=>`rgba(255,240,228,${a})`,ink='rgba(8,3,3,.92)';
  const path=(pts,close)=>{x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)x.quadraticCurveTo(p[0],p[1],p[2],p[3]);else x.lineTo(p[0],p[1])}if(close)x.closePath()};
  const fill=(pts,c)=>{x.fillStyle=c;path(pts,1);x.fill()},line=(pts,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';path(pts);x.stroke()};
  const [EX,EY]=FX.eye,ML=FX.mouth,MW=FX.mw*(fem?1.04:1);
  // form shading
  R(0,.215,.07,lt(.08));R(0,.11,.05,lt(.05));R(0,.028,.03,lt(.05));
  for(const s of[-1,1]){R(s*EX,EY+.004,.036,dk(.2));R(s*.085,.085,.04,dk(fem?.05:.1));R(s*.026,.115,.018,dk(.14));R(s*.07,.11,.02,lt(.07));
    if(fem)R(s*.066,.094,.022,'rgba(225,95,110,.14)');
    line([[s*.034,.086],[s*.05,.073,s*.054,.05]],.0024,dk(.2));
    line([[s*.031,.126],[s*EX,.119,s*.07,.127]],.0016,dk(.16))}
  line([[-.02,FX.chinC+.001],[0,FX.chinC-.004,.02,FX.chinC+.001]],.0024,dk(.24));
  line([[-.006,.083],[-.0065,FX.lipT+.001]],.0016,dk(.12));line([[.006,.083],[.0065,FX.lipT+.001]],.0016,dk(.12));
  // brows: heavy and low on A, groomed arch on B
  const blB=L.brows==='bleach',bc=blB?'rgba(232,214,184,.5)':fem?'#1c100b':'#130a07';
  for(const s of[-1,1]){
    if(fem)fill([[s*.019,.16],[s*.036,.168,s*.06,.177],[s*.072,.176],[s*.084,.167],[s*.07,.17,s*.058,.17],[s*.036,.163,s*.02,.155]],bc);
    else if(L.brows==='flat')fill([[s*.019,.162],[s*.034,.172,s*.058,.174],[s*.082,.171],[s*.086,.163],[s*.058,.164,s*.034,.162],[s*.021,.154]],bc);
    else fill([[s*.019,.157],[s*.034,.168,s*.058,.173],[s*.082,.171],[s*.085,.163],[s*.058,.164,s*.034,.161],[s*.022,.15]],bc);
    if(HD){x.strokeStyle=blB?'rgba(246,236,214,.75)':'rgba(18,9,6,.55)';x.lineWidth=.0007;for(let i=0;i<26;i++){const t=i/25,X=s*lerp(.02,.082,t),Y=lerp(fem?.158:.155,fem?.17:.165,Math.sin(t*2.4)/.68*.5);x.beginPath();x.moveTo(X,Y);x.lineTo(X+s*.005,Y+.006);x.stroke()}}
    if(L.face==='slit'){line([[s*.055,.157],[s*.058,.177]],.0028,sk);line([[s*.062,.157],[s*.065,.176]],.0028,sk)}}
  // smoky shadow: a soft dark wash over the lid and under the eye, pulled out at the corner
  if(L.lash==='smoky')for(const s of[-1,1]){R(s*EX,EY+.008,.046,'rgba(30,12,12,.55)');R(s*(EX+.008),EY+.013,.032,'rgba(22,8,8,.5)');R(s*EX,EY-.012,.028,'rgba(30,12,12,.34)')}
  // eyes: lid crease, lash line, lower lid (the sculpted eyeballs sit inside)
  for(const s of[-1,1]){const ex=s*EX,ey=EY,iw=.03;
    if(!HD){fill([[s*(EX-iw),ey],[ex,ey+.017,s*(EX+iw),ey+.001],[ex,ey-.013,s*(EX-iw),ey]],'#ece6dc');x.fillStyle='#2a1a10';x.beginPath();x.arc(ex,ey+.001,.009,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.arc(ex,ey+.001,.0042,0,7);x.fill();x.fillStyle='#fff';x.fillRect(ex+.002,ey+.003,.003,.003)}
    line([[s*(EX-iw-.001),ey+.001],[ex,ey+.021,s*(EX+iw+.001),ey+.003]],fem?.0048:.003,ink);
    line([[s*(EX-iw+.002),ey+.009],[ex,ey+.026,s*(EX+iw-.001),ey+.011]],.0016,dk(.38));
    line([[s*(EX-iw+.002),ey-.003],[ex,ey-.015,s*(EX+iw-.002),ey-.001]],.0015,dk(.32));
    if(fem){line([[s*(EX+iw-.002),ey+.004],[s*(EX+iw+.008),ey+.009],[s*(EX+iw+.016),ey+.017]],.004,ink);if(!HD)for(let i=0;i<7;i++){const t=i/6,X=s*lerp(EX-iw+.006,EX+iw-.002,t),Y=ey-.012+Math.sin(t*3)*.002;line([[X,Y],[X+s*.002,Y-.006]],.0011,'rgba(8,3,3,.85)')}}}
  if(L.lash==='mega')for(const s of[-1,1]){const ex=s*EX,ey=EY,iw=.03;line([[s*(EX-iw-.002),ey+.002],[ex,ey+.023,s*(EX+iw+.004),ey+.006],[s*(EX+iw+.018),ey+.014]],.0055,ink);
    const spike=(X,Y,dx,dy,w)=>fill([[X-w,Y],[X+dx,Y+dy],[X+w,Y]],ink);
    for(let i=0;i<8;i++){const t=(i+.5)/8,X=s*lerp(EX-iw+.003,EX+iw-.002,t),Y=(1-t)*(1-t)*-.003+2*t*(1-t)*-.015+t*t*-.001+ey+.0005,Ln=(.008+.006*Math.sin(t*3.1))*(i%2?.75:1);spike(X,Y,s*(t-.35)*.007,-Ln,.0016)}
    for(let i=0;i<11;i++){const t=i/10,X=s*lerp(EX-iw+.002,EX+iw+.006,t),Y=(1-t)*(1-t)*.001+2*t*(1-t)*.021+t*t*.003+ey+.001,Ln=(.006+.009*t)*(i%3===1?.65:1);spike(X,Y,s*(t-.25)*.012,Ln,.0019)}}
  // lips: wide and full, cupid's bow, slightly down-turned corners
  const up=fem?'#8a3142':shade(sk,-.22),lo=fem?'#a23d4d':shade(sk,-.13),T=FX.lipT+(fem?.004:0),B=FX.lipB-(fem?.006:0);
  fill([[-MW,ML-.001],[-.03,ML+.006,-.012,T],[-.005,T+.001,0,T-.003],[.005,T+.001,.012,T],[.03,ML+.006,MW,ML-.001],[0,ML-.0005,-MW,ML-.001]],up);
  fill([[-MW+.002,ML-.002],[-.024,B-.001,0,B-.002],[.024,B-.001,MW-.002,ML-.002],[0,ML-.002,-MW+.002,ML-.002]],lo);
  x.fillStyle=lt(fem?.32:.14);x.beginPath();x.ellipse(.004,(ML+B)/2-.002,.014,.003,0,0,7);x.fill();
  line([[-MW,ML-.0015],[-.02,ML+.0005,0,ML+.001],[.02,ML+.0005,MW,ML-.0015]],.0019,'rgba(25,6,6,.85)');
  if(L.grill==='braces'){x.fillStyle='#f3efe6';x.fillRect(-.024,ML-.0036,.048,.0066);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<8;i++)x.fillRect(-.0215+i*.0061+.0025,ML-.0036,.0006,.0066);x.fillStyle='#8f969e';x.fillRect(-.024,ML-.0006,.048,.0009);for(let i=0;i<8;i++)x.fillRect(-.0222+i*.0061,ML-.0016,.0024,.0024)}
  else if(L.grill&&L.grill!=='none'){const gc=L.grill==='ice'?'#eaf8ff':L.grill==='ruby'?'#c8162c':'#f2c94c';x.fillStyle=gc;x.fillRect(-.022,ML-.0035,.044,.006);x.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<7;i++)x.fillRect(-.019+i*.0062,ML-.0035,.0008,.006);if(L.grill==='ice'){x.fillStyle='#fff';for(let i=0;i<7;i++)x.fillRect(-.02+i*.0062,ML+.0005,.0015,.0015)}}
  // facial hair: stubble speckle over the jaw, a mustache joined at the corners to a chin goatee, or a full beard
  if(L.beard&&L.beard!=='none'&&L.hat!=='balaclava'){const bcol=new THREE.Color(L.beardCol||L.hairCol||'#120c08'),bA=a=>`rgba(${Math.round(bcol.r*255)},${Math.round(bcol.g*255)},${Math.round(bcol.b*255)},${a})`;
    const lip=(X,Y)=>Math.abs(X)<MW+.004&&Y>B-.005&&Y<T+.003;
    const jaw=(X,Y)=>{const w=lerp(.045,.1,sst(0,.09,Y));if(Math.abs(X)>w)return false;if(Y>ML+.004){const k=(Y-ML)/(.125-ML);return Math.abs(X)>lerp(.05,.088,k)||(Math.abs(X)<MW+.006&&Y<T+.012)}return true};
    const hairy=(pts,a,n)=>{fill(pts,bA(a));if(!HD)return;x.save();path(pts,1);x.clip();x.lineWidth=.0008;for(let i=0;i<n;i++){const X=(Math.random()*2-1)*.1,Y=Math.random()*.135;x.strokeStyle=bA(.45+Math.random()*.45);x.beginPath();x.moveTo(X,Y);x.lineTo(X+(Math.random()-.5)*.002,Y-.0035-Math.random()*.003);x.stroke()}x.restore()};
    for(let i=0,n=L.beard==='stache'?0:HD?2600:700;i<n;i++){const X=(Math.random()*2-1)*.1,Y=Math.random()*.13;if(!jaw(X,Y)||lip(X,Y))continue;x.fillStyle=bA((L.beard==='stubble'?.5:.32)*(.5+Math.random()*.5));x.fillRect(X,Y,.0016,.0016)}
    if(L.beard==='goatee'||L.beard==='full'){
      hairy([[-MW-.004,ML-.003],[-MW+.002,T+.003],[-.02,T+.01],[0,T+.008],[.02,T+.01],[MW-.002,T+.003],[MW+.004,ML-.003],[MW-.003,T-.001],[.012,T+.003],[0,T+.002],[-.012,T+.003],[-MW+.003,T-.001]],.82,500);
      hairy([[-MW-.004,ML-.002],[-.044,.036],[-.038,.017],[-.02,.009],[0,.007],[.02,.009],[.038,.017],[.044,.036],[MW+.004,ML-.002],[MW-.001,ML-.004],[.03,B-.004],[.008,B-.006],[0,B-.007],[-.008,B-.006],[-.03,B-.004],[-MW+.001,ML-.004]],.78,900)}
    if(L.beard==='stache'){hairy([[-MW+.001,ML+.0005],[-MW+.004,T+.002],[-.02,T+.0075],[0,T+.0065],[.02,T+.0075],[MW-.004,T+.002],[MW-.001,ML+.0005],[MW-.006,T-.0005],[.012,T+.0025],[0,T+.002],[-.012,T+.0025],[-MW+.006,T-.0005]],.6,260);hairy([[-.009,B-.006],[.009,B-.006],[.006,.02],[-.006,.02]],.3,60)}
    if(L.beard==='full')hairy([[-.1,.128],[-.092,.13],[-.085,.09],[-MW-.008,ML-.004],[-.036,.03],[0,.008],[.036,.03],[MW+.008,ML-.004],[.085,.09],[.092,.13],[.1,.128],[.098,.06],[.07,.012],[0,.001],[-.07,.012],[-.098,.06]],.8,1400)}
  // ink
  const st=(cx,cy,r)=>{x.save();x.translate(cx,cy);x.scale(1,-1);star5(x,0,0,r,ink);x.restore()};
  if(L.face==='stars'){st(-.072,.1,.0065);st(.072,.1,.0065);st(-.06,.218,.0055)}
  if(L.face==='tear')fill([[.058,.117],[.062,.109,.058,.106],[.054,.109,.058,.117]],ink);
  if(L.face==='script'){x.save();x.translate(0,.205);x.scale(.0011,-.0011);x.fillStyle=ink;x.font='italic 15px "UnifrakturMaguntia",serif';x.textAlign='center';x.fillText('lost soul',0,0);x.restore()}
  if(L.face==='cross'){x.fillStyle=ink;x.fillRect(-.064,.104,.0028,.014);x.fillRect(-.068,.113,.011,.0028)}
  x.restore();if(L.clay){x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,W,Hh);x.globalCompositeOperation='source-over'}})}
let EDGES=true;try{EDGES=localStorage.getItem('undaground.edges')!=='0'}catch(e){}
const EDGE_M=patch(new THREE.LineBasicMaterial({color:0x000000,transparent:true,opacity:.55}));EDGE_M.userData.keep=1;
function edgeify(g){if(!EDGES||HD)return g;const ms=[];g.traverse(m=>{if(m.isMesh&&!m.userData.noEdge)ms.push(m)});ms.forEach(m=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,24),EDGE_M);e.userData.edge=1;m.add(e)});return g}
// wrap textures: the front of a torso cylinder is the middle half of the texture
function wrapTex(c,fn){return tex(128,64,x=>{x.fillStyle=c;x.fillRect(0,0,128,64);fn(x)},null,'fabric')}
function wash(x,w,h,a){for(let i=0;i<w*h/6;i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${Math.random()*a})`;x.fillRect(Math.random()*w|0,Math.random()*h|0,1+(Math.random()*3|0),1)}}
function splat(x,cx,cy,c,n){x.fillStyle=c;for(let i=0;i<n;i++){const a=Math.random()*6.3,r=Math.random()*Math.random()*9;x.fillRect(cx+Math.cos(a)*r|0,cy+Math.sin(a)*r|0,1+(Math.random()<.2),1)}}
function zipper(x){x.fillStyle='#8a8e94';x.fillRect(63,4,2,60);x.fillStyle='#c9ccd1';for(let y=5;y<63;y+=2)x.fillRect(63,y,1,1);x.fillRect(62,6,4,3)}
function collageWrap(c){return wrapTex(c,x=>{wash(x,128,64,.18);
  // left front: b/w press-photo collage
  x.fillStyle='#d9d4c8';x.fillRect(36,8,27,40);x.fillStyle='#2a2826';x.fillRect(38,10,10,12);x.fillRect(50,12,11,7);x.fillStyle='#8a8478';x.fillRect(40,12,6,8);x.fillRect(51,21,9,9);
  x.fillStyle='#b0001a';x.font='bold 5px sans-serif';x.fillText('LIVE',50,34);x.fillStyle='#111';x.font='7px serif';x.fillText('ruled',38,40);x.fillText('the',40,46);x.fillText('world',38,52);
  // right front: purple-tinted portrait (abstract)
  const g=x.createLinearGradient(65,6,93,40);g.addColorStop(0,'#cfc7ea');g.addColorStop(1,'#5a4fa0');x.fillStyle=g;x.fillRect(65,6,28,34);
  x.fillStyle='#2a2150';x.beginPath();x.ellipse(80,18,8,11,0,0,7);x.fill();x.fillStyle='#9d92d6';x.beginPath();x.ellipse(81,21,5,8,0,0,7);x.fill();x.fillStyle='#e8e4ff';x.fillRect(86,26,2,3);
  // varsity 14
  x.font='bold 15px sans-serif';x.fillStyle='#111';x.fillText('14',74,58);x.fillStyle='#e8c21a';x.fillText('14',73,57);
  x.fillStyle='#16161a';x.fillRect(36,48,27,14);
  splat(x,58,42,'#f2f0ea',40);splat(x,88,48,'#f2f0ea',30);splat(x,44,24,'#0b0b0b',25);
  // back panel graphic
  x.fillStyle='#1d1b2c';x.fillRect(4,10,26,30);x.fillStyle='#6a5fb0';x.fillRect(6,12,22,26);x.fillStyle='#b0001a';x.font='bold 9px sans-serif';x.fillText('VOID',5,52);x.fillStyle='#d9d4c8';x.fillRect(100,14,22,28);x.fillStyle='#2a2826';x.fillRect(103,17,16,10);
  // distressing
  x.fillStyle='rgba(0,0,0,.6)';for(let i=0;i<6;i++)x.fillRect(Math.random()*128|0,56+Math.random()*7|0,3,1);x.fillRect(44,30,4,1);zipper(x)})}
function rhinestoneWrap(c){return wrapTex(c,x=>{const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.5,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=g;x.fillRect(0,0,128,64);wash(x,128,64,.15);
  const arc=(t,cy,size,curve)=>{x.font=`900 ${size}px "Barlow Condensed",Impact,sans-serif`;x.textAlign='center';const n=t.length,sp=size*.62;for(let i=0;i<n;i++){const dx=(i-(n-1)/2)*sp,y=cy+curve*(dx*dx)/400;x.fillStyle='#0b0b0b';x.fillText(t[i],64+dx+1,y+1);x.fillStyle='#eeeae2';x.fillText(t[i],64+dx,y);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(64+dx-2,y-3,3,1)}};
  arc('LOST',24,15,1);arc('DREAMS',52,14,-.5);
  x.font='bold 9px serif';x.textAlign='center';x.fillStyle='#0b0b0b';x.fillText('66',64,36);x.strokeStyle='#888';x.strokeRect(57,28,14,10);
  for(let i=0;i<520;i++){const edge=Math.random()<.6,xx=edge?(Math.random()<.5?Math.random()*40:88+Math.random()*40):Math.random()*128,yy=Math.random()*64;x.fillStyle=Math.random()<.15?'#ffd7f0':'#ffffff';x.globalAlpha=.4+Math.random()*.6;x.fillRect(xx|0,yy|0,1,1)}x.globalAlpha=1;
  x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<40;i++)x.fillRect(4+i*3%120,2,1,1);zipper(x)})}
function sleeveTex(k,c){return tex(32,32,x=>{x.fillStyle=c;x.fillRect(0,0,32,32);wash(x,32,32,.2);
  if(k==='collage'){x.fillStyle='#d9d4c8';x.fillRect(10,8,13,13);x.fillStyle='#2a2826';x.fillRect(12,10,9,7);x.fillStyle='#b0001a';x.fillRect(4,24,6,2);x.fillStyle='#5a4fa0';x.fillRect(22,2,8,5)}
  else for(let i=0;i<70;i++){x.fillStyle='#fff';x.globalAlpha=.3+Math.random()*.7;x.fillRect(Math.random()*32|0,Math.random()*32|0,1,1)}x.globalAlpha=1},null,'fabric')}
// seeded random for stable procedural prints
const SR=seed=>{let z=seed%2147483647||1;return ()=>{z=(z*16807)%2147483647;return z/2147483647}};
// tree-bark camo: khaki ground, bark trunks, twigs and leaf litter, tinted toward the chosen colour
function camoTex(c,seed,rp){const R=SR(seed||4242);return tex(64,64,x=>{const base=new THREE.Color('#6e6748').lerp(new THREE.Color(c),.22);x.fillStyle='#'+base.getHexString();x.fillRect(0,0,64,64);
  for(let i=0;i<4;i++){let X=R()*64;const w=3+R()*4;for(let y=-4;y<68;y+=4){const nx=X+(R()-.5)*2.2;x.fillStyle='#3d3022';x.fillRect(nx-w/2,y,w,4.5);x.fillStyle='rgba(170,156,118,.5)';x.fillRect(nx-w/2,y,1,4.5);x.fillStyle='rgba(30,22,14,.5)';for(let k=0;k<2;k++)x.fillRect(nx-w/2+R()*w,y+R()*4,R()*2+.6,.7);X=nx}}
  x.lineCap='round';for(let i=0;i<14;i++){x.strokeStyle=R()<.5?'#3a3025':'#5e4c38';x.lineWidth=.6+R()*1.2;x.beginPath();let X=R()*64,Y=R()*64;x.moveTo(X,Y);for(let k=0;k<3;k++){X+=(R()-.5)*16;Y+=R()*10-2;x.lineTo(X,Y)}x.stroke()}
  const LC=['#55603a','#3b4526','#8f855c','#2b241a','#6b5a3c','#a99d74','#2f3a22'];for(let i=0;i<120;i++){x.save();x.translate(R()*64,R()*64);x.rotate(R()*6.3);x.fillStyle=LC[Math.floor(R()*LC.length)];x.beginPath();x.ellipse(0,0,1.2+R()*2.2,.6+R()*.9,0,0,7);x.fill();x.restore()}},rp||null,'fabric')}
function camoWrap(c){const t=camoTex(c,777).image;return wrapTex(c,x=>{x.drawImage(t,0,0,64,64);x.drawImage(t,64,0,64,64);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,61,128,3)})}
// trompe-l'oeil denim jacket printed on a stretch long-sleeve: faded wash, yoke, chest pockets, placket buttons
function denimPrintWrap(c){const R=SR(9001);return wrapTex(c,x=>{twill(x,128,64,.18);
  for(let i=0;i<26;i++){const g=x.createRadialGradient(0,0,0,0,0,6+R()*12),X=R()*128,Y=R()*64;g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');x.save();x.translate(X,Y);x.scale(1,.6+R());x.fillStyle=g;x.fillRect(-20,-20,40,40);x.restore()}
  for(let i=0;i<40;i++){x.fillStyle='rgba(20,24,70,.16)';x.fillRect(R()*128,R()*64,.8+R()*1.4,3+R()*9)}
  const th='rgba(222,170,96,.8)',btn=(X,Y)=>{x.fillStyle='#3a2c22';x.beginPath();x.arc(X,Y,2.3,0,7);x.fill();x.fillStyle='#b8925e';x.beginPath();x.arc(X,Y,1.6,0,7);x.fill()};
  stitch(x,40,11,88,11,th);stitch(x,40,12.4,88,12.4,th);stitch(x,62,0,62,64,th);stitch(x,66,0,66,64,th);
  for(const s of[-1,1]){const x0=64+s*8,x1=64+s*26,L=Math.min(x0,x1),Rr=Math.max(x0,x1);x.strokeStyle='rgba(20,24,70,.35)';x.lineWidth=.6;x.strokeRect(L,15,Rr-L,13);stitch(x,L+1,16,Rr-1,16,th);stitch(x,L+1,27,Rr-1,27,th);stitch(x,L+1,16,L+1,27,th);stitch(x,Rr-1,16,Rr-1,27,th);
    x.fillStyle='rgba(20,24,70,.22)';x.beginPath();x.moveTo(L,15);x.lineTo(Rr,15);x.lineTo(Rr,19);x.lineTo((L+Rr)/2,22);x.lineTo(L,19);x.closePath();x.fill();btn((L+Rr)/2,20.5);
    stitch(x,64+s*30,40,64+s*30,64,th)}
  [6,24,38,52].forEach(Y=>btn(64,Y));x.fillStyle='rgba(20,24,70,.3)';x.fillRect(0,0,128,2.4);stitch(x,0,59,128,59,th)})}
function denimPrintSleeve(c){const R=SR(313);return wrapTex(c,x=>{twill(x,128,64,.18);for(let i=0;i<16;i++){const g=x.createRadialGradient(0,0,0,0,0,5+R()*10);g.addColorStop(0,'rgba(255,255,255,.32)');g.addColorStop(1,'rgba(255,255,255,0)');x.save();x.translate(R()*128,R()*64);x.fillStyle=g;x.fillRect(-16,-16,32,32);x.restore()}
  const th='rgba(222,170,96,.8)';stitch(x,0,30,128,30,'rgba(20,24,70,.3)');stitch(x,0,56,128,56,th);stitch(x,0,59,128,59,th);x.fillStyle='rgba(20,24,70,.18)';x.fillRect(0,56,128,8);x.fillStyle='#b8925e';x.beginPath();x.arc(64,60,1.6,0,7);x.fill()})}
// neck piece: a portrait in a halo of wings with a script line above
function neckTatTex(sk){return tex(64,64,x=>{x.fillStyle=sk;x.fillRect(0,0,64,64);const ink='rgba(16,9,7,.78)',sh='rgba(16,9,7,.42)';x.strokeStyle=ink;x.lineWidth=.8;x.lineCap='round';x.lineJoin='round';
  const cx=32,cy=40;x.fillStyle=sh;x.beginPath();x.arc(cx,cy,11,0,7);x.fill();
  for(let k=0;k<7;k++){const r=11-k*1.5,a0=k*.9;x.beginPath();x.arc(cx+Math.cos(a0)*k*.25,cy+Math.sin(a0)*k*.25,r,a0,a0+4.4);x.stroke()}
  x.fillStyle=ink;x.beginPath();x.arc(cx,cy,2.2,0,7);x.fill();
  for(const s of[-1,1]){x.fillStyle=sh;x.beginPath();x.moveTo(cx+s*10,cy+3);x.quadraticCurveTo(cx+s*20,cy-4,cx+s*24,cy+6);x.quadraticCurveTo(cx+s*17,cy+10,cx+s*10,cy+3);x.fill();x.stroke();x.beginPath();x.moveTo(cx+s*11,cy+3.5);x.lineTo(cx+s*22,cy+5);x.stroke()}
  x.beginPath();x.moveTo(cx,cy+11);x.quadraticCurveTo(cx+3,cy+17,cx-1,cy+24);x.stroke();
  x.lineWidth=1.1;x.beginPath();let X=17;x.moveTo(X,22);while(X<47){X+=.8;x.lineTo(X,22-Math.abs(Math.sin(X*.9))*3.2)}x.stroke();x.lineWidth=.7;x.beginPath();x.moveTo(17,25);x.lineTo(47,25);x.stroke()})}
// arm ink: seeded so a character keeps the same tattoos every rebuild; dark ink sitting in the skin, not on top of it
function tatTex(sk,seed,dens,part){let z=(seed>0?7919:104729)+(part==='up'?31337:0);const R=()=>{z=(z*16807)%2147483647;return z/2147483647};
  return tex(64,64,x=>{x.fillStyle=sk;x.fillRect(0,0,64,64);const ink='rgba(14,7,6,.6)',ink2='rgba(14,7,6,.34)';x.strokeStyle=ink;x.fillStyle=ink;x.lineCap='round';x.lineJoin='round';
    const n=Math.round(15*dens);
    for(let i=0;i<n;i++){const cx=R()*64,cy=6+R()*52,t=R(),sz=4+R()*5;x.save();x.translate(cx,cy);x.rotate((R()-.5)*1.1);x.lineWidth=.9;
      if(t<.18){x.beginPath();for(let a=0;a<13;a+=.35){const r=a*.36;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke();x.beginPath();x.moveTo(0,sz);x.quadraticCurveTo(2,sz*1.6,0,sz*2.2);x.stroke();x.beginPath();x.ellipse(2.4,sz*1.5,1.8,.9,.5,0,7);x.fill()}
      else if(t<.32)star5(x,0,0,sz*.75,ink);
      else if(t<.48){x.lineWidth=.75;x.beginPath();let X=-sz*1.7;x.moveTo(X,0);while(X<sz*1.7){X+=1.1;x.lineTo(X,Math.sin(X*1.9)*1.5+(R()-.5)*.8)}x.stroke();x.beginPath();x.moveTo(-sz*1.7,2.6);x.lineTo(sz*1.2,2.6);x.lineWidth=.4;x.stroke()}
      else if(t<.6){x.fillRect(-.8,-sz*.85,1.6,sz*1.7);x.fillRect(-sz*.5,-sz*.4,sz,1.6)}
      else if(t<.72){x.fillStyle=ink2;for(let j=0;j<4;j++){x.beginPath();x.arc((j-1.5)*sz*.5,(R()-.5)*2.4,sz*.5,0,7);x.fill()}}
      else if(t<.86){x.font=`bold ${Math.round(sz*1.5)}px serif`;x.textAlign='center';x.fillText(['7','B','$','XO','IV','9','M'][Math.floor(R()*7)],0,sz*.5)}
      else{x.beginPath();x.arc(0,0,sz*.7,0,7);x.stroke();x.fillRect(-sz*.32,-sz*.18,sz*.22,sz*.22);x.fillRect(sz*.1,-sz*.18,sz*.22,sz*.22);x.fillRect(-sz*.25,sz*.25,sz*.5,.8)}
      x.restore()}
    if(dens>=1){x.fillStyle=ink2;for(let i=0;i<240;i++)x.fillRect(R()*64,R()*64,.7,.7)}})}
function teeWrap(k,c){const t=teeTex(k,c).image;return wrapTex(c,x=>{x.drawImage(t,40,4,48,48)})}
const TM=(map,o)=>HD?std({map},o):patch(new THREE.MeshPhongMaterial(Object.assign({map,flatShading:true,shininess:4,specular:0x0a0a0a},noUD(o)||{})));
// ---------- face: modelled nose, C-shaped ears, eyeballs with lids (they blink), lashes ----------
const EYEM={};function eyeMats(){if(EYEM.s)return EYEM;EYEM.s=M('#efe9e2',{shininess:100,specular:0x555555,det:0});EYEM.p=M('#030202',{shininess:150,specular:0xffffff,det:0});EYEM.c=new THREE.MeshBasicMaterial({color:0xffffff});Object.values(EYEM).forEach(m=>m.userData.keep=1);return EYEM}
function faceK(H,L,skin,u){const fem=L.body==='f',mk=L.hat==='balaclava',ns=fem?.9:1,pm=mk?.3:1;
  const nz=y=>hPt(0,y,0,fem,true)[2];
  // broad nose with a rounded tip: bridge between the eyes down to the nostrils
  const NR=[[.08,.012,.004],[.083,.018,.012],[.087,.021,.019],[.093,.021,.022],[.1,.018,.02],[.108,.015,.013],[.118,.014,.007],[.13,.0135,.003],[.142,.013,.001],[.152,.012,-.001]];
  SM(H,loftG(NR.map(([y,w,p])=>{p*=pm*ns;return RG(y,w*ns,p*.5+.006,.008,{z:nz(y)+p*.5-.006,p:2})}),12,{cap0:1,cap1:1,wc:2}),skin);
  for(const sx of[-1,1]){const wy=.088,wz=nz(wy);add(H,SPH(.0115*ns,8,6),skin,sx*.021*ns,wy,wz-.001*pm).scale.set(1.15,.85,.62);
    if(!mk)add(H,SPH(.0052,6,4),M(shade(L.skin,-.62),{det:0}),sx*.0105*ns,.0815,wz+.009*ns).scale.set(1.4,.4,1.1)}
  // big C-shaped ears, sticking out like on the sheet
  const hidden=mk||L.hat==='hood'||['bob','curtain','braids','dreads'].includes(L.hair);
  if(!hidden)for(const sx of[-1,1]){const p=hPt(sx*1.62,.128,-.006,fem,true),e=new THREE.Group();e.position.set(p[0],p[1],p[2]);e.rotation.y=sx*(Math.PI/2-.55);e.scale.set(sx>0?-1:1,1.3,1);H.add(e);
    const hx=add(e,new THREE.TorusGeometry(.026,.007,HD?6:4,HD?16:7,Math.PI*1.5),skin,0,0,.004);hx.rotation.z=.25*Math.PI-.3;
    add(e,SPH(.023,7,5),skin,-.002,0,-.002).scale.set(1,1,.32);add(e,SPH(.013,6,4),M(shade(L.skin,-.28),{det:0}),.002,.002,.003).scale.set(.85,1.15,.3);add(e,SPH(.0105,6,4),skin,.004,-.028,.001).scale.set(1,1,.6);
    if(L.ears==='studs'){const st=add(e,SPH(.0058,HD?10:5,HD?8:4),M(CLAY?'#b4b4b8':'#f2fbff',{shininess:160,specular:0xffffff,emissive:CLAY?0:0x26323c,det:0}),.004,-.029,.0075);st.scale.set(1,1/1.3,.7)}
    if(L.ears==='hoops'){const hp=add(e,new THREE.TorusGeometry(.011,.0016,6,HD?18:8),M(CLAY?'#b4b4b8':'#d9dde3',{shininess:140,specular:0xffffff,det:0}),.004,-.04,.004);hp.rotation.y=Math.PI/2;hp.scale.set(1,1/1.3,1)}}
  const mt=M('#dfe3e8',{shininess:150,specular:0xffffff,det:0}),at=(x,y,d)=>hPt(fA(x),y,d,fem,true);
  if(L.pierce==='lip'||L.pierce==='multi'){const q=at(-.014,.052,.004);add(H,new THREE.TorusGeometry(.0068,.0017,6,14),mt,q[0],q[1]-.004,q[2]).rotation.y=fA(-.014)}
  if(L.pierce==='nose'||L.pierce==='multi')add(H,SPH(.003,6,4),mt,.024*ns,.09,nz(.09)+.012*pm);
  if(L.pierce==='brow'||L.pierce==='multi'){[[.07,.16],[.074,.175]].forEach(([a,b])=>{const q=at(a,b,.002);add(H,SPH(.003,6,4),mt,q[0],q[1],q[2])})}
  if(L.pierce==='monroe'){const q=at(-.031,.078,.003);add(H,SPH(.0033,6,4),mt,q[0],q[1],q[2])}
  if(L.pierce==='dermals'){// face dermals: one under each eye by the nose, a row above the lip, a spread across the chin
    [[-.024,.113],[.024,.113],[0,.088],[-.031,.084],[.031,.084],[-.033,.047],[.033,.047],[0,.033],[-.019,.026],[.019,.026]].forEach(([a,b])=>{const q=at(a,b,.0025);add(H,SPH(.0027,HD?8:5,HD?6:4),mt,q[0],q[1],q[2])})}
  if(L.pierce==='septum'){const sr=add(H,new THREE.TorusGeometry(.0058*ns,.0013,6,HD?16:8),mt,0,.0778,nz(.082)+.0085*pm*ns);sr.rotation.x=-.35;
    for(const sx of[-1,1]){const q=at(sx*.021,.05,.003);const r=add(H,new THREE.TorusGeometry(.0052,.0014,6,HD?14:8),mt,q[0],q[1]-.004,q[2]);r.rotation.y=fA(sx*.021);r.rotation.x=.25}}
  if(!HD)return;
  const em=eyeMats(),lidM=M(shade(L.skin,L.lash==='smoky'?-.45:-.08),{det:0}),lash=M('#060304',{det:0}),iris=M(CLAY?'#3a3a3c':pk(['#3a2112','#2a1a10','#4a2c18','#1c120c']),{shininess:100,specular:0x777777,det:0});u.lids=[];u.eyes=[];
  for(const sx of[-1,1]){const p=hPt(sx*fA(FX.eye[0]),FX.eye[1],-.0085,fem,true),e=new THREE.Group();e.position.set(p[0],p[1],p[2]);e.rotation.y=sx*.32;e.scale.set(1.22,1,1);H.add(e);
    const ball=new THREE.Group();ball.scale.set(1,.7,.62);e.add(ball);add(ball,SPH(.0215,12,8),em.s);
    const ic=add(ball,new THREE.SphereGeometry(.0217,20,6,0,Math.PI*2,0,.5),iris);ic.rotation.x=Math.PI/2;const pp=add(ball,new THREE.SphereGeometry(.0219,14,4,0,Math.PI*2,0,.22),em.p);pp.rotation.x=Math.PI/2;
    const gl=add(e,new THREE.SphereGeometry(.0024,6,4),em.c,.004,.004,.0136);
    const lid=new THREE.Group();lid.scale.set(1.05,.78,.68);e.add(lid);add(lid,new THREE.SphereGeometry(.0225,18,8,0,Math.PI*2,0,.95),lidM);
    const mega=L.lash==='mega',ln=add(lid,new THREE.TorusGeometry(.0188,mega?.0034:fem?.0026:.0015,5,18,Math.PI),lash,0,.0132,0);ln.rotation.x=Math.PI/2;
    if(mega){for(let k=0;k<15;k++){const f=k/14,ph=-.9+f*2.3,L2=(.008+f*.011)*(k%3===1?.7:1),c=add(lid,CN(.0036,L2,3),lash,sx*Math.sin(ph)*.0196,.0134+L2*.3,Math.cos(ph)*.0196+.001);c.rotation.set(1.15+(k%2)*.12,0,-sx*(-.35+f*1.5))}}
    else if(fem)for(let k=0;k<13;k++){const f=k/12,ph=-.85+f*2.2,L2=.012+f*.017,c=add(lid,CN(.0025,L2,3),lash,sx*Math.sin(ph)*.0192,.0135+L2*.4,Math.cos(ph)*.0192);c.rotation.set(.75,0,-sx*(-.25+f*1.35))}
    const lo=new THREE.Group();lo.scale.set(1.04,.55,.66);lo.rotation.x=Math.PI+.1;e.add(lo);add(lo,new THREE.SphereGeometry(.0224,16,6,0,Math.PI*2,0,.7),lidM);
    if(L.lids==='heavy')lid.rotation.x=.42;u.lids.push(lid);u.eyes.push({e,iris:[ic,pp,gl],lid})}
  u.lidRest=L.lids==='heavy'?.42:-.12;
}
// ---------- hair ----------
const HAT_EDGE={camo:[[0,.186],[1.1,.172],[1.6,.152],[2.3,.13],[3.15,.118]],durag:[[0,.222],[1.2,.19],[1.7,.15],[2.4,.1],[3.15,.08]],bandana:[[0,.198],[1.5,.178],[3.15,.155]],beanie:[[0,.199],[1.5,.164],[3.15,.134]],flowerbeanie:[[0,.199],[1.5,.164],[3.15,.134]],trucker:[[0,.218],[1.5,.19],[3.15,.18]],xxlcap:[[0,.218],[1.5,.19],[3.15,.18]],snowbeanie:[[0,.199],[1.5,.164],[3.15,.134]],fitted:[[0,.196],[1.1,.184],[1.6,.172],[3.15,.162]],backcap:[[0,.248],[.9,.232],[1.5,.205],[2.3,.188],[3.15,.182]]};
function hairK(H,L){
  if(L.hair==='bald')return;
  const fem=L.body==='f',hm=M(L.hairCol,HD?{shininess:40}:null),tm=L.hairTip&&L.hairTip!=='none'?M(L.hairTip,HD?{shininess:40}:null):null;
  if(HD){hm.userData.det=.3;hm.userData.detS=60;hm.userData.bump=.0007;hm.roughness=.55;if(tm){tm.userData.det=.55;tm.userData.detS=60}}
  const masked=L.hat==='balaclava'||L.hat==='hood',P=(a,y,d)=>{const p=hPt(a,y,d,fem,true);return new THREE.Vector3(p[0],p[1],p[2])};
  const cap=(tab,d,amp,o)=>SM(H,shellG(d,hlF(tab),Object.assign({fem,amp},o||{})),hm);
  const lock=(pts,w,th,o)=>{o=o||{};const N=pts.length,geo=sweepG(pts,(t)=>[w*(1-Math.pow(t,o.tp||2.2)*(o.tk!=null?o.tk:.85))*(o.wf?o.wf(t):1),th*(1-t*t*.5)*(o.wf?o.wf(t):1)],o.n||6,{split:tm?Math.max(1,Math.floor((N-1)*(o.ts||.78))):null,cap1:1,wc:o.wc||2,up:o.up});return SM(H,geo,tm?[hm,tm]:hm)};
  // follow the scalp down to yb, then fall straight; fz pushes forward (over the chest), bz pushes behind the shoulders
  const hang=(a,y0,yb,yEnd,d,o)=>{o=o||{};const pts=[],st=HD?.028:.05;for(let y=y0;y>yb+.004;y-=st)pts.push(P(a,y,d));const l=P(a,yb,d);pts.push(l);const k=o.k||(HD?7:4),Ln=yb-yEnd;
    for(let i=1;i<=k;i++){const t=i/k;let z=l.z;if(o.fz)z+=o.fz*sst(0,.5,t);if(o.bz!=null)z=lerp(z,Math.min(z,o.bz),sst(0,.35,t));pts.push(new THREE.Vector3(l.x*(1+(o.sp||.06)*t),yb-Ln*t,z))}return pts};
  const capped=['trucker','beanie','flowerbeanie','durag','bandana','camo','fitted','backcap'].includes(L.hat),edge=HAT_EDGE[L.hat]?hlF(HAT_EDGE[L.hat]):null;
  const side=(A,o)=>Object.assign(A<1.65?{fz:.07}:A<2.4?{bz:-.11}:{},o||{});
  const HL={std:[[0,.222],[.6,.215],[1,.2],[1.4,.172],[1.85,.14],[2.4,.125],[3.15,.112]],low:[[0,.225],[1,.2],[1.5,.16],[2.2,.11],[3.15,.09]]};
  switch(L.hair){
    case'short':// close crop with broad flat fringe flaps swept to one side (sheet A)
      if(masked)break;cap(HL.std,.01,.0015);if(L.hat==='durag')break;
      [[.7,.0],[.3,.012],[-.12,.02]].forEach(([a0,ln],i)=>lock([P(a0,.29,.008),P(a0-.16,.262,.012),P(a0-.32,.232,.012),P(a0-.46,.206-ln,.01),P(a0-.56,.19-ln,.008)],.05-i*.004,.006,{n:5,tp:1.6,tk:.98,ts:.8}));
      for(const sx of[-1,1])lock([P(sx*1.28,.24,.009),P(sx*1.2,.212,.011),P(sx*1.12,.19,.009),P(sx*1.06,.178,.007)],.03,.006,{n:5,tp:1.5,tk:.97});
      break;
    case'long':{// straight, centre part with a raised crown, heavy panels framing the face (sheet B)
      if(masked)break;cap([[0,.236],[.6,.225],[1,.2],[1.4,.16],[1.8,.12],[3.15,.08]],.011,.0015,{dd:(a,y)=>-.009*gs(a,0,.07)*sst(.22,.27,y)+.012*gs(Math.abs(a),.42,.22)*sst(.2,.27,y)});
      const jag=(b,k)=>a=>a==null?b:b-.05*Math.pow(Math.abs(Math.sin(a*k)),.6);
      SM(H,ribbonG(1.72,2*Math.PI-1.72,.272,.1,jag(-.4,9),.02,.006,{fem,sp:.14,bz:a=>-.112-.012*Math.abs(Math.cos(a))}),hm);
      for(const sx of[-1,1])SM(H,ribbonG(sx>0?1.0:-1.55,sx>0?1.55:-1.0,.24,.1,b=>b==null?-.3:-.3-.022*Math.pow(Math.abs(Math.sin(b*14)),.7),.019,.006,{fem,flat:sx>0?[.078,.15,.066,.014]:[-.15,-.078,.066,.014]}),hm);
      break}
    case'locsback':{// locs pulled off the face in ridged rows, bunched high at the back of the crown, lengths falling behind the neck
      if(masked)break;cap(HL.std,.011,.001,{dd:a=>.008*Math.pow(Math.abs(Math.sin(a*10)),.6)});
      if(!capped){const G=P(Math.PI,.29,.004),V=(x,y,z)=>new THREE.Vector3(x,y,z);SM(H,new THREE.SphereGeometry(.05,HD?14:7,HD?10:5),hm,G.x,G.y+.014,G.z+.016).scale.set(1.2,.85,1);
        const bez=(p0,p1,p2,n)=>{const r=[];for(let k=0;k<=n;k++){const t=k/n,A=(1-t)*(1-t),Bq=2*(1-t)*t,C=t*t;r.push(V(p0.x*A+p1.x*Bq+p2.x*C,p0.y*A+p1.y*Bq+p2.y*C,p0.z*A+p1.z*Bq+p2.z*C))}return r};
        const nf=HD?13:7;for(let i=0;i<nf;i++){const t=i/(nf-1),ph=Math.PI*(.62+t*.76)+((i*7)%3-1)*.06,dx=Math.sin(ph)*.75,dz=Math.cos(ph),h=.07+((i*5)%4)*.012,o=G.clone().add(V(dx*.025,.02+((i*3)%2)*.008,.016+dz*.012));
          lock(bez(o,V(o.x+dx*.035,o.y+h*1.5,o.z+dz*.035),V(o.x+dx*.09,o.y-.025-((i*7)%3)*.012,o.z+dz*.09),HD?8:4),.021,.02,{ts:.86,wc:1,n:HD?7:5})}}
      const nb=HD?15:8;for(let i=0;i<nb;i++){const t=i/(nb-1),a=Math.PI+(t-.5)*2.3+((i*3)%2-.5)*.06,v=((i*37)%10)/10;
        lock(hang(a,capped?.2:.27+((i*5)%3)*.008,.15,-(.11+v*.13),.018+((i*7)%3)*.002,{bz:-.115-.012*v,sp:.03+v*.05}),.018+((i*11)%3)*.002,.017,{ts:.58,wc:1})}
      for(const sx of[-1,1])for(let j=0;j<(HD?3:2);j++){const a=sx*(1.8+j*.17);lock(hang(a,.19,.135,-(.02+j*.05),.016,{bz:-.1,sp:.04}),.016,.016,{ts:.55,wc:1})}
      break}
    case'dreads':
      if(L.hat==='balaclava'){for(let i=0;i<9;i++){const a=i/9*Math.PI*2;lock([P(a,.285,-.004),P(a,.3,.05),P(a*1.04,.31,.12)],.016,.016,{wc:1})}break}
      if(masked)break;cap(HL.low,.01,.002);
      for(let i=0;i<22;i++){const a=-Math.PI+(i+.5)/22*Math.PI*2,A=Math.abs(a);
        if(A<.75)lock([P(a,.298,.008),P(a*1.1,.27,.024),P(a*1.2,.235,.03),P(a*1.25,.19,.028)],.016,.016,{ts:.7,wc:1});
        else lock(hang(a,.29,.15,-(.24+((i*37)%10)/45),.016,side(A,{sp:.1})),.016,.016,{ts:.82,wc:1})}
      break;
    case'locsshort':{// short locs: a few fall over the forehead, the rest hang to the jaw / nape; under a wrap they spill from its edge
      if(masked)break;cap(HL.low,.01,.002,{dd:a=>.004*Math.pow(Math.abs(Math.sin(a*11)),.6)});
      const n=HD?24:13;for(let i=0;i<n;i++){const a=-Math.PI+(i+.5)/n*Math.PI*2,A=Math.abs(a),v=((i*37)%10)/10;
        if(A<(capped?1.05:.8)){if(capped)continue;lock([P(a,.298,.008),P(a*1.08,.276,.02),P(a*1.14,.25,.026),P(a*1.18,.222-v*.02,.026)],.016,.016,{ts:.7,wc:1});continue}
        const yE=A<1.5?.07-v*.03:A<2.3?.02-v*.04:-.01-v*.05,o=A<1.5?{fz:.012,sp:.05}:A<2.3?{bz:-.1,sp:.06}:{bz:-.118,sp:.04};
        if(edge){const y0=edge(a)-.004;if(y0<yE+.03)continue;lock(hang(a,y0,y0-.012,yE,.014,o),.0155,.0155,{ts:.6,wc:1})}
        else lock(hang(a,.29,Math.max(.12,yE+.06),yE,.016,o),.016,.016,{ts:.7,wc:1})}
      break}
    case'freeform':cap(HL.std,.012,.004);if(capped)break;for(let i=0;i<14;i++){const a=-Math.PI+(i+.5)/14*Math.PI*2,y=.235+((i*5)%3)*.02,p=P(a,y,.006),o=P(a,y,.1);o.y+=.07+((i*3)%4)*.015;lock([p,P(a,y+.02,.045),o],.027,.024,{ts:.7,wc:1})}break;
    case'spikes':cap(HL.std,.01,.003);if(capped)break;for(let i=0;i<12;i++){const a=-Math.PI+(i+.5)/12*Math.PI*2,y=.27+((i*3)%3)*.012,p=P(a,y,.004),o=P(a,y,.13);o.y+=.08;lock([p,P(a,y+.01,.05),o],.034,.03,{n:5,tp:1,tk:.96,ts:.6,wc:1})}break;
    case'curtain':// long side-swept emo fringe over one eye
      cap(HL.low,.011,.002);if(masked)break;
      for(let i=0;i<6;i++){const a0=.78-i*.12,ln=.075+i*.012;lock([P(a0,.302,.008),P(a0-.18,.285,.02),P(a0-.38,.255,.026),P(a0-.55,.21,.027),P(a0-.62,.255-ln-.03,.022)],.035,.01,{ts:.75})}
      for(const sx of[-1,1])[1.1,1.35,1.6,1.9].forEach(a=>lock(hang(sx*a,.27,.17,.05,.014,{sp:.02}),.031,.011));
      [2.2,2.5,2.8,3.1].forEach(a=>[-1,1].forEach(sx=>lock(hang(sx*a,.29,.15,.03,.014,{sp:.02}),.033,.011)));break;
    case'twists':cap(HL.std,.011,.003);if(masked||capped)break;for(let i=0;i<18;i++){const a=-Math.PI+(i+.5)/18*Math.PI*2,y=.25+((i*7)%4)*.014,o=P(a,y+.02,.075);o.y+=.035;lock([P(a,y,.004),P(a,y+.012,.04),o],.019,.019,{n:5,ts:.65,wc:1})}break;
    case'mohawk':if(masked)break;if(capped){cap(HL.std,.006,0);break}SM(H,shellG(.003,hlF(HL.std),{fem}),M(shade(L.hairCol,.08),{det:.3}));
      for(let i=0;i<9;i++){const t=i/8,front=t<.4,a=front?0:Math.PI,y=front?lerp(.258,.306,t/.4):lerp(.306,.12,(t-.4)/.6),o=P(a,y,.13+.025*(i%2));lock([P(a,y,.004),P(a,y,.06),o],.042,.011,{n:5,tp:1,tk:.95,ts:.6,up:new THREE.Vector3(1,0,0)})}break;
    case'mullet':cap(HL.std,.011,.003);if(masked)break;
      for(let i=0;i<6;i++){const a0=-.5+i*.2;lock([P(a0,.3,.008),P(a0+.05,.27,.016),P(a0+.08,.235,.016),P(a0+.1,.212,.012)],.03,.009)}
      [2.0,2.3,2.6,2.9,3.14].forEach((a,i)=>[-1,1].forEach(sx=>lock(hang(sx*a,.25,.1,-.05-(i%2)*.03,.013,{bz:-.1,sp:.04}),.034,.011,{ts:.7})));break;
    case'bob':if(masked)break;cap([[0,.236],[1,.21],[1.5,.17],[3.15,.1]],.011,.002);
      for(let i=0;i<9;i++){const a=-.72+i*.18;lock([P(a,.303,.006),P(a,.285,.022),P(a*1.02,.24,.026),P(a*1.04,.178,.024)],.034,.009,{tk:.3,tp:4,ts:.7})}
      for(const sx of[-1,1])[1.0,1.2,1.4,1.6,1.8,2.05,2.3,2.55,2.8,3.08].forEach(a=>lock(hang(sx*a,.29,.16,.035,.015,{sp:.06}),.038,.012,{tk:.25,tp:4,ts:.7}));break;
    case'curlylocs':{// curly dreads: chunky coiled locs, a few over the brow, the rest springing down to the shoulders
      if(masked)break;cap(HL.low,.011,.003,{dd:a=>.005*Math.pow(Math.abs(Math.sin(a*13)),.6)});
      const n=HD?34:15;for(let i=0;i<n;i++){const a=-Math.PI+(i+.5)/n*Math.PI*2,A=Math.abs(a),v=((i*37)%10)/10;
        if(capped&&A<1.05)continue;let pts;
        if(A<.72){const sg=a<0?-1:1,aa=sg*Math.max(.18,A);pts=[P(aa,.3,.008),P(aa*1.25+sg*.12,.29,.026),P(aa*1.45+sg*.3,.27,.036),P(aa*1.6+sg*.45,.24-v*.02,.04),P(aa*1.7+sg*.55,.2-v*.04,.038),P(aa*1.75+sg*.6,.16-v*.05,.034)]}
        else pts=hang(a,.292,.17,A<1.6?-.01-v*.06:A<2.4?-.05-v*.07:-.07-v*.06,.018,side(A,{sp:.1,k:HD?16:6}));
        const ph=i*1.7,amp=HD?.012:.009,ca=Math.cos(a),sa=Math.sin(a);
        pts=pts.map((q,j)=>{if(j<2)return q;const t=j/(pts.length-1),k=amp*(.35+t),w=Math.sin(ph+j*2.1)*k,c=Math.cos(ph+j*2.1)*k*.6;return new THREE.Vector3(q.x+w*ca+c*sa,q.y+Math.sin(ph+j*1.3)*k*.25,q.z-w*sa+c*ca)});
        lock(pts,.02,.02,{ts:.75,wc:1,tk:.3,wf:t=>1+.2*Math.abs(Math.sin(t*26+i))})}
      break}
    case'blondtwists':{// chunky rope twists, parted down the middle, framing the face and hanging to the jaw
      if(masked)break;cap(HL.low,.01,.003,{dd:a=>.004*Math.pow(Math.abs(Math.sin(a*12)),.6)});
      const n=HD?40:16;for(let i=0;i<n;i++){const a=-Math.PI+(i+.5)/n*Math.PI*2,A=Math.abs(a),v=((i*37)%10)/10;
        if(capped&&A<1.05)continue;let pts;
        if(A<.62){const sg=a<0?-1:1,aa=sg*Math.max(.2,A);pts=[P(aa,.3,.008),P(aa*1.2+sg*.12,.285,.026),P(aa*1.3+sg*.3,.24,.036),P(aa*1.35+sg*.42,.19-v*.02,.04),P(aa*1.38+sg*.48,.14-v*.03,.04)]}
        else pts=hang(a,.292,.17,A<1.6?.08-v*.04:A<2.4?.05-v*.05:.03-v*.05,.016,side(A,{sp:.03,k:HD?14:6}));
        const ph=i*1.9,amp=HD?.003:.002,ca=Math.cos(a),sa=Math.sin(a);
        pts=pts.map((q,j)=>{if(j<2)return q;const k=amp*(1+j*.2),w=Math.sin(ph+j*1.7)*k;return new THREE.Vector3(q.x+w*ca,q.y,q.z-w*sa)});
        lock(pts,.017,.016,{ts:.85,wc:1,tk:.3,wf:t=>1+.2*Math.abs(Math.sin(t*38+i*1.3))})}
      break}
    case'corallocs':{// chunky rope locs with gaps between them: volume on the crown, a broken fringe that stops at the brows, sides to the chin, the back past the nape
      if(masked)break;cap(HL.low,.014,.002,{dd:a=>.009*Math.pow(Math.abs(Math.sin(a*9)),.5)});
      const rope=i=>t=>1+.22*Math.abs(Math.sin(t*30+i*1.7));
      const fr=[-.78,-.55,-.3,-.1,.16,.4,.62,.82];if(!capped)fr.forEach((a,i)=>{const v=((i*37)%10)/10,sg=a<.03?-1:1;
        lock([P(a*.35,.338,.012),P(a*.6,.338,.05),P(a*.85+sg*.06,.3,.058),P(a*1+sg*.12,.262+v*.012,.05),P(a*1.05+sg*.16,.226+v*.02,.042)],.02,.018,{ts:.3,wc:1,wf:rope(i)})});
      // the crown sits high: a ring of locs that rise off the scalp before they fall
      if(!capped&&HD)for(let i=0;i<12;i++){const a=-Math.PI+(i+.5)/12*Math.PI*2,A=Math.abs(a);if(A<1)continue;lock([P(a*.5,.335,.01),P(a*.75,.33,.05),P(a,.29,.058),P(a,.24,.05)],.02,.018,{ts:.3,wc:1,wf:rope(i+20)})}
      const n=HD?26:14;for(let i=0;i<n;i++){const a=-Math.PI+(i+.5)/n*Math.PI*2,A=Math.abs(a),v=((i*37)%10)/10;if(A<.92)continue;
        const yE=A<1.55?.0-v*.045:A<2.3?-.04-v*.05:-.08-v*.06,o=A<1.55?{fz:.016,sp:.12}:A<2.3?{bz:-.1,sp:.12}:{bz:-.12,sp:.08};
        if(edge){const y0=edge(a)-.004;if(y0<yE+.03)continue;lock(hang(a,y0,y0-.012,yE,.018,o),.02,.018,{ts:.25,wc:1,wf:rope(i)})}
        else lock(hang(a,.305,Math.max(.13,yE+.08),yE,.022,o),.021,.019,{ts:.28,wc:1,wf:rope(i)})}
      break}
    case'locpuffs':{// thin locs tied into two high bunches on the crown: they shoot up, fan out and droop at the tips like a fountain; loose locs fall by the ears
      if(masked)break;cap(HL.std,.01,.001,{dd:a=>.005*Math.pow(Math.abs(Math.sin(a*13)),.6)});if(capped)break;
      const V=(x,y,z)=>new THREE.Vector3(x,y,z),bez=(p0,p1,p2,p3,k)=>{const r=[];for(let j=0;j<=k;j++){const t=j/k,u=1-t,A=u*u*u,Bq=3*u*u*t,C=3*u*t*t,D=t*t*t;r.push(V(p0.x*A+p1.x*Bq+p2.x*C+p3.x*D,p0.y*A+p1.y*Bq+p2.y*C+p3.y*D,p0.z*A+p1.z*Bq+p2.z*C+p3.z*D))}return r};
      const tie=M('#141214',{shininess:30});
      for(const sx of[-1,1]){const G=P(sx*1.22,.29,.0),C=V(G.x*1.12,G.y+.012,G.z+.004);
        SM(H,new THREE.SphereGeometry(.022,HD?10:6,HD?8:4),hm,C.x,C.y,C.z).scale.set(1.1,.8,1.1);add(H,CY(.017,.019,.012,HD?10:6),tie,C.x,C.y+.012,C.z);
        // locs from the hairline sweep up into the tie
        const nr=HD?9:4;for(let i=0;i<nr;i++){const a=sx*(.15+i/(nr-1)*1.25),b=P(a,lerp(.27,.21,i/(nr-1)),.004);lock([b,V(lerp(b.x,C.x,.5),lerp(b.y,C.y,.5)+.012,lerp(b.z,C.z,.5)+.006),C],.0085,.0085,{ts:.95,wc:1,n:4})}
        const nf=HD?50:14;for(let i=0;i<nf;i++){const ph=(i/nf)*Math.PI*2+.21*((i*7)%3),j=((i*7)%9)/9,k=((i*5)%7)/7;
          let hx=Math.cos(ph)*.5+sx*.85,hz=Math.sin(ph)*.75-.05;const hl=Math.hypot(hx,hz)||1;hx/=hl;hz/=hl;
          const out=Math.max(0,hx*sx),inward=Math.max(0,-hx*sx),vert=i%3===0?1:0,len=(.08+j*.1)*(.55+.65*out)*(vert?.7:1),up=.055+k*.05-inward*.015+vert*.05,dr=(.04+j*.11)*(.35+out)*(vert?.35:1),o=V(C.x+Math.cos(ph)*.012,C.y+.014,C.z+Math.sin(ph)*.012);
          lock(bez(o,V(o.x+hx*len*.15,o.y+up,o.z+hz*len*.15),V(o.x+hx*len*.62,o.y+up*1.1,o.z+hz*len*.62),V(o.x+hx*len,o.y+up*.4-dr,o.z+hz*len),HD?8:4),.0118,.0092,{ts:.8,wc:1,n:HD?5:4,wf:t=>1+.2*Math.abs(Math.sin(t*30+i))})}}
      // a bushy ridge of short locs on the crown between the two ties
      for(let i=0;i<(HD?16:5);i++){const t=i/((HD?16:5)-1)-.5,a=t*1.5,b=P(a,.318-Math.abs(t)*.02,.002),k=((i*7)%5)/5,lean=((i*3)%3-1)*.012;
        lock(bez(b,V(b.x+lean,b.y+.04+k*.02,b.z-.005),V(b.x+lean*2+t*.03,b.y+.065+k*.02,b.z-.03),V(b.x+lean*3+t*.05,b.y+.045,b.z-.06-k*.02),HD?6:3),.011,.009,{ts:.8,wc:1,n:HD?5:4})}
      // loose locs: by each temple to the ear and jaw, a few short ones at the nape
      for(const sx of[-1,1])for(let j=0;j<(HD?4:2);j++){const a=sx*(1.25+j*.2);lock(hang(a,.255,.17,(sx>0?.03:.085)-j*.03,.012,{sp:.05}),.0105,.009,{ts:.7,wc:1})}
      for(let j=0;j<(HD?6:3);j++){const a=Math.PI+(j/(HD?5:2)-.5)*1.1;lock(hang(a,.2,.14,.06,.012,{bz:-.1,sp:.03}),.0105,.009,{ts:.7,wc:1})}
      break}
    case'cornrows':{// straight-back cornrows with zigzag parts, ending in plaits that hang to the shoulders
      if(masked)break;cap(HL.std,.003,0,{dd:a=>-.0015*Math.abs(Math.sin(a*14))});
      const nr=HD?9:5,yf=[.236,.256,.274,.289,.3,.306],yb=[.302,.29,.27,.245,.215,.185,.158,.136];
      const aAt=(x0,y,back)=>{const r=hRow(y)[0]||1e-3,a=Math.asin(Math.max(-.96,Math.min(.96,x0/r)));return back?(a>=0?Math.PI-a:-Math.PI-a):a};
      const zz=(y,i)=>(Math.abs(((y*90+i*.5)%2)-1)-.5)*.007;// zigzag wobble along each row
      for(let i=0;i<nr;i++){const t=nr>1?i/(nr-1)*2-1:0,x0=t*.09;
        const row=yf.map(y=>P(aAt(x0+zz(y,i),y,0),y,.005)).concat(yb.map(y=>P(aAt(x0+zz(y,i),y,1),y,.005)));
        lock(row,HD?.0115:.015,.0085,{n:5,tk:.1,tp:5,ts:.98,wc:1,wf:u=>1+.2*Math.abs(Math.sin(u*80))});
        const e=row[row.length-1],v=((i*37)%10)/10,yE=-.1-v*.07,sd=Math.abs(t)>.5,pl=[e];const k=HD?11:5;
        for(let j=1;j<=k;j++){const u=j/k;pl.push(new THREE.Vector3(e.x*(1+u*(sd?.5:.18)),e.y-(e.y-yE)*u,e.z+(sd?.035:-.015)*Math.sin(u*Math.PI*.5)))}
        lock(pl,HD?.0088:.012,HD?.0088:.012,{n:5,tk:.45,ts:.9,wc:1,wf:u=>1+.32*Math.abs(Math.sin(u*52))})}
      break}
    case'braids':if(masked)break;cap(HL.low,.008,0,{dd:(a)=>.003*Math.abs(Math.sin(a*9))});
      for(let i=0;i<18;i++){const a=-Math.PI+(i+.5)/18*Math.PI*2,A=Math.abs(a);if(A<.9)continue;lock(hang(a,.28,.15,-(.32+((i*13)%7)/40),.012,side(A,{sp:.06,k:HD?16:5})),.012,.012,{tk:.3,wf:t=>1+.28*Math.abs(Math.sin(t*44)),ts:.85,wc:1})}break;
    case'pigtails':if(masked)break;cap([[0,.236],[1,.21],[1.5,.175],[3.15,.1]],.011,.002,{dd:(a,y)=>-.007*gs(a,0,.07)*sst(.25,.285,y)});
      for(const sx of[-1,1]){const c=P(sx*1.25,.29,.07),geo=surfG(HD?18:8,HD?12:6,(u,v,q)=>{const th=u*Math.PI*2,ph=v*Math.PI,r=.085*(1+.07*Math.sin(th*5+ph*7)*Math.sin(ph*4));q[2]=c.z+Math.sin(ph)*Math.cos(th)*r;q[1]=c.y-Math.cos(ph)*r*1.08;q[0]=c.x+Math.sin(ph)*Math.sin(th)*r},{wr:2,wc:2});SM(H,geo,tm||hm);add(H,CY(.03,.03,.022,8),M('#111'),sx*.09,.268,.02).rotation.z=sx*1.1}
      for(let i=0;i<5;i++){const a=-.4+i*.2;lock([P(a,.3,.008),P(a,.27,.018),P(a,.232,.018),P(a,.205,.014)],.03,.009)}break;
    case'wigcap':{// black nylon wig cap pulled tight over the hairline; a few natural curls escape behind the ears and at the nape
      if(masked)break;const cm=M(CLAY?'#5c5c60':'#1a181a',HD?{shininess:28,specular:0x1c1c1c}:{shininess:30});cm.userData.det=.04;
      SM(H,shellG(.008,hlF([[0,.228],[.9,.218],[1.35,.19],[1.8,.152],[2.4,.12],[3.15,.1]]),{fem,dd:(a,y)=>.0014*Math.abs(Math.sin(a*17+y*55))*sst(.24,.3,y)}),cm);
      if(capped)break;
      const puff=(a,y,r)=>{const c=P(a,y,.002),m=HD?5:2;for(let k=0;k<m;k++){const q=c.clone().add(new THREE.Vector3(Math.sin(k*2.4)*r*.55,Math.cos(k*1.7)*r*.45,Math.cos(k*2.4)*r*.4));SM(H,SPH(r*(k?.62:.85),HD?6:4,HD?5:3),hm,q.x,q.y,q.z).scale.set(1,.9,.85)}};
      [[1.72,.158,.016],[1.9,.142,.02],[2.1,.13,.019],[2.3,.122,.015],[-1.85,.15,.013],[-2.1,.132,.015],[2.75,.104,.013],[-2.7,.106,.012],[3.05,.098,.012]].forEach(([a,y,r])=>puff(a,y,r));break}
    case'sponge':{// a messy mop of short sponge twists: dense and round on top, springing every direction, tapered short on the sides, a few tipping over the forehead
      cap([[0,.226],[.8,.214],[1.3,.188],[1.75,.15],[2.4,.128],[3.15,.116]],.01,.002,{dd:a=>.004*Math.pow(Math.abs(Math.sin(a*13)),.6)});
      if(masked||capped)break;const n=HD?130:34,up=new THREE.Vector3(0,1,0),C0=new THREE.Vector3(0,.2,-.01);
      for(let i=0;i<n;i++){const t=(i+.5)/n,a=((i*2.39996)%(Math.PI*2))-Math.PI,A=Math.abs(a),y=lerp(.322,.195,Math.pow(t,.8));
        if(A<.95&&y<.236)continue;if(A>1.2&&A<2.3&&y<.19)continue;
        const b=P(a,y,.001),side=sst(.28,.2,y),j=((i*37)%10)/10-.5,jz=((i*53)%10)/10-.5;
        // radial from a point inside the head gives a round mop; the sides stay short
        const dir=b.clone().sub(C0).normalize().add(up.clone().multiplyScalar(.25-.2*side)).add(new THREE.Vector3(j*.5,jz*.3,jz*.4));
        if(A<.8&&y>.26)dir.add(new THREE.Vector3(0,-.2,.35));dir.normalize();
        const L=(.06+.025*Math.abs(Math.sin(i*1.7)))*(1-.6*side),bend=new THREE.Vector3(jz*.016,-.008,j*.016);
        const m=b.clone().add(dir.clone().multiplyScalar(L*.5)),tp=b.clone().add(dir.clone().multiplyScalar(L)).add(bend);
        lock([b,m,tp],.0105,.0105,{n:HD?6:4,tk:.25,tp:3,ts:.75,wc:1,wf:t=>1+.25*Math.abs(Math.sin(t*28+i))})}
      break}
    case'shag':{// split-dye shag: platinum on top, black underneath; messy curtain bangs framing the face, choppy layers to the collarbone
      cap(HL.std,.013,.003,{dd:(a,y)=>.005*Math.pow(Math.abs(Math.sin(a*9+y*20)),.5)});if(masked)break;
      const vv=i=>((i*37)%10)/10;
      if(!capped){const nu=HD?22:10;for(let i=0;i<nu;i++){const sx=i%2?1:-1,t=Math.floor(i/2)/(nu/2-1),a=sx*lerp(1.5,3.12,t),v=vv(i);// under layer: black, longest, flat sheets
          lock(hang(a,.22,.12,-(.045+v*.05),.012,{bz:-.1-.012*v,sp:.12+.05*v}),.052,.008,{ts:.05,tk:.55,tp:1.4,n:4})}
        const nt=HD?20:10;for(let i=0;i<nt;i++){const sx=i%2?1:-1,t=Math.floor(i/2)/(nt/2-1),a=sx*lerp(1.2,3.08,t),v=vv(i+3);// top layer: platinum, shorter, ends dipped dark, flicking out
          lock(hang(a,.305,.17,(.035-v*.05),.02,Object.assign(Math.abs(a)<1.75?{fz:.025}:{bz:-.09},{sp:.17+.06*v})),.05,.009,{ts:.72,tk:.6,tp:1.4,n:4})}}
      for(const sx of[-1,1])for(let i=0;i<3;i++){// curtain bangs from a centre part, swept past the eyes to the cheekbones
        const k=i/2,ln=.015*i;lock([P(sx*(.05+k*.1),.307,.009),P(sx*(.2+k*.12),.286,.022),P(sx*(.44+k*.1),.236,.03),P(sx*(.68+k*.1),.175-ln,.034),P(sx*(.78+k*.09),.115-ln,.032),P(sx*(.84+k*.08),.07-ln,.028)],.04,.009,{ts:.7,tk:.75,tp:1.6,n:4})}
      break}
    case'starburst':{// wet-look black spikes exploding out in every direction from a centre-parted, slicked cap
      const gm=M(L.hairCol,HD?{shininess:120,specular:0x9a9a9a}:{shininess:90,specular:0x666666});if(HD){gm.userData.det=0}
      if(masked)break;SM(H,shellG(.011,hlF(HL.std),{fem,amp:.001,dd:(a,y)=>-.005*gs(a,0,.06)*sst(.23,.29,y)}),gm);if(capped)break;
      const C0=new THREE.Vector3(0,.17,-.02),N=HD?96:26,spk=(pts,w,th)=>SM(H,sweepG(pts,t=>[w*(1-Math.pow(t,1.15)*.97),th*(1-t*.8)],HD?6:4,{cap1:1,wc:1}),gm);
      for(let i=0;i<N;i++){const v=(i+.5)/N,a=((i*2.39996)%(Math.PI*2))-Math.PI,A=Math.abs(a),y=.318-v*(A>1.6?.19:.15);
        if(A<1.0&&y<.262)continue;if(A<1.6&&y<.2)continue;
        const b=P(a,y,.004),d=b.clone().sub(C0).normalize(),h1=Math.sin(i*12.9898)*43758.5453,r=h1-Math.floor(h1);
        if(A<1.25){d.z*=.3;d.y+=.35}d.y+=.12;d.x+=Math.sin(i*7.3)*.14;d.z+=Math.cos(i*5.1)*.1;d.normalize();
        const len=(.14+.13*r)*(A>1.4&&A<2.5?1.15:1),pts=[],dr=(.03+.05*((i*7)%5)/4)*(1-Math.max(0,d.y)*.8);
        for(let k=0;k<=5;k++){const t=k/5;pts.push(b.clone().addScaledVector(d,len*t).add(new THREE.Vector3(0,-dr*t*t*(len/.2),0)))}
        spk(pts,(HD?.017:.028)*(.8+.4*r),HD?.009:.013)}
      break}
    case'curlcrop':{// short dark curls: a bumpy close crop with a soft curly line at the forehead and over the ears
      if(masked)break;const HC=[[0,.226],[.7,.214],[1.3,.18],[1.75,.15],[2.4,.13],[3.15,.118]],hc=hlF(HC);
      const flat=capped&&L.hat!=='backcap';SM(H,shellG(flat?.008:.012,hc,{fem,amp:.001,dd:flat?null:(a,y)=>.006*Math.pow(Math.abs(Math.sin(a*19+y*47)*Math.sin(a*11-y*83)),.6)}),hm);
      const cm=M(shade(L.hairCol,.12),HD?{shininess:30}:null),N=HD?260:26,jr=i=>{const h=Math.sin(i*91.7)*43758.5;return h-Math.floor(h)};
      const he=edge&&L.hat!=='backcap'?edge:null;for(let i=0;i<N;i++){const a=-1.95+jr(i+1)*3.9,y=hc(a)-.002+jr(i+7)*.016;if(he&&y>he(a)-.012)continue;const p=P(a,y,.008+jr(i+3)*.005),r=HD?.0038+jr(i+11)*.0028:.013;SM(H,SPH(r,HD?5:4,HD?4:3),i%4?hm:cm,p.x,p.y,p.z)}
      if(!capped)for(let i=0;i<(HD?60:20);i++){const a=-Math.PI+((i*2.39996)%(Math.PI*2)),y=.24+((i*13)%7)*.012;if(Math.abs(a)<.5&&y<.25)continue;const p=P(a,y,.013);SM(H,SPH(HD?.013:.018,HD?7:4,HD?5:3),i%4?hm:cm,p.x,p.y,p.z)}
      break}
    case'curlmop':{// big loose curly mop: a thick bumpy cap, piles of curls on top and sides, ringlets falling over the forehead and frizz sticking out
      if(masked)break;const HC=[[0,.2],[.7,.19],[1.25,.16],[1.6,.115],[2.2,.1],[3.15,.09]],hc=hlF(HC),he=edge&&L.hat!=='backcap'?edge:null,flat=capped&&L.hat!=='backcap';
      SM(H,shellG(flat?.01:.03,hc,{fem,amp:.004,dd:flat?null:(a,y)=>.01*Math.pow(Math.abs(Math.sin(a*13+y*37)*Math.sin(a*7-y*61)),.5)}),hm);
      const cm=M(shade(L.hairCol,.07),HD?{shininess:30}:null),jr=i=>{const h=Math.sin(i*91.7)*43758.5;return h-Math.floor(h)},C=new THREE.Vector3(0,.15,-.012);
      const N=HD?420:34;for(let i=0;i<N;i++){const a=-Math.PI+jr(i+1)*Math.PI*2,lo=hc(a)+.004,y=lo+jr(i+5)*(.305-lo);if(he&&y>he(a)-.014)continue;const b=P(a,y,0),dir=b.clone().sub(C).normalize();
        const r=HD?.015+jr(i+9)*.011:.038+jr(i+9)*.012,o=(HD?.03:.03)+jr(i+3)*.028;b.addScaledVector(dir,o*(Math.abs(wrapA(a))<.9&&y<.25?.55:1));SM(H,SPH(r,HD?6:4,HD?5:3),i%3?hm:cm,b.x,b.y,b.z)}
      if(!flat){const K=HD?16:6;for(let i=0;i<K;i++){const a=-.85+1.7*(i+.5)/K+(jr(i+21)-.5)*.08,y0=hc(a)+.012,b=P(a,y0,.034),pts=[],len=.032+jr(i+31)*.026,tw=jr(i+41)*6;
          for(let k=0;k<=8;k++){const t=k/8;pts.push(new THREE.Vector3(b.x+Math.cos(t*9+tw)*.008,b.y-len*t,b.z+.006+Math.sin(t*9+tw)*.008+.012*t))}
          if(HD)lock(pts,.011,.011,{n:5,tk:.25});else SM(H,SPH(.02,4,3),hm,pts[8].x,pts[8].y+.01,pts[8].z)}
        const F=HD?18:6;for(let i=0;i<F;i++){const a=-Math.PI+jr(i+51)*Math.PI*2,y=.2+jr(i+61)*.1;if(Math.abs(wrapA(a))<.6&&y<.24)continue;const b=P(a,y,.05),dir=b.clone().sub(C).normalize(),pts=[];
          const len=.03+jr(i+71)*.03,tw=jr(i+81)*6;for(let k=0;k<=6;k++){const t=k/6;pts.push(b.clone().addScaledVector(dir,len*t).add(new THREE.Vector3(Math.cos(t*8+tw)*.007,Math.sin(t*8+tw)*.007-.012*t*t,0)))}
          if(HD)lock(pts,.006,.006,{n:4,tk:.4});else SM(H,SPH(.016,4,3),cm,pts[6].x,pts[6].y,pts[6].z)}}
      break}
    case'buzz':if(!masked)SM(H,shellG(.0045,hlF(HL.std),{fem,amp:.001}),hm);break;
  }
}
// ---------- headwear ----------
function hatK(H,L){const fem=L.body==='f',c=L.hatCol||'#0b0b0c',m=M(c),k=v=>()=>v;
  switch(L.hat){
    case'headset':{// gaming headset: padded band over the top, big cups over the ears, boom mic
      const e=hPt(Math.PI/2,.15,0,fem,true),hx=Math.abs(e[0]),hz=e[2],dm=M('#141416',{shininess:60}),rd=M(CLAY?'#9a9a9e':'#b3121c',{shininess:40});
      const bd=add(H,new THREE.TorusGeometry(.16,.011,6,24,Math.PI),dm,0,.17,hz);bd.scale.set((hx+.022)/.16,1,1);
      for(const sx of[-1,1]){const cu=add(H,CY(.046,.046,.034,14),dm,sx*(hx+.02),.15,hz);cu.rotation.z=Math.PI/2;const rg=add(H,new THREE.TorusGeometry(.046,.005,4,14),rd,sx*(hx+.038),.15,hz);rg.rotation.y=Math.PI/2}
      const bm=add(H,CY(.004,.004,.13,5),dm,-(hx+.01),.1,hz+.06);bm.rotation.x=1.2;bm.rotation.z=-.3;add(H,SPH(.011,8,6),dm,-(hx-.02),.075,hz+.115);break}
    case'balaclava':{const bm=TM(balaWrapHD(c),{alphaTest:.5,side:THREE.DoubleSide,det:.3,detS:70,bump:.0012});const sh=SM(H,shellG(.011,k(0),{fem,hv:1,n:40,nv:HD?20:10,wr:2,wc:2}),bm);sh.userData.noCast=1;
      SM(H,loftG([RG(-.13,.05,.05),RG(-.04,.058,.07,.07,{z:.012}),RG(.03,.072,.085,.09,{z:.02})],14),M(c,{det:.3,detS:70}));break}
    case'beanie':{SM(H,shellG(.021,hlF([[0,.205],[1.5,.17],[3.15,.14]]),{fem,dd:a=>.0025*Math.abs(Math.sin(a*26))}),m).scale.y=1.045;SM(H,shellG(.03,hlF([[0,.199],[1.5,.164],[3.15,.134]]),{fem,band:.042,nv:3}),M(shade(c,-.2)));break}
    case'snowbeanie':{SM(H,shellG(.024,hlF([[0,.199],[1.5,.164],[3.15,.134]]),{fem,dd:a=>.0016*Math.abs(Math.sin(a*30))}),CLAY?m:TM(tex(192,48,DROP.HATS.snowbeanie,null,'fabric'))).scale.y=1.045;break}
    case'flowerbeanie':{// ribbed knit beanie, small pale flower patch on the front
      SM(H,shellG(.021,hlF([[0,.205],[1.5,.17],[3.15,.14]]),{fem,dd:a=>.0025*Math.abs(Math.sin(a*26))}),m).scale.y=1.045;SM(H,shellG(.03,hlF([[0,.199],[1.5,.164],[3.15,.134]]),{fem,band:.042,nv:3}),M(shade(c,-.2)));
      const a0=.5,p=hPt(a0,.218,.034,fem,true),fg=new THREE.Group();fg.position.set(p[0],p[1]*1.045,p[2]);fg.rotation.set(-.12,a0,0);H.add(fg);const pm=M(CLAY?'#c4c4c8':'#c9c9cd',{shininess:30});
      for(let i=0;i<5;i++){const an=i/5*Math.PI*2,pe=add(fg,SPH(.011,6,4),pm,Math.cos(an)*.011,Math.sin(an)*.011,0);pe.scale.set(1,.55,.35);pe.rotation.z=an}add(fg,SPH(.006,6,4),M(CLAY?'#7a7a7e':'#55555a'),0,0,.003);break}
    case'redbrim':{SM(H,shellG(.018,hlF([[0,.218],[1.5,.19],[3.15,.18]]),{fem}),M(CLAY?c:'#ece9e2'));SM(H,shellG(.022,k(.218),{fem,a0:-.85,a1:.85,band:.07,n:14,nv:3}),M(CLAY?c:'#f2efe8'));
      SM(H,shellG(.014,hlF([[0,.2],[1.5,.178],[3.15,.17]]),{fem}),M(CLAY?c:'#121214'));
      const brim=surfG(HD?16:8,HD?4:2,(u,v,q)=>{const a=lerp(-1,1,u),p=hPt(a,.214,.018,fem,false),ext=.125*v*(1-.42*a*a);q[0]=p[0]+Math.sin(a)*ext*.45;q[1]=.214-.045*v-.03*a*a*v;q[2]=p[2]+ext},{open:1,wc:2});SM(H,brim,M(c,{side:THREE.DoubleSide,emissive:new THREE.Color(c).multiplyScalar(.08)}));break}
    case'fitted':{// structured fitted cap: tall front, flat brim, top button, side patch, made-up gothic script across the front
      const ed=HAT_EDGE.fitted,G=new THREE.Group(),s=1.2,e0=ed[0][1];G.scale.y=s;G.position.y=-e0*(s-1);H.add(G);
      const fb=(a,y)=>.017*Math.pow(Math.max(0,Math.cos(a)),1.4)*sst(e0,e0+.05,y)*(1-sst(.275,.306,y));// pushes the front panels out so the front stands up
      SM(G,shellG(.02,hlF(ed),{fem,dd:fb}),m);
      const word='Valla',lt=tex(256,72,x=>{x.font='54px UnifrakturMaguntia, serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=9;x.strokeStyle=CLAY?'#3a3a3e':'#1b0b09';x.strokeText(word,128,40);
        x.fillStyle=CLAY?'#dcdcdf':'#d3262a';x.fillText(word,128,40);x.lineWidth=1.4;x.strokeStyle=CLAY?'rgba(255,255,255,.4)':'rgba(255,190,180,.6)';x.strokeText(word,128,38)});
      SM(G,surfG(HD?20:10,HD?6:3,(u,v,q)=>{const a=lerp(-.9,.9,u);{const y=lerp(e0+.008,e0+.098,v);hPt(a,y,.0245+fb(a,y),fem,true,q)}},{open:1}),TM(lt,{transparent:true,alphaTest:.35}));
      const tp=hPt(0,.3,.02,fem,false);add(G,SPH(.012,8,6),m,0,tp[1]+.014,tp[2]-.035);
      const pp=hPt(1.38,e0+.035,.0225,fem,false),pa=add(G,BX(.004,.02,.026),M(CLAY?'#bbb':'#c9a43a'),pp[0],pp[1],pp[2]);pa.rotation.y=1.38-Math.PI/2;
      // flat brim, tipped down a little, with a darker underside and a visible edge
      const bf=(dy)=>(u,v,q)=>{const a=lerp(-1.12,1.12,u),p=hPt(a,e0+.004,.02,fem,false),ext=.15*v*(1-.42*a*a);q[0]=p[0]+Math.sin(a)*ext*.45;q[1]=e0+.002-.017*v+dy;q[2]=p[2]+ext};
      SM(H,surfG(HD?20:10,HD?4:2,bf(0),{open:1,wc:2}),M(c,{side:THREE.DoubleSide}));SM(H,surfG(HD?20:10,HD?4:2,bf(-.007),{open:1,wc:2}),M(CLAY?'#555':'#20251c',{side:THREE.DoubleSide}));
      const rim=[];for(let i=0;i<=24;i++){const q=[0,0,0];bf(-.0035)(i/24,1,q);rim.push(new THREE.Vector3(q[0],q[1],q[2]))}SM(H,sweepG(rim,()=>[.0045,.0045],4,{}),M(shade(c,-.25)));break}
    case'backcap':{// cap worn backwards: tall crown sitting high, brim pointing back over the nape, the adjuster strap across the forehead with curls in the opening
      const ed=HAT_EDGE.backcap,G=new THREE.Group(),s=1.14,e0=ed[0][1];G.scale.y=s;G.position.y=-e0*(s-1);H.add(G);
      const wm=M(c,{shininess:20}),hcM=M(L.hairCol||'#0d0b0a',HD?{shininess:30}:null);
      SM(G,shellG(.021,hlF(ed),{fem,dd:(a,y)=>.004*Math.pow(Math.max(0,-Math.cos(a)),2)*sst(.2,.3,y)}),wm);
      // the opening: an arch of hair showing through the back of the cap, which now faces forward
      const ap=a=>e0+.012+.052*Math.pow(Math.max(0,Math.cos(a/.5*Math.PI/2)),.8);
      const ct=tex(64,32,x=>{x.fillStyle=L.hairCol||'#0d0b0a';x.fillRect(0,0,64,32);for(let i=0;i<150;i++){const X=Math.random()*64,Y=Math.random()*32,r=1+Math.random()*1.6;x.strokeStyle=`rgba(255,255,255,${.05+Math.random()*.09})`;x.lineWidth=.6;x.beginPath();x.arc(X,Y,r,Math.random()*3,Math.random()*3+3.5);x.stroke()}});
      SM(G,surfG(HD?14:6,HD?6:3,(u,v,q)=>{const a=lerp(-.5,.5,u),y=lerp(e0+.006,ap(a),v);hPt(a,y,.0236,fem,true,q)},{open:1}),TM(ct,{side:THREE.DoubleSide,shininess:20}));
      // the strap: a white band across the bottom of the opening, a little metal slider, the stitched seam up the middle
      SM(G,surfG(HD?14:6,1,(u,v,q)=>{const a=lerp(-.6,.6,u),y=lerp(e0-.001,e0+.016,v);hPt(a,y,.0255,fem,true,q)},{open:1,wc:2}),M(shade(c,-.04),{side:THREE.DoubleSide}));
      for(const yy of[e0-.001,e0+.016]){const pts=[];for(let i=0;i<=12;i++){const p=hPt(lerp(-.6,.6,i/12),yy,.026,fem,true);pts.push(new THREE.Vector3(p[0],p[1],p[2]))}SM(G,sweepG(pts,()=>[.0016,.0016],3,{}),M(CLAY?'#888':'#a9a8a3'))}
      {const p=hPt(-.18,e0+.0075,.028,fem,true);const sl=add(G,BX(.018,.013,.004),M(CLAY?'#aaa':'#b5b8be',{shininess:30}),p[0],p[1],p[2]);sl.rotation.y=-.18}
      {const pts=[];for(let i=0;i<=8;i++){const y=lerp(ap(0)+.002,.31,i/8),p=hPt(0,y,.0225,fem,true);pts.push(new THREE.Vector3(p[0],p[1],p[2]))}SM(G,sweepG(pts,()=>[.0028,.0018],3,{}),M(shade(c,-.12)))}
      const tp=hPt(0,.31,.02,fem,false);add(G,SPH(.012,8,6),wm,0,tp[1]+.016,tp[2]-.03);
      for(const a of[.9,-.9,2.2,-2.2]){const p=hPt(a,.275,.022,fem,true);add(G,SPH(.003,5,3),M(shade(c,-.15)),p[0],p[1],p[2])}
      // brim, pointing backward and tipped slightly down
      const eb=e0+s*(ed[ed.length-1][1]-e0),bf=dy=>(u,v,q)=>{const a=Math.PI+lerp(-1.05,1.05,u),p=hPt(a,ed[ed.length-1][1],.02,fem,false),uc=lerp(-1.05,1.05,u),ext=.122*v*(1-.4*uc*uc);q[0]=p[0]+Math.sin(a)*ext*.45;q[1]=eb+.004-.026*v-.02*uc*uc*v+dy;q[2]=p[2]-ext};
      SM(H,surfG(HD?18:8,HD?4:2,bf(0),{open:1,wc:2}),M(c,{side:THREE.DoubleSide}));SM(H,surfG(HD?18:8,HD?4:2,bf(-.006),{open:1,wc:2}),M(CLAY?'#777':'#8d9196',{side:THREE.DoubleSide}));
      break}
    case'xxlcap':case'trucker':{const xx=L.hat==='xxlcap';SM(H,shellG(.018,hlF([[0,.218],[1.5,.19],[3.15,.18]]),{fem}),m);SM(H,shellG(.022,k(.218),{fem,a0:-.85,a1:.85,band:.07,n:14,nv:3}),CLAY?m:xx?TM(tex(96,64,x=>DROP.HATS.xxlcap(x,c),null,'fabric')):M('#d2cec6'));
      const brim=surfG(HD?16:8,HD?4:2,(u,v,q)=>{const a=lerp(-1,1,u),p=hPt(a,.218,.018,fem,false),ext=.11*v*(1-.35*a*a);q[0]=p[0]+Math.sin(a)*ext*.6;q[1]=.218-.012*v-.008*a*a*v;q[2]=p[2]+ext},{open:1,wc:2});SM(H,brim,M(shade(c,-.25),{side:THREE.DoubleSide}));break}
    case'durag':{const dm=M(c,{shininess:90,specular:0x666666});SM(H,shellG(.012,hlF([[0,.222],[1.2,.19],[1.7,.15],[2.4,.1],[3.15,.08]]),{fem}),dm);
      for(const sx of[-1,1]){const pts=[];for(let i=0;i<=6;i++){const t=i/6;pts.push(new THREE.Vector3(sx*(.02+.025*t),.1-.36*t,-.142-.02*t+.03*t*t))}SM(H,sweepG(pts,t=>[.03*(1+.3*t),.004],5,{up:new THREE.Vector3(0,0,-1)}),dm)}break}
    case'camo':{// realtree-style head wrap pulled down to the brow, folds over the crown, knotted at the nape
      const cm=TM(camoTex(c,4242,[5,2]),HD?{det:.2,detS:50,bump:.0009}:{});SM(H,shellG(.016,hlF(HAT_EDGE.camo),{fem,dd:(a,y,v)=>.0035*Math.pow(Math.abs(Math.sin(a*5+y*30)),2)+.003*sst(.6,1,v)*Math.abs(Math.sin(a*3))}),cm);
      SM(H,shellG(.02,hlF(HAT_EDGE.camo),{fem,band:.016,nv:2,a0:-1.75,a1:1.75,n:24}),cm);
      const kn=hPt(Math.PI,.15,.03,fem,true),km=TM(camoTex(c,99,[1,1]));SM(H,SPH(.026,HD?10:6,HD?8:5),km,kn[0],kn[1],kn[2]).scale.set(1.25,.85,.8);
      for(const sx of[-1,1]){const pts=[];for(let i=0;i<=5;i++){const t=i/5;pts.push(new THREE.Vector3(sx*(.012+.03*t),kn[1]-.01-.13*t,kn[2]-.012-.02*t+.03*t*t))}SM(H,sweepG(pts,t=>[.026*(1-.35*t),.004],5,{up:new THREE.Vector3(0,0,-1)}),km)}break}
    case'bandana':SM(H,shellG(.013,hlF([[0,.198],[1.5,.178],[3.15,.155]]),{fem,band:.038,nv:3}),m);add(H,SPH(.022,6,5),m,0,.18,-.168);break;
    case'hood':{const jaw=L.top==='camohoodie'&&!CLAY,hm=jaw?TM(redCamo(31),{side:THREE.DoubleSide}):M(L.topCol,{side:THREE.DoubleSide});SM(H,shellG(.05,k(-.03),{fem,a0:.78,a1:Math.PI*2-.78,nv:10,n:28,dd:(a,y,v)=>.02*(1-v)}),hm);
      if(jaw){// shark jaw: rows of white teeth down both edges of the hood opening, eyes up top
        const tw=M('#f4f2ea',{shininess:60,det:0}),Y=new THREE.Vector3(0,1,0),V=a=>new THREE.Vector3(a[0],a[1],a[2]);
        for(const sx of[-1,1])for(let y=.06;y<=.31;y+=HD?.017:.03){const p=V(hPt(sx*.8,y,.056,fem,true)),q=V(hPt(sx*.55,y-.006,.05,fem,true)),dir=q.sub(p).normalize(),t=add(H,CN(HD?.0062:.008,HD?.02:.024,4),tw,p.x+dir.x*.008,p.y+dir.y*.008,p.z+dir.z*.008);t.quaternion.setFromUnitVectors(Y,dir)}
        for(const sx of[-1,1]){const e=hPt(sx*1.05,.29,.062,fem,true);add(H,SPH(.014,HD?12:6,HD?8:4),M('#f6f6f2',{det:0}),e[0],e[1],e[2]).scale.set(1,1,.5);add(H,SPH(.0065,HD?10:5,HD?6:4),M('#0a0a0a',{det:0}),e[0]+sx*.004,e[1],e[2]+.006)}}
      break}
  }
}
function eyewearK(H,L){const fem=L.body==='f',k=v=>()=>v;
  switch(L.eyes){
    case'shield':SM(H,shellG(.024,k(.126),{fem,a0:-1.3,a1:1.3,band:.042,n:18,nv:3}),M('#050505',{shininess:140,specular:0xffffff,side:THREE.DoubleSide}));break;
    case'slim':SM(H,shellG(.021,k(.128),{fem,a0:-1.05,a1:1.05,band:.031,n:14,nv:2}),M('#2a0006',{shininess:120,specular:0xffffff,side:THREE.DoubleSide}));break;
    case'rimless':{const m=M('#ff1a3a',{transparent:true,opacity:.7,shininess:120});for(const sx of[-1,1]){const p=hPt(sx*fA(FX.eye[0]),FX.eye[1],.02,fem,true),gp=new THREE.Group();gp.position.set(p[0],p[1],p[2]);gp.rotation.y=sx*.3;H.add(gp);add(gp,CY(.027,.027,.004,10),m).rotation.x=Math.PI/2}
      add(H,CY(.0025,.0025,.05,4),M('#cfd3d8',shiny),0,.15,hPt(0,.15,.02,fem,true)[2]).rotation.z=Math.PI/2;break}
    case'specs':{// black rectangular frames, clear lenses
      const fm=M('#0b0b0c',{shininess:70,specular:0x666666}),lm=M('#dfe8ee',{transparent:true,opacity:.16,shininess:160,specular:0xffffff});
      for(const sx of[-1,1]){const p=hPt(sx*fA(FX.eye[0]+.004),FX.eye[1]+.002,.024,fem,true),gp=new THREE.Group();gp.position.set(p[0],p[1],p[2]);gp.rotation.y=sx*.2;H.add(gp);
        add(gp,BX(.064,.009,.007),fm,0,.019,0);add(gp,BX(.064,.006,.007),fm,0,-.018,0);for(const e of[-1,1])add(gp,BX(.007,.043,.007),fm,e*.0315,0,0);add(gp,BX(.058,.034,.002),lm,0,0,0).userData.noEdge=1;
        const q0=hPt(sx*fA(FX.eye[0]+.036),FX.eye[1]+.016,.016,fem,true),q1=hPt(sx*1.48,.152,.012,fem,true),a=new THREE.Vector3(...q0),b=new THREE.Vector3(...q1),t=add(H,BX(.006,.008,a.distanceTo(b)),fm,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);t.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(b,a,new THREE.Vector3(0,1,0)))}
      const bz=hPt(0,FX.eye[1]+.01,.022,fem,true);add(H,BX(.02,.006,.006),fm,0,FX.eye[1]+.01,bz[2]);break}
    case'goggles':{const m=M('#111',{shininess:100,specular:0xffffff});for(const sx of[-1,1]){const p=hPt(sx*fA(FX.eye[0]),FX.eye[1],.018,fem,true),gp=new THREE.Group();gp.position.set(p[0],p[1],p[2]);gp.rotation.y=sx*.3;H.add(gp);add(gp,CY(.032,.032,.03,8),m).rotation.x=Math.PI/2;add(gp,CY(.026,.026,.032,8),M('#3a0a10',{shininess:150,specular:0xffffff}),0,0,.002).rotation.x=Math.PI/2}
      SM(H,shellG(.01,k(.128),{fem,band:.03,nv:2}),M('#222'));break}
  }
}
// ---------- jewellery drapes over whatever the torso is wearing (TD = top thickness) ----------
function neckK(g,L,B,TD){const sil=M('#d9dde3',{shininess:120,specular:0xffffff}),ice=M('#eef9ff',{shininess:150,specular:0xffffff,emissive:0x223344});
  const chain=(drop,r,m)=>{const pts=[],N=HD?40:16;for(let i=0;i<=N;i++){const a=-Math.PI+i/N*Math.PI*2,c=Math.max(0,Math.cos(a)),y=B.top-.012-drop*Math.pow(c,1.6),rp=rPt(ringAt(B.tor,y),a,TD+r+.004);pts.push(new THREE.Vector3(rp[0],y,rp[2]))}SM(g,sweepG(pts,()=>[r,r],5,{up:new THREE.Vector3(0,1,0),wire:false}),m)};
  const front=(drop,off)=>{const y=B.top-.012-drop,rp=rPt(ringAt(B.tor,y),0,TD+off);return [rp[2],y]};
  switch(L.neck){
    case'silver':{chain(.15,.0045,sil);const [z,y]=front(.15,.012);add(g,BX(.03,.045,.008),sil,0,y-.028,z);break}
    case'tennis':{chain(.115,.0042,ice);chain(.145,.0042,ice);break}
    case'glove':{const gold=M('#d8ac3c',{shininess:130,specular:0xfff0b0,emissive:0x2a1e00});chain(.15,.0052,gold);
      if(HD){const N=30;for(let i=1;i<N;i++){const a=-Math.PI+i/N*Math.PI*2,c=Math.max(0,Math.cos(a)),y=B.top-.012-.15*Math.pow(c,1.6),rp=rPt(ringAt(B.tor,y),a,TD+.009);add(g,new THREE.TorusGeometry(.0045,.0016,4,6),gold,rp[0],y,rp[2]).rotation.y=a+(i%2)*.8}}
      const [z,y]=front(.15,.022),gv=new THREE.Group();gv.position.set(0,y-.042,z);gv.rotation.x=-.1;g.add(gv);
      add(gv,SPH(.021,HD?12:6,HD?9:4),gold,0,0,0).scale.set(1,1.12,.78);add(gv,SPH(.009,HD?8:4,HD?6:3),gold,.017,-.004,.006).scale.set(1,1.3,.9);
      add(gv,CY(.014,.013,.016,HD?10:6),gold,0,-.026,0);add(gv,new THREE.TorusGeometry(.005,.0015,4,8),gold,0,.026,0);break}
    case'cuban':{chain(.12,.012,ice);const [z,y]=front(.12,.028),cr=new THREE.Group();cr.position.set(0,y-.07,z);g.add(cr);add(cr,BX(.035,.12,.02),ice);add(cr,BX(.09,.03,.02),ice,0,.025,0);break}
    case'choker':{const y=B.hy-.018,r=ringAt(B.neck,y);SM(g,loftG([RG(y-.014,r.w+.008,r.f+.008),RG(y+.014,r.w+.008,r.f+.008)],16),M('#111',{shininess:60}));for(let i=0;i<10;i++){const a=-Math.PI+i/10*Math.PI*2,p=rPt(r,a,.008),c=add(g,CN(.009,.032,4),sil,p[0],y,p[2]);c.rotation.order='YXZ';c.rotation.set(Math.PI/2,a,0)}break}
    case'padlock':{chain(.14,.007,sil);const [z,y]=front(.14,.022);add(g,BX(.055,.065,.028),sil,0,y-.045,z);add(g,new THREE.TorusGeometry(.018,.005,4,8),sil,0,y-.008,z);break}
    case'anchor':{// chunky iced link chain with an oversized iced anchor
      chain(.16,.0085,ice);if(HD){const N=26;for(let i=1;i<N;i++){const a=-Math.PI+i/N*Math.PI*2,c=Math.max(0,Math.cos(a)),y=B.top-.012-.16*Math.pow(c,1.6),rp=rPt(ringAt(B.tor,y),a,TD+.0125);add(g,SPH(.0105,8,6),ice,rp[0],y,rp[2]).scale.set(1,.85,.8)}}
      const [z,y]=front(.16,.03),an=new THREE.Group();an.position.set(0,y-.07,z);an.rotation.x=-.08;g.add(an);
      add(an,new THREE.TorusGeometry(.011,.0038,6,HD?14:8),ice,0,.058,0);add(an,BX(.013,.088,.011),ice,0,.006,0);add(an,BX(.058,.012,.011),ice,0,.034,0);
      const arc=add(an,new THREE.TorusGeometry(.034,.0065,6,HD?20:8,Math.PI),ice,0,-.02,0);arc.rotation.z=Math.PI;
      for(const sx of[-1,1]){const f=add(an,CN(.011,.022,4),ice,sx*.036,-.014,0);f.rotation.z=-sx*.45}
      add(an,SPH(.008,6,5),ice,0,-.054,0);break}
    case'crosses':{// loaded silver chain: alternating crosses and round medallions all along the front, a bigger cross in the middle
      const sil=M(CLAY?'#b4b4b8':'#e4e8ec',HD?{shininess:110,specular:0x444444,metalness:.45}:{shininess:110,specular:0xffffff});chain(.18,.0045,sil);const n=HD?11:7;for(let i=0;i<n;i++){const a=lerp(-.95,.95,i/(n-1)),c=Math.max(0,Math.cos(a)),y=B.top-.012-.18*Math.pow(c,1.6),rp=rPt(ringAt(B.tor,y),a,TD+.012),pg=new THREE.Group();pg.position.set(rp[0],y-.018,rp[2]);pg.rotation.y=a;pg.rotation.x=-.12;g.add(pg);
        const big=i===(n-1)/2;if(i%2===0||big){const k=big?1.6:1;add(pg,BX(.0085*k,.032*k,.0045),sil,0,-.004*k,0);add(pg,BX(.022*k,.0075*k,.0045),sil,0,.004*k,0)}else{const md=add(pg,CY(.012,.012,.004,HD?14:7),sil,0,-.002,0);md.rotation.x=Math.PI/2;if(HD){const rim=add(pg,new THREE.TorusGeometry(.012,.0016,4,14),sil,0,-.002,0)}}
        add(pg,new THREE.TorusGeometry(.0035,.001,4,6),sil,0,.014+(big?.008:0),0)}break}
    case'beads':{// long strand of white seed beads broken up by short navy-purple runs
      const wh=M(CLAY?'#c8c8cc':'#f2f0ea',{shininess:70,det:0}),pu=M(CLAY?'#6a6a70':'#2e2470',{shininess:70,det:0}),N=HD?150:46,drop=.31;
      for(let i=0;i<N;i++){const a=-Math.PI+(i+.5)/N*Math.PI*2,c=Math.max(0,Math.cos(a)),y=B.top-.01-drop*Math.pow(c,1.5),rp=rPt(ringAt(B.tor,y),a,TD+.006);add(g,SPH(HD?.0042:.0065,5,4),(i%11)<3?pu:wh,rp[0],y,rp[2])}break}
    case'pearlcross':{// tight pearl strand with an iced cross hanging in the middle
      const pr=M(CLAY?'#cfcfd3':'#f4f2ec',{shininess:120,specular:0xbbbbbb,det:0}),N=HD?90:34,drop=.12;
      for(let i=0;i<N;i++){const a=-Math.PI+(i+.5)/N*Math.PI*2,c=Math.max(0,Math.cos(a)),y=B.top-.012-drop*Math.pow(c,1.5),rp=rPt(ringAt(B.tor,y),a,TD+.006);add(g,SPH(HD?.0048:.007,6,4),pr,rp[0],y,rp[2])}
      const [z,y]=front(drop,.016),cr=new THREE.Group();cr.position.set(0,y-.05,z);cr.rotation.x=-.1;g.add(cr);add(cr,BX(.016,.07,.008),ice,0,0,0);add(cr,BX(.048,.015,.008),ice,0,.013,0);add(cr,new THREE.TorusGeometry(.005,.0016,4,8),ice,0,.04,0);break}
    case'icecross':{// thin gold chain with a big iced cross, and a longer thin silver chain hanging below it
      const gd=M(CLAY?'#cfcfd3':'#d9b45a',{shininess:110,specular:0xfff0b0,det:0}),sv=M(CLAY?'#b4b4b8':'#dfe3e8',{shininess:110,specular:0xffffff,det:0});
      chain(.12,.0028,gd);chain(.27,.0021,sv);
      const [z,y]=front(.12,.018),cr=new THREE.Group();cr.position.set(0,y-.056,z);cr.rotation.x=-.08;g.add(cr);
      add(cr,BX(.02,.088,.008),gd,0,0,0);add(cr,BX(.06,.019,.008),gd,0,.018,0);add(cr,new THREE.TorusGeometry(.006,.0018,4,8),gd,0,.05,0);
      for(let i=0;i<7;i++)add(cr,SPH(.0058,6,4),ice,0,.037-i*.0122,.0046);for(const x of[-.023,-.0115,.0115,.023])add(cr,SPH(.0058,6,4),ice,x,.018,.0046);
      const [z2,y2]=front(.27,.012);add(g,SPH(.0065,6,5),sv,0,y2-.01,z2);break}
    case'goldcross':{// gold bead chain with a cross of iced balls
      const gd=M(CLAY?'#cfcfd3':'#d8a93a',{shininess:110,specular:0xfff0b0,det:0}),N=HD?60:24,drop=.2;
      for(let i=0;i<N;i++){const a=-Math.PI+(i+.5)/N*Math.PI*2,c=Math.max(0,Math.cos(a)),y=B.top-.012-drop*Math.pow(c,1.3),rp=rPt(ringAt(B.tor,y),a,TD+.008);add(g,SPH(HD?.0078:.009,8,6),gd,rp[0],y,rp[2])}
      const [z,y]=front(drop,.02),cr=new THREE.Group();cr.position.set(0,y-.045,z);cr.rotation.x=-.12;g.add(cr);
      add(cr,BX(.008,.05,.006),gd,0,0,0);add(cr,BX(.05,.008,.006),gd,0,.004,0);add(cr,new THREE.TorusGeometry(.005,.0016,4,8),gd,0,.032,0);
      for(const [x,yy] of [[0,.024],[0,-.024],[.025,.004],[-.025,.004]])add(cr,SPH(.0092,8,6),ice,x,yy,.003);add(cr,SPH(.0105,8,6),ice,0,.004,.005);break}
    case'rosary':{chain(.26,.0045,M('#1a1a1a'));const [z,y]=front(.26,.01);add(g,BX(.02,.09,.01),M('#b0001a'),0,y-.05,z);add(g,BX(.06,.02,.01),M('#b0001a'),0,y-.03,z);break}
  }
}
// ---------- sneakers / boots: lofted heel-to-toe, sole, collar, tongue, laces ----------
const SHOEB=new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0),new THREE.Vector3(0,0,1),new THREE.Vector3(0,1,0));
const SHOEP={
  lowtop:[[-.112,.03,.05],[-.1,.046,.088],[-.07,.052,.102],[-.035,.053,.096],[0,.054,.094],[.04,.056,.08],[.08,.057,.066],[.12,.055,.055],[.155,.049,.046],[.18,.038,.038],[.198,.014,.03]],
  hitop:[[-.112,.03,.06],[-.1,.046,.15],[-.075,.052,.2],[-.035,.054,.205],[0,.055,.19],[.035,.056,.13],[.07,.057,.085],[.11,.055,.066],[.145,.05,.055],[.17,.042,.047],[.19,.028,.04],[.2,.01,.034]],
  boots:[[-.11,.034,.07],[-.098,.05,.2],[-.07,.055,.27],[-.03,.056,.27],[.005,.057,.25],[.04,.058,.15],[.075,.058,.1],[.11,.056,.085],[.145,.052,.075],[.17,.044,.066],[.19,.03,.058],[.2,.012,.05]],
  runner:[[-.112,.028,.045],[-.1,.044,.085],[-.07,.05,.095],[-.035,.051,.09],[0,.052,.088],[.04,.053,.074],[.08,.053,.06],[.12,.05,.048],[.155,.044,.04],[.18,.032,.034],[.198,.012,.028]],
  skate:[[-.112,.034,.05],[-.1,.05,.095],[-.07,.058,.11],[-.035,.059,.105],[0,.06,.1],[.04,.061,.085],[.08,.06,.07],[.12,.058,.06],[.155,.052,.052],[.18,.04,.046],[.198,.016,.04]]};
SHOEP.platform=SHOEP.boots;
SHOEP.hikers=[[-.114,.032,.07],[-.102,.049,.16],[-.078,.055,.2],[-.035,.057,.2],[0,.058,.18],[.04,.059,.135],[.075,.0595,.1],[.11,.0585,.085],[.145,.054,.075],[.17,.046,.066],[.19,.032,.055],[.201,.013,.046]];
SHOEP.clogs=[[-.115,.03,.055],[-.1,.048,.064],[-.06,.054,.066],[-.025,.057,.07],[.005,.059,.098],[.045,.0615,.107],[.09,.0625,.1],[.13,.06,.085],[.165,.051,.066],[.19,.034,.05],[.203,.013,.04]];
// green, sail and grey court sneaker: suede mudguard, net quarter, lace wings, two-tone midsole with a heel window, gum sole. No marks.
const PINE='#1d5c46',COURTP=[[-.113,.03,.075],[-.106,.044,.14],[-.09,.051,.168],[-.06,.054,.168],[-.03,.055,.158],[0,.056,.136],[.03,.057,.11],[.06,.058,.088],[.09,.058,.073],[.12,.056,.063],[.15,.0505,.054],[.17,.0435,.048],[.184,.0345,.043],[.194,.024,.039],[.2005,.011,.035]];
function netTex(){return tex(32,32,x=>{x.fillStyle='#b9b5a8';x.fillRect(0,0,32,32);x.strokeStyle='rgba(40,40,36,.6)';x.lineWidth=1;for(let i=-32;i<64;i+=5){x.beginPath();x.moveTo(i,0);x.lineTo(i+32,32);x.stroke();x.beginPath();x.moveTo(i+32,0);x.lineTo(i,32);x.stroke()}},[2,1])}
function courtK(G,L){const s0=.036,lt=new THREE.Color(L.shoeCol).getHSL({}).l>.55,c=v=>CLAY?'#98989c':v,ac=c(L.des.shoes?'#b0001a':lt?PINE:L.shoeCol),D=THREE.DoubleSide;
  const sail=M(c('#dcd6c6'),{shininess:34}),wht=M(c('#e9e5da'),{shininess:22}),grn=M(ac,{shininess:40}),gum=M(c('#b5803f'),{shininess:18}),dk=M(c('#26382f')),net=CLAY?M(c('')):TM(netTex(),{side:D}),sD=M(c('#7d7d7a'),{shininess:3,side:D}),lD=M(c('#dcd6c6'),{shininess:34,side:D}),gD=M(ac,{shininess:45,side:D});
  const mk=(RS,m,n,o)=>SM(G,xformG(loftG(RS,n,o),SHOEB,true),m),U=COURTP.map(([f,w,h])=>{const hh=(h-s0)/2+.01;return RG(f,w,hh,hh,{z:s0+(h-s0)/2-.006,p:2.35})}),q=[0,0,0];
  const top=f=>{const r=ringAt(U,f);return r.z+r.f},on=(f,a,d)=>{rPt(ringAt(U,f),a,d,q);return [q[0],q[2],f]};
  mk(U,sail,20,{cap0:1,cap1:1,wc:2});
  // panel on both sides: fn(u,v) -> [f, angle from the top], d is how far it stands off
  const pan=(fn,d,m,nu,nv,w)=>{for(const s of[-1,1])SM(G,surfG(HD?nu:Math.max(2,nu>>1),HD?nv:2,(u,v,o)=>{const [f,a]=fn(u,v),e=on(f,s*a,d*(.35+.65*Math.min(1,8*Math.min(u,1-u,v,1-v)))+.0012);o[0]=e[0];o[1]=e[1];o[2]=e[2]},{open:1,wire:!!w,wc:3,wr:2}),m)};
  const mg=f=>lin([[-.005,1.95],[.03,1.62],[.06,1.3],[.1,1.12],[.14,.98],[.165,.72],[.182,.35],[.193,0]],f);
  pan((u,v)=>{const f=lerp(-.005,.1985,u);return [f,lerp(mg(f),2.45,v)]},.0042,sD,18,5,1);
  pan((u,v)=>[lerp(-.045,.05,u)-.012*v,lerp(.66+.12*u,1.62-.1*u,v)],.0022,net,8,4);
  pan((u,v)=>[lerp(-.1115,-.05-.014*v,u),lerp(1.0,2.3,v)],.0042,lD,6,5,1);
  pan((u,v)=>[lerp(-.012,.088,u),lerp(.36,.58+.05*u,v)],.0048,lD,8,2);
  pan((u,v)=>{const w=lerp(.034,.011,v);return [.018-.03*v+(u-.5)*w,lerp(.5,2.05,v)]},.0062,lD,3,8);
  pan((u,v)=>[lerp(-.058,-.034,u)+.02*v,lerp(.42,1.45,v)],.0056,lD,3,6);
  for(const s of[-1,1])for(let i=0;i<4;i++){const f=.002+i*.024,p=on(f,s*(.47+.02*i),.0075);const e=add(G,BX(.012,.007,.013),gD,p[0],p[1],p[2]);e.rotation.z=-s*.5}
  // midsole: white toe, color through the middle, pale heel with a clear window
  const W=[[-.12,.03],[-.107,.05],[-.07,.0575],[0,.0585],[.08,.0625],[.15,.0565],[.172,.0495],[.188,.039],[.199,.0275],[.2055,.013]],sl=(z0,z1,d,m,f0,f1,o)=>mk((f0==null?W.map(([f,w])=>RG(f,w)):cut(W.map(([f,w])=>RG(f,w)),f0,f1,.03)).map(r=>RG(r.y,r.w+d,(z1-z0)/2,(z1-z0)/2,{z:(z0+z1)/2,p:3.4})),m,16,Object.assign({cap0:1,cap1:1,wire:false},o||{}));
  sl(.006,s0+.005,.006,wht,null,null,{wire:true,wc:2});sl(.0105,s0+.006,.0078,grn,-.088,.056);sl(0,.0095,.0074,gum);
  if(HD){for(const s of[-1,1]){const x=s*(.0585+.0078);add(G,BX(.004,.013,.034),M(c('#dfe9ea'),{shininess:120,specular:0xffffff}),x-.0004*s,.021,-.046);add(G,BX(.0045,.004,.036),dk,x-.0004*s,.0135,-.046);for(let i=0;i<4;i++)add(G,BX(.0035,.0035,.008),wht,x+.0012*s,.031,.0+i*.012)}}
  // heel tab with a pull loop, collar, lining, tongue with a blank tag, flat laces
  const ht=add(G,BX(.05,.05,.01),wht,0,.137,-.1125);ht.rotation.x=.12;add(G,BX(.034,.007,.004),grn,0,.139,-.1185).rotation.x=.12;add(G,BX(.034,.007,.004),grn,0,.127,-.1175).rotation.x=.12;add(G,BX(.02,.02,.006),grn,0,.17,-.108);
  const cl=[],N=HD?26:12;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,f=-.05+Math.cos(a)*.045;cl.push(new THREE.Vector3(Math.sin(a)*.041,top(f)-.002-.012*Math.pow(Math.abs(Math.sin(a)),2),f))}
  SM(G,sweepG(cl,()=>[.0105,.0115],8,{up:new THREE.Vector3(0,1,0),wr:3,wc:4}),sail);
  add(G,CY(.036,.034,.014,14),grn,0,top(-.05)-.006,-.05).scale.set(1,1,1.12);add(G,CY(.031,.031,.01,14),dk,0,top(-.05)+.0005,-.05).scale.set(1,1,1.1);
  const tg=new THREE.Group();tg.position.set(0,top(.0)+.004,.002);tg.rotation.x=-.62;G.add(tg);add(tg,BX(.058,.075,.012),sail,0,.024,0);add(tg,BX(.034,.02,.004),grn,0,.045,.007);add(tg,BX(.022,.003,.002),wht,0,.048,.0095);add(tg,BX(.022,.003,.002),wht,0,.042,.0095);
  for(let i=0;i<6;i++){const f=.0+i*.0175,y=top(f)+.0045,k=(top(f+.01)-top(f-.01))/.02;add(G,BX(.064-.002*i,.005,.0095),wht,0,y,f).rotation.set(-Math.atan(k),i%2?.22:-.22,0)}
}
// ---------- photo sneakers (art in kicks.js): the upper is one skin from the sole line to the topline, both halves share one painted sheet ----------
const KOL=(()=>{const P=[],n=90,pw=(v,e)=>Math.pow(Math.max(0,v),e);for(let i=0;i<=n;i++){const q=i/n*Math.PI/2;P.push([.058*pw(Math.sin(q),.87),.09+.1125*pw(Math.cos(q),.8)])}for(let i=1;i<40;i++){const t=i/40;P.push([lerp(.058,.0515,sst(0,1,t))-.0022*Math.sin(t*Math.PI),lerp(.09,-.045,t)])}for(let i=n;i>=0;i--){const q=i/n*Math.PI/2;P.push([.0515*pw(Math.sin(q),.87),-.045-.0695*pw(Math.cos(q),.84)])}
  const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1],O=[];let j=1;for(let i=0;i<=256;i++){const w=i/256*T;while(j<L.length-1&&L[j]<w)j++;const t=(w-L[j-1])/((L[j]-L[j-1])||1);O.push([lerp(P[j-1][0],P[j][0],t),lerp(P[j-1][1],P[j][1],t)])}return O})();
const kob=u=>{u=Math.max(0,Math.min(1,u))*256;const i=Math.min(255,u|0),t=u-i,a=KOL[i],b=KOL[i+1],p=KOL[Math.max(0,i-2)],q=KOL[Math.min(256,i+3)];let nx=-(q[1]-p[1]),nf=q[0]-p[0];if(u<1){nx=0;nf=1}else if(u>255){nx=0;nf=-1}const l=Math.hypot(nx,nf)||1;return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),nx/l,nf/l]};
const KGEO={};function kGeo(id){if(KGEO[id])return KGEO[id];const K=KICKS.SPEC[id],k=K.top,N=k.length,lift=f=>K.lift*Math.pow(Math.max(0,(f-.13)/.07),2);
  const top=u=>{let i=0;while(i<N-2&&u>k[i+1][0])i++;const b=k[i],c=k[i+1],a=k[Math.max(0,i-1)],d=k[Math.min(N-1,i+2)],h=c[0]-b[0],t=Math.max(0,Math.min(1,(u-b[0])/h)),t2=t*t,t3=t2*t;return [1,2,3].map(j=>{const m0=i?(c[j]-a[j])/(c[0]-a[0])*h:0,m1=i<N-2?(d[j]-b[j])/(d[0]-b[0])*h:0;return (2*t3-3*t2+1)*b[j]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[j]+(t3-t2)*m1})};
  const raw=(u,v)=>{const B=kob(u),T=top(u),y0=K.s(B[1])-.005,dy=T[1]-y0,c=1-sst(.42,.66,u),k1=.5,k2=lerp(.3,.58,c),e=.0045,bx=B[0]-T[0],bf=B[1]-T[2],w=1-v,A=w*w*w,Bz=3*w*w*v,C=3*w*v*v,E=v*v*v;
    const x1=B[0]+B[2]*e,f1=B[1]+B[3]*e,y1=y0+dy*k1,x2=T[0]+bx*k2+B[2]*.003*(1-c),f2=T[2]+bf*k2+B[3]*.003*(1-c),y2=T[1]-dy*lerp(.36,.02,c),f=A*B[1]+Bz*f1+C*f2+E*T[2];return [A*B[0]+Bz*x1+C*x2+E*T[0],A*y0+Bz*y1+C*y2+E*T[1]+lift(f),f]};
  const at=(u,v,d)=>{const p=raw(u,v);if(!d)return p;const e=.006,a=raw(Math.max(0,u-e),v),b=raw(Math.min(1,u+e),v),c=raw(u,Math.max(0,v-e)),g=raw(u,Math.min(1,v+e)),U=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],V=[g[0]-c[0],g[1]-c[1],g[2]-c[2]];let n=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]];if(u<.004||u>.996)n[0]=0;const l=Math.hypot(n[0],n[1],n[2])||1;return [p[0]+n[0]/l*d,p[1]+n[1]/l*d,p[2]+n[2]/l*d]};
  // find the spot on the skin that a side-view (or top-view) point belongs to
  const GU=90,GV=30,g=[];for(let i=0;i<=GU;i++)for(let j=0;j<=GV;j++)g.push([i/GU,j/GV,raw(i/GU,j/GV)]);
  const inv=(i0,a,i1,b)=>{let m=1e9,h=null;for(const q of g){const p=q[2],d=(p[i0]-a)**2+(p[i1]-b)**2;if(d<m){m=d;h=q}}let u=h[0],v=h[1];for(let n=0;n<4;n++){const p=raw(u,v),e=.004,pu=raw(u+e,v),pv=raw(u,v+e),A=(pu[i0]-p[i0])/e,B=(pv[i0]-p[i0])/e,C=(pu[i1]-p[i1])/e,D=(pv[i1]-p[i1])/e,dt=A*D-B*C;if(Math.abs(dt)<1e-6)break;const ra=a-p[i0],rb=b-p[i1];u=Math.max(-.02,Math.min(1.02,u+Math.max(-.05,Math.min(.05,(ra*D-rb*B)/dt))));v=Math.max(-.05,Math.min(1.05,v+Math.max(-.1,Math.min(.1,(rb*A-ra*C)/dt))))}return [u*360,(1-v)*140]};
  const fu=f=>{let i=0;while(i<255&&KOL[i+1][1]>f)i++;const a=KOL[i],b=KOL[i+1];return Math.max(0,Math.min(1,(i+(a[1]-f)/((a[1]-b[1])||1))/256))};
  const map={S:(f,y)=>inv(2,f,1,y),T:(f,x)=>{const q=inv(2,f,0,Math.max(0,x));return x<0?[q[0]+x*700,q[1]]:q},F:(u,v)=>[u*360,(1-v)*140],P:(f,y)=>[fu(f)*360,190-y/K.s(f)*50]};
  const ut=f=>{let a=.3,b=.7;for(let i=0;i<22;i++){const m=(a+b)/2;top(m)[2]>f?a=m:b=m}return (a+b)/2};
  return KGEO[id]={K,top,at,map,lift,ut}}
function kickK(G,L){const id=L.shoes,{K,top,at,map,lift,ut}=kGeo(id),D=THREE.DoubleSide,cl=c=>CLAY?'#98989c':c,acc=L.des.shoes?'#b0001a':L.shoeCol&&L.shoeCol!=='#000000'?L.shoeCol:K.acc;G.position.z=.036;
  const m=L._km||(L._km=CLAY?M('#98989c',{side:D}):TM(tex(440,190,x=>KICKS.sheet(x,id,acc,map),null,null),{side:D,shininess:K.shin,det:id==='micmule'?0:.7,bump:id==='micmule'?0:.0007,detS:id==='micmule'?3:60}));
  const uvs=(geo,fn)=>{const u=geo.attributes.uv;for(let i=0;i<u.count;i++){const q=fn(u.getX(i),u.getY(i));u.setXY(i,q[0]/440,1-q[1]/190)}const p=geo.attributes.position,n=geo.attributes.normal;if(n)for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))<1e-5){const y=n.getY(i),z=n.getZ(i),l=Math.hypot(y,z)||1;n.setXYZ(i,0,y/l,z/l)}return geo};
  const nu=HD?44:14,nv=HD?12:4,rows=[[0,-.0035],[.05,-.0004],[.3,.0004],[.7,.0004],[.93,-.0002],[1,-.0028],[1.015,-.0085]];
  for(const s of[-1,1]){const U=u=>s>0?u:1-u;
    SM(G,uvs(surfG(nu,nv,(u,v,o)=>{const p=at(U(u),v);o[0]=p[0]*s;o[1]=p[1];o[2]=p[2]},{open:1,wc:4,wr:3}),(u,v)=>[U(u)*360,(1-v)*140]),m);
    // the sole wall
    SM(G,uvs(surfG(nu,rows.length-1,(u,v,o,i)=>{const b=kob(U(u)),r=rows[i],d=K.d+r[1],y=K.s(b[1])*r[0];o[0]=(b[0]+b[2]*d)*s;o[2]=b[1]+b[3]*d;o[1]=y+lift(b[1])*(1-.0*r[0]);o[3]=Math.min(1,r[0])},{open:1,wc:4,wr:3}),(u,v)=>[U(u)*360,189.6-v*49.2]),m);
    // raised panels lift the same art off the skin
    if(HD)K.relief((P,d,hard)=>{const W=P.map(p=>({x:p[0],y:p[1]})),sh=hard?W:KICKS.cat(P,1,3).map(p=>({x:p[0],y:p[1]})),x0=Math.max(0,Math.min(...sh.map(p=>p.x))),x1=Math.max(...sh.map(p=>p.x)),sp=x=>{let lo=9,hi=-9;for(let i=0;i<sh.length;i++){const a=sh[i],b=sh[(i+1)%sh.length];if((a.x-x)*(b.x-x)<=0){const t=Math.abs(b.x-a.x)<1e-6?0:(x-a.x)/(b.x-a.x),y=a.y+(b.y-a.y)*t;lo=Math.min(lo,y,Math.abs(b.x-a.x)<1e-6?b.y:y);hi=Math.max(hi,y,Math.abs(b.x-a.x)<1e-6?b.y:y)}}return [Math.max(0,lo),Math.min(1,hi)]};
      const g=uvs(surfG(hard?8:22,hard?6:6,(u,v,o)=>{const a=lerp(x0+1e-4,x1-1e-4,U(u)),q=sp(a),b=lerp(q[0],q[1],v),tt=(a-x0)/(x1-x0),e=Math.min(1,(hard?7:14)*Math.min(x0>0?tt:1,1-tt,hard?v:1,1-v)),p=at(a,b,.0004+d*e);o[0]=p[0]*s;o[1]=p[1];o[2]=p[2]},{open:1,wire:false}),(u,v)=>{const a=lerp(x0+1e-4,x1-1e-4,U(u)),q=sp(a);return [a*360,(1-lerp(q[0],q[1],v))*140]});SM(G,g,m)});
  }
  // underside, insole, lining wall
  const bot=M(cl('#141416'),{side:D});SM(G,surfG(HD?28:10,2,(u,v,o)=>{const w=u*2,b=kob(w>1?2-w:w),q=w>1?-1:1;o[0]=(b[0]+b[2]*(K.d-.003))*q*v;o[1]=.0006+lift(b[1]);o[2]=lerp(.04,b[1]+b[3]*(K.d-.003),v)},{open:1,wire:false}),bot);
  const lin0=id==='icehigh'?acc:K.lining||'#1a1a1c',lm=M(cl(lin0),{side:D}),U0=.625;
  SM(G,surfG(HD?28:10,3,(u,v,o)=>{const w=u*2-1,q=w<0?-1:1,uu=lerp(1,U0,Math.abs(w)),T=top(uu),k=1-.1-.05*v;o[0]=T[0]*k*q;o[1]=lerp(T[1]-.001,Math.max(K.s(0)+.008,T[1]-.075),v);o[2]=lerp(-.05,T[2],k)},{open:1,wire:false}),lm);
  add(G,CY(.036,.036,.004,14),lm,0,K.s(-.05)+.01,-.05).scale.set(1,1,1.3);
  // padded collar
  const cp=[],N=HD?30:14;for(let i=0;i<=N;i++){const w=i/N*2-1,T=top(lerp(1,U0,Math.abs(w)));cp.push(new THREE.Vector3(T[0]*(w<0?-1:1)*.97,T[1]-.0008,lerp(-.05,T[2],.97)))}
  SM(G,sweepG(cp,()=>K.roll?[.0062,.0052]:[.003,.0026],HD?8:6,{up:new THREE.Vector3(0,1,0),wr:4,wc:4,cap0:1,cap1:1}),K.roll?lm:M(cl(lin0)));
  // tongue: runs under the laces and stands up in front of the shin
  const tg=K.tongue,pants=!['shorts','jorts','skirt'].includes(L.bottom),ty=pants?Math.min(tg.y,.182):tg.y,ue=ut(.012),tp=[],W=[];
  for(let i=0;i<=5;i++){const T=top(lerp(ut(.079),ue,i/5));tp.push([0,T[1]+[-.0075,-.003,0,.0005,.0005,.0005][i],T[2]]);W.push(lerp(.013,tg.w*.8,i/5))}const e=tp[5];tp.push([0,lerp(e[1],ty,.5),lerp(e[2],tg.f,.55)],[0,lerp(e[1],ty,.86),lerp(e[2],tg.f,.9)],[0,ty,tg.f]);W.push(tg.w*.95,tg.w,tg.w*.8);
  const tn=tp.length-1,tl=[0];for(let i=1;i<=tn;i++)tl.push(tl[i-1]+Math.hypot(tp[i][1]-tp[i-1][1],tp[i][2]-tp[i-1][2]));
  const tgeo=surfG(HD?18:8,tn,(u,v,o,i)=>{const a=u*Math.PI*2,sn=Math.sin(a),cs=Math.cos(a),A=tp[Math.max(0,i-1)],B=tp[Math.min(tn,i+1)],dy=B[1]-A[1],df=B[2]-A[2],l=Math.hypot(dy,df)||1,x=W[i]*Math.sign(sn)*Math.pow(Math.abs(sn),.6),h=.0052*Math.sign(cs)*Math.pow(Math.abs(cs),.6)-.13*x*x/W[i];o[0]=x;o[1]=tp[i][1]-df/l*h;o[2]=tp[i][2]+dy/l*h;o[3]=1-(tl[tn]-tl[i])/.12},{cap1:1,wc:3,wr:2});
  {const u=tgeo.attributes.uv,p=tgeo.attributes.position;for(let i=0;i<u.count;i++){const a=u.getX(i)*Math.PI*2,fr=Math.cos(a)>.12,v=Math.max(.02,Math.min(1,u.getY(i)));fr?u.setXY(i,(400+p.getX(i)/tg.w*39)/440,1-(3+(1-v)*114)/190):u.setXY(i,(v>.55?420:380)/440,1-172/190)}}
  SM(G,tgeo,m);
  // laces: flat, crossing over the tongue
  const lm2=M(cl(K.lace.c),{shininess:6}),n=K.lace.n,f0=.083,f1=K.lace.top?.004:.006,pt=(i,s)=>{const u=ut(lerp(f0,f1,i/(n-1))),p=at(u,.93,.0035);return [p[0]*s,p[1],p[2]]},mid=(a,b,h)=>[0,(a[1]+b[1])/2+h,(a[2]+b[2])/2+h*.35];
  const strip=(a,b,h)=>{const c=mid(a,b,h),P=[];for(let i=0;i<=8;i++){const t=i/8,x=lerp(a[0],b[0],t),k=1-Math.pow(Math.abs(t*2-1),2.4);P.push(new THREE.Vector3(x,lerp(a[1],b[1],t)+(c[1]-(a[1]+b[1])/2)*k,lerp(a[2],b[2],t)+(c[2]-(a[2]+b[2])/2)*k))}SM(G,sweepG(P,()=>[K.lace.w,K.lace.h],6,{up:new THREE.Vector3(0,.8,.6),cap0:1,cap1:1,wire:false}),lm2)};
  strip(pt(0,-1),pt(0,1),.006);for(let i=0;i<n-1;i++){strip(pt(i,-1),pt(i+1,1),.0085);strip(pt(i,1),pt(i+1,-1),.0112)}
  const dec=(w,h,x0,y0,x1,y1)=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,lerp(x0,x1,u.getX(i))/440,1-lerp(y1,y0,u.getY(i))/190);return g};
  if(id==='micmule'){const a=pt(0,1),q=new THREE.Group();q.position.set(0,a[1]+.0125,a[2]+.0045);q.rotation.x=-1.15;G.add(q);add(q,BX(.031,.0135,.0035),M(cl('#c6cacf'),{shininess:120,specular:0xffffff}));if(!CLAY)add(q,dec(.029,.0118,360.5,121,430,154),m,0,0,.0021)}
  if(K.lock&&!pants){const e0=tp[5],q=new THREE.Group();q.position.set(0,e0[1]+.0145,e0[2]+.0105);q.rotation.x=-.5;q.scale.setScalar(.82);G.add(q);const c=M(cl('#dfe7ec'),{shininess:140}),c2=M(cl('#8d979f'),{shininess:120});add(q,SPH(1,9,7),c).scale.set(.0215,.0135,.0075);const br=add(q,CY(.0058,.0058,.03,10),c2,0,-.0035,.004);br.rotation.z=Math.PI/2;add(q,CY(.0032,.0032,.034,8),c,0,-.0035,.0045).rotation.z=Math.PI/2}
  if(K.tab)for(const o of[0,.004])SM(G,surfG(HD?14:6,HD?4:2,(u,v,q)=>{const w=u*2-1,b=at(1-Math.abs(w)*.17,.9,.0016),h=.026*(1-.75*w*w*w*w);q[0]=b[0]*(w<0?-1:1)*(1+.06*v);q[1]=b[1]+h*v;q[2]=b[2]-.006*v*v*(1-.4*w*w)+o},{open:1,wc:4,wr:2,wire:!o}),M(cl('#17171a'),{side:D}));
  if(K.sock){const s0=K.s(0);SM(G,loftG([RG(s0+.008,.034,.05,.046,{z:-.046}),RG(.085,.039,.045,.046,{z:-.042}),RG(.13,.042,.043,.044,{z:-.037}),RG(.2,.045,.046,.047,{z:-.036}),RG(.206,.046,.047,.048,{z:-.036})],14,{cap0:1}),M(CLAY?'#a8a8ac':'#eceae4'))}
}
function shoeK(kn,L){const s=SHOEP[L.shoes]?L.shoes:'lowtop',P=SHOEP[s],c=L.shoeCol,G=new THREE.Group();G.position.set(0,-.48,.012);kn.add(G);kn.userData.shoe=G;if(L.shoes==='court'){courtK(G,L);return}if(KICKS.SPEC[L.shoes]){kickK(G,L);return}
  const s0=s==='platform'?.105:s==='boots'?.045:s==='runner'?.028:s==='hikers'?.044:.032,boot=s==='boots'||s==='platform',hk=s==='hikers',cg=s==='clogs';
  const sole=CLAY?M('#a2a2a6'):L.des.shoes?M('#b0001a'):M(boot||hk?'#0f0f10':cg?'#b48757':s==='skate'?'#e8e2d4':'#ecebe6'),upM=CLAY?M(c):hk||cg?M(c,{shininess:4}):TM(shoeTex(c,s),boot?shiny:{shininess:30}),dk=M('#141414'),lace=M(CLAY?'#7c7c80':new THREE.Color(c).getHSL({}).l>.5?'#b9b6ae':'#1a1a1a',{det:0});
  const hAt=f=>lin(P.map(p=>[p[0],p[2]]),f)+(s0-.03);
  const mk=(RS,m,n,o)=>SM(G,xformG(loftG(RS,n,o),SHOEB,true),m);
  mk(P.map(([f,w,h])=>{h+=s0-.03;const hh=(h-s0)/2+.01;return RG(f,w,hh,hh,{z:s0+(h-s0)/2-.006,p:2.3})}),upM,18,{cap0:1,cap1:1,wc:2});
  mk([[-.118,.03],[-.105,.05],[-.07,.057],[0,.058],[.08,.062],[.15,.055],[.19,.04],[.206,.016]].map(([f,w])=>RG(f,w+.006,s0/2+.002,s0/2+.002,{z:s0/2,p:3.2})),sole,16,{cap0:1,cap1:1,wc:2});
  if(s==='platform')for(let i=0;i<3;i++)mk([[-.112,.031],[-.07,.058],[0,.059],[.08,.063],[.15,.056],[.19,.041],[.204,.017]].map(([f,w])=>RG(f,w+.008,.006,.006,{z:.02+i*.03,p:3.2})),i%2?dk:M('#2a2a2a'),16,{cap0:1,cap1:1,wire:false});
  if(!boot&&s!=='platform')mk([[-.118,.03],[-.105,.05],[-.07,.057],[0,.058],[.08,.062],[.15,.055],[.19,.04],[.206,.016]].map(([f,w])=>RG(f,w+.0075,.0022,.0022,{z:s0*.62,p:3.2})),CLAY?M('#6e6e72'):M(L.des.shoes?'#5a0010':'#3c3b3a'),16,{cap0:1,cap1:1,wire:false});
  if(cg){// open-back clog over a thick sock: strap, buckle, cork line
    SM(G,loftG([RG(.05,.038,.062,.054,{z:-.036}),RG(.09,.046,.066,.056,{z:-.03}),RG(.15,.052,.064,.056,{z:-.016}),RG(.21,.056,.066,.06,{z:-.004}),RG(.218,.057,.067,.061,{z:-.004})],14,{cap0:1}),M(CLAY?'#a8a8ac':'#e6e2d8'));
    mk([[-.119,.031],[-.1,.053],[0,.061],[.09,.0655],[.165,.0545],[.206,.0165]].map(([f,w])=>RG(f,w+.004,.005,.005,{z:.0055,p:3.2})),dk,16,{cap0:1,cap1:1,wire:false});
    const st=M(CLAY?'#8b8b90':shade(c,-.28)),y=hAt(.022)+.004;add(G,BX(.09,.007,.022),st,0,y,.022);for(const q of[-1,1])add(G,BX(.007,.045,.022),st,q*.0625,y-.028,.022).rotation.z=q*.25;const bk=add(G,BX(.02,.006,.026),M('#c9ccd1',{shininess:120,specular:0xffffff}),.046,y-.002,.022);bk.rotation.z=-.5;
    if(!CLAY)add(G,CY(.012,.012,.004,14),M('#1f4fa0'),-.022,hAt(.09)+.001,.09).rotation.x=.25;return}
  const ropeA=hk&&!CLAY?M(new THREE.Color(c).getHSL({}).h>.02&&new THREE.Color(c).getHSL({}).h<.17?'#c4212c':'#2f6fd0',{det:0}):null;
  if(hk){mk(P.map(([f,w])=>RG(f,w+.0035,.013,.013,{z:s0+.008,p:2.8})),dk,18,{cap0:1,cap1:1,wire:false});mk(cut(P.map(([f,w,h])=>{h+=s0-.03;const hh=(h-s0)/2+.01;return RG(f,w+.0065,hh*.9,hh+.002,{z:s0+(h-s0)/2-.006,p:2.4})}),.15,.201),dk,16,{cap0:1,cap1:1,wire:false});for(const q of[-1,1])for(let i=0;i<7;i++)add(G,BX(.012,.014,.016),sole,q*.052,.007,-.09+i*.04);add(G,CY(.014,.014,.004,12),M(CLAY?'#8b8b90':'#dba21c'),.0565,.1,-.05).rotation.z=Math.PI/2}
  const ct=hAt(-.045);add(G,CY(.036,.038,.008,12),dk,0,ct-.001,-.045).scale.set(1,1,1.25);
  const tg=add(G,BX(.048,.012,.06),upM,0,hAt(.012)+.012,.012);tg.rotation.x=-.45;
  const l0=boot?.03:hk?.012:s==='hitop'?.014:.008,l1=boot?.1:.11;
  for(let f=l0,i=0;f<=l1;f+=boot?.026:.022,i++){const y=hAt(f)+.003,sl=(hAt(f+.01)-hAt(f-.01))/.02;const b=add(G,hk?CY(.0042,.0042,.074,6):BX(.068,.006,.01),ropeA||lace,0,y,f);if(hk){b.rotation.order='YXZ';b.rotation.set(0,i%2?.3:-.3,Math.PI/2);continue}b.rotation.set(-Math.atan(sl),i%2?.32:-.32,0)}
  if(HD){add(G,BX(.03,.03,.012),dk,0,hAt(-.1)-.012,-.108);if(boot){add(G,BX(.118,.022,.07),dk,0,hAt(.02)-.03,.02);add(G,BX(.024,.026,.008),M('#cfd3d8',{shininess:150,specular:0xffffff}),.05,hAt(.02)-.03,.04)}}
}
// cargo pocket sewn onto the thigh: it follows the leg, with a flap and a button
function cargoP(lg,R,sx,m,m2){const c=sx*Math.PI/2,ed=(u,v)=>Math.min(1,9*Math.min(u,1-u))*Math.min(1,7*Math.min(v,1-v)),pt=(a0,a1,y0,y1,d,h,mm)=>SM(lg,surfG(HD?9:4,HD?6:3,(u,v,q)=>{const a=c+lerp(a0,a1,u),y=lerp(y0,y1,v),r=rPt(ringAt(R,y),a,d+h*ed(u,v));q[0]=r[0];q[1]=y;q[2]=r[2]},{open:1,wc:3,wr:2}),mm);
  pt(-.78,.78,-.365,-.19,.001,.015,m);pt(-.82,.82,-.235,-.18,.012,.008,m2);const b=rPt(ringAt(R,-.222),c,.022);add(lg,CY(.006,.006,.004,8),M(CLAY?'#bdbdc1':'#22221f',{shininess:60}),b[0],-.222,b[2]).rotation.z=Math.PI/2}
// ---------- the character ----------
let BLOBM=null;function blobMat(){if(!BLOBM){BLOBM=new THREE.MeshBasicMaterial({map:softTex('blob'),transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});BLOBM.userData.keep=1}return BLOBM}
function buildChar(L0){
  const L=Object.assign({},DEFLOOK,L0||{});L.des=Object.assign({},L.des||{});
  CLAY=!!L.clay;const clay=CLAY;
  if(clay)Object.assign(L,{skin:'#8d8d91',hairCol:'#86868b',hairTip:'none',hatCol:'#8e8e92',topCol:'#929296',botCol:'#8b8b8f',shoeCol:'#98989c',gloves:'none',des:{}});
  const g=new THREE.Group(),u=g.userData;u.ph=Math.random()*6;const fem=L.body==='f',B=fem?BODY.f:BODY.m;const bev0=BEV;BEV=.42;
  const skin=M(L.skin,HD?{shininess:22}:null),top=L.top,tc=L.topCol,bc=L.botCol,b=L.bottom;
  const zipH=top==='collage'||top==='rhinestone';
  const DT=!!DROP.TOPS[top],DB=!!DROP.LEG[b],dsh={patchbomber:50,racer:95,blockpuffer:34}[top];
  const topM=clay?M(tc):DT?TM(tex(256,128,x=>DROP.TOPS[top](x,tc),null,'fabric'),dsh?{shininess:dsh}:{}):top==='snakeshirt'?TM(snakeWrap(tc)):top==='workjacket'?TM(workWrap(tc)):top==='camohoodie'?TM(camoHoodWrap()):top==='skytee'?TM(skyWrap(tc)):top==='desiretee'?TM(desireWrap(tc)):top==='redtee'?TM(redPrintWrap(tc)):top==='maxtee'?TM(maxTeeWrap(tc)):top==='ziphood'?TM(heatherWrap(tc)):top==='arcadetee'?TM(arcadeWrap(tc)):top==='emblemtee'?TM(emblemWrap(tc)):zipH?TM(top==='collage'?collageWrap(tc):rhinestoneWrap(tc)):top==='bandtee'||top==='jersey'?TM(teeWrap(top,tc)):top==='denim'?TM(denimWrap(tc)):top==='camotee'?TM(camoWrap(tc)):top==='denimprint'?TM(denimPrintWrap(tc)):top==='slogantee'?TM(sloganWrap(tc)):['tee','longtee','hoodie','polo','vtee'].includes(top)?TM(plainWrap(tc)):top==='bomber'?M(tc,HD?{shininess:95,specular:0x5a5a5a}:{shininess:80,specular:0x444444}):M(tc,top==='leather'||top==='puffer'||top==='suit'?shiny:{});
  const slvM=clay?topM:DT?TM(tex(128,128,x=>DROP.SLV[top](x,tc),null,'fabric'),dsh?{shininess:dsh}:{}):top==='workjacket'?TM(workWrap(tc,1)):top==='skytee'||top==='desiretee'||top==='redtee'||top==='maxtee'||top==='arcadetee'||top==='emblemtee'?TM(plainWrap(tc)):zipH?TM(sleeveTex(top,tc)):top==='denim'?TM(denimWrap(tc,1)):top==='denimprint'?TM(denimPrintSleeve(tc)):topM;
  const botM=clay?M(bc):DB?TM(tex(256,256,x=>DROP.pants(x,b,bc),null,'fabric')):b==='plaid'?TM(plaidTex(bc)):['slim','stack','jorts'].includes(b)?TM(denimLeg(bc)):M(bc,b==='flare'||L.des.bottom?shiny:{});
  const tights=M('#141014',{shininess:50,specular:0x333333}),dkM=c=>M(shade(c,-.32));
  const seatM=DB&&!clay?TM(tex(128,64,x=>DROP.seat(x,b,bc),null,'fabric')):botM;
  const LF=(p,RS,m,n,o)=>SM(p,loftG(RS,n||16,o),m);
  // prints were painted against the first ring layout: keep reading them by height, not by ring number
  const vix=ys=>y=>{let i=1;while(i<ys.length-1&&y>ys[i])i++;return (i-1+Math.max(0,Math.min(1,(y-ys[i-1])/(ys[i]-ys[i-1]))))/(ys.length-1)},OY=fem?[.8,.84,.9,.96,1.02,1.08,1.15,1.21,1.27,1.33,1.385,1.415,1.44]:[.8,.84,.9,.96,1.04,1.13,1.22,1.3,1.36,1.405,1.435,1.46];
  // ---- legs: hip -> thigh -> knee -> shin -> shoe
  const legs=[],knees=[];
  for(const sx of[-1,1]){
    const lg=new THREE.Group();lg.position.set(sx*B.hx,.92,0);g.add(lg);legs.push(lg);
    const kn=new THREE.Group();kn.position.set(0,-.44,0);lg.add(kn);knees.push(kn);
    const TH=B.th,SH=B.sn,knee=(r,m)=>{if(HD)add(kn,SPH(r,8,6),m,0,.005,0)};
    if(b==='shorts'){const R=cut(TH,-.36,.055,.06).map(r=>{const k=.016+.022*sst(-.05,-.36,r.y);return Object.assign({},r,{w:r.w+k,f:r.f+k,b:r.b+k,s:q=>1+.025*sst(-.12,-.36,r.y)*Math.sin(q*5+sx)})});LF(lg,R,botM,20);LF(lg,cut(TH,-.47,-.28),skin);LF(kn,SH,skin);knee(.05,skin)}
    else if(b==='jorts'){const R=inf(cut(TH,-.47,.055),.026);R[0]=Object.assign({},R[0],{w:R[0].w+.016,f:R[0].f+.014,b:R[0].b+.016});LF(lg,R,botM,18);LF(kn,inf(cut(SH,-.06,.04),.035),botM,18);LF(kn,cut(SH,-.41,-.02),skin)}
    else if(b==='skirt'){LF(lg,TH,tights);LF(kn,SH,tights);knee(.049,tights)}
    else if(DB){// baggy, straight from the hip, breaking over the shoe
      const wd={scriptsweats:.087,trackers:.086,carpenter:.079,destroyer:.081,paintcargo:.086,armor:.081,pinstripe:.084}[b],i=sx>0?1:0,uv=o=>{const u=o.geometry.attributes.uv;for(let k=0;k<u.count;k++)u.setX(k,(i+.008+u.getX(k)*.984)/2)},fo=(r,k)=>q=>1+k*Math.sin(q*3+r.y*9+sx)+k*.6*Math.sin(q*7-r.y*14);
      const R1=cut(TH,-.47,.055,.07).map(r=>{const t=sst(.0,-.3,r.y),z=(a,e)=>lerp(a+.016,wd+e,t);return Object.assign({},r,{w:z(r.w,-.004),f:z(r.f,.002),b:z(r.b,.004),s:fo(r,.012*t)})});
      const R2=cut(SH,-.41,.04,.026).map(r=>{const t=sst(.04,-.42,r.y),q0=sst(-.2,-.41,r.y),k=.007*q0*Math.abs(Math.sin(r.y*50));return Object.assign({},r,{w:lerp(wd-.004,wd+.002,t)+k*.4,f:lerp(wd+.002,wd+.013,t)+k,b:lerp(wd+.004,wd+.013,t)+.03*sst(-.12,-.38,r.y)+k,x:0,z:.004*t,s:fo(r,.012+.012*q0)})});R2.unshift(Object.assign({},R2[0],{y:-.447}));
      uv(LF(lg,R1,botM,HD?26:18,{v:y=>(y+.89)/.95,wc:2}));uv(LF(kn,R2,botM,HD?26:18,{v:y=>(y+.45)/.95,wc:2}));
      if(b==='paintcargo')cargoP(lg,R1,sx,clay?botM:M(shade(bc,-.03)),clay?botM:M(shade(bc,-.1)))}
    else{let d=.012,d2=.012,o={},sR=SH;
      if(b==='slim'){d=.009;d2=.008}
      if(b==='cargo'){d=.024;d2=.022;o={p:2.5}}
      if(b==='plaid'){d=.018;d2=.02}
      if(b==='sweats'){d=.02;d2=.016}
      let R1=inf(TH,d,o),R2=inf(cut(SH,-.41,.04,b==='stack'?.021:b==='sweats'||b==='plaid'?.05:0),d2,o);
      if(b==='flare'){R2=R2.map(r=>{const f=.045*sst(-.08,-.41,r.y);return Object.assign({},r,{w:r.w+f,f:r.f+f,b:r.b+f})});const l=R2[0];R2.unshift(Object.assign({},l,{y:-.445,w:l.w+.008,f:l.f+.012,b:l.b+.006}))}
      if(b==='stack'){R2=R2.map(r=>{const q0=sst(-.1,-.38,r.y),k=(.003+.0085*q0)*Math.abs(Math.sin(r.y*36));return Object.assign({},r,{w:Math.max(r.w,.057)+k,f:Math.max(r.f,.057)+k,b:Math.max(r.b,.06)+k,s:q=>1+.045*q0*Math.sin(q*2+r.y*34+sx)})});const l=R2[0];R2.unshift(Object.assign({},l,{y:-.44}))}
      if(b==='plaid')R2=R2.map(r=>Object.assign({},r,{w:Math.max(r.w,.062),f:Math.max(r.f,.06),b:Math.max(r.b,.062)}));
      if(b==='slim')R2=R2.filter(r=>r.y>-.34);if(b==='sweats')R2=R2.map(r=>{const k=.012*gs(r.y,-.33,.05)+.006*sst(.0,-.2,r.y);return Object.assign({},r,{w:r.w+k,f:r.f+k,b:r.b+k})});
      // over a sneaker with a real collar, the hem rests on the collar instead of running through the shoe
      const kp=KICKS.SPEC[L.shoes],y0=b==='stack'?-.44:b==='slim'?-.39:-.41,hy=kp&&b!=='flare'?rs=>rs.map(r=>r.y>-.1?r:Object.assign({},r,{y:-.1+(r.y+.1)*(kp.hem-.38)/(y0+.1)})):rs=>rs;
      LF(lg,R1,botM,18);LF(kn,hy(R2),botM,18);knee(R1[0].w,botM);
      if(b==='slim'){const cf=cut(SH,-.39,-.335);LF(kn,hy(inf(cf,.019)),botM,18,{cap0:0});LF(kn,hy(inf(cut(SH,-.39,-.36),.024)),M(shade(bc,.12)),18);if(!kp)LF(kn,cut(SH,-.41,-.37),skin)}
      if(b==='sweats')LF(kn,hy(inf(cut(SH,-.41,-.36),.008)),dkM(bc),16);
      if(b==='cargo')cargoP(lg,R1,sx,botM,clay?botM:M(shade(bc,-.1)))}
    shoeK(kn,L);
  }
  u.legL=legs[0];u.legR=legs[1];u.kneeL=knees[0];u.kneeR=knees[1];
  // ---- torso
  const T=new THREE.Group();g.add(T);u.body=T;
  LF(T,inf(B.pel.concat(cut(B.tor,.96,1.04).slice(1)),.007),b==='skirt'?tights:seatM,22,{cap0:1});
  if(b!=='skirt'){LF(T,inf(cut(B.tor,.995,1.04),.013),dkM(bc),22);if(b==='flare'||b==='cargo'){const bf=rPt(ringAt(B.tor,1.017),0,.016);add(T,BX(.04,.03,.008),M('#cfd3d8',{shininess:150,specular:0xffffff}),0,1.017,bf[2])}}
  else{const R=inf(cut(B.full,.9,1.04),.016).map(r=>Object.assign({},r,{s:q=>1+.035*Math.abs(Math.sin(q*9))}));const l=R[0];R.unshift(Object.assign({},l,{y:.74,w:l.w+.06,f:l.f+.07,b:l.b+.075}),Object.assign({},l,{y:.82,w:l.w+.03,f:l.f+.035,b:l.b+.04}));LF(T,R,botM,36);LF(T,inf(cut(B.tor,1,1.045),.02),dkM(bc),24)}
  if(L.belt&&b!=='skirt'){const bt=beltTex();bt.wrapS=THREE.RepeatWrapping;bt.repeat.set(3,1);LF(T,inf(cut(B.tor,.995,1.032),.02),TM(bt),26);
    const bp=rPt(ringAt(B.tor,1.013),0,.024),sv=M(clay?'#b0b0b4':'#d4d7dc',{shininess:45,det:0});add(T,BX(.082,.05,.012),sv,0,1.013,bp[2]+.004);
    if(!clay){add(T,BX(.064,.034,.004),M('#9a9ea5',{shininess:30,det:0}),0,1.013,bp[2]+.011);for(const yy of[-.009,0,.009])add(T,BX(.05,.004,.004),sv,0,1.013+yy,bp[2]+.013)}}
  let TD=.014,arm='short';const cufM=clay||!DT?dkM(tc):M({checkzip:'#3a3532',stripezip:DROP.INK,patchbomber:DROP.CR,trackjkt:'#a81f2b',blockpuffer:DROP.NV,icejersey:tc,racer:tc}[top]||shade(tc,-.12),top==='blockpuffer'?{shininess:34}:top==='racer'?{shininess:95}:{});
  // how far the pants reach at each height, so a hem always lands outside them
  const BD=({slim:.009,cargo:.024,plaid:.018,sweats:.02,shorts:.017,jorts:.026,skirt:.05,stack:.012,flare:.012})[b]||(DB?.02:.012),legO=y=>{const r=ringAt(B.th,y-.92);return {w:B.hx+r.w+BD+.012,f:r.f+BD+.017,b:r.b+BD+.016}};
  const FIT={tee:.85,bandtee:.85,jersey:.9,slogantee:.85,desiretee:.85,redtee:.85,maxtee:.9,arcadetee:.85,emblemtee:.85,skytee:.85,longtee:.8,camotee:.75,polo:.6,hoodie:.95,camohoodie:.95,ziphood:.9,collage:.9,rhinestone:.9,workjacket:1,denim:.75,leather:.6,bomber:.95,blazer:.6,suit:.55,snakeshirt:.9,fur:1,patchbomber:1,checkzip:1,archzip:1,stripezip:1,rugby:.95,blockpuffer:0,racer:.7,icejersey:1,trackjkt:.95},WD={patchbomber:.016,checkzip:.016,archzip:.016,stripezip:.016,rugby:.008,icejersey:.01,trackjkt:.006}[top]||0;
  let cur=B.full;const rib=(y0,y1,d,m)=>LF(T,inf(cut(cur,y0,y1),d),m,28);
  const torC=(d,hem,o)=>{o=o||{};const lo=(FIT[top]||0)*(fem?.62:1),C0=ringAt(B.tor,1.22),H0=legO(hem),e=.01*(o.fl||1);
    let RS=cut(B.full,hem,B.top,o.step||(hem<1&&lo?.06:0)).map(r=>{if(r.y>=1.22)return lo?Object.assign({},r,{w:r.w+(.02+WD*.6)*lo*gs(r.y,1.375,.05)+WD*.6*sst(1.4,1.3,r.y)}):r;const t=(1.22-r.y)/(1.22-Math.min(hem,1.1)),n={},c0=k=>C0[k]+(k==='w'?WD*.6:0);
      for(const k of['w','f','b']){const hg=Math.max(H0[k],k==='w'?.17:.098)+e-d+(k==='w'?WD:WD*.7);n[k]=Math.max(lerp(r[k],lerp(c0(k),hg,t),lo),r[k]);if(r.y<1)n[k]=Math.max(n[k],legO(r.y)[k]-d)}
      if(o.rib&&r.y<hem+.12){const q=.011*Math.sin(Math.PI*Math.min(1,(r.y-hem)/.12));n.w+=q;n.f+=q;n.b+=q}
      n.p=lerp(r.p||2,2.9,Math.min(1,t*1.3)*Math.max(lo,r.y<.97?.7:0));return Object.assign({},r,n,lo&&!o.s?{s:q=>(r.s?lerp(1,r.s(q),1-lo*.5):1)*(1+.013*lo*t*Math.sin(q*6+t*2.2)+.008*lo*t*Math.sin(q*11-t*3))}:{})});
    cur=RS.map(r=>Object.assign({},r));RS=inf(RS,d);
    if(o.s)RS=RS.map(r=>Object.assign({},r,{s:q=>(r.s?r.s(q):1)*o.s(q,r.y)}));
    return LF(T,RS,o.m||topM,o.n||(DT&&HD?36:30),{v:DT?y=>(y-hem)/(B.top-hem):vix([hem].concat(OY.filter(y=>y>hem+.001))),wc:DT?2:1})};
  const surfPt=(a,y,d)=>rPt(ringAt(cur,y),a,d);
  const patch=(a0,a1,y0,y1,d,m,o)=>{o=o||{};return SM(T,surfG(HD?(o.n||6):3,HD?(o.nv||3):1,(uu,v,q)=>{const a=lerp(a0,a1,uu),y=lerp(y0,y1,v)+(o.dy?o.dy(uu,v):0);surfPt(a,y,d+(o.dd?o.dd(uu,v):0)).forEach((c,i)=>q[i]=c);q[1]=y},{open:1,wc:2}),m)};
  const crew=(r,m)=>{const R0=ringAt(B.tor,B.top-.004),pts=[],N=HD?32:12;for(let i=0;i<=N;i++){const p=rPt(R0,-Math.PI+i/N*Math.PI*2,TD+.002);pts.push(new THREE.Vector3(p[0],R0.y,p[2]))}SM(T,sweepG(pts,()=>[r*.75,r*1.1],5,{up:new THREE.Vector3(0,1,0),wire:false}),m||topM)};
  const hoodBack=m=>{if(L.hat==='hood')return;m=m||topM;const pts=[],N=HD?24:12,Z=x=>Math.sin(x*Math.PI);
    for(let i=0;i<=N;i++){const t=i/N,a=lerp(.2,Math.PI*2-.2,t),k=Z(t),p=rPt(ringAt(cur,B.top-.012),a,TD+.004+.016*k);pts.push(new THREE.Vector3(p[0],B.top-.03+.034*Math.pow(k,.6),p[2]-.012*k*k))}
    SM(T,sweepG(pts,t=>[.01+.024*Math.pow(Z(t),.8),.009+.021*Math.pow(Z(t),.8)],10,{up:new THREE.Vector3(0,1,0),cap0:1,cap1:1,wr:2}),m);
    const bz=rPt(ringAt(cur,1.36),Math.PI,TD)[2],hr=(y,w,d,z)=>RG(y,w,d,d,{z:bz+z,p:2.2});
    LF(T,[hr(1.262,.02,.006,.004),hr(1.28,.056,.017,.002),hr(1.32,.087,.028,-.004),hr(1.37,.101,.034,-.004),hr(1.41,.1,.034,.004),hr(1.44,.084,.026,.014)],m,18,{cap0:1,cap1:1})};
  const zipC=(y0,y1,w,m)=>{const zm=m||M(clay?'#aaa':'#b4b8bf',{shininess:20}),N=HD?14:5;for(let k=0;k<N;k++){const a=lerp(y0,y1,k/N),c=lerp(y0,y1,(k+1)/N),p0=surfPt(0,a,TD+.004),p1=surfPt(0,c,TD+.004),z=add(T,BX(w||.009,c-a+.002,.005),zm,0,(a+c)/2,(p0[2]+p1[2])/2);z.rotation.x=Math.atan2(p0[2]-p1[2],c-a)}const p=surfPt(0,y1,TD+.01);add(T,BX(.011,.024,.004),zm,p[0],y1-.012,p[2])};
  const flatCol=m=>{const CL=surfG(HD?24:10,HD?4:2,(uu,v,q)=>{const a=lerp(.5,Math.PI*2-.5,uu),r=ringAt(cur,B.top-.008),tip=Math.pow(Math.max(0,1-Math.min(uu,1-uu)*6),2),R=[[0,.004],[.4,.01],[.7,.034],[1,.05+tip*.016]],Y=[[0,-.01],[.4,.04],[.7,.028],[1,-.008-tip*.045]];const p=rPt(r,a,TD+lin(R,v));q[0]=p[0];q[1]=r.y+lin(Y,v);q[2]=p[2]},{open:1,wc:2});SM(T,CL,m)};
  const bandCol=(h,m)=>{const r=ringAt(B.neck,B.top+.01);LF(T,[RG(B.top-.035,r.w+.064,r.f+.064),RG(B.top-.005,r.w+.05,r.f+.052),RG(B.top+h,r.w+.036,r.f+.038),RG(B.top+h+.003,r.w+.028,r.f+.03)],m,20)};
  const cords=()=>{if(L.hat==='hood')return;for(const s of[-1,1]){const p=surfPt(s*.13,1.42,TD+.008);add(T,CY(.0036,.0036,.15,5),M(clay?'#bdbdc1':'#e8e6e0'),p[0],1.345,p[2]+.014);add(T,CY(.0045,.0045,.012,5),M(clay?'#999':'#a9acb2',{shininess:80}),p[0],1.268,p[2]+.016)}};
  const zipLine=(a,y0,y1,d)=>{const p0=surfPt(a,y0,d),p1=surfPt(a,y1,d);const z=add(T,BX(.008,y1-y0,.006),M('#9aa0a8',{shininess:120,specular:0xffffff}),p0[0],(y0+y1)/2,(p0[2]+p1[2])/2);z.rotation.x=Math.atan2(p0[2]-p1[2],y1-y0)};
  const bare=()=>{LF(T,cut(B.full,.93,B.top),skin,28)};
  switch(top){
    case'none':bare();if(fem)LF(T,inf(cut(B.tor,1.16,1.29),.007),M(tc),28);TD=0;arm='bare';break;
    case'tee':case'bandtee':case'jersey':case'slogantee':case'desiretee':case'redtee':case'maxtee':case'arcadetee':case'emblemtee':torC(.014,.87);crew(.0065);arm='short';TD=.014;break;
    case'skytee':{torC(.016,.86,{fl:1.15});crew(.0065);arm='short';TD=.016;const st=M(clay?'#b4b4b8':'#d9dde3',{shininess:140,specular:0xffffff,det:0}),R0=ringAt(B.tor,B.top-.004),n=HD?30:14;
      for(let i=0;i<n;i++){const a=-Math.PI+(i+.5)/n*Math.PI*2,p=rPt(R0,a,TD+.008);add(T,SPH(HD?.0042:.006,6,4),st,p[0],R0.y-.004,p[2])}break}
    case'workjacket':{TD=.032;torC(.032,.865,{fl:1.25});rib(.863,.9,.035,M(clay?tc:'#0b0b0c'));zipLine(0,.87,1.44,TD+.004);
      hoodBack(clay?topM:TM(plaidTex('#7c939b')));patch(-.52,.52,.9,1.08,TD+.007,M(clay?tc:shade(tc,.03)),{n:8,nv:3,dd:(uu,v)=>.004*Math.sin(uu*Math.PI)});
      if(!clay)for(const s2 of[-1,1]){const p=surfPt(s2*.1,1.43,TD+.01);add(T,CY(.0035,.0035,.11,4),M('#151515'),p[0],1.37,p[2]+.012)}arm='long';break}
    case'camohoodie':{TD=.026;torC(.026,.92,{rib:1});rib(.885,.925,.024,M(clay?tc:'#8e0f17'));patch(-.75,.75,.97,1.13,TD+.008,topM,{n:8,nv:3,dd:(uu,v)=>.004*Math.sin(uu*Math.PI)});hoodBack();arm='long';break}
    case'vtee':{bare();TD=.008;torC(.008,.91,{m:clay?topM:TM(vteeWrap(tc),{transparent:true,alphaTest:.5,side:THREE.DoubleSide})});arm='short';break}
    case'polo':{TD=.015;torC(.015,.875);arm='short';
      const CL=surfG(HD?28:10,HD?4:2,(uu,v,q)=>{const a=lerp(.3,Math.PI*2-.3,uu),r=ringAt(B.tor,B.top-.006),tip=Math.pow(Math.max(0,1-Math.min(uu,1-uu)*7),2),R=[[0,.003],[.4,.007],[.62,.024],[1,.038+tip*.014]],Y=[[0,-.006],[.4,.03],[.62,.022],[1,-.006-tip*.04]];const p=rPt(r,a,TD+lin(R,v));q[0]=p[0];q[1]=r.y+lin(Y,v);q[2]=p[2]},{open:1,wc:2});SM(T,CL,clay?topM:M(tc,{side:THREE.DoubleSide}));
      patch(-.05,.05,1.3,B.top-.008,TD+.002,topM,{n:2,nv:3});
      for(const y of[1.335,1.39]){const p=surfPt(0,y,TD+.004);add(T,CY(.0055,.0055,.004,8),M(clay?'#bdbdc1':'#e8e6e0',{shininess:80}),p[0],y,p[2]).rotation.x=Math.PI/2}
      if(L.emb==='anchor'){const p=surfPt(.5,1.33,TD+.003),em=new THREE.Group(),m2=M(clay?'#b0b0b4':'#19a6ab',{shininess:30,det:0});em.position.set(p[0],1.33,p[2]);em.rotation.y=.42;T.add(em);
        add(em,BX(.0035,.022,.002),m2);add(em,BX(.013,.003,.002),m2,0,.007,0);const ar=add(em,new THREE.TorusGeometry(.0065,.0014,4,10,Math.PI),m2,0,-.004,0);ar.rotation.z=Math.PI;add(em,new THREE.TorusGeometry(.0028,.001,4,8),m2,0,.0125,0)}
      break}
    case'longtee':torC(.018,.8,{fl:1.2});crew(.007);arm='long';TD=.018;break;
    case'camotee':TD=.018;torC(.018,.82,{fl:1.1});crew(.0075,M(clay?tc:'#3b3526'));arm='long';break;
    case'denimprint':TD=.009;torC(.009,.95);crew(.0045,M(clay?tc:shade(tc,-.15)));arm='tight';break;
    case'bomber':{TD=.026;torC(.026,.945,{rib:1});rib(.915,.95,.024,M(clay?tc:shade(tc,.04),{shininess:20}));{const zm=M('#d6dae0',{shininess:140,specular:0xffffff}),N=HD?12:4;for(let k=0;k<N;k++){const y0=lerp(.93,1.43,k/N),y1=lerp(.93,1.43,(k+1)/N),p0=surfPt(0,y0,TD+.006),p1=surfPt(0,y1,TD+.006),z=add(T,BX(.011,y1-y0+.002,.006),zm,(p0[0]+p1[0])/2,(y0+y1)/2,(p0[2]+p1[2])/2);z.rotation.x=Math.atan2(p0[2]-p1[2],y1-y0)}}
      const r=ringAt(B.neck,B.top+.01);LF(T,[RG(B.top-.03,r.w+.06,r.f+.06),RG(B.top+.03,r.w+.045,r.f+.045)],M(clay?tc:shade(tc,.04),{shininess:20}),20);
      {const p=surfPt(0,1.4,TD+.012);add(T,BX(.012,.022,.004),M('#c9ccd1',{shininess:120,specular:0xffffff}),p[0],1.395,p[2])}arm='long';break}
    case'leather':TD=.024;torC(.024,.93);zipLine(-.25,.95,1.4,.026);{const lap=s=>patch(Math.min(s*.12,s*.85),Math.max(s*.12,s*.85),1.22,1.445,.03,topM,{dd:(uu,v)=>.004*v});lap(1);lap(-1)}arm='long';break;
    case'denim':{TD=.022;torC(.022,.955,{rib:1});rib(.94,.978,.0245,topM);
      const CL=surfG(HD?24:10,HD?4:2,(uu,v,q)=>{const a=lerp(.55,Math.PI*2-.55,uu),r=ringAt(B.tor,B.top-.008),tip=Math.pow(Math.max(0,1-Math.min(uu,1-uu)*6),2),R=[[0,.006],[.4,.012],[.7,.04],[1,.06+tip*.012]],Y=[[0,-.01],[.4,.045],[.7,.03],[1,-.006-tip*.05]];const p=rPt(r,a,TD+lin(R,v));q[0]=p[0];q[1]=r.y+lin(Y,v);q[2]=p[2]},{open:1,wc:2});SM(T,CL,clay?topM:M(tc,{side:THREE.DoubleSide}));
      for(let i=0;i<6;i++){const y=.975+i*.088,p=surfPt(0,y,TD+.004);add(T,CY(.0075,.0075,.005,8),M(clay?'#bdbdc1':'#b8b0a0',{shininess:120,specular:0xffffff}),p[0],y,p[2]).rotation.x=Math.PI/2}
      patch(-.03,.03,.96,1.44,TD+.002,topM,{n:2,nv:6});
      for(const s of[-1,1]){patch(Math.min(s*.2,s*.62),Math.max(s*.2,s*.62),1.2,1.3,TD+.003,topM,{n:5,nv:2});const fl=patch(Math.min(s*.18,s*.64),Math.max(s*.18,s*.64),1.285,1.33,TD+.008,topM,{n:6,nv:2,dy:(uu,v)=>-.016*(1-v)*Math.sin(uu*Math.PI)});const bp=surfPt(s*.41,1.293,TD+.012);add(T,CY(.006,.006,.004,8),M(clay?'#bdbdc1':'#b8b0a0',shiny),bp[0],1.293,bp[2]).rotation.x=Math.PI/2}
      arm='long';break}
    case'hoodie':TD=.026;torC(.026,.92,{rib:1});rib(.885,.925,.024,dkM(tc));patch(-.75,.75,.97,1.13,TD+.008,topM,{n:8,nv:3,dd:(uu,v)=>.004*Math.sin(uu*Math.PI)});hoodBack();if(L.hat!=='hood')for(const s of[-1,1]){const p=surfPt(s*.12,1.42,TD+.006);add(T,CY(.004,.004,.15,4),M(clay?'#bdbdc1':'#e8e6e0'),p[0],1.35,p[2]+.012)}arm='long';break;
    case'ziphood':{// open heather zip hoodie over a white tee, hood bunched behind the neck
      TD=.028;torC(.028,.975,{rib:1});rib(.95,.98,.026,M(clay?tc:shade(tc,-.07)));
      const bY=L.belt?1.034:.98;patch(-.36,.36,bY,B.top-.004,TD+.004,clay?M('#e0e0e3'):TM(zipTeeTex(L.innerCol||'#f0eee9')),{n:7,nv:6});
      if(L.belt){const bt=beltTex();bt.wrapS=THREE.RepeatWrapping;bt.repeat.set(.6,1);patch(-.4,.4,.997,1.034,TD+.005,TM(bt),{n:7,nv:1})}
      for(const s2 of[-1,1]){patch(Math.min(s2*.36,s2*.43),Math.max(s2*.36,s2*.43),.975,1.43,TD+.007,M(clay?tc:shade(tc,-.05)),{n:2,nv:5});const p0=surfPt(s2*.362,.99,TD+.01),p1=surfPt(s2*.362,1.42,TD+.01);const z=add(T,BX(.0035,.43,.003),M(CLAY?'#aaa':'#a4a7ad',{shininess:30}),p0[0],1.205,(p0[2]+p1[2])/2);z.rotation.x=Math.atan2(p0[2]-p1[2],.43)}
      crew(.006,M(clay?'#e0e0e3':(L.innerCol||'#f0eee9')));hoodBack(clay?topM:TM(heatherWrap(tc)));
      if(L.hat!=='hood'&&!clay)for(const s2 of[-1,1]){const p=surfPt(s2*.46,1.42,TD+.01);add(T,CY(.0035,.0035,.12,4),M('#d9d7d1'),p[0],1.36,p[2]+.006)}
      arm='long';break}
    case'collage':case'rhinestone':TD=.026;torC(.026,.94,{rib:1});rib(.905,.945,.024,dkM(tc));hoodBack(dkM(tc));{const p=surfPt(0,1.4,TD+.01);add(T,new THREE.TorusGeometry(.012,.0035,4,8),M('#c9ccd1',shiny),p[0],1.37,p[2])}arm='long';break;
    case'checkzip':case'archzip':case'stripezip':{TD=.032;torC(.032,.95,{rib:1});rib(.91,.956,.027,cufM);zipC(.915,1.425);hoodBack(clay?topM:top==='archzip'?M(shade(tc,-.05)):slvM);cords();arm='long';break}
    case'patchbomber':{TD=.032;torC(.032,.965,{rib:1});rib(.92,.97,.028,cufM);if(!clay){const k=M('#17161a');rib(.932,.94,.0295,k);rib(.95,.958,.0295,k)}zipC(.925,1.42);flatCol(clay?topM:M(tc,{side:THREE.DoubleSide,shininess:50}));arm='long';break}
    case'racer':{TD=.026;torC(.026,.935);zipC(.94,1.45,.012);bandCol(.02,clay?topM:M(tc,{shininess:95}));arm='long';break}
    case'trackjkt':{TD=.028;torC(.028,.955,{rib:1});rib(.915,.96,.024,cufM);zipC(.92,1.47);bandCol(.045,cufM);arm='long';break}
    case'rugby':{TD=.022;torC(.022,.9);const cm=clay?topM:M(DROP.CR,{side:THREE.DoubleSide});flatCol(cm);patch(-.06,.06,1.29,B.top-.008,TD+.002,cm,{n:2,nv:4});for(const y of[1.32,1.37,1.415]){const p=surfPt(0,y,TD+.005);add(T,CY(.005,.005,.004,8),M(clay?'#bdbdc1':'#c9a77a',{shininess:60}),p[0],y,p[2]).rotation.x=Math.PI/2}arm='long';break}
    case'icejersey':{TD=.026;torC(.026,.87);crew(.0085,clay?topM:M(shade(tc,-.12)));arm='long';break}
    case'blockpuffer':{TD=.066;torC(.06,.93,{step:.017,s:(q,y)=>1+.06*Math.abs(Math.sin((y-.93)*Math.PI/.1))});rib(.915,.94,.05,cufM);zipC(.94,1.42);hoodBack(cufM);arm='puffer';break}
    case'mesh':bare();torC(.008,.94,{m:TM(meshTex(tc),{transparent:true,alphaTest:.5,side:THREE.DoubleSide})}).userData.noEdge=1;TD=.008;arm='mesh';break;
    case'fur':TD=.075;torC(.075,.72,{fl:1.6,step:.03,n:32,s:(q,y)=>1+.055*Math.sin(q*11+y*40)*Math.sin(q*5-y*23)});{const pts=[],N=HD?24:10;for(let i=0;i<=N;i++){const a=-Math.PI+i/N*Math.PI*2,p=rPt(ringAt(B.tor,B.top-.02),a,TD+.01);pts.push(new THREE.Vector3(p[0],B.top-.02,p[2]))}SM(T,sweepG(pts,t=>[.05+.012*Math.sin(t*40),.05],8,{up:new THREE.Vector3(0,1,0)}),topM)}arm='fur';break;
    case'puffer':TD=.065;torC(.06,.93,{step:.02,s:(q,y)=>1+.065*Math.abs(Math.sin((y-.93)*Math.PI/.105))});{const r=ringAt(B.neck,B.top+.02);LF(T,[RG(B.top-.03,r.w+.07,r.f+.07),RG(B.top+.07,r.w+.035,r.f+.035)],topM,20)}arm='puffer';break;
    case'tank':bare();torC(.01,.86,{m:TM(tankTex(tc),{transparent:true,alphaTest:.5,side:THREE.DoubleSide})}).userData.noEdge=1;TD=.01;arm='bare';break;
    case'crop':bare();torC(.01,1.16);TD=.01;arm='short';break;
    case'corset':{bare();const cm=M(tc,shiny);LF(T,inf(cut(B.tor,.98,1.31),.012),cm,28);for(let i=0;i<5;i++){const y=1.01+i*.055,p=surfPt(0,y,.02);add(T,BX(.05,.006,.006),M('#d9dde3'),p[0],y,p[2]).rotation.z=i%2?.6:-.6}
      for(const s of[-1,1]){const pts=[surfPt(s*.42,1.3,.014),surfPt(s*.6,1.41,.006),surfPt(s*1.5,1.41,.006),surfPt(s*2.6,1.3,.014)].map(p=>new THREE.Vector3(p[0],p[1],p[2]));SM(T,sweepG(pts,()=>[.008,.003],4,{up:new THREE.Vector3(0,1,0),wire:false}),cm)}TD=0;arm='bare';break}
    case'blazer':{// open black blazer over a graphic tee
      TD=.024;torC(.024,.86);patch(-.36,.36,.9,1.448,TD+.002,clay?topM:TM(gothTee(L.innerCol||'#0b0b0c')),{n:5,nv:5});
      const lm=clay?topM:M(shade(tc,.06),{shininess:30}),lap=s=>patch(Math.min(s*.2,s*.72),Math.max(s*.2,s*.72),1.12,1.445,.03,lm,{n:5,nv:4,dd:(uu,v)=>.004*v,dy:(uu,v)=>0});lap(1);lap(-1);
      for(const s of[-1,1]){const p=surfPt(s*.42,.98,TD+.004);add(T,CY(.007,.007,.004,8),M(clay?'#9a9aa0':'#151515',{shininess:90}),p[0],.98,p[2]).rotation.x=Math.PI/2}
      if(!clay){const p=surfPt(.5,1.05,TD+.008);const pin=add(T,CY(.011,.011,.004,10),M('#d8d8dc',{shininess:120,specular:0xffffff}),p[0],1.05,p[2]);pin.rotation.x=Math.PI/2}
      arm='long';break}
    case'snakeshirt':{// open snakeskin-print overshirt over a plain black tee, chest pocket flaps, white buttons
      TD=.022;torC(.022,.86);patch(-.4,.4,.9,1.448,TD+.006,clay?topM:M(L.innerCol||'#0b0b0c'),{n:5,nv:5});
      const pt=snakeWrap(tc);pt.wrapS=pt.wrapT=THREE.RepeatWrapping;pt.repeat.set(.32,.9);const pm=clay?topM:TM(pt);for(const s of[-1,1]){patch(Math.min(s*.17,s*.74),Math.max(s*.17,s*.74),.88,1.43,.03,pm,{n:5,nv:5});
        patch(Math.min(s*.12,s*.55),Math.max(s*.12,s*.55),1.37,1.455,.04,pm,{n:4,nv:2,dd:(uu,v)=>.01*v});
        patch(Math.min(s*.36,s*.66),Math.max(s*.36,s*.66),1.25,1.31,.036,pm,{n:3,nv:2})}
      for(const y of[.98,1.08,1.18,1.28]){const p=surfPt(.2,y,TD+.012);add(T,CY(.0065,.0065,.004,8),M(clay?'#c8c8cc':'#ecebe6',{shininess:80}),p[0],y,p[2]).rotation.x=Math.PI/2}
      arm='long';break}
    case'suit':{TD=.024;torC(.024,.88);patch(-.32,.32,1.18,1.445,TD+.002,M(clay?'#e0e0e3':'#efede6'),{n:4,nv:3,dd:(uu,v)=>0});const tie=surfPt(0,1.2,TD+.006);add(T,BX(.03,.22,.008),M(clay?'#9a9aa0':'#7a0010'),0,1.31,tie[2]+.006).rotation.x=-.12;const lap=s=>patch(Math.min(s*.12,s*.75),Math.max(s*.12,s*.75),1.18,1.445,.03,topM,{dd:(uu,v)=>.004*v});lap(1);lap(-1);arm='long';break}
  }
  if(L.des.top&&top!=='none'){const cm=M('#cfd3d8',shiny);for(const s of[-1,1]){const p=surfPt(s*.6,1.2,TD+.006);add(T,BX(.014,.26,.012),cm,p[0],1.2,p[2])}}
  // ---- arms: shoulder -> upper -> elbow -> forearm -> hand (palm toward the body, like the sheets)
  const aw=DT&&arm==='long'?({patchbomber:1.24,checkzip:1.26,archzip:1.26,stripezip:1.26,rugby:1.16,racer:1.1,icejersey:1.22,trackjkt:1.14})[top]:arm==='fur'?1.5:arm==='puffer'?1.38:top==='workjacket'?1.16:zipH||top==='hoodie'||top==='camohoodie'||top==='ziphood'?1.12:top==='leather'||top==='denim'||top==='suit'?1.08:1;
  const hand=clay?skin:L.gloves==='leather'?M('#0a0a0a',shiny):L.gloves==='fingerless'?M('#1a1a1a'):skin;
  const arms=[],elbows=[],hands=[],FGS=[null,null],THS=[null,null],tat=L.tats&&L.tats!=='none'&&!clay?L.tats:null;
  const tatM=(sx,part)=>TM(tatTex(L.skin,sx,tat==='sleeves'?1:.65,part),HD?{shininess:22,det:.05,detS:30,bump:.0004}:{});
  for(const sx of[-1,1]){
    const a=new THREE.Group();a.position.set(sx*B.shx*(aw>1.3?1.1:1),B.sh,0);g.add(a);arms.push(a);
    const el=new THREE.Group();el.position.set(0,-.3,0);a.add(el);elbows.push(el);
    const UP=B.up.map(r=>Object.assign({},r,{x:-sx*(r.xi||0)})),FO=B.fo;
    const elb=(r,m)=>{if(HD)add(el,SPH(r,8,6),m,0,.004,0)};
    if(arm==='bare'||arm==='short'||arm==='mesh'){LF(a,arm==='short'?cut(UP,-.31,-.06):UP,tat==='sleeves'?tatM(sx,'up'):skin,16,{cap1:1});LF(el,FO,tat?tatM(sx,'fo'):skin,14);elb(.036,skin)}
    if(arm==='short'&&top==='polo')LF(a,[RG(-.17,.0695,.0715,.0715),RG(-.148,.0695,.0715,.0715)],M(clay?tc:shade(tc,-.06)),18);
    if(arm==='short'){const lg=top==='polo'?0:.022,R=[RG(-.165-lg,.0665,.071),RG(-.13,.0655,.07),RG(-.07,.064,.068),RG(-.02,.0625,.066,.066,{xi:.006}),RG(.01,.055,.06,.06,{xi:.014}),RG(.025,.038,.046,.046,{xi:.026})].map((r,i)=>Object.assign(r,{x:-sx*(r.xi||0)},i<3?{s:q=>1+.02*Math.sin(q*4+i*1.7+sx)}:{}));LF(a,R,slvM,18,{cap1:1})}
    if(arm==='mesh'){const mm=TM(meshTex(tc),{transparent:true,alphaTest:.5,side:THREE.DoubleSide});LF(a,inf(UP,.007),mm,16).userData.noEdge=1;LF(el,inf(FO,.007),mm,14).userData.noEdge=1}
    if(arm==='long'||arm==='fur'||arm==='puffer'||arm==='tight'){const st=arm==='puffer'?.025:arm==='fur'?.03:0,ti=arm==='tight';const fd=arm==='long';let U=infk(cut(UP,-.31,.024,st||(fd?.05:0)),aw,ti?.006:.012),F=infk(cut(FO,ti?-.284:-.25,.03,st||(fd?.026:0)),aw,ti?.0055:.011);if(fd){const wr=(r,k,p)=>Object.assign({},r,{w:r.w+k,f:r.f+k,b:r.b+k,s:q=>1+p*Math.sin(q*2+r.y*46+sx)});U=U.map(r=>{const k=sst(-.16,-.3,r.y);return wr(r,.0025*k*Math.sin(r.y*85),.02*k)});F=F.map(r=>{const k=sst(-.1,-.24,r.y);return wr(r,.004*k+.0035*k*Math.sin(r.y*120),.03*k)});if(DT&&!['racer','icejersey'].includes(top))F=F.map(r=>{const k=.013*gs(r.y,-.195,.05)-.004*sst(-.23,-.25,r.y);return Object.assign({},r,{w:r.w+k,f:r.f+k,b:r.b+k})})}
      if(arm==='puffer'){const pf=r=>Object.assign({},r,{s:q=>1+.08*Math.abs(Math.sin(r.y*Math.PI/.06))});U=U.map(pf);F=F.map(pf)}
      if(arm==='fur'){const ff=r=>Object.assign({},r,{s:q=>1+.06*Math.sin(q*9+r.y*50)});U=U.map(ff);F=F.map(ff)}
      LF(a,U,slvM,18,{cap1:1,v:DT?y=>(y+.56)/.585:st?null:vix([-.31,-.27,-.17,-.07,0,.045])});LF(el,F,slvM,16,{v:DT?y=>(y+.26)/.585:null});elb(U[0].w*1.02,slvM);
      const cuffM=DT?cufM:top==='workjacket'?M(clay?tc:'#0b0b0c'):top==='camohoodie'?M(clay?tc:'#8e0f17'):zipH||top==='hoodie'||top==='ziphood'?dkM(tc):slvM;if(!ti)LF(el,infk(cut(FO,-.285,-.245),DT&&arm==='long'&&top!=='icejersey'?1.06:aw,arm==='long'?.009:.02),cuffM,16);
      if(top==='denim'&&HD){const p=rPt(ringAt(FO,-.265),Math.PI/2*-sx,.012);add(el,CY(.005,.005,.004,6),M(clay?'#bdbdc1':'#b8b0a0',shiny),p[0],-.265,p[2]).rotation.z=Math.PI/2}}
    const hd=new THREE.Group();hd.position.set(0,-.29,0);el.add(hd);hands.push(hd);if(fem)hd.scale.setScalar(.9);
    if(L.wrist&&L.wrist!=='none'){const lng=arm==='long'||arm==='fur'||arm==='puffer'||arm==='tight',r0=ringAt(FO,-.262),ex=lng?(arm==='long'?.008:arm==='tight'?.003:.02)+.004+(aw-1)*.03:.004;
      if(L.wrist==='beads'&&sx<0){const bm=M(clay?'#bdbdc1':'#f1eee6',{shininess:70,det:0}),nB=HD?15:8;[[-.256,0],[-.273,.2]].forEach(([y,o])=>{for(let i=0;i<nB;i++){const an=-Math.PI+(i+o)/nB*Math.PI*2,q=rPt(r0,an,ex+.006);add(el,SPH(.0062,HD?7:4,HD?5:3),bm,q[0],y,q[2])}})}
      if(L.wrist==='iced'&&sx<0){const tr=add(el,new THREE.TorusGeometry(1,.12,HD?6:4,HD?28:10),M('#eef9ff',{shininess:150,specular:0xffffff,emissive:0x223344,det:0}),0,-.262,0);tr.rotation.x=Math.PI/2;tr.scale.set(r0.w+ex+.004,r0.f+ex+.004,.045)}
      if(L.wrist==='watch'&&sx>0){const wm=M('#eef9ff',{shininess:150,specular:0xffffff,emissive:0x223344,det:0}),bd=add(el,new THREE.TorusGeometry(1,.16,HD?6:4,HD?24:10),wm,0,-.262,0);bd.rotation.x=Math.PI/2;bd.scale.set(r0.w+ex+.003,r0.f+ex+.003,.05);const q=rPt(r0,Math.PI/2*sx,ex+.012);const fc=add(el,CY(.016,.016,.008,HD?16:8),wm,q[0],-.262,q[2]);fc.rotation.z=Math.PI/2}}
    LF(hd,[RG(-.083,.011,.031,.027,{p:2.4}),RG(-.075,.013,.035,.03,{p:2.8}),RG(-.045,.015,.036,.031,{p:2.8}),RG(-.012,.017,.032,.028,{p:2.4}),RG(.012,.018,.024,.022)],hand,12,{cap0:1,cap1:1,wc:2});
    if(HD){const fgs=[];for(let f=0;f<4;f++){const fg=new THREE.Group();fg.position.set(0,-.08,.024-f*.0162);fg.rotation.z=-sx*(.12+f*.04);fg.rotation.x=(f-1.5)*.05;hd.add(fg);const L1=.031-Math.abs(f-1.2)*.004;add(fg,CY(.0078,.0072,L1,5),hand,0,-L1/2,0);const f2=new THREE.Group();f2.position.set(0,-L1,0);f2.rotation.z=-sx*.35;fg.add(f2);add(f2,CY(.007,.006,L1*.85,5),hand,0,-L1*.42,0);add(f2,SPH(.0062,5,4),hand,0,-L1*.85,0);fgs.push([fg,f2,fg.rotation.z,f2.rotation.z])}
      const th=new THREE.Group();th.position.set(-sx*.008,-.024,.03);th.rotation.set(-.55,0,-sx*.35);hd.add(th);add(th,CY(.0095,.0085,.045,5),hand,0,-.022,0);add(th,SPH(.0085,5,4),hand,0,-.045,0);FGS[sx>0?1:0]=fgs;THS[sx>0?1:0]=th}
    else{LF(hd,[RG(-.125,.01,.025,.021),RG(-.08,.012,.031,.027)],hand,8,{cap0:1});add(hd,BX(.016,.04,.018),hand,-sx*.006,-.035,.032).rotation.x=-.4}
  }
  u.armL=arms[0];u.armR=arms[1];u.elbL=elbows[0];u.elbR=elbows[1];u.hdR=hands[1];
  const blk=M('#0c0c0c'),mic=new THREE.Group();add(mic,CY(.022,.018,.18,5),blk,0,0,0);add(mic,new THREE.SphereGeometry(.045,HD?12:5,HD?8:4),M('#888',shiny),0,.11,0);mic.position.set(-.012,-.075,.01);mic.rotation.x=Math.PI;hands[1].add(mic);mic.visible=false;u.mic=mic;
  // ---- carried: tote hanging from a hand, backpack on the back, a stack of cash
  if(L.bag==='tote'){const hb=hands[0],tm=clay?M(tc):TM(toteTex(L.bagCol||'#2f6b4a'),HD?{shininess:18}:{}),tr=M(clay?'#8b8b90':shade(L.bagCol||'#2f6b4a',-.35));
    const tg=new THREE.Group();tg.position.x=-.05;tg.rotation.y=.75;hb.add(tg);
    LF(tg,[RG(-.56,.03,.15,.15,{p:3}),RG(-.53,.036,.17,.17,{p:3}),RG(-.28,.038,.2,.2,{p:3}),RG(-.17,.03,.21,.21,{p:3})],tm,16,{cap0:1,cap1:1});
    LF(tg,[RG(-.185,.033,.212,.212,{p:3}),RG(-.165,.033,.212,.212,{p:3})],tr,16);
    for(const z of[-.08,.08]){const p0=new THREE.Vector3(.05*Math.cos(.75),-.08,.05*Math.sin(.75)),p1=new THREE.Vector3(0,-.175,z),o=add(tg,BX(.016,.006,p0.distanceTo(p1)),tr,(p0.x+p1.x)/2,(p0.y+p1.y)/2,(p0.z+p1.z)/2);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(p1,p0,new THREE.Vector3(1,0,0)))}}
  if(L.bag==='backpack'){const bm=M(clay?'#7e7e82':'#121215',{shininess:25}),R0=ringAt(B.tor,1.2),bz=rPt(R0,Math.PI,TD)[2]-.068;
    LF(T,[RG(.97,.12,.052,.056,{z:bz,p:3}),RG(1.02,.145,.062,.068,{z:bz,p:3}),RG(1.3,.15,.062,.068,{z:bz+.006,p:3}),RG(1.37,.115,.05,.054,{z:bz+.012,p:2.6})],bm,18,{cap0:1,cap1:1});
    LF(T,[RG(1.0,.1,.03,.03,{z:bz-.07,p:3}),RG(1.16,.1,.032,.032,{z:bz-.072,p:3})],M(clay?'#76767a':'#18181c'),14,{cap0:1,cap1:1});
    const seg=(p0,p1,n,w,t,m)=>{const o=add(T,BX(w,t,p0.distanceTo(p1)+.004),m,(p0.x+p1.x)/2,(p0.y+p1.y)/2,(p0.z+p1.z)/2);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(p1,p0,n))};
    const V=p=>new THREE.Vector3(p[0],p[1],p[2]);
    for(const s of[-1,1]){const path=[V(surfPt(s*.62,.96,TD+.012)),V(surfPt(s*.6,1.12,TD+.014)),V(surfPt(s*.62,1.3,TD+.016)),V(surfPt(s*.78,1.43,TD+.02)),V(surfPt(s*1.35,B.top-.004,TD+.03)),V(surfPt(s*2.3,1.4,TD+.04)),V(surfPt(s*2.55,1.3,TD+.05))];
      for(let i=0;i<path.length-1;i++){const m=path[i].clone().add(path[i+1]).multiplyScalar(.5),n=new THREE.Vector3(m.x,0,m.z).normalize();if(i===3||i===4)n.set(n.x*.5,.85,n.z*.5).normalize();seg(path[i],path[i+1],n,.036,.007,bm)}
      const q=surfPt(s*.6,1.1,TD+.024);add(T,BX(.038,.022,.008),M(clay?'#9a9aa0':'#2a2a2e',{shininess:60}),q[0],1.1,q[2])}}
  if(L.hold==='cash'){const hc=hands[L.bag==='tote'?1:0],cg=new THREE.Group(),bl=M(clay?'#c6c6c9':'#cbd1b0',{shininess:6}),bd=M(clay?'#a9a9ad':'#9fa985');cg.position.set(0,-.1,.035);hc.add(cg);
    for(let i=0;i<14;i++){const b=add(cg,BX(.006,.085,.18),i%3?bl:bd,(i-6.5)*.0042,0,.01);b.rotation.x=(i-6.5)*.06;b.rotation.y=(i-6.5)*.035}add(cg,BX(.064,.02,.04),M(clay?'#9a9aa0':'#d8c9a0'),0,0,0)}
  // ---- neck + sculpted head
  const nk=LF(g,B.neck,L.ntat==='piece'&&!clay?TM(neckTatTex(L.skin),HD?{shininess:22,det:.05,detS:30,bump:.0004}:{}):skin,14);
  const H=new THREE.Group();H.position.set(0,B.hy,.006);H.scale.setScalar(B.hs);g.add(H);u.head=H;
  const hm=SM(H,headG(fem),TM(headPaint(L),HD?{shininess:20,det:.05,detS:30,bump:.0005}:{})),grab=(o,f)=>{const n=o.children.length;f();return o.children.slice(n)};
  faceK(H,L,skin,u);const hrP=grab(H,()=>hairK(H,L)),htP=grab(H,()=>hatK(H,L)),eyP=grab(H,()=>eyewearK(H,L)),chP=grab(g,()=>neckK(g,L,Object.assign({},B,{tor:cur}),TD)),plate=HD&&L.hat==='balaclava';
  const rigD={B,arms,elbows,hands,legs,knees,shoes:knees.map(k=>k.userData.shoe),T,fg:FGS,th:THS,H,headMesh:hm,hair:hrP,hat:htP,eyew:eyP,mask:L.hat==='balaclava',hood:L.hat==='hood',chains:chP,neck:nk,eyes:u.eyes||null,lidRest:u.lidRest,mic,mouth:HD&&!plate,nu:44,rowLo:HYS.indexOf(.06),rowHi:HYS.indexOf(.064),rows:HYS.length,hPt:(a,y,d,q)=>hPt(a,y,d,fem,true,q),hv,grill:L.grill};
  u.look=L;if(L.bag==='tote')u.tote=1;if(L.hold==='cash')u.cash=L.bag==='tote'?1:0;
  BEV=bev0;CLAY=false;
  if(HD){g.traverse(o=>{if(!o.isMesh)return;o.receiveShadow=true;o.castShadow=!o.userData.noCast;[].concat(o.material).forEach(m=>{if(!m||!m.userData||m.userData.keep||m.userData.rim!=null)return;m.userData.rim=1;if(m.userData.det==null)m.userData.det=m===skin?.05:.32;if(m.userData.detS==null)m.userData.detS=m===skin?30:26;if(m.userData.bump==null)m.userData.bump=m===skin?.0004:.0011})});MO.rig(g,rigD);
    const bl=add(g,new THREE.PlaneGeometry(.95,.95),blobMat(),0,.006,0);bl.rotation.x=-Math.PI/2;bl.renderOrder=1;u.blob=bl;return g}
  edgeify(g);return MO.rig(g,rigD);
}
// crowd: the same base-mesh shapes at low resolution, geometry shared between everyone in the room
const CROWDC=['#0b0b0b','#151515','#2a2a2a','#5d0a12','#e8e6e0','#1d2a44','#3a3a3d','#0b0b0b','#b0001a'];
const CRW={};function crowdGeo(){const k=HD?'h':'r';if(CRW[k])return CRW[k];const B=BODY.m,o={wire:false};
  return CRW[k]={tor:loftG(inf(cut(B.full,.9,B.top),.018),HD?16:12,o),
    leg:loftG([RG(-.92,.05,.07,.05,{z:.04}),RG(-.86,.05,.06,.05,{z:.03}),RG(-.8,.04,.045,.045),RG(-.48,.054,.054,.056),RG(-.3,.066,.066,.07),RG(.05,.085,.085,.09)],HD?10:8,{wire:false,cap0:1}),
    arm:loftG([RG(-.68,.02,.03),RG(-.58,.03,.032),RG(-.3,.042,.044),RG(0,.058,.06),RG(.04,.05,.052)],HD?10:6,{wire:false,cap0:1,cap1:1}),
    neck:loftG(B.neck,8,o),head:headG(false,true),cap:shellG(.012,hlF([[0,.222],[1.4,.172],[3.15,.08]]),{n:14,nv:4,wire:false})}}
// one draw call for the whole room: every person is an instance, and the vertex shader moves their knees, hips, arms and head to the beat
function crowdie(){const g=new THREE.Object3D();g.userData={amp:rr(.05,.4),crowd:1};return g}
const CWU={uCT:{value:0},uCB:{value:0},uPop:{value:0},uLk:{value:new THREE.Vector3()}};
const CWV=`
attribute float cp;attribute vec3 aTop;attribute vec3 aLeg;attribute vec3 aSkin;attribute vec3 aHair;attribute vec4 aK;attribute vec4 aW;
uniform float uCT,uCB,uPop;uniform vec3 uLk;varying vec3 vCC;varying float vPh,vFd;
vec3 rx(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);}
vec3 ry(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x*c+v.z*s,v.y,v.z*c-v.x*s);}
vec3 rz(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);}
void mob(inout vec3 p,inout vec3 n){
  // aK: beat lag, bounce, pick, kind (0 show, 1 dancing, 2 seated, 3 walking)   aW: phone, hat, speed, offset
  float b=uCB+aK.x*.22,d=.5+.5*cos(6.2832*b),sw=sin(3.1416*b),pk=aK.z,pop=clamp(uPop,0.,1.3)*step(aK.w,1.5);
  float amp=aK.y*(.55+pop*.8),hop=step(.2,aK.y)*amp*.6*max(0.,sin(3.1416*fract(b+.25)*1.))*(aK.w<1.5?1.:0.),dr=(aK.w<1.5?.028+.05*min(1.,aK.y*3.):.006)*d;
  float y0=p.y,up=0.,a,f=0.,e=.3;
  vec3 wl=uLk-instanceMatrix[3].xyz;vec3 dl=vec3(dot(wl,instanceMatrix[0].xyz),0.,dot(wl,instanceMatrix[2].xyz));float yaw=atan(dl.x,dl.z);yaw=aK.w>.5&&aK.w<1.5||aK.w>2.5?.25*sin(uCT*.5+pk*40.):clamp(yaw,-1.1,1.1);
  float walk=aK.w>2.5?1.:0.,ph=(uCT*aW.z+aW.w)*4.4;
  if(cp>.5&&cp<2.5){float s=cp<1.5?-1.:1.,sn=sin(ph)*s,th=acos(clamp(1.-dr/.92,0.,1.)),A=mix(th,.46*sn,walk),K=mix(2.*th,.12+.75*max(0.,cos(ph)*s),walk);
    vec3 q=p-vec3(s*.085,.92,0.);float k=smoothstep(.02,-.1,q.y+.44);vec3 s1=rx(q,-A),m=q-vec3(0.,-.46,0.);vec3 s2=rx(vec3(0.,-.46,0.),-A)+rx(m,-A+K);p=mix(s1,s2,k)+vec3(s*.085,.92,0.);n=rx(n,mix(-A,-A+K,k));p.x+=s*.03*(1.-walk)*smoothstep(.9,.1,p.y);}
  if(cp>4.5&&cp<7.5){float s=cp<5.5?-1.:1.;vec3 q=p-vec3(s*.165,1.39,0.);float ph2=aW.x;
    if(aK.w<.5||aK.w<1.5&&aK.w>.5){float two=step(pk,.3),pump=step(.3,pk)*step(pk,.62)*step(0.,s),ho=ph2*step(0.,s);up=clamp(max(max(two,pump),ho)*(aK.w<.5?1.:.75)+pop*(1.-ho),0.,1.);
      a=mix(.17,2.72-.16*d*pump-.1*pump,up)+(two+pop*.4)*up*.26*sw*s;f=mix(.18+.12*d,.12+.3*pump*d,up);e=mix(.55+.2*d,.3+.75*pump*d+.35*ho,up);}
    else if(walk>.5){a=.1;f=-.5*sin(ph)*-s;e=.35+.2*max(0.,f);if(ph2*s>.5){f=.75;e=1.35;a=.05;}}
    else{float cl=step(.55,fract(sin(floor(uCT*.35+pk*9.)*12.9)*437.));a=mix(.02,-.07,cl)+.05*cl*sin(uCT*19.);f=mix(.28,.5,cl);e=mix(.95,1.4,cl);if(ph2*s>.5){f=.85;e=1.25;a=-.02;}}
    if(q.y<-.28||cp>6.5){vec3 m=q-vec3(0.,-.29,0.);q=vec3(0.,-.29,0.)+rx(m,-e);n=rx(n,-e);}
    q=rx(q,-f);n=rx(n,-f);q=rz(q,s*a);n=rz(n,s*a);if(cp>6.5)q*=step(.5,ph2);p=q+vec3(s*.165,1.39,0.);}
  if(cp>2.5&&cp<4.5){vec3 q=p-vec3(0.,1.45,0.);float nd=(aK.w<1.5?.2*d-.04:.03*sin(uCT*1.3+pk*30.)),w=smoothstep(-.02,.06,q.y);q=rx(q,nd*w);n=rx(n,nd*w);q=ry(q,yaw*.75*w);n=ry(n,yaw*.75*w);if(cp>3.5)q=mix(vec3(0.,.1,0.),q,aW.y);p=q+vec3(0.,1.45,0.);}
  if(cp<.5||cp>2.5){float h=smoothstep(.85,1.3,p.y),l=(aK.w<1.5?.05+.07*d:.03);p=vec3(0.,.92,0.)+rx(p-vec3(0.,.92,0.),l);n=rx(n,l);p=ry(p,yaw*.18*h+walk*.09*sin(ph));p.x+=sw*.035*(aK.w<1.5?1.:.15)*h;p.y+=.02*(1.-walk)*sin(uCT*1.7+pk*50.)*.15*h;}
  if(cp<.5||cp>2.5)p.y-=dr*(1.-walk)-.018*walk*abs(cos(ph));
  p.y+=hop;if(walk>.5)p.z+=mod(uCT*aW.z+aW.w,34.)-17.;
  vCC=cp<.5?aTop:cp>4.5&&cp<6.5?(y0<.8?aSkin:aTop):cp<2.5?(y0<.09?aLeg*.4:aLeg):cp<3.5?aSkin:cp<4.5?aHair:vec3(.7,.78,.9);vPh=cp>6.5?1.:0.;
  // nobody stands right in front of the lens: people closer than an arm's length dissolve
  vec3 wp=(modelMatrix*instanceMatrix*vec4(0.,0.,walk>.5?p.z:0.,1.)).xyz;vFd=max(smoothstep(.95,1.7,distance(cameraPosition.xz,wp.xz)),step(wp.y+2.6,cameraPosition.y));
}
`;
function crowdMat(){const m=M('#ffffff',HD?{det:.35,detS:9}:null),prev=m.onBeforeCompile,ck=m.customProgramCacheKey?m.customProgramCacheKey():'';m.customProgramCacheKey=()=>'mob'+ck;
  m.onBeforeCompile=sh=>{prev&&prev(sh);Object.assign(sh.uniforms,CWU);sh.vertexShader=CWV+sh.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(normal);vec3 mobP=position;mob(mobP,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=mobP;');
    sh.fragmentShader='varying vec3 vCC;varying float vPh,vFd;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(vFd<fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))))discard;\ndiffuseColor.rgb*=vCC;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vPh*vec3(.85,.93,1.05)*1.5;')};return m}
const MOBG={};function mobGeo(){const k=HD?'h':'r';if(MOBG[k])return MOBG[k].clone();const G=crowdGeo(),P=[],N=[],C=[],I=[];const put=(g,cp,x,y,z,s)=>{const o=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i)*s+x,p.getY(i)*s+y,p.getZ(i)*s+z);N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(cp)}if(g.index)for(const i of g.index.array)I.push(i+o);else for(let i=0;i<p.count;i++)I.push(i+o)};
  put(G.tor,0,0,0,0,1);put(G.leg,1,-.085,.92,0,1);put(G.leg,2,.085,.92,0,1);put(G.neck,3,0,0,0,1);put(G.head,3,0,1.51,.006,1.13);put(G.cap,4,0,1.51,.006,1.13);put(G.arm,5,-.165,1.39,0,1);put(G.arm,6,.165,1.39,0,1);put(new THREE.BoxGeometry(.012,.13,.07),7,.165,.7,.03,1);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('cp',new THREE.Float32BufferAttribute(C,1));g.setIndex(I);MOBG[k]=g;return g.clone()}
const KIND={stage:0,club:1,runway:2,tokyo:3,street:3};
function bakeCrowd(name){const s=SC.s,L=s.children.filter(c=>c.userData&&c.userData.crowd&&!c.isInstancedMesh);if(!L.length)return;const n=L.length,g=mobGeo(),A=(k,w)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(n*w),w);g.setAttribute(k,a);return a},T=A('aTop',3),Lg=A('aLeg',3),Sk=A('aSkin',3),Hr=A('aHair',3),K=A('aK',4),W=A('aW',4),c=new THREE.Color(),kd=KIND[name]||0,o=new THREE.InstancedMesh(g,crowdMat(),n);
  L.forEach((p,i)=>{const q=(a,v)=>{c.set(v);a.setXYZ(i,c.r,c.g,c.b)};q(T,pk(CROWDC));q(Lg,pk(['#111','#1d2a44','#222','#3b2f2f']));q(Sk,pk(SKINS));q(Hr,pk(['#0b0b0b','#1a120c','#2a1a10','#b3001a','#e8e1c9','#0b0b0b']));
    K.setXYZW(i,rr(-1,1),kd===2||kd===3?0:p.userData.amp,Math.random(),kd);W.setXYZW(i,Math.random()<(kd===2?.35:kd===3?.25:kd===1?.08:.2)?1:0,Math.random()<.7?1:.0,rr(.9,1.45),rr(0,34));p.scale.set(rr(.93,1.07),rr(.94,1.05),rr(.93,1.07));p.updateMatrix();o.setMatrixAt(i,p.matrix);s.remove(p)});
  o.frustumCulled=false;o.receiveShadow=HD;o.castShadow=false;o.userData.crowd=1;s.add(o)}
// passing cars: two instanced meshes (paint, lights) shared by the whole street
function traffic(s,z0,n){const P=[],N=[],C=[],I=[],LP=[],LC=[],LI=[],LN=[],mrg=(g,x,y,z,col,L)=>{const p=g.attributes.position,nn=g.attributes.normal,PP2=L?LP:P,o=PP2.length/3,c=new THREE.Color(col);for(let i=0;i<p.count;i++){PP2.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z);(L?LN:N).push(nn.getX(i),nn.getY(i),nn.getZ(i));(L?LC:C).push(c.r,c.g,c.b)}for(const i of g.index.array)(L?LI:I).push(i+o)};
  mrg(BX(1.8,.55,4.2),0,.55,0,'#ffffff');mrg(BX(1.62,.5,2.3),0,1.05,-.2,'#08080c');mrg(BX(1.45,.06,1.7),0,1.32,-.25,'#e8e8e8');for(const [a,b] of[[-.85,1.3],[.85,1.3],[-.85,-1.3],[.85,-1.3]]){const w=CY(.33,.33,.25,8);w.rotateZ(Math.PI/2);mrg(w,a,.33,b,'#060606')}
  mrg(new THREE.BoxGeometry(1.5,.12,.04),0,.65,-2.12,'#ff2030',1);mrg(new THREE.BoxGeometry(.32,.14,.04),-.6,.62,2.12,'#fff6d0',1);mrg(new THREE.BoxGeometry(.32,.14,.04),.6,.62,2.12,'#fff6d0',1);
  const mk2=(P,N,C,I,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);const o=new THREE.InstancedMesh(g,m,n);o.frustumCulled=false;o.userData.crowd=1;s.add(o);return o};
  const body=mk2(P,N,C,I,M('#ffffff',{shininess:120,specular:0x888888,vertexColors:true})),li=mk2(LP,LN,LC,LI,E('#ffffff',{vertexColors:true})),c=new THREE.Color(),CS=['#0b0b0c','#8a0f1a','#d8d8dc','#1d2a44','#2a2a2e','#c9a23a','#e8e6e0'],D=[],o=new THREE.Object3D();
  for(let i=0;i<n;i++){body.setColorAt(i,c.set(pk(CS)));D.push({d:i%2?1:-1,x:-34+68*i/n+rr(-4,4),v:rr(7,11)})}
  let lt=0;return t=>{const dt=Math.min(.1,t-(lt||t));lt=t;D.forEach((q,i)=>{const f=D.find(r=>r!==q&&r.d===q.d&&(r.x-q.x)*q.d>0&&(r.x-q.x)*q.d<8),v=f?Math.min(q.v,f.v*.95):q.v;q.x+=q.d*v*dt;if(q.x*q.d>36){q.x=-q.d*rr(36,52);q.v=rr(7,11)}
    o.position.set(q.x,Math.sin(t*9+i*3)*.008,z0+q.d*1.7);o.rotation.set(0,q.d>0?Math.PI/2:-Math.PI/2,0);o.updateMatrix();body.setMatrixAt(i,o.matrix);li.setMatrixAt(i,o.matrix)});body.instanceMatrix.needsUpdate=li.instanceMatrix.needsUpdate=true}}
const inCine=()=>{const e=document.getElementById('cine');return !!(e&&e.classList.contains('on'))};
// 0..1 kick on every beat of whatever is playing
const beatK=k=>MO.CK.on?MO.hit(MO.CK.g*2,k||4):0;

// ---------- scenes ----------
let SC=null,player=null,npcs=[],camAnim=null,yawOff=0;
function mk(bg,fn,ff){const s=new THREE.Scene();s.background=new THREE.Color(bg);s.fog=new THREE.Fog(bg,fn,ff);return s}
const amb=(s,c,i)=>{const l=new THREE.AmbientLight(c,HD?i*.5:i);s.add(l);return l};
const pl=(s,c,i,d,x,y,z)=>{const l=new THREE.PointLight(c,i,d);l.position.set(x,y,z);s.add(l);return l};
const dl=(s,c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);s.add(l);return l};
function car(p,x,z,c,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;p.add(g);add(g,BX(1.8,.55,4.2),M(c,{shininess:120,specular:0x888888}),0,.55,0);add(g,BX(1.6,.5,2.2),M('#0a0a10',{shininess:150,specular:0xffffff}),0,1.05,-.2);[[-.85,1.3],[.85,1.3],[-.85,-1.3],[.85,-1.3]].forEach(([a,b])=>{add(g,CY(.33,.33,.25,8),M('#080808'),a,.33,b).rotation.z=Math.PI/2});add(g,BX(1.5,.12,.04),E('#ff2030'),0,.65,-2.11);add(g,BX(.3,.12,.04),E('#fff6d0'),-.6,.62,2.11);add(g,BX(.3,.12,.04),E('#fff6d0'),.6,.62,2.11);return g}
const SCENES={
bedroom(){
  const s=mk('#07040a',6,22);amb(s,'#5a3a55',.75);const r=pl(s,0xff1030,2.2,9,-2,2.5,-1.5);pl(s,0x4060ff,1.2,8,1.6,1.8,-2.2);dl(s,0xffffff,.25,2,4,3);
  const w=M('#1b1419');add(s,BX(7,.1,7),M('#231c20'),0,-.05,0);add(s,BX(7,3.2,.1),w,0,1.6,-3);add(s,BX(.1,3.2,7),w,-3.5,1.6,0);add(s,BX(.1,3.2,7),w,3.5,1.6,0);add(s,BX(7,.1,7),M('#120d11'),0,3.2,0);
  add(s,BX(1.8,1.1,.02),E('#ffffff',{map:cityTex()}),1.6,1.8,-2.94);add(s,BX(1.9,.06,.06),M('#000'),1.6,1.22,-2.92);
  add(s,BX(7,.05,.05),E('#ff1030'),0,3.1,-2.93);add(s,BX(.05,.05,7),E('#ff1030'),-3.43,3.1,0);
  add(s,BX(1.5,.26,2.1),M('#d8d2c8'),-2.4,.13,-1.6);add(s,BX(1.52,.08,1.3),M('#2a0a10'),-2.4,.3,-1.2);add(s,BX(.7,.12,.35),M('#eeeeee'),-2.4,.32,-2.4);
  add(s,BX(1.5,.06,.65),M('#141414'),1.4,.8,-2.55);[[-.7,-.25],[.7,-.25],[-.7,.25],[.7,.25]].forEach(([a,b])=>add(s,BX(.05,.8,.05),M('#141414'),1.4+a,.4,-2.55+b));
  add(s,BX(.42,.02,.3),M('#333'),1.35,.84,-2.5);add(s,BX(.42,.28,.02),E('#ffffff',{map:dawTex()}),1.35,.99,-2.66).rotation.x=-.2;
  add(s,BX(.14,.24,.14),M('#111'),.75,.95,-2.6);add(s,BX(.14,.24,.14),M('#111'),2,.95,-2.6);
  const ms=new THREE.Group();ms.position.set(.6,0,-1.6);s.add(ms);add(ms,CY(.015,.015,1.5,5),M('#222'),0,.75,0);add(ms,CY(.2,.2,.03,6),M('#222'),0,.02,0);add(ms,CY(.04,.03,.14,6),M('#555',{shininess:80}),0,1.55,.03);
  ['VAMP','666','NOX'].forEach((t,i)=>add(s,BX(.5,.7,.01),E('#ffffff',{map:posterTex(t)}),-1.5+i*.6,1.9,-2.94));
  for(let i=0;i<6;i++)add(s,BX(rr(.3,.6),.1,rr(.3,.5)),M(pk(['#111','#5d0a12','#eee','#333'])),-1.2+rr(-.5,.5),.05+i*.03,1.6+rr(-.4,.4)).rotation.y=rr(0,3);
  return {s,P:[0,0,-.6],ry:0,mode:'idle',cam:{p:[0,1.5,2.4],t:[0,1.15,-.6]},label:"Mom's house · your room",upd(t){r.intensity=2+Math.sin(t*1.3)*.3}};
},
studio(o){
  const pro=o.v!=='apt';const s=mk('#050306',6,24);amb(s,'#3a2a3a',.75);const r=pl(s,0xff0a2a,2.4,10,-2,2.6,0);pl(s,0x7a40ff,pro?1.4:.6,10,2.5,2.2,-1);dl(s,0xffffff,.2,1,4,3);
  add(s,BX(9,.1,8),M('#18131a'),0,-.05,0);const fm=M('#ffffff',{map:foamTex()});add(s,BX(9,3.4,.1),fm,0,1.7,-3.5);add(s,BX(.1,3.4,8),fm,-4.5,1.7,0);add(s,BX(.1,3.4,8),M('#151015'),4.5,1.7,0);
  add(s,BX(.05,2.6,2.6),patch(new THREE.MeshPhongMaterial({color:'#8899aa',transparent:true,opacity:.18,shininess:150,specular:0xffffff})),-1.2,1.3,-2.1);
  add(s,BX(2.4,.06,2.6),M('#111'),-2.4,2.6,-2.1);
  const ms=new THREE.Group();ms.position.set(-2.4,0,-1.15);s.add(ms);add(ms,CY(.015,.015,1.55,5),M('#222'),0,.78,0);add(ms,CY(.05,.04,.18,6),M('#666',{shininess:90}),0,1.6,0);add(ms,CY(.11,.11,.01,8),M('#111'),0,1.6,.12).rotation.x=Math.PI/2;
  add(s,BX(2.6,.12,1),M('#101010'),1.8,.85,-2.2);add(s,BX(2.4,.02,.8),E('#ffffff',{map:dawTex()}),1.8,.92,-2.2);add(s,BX(1.4,.8,.05),E('#ffffff',{map:dawTex()}),1.8,1.7,-2.9);
  const cones=[];[.6,3].forEach(x=>{add(s,BX(.35,.5,.35),M('#0b0b0b'),x,1.25,-2.5);const w=add(s,CY(.1,.1,.02,8),M('#333'),x,1.2,-2.32);w.rotation.x=Math.PI/2;cones.push(w)});const vu=[];for(let i=0;i<10;i++){const q=add(s,BX(.045,.16,.01),E(i%5>3?'#ff2a3a':i%5>2?'#ffc83a':'#38ff7a'),1.02+i*.075+(i>4?.9:0),1.02,-2.62);vu.push(q)}
  add(s,BX(2.2,.45,.9),M('#0b0b0b',shiny),2,.25,1.5);add(s,BX(2.2,.6,.25),M('#0b0b0b',shiny),2,.6,1.9);
  add(s,BX(2.2,.55,.02),E('#ffffff',{map:textTex(pro?'no vibes no takes':'lock in',128,32,'#ff1a3a','#000')}),-.2,2.6,-3.43);
  if(pro)add(s,BX(1.4,.02,1.8),M('#3a0a12'),-.4,.01,.4);
  return {s,P:[-2.4,0,-1.8],ry:0,mode:'idle',cam:{p:[-1.7,1.55,.6],t:[-2.4,1.25,-1.8]},label:o.v==='apt'?'Studio apartment · home booth':o.v==='loft'?'Downtown loft · private studio':'Studio',upd(t){const k=MO.CK.on?beatK(4):0;r.intensity=2.1+Math.sin(t*2)*.2+k*.5;cones.forEach(c=>c.position.z=-2.32+k*.016);vu.forEach((q,i)=>{const l=MO.CK.on?Math.max(.08,.25+.7*k*(.7+.3*MO.nz(t*7,i))+.2*MO.nz(t*5,i+20)):.06;q.scale.y=l;q.position.y=.94+.08*l})}};
},
mansion(){
  const s=mk('#0a0608',10,40);amb(s,'#6a5060',.7);pl(s,0xffd9a0,1.4,16,0,4.5,0);const r=pl(s,0xff1030,1.5,12,-5,2,-4);dl(s,0xaab0ff,.25,3,6,5);
  add(s,BX(16,.1,14),M('#ffffff',{map:checkTex('#0b0b0b','#d8d4cc',10),shininess:80,specular:0x555555}),0,-.05,0);
  const w=M('#151015');add(s,BX(16,6,.1),w,0,3,-6);add(s,BX(.1,6,14),w,-8,3,0);add(s,BX(.1,6,14),w,8,3,0);
  add(s,BX(6,3.4,.02),E('#ffffff',{map:cityTex()}),3.5,2.6,-5.93);
  for(let i=0;i<4;i++)add(s,BX(.5,.7,.04),E(i%2?'#e8e8f0':'#f2c94c'),-5.5+i*1.1,2.6,-5.92);
  const ch=new THREE.Group();ch.position.set(0,5,-.5);s.add(ch);add(ch,CY(.01,.01,1,4),M('#888'),0,.5,0);add(ch,CN(.7,.6,8),E('#ffe6b0'),0,-.1,0).rotation.x=Math.PI;
  add(s,BX(4,.45,1.1),M('#e8e2d6'),-1.5,.25,2.6);add(s,BX(4,.7,.3),M('#e8e2d6'),-1.5,.6,3.1);add(s,BX(1.1,.45,2.4),M('#e8e2d6'),-3.6,.25,1.8);
  add(s,BX(1.6,.04,.9),M('#111',{shininess:120,specular:0xffffff}),-1.5,.45,1.3);
  return {s,P:[0,0,-1],ry:0,mode:'idle',cam:{p:[0,1.7,3.4],t:[0,1.2,-1]},label:'Hills mansion',upd(t){r.intensity=1.4+Math.sin(t)*.4}};
},
stage(o){
  const sz=o.size||'club',big=sz==='big'||sz==='venue',small=sz==='house'||sz==='basement',huge=sz==='big';
  const s=mk(small?'#0a0606':'#030204',small?5:10,small?22:70);
  const H=small?.25:big?1.6:1,W=small?4:huge?18:big?14:9,D=small?3:big?7:5,back=-D+1.5;
  const am=amb(s,small?'#6a3838':'#3a2530',small?.8:.55),base=am.intensity;
  add(s,BX(80,.1,80),M('#0e0c0d'),0,-.05,10);add(s,BX(W,H,D),M('#151214'),0,H/2,back+D/2);
  if(!small)add(s,BX(W*.8,W*.3,.1),E('#ffffff',{map:textTex(o.screen||'',256,96,'#ff1a3a','#050003')}),0,H+W*.18,back);
  else{const w=M(sz==='basement'?'#2a2626':'#2b1d22');add(s,BX(14,3,.1),w,0,1.5,back-.2);add(s,BX(.1,3,20),w,-6,1.5,5);add(s,BX(.1,3,20),w,6,1.5,5);add(s,BX(14,.1,20),M('#151213'),0,3,5);
    for(let i=0;i<14;i++)add(s,new THREE.SphereGeometry(.05,4,3),E(pk(['#ff3a4a','#ffd38a','#ffffff'])),-5.5+i*.85,2.8-Math.abs(Math.sin(i))*.2,back+.3);}
  const stacks=big?4:small?1:2;for(const sx of[-1,1])for(let k=0;k<stacks;k++)add(s,BX(big?1.4:.8,big?1.1:.8,.8),M('#0b0b0b'),sx*(W/2-(big?.8:.5)),H+(big?.55:.4)+k*(big?1.1:.8),back+.6);
  if(!small){const th=big?7.5:4.4;add(s,BX(W+1,.25,.25),M('#333',{shininess:60}),0,H+th,back+1);[-1,1].forEach(sx=>add(s,BX(.25,th,.25),M('#333'),sx*(W/2+.4),H+th/2,back+1))}
  const lights=[],cols=[0xff0a2a,0xffffff,0xff0a2a,0x8a2aff],nl=small?2:4;
  for(let i=0;i<nl;i++){const l=new THREE.SpotLight(cols[i],small?2:4,50,.5,.6,1);l.position.set(-W/2+W*(i+.5)/nl,H+(small?2.6:big?7.3:4.2),back+1);l.target.position.set(0,H,0);s.add(l);s.add(l.target);lights.push(l)}
  const beams=[];if(!small)for(let i=0;i<6;i++){const h=big?9:6;const b=new THREE.Group();b.position.set(-W/2+W*(i+.5)/6,H+(big?7.3:4.2),back+1);s.add(b);add(b,CN(big?1.3:.9,h,6),patch(new THREE.MeshBasicMaterial({color:i%3?0xff0a2a:0xffffff,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false})),0,-h/2,0);b.userData.ph=i;beams.push(b)}
  const crowd=[],n={house:18,basement:30,club:55,venue:100,big:130}[sz]||40;
  for(let i=0;i<n;i++){const c=crowdie();c.position.set(rr(-W/2-1,W/2+1)*(big?1.3:1),0,back+D+.8+rr(0,big?16:small?5:9));c.rotation.y=Math.PI+rr(-.3,.3);s.add(c);crowd.push(c)}
  return {s,P:[0,H,0],ry:0,mode:'perform',H,big,small,cam:{p:[0,H+1.3,small?4:7],t:[0,H+1.2,0]},label:o.label||'On stage',upd(t){
    lights.forEach((l,i)=>{l.target.position.x=Math.sin(t*(.9+i*.3)+i)*W*.4;l.target.position.z=Math.cos(t*.7+i)*3});
    beams.forEach(b=>{b.rotation.z=Math.sin(t*1.2+b.userData.ph)*.5*(1+popV*.4);b.children[0].material.opacity=.05+.05*beatK(3)+popV*.03;b.rotation.x=Math.cos(t*.9+b.userData.ph)*.3});
    if(MO.CK.on)lights.forEach((l,i)=>l.intensity=(small?2:4)*(.6+.75*beatK(3+i*.5)+popV*.4));
    am.intensity=(Math.sin(t*28)>.6&&(t%5)<1.4)?2.6:base;
  }};
},
street(o){
  const s=mk('#06050b',8,45);amb(s,'#30304a',.85);dl(s,0x8090ff,.25,-3,6,4);
  add(s,BX(10,.1,80),M('#121216',{shininess:90,specular:0x333344}),0,-.05,0);for(const sx of[-1,1]){add(s,BX(3,.2,14.5),M('#1d1b20'),sx*6.5,.1,-32.75);add(s,BX(3,.2,57.5),M('#1d1b20'),sx*6.5,.1,11.25);add(s,BX(34,.09,8.2),M('#121216',{shininess:90,specular:0x333344}),sx*22,-.05,-21.5)}
  const trf=traffic(s,-21.5,HD?6:4);for(let i=0;i<10;i++){const c=crowdie(),sx=i%2?1:-1;c.position.set(sx*rr(5.7,7.2),.2,i<5?-2:-4);c.rotation.y=Math.random()<.5?0:Math.PI;s.add(c)}
  const wm=M('#ffffff',{map:winTex()}),dk=M('#0a090c');
  for(let i=0;i<8;i++)for(const sx of[-1,1]){if(i===1)continue;const h=rr(6,18),w=rr(4,7);add(s,BX(w,h,7),[wm,wm,dk,dk,wm,wm],sx*(8+w/2),h/2,-30+i*8.5)}
  for(let i=0;i<2;i++)for(const sx of[-1,1]){const z=-8+i*10+(sx>0?4:0);add(s,CY(.06,.08,4.5,5),M('#222'),sx*5.2,2.25,z);add(s,BX(1.2,.08,.08),M('#222'),sx*4.7,4.5,z);add(s,BX(.4,.1,.25),E('#ffcf8a'),sx*4.2,4.42,z);pl(s,0xffa860,1.4,10,sx*4.2,4.2,z)}
  car(s,3,-3,o.carCol||'#0b0b0c',.1);
  add(s,BX(2,1.2,.05),E('#ffffff',{map:textTex(o.sign||'OPEN 24H',128,48,'#ff2a3d','#0a0003')}),-6.9,3,-5).rotation.y=Math.PI/2;
  let pr=null,pb=null;
  if(o.police){const pc=car(s,-2.8,4,'#eeeeee',-.4);const lb=new THREE.Group();lb.position.set(0,1.38,-.2);pc.add(lb);add(lb,BX(.6,.15,.3),E('#ff0020'),-.35,0,0);add(lb,BX(.6,.15,.3),E('#1030ff'),.35,0,0);pr=pl(s,0xff0020,0,16,-3.2,2,4);pb=pl(s,0x1030ff,0,16,-2.4,2,4)}
  const rainU=o.dry?()=>{}:rain(s,HD?1600:900,12,[-20,10],14,0x8890b0);
  pl(s,0xff1a3a,1.6,6,-1.5,2.2,1.5);
  const gs=o.goose?goose(s):null;let g0=null;
  if(o.npc){const n=buildChar(o.npc);n.position.set(0,0,o.npcZ||2.8);n.rotation.y=Math.PI;n.userData.baseY=0;s.add(n);npcs.push(n)}
  return {s,P:[0,0,0],ry:0,mode:'idle',cam:{p:[0,1.5,4.2],t:[0,1.3,0]},label:o.label||'Downtown, 2 AM',upd(t){rainU();trf(t);if(gs)gs(t-(g0=g0==null?t:g0));if(pr){const f=Math.sin(t*12)>0;pr.intensity=f?3.5:0;pb.intensity=f?0:3.5}}};
},
office(o){
  const s=mk('#0a0a0d',8,30);amb(s,'#8a8aa0',.75);dl(s,0xffffff,.5,2,5,4);pl(s,0xff1030,1,8,-3,2,-2);
  add(s,BX(10,.1,10),M('#2a2a2e'),0,-.05,0);const w=M('#1c1c22');add(s,BX(10,3.5,.1),w,0,1.75,-4);add(s,BX(.1,3.5,10),w,-5,1.75,0);add(s,BX(.1,3.5,10),w,5,1.75,0);
  add(s,BX(5,2.4,.02),E('#ffffff',{map:cityTex()}),1.5,1.9,-3.94);
  for(let i=0;i<4;i++)add(s,BX(.45,.6,.04),E(i%2?'#e8e8f0':'#f2c94c'),-4.2+i*.6,2,-3.93);
  add(s,BX(2.6,.1,1.1),M('#2b1d16',{shininess:60}),0,.85,-1.6);add(s,BX(2.5,.8,.1),M('#21160f'),0,.42,-1.15);
  add(s,BX(.3,.01,.4),E('#f4f0e6'),.2,.91,-1.4);add(s,CY(.01,.01,.15,4),M('#f2c94c'),.45,.92,-1.4).rotation.z=Math.PI/2;
  add(s,BX(.7,1.3,.15),M('#0b0b0b'),0,.95,-2.9);
  const ex=buildChar(o.exec||EXEC_LOOK);ex.position.set(0,0,-2.4);ex.userData.baseY=0;s.add(ex);npcs.push(ex);
  return {s,P:[.4,0,-.3],ry:Math.PI,mode:'idle',cam:{p:[2.6,1.7,1.6],t:[0,1.2,-1.4]},label:'Label office'};
},
runway(){
  const s=mk('#050505',10,40);amb(s,'#606070',.6);dl(s,0xffffff,.6,0,8,6);
  add(s,BX(40,.1,40),M('#0b0b0b'),0,-.05,0);add(s,BX(2.4,.4,22),M('#e8e6e0',{shininess:60}),0,.2,0);add(s,BX(2.5,.02,22.1),E('#ffffff'),0,.01,0);
  add(s,BX(10,6,.1),E('#ffffff',{map:textTex('MAISON NUIT',256,64,'#111','#e8e6e0','bold 34px serif')}),0,3,-11);
  for(let i=0;i<44;i++){const sx=i%2?1:-1;const c=crowdie();c.position.set(sx*rr(2,4.5),-.3,rr(-9,9));c.rotation.y=-sx*Math.PI/2;c.userData.amp=0;s.add(c)}
  const fl=[];let t0=null;for(let i=0;i<4;i++)fl.push(pl(s,0xffffff,0,9,i%2?3:-3,2,-6+i*4));
  return {s,P:[0,.4,-8],ry:0,mode:'walk',cam:{p:[0,1.9,9],t:[0,1.5,0]},label:'Paris · fashion week',upd(t){fl.forEach(f=>f.intensity=Math.random()<(SC.mode==='pose'?.16:.05)?7:f.intensity*.7);if(!player)return;const c=inCine();if(t0==null){t0=t;SC.follow=c}
    const V=1.12,L=13.2,A=L/V,q=(t-t0)%(A*2+5.6),R=(a,b,k)=>a+(b-a)*(k=Math.max(0,Math.min(1,k)))*k*(3-2*k);let z,y=0,m='walk';if(q<A)z=V*q;else if(q<A+3){z=L;m='pose'}else if(q<A+4.2){z=L;y=R(0,Math.PI,(q-A-3)/1.1);m='idle'}else if(q<A*2+4.2){z=L-V*(q-A-4.2);y=Math.PI}else{z=0;y=R(Math.PI,Math.PI*2,(q-A*2-4.2)/1.2);m='idle'}
    player.position.z=-8+z;player.rotation.y=y;SC.mode=m}};
},
hospital(){
  const s=mk('#0d1410',6,20);amb(s,'#9ab0a0',.8);dl(s,0xe0fff0,.6,0,5,2);const hl=pl(s,0x40ff80,.8,4,1.4,1.5,-1.5);
  add(s,BX(8,.1,8),M('#b8c4bc'),0,-.05,0);const w=M('#7a9a88');add(s,BX(8,3,.1),w,0,1.5,-3);add(s,BX(.1,3,8),w,-4,1.5,0);
  add(s,BX(1.2,.55,2.4),M('#e8ece8'),0,.3,-1.2);add(s,BX(.8,.15,.4),M('#ffffff'),0,.63,-2.1);
  add(s,BX(.5,.4,.1),E('#ffffff',{map:tex(32,24,x=>{x.fillStyle='#021';x.fillRect(0,0,32,24);x.fillStyle='#3f8';for(let i=0;i<32;i++){const v=i%10===5?4:i%10===6?20:12;x.fillRect(i,v,1,1)}})}),1.3,1.4,-2.2);
  add(s,BX(1.6,.04,.5),E('#effff4'),0,2.95,-1);
  return {s,P:[0,.6,-.3],ry:0,mode:'lie',cam:{p:[1.6,2.3,1.6],t:[0,.7,-1.2]},label:'Hospital',upd(t){hl.intensity=.6+(Math.sin(t*6)>.9?.9:0)}};
},
cell(){
  const s=mk('#060606',5,18);amb(s,'#5a5a60',.6);pl(s,0xffe0a0,1.6,7,0,2.7,-1);
  add(s,BX(6,.1,6),M('#3a3a3c'),0,-.05,-1);const w=M('#4a4a4e');add(s,BX(6,3,.1),w,0,1.5,-3);add(s,BX(.1,3,6),w,-2,1.5,-1);add(s,BX(.1,3,6),w,2,1.5,-1);
  for(let i=0;i<13;i++)add(s,CY(.03,.03,3,5),M('#777',{shininess:80}),-1.9+i*.32,1.5,.6);
  add(s,BX(1.8,.1,.8),M('#555'),-1.1,.6,-2.5);add(s,BX(.5,.4,.5),M('#cccccc'),1.5,.2,-2.6);add(s,new THREE.SphereGeometry(.07,5,4),E('#fff0c0'),0,2.8,-1);
  return {s,P:[0,0,-1.2],ry:0,mode:'idle',cam:{p:[0,1.5,2.8],t:[0,1.2,-1.2]},label:'County jail'};
},
club(o){
  const s=mk('#050208',6,26);const am=amb(s,'#4a2040',.7);const r=pl(s,0xff0a2a,2.6,12,-3,2.8,-1),v=pl(s,0x8a2aff,2.2,12,3,2.8,-1);pl(s,0xffd38a,.8,8,0,2.6,3);
  add(s,BX(16,.1,16),M('#120a10',{shininess:90,specular:0x331122}),0,-.05,0);const w=M('#140c12');add(s,BX(16,4,.1),w,0,2,-5);add(s,BX(.1,4,16),w,-6,2,0);add(s,BX(.1,4,16),w,6,2,0);add(s,BX(16,.1,16),M('#0a060a'),0,4,0);
  add(s,BX(4,1.05,.7),M('#0b0b0b',shiny),-4,.52,-3.4);add(s,BX(4.1,.06,.8),E('#ff1a3a'),-4,1.06,-3.4);for(let i=0;i<9;i++)add(s,CY(.04,.05,.28,5),E(pk(['#ffd38a','#9fb6ff','#ff5a6a','#e8e6e0'])),-5.6+i*.4,1.55,-4.85);add(s,BX(4,.04,.3),M('#222'),-4,1.4,-4.85);
  add(s,BX(3.6,2.2,.02),E('#ffffff',{map:textTex(o.strip?'VELVET ROOM':'NOX',256,96,'#ff1a3a','#050003')}),2.5,2.6,-4.93);
  for(const sx of[-1,1]){add(s,BX(2.2,.45,.9),M('#3a0010',shiny),sx*4.6,.25,1.6);add(s,BX(2.2,.7,.25),M('#3a0010',shiny),sx*4.6,.6,2.05)}
  const ball=add(s,new THREE.IcosahedronGeometry(.3,0),M('#ccccdd',{shininess:200,specular:0xffffff}),0,3.4,0);
  const dancers=[];
  if(o.strip){add(s,CY(1.6,1.6,.4,10),M('#111',shiny),0,.2,-2.6);add(s,CY(1.62,1.62,.03,10),E('#ff1a3a'),0,.41,-2.6);
    [[-.8,-2.6],[.8,-2.6]].forEach(([x,z])=>{add(s,CY(.025,.025,3.6,5),M('#dddddd',{shininess:200,specular:0xffffff}),x,2.2,z);const d=buildChar({body:'f',skin:pk(SKINS),hair:pk(['long','bob','braids']),hairCol:pk(['#0d0b0a','#e46aa8','#e8e1c9']),top:'corset',topCol:pk(['#0b0b0c','#b0001a']),bottom:'skirt',botCol:'#0b0b0c',shoes:'platform',shoeCol:'#0b0b0c'});d.position.set(x+.3,.4,z);d.rotation.y=rr(-.5,.5);d.userData.mode='dance';d.userData.baseY=.4;s.add(d);npcs.push(d)})}
  if(!o.empty)for(let i=0;i<30;i++){const c=crowdie();c.position.set(rr(-5,5),0,rr(-1,5));if(Math.hypot(c.position.x,c.position.z)<1.3)c.position.x+=2.4;c.rotation.y=rr(0,6);c.userData.amp=rr(.05,.25);s.add(c);dancers.push(c)}
  return {s,P:[0,0,.4],ry:0,mode:o.pm||'dance',spots:[[1,0,1,-.8],[-1,0,1.1,.8],[0,0,1.9,Math.PI]],cam:{p:[0,1.6,3.6],t:[0,1.2,0]},label:o.label||(o.strip?'Velvet Room':'NOX nightclub'),upd(t){ball.rotation.y=t;r.position.x=Math.sin(t*1.7)*4;v.position.x=Math.cos(t*1.3)*4;{const k=MO.CK.on?beatK(4):.4;r.intensity=1.7+1.6*k;v.intensity=1.5+1.3*(1-k)}am.intensity=Math.sin(t*20)>.7&&(t%4)<1?1.6:.7}};
},
court(){
  const s=mk('#0c0907',8,28);amb(s,'#8a7a6a',.8);dl(s,0xfff0d8,.6,1,6,4);pl(s,0xffd9a0,1,10,0,3,-2);
  const wd=M('#3a2414'),wd2=M('#2a180c');add(s,BX(12,.1,12),M('#4a3a2e'),0,-.05,0);add(s,BX(12,4,.1),wd2,0,2,-5);add(s,BX(.1,4,12),wd2,-6,2,0);add(s,BX(.1,4,12),wd2,6,2,0);
  for(let i=0;i<7;i++)add(s,BX(.08,4,.05),wd,-5.4+i*1.8,2,-4.93);
  add(s,BX(3.4,1.4,1),wd,0,.7,-3.6);add(s,BX(3.6,.08,1.2),wd2,0,1.42,-3.6);add(s,BX(1.5,.35,.02),E('#ffffff',{map:textTex('COUNTY COURT',128,24,'#f2c94c','#2a180c','bold 14px serif')}),0,1.05,-3.09);
  add(s,BX(1.2,1.2,.02),E('#ffffff',{map:tex(32,32,x=>{x.fillStyle='#2a180c';x.fillRect(0,0,32,32);x.strokeStyle='#f2c94c';x.lineWidth=2;x.beginPath();x.arc(16,16,12,0,7);x.stroke();x.fillStyle='#f2c94c';x.fillRect(15,8,2,16);x.fillRect(9,12,14,2)})}),0,3,-4.93);
  add(s,BX(.05,2.6,.05),M('#888'),-2.6,1.3,-4.4);add(s,BX(.7,.5,.02),M('#1d2a44'),-2.25,2.35,-4.4);
  add(s,BX(2.2,.08,.9),M('#3a2414',{shininess:50}),0,.78,-.2);[[-1,-.55],[1,-.55],[-1,.15],[1,.15]].forEach(([a,b])=>add(s,BX(.06,.78,.06),wd2,a,.39,-.2+b+.2));
  for(let i=0;i<3;i++)add(s,BX(5,.45,.4),wd,0,.22,2+i*1.1);
  return {s,P:[-.4,0,.4],ry:Math.PI,mode:'idle',spots:[[0,.95,-3.95,0],[.5,0,.4,Math.PI],[3.5,0,-1.5,-1.2]],cam:{p:[2.4,1.8,2.4],t:[-.2,1.3,-1.6]},label:'County courthouse'};
},
gym(){
  const s=mk('#08080a',8,26);amb(s,'#707080',.85);dl(s,0xffffff,.5,1,6,3);const r=pl(s,0xff0a2a,1.6,10,-3,2.6,-3);
  add(s,BX(12,.1,12),M('#1a1a1c'),0,-.05,0);const w=M('#202024');add(s,BX(12,3.6,.1),w,0,1.8,-4);add(s,BX(.1,3.6,12),w,-5,1.8,0);
  add(s,BX(6,2.2,.02),patch(new THREE.MeshPhongMaterial({color:'#8899aa',shininess:200,specular:0xffffff})),1.5,1.4,-3.93);
  add(s,BX(3,.5,.02),E('#ffffff',{map:textTex('NO DAYS OFF',128,24,'#ff1a3a','#000','bold 16px sans-serif')}),-2.5,2.9,-3.93);
  const rack=(x,z)=>{add(s,BX(.08,2,.08),M('#333',shiny),x-.7,1,z);add(s,BX(.08,2,.08),M('#333',shiny),x+.7,1,z);};rack(-3,-2.8);
  add(s,BX(.4,.45,1.4),M('#111'),0,.22,-.3);
  for(let i=0;i<8;i++){const db=new THREE.Group();db.position.set(3.6,.25+(i%2)*.4,-2.6+Math.floor(i/2)*.5);s.add(db);add(db,CY(.02,.02,.4,5),M('#888',shiny),0,0,0).rotation.z=Math.PI/2;add(db,CY(.08,.08,.08,6),M('#111'),-.18,0,0).rotation.z=Math.PI/2;add(db,CY(.08,.08,.08,6),M('#111'),.18,0,0).rotation.z=Math.PI/2}
  add(s,BX(.2,.8,.6),M('#333'),3.6,.4,-1.8);
  return {s,P:[0,0,.6],ry:0,mode:'lift',spots:[[1.2,0,1,-.9],[-1.3,0,.9,.9]],cam:{p:[1.4,1.5,3],t:[0,1.2,.2]},label:'Iron Saints gym',upd(t){r.intensity=1.4+Math.sin(t*1.5)*.3}};
},
casino(){
  const s=mk('#070406',8,30);amb(s,'#6a4a3a',.8);pl(s,0xffd38a,1.8,12,0,3.4,0);const r=pl(s,0xff1030,1.4,10,-4,2.5,-2);
  add(s,BX(16,.1,16),M('#ffffff',{map:checkTex('#3a0010','#250008',12)}),0,-.05,0);const w=M('#1a0d10');add(s,BX(16,4,.1),w,0,2,-5);add(s,BX(.1,4,16),w,-6,2,0);add(s,BX(.1,4,16),w,6,2,0);
  add(s,CY(1.3,1.3,.8,10),M('#2a1008'),0,.4,-1.2);add(s,CY(1.32,1.32,.06,10),M('#0a5a2a'),0,.82,-1.2);
  const wh=new THREE.Group();wh.position.set(0,.88,-1.6);s.add(wh);add(wh,CY(.38,.38,.05,12),M('#ffffff',{map:tex(32,4,x=>{for(let i=0;i<16;i++){x.fillStyle=i===0?'#0a8a2a':i%2?'#b0001a':'#0b0b0b';x.fillRect(i*2,0,2,4)}})}),0,0,0);add(wh,CY(.06,.06,.1,6),M('#f2c94c',shiny),0,.05,0);
  for(let i=0;i<6;i++){const g=new THREE.Group();g.position.set(-5.2+i*.9,0,-4.3);s.add(g);add(g,BX(.7,1.6,.6),M('#1a1a22',shiny),0,.8,0);const sc=add(g,BX(.5,.4,.02),E('#ffffff',{map:tex(16,8,x=>{x.fillStyle='#000';x.fillRect(0,0,16,8);['#ff1a3a','#f2c94c','#6a7cff'].forEach((c,k)=>{x.fillStyle=c;x.fillRect(1+k*5,2,4,4)})})}),0,1.15,.31);add(g,BX(.7,.12,.6),E(pk(['#ff1a3a','#f2c94c'])),0,1.65,0)}
  for(let i=0;i<10;i++){add(s,CY(.04,.04,.02+(i%4)*.03,6),M(pk(['#b0001a','#111','#e8e6e0','#f2c94c'])),rr(-.8,.8),.86+(i%4)*.015,-.8+rr(-.2,.3))}
  return {s,P:[0,0,.5],ry:0,mode:'idle',spots:[[0,0,-2.7,0],[1.4,0,.2,-.7],[-1.4,0,.2,.7]],cam:{p:[1.2,1.8,2.6],t:[0,1,-1]},label:'Casino floor',upd(t){wh.rotation.y=t*3;r.intensity=1.2+Math.sin(t*3)*.4}};
},
yacht(){
  const s=mk('#2a1024',12,70);amb(s,'#a07090',.9);dl(s,0xffa070,.8,-6,3,-8);
  const sea=tex(16,16,x=>{x.fillStyle='#0d1830';x.fillRect(0,0,16,16);x.fillStyle='#3a4a7a';x.fillRect(0,3,6,1);x.fillRect(8,10,5,1);x.fillStyle='#d07a6a';x.fillRect(10,5,3,1)},[40,40]);
  add(s,BX(200,.1,200),E('#ffffff',{map:sea}),0,-.6,0);
  add(s,new THREE.SphereGeometry(4,8,6),E('#ff7a3a',{fog:false}),-30,4,-60);
  add(s,BX(5,.5,12),M('#f2f0ea',{shininess:80}),0,-.3,0);add(s,BX(4.6,.04,11.6),M('#8a5a32',{shininess:40}),0,-.03,0);
  add(s,BX(3.4,1.2,3),M('#f2f0ea',shiny),0,.6,-3.5);add(s,BX(3.42,.5,3.02),M('#0a0a12',{shininess:200,specular:0xffffff}),0,.8,-3.5);
  for(const sx of[-1,1]){add(s,BX(.04,.6,12),M('#cccccc',shiny),sx*2.45,.3,0)}
  add(s,BX(2.6,.35,1),M('#e8e2d6'),0,.18,2.6);add(s,BX(1.2,.05,.6),M('#111',shiny),0,.4,1.6);
  for(let i=0;i<4;i++)add(s,CY(.03,.03,.2,5),E('#f2c94c'),-.3+i*.2,.52,1.6);
  const bulbs=[];for(let i=0;i<14;i++)bulbs.push(add(s,new THREE.SphereGeometry(.05,4,3),E('#ffd38a'),-2.3+(i%7)*.75,1.9,i<7?-1.8:1));
  return {s,P:[0,0,.6],ry:0,mode:'dance',spots:[[1.2,0,1.4,-.9],[-1.2,0,1.3,.9],[0,0,2.5,Math.PI]],cam:{p:[2.2,1.7,4],t:[0,1.1,.4]},label:'Yacht · off the coast',upd(t){sea.offset.set(t*.01,t*.03);bulbs.forEach((b,i)=>b.visible=((t*4+i)|0)%5!==0)}};
},
jet(){
  const s=mk('#0e0b0a',4,18);amb(s,'#a08a70',.9);pl(s,0xffe0b0,1.2,8,0,1.8,0);
  const hull=add(s,CY(1.4,1.4,14,10,1,true),M('#e8e2d6',{side:THREE.BackSide}),0,1.1,0);hull.rotation.x=Math.PI/2;hull.material.side=THREE.BackSide;
  add(s,BX(2,.05,14),M('#2a2018'),0,0,0);
  const sky=tex(16,16,x=>{const g=x.createLinearGradient(0,0,0,16);g.addColorStop(0,'#4a6aa0');g.addColorStop(1,'#e8b0a0');x.fillStyle=g;x.fillRect(0,0,16,16);x.fillStyle='#fff';x.fillRect(2,10,6,2);x.fillRect(9,12,5,2)});
  for(let i=0;i<6;i++)for(const sx of[-1,1])add(s,BX(.02,.28,.36),E('#ffffff',{map:sky}),sx*1.3,1.3,-4+i*1.6);
  const seat=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;s.add(g);add(g,BX(.7,.4,.7),M('#d8c8a8',{shininess:30}),0,.2,0);add(g,BX(.7,.8,.2),M('#d8c8a8'),0,.6,-.35);add(g,BX(.12,.25,.7),M('#c8b898'),-.36,.45,0);add(g,BX(.12,.25,.7),M('#c8b898'),.36,.45,0)};
  seat(-.6,.4,Math.PI*0);seat(.6,-1.4,Math.PI);seat(-.6,-1.4,Math.PI);seat(.6,.4,0);
  add(s,BX(1.6,.05,.8),M('#3a2414',{shininess:80}),0,.6,-.5);add(s,CY(.04,.03,.18,6),patch(new THREE.MeshPhongMaterial({color:'#f2c94c',transparent:true,opacity:.7})),-.3,.72,-.4);
  return {s,P:[-.6,0,.4],ry:Math.PI,mode:'sit',spots:[[.6,0,-1.4,0],[-.6,0,-1.4,0]],cam:{p:[.8,1.4,1.5],t:[-.3,.9,-.6]},label:'Private jet · 41,000 ft',upd(t){sky.offset.x=t*.2}};
},
tokyo(){
  const s=mk('#08040e',8,45);amb(s,'#5a3a7a',.9);dl(s,0xff80c0,.3,-3,6,4);
  add(s,BX(8,.1,80),M('#121216',{shininess:120,specular:0x553366}),0,-.05,0);
  const signs=['東京','カラオケ','NOX','夜','ラーメン','VAMP','24H','渋谷'],cols=['#ff2a8a','#2affe0','#ff1a3a','#f2c94c','#9a6aff'];
  const trf=traffic(s,-22,HD?6:4),sgs=[];for(const sx of[-1,1])add(s,BX(34,.09,8),M('#121216',{shininess:120,specular:0x553366}),sx*21,-.06,-22);
  for(let i=0;i<8;i++)for(const sx of[-1,1]){if(i===1)continue;const h=rr(8,20),w=rr(4,6),z=-30+i*8;add(s,BX(w,h,7),M('#0c0a12'),sx*(6+w/2),h/2,z);
    for(let k=0;k<2;k++){const c=pk(cols),t=pk(signs);const sg=add(s,BX(.1,2.4,.7),E('#ffffff',{map:textTex(t,24,96,c,'#05030a','bold 18px sans-serif')}),sx*5.9,2.5+k*3,z+rr(-2,2));sg.rotation.y=Math.PI/2;sg.material.map.rotation=0;if(Math.random()<.3)sgs.push(sg);pl(s,new THREE.Color(c).getHex(),.9,6,sx*5,2.6+k*3,z)}}
  const rainU=rain(s,HD?1200:700,8,[-20,8],12,0xb090d0);
  for(let i=0;i<22;i++){const c=crowdie(),d=i%2;c.position.set((d?1:-1)*rr(1.25,3.7),0,-9);c.rotation.y=d?0:Math.PI;c.userData.amp=0;s.add(c)}
  return {s,P:[0,0,0],ry:0,mode:'walk',spots:[[.9,0,.2,-.3],[-.9,0,.2,.3]],cam:{p:[0,1.5,4],t:[0,1.4,0]},label:'Shibuya, Tokyo · 3 AM',upd(t){rainU();trf(t);sgs.forEach((g,i)=>g.visible=MO.nz(t*3.1,i)>-.72||Math.sin(t*40)>0)}};
},
yellowwall(){// a flat yellow backdrop, phone-video style
  const s=mk('#f4ec3a',30,60);amb(s,'#ffffff',1.05);dl(s,0xffffff,.5,0,2.5,4);
  add(s,BX(30,.1,30),M('#f4ec3a'),0,-.05,0);add(s,BX(30,12,.1),M('#f4ec3a'),0,4,-2.5);
  return {s,P:[0,0,9],ry:Math.PI,mode:'idle',spots:[[0,0,0,0]],cam:{p:[0,1.6,1.2],t:[0,1.55,0]},label:'',upd(){}}},
streamroom(){// a streamer's bedroom: skate decks on the wall, red gaming chair, desk mic and an LED strip
  const s=mk('#cfcbc6',8,24);amb(s,'#ffffff',.85);dl(s,0xffffff,.55,1.5,3.5,4);pl(s,0xff2a4a,.8,6,-2,2.6,-.6);pl(s,0x5a7bff,.5,6,2,2.4,-.6);
  add(s,BX(10,.1,10),M('#8a7f76'),0,-.05,0);add(s,BX(10,4,.1),M('#e4e1dc'),0,2,-1.3);
  const dc=['#efefef','#d9d9d9','#7fae7a','#5e3a7a','#2c2c34','#d84a8a','#c23a3a','#e9e2d0','#3a5aa8','#f0c0d0','#7a2a2a'];
  for(let i=0;i<11;i++){const x=-2.1+i*.42,g=new THREE.Group();g.position.set(x,1.72,-1.22);s.add(g);add(g,BX(.24,.84,.02),M(dc[i%dc.length]),0,0,0);
    add(g,CY(.12,.12,.02,12),M(dc[i%dc.length]),0,.42,0).rotation.x=Math.PI/2;add(g,CY(.12,.12,.02,12),M(dc[i%dc.length]),0,-.42,0).rotation.x=Math.PI/2;
    add(g,BX(.15,.18,.006),M(['#7a5240','#c9a07a','#4a3020','#e0c0a0'][i%4]),0,.2,.014);add(g,BX(.15,.06,.006),M('#222'),0,.31,.014)}
  add(s,BX(10,.03,.03),E('#ff2a4a'),0,3.1,-1.24);
  const ch=new THREE.Group();ch.position.set(0,0,-.32);s.add(ch);const bk=M('#141416',{shininess:30}),rd=M('#b3121c',{shininess:30});
  add(ch,BX(.6,.1,.55),bk,0,.46,.2);add(ch,BX(.62,1.0,.14),bk,0,1.05,-.05).rotation.x=-.1;for(const sx of[-1,1])add(ch,BX(.1,.98,.15),rd,sx*.3,1.05,-.04).rotation.x=-.1;add(ch,BX(.4,.22,.12),rd,0,1.62,-.1);
  add(ch,CY(.04,.04,.42,6),bk,0,.22,.2);add(ch,CY(.3,.3,.04,10),bk,0,.02,.2);
  const dk=new THREE.Group();dk.position.set(0,0,.72);s.add(dk);add(dk,BX(1.8,.05,.6),M('#1a1a1c'),0,.76,0);add(dk,BX(.06,.76,.5),M('#111'),-.85,.38,0);add(dk,BX(.06,.76,.5),M('#111'),.85,.38,0);
  add(dk,CY(.008,.008,.4,5),M('#222'),.32,.98,-.12).rotation.z=-.5;add(dk,CY(.035,.035,.12,10),M('#111'),.42,1.17,-.12).rotation.z=-.5;
  return {s,P:[0,0,6],ry:Math.PI,mode:'idle',spots:[[0,0,-.12,0]],cam:{p:[0,1.3,1.75],t:[0,1.15,0]},label:'bruckpickemup · LIVE',upd(t){}};
},
crashlive(){// phone-camera close-up in a dark bedroom: pink and purple LED light, acoustic foam, a ring light off to the side
  const s=mk('#14091a',5,16);amb(s,'#c890ff',.42);dl(s,0xff9ad8,.3,-1,2.4,3);pl(s,0xff3fb4,1.15,5,-.9,1.95,1.1);pl(s,0x7a4dff,1.0,5,1.1,1.7,.7);pl(s,0xffc8ec,.25,3,0,1.6,1.3);
  add(s,BX(8,.1,8),M('#1c1220'),0,-.05,0);add(s,BX(8,4,.1),M('#2a1a32'),0,2,-1.05);
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)add(s,BX(.3,.3,.06),M((i+j)%2?'#231629':'#1b1020'),-.9+i*.36,1.1+j*.36,-.98);
  add(s,BX(8,.03,.03),E('#ff4fc8'),0,2.62,-.98);add(s,BX(.03,2.4,.03),E('#8a5cff'),1.6,1.3,-.98);
  const rl=add(s,new THREE.TorusGeometry(.32,.03,8,32),E('#fff2fa'),-1.5,1.6,.2);rl.rotation.y=.9;
  return {s,P:[0,0,6],ry:Math.PI,mode:'idle',spots:[[0,0,0,0]],cam:{p:[0,1.62,.5],t:[0,1.64,0]},key:{c:0xff7ad0,i:1.5,o:[-.8,1.2,1.2]},rim:{crashlive:{c:0x8a5cff,i:1.4}},label:'',upd(t){}};
},
trophycase(o){// v9.5: a lit glass cabinet. Top shelf: award statues. Middle: what each boss gave you. Bottom: plaques. Empty spots wait.
  o=o||{};const s=mk('#09080b',7,22);amb(s,'#6a6070',.7);dl(s,0xfff0dc,.35,1.5,4,4);
  const sp=[pl(s,0xffe2b0,1.6,6,-1.2,3.1,.2),pl(s,0xffe2b0,1.6,6,1.2,3.1,.2),pl(s,0xff2040,.5,7,0,.4,1.5)];
  add(s,BX(10,.1,10),M('#141216'),0,-.05,0);add(s,BX(10,5,.1),M('#1a1619'),0,2.5,-1.6);
  const wood=M('#2a1d16'),gold=M('#d9ae45'),gold2=M('#f0cf6a'),blk=M('#0d0d0f'),dim=new THREE.MeshBasicMaterial({color:0x2a272e,transparent:true,opacity:.55});
  // the cabinet
  add(s,BX(4.6,2.9,.08),wood,0,1.55,-1.32);[-2.3,2.3].forEach(x=>add(s,BX(.1,2.9,.75),wood,x,1.55,-1));add(s,BX(4.7,.12,.8),wood,0,3.04,-1);add(s,BX(4.7,.16,.8),wood,0,.08,-1);
  const SH=[.95,1.72,2.45];SH.forEach(y=>{add(s,BX(4.5,.05,.66),M('#3a2a20'),0,y-.03,-1);add(s,BX(4.4,.012,.012),E('#ffd9a0'),0,y+.62,-.7)});
  const glass=new THREE.MeshBasicMaterial({color:0xbfd8ff,transparent:true,opacity:.06,depthWrite:false});add(s,BX(4.5,2.8,.01),glass,0,1.6,-.66);
  add(s,BX(1.8,.3,.02),E('#ffffff',{map:tex(192,32,x=>{x.fillStyle='#0b0a0c';x.fillRect(0,0,192,32);x.fillStyle='#e8c25a';x.font='bold 20px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('TROPHY CASE',96,17)})}),0,3.35,-1.52);
  const slot=(n,i,w)=>-((n-1)*w)/2+i*w;
  // top shelf: golden mic statues for every award
  const A=Math.min(8,o.awards||0),nA=Math.max(A,4);
  for(let i=0;i<nA;i++){const x=slot(nA,i,4/nA),y=SH[2],g=new THREE.Group();g.position.set(x,y,-1);s.add(g);
    if(i<A){add(g,BX(.2,.08,.2),blk,0,.04,0);add(g,CY(.03,.045,.32,8),gold,0,.24,0);add(g,new THREE.SphereGeometry(.075,12,10),gold2,0,.46,0);add(g,new THREE.TorusGeometry(.078,.012,6,16),gold,0,.46,0).rotation.x=Math.PI/2}
    else add(g,BX(.2,.5,.2),dim,0,.25,0)}
  // middle shelf: the boss rewards
  const L=o.loot||[],IDS=['grim','sunny','jolly','brick','eightd','sofanta','dstroy','ben','fuze'];
  IDS.forEach((id,i)=>{const x=slot(9,i,.47),y=SH[1],g=new THREE.Group();g.position.set(x,y,-1);s.add(g);
    if(!L.includes(id)){add(g,BX(.2,.2,.14),dim,0,.1,0);return}
    add(g,CY(.1,.11,.04,10),blk,0,.02,0);
    if(id==='sunny'){const t=add(g,BX(.26,.16,.03),M('#5b2a9a'),0,.13,0);t.rotation.x=-.25;[-.06,.06].forEach(d=>add(g,CY(.025,.025,.035,10),M('#eeeeee'),d,.13,.012).rotation.x=Math.PI/2-.25)}
    else if(id==='jolly'){add(g,BX(.18,.24,.05),M('#16090f'),0,.16,0);add(g,BX(.08,.07,.052),M('#ff4f86'),0,.18,0)}
    else if(id==='brick'){const c=add(g,CN(.12,.1,12),M('#1a1a1a'),0,.16,0);c.rotation.x=-Math.PI/2;add(g,new THREE.TorusGeometry(.12,.012,6,18),M('#c81e2a'),0,.16,.05)}
    else if(id==='eightd'){add(g,CY(.012,.012,.2,6),gold,0,.16,0).rotation.z=Math.PI/2;add(g,new THREE.TorusGeometry(.04,.012,6,14),gold,-.12,.16,0);add(g,BX(.03,.05,.012),gold,.07,.13,0)}
    else if(id==='sofanta'){add(g,BX(.22,.05,.15),M('#b8bcc4'),0,.07,0);add(g,BX(.02,.012,.01),E('#7dff9a'),.08,.075,.078);add(g,BX(.14,.02,.003),E('#ffd36e'),-.02,.1,0)}
    else if(id==='dstroy'){add(g,BX(.24,.07,.12),M('#2affb0'),0,.08,0);[-.08,.08].forEach(d=>add(g,CY(.035,.035,.06,10),M('#ff4fc8'),d,.06,.02))}
    else if(id==='ben'){add(g,CY(.09,.09,.06,12,1,true),M('#1a0b0e'),0,.08,0);for(let k=0;k<5;k++){const a=k/5*Math.PI*2;add(g,CN(.025,.08,5),M('#b3101c'),Math.cos(a)*.085,.15,Math.sin(a)*.085)}}
    else if(id==='grim'){add(g,BX(.1,.03,.07),M('#2a2a2e'),0,.055,0);add(g,CY(.012,.02,.08,6),M('#d9b23a'),0,.11,0);add(g,CY(.05,.02,.07,10,1,true),M('#d9b23a',{side:THREE.DoubleSide}),0,.18,0);add(g,BX(.06,.012,.002),M('#f2efe6'),0,.055,.036)}
    else if(id==='fuze'){add(g,CY(.006,.006,.22,5),blk,0,.13,0);add(g,new THREE.TorusGeometry(.08,.014,8,24),E('#fff2fa'),0,.3,0)}});
  // bottom shelf: framed plaques (gold, or platinum past 50M)
  const Pq=Math.min(6,o.plaques||0),nP=Math.max(Pq,3);
  for(let i=0;i<nP;i++){const x=slot(nP,i,4/nP),y=SH[0],g=new THREE.Group();g.position.set(x,y+.28,-1.2);g.rotation.x=-.12;s.add(g);
    if(i<Pq){add(g,BX(.42,.52,.03),blk,0,0,0);add(g,CY(.13,.13,.012,20),i<(o.plat||0)?M('#e7ecf2'):gold2,0,.05,.02).rotation.x=Math.PI/2;add(g,BX(.26,.05,.005),M('#e9e2cf'),0,-.17,.018)}
    else add(g,BX(.42,.52,.02),dim,0,0,0)}
  return {s,P:[2.75,0,.6],ry:-.9,mode:'idle',cam:{p:[0,1.75,3.4],t:[0,1.65,-1]},label:'Trophy case',key:{c:0xffe2b0,i:1,o:[1,3,1.6]},upd(t){sp[2].intensity=.45+Math.sin(t*1.4)*.12}};
},
photo(){
  const s=mk('#d8d6d2',10,30);amb(s,'#ffffff',.9);dl(s,0xffffff,.5,2,4,5);const fl=[pl(s,0xffffff,0,10,-2.2,2.4,1.5),pl(s,0xffffff,0,10,2.2,2.4,1.5)];
  add(s,BX(14,.1,14),M('#ecebe8'),0,-.05,0);add(s,BX(10,6,.1),M('#f2f1ee'),0,3,-3);
  for(const sx of[-1,1]){const g=new THREE.Group();g.position.set(sx*2.3,0,1.6);g.rotation.y=-sx*.6;s.add(g);add(g,CY(.02,.02,2.2,5),M('#222'),0,1.1,0);add(g,BX(.9,.9,.5),M('#111'),0,2.3,0);add(g,BX(.85,.85,.02),E('#ffffff'),0,2.3,.26)}
  const cm=new THREE.Group();cm.position.set(1.15,0,2.4);cm.rotation.y=.42;s.add(cm);[-.2,0,.2].forEach((x,i)=>add(cm,CY(.015,.015,1.4,4),M('#222'),x,.7,i===1?.2:0));add(cm,BX(.25,.18,.2),M('#111'),0,1.45,0);add(cm,CY(.06,.06,.15,6),M('#222'),0,1.45,-.15).rotation.x=Math.PI/2;
  return {s,P:[0,0,0],ry:0,mode:'idle',spots:[[1.7,0,1.7,-2.4],[-1.6,0,1,.9]],cam:{p:[0,1.5,3.4],t:[0,1.2,0]},label:'Photo studio',upd(t){fl.forEach((f,i)=>f.intensity=((t*1.3+i*.5)%1.4)<.06?(HD?1.4:4):f.intensity*.8)}};
},
therapy(){
  const s=mk('#120c08',6,20);amb(s,'#a08870',.85);pl(s,0xffc880,1.4,8,-2,1.6,-1.5);dl(s,0xfff0d8,.3,2,4,3);
  add(s,BX(8,.1,8),M('#3a2a20'),0,-.05,0);add(s,BX(3,.02,2),M('#6a2a20'),0,.01,0);const w=M('#4a3a30');add(s,BX(8,3,.1),w,0,1.5,-3);add(s,BX(.1,3,8),w,-4,1.5,0);
  add(s,BX(2.2,.45,.9),M('#5a1a1a'),-.6,.22,-1.6);add(s,BX(2.2,.6,.25),M('#5a1a1a'),-.6,.6,-2);add(s,BX(.25,.3,.9),M('#4a1414'),-1.7,.5,-1.6);
  add(s,BX(.8,.45,.8),M('#3a2414'),1.6,.22,.2);add(s,BX(.8,.7,.2),M('#3a2414'),1.95,.6,.2).rotation.y=Math.PI/2;
  add(s,CY(.15,.12,.3,6),M('#5a3a2a'),2.8,.15,-2.4);add(s,new THREE.DodecahedronGeometry(.35,0),M('#2a4a2a'),2.8,.6,-2.4);
  add(s,CY(.02,.02,1.4,4),M('#222'),-2.3,.7,-2.4);add(s,CN(.22,.25,6),E('#ffd9a0'),-2.3,1.45,-2.4);
  for(let i=0;i<5;i++)add(s,BX(.12,.4,.25),M(pk(['#5d0a12','#1d2a44','#3a3a3d','#c9b99a'])),.9+i*.14,1.6,-2.85);add(s,BX(1,.05,.3),M('#2a180c'),1.2,1.38,-2.85);
  return {s,P:[-.6,0,-1.5],ry:.5,mode:'sit',spots:[[1.6,0,.2,-2]],cam:{p:[-.3,1.6,2.6],t:[.4,.8,-.7]},label:"Dr. Lane's office"};
},
dinner(){
  const s=mk('#0a0606',6,24);amb(s,'#6a4a40',.75);const c1=pl(s,0xffa040,1.3,4,0,1.1,0);dl(s,0xffffff,.15,1,4,3);
  add(s,BX(12,.1,12),M('#1a1010'),0,-.05,0);const w=M('#1a0d0d');add(s,BX(12,3.5,.1),w,0,1.75,-3.5);
  add(s,BX(6,2.4,.02),E('#ffffff',{map:cityTex()}),0,1.8,-3.43);
  add(s,CY(.6,.6,.04,10),M('#e8e2d6'),0,.78,0);add(s,CY(.05,.08,.76,5),M('#222'),0,.38,0);
  for(const sx of[-1,1]){add(s,CY(.04,.04,.18,5),E('#fff6d0'),sx*.15,.9,0);add(s,CY(.12,.12,.01,8),M('#ffffff'),0,.81,sx*.35);add(s,CY(.02,.01,.15,5),patch(new THREE.MeshPhongMaterial({color:'#7a0010',transparent:true,opacity:.8})),sx*.25,.88,sx*.3)}
  for(let i=0;i<5;i++){add(s,CY(.5,.5,.04,8),M('#e8e2d6'),-4+i*2,.78,2.6);}
  return {s,P:[0,0,.75],ry:Math.PI,mode:'sittalk',spots:[[0,0,-.75,0]],cam:{p:[1.9,1.4,.4],t:[0,1,0]},label:'Maison Nuit · dinner',upd(t){c1.intensity=1.2+Math.sin(t*9)*.08+Math.sin(t*13)*.05}};
},
dress(){
  // modeling-studio turntable: charcoal gradient, ground rings, soft key light (like a character sheet)
  const s=mk('#2c2c2f',7,22);amb(s,'#8a8a92',.95);dl(s,0xffffff,.75,2,4,4);dl(s,0xaab0c0,.3,-3,3,-2);const r=pl(s,0xdfe6ff,.6,7,-1.8,1.4,-1.6);
  add(s,BX(40,.1,40),M('#262629'),0,-.06,0);
  const lm=new THREE.LineBasicMaterial({color:0x9a9aa2,transparent:true,opacity:.55});
  const ring=(rad,y)=>{const pts=[];for(let i=0;i<=48;i++){const a=i/48*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad*.62))}s.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm))};
  ring(1.25,.005);ring(.55,.005);
  s.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.25,.005,0),new THREE.Vector3(1.25,.005,0),new THREE.Vector3(0,.005,-.78),new THREE.Vector3(0,.005,.78)]),lm));
  add(s,CY(1.26,1.26,.012,40),E('#ffffff',{transparent:true,opacity:.04}),0,.001,0);
  const bg=add(s,new THREE.PlaneGeometry(30,12),E('#ffffff',{map:tex(4,64,x=>{const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#151517');g.addColorStop(.6,'#3a3a3e');g.addColorStop(1,'#26262a');x.fillStyle=g;x.fillRect(0,0,4,64)}),fog:false}),0,4,-6);
  return {s,P:[0,0,0],ry:0,mode:'idle',spin:true,cam:{p:[0,1.15,3.4],t:[0,.98,0]},label:'',upd(t){r.intensity=SHEET||CLAYV?.12:.5+Math.sin(t*2)*.12}};
}
};
// ---------- HD atmosphere & set dressing ----------
function rain(s,N,X,Z,Hh,col){const k=HD?2:1,pos=new Float32Array(N*3*k);for(let i=0;i<N;i++){const x=rr(-X,X),y=rr(0,Hh),z=rr(Z[0],Z[1]);for(let j=0;j<k;j++){const q=(i*k+j)*3;pos[q]=x+j*.015;pos[q+1]=y+j*.3;pos[q+2]=z}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  s.add(HD?new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:new THREE.Color(col).multiplyScalar(1.4),transparent:true,opacity:.32,depthWrite:false})):new THREE.Points(g,new THREE.PointsMaterial({color:col,size:.06,transparent:true,opacity:.6})));
  return ()=>{const a=pos;if(HD){for(let i=0;i<N;i++){const q=i*6+1;a[q]-=.45;a[q+3]-=.45;if(a[q]<0){a[q]+=Hh;a[q+3]+=Hh}}}else for(let i=1;i<a.length;i+=3){a[i]-=.3;if(a[i]<0)a[i]+=Hh}g.attributes.position.needsUpdate=true}}
let ENV={};
function envMap(kind){if(ENV[kind])return ENV[kind];const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene(),br=kind==='bright';
  es.add(new THREE.Mesh(new THREE.BoxGeometry(20,10,20),new THREE.MeshBasicMaterial({color:br?0x3a3a3e:0x0a090c,side:THREE.BackSide})));
  const pn=(c,k,w,h,x,y,z,ry,rx)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);es.add(m)};
  pn(0xffffff,br?2.2:1.6,6,6,0,4.9,0,0,Math.PI/2);
  if(br){pn(0xffffff,1.6,4,6,-9.9,2,0,Math.PI/2);pn(0xffffff,1,4,6,9.9,2,0,-Math.PI/2);pn(0xfff0e0,1.2,8,3,0,3,-9.9)}
  else{pn(0xff1030,4,1.2,8,-9.9,2,-3,Math.PI/2);pn(0x7a40ff,3,1.2,8,9.9,2,2,-Math.PI/2);pn(0xffc080,2,6,1,0,3,-9.9);pn(0xffffff,2,3,1.5,4,2.5,9.9,Math.PI)}
  const t=pm.fromScene(es,.04).texture;pm.dispose();es.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});return ENV[kind]=t}
function dust(s,P,n,col,R0,H0,sz){const g=new THREE.BufferGeometry(),pos=new Float32Array(n*3),ph=[];for(let i=0;i<n;i++){pos[i*3]=P[0]+rr(-R0,R0);pos[i*3+1]=P[1]+rr(.1,H0);pos[i*3+2]=P[2]+rr(-R0,R0);ph.push(rr(0,6.3))}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));const base=pos.slice();
  s.add(new THREE.Points(g,new THREE.PointsMaterial({map:softTex('dot'),color:col||0xffe2cc,size:sz||.03,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending})));
  xupd.push(t=>{for(let i=0;i<n;i++){const q=i*3,p=ph[i];pos[q]=base[q]+Math.sin(t*.13+p)*.3;pos[q+1]=base[q+1]+Math.sin(t*.07+p*2)*.25;pos[q+2]=base[q+2]+Math.cos(t*.11+p)*.3}g.attributes.position.needsUpdate=true})}
function haze(s,c,n,sx,sz,col,op,y0){const m=new THREE.SpriteMaterial({map:softTex('smoke'),color:col||0xffffff,transparent:true,opacity:op||.07,depthWrite:false});const sp=[];
  for(let i=0;i<n;i++){const o=new THREE.Sprite(m);o.position.set(c[0]+rr(-sx,sx),c[1]+(y0||0)+rr(0,2.2),c[2]+rr(-sz,sz));o.scale.setScalar(rr(3,6.5));o.userData.b=o.position.clone();o.userData.p=rr(0,6);s.add(o);sp.push(o)}
  xupd.push(t=>sp.forEach(o=>{const u=o.userData;o.position.x=u.b.x+Math.sin(t*.07+u.p)*.8;o.position.y=u.b.y+Math.sin(t*.05+u.p*2)*.25}))}
function sky(s,top,mid,hor,stars,moon){const d=new THREE.Mesh(new THREE.SphereGeometry(160,32,16),new THREE.MeshBasicMaterial({map:tex(4,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,top);g.addColorStop(.4,mid);g.addColorStop(.5,hor);g.addColorStop(1,hor);x.fillStyle=g;x.fillRect(0,0,4,128)}),side:THREE.BackSide,fog:false,depthWrite:false}));d.renderOrder=-10;s.add(d);
  if(stars){const N=900,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const v=new THREE.Vector3(rr(-1,1),rr(.12,1),rr(-1,1)).normalize().multiplyScalar(150);pos.set([v.x,v.y,v.z],i*3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const st=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,fog:false,transparent:true,opacity:.8,depthWrite:false}));st.renderOrder=-9;s.add(st)}
  if(moon){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex('moon'),fog:false,depthWrite:false,color:new THREE.Color(1.7,1.65,1.6)}));sp.position.set(moon[0],moon[1],moon[2]);sp.scale.setScalar(moon[3]);sp.renderOrder=-8;s.add(sp)}}
function findFloor(s){let best=null,ba=0;s.children.forEach(o=>{if(!o.isMesh||o.position.y>.01)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,w=b.max.x-b.min.x,d=b.max.z-b.min.z,h=b.max.y-b.min.y;if(h<.15&&w*d>ba&&w>=4){ba=w*d;best=o}});return best}
function wetFloor(k,wet,rough){const f=findFloor(SC.s);if(!f)return;const m=f.material;if(rough!=null)m.roughness=rough;if(!REFL){m.roughness=Math.max(.35,Math.min(m.roughness,.45));return}m.userData.refl=k;m.userData.wet=wet?1:0;patchHD(m);m.needsUpdate=true;SC.refl={y:f.position.y+f.geometry.boundingBox.max.y,meshes:[f]}}
function pyro(s,xs,y,z){const fm=new THREE.SpriteMaterial({map:softTex('flame'),color:new THREE.Color(2.4,1.7,1.2),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),fl=[];
  xs.forEach(x=>{const g=new THREE.Group();g.position.set(x,y,z);s.add(g);add(g,CY(.13,.16,.24,8),M('#141414',shiny),0,.12,0);const sp=[];for(let i=0;i<8;i++){const o=new THREE.Sprite(fm);g.add(o);o.visible=false;sp.push(o)}const l=new THREE.PointLight(0xff8a30,0,14,1.4);l.position.set(0,1.4,.4);g.add(l);fl.push({sp,l})});
  xupd.push(t=>{const c=(t+1.5)%7.5,k=c<1.2?Math.min(1,c*7)*Math.min(1,(1.2-c)*5):0;fl.forEach((f,j)=>{f.sp.forEach((o,i)=>{o.visible=k>.02;const w=(.45+i*.09)*(1+Math.sin(t*37+i*2+j)*.18);o.scale.set(w,w*1.25,1);o.position.y=.35+i*.4*k});f.l.intensity=k*3})})}
function sparks(s,x0,x1,y,z,n,floor){const g=new THREE.BufferGeometry(),pos=new Float32Array(n*3),v=new Float32Array(n);for(let i=0;i<n;i++){pos[i*3]=rr(x0,x1);pos[i*3+1]=rr(floor,y);pos[i*3+2]=z+rr(-.15,.15);v[i]=rr(0,3)}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({map:softTex('dot'),color:new THREE.Color(2.6,1.8,.8),size:.08,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));s.add(pts);
  let last=0;xupd.push(t=>{const dt=Math.min(.05,last?t-last:0);last=t;const on=(t%12)<6;pts.visible=on;if(!on)return;for(let i=0;i<n;i++){v[i]+=9.8*dt;pos[i*3+1]-=v[i]*dt;pos[i*3]+=Math.sin(i)*dt*.3;if(pos[i*3+1]<floor){pos[i*3+1]=y;v[i]=rr(0,1.2);pos[i*3]=rr(x0,x1)}}g.attributes.position.needsUpdate=true})}
function lasers(s,src,n,cols){const g=new THREE.Group();g.position.set(src[0],src[1],src[2]);s.add(g);const bs=[];
  for(let i=0;i<n;i++){const m=new THREE.MeshBasicMaterial({color:new THREE.Color(cols[i%cols.length]).multiplyScalar(2.6),transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false});const b=new THREE.Group();g.add(b);const c=add(b,new THREE.CylinderGeometry(.007,.007,16,5,1,true),m,0,0,8);c.rotation.x=Math.PI/2;bs.push(b)}
  add(g,BX(.5,.25,.3),M('#111',shiny),0,0,-.1);
  xupd.push(t=>{bs.forEach((b,i)=>{b.rotation.y=Math.sin(t*.7+i*.6)*.55+(i-(n-1)/2)*.14;b.rotation.x=.16+Math.sin(t*1.1+i*.3)*.1});g.visible=(t%9)<6})}
function beams(s,pts,col,h,op){const bs=[];pts.forEach((p,i)=>{const b=new THREE.Group();b.position.set(p[0],p[1],p[2]);s.add(b);add(b,new THREE.ConeGeometry(.9,h,24,1,true),new THREE.MeshBasicMaterial({color:i%2?col:0xffffff,transparent:true,opacity:op||.06,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),0,-h/2,0);b.userData.ph=i;bs.push(b)});
  xupd.push(t=>bs.forEach(b=>{b.rotation.z=Math.sin(t*.9+b.userData.ph)*.45;b.rotation.x=Math.cos(t*.7+b.userData.ph)*.25}))}
function plant(s,x,z,sc){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(sc||1);s.add(g);add(g,CY(.22,.16,.45,10),M('#1b1b1d',{shininess:60}),0,.22,0);const lm=M('#1f3a22',{shininess:30,det:.4});
  for(let i=0;i<14;i++){const l=new THREE.Group();l.position.y=.42;l.rotation.set(rr(-.9,.9),i/14*6.28,rr(-.9,.9));g.add(l);const lf=add(l,SPH(.09,6,4),lm,0,.32,0);lf.scale.set(.6,2.6,.15)}return g}
function frame(s,x,y,z,w,h,ry,draw){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;s.add(g);add(g,BX(w+.1,h+.1,.05),M('#0d0d0d',{shininess:80}));add(g,new THREE.PlaneGeometry(w,h),M('#ffffff',{map:tex(64,Math.round(64*h/w),draw),shininess:20,det:.15}),0,0,.03);return g}
const abstractArt=(x,w,h)=>{x.fillStyle=pk(['#e8e2d6','#0b0b0b','#5d0a12']);x.fillRect(0,0,w,h);for(let i=0;i<9;i++){x.fillStyle=pk(['#b0001a','#111','#e8e6e0','#3a2a6a','#c9a24a']);x.globalAlpha=rr(.5,1);x.beginPath();x.arc(rr(0,w),rr(0,h),rr(4,20),0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='#111';x.lineWidth=2;x.beginPath();x.moveTo(0,rr(0,h));x.bezierCurveTo(w/3,rr(0,h),w/2,rr(0,h),w,rr(0,h));x.stroke()};
function hdScene(name,o){const s=SC.s,P=SC.P,ce=Object.assign({},o);
  // lights: shadowed key + colored rim, scene-tuned
  const KEY={bedroom:{c:0xffd6c8,i:1.15,o:[1.2,3,1.6]},studio:{c:0xffd0c0,i:1,o:[.8,2.6,1.4]},stage:{c:0xffffff,i:1.6,o:[0,6,5]},street:{c:0xffb070,i:1.3,o:[1.8,4.5,.6]},club:{c:0xff80c0,i:1,o:[.6,3.4,1.2]},photo:{c:0xffffff,i:1.1,o:[1.6,3.4,2.4]},dress:{c:0xfff4ea,i:1.5,o:[1.6,3.2,2.6]},runway:{c:0xffffff,i:1.3,o:[0,5,4]},tokyo:{c:0xff9ad6,i:1,o:[1.4,4,1]},yacht:{c:0xffa070,i:1.3,o:[-3,3,-2]},mansion:{c:0xffe2b8,i:.8,o:[1.4,4.5,1.6]},hospital:{c:0xe8fff0,i:.9,o:[.4,2.8,1]},cell:{c:0xffe0a0,i:1.2,o:[.2,2.6,.6]}}[name]||{};
  const RIM={stage:{c:0xff2040,i:1.4},club:{c:0x9a40ff,i:1.2},street:{c:0x6a7cff,i:1.1},tokyo:{c:0x2affe0,i:1},photo:{c:0xffffff,i:.5},dress:{c:0xe8eeff,i:.9},runway:{c:0xffffff,i:.8},yacht:{c:0xff7ac0,i:.9},hospital:{c:0x80ffc0,i:.6},court:{c:0xffd9a0,i:.6},office:{c:0x9ab0ff,i:.6},dinner:{c:0xffa040,i:.8},therapy:{c:0xffb070,i:.6}}[name]||{c:0xff2a50,i:1};
  SC.key=Object.assign({c:0xffe8d6,i:1,o:[1.3,3.6,1.6]},KEY,SC.key||{});SC.key.i*=.48;SC.rim=Object.assign({},RIM,SC.rim||{});
  const c=SC.cam,dx=c.p[0]-c.t[0],dz=c.p[2]-c.t[2],L=Math.hypot(dx,dz)||1,fx=dx/L,fz=dz/L,k=SC.key;
  const key=new THREE.SpotLight(k.c,k.i,Math.max(14,k.o[1]*3),.62,.8,1);key.position.set(P[0]+fx*k.o[2]-fz*k.o[0],P[1]+k.o[1],P[2]+fz*k.o[2]+fx*k.o[0]);key.target.position.set(P[0],P[1]+.7,P[2]);s.add(key,key.target);
  if(SHADOWS){key.castShadow=true;const ms=ULTRA?2048:1024;key.shadow.mapSize.set(ms,ms);key.shadow.bias=-.0003;key.shadow.normalBias=.02;key.shadow.camera.near=.3;key.shadow.camera.far=key.distance}
  const rm=SC.rim;HDU.uRim.value.set(rm.c).multiplyScalar(.42*rm.i);
  const bright=['photo','hospital','office','court','dress','runway'].includes(name);s.environment=envMap(bright&&name!=='dress'&&name!=='runway'?'bright':'dark');
  s.traverse(m=>{if(!m.isMesh||!m.material||Array.isArray(m.material)||m.material.isMeshBasicMaterial||m.material.isShaderMaterial)return;m.receiveShadow=true;if(m.userData.crowd||m.isSkinnedMesh)return;if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const r=m.geometry.boundingSphere.radius*Math.max(m.scale.x,m.scale.y,m.scale.z);if(r<2.4)m.castShadow=true});
  const PO={photo:{thr:.97,bloom:.45,exp:.78,vig:.3,lo:'#1a1a2a',hi:'#fff0e0',sat:1.02,tone:.9},hospital:{thr:.95,bloom:.5,exp:.82,lo:'#0a2a1a'},jet:{exp:.92,thr:.92},dinner:{thr:.92},dress:dressPost(),stage:{bloom:1.35,thr:.68},club:{bloom:1.3,thr:.66},street:{bloom:1.2,lo:'#141040',hi:'#ffa060'},tokyo:{bloom:1.4,thr:.62,lo:'#200a40'},yacht:{bloom:1.1,hi:'#ff9060',lo:'#2a1040'},runway:{thr:.95,bloom:.55,exp:.88},office:{thr:.9,bloom:.6,lo:'#101828'},court:{thr:.9,bloom:.6}}[name]||{};
  SC.post=Object.assign({},POST0,PO,SC.post||{});
  const D=a=>dust(s,P,...a);
  switch(name){
    case'bedroom':{D([180,0xffd6c0,3,3]);
      const rl=new THREE.Group();rl.position.set(-1.15,0,-2.3);s.add(rl);add(rl,CY(.012,.012,1.5,6),M('#1a1a1a',shiny),0,.75,0);add(rl,CY(.22,.22,.02,10),M('#1a1a1a'),0,.01,0);const ring=add(rl,new THREE.TorusGeometry(.24,.022,12,40),E('#fff4ea'),0,1.62,0);rl.rotation.y=.5;const rlp=new THREE.PointLight(0xfff0e6,.9,5,1.5);rlp.position.set(-.5,1.6,-2);s.add(rlp);
      add(s,BX(1.1,.36,.02),E('#ffffff',{map:textTex('VAMP',128,48,'#ff3a8a','rgba(0,0,0,0)','italic 900 34px "Barlow Condensed",sans-serif'),transparent:true}),-1.5,2.65,-2.93);
      const sh=new THREE.Group();sh.position.set(3.25,0,-.4);sh.rotation.y=-Math.PI/2;s.add(sh);for(let r=0;r<4;r++){add(sh,BX(1.6,.03,.32),M('#d8d2c8'),0,.5+r*.42,0);for(let i=0;i<4;i++){const sc=pk(['#e8e6e0','#0b0b0b','#b0001a','#3a3a3d','#d9c7a0']);add(sh,BX(.11,.1,.27),M(sc,{shininess:40}),-.6+i*.4,.57+r*.42,0);add(sh,BX(.115,.03,.28),M('#f2f0ea'),-.6+i*.4,.53+r*.42,0);add(sh,BX(.11,.1,.27),M(sc,{shininess:40}),-.47+i*.4,.57+r*.42,0);add(sh,BX(.115,.03,.28),M('#f2f0ea'),-.47+i*.4,.53+r*.42,0)}}
      const rk=new THREE.Group();rk.position.set(-3.1,0,.8);rk.rotation.y=Math.PI/2;s.add(rk);const cm=M('#c9ccd1',{shininess:150,specular:0xffffff});add(rk,CY(.015,.015,1.6,6),cm,-.75,.8,0);add(rk,CY(.015,.015,1.6,6),cm,.75,.8,0);add(rk,CY(.015,.015,1.5,6),cm,0,1.6,0).rotation.z=Math.PI/2;
      for(let i=0;i<7;i++){const hc=pk(['#0b0b0c','#2a2a2e','#5d0a12','#e8e6e0','#3a3a3d','#1d2a44']);const hg=new THREE.Group();hg.position.set(-.6+i*.2,1.6,0);hg.rotation.y=rr(-.25,.25);rk.add(hg);add(hg,new THREE.TorusGeometry(.03,.004,6,12,Math.PI),cm,0,-.01,0);add(hg,BX(.06,.62,.42),M(hc,{det:.5,detS:20}),0,-.38,0)}
      add(s,BX(.5,.04,.35),M('#1a1a1a',shiny),1.85,.84,-2.45);add(s,BX(.48,.3,.015),E('#ffffff',{map:dawTex()}),1.85,1.02,-2.62).rotation.x=-.25;
      for(let i=0;i<3;i++)add(s,CY(.04,.04,.22,10),M(pk(['#2a8a4a','#b0001a','#e8e6e0']),{shininess:120,specular:0x666666,transparent:true,opacity:.85}),.9+i*.09,.91,-2.4);
      haze(s,[0,0,-1],4,2.5,1.5,0xff9aa8,.018,.6);break}
    case'studio':{D([160,0xffd0c0,3,3]);
      const con=new THREE.Group();con.position.set(1.8,.92,-2.15);con.rotation.x=-.12;s.add(con);add(con,BX(1.9,.06,.62),M('#16161a',shiny));
      for(let i=0;i<24;i++){add(con,BX(.018,.012,.1),M('#c9ccd1',{shininess:120,specular:0xffffff}),-.85+i*.074,.04,.12+((i*7)%5)*.012);for(let j=0;j<4;j++)add(con,CY(.012,.012,.02,6),M('#2a2a2e'),-.85+i*.074,.04,-.2+j*.07);add(con,BX(.03,.008,.012),E(i%5===0?'#ff1a3a':i%3?'#3aff7a':'#f2c94c'),-.85+i*.074,.045,-.27)}
      const kb=new THREE.Group();kb.position.set(-.3,.78,-2.6);s.add(kb);add(kb,BX(1.2,.08,.34),M('#141416',shiny));add(kb,BX(1.12,.02,.2),M('#ffffff',{map:tex(128,16,x=>{x.fillStyle='#f2f0ea';x.fillRect(0,0,128,16);x.fillStyle='#333';for(let i=0;i<=36;i++)x.fillRect(i*128/36,0,.6,16);x.fillStyle='#0b0b0b';for(let i=0;i<36;i++)if([0,1,3,4,5].includes(i%7))x.fillRect(i*128/36+2.3,0,2,10)}),shininess:40,det:0}),0,.045,.05);[-.6,.6].forEach(x=>add(kb,CY(.02,.02,.78,6),M('#222'),x,-.39,0));
      const rk=new THREE.Group();rk.position.set(3.9,0,-1.4);s.add(rk);add(rk,BX(.6,1.4,.5),M('#0e0e10',shiny),0,.7,0);for(let i=0;i<7;i++){add(rk,BX(.56,.15,.02),M('#1d1d22',{shininess:80}),0,.15+i*.18,.26);for(let j=0;j<5;j++)add(rk,SPH(.008,4,3),E(pk(['#ff1a3a','#3aff7a','#f2c94c','#6a7cff'])),-.2+j*.05,.15+i*.18,.275)}
      const ng=add(s,BX(1.1,.3,.02),E('#ffffff',{map:textTex('LOCKED IN',128,36,'#a060ff','rgba(0,0,0,0)','italic 900 24px "Barlow Condensed",sans-serif'),transparent:true}),-3.4,2.2,-3.43);
      haze(s,[-1,0,-1.5],5,2.5,1.5,0xd0a0ff,.03,.6);break}
    case'mansion':{D([220,0xffe6c0,4,4]);wetFloor(.35,0,.18);
      plant(s,-6.8,-4.8,1.4);plant(s,6.6,-4.8,1.3);plant(s,-6.8,3.5,1.2);
      frame(s,-7.94,2.6,-1.5,2.2,1.5,Math.PI/2,abstractArt);frame(s,7.94,2.6,-1.5,2.2,1.5,-Math.PI/2,abstractArt);frame(s,-3.6,2.7,-5.94,1.4,1.9,0,abstractArt);
      add(s,new THREE.PlaneGeometry(6,.9),E('#3ad8ff',{transparent:true,opacity:.75}),3.5,1.15,-5.9);const pp=new THREE.PointLight(0x3ad8ff,1.2,9,1.4);pp.position.set(3.5,1,-4.8);s.add(pp);
      for(let i=0;i<24;i++){const a=i/24*6.28;add(s,SPH(.04,4,3),E('#fff2d0'),Math.cos(a)*.62,4.72+Math.sin(i*1.7)*.05,-.5+Math.sin(a)*.62)}
      xupd.push(t=>{pp.intensity=1.1+Math.sin(t*1.7)*.15+Math.sin(t*2.9)*.08});break}
    case'stage':{const H=SC.H,big=SC.big,small=SC.small,W=small?4:big?14:9;D([small?150:260,0xffe0d0,W*.5,4]);
      if(!small){haze(s,[0,H,-1],big?16:10,W*.6,3,0xffd0e0,.05,.5);haze(s,[0,0,5],big?14:8,W*.7,4,0xc0a0ff,.035,1)}else haze(s,[0,0,1.5],6,3,2,0xffb0b0,.04,.8);
      if(!small){pyro(s,[-W/2+.7,W/2-.7].concat(big?[-W/4,W/4]:[]),H,.9);if(big)sparks(s,-W*.38,W*.38,H+7.2,-3.6,420,H)}
      const scr=[];s.traverse(m=>{if(m.isMesh&&m.material&&m.material.map&&m.material.isMeshBasicMaterial&&m.geometry.type!=='PlaneGeometry'&&!small&&m.position.y>H+1)scr.push(m)});scr.forEach(m=>{{const sc=m.scale,gw=m.geometry.boundingBox||(m.geometry.computeBoundingBox(),m.geometry.boundingBox);const ov=add(s,new THREE.PlaneGeometry(gw.max.x-gw.min.x,gw.max.y-gw.min.y),new THREE.MeshBasicMaterial({map:tex(64,24,x=>{x.clearRect(0,0,64,24);x.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<64;i++)x.fillRect(i,0,.35,24);for(let j=0;j<24;j++)x.fillRect(0,j,64,.35)},[24,9]),transparent:true,depthWrite:false}),m.position.x,m.position.y,m.position.z+.06)}});
      break}
    case'street':{sky(s,'#020208','#0a0a22','#2a1430',true,[-40,70,-120,12]);wetFloor(.6,1,.35);D([120,0xffc090,4,3]);
      const mh=add(s,CY(.35,.35,.02,16),M('#151515',{shininess:60}),-1.6,.01,-2.2);const st=new THREE.SpriteMaterial({map:softTex('smoke'),color:0xc8c8d8,transparent:true,opacity:.0,depthWrite:false});const steam=[];for(let i=0;i<10;i++){const sp=new THREE.Sprite(st.clone());sp.userData.p=i/10;s.add(sp);steam.push(sp)}
      xupd.push(t=>steam.forEach(sp=>{const k=(t*.18+sp.userData.p)%1;sp.position.set(-1.6+Math.sin(k*5+sp.userData.p*9)*.3*k,.1+k*3,-2.2+k*.4);sp.scale.setScalar(.5+k*2.4);sp.material.opacity=.2*(1-k)*Math.min(1,k*6)}));
      for(let i=0;i<5;i++){const b=add(s,new THREE.DodecahedronGeometry(.3,1),M('#0a0a0a',{shininess:120,specular:0x888888,det:.2}),-4.4+rr(-.3,.3),.24,-6+i*.45+rr(-.1,.1));b.scale.set(1,.8,1.1);b.rotation.y=rr(0,3)}
      add(s,BX(.8,1.2,.6),M('#1a3a2a',{shininess:40}),4.6,.6,-7.5);
      const fm=new THREE.MeshStandardMaterial({map:tex(16,16,x=>{x.clearRect(0,0,16,16);x.strokeStyle='#9aa0a8';x.lineWidth=1.2;x.beginPath();x.moveTo(0,0);x.lineTo(16,16);x.moveTo(16,0);x.lineTo(0,16);x.stroke()},[18,5]),transparent:true,alphaTest:.3,side:THREE.DoubleSide,metalness:.8,roughness:.4});
      add(s,new THREE.PlaneGeometry(7,2.2),fm,-4.9,1.1,-12).rotation.y=Math.PI/2;
      for(let i=0;i<3;i++){const g=new THREE.BufferGeometry().setFromPoints(Array.from({length:20},(_,j)=>new THREE.Vector3(-5.2+j*10.4/19,7.6+i*.3-Math.sin(j/19*Math.PI)*.8,-14)));s.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0x050505})))}
      [-5.2,5.2].forEach(x=>add(s,CY(.1,.12,8,6),M('#2a1d14'),x,4,-14));break}
    case'club':{D([200,0xffb0e0,4,3]);wetFloor(.4,0,.12);haze(s,[0,0,0],12,5,4,0xff90d0,.045,.8);
      lasers(s,[0,3.6,-4.8],7,['#30ff60','#ff1a3a','#30ff60']);beams(s,[[-3,3.95,0],[-1,3.95,1],[1,3.95,-1],[3,3.95,1]],0xff0a6a,4,.05);break}
    case'tokyo':{sky(s,'#05020c','#120a28','#3a1040',true,[30,55,-130,9]);wetFloor(.65,1,.3);D([100,0xffa0e0,4,3]);
      for(let i=0;i<4;i++){const vm=new THREE.Group();vm.position.set(i%2?4.4:-4.4,0,-4-i*5);vm.rotation.y=i%2?-Math.PI/2:Math.PI/2;s.add(vm);add(vm,BX(.9,1.8,.7),M(pk(['#e8e6e0','#b0001a','#1d2a44']),{shininess:60}),0,.9,0);add(vm,BX(.7,1,.02),E('#ffffff',{map:tex(32,48,x=>{x.fillStyle='#dfe8ff';x.fillRect(0,0,32,48);for(let r=0;r<4;r++)for(let c=0;c<5;c++){x.fillStyle=pk(['#ff3a4a','#3a8aff','#f2c94c','#3aff7a','#ffffff']);x.fillRect(2+c*6,3+r*11,4,7)}})}),0,1.15,.36);const vl=new THREE.PointLight(0xcfe0ff,.6,3,1.5);vl.position.set(0,1.2,.8);vm.add(vl)}
      haze(s,[0,0,-8],8,5,8,0xff80d0,.03,1);break}
    case'yacht':sky(s,'#1a1040','#8a3a6a','#ff9a6a',false,null);s.fog.color.set('#5a2448');D([120,0xffd0b0,4,3]);break;
    case'runway':D([200,0xffffff,4,4]);haze(s,[0,0,0],8,4,8,0xffffff,.03,1);break;
    case'photo':s.traverse(m=>{if(m.isMesh&&m.material&&m.material.userData&&!m.material.userData.rim)m.material.userData.det=.1});break;
    case'dress':D([90,0xffd8d0,2,2.4,.022]);wetFloor(.22,0,.35);break;
    default:D([140,0xffe0c8,3,3]);
  }
}
function dispose(o){o.traverse(c=>{if(c.skeleton)c.skeleton.dispose();if(c.geometry)c.geometry.dispose();if(c.material)[].concat(c.material).forEach(m=>{if(m.userData&&m.userData.keep)return;if(m.map&&!m.map.__keep)m.map.dispose();m.dispose()})})}
let lastLook=null,CLAYV=false,SHEET=false,VIEWA=null;
// Finished characters wait here instead of being thrown away: walking back into a scene picks the same body up again.
const POOL=new Map(),POOLN=6;
const lookKey=L=>Q+(WIRE?'w':'')+(EDGES?'e':'')+JSON.stringify(L);
function getChar(look){const k=lookKey(look),l=POOL.get(k);if(l&&l.length){const c=l.pop();if(!l.length)POOL.delete(k);c.position.set(0,0,0);c.rotation.set(0,0,0);c.scale.setScalar(1);c.visible=true;const u=c.userData;if(u.blob){u.blob.visible=true;u.blob.position.set(0,.006,0);u.blob.scale.set(1,1,1)}delete u.me;delete u.mode;delete u.baseY;MO.fresh(c);return c}
  const c=buildChar(look);c.userData.pk=k;c.userData.pn=c.children.length;return c}
function dropChar(c){if(c.parent)c.parent.remove(c);const u=c.userData;if(!u.pk||c.children.length!==u.pn||!c.scale){dispose(c);return}
  const l=POOL.get(u.pk)||[];POOL.delete(u.pk);l.push(c);POOL.set(u.pk,l);let n=0;POOL.forEach(v=>n+=v.length);
  while(n>POOLN){const k=POOL.keys().next().value,v=POOL.get(k);dispose(v.shift());if(!v.length)POOL.delete(k);n--}}
function clearPool(){POOL.forEach(v=>v.forEach(dispose));POOL.clear();if(HELD){dispose(HELD.sc.s);HELD=null}}
let HELD=null;// the last room without other people in it (home), ready to walk back into
function leaveScene(){if(!SC)return;if(player)dropChar(player);npcs.forEach(dropChar);(SC.extra||[]).forEach(c=>{if(c.parent){SC.s.remove(c);dispose(c)}});SC.extra=[];
  if(SC._hk){if(HELD&&HELD.sc!==SC)dispose(HELD.sc.s);HELD={sc:SC,xu:xupd}}else dispose(SC.s);SC=null}
function placePlayer(look){
  if(player){dropChar(player);player=null}
  (SC.extra||[]).forEach(c=>{const i=npcs.indexOf(c);if(i>=0){npcs.splice(i,1);dropChar(c)}else{SC.s.remove(c);dispose(c)}});SC.extra=[];
  lastLook=look;if(!look)return;
  const dz=SC.name==='dress',sheet=dz&&SHEET;if(dz)look=Object.assign({},look,{clay:CLAYV?1:0});
  player=getChar(look);player.position.set(SC.P[0],SC.P[1],SC.P[2]);player.rotation.y=SC.ry||0;player.userData.baseY=SC.P[1];
  player.userData.me=1;if(SC.mode==='lie'){player.rotation.x=-Math.PI/2;if(player.userData.blob)player.userData.blob.visible=false}
  SC.s.add(player);
  if(dz){SC.cam=sheet?{p:[0,.98,3.05],t:[0,.93,0]}:{p:[0,1.15,3.4],t:[0,.98,0]};if(sheet){player.position.x=-1.3;player.rotation.y=0;const lm=new THREE.LineBasicMaterial({color:0x9a9aa2,transparent:true,opacity:.45});
    [[0,Math.PI/2],[1.3,Math.PI]].forEach(([x,ry])=>{const c=getChar(look);c.position.set(x,0,0);c.rotation.y=ry;c.userData.baseY=0;c.userData.mode=SC.mode;SC.s.add(c);npcs.push(c);SC.extra.push(c)});
    [-1.3,0,1.3].forEach(x=>{const pts=[];for(let i=0;i<=48;i++){const a=i/48*Math.PI*2;pts.push(new THREE.Vector3(x+Math.cos(a)*.62,.006,Math.sin(a)*.3))}const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm);SC.s.add(l);SC.extra.push(l)})}}
}
let xupd=[];
function setScene(name,o,look){
  if(name==='hospital'&&o&&o.npcs&&!o.pp){const i=o.npcs.findIndex(n=>n.mode==='lie');if(i>=0)o=Object.assign({},o,{pp:[1.15,0,-1.15,-1.5],pm:'talk',npcs:o.npcs.map((n,j)=>j===i?Object.assign({},n,{p:[0,.6,-.3],ry:0}):n)})}
  leaveScene();npcs=[];MO.reset();SHEET=false;CLAYV=false;VIEWA=null;player=null;camAnim=null;yawOff=0;xupd=[];o=o||{};
  cam.fov=cam.userData.fov=o.fov||50;cam.updateProjectionMatrix();trauma=punchV=popV=bO=0;fresh=true;force=3;settle=24;
  const hk=HD&&!o.pp&&!o.pm&&!o.rain$&&!(o.npcs||[]).length&&['bedroom','studio','mansion','cell'].includes(name)?Q+name+JSON.stringify(o):null;
  if(hk&&HELD&&HELD.sc._hk===hk){SC=HELD.sc;xupd=HELD.xu;HELD=null;SC.mode=SC._m0;SC.trav=null;SC.N=[];HDU.uRim.value.copy(SC._rim);placePlayer(look);return SC}
  SC=SCENES[name](o);SC.name=name;SC._hk=hk;SC._m0=SC.mode;
  if(o.pp){SC.P=o.pp.slice(0,3);if(o.pp[3]!=null)SC.ry=o.pp[3]}
  if(o.pm)SC.mode=o.pm;
  placePlayer(look);
  if(o.label)SC.label=o.label;
  SC.N=[];(o.npcs||[]).forEach((n,i)=>{const P=SC.P,q=n.rel,rr=SC.ry||0,sp=q?[P[0]+Math.cos(rr)*q[0]+Math.sin(rr)*q[1],P[1],P[2]-Math.sin(rr)*q[0]+Math.cos(rr)*q[1],rr+(q[2]||0)]:n.p||(SC.spots&&SC.spots[i])||[P[0]+(i%2?-1.1:1.1)*(1+(i>>1)*.6),P[1],P[2]+.8+(i>>1)*.4];const c=getChar(n.look);c.position.set(sp[0],sp[1],sp[2]);c.rotation.y=n.ry!=null?n.ry:sp[3]!=null?sp[3]:Math.atan2(P[0]-sp[0],P[2]-sp[2]);if(n.s)c.scale.setScalar(n.s);c.userData.baseY=sp[1];c.userData.mode=n.mode||'idle';if(n.mode==='lie'){c.rotation.x=-Math.PI/2;if(c.userData.blob)c.userData.blob.visible=false}SC.s.add(c);npcs.push(c);SC.N.push({p:[sp[0],sp[1],sp[2]],h:1.55*(n.s||1),o:c})});
  if(o.rain$)moneyRain(SC.s,o.rain$);
  if(HD)hdScene(name,o);
  bakeCrowd(name);SC._rim=HDU.uRim.value.clone();
  return SC;
}
// While the start screen waits for a tap, build the common places once off-screen so their shaders are ready before they're needed.
// Two steps per place: hand the shaders to the graphics driver, then a moment later draw one small frame with them.
// The canvas isn't on the page yet, so the browser would sit on the work until it is: flush() makes it start now.
function warm(list,alive){if(!HD)return;
  const inside=f=>{const k=[SC,player,npcs,xupd,camAnim,lastLook,cam.fov];try{f()}catch(e){}[SC,player,npcs,xupd,camAnim,lastLook]=k;cam.fov=cam.userData.fov=k[6];cam.updateProjectionMatrix();if(SC&&SC._rim)HDU.uRim.value.copy(SC._rim);R.setRenderTarget(null)};
  const go=()=>{if(!list.length||!alive())return;const [name,o]=list.shift();let w=null;
    inside(()=>{SC=null;player=null;npcs=[];setScene(name,o||{},DEFLOOK);if(!PP.main)PP.size(96,168);R.setRenderTarget(PP.main);R.compile(SC.s,cam);R.getContext().flush();w=[SC,player,npcs,xupd]});
    setTimeout(()=>{if(w)inside(()=>{[SC,player,npcs,xupd]=w;if(alive()&&HD){const c=SC.cam;cam.position.set(c.p[0],c.p[1],c.p[2]);cam.lookAt(c.t[0],c.t[1],c.t[2]);draw();R.getContext().flush()}leaveScene()});setTimeout(go,60)},260)};
  setTimeout(go,300)}
// one goose, and somebody running from it (doorbell camera footage)
function goose(s){const ball=(r,a,b)=>new THREE.SphereGeometry(r,a,b);const g=new THREE.Group(),w=M('#e9e6dc'),k=M('#17161a'),o=M('#e08a1e'),b=M('#8d8676');s.add(g);
  const body=add(g,ball(.2,12,9),w,0,.42,0);body.scale.set(.85,.8,1.5);const tail=add(g,CN(.1,.26,6),b,0,.5,-.34);tail.rotation.x=-1.9;
  const nk=new THREE.Group();nk.position.set(0,.5,.22);g.add(nk);add(nk,CY(.042,.06,.42,8),k,0,.2,0);const hd=add(nk,ball(.075,10,8),k,0,.44,.03);hd.scale.z=1.2;const ch=add(nk,ball(.05,8,6),w,0,.41,.035);ch.scale.set(1.45,.6,1);const top=add(nk,CN(.03,.13,6),o,0,.45,.16);top.rotation.x=Math.PI/2;const low=add(nk,CN(.026,.11,6),o,0,.42,.14);
  const wg=[-1,1].map(x=>{const p=new THREE.Group();p.position.set(x*.15,.5,0);g.add(p);const q=add(p,ball(.16,10,7),b,x*.13,0,-.04);q.scale.set(1.25,.2,1.7);return p}),lg=[-1,1].map(x=>{const p=new THREE.Group();p.position.set(x*.08,.27,0);g.add(p);add(p,CY(.013,.013,.25,5),o,0,-.12,0);add(p,BX(.09,.015,.12),o,0,-.255,.03);return p});
  g.traverse(m=>{if(m.isMesh)m.castShadow=true});
  return q=>{const k=q%3.4,z=-9+3.6*k;if(player){player.position.set(0,0,z);player.rotation.y=0;SC.mode='run'}
    g.position.set(.42+.1*Math.sin(q*3),Math.abs(Math.sin(q*13))*.05,z-1.9);g.rotation.set(.12,.12*Math.sin(q*3+1.5),.12*Math.sin(q*13));nk.rotation.x=.75+.12*Math.sin(q*13);low.rotation.x=Math.PI/2+.35+.3*Math.sin(q*17);
    const f=Math.sin(q*24);wg[0].rotation.z=-.5+.75*f;wg[1].rotation.z=.5-.75*f;lg[0].rotation.x=.9*Math.sin(q*13);lg[1].rotation.x=-.9*Math.sin(q*13)}}
function moneyRain(s,n){const bills=[],m=E('#ffffff',{map:tex(8,4,x=>{x.fillStyle='#4a7a3a';x.fillRect(0,0,8,4);x.fillStyle='#bfe0a0';x.fillRect(3,1,2,2)}),side:THREE.DoubleSide});
  const g=new THREE.PlaneGeometry(.16,.07);const c=SC.P;for(let i=0;i<(n===true?80:n);i++){const b=new THREE.Mesh(g,m);b.position.set(c[0]+rr(-2.5,2.5),rr(0,4),c[2]+rr(-2,2));b.userData={v:rr(.6,1.2),r:rr(1,4)};s.add(b);bills.push(b)}
  let last=performance.now()/1000;xupd.push(t=>{const dt=Math.min(.05,t-last);last=t;bills.forEach(b=>{b.position.y-=b.userData.v*dt;b.rotation.x+=b.userData.r*dt;b.rotation.y+=b.userData.r*.7*dt;if(b.position.y<0)b.position.y=4})})}
function setMode(who,mode){if(!SC)return;if(who==='p')SC.mode=mode;else if(npcs[who])npcs[who].userData.mode=mode}
function swap(look){if(SC)placePlayer(look)}
// ---------- camera, loop ----------
// The operator: eases along a slight arc, keeps faces framed when people move, breathes like a hand-held rig,
// and takes the hit when something lands. Cuts stay cuts; moves that start near the last frame blend instead of snapping.
const look=new THREE.Vector3(),CP=new THREE.Vector3(0,1.5,4),CL=new THREE.Vector3(0,1.2,0),CO=new THREE.Vector3(),LO=new THREE.Vector3(),_a=new THREE.Vector3(),_b=new THREE.Vector3(),_c=new THREE.Vector3();
const HANDY={stage:1.35,club:1.25,street:1.1,tokyo:1.2,gym:1.2,cell:.9,court:.55,photo:.6,dinner:.6,therapy:.5,hospital:.6,dress:0,office:.6};
let trauma=0,punchV=0,push=0,fovK=1,bO=0,bD=1,fresh=true,camT=0;
const cast=()=>player?[player].concat(npcs):npcs;
function onHead(p){let best=null,bd=.55;if(SC&&SC.fix)return null;for(const c of cast()){if(!c.userData.rig)continue;const s=c.scale.x,b=c.userData.baseY!=null?c.userData.baseY:c.position.y,m=c===player?SC.mode:c.userData.mode,sit=m==='sit'||m==='sittalk',hy=b+(sit?1.28:1.68)*s,d=Math.hypot(p.x-c.position.x,(p.y-hy)*.8,p.z-c.position.z);if(d<bd){bd=d;best={c,h:new THREE.Vector3(c.position.x,hy-.03*s,c.position.z),v:new THREE.Vector3(),on:0}}}return best}
function track(k){if(!k||!k.c.parent)return;const m=k.c.userData.rig.mW.head.elements,s=k.c.scale.x,r=k.c.rotation.y,cs=Math.cos(r),sn=Math.sin(r);_c.set(k.c.position.x+(m[12]*cs+m[14]*sn)*s,k.c.position.y+(m[13]+.12)*s,k.c.position.z+(-m[12]*sn+m[14]*cs)*s).sub(k.h);const lim=SC.follow?20:1.5;_c.x=clampN(_c.x,-lim,lim);_c.z=clampN(_c.z,-lim,lim);_c.y=clampN(_c.y,-1.1,.35);if(k.c.rotation.x)_c.set(0,0,0);if(!k.on){k.on=1;k.v.copy(_c)}else k.v.lerp(_c,1-Math.exp(-camT*5.5))}
const clampN=(v,a,b)=>v<a?a:v>b?b:v;
function blendFrom(d){CO.copy(CP);LO.copy(CL);bO=1;bD=d}
function shot(a,b,la,lb,d){const A=V(a),B=V(b||a),La=V(la),Lb=V(lb||la);
  if(!fresh){_a.subVectors(La,A).normalize();_b.subVectors(CL,CP).normalize();if(A.distanceTo(CP)<.95&&_a.dot(_b)>.8)blendFrom(.75);else bO=0}
  const D=A.distanceTo(B),R0=Math.max(.8,A.distanceTo(La)),arc=Math.min(.16,D*.12)*(Math.random()<.5?-1:1),tr=onHead(La);
  camAnim={a:A,b:B,la:La,lb:Lb,d:d||3,t0:performance.now()/1000,arc,tr,tr2:La.distanceTo(Lb)>.3?onHead(Lb):null,close:R0<2.4};push=camAnim.close?1.6:1;fresh=false}
// two people in frame: a moving two-shot for greetings, and a cutting fight camera for scraps
function pair(a,b,d,kind){if(!a||!b)return;camAnim={A:a,B:b,d:d||3,t0:performance.now()/1000,kind,m:null,cut:-1,side:0,tr:null};push=1;fresh=false;bO=0}
function pairCam(c,q,dt){const A=c.A.position,B=c.B.position,ga=c.A.userData.rig.mW.hips.elements,gb=c.B.userData.rig.mW.hips.elements,w=(o,e,v)=>{const r=o.rotation.y,cs=Math.cos(r),sn=Math.sin(r);return v.set(o.position.x+e[12]*cs+e[14]*sn,o.position.y+e[13],o.position.z-e[12]*sn+e[14]*cs)};
  w(c.A,ga,_a);w(c.B,gb,_b);const mx=(_a.x+_b.x)/2,my=(_a.y+_b.y)/2,mz=(_a.z+_b.z)/2;if(!c.m){c.m=new THREE.Vector3(mx,my,mz);c.u=new THREE.Vector3(B.x-A.x,0,B.z-A.z).normalize()}else{_c.set(mx,my,mz);c.m.lerp(_c,1-Math.exp(-dt*5));_c.set(_b.x-_a.x,0,_b.z-_a.z).normalize();if(_c.lengthSq()>.5)c.u.lerp(_c,1-Math.exp(-dt*2.5)).normalize()}
  const u=c.u,h=SC.cam;if(!c.side){const px=u.z,pz=-u.x;c.side=(px*(h.p[0]-mx)+pz*(h.p[2]-mz))>=0?1:-1}const px=u.z*c.side,pz=-u.x*c.side,by=c.A.userData.baseY||0,fit=1/(Math.tan((cam.userData.fov||50)*Math.PI/360)*Math.max(.4,cam.aspect));
  let r,x=0,y,ly,k=Math.min(1,q);const e=k*k*(3-2*k);
  if(c.kind==='two'){r=Math.max(1.5,(Math.min(1.5,Math.hypot(_a.x-_b.x,_a.z-_b.z)/2+.2)*.85+.1)*fit+.32)*(1-.16*e);x=.3-.45*e;y=1.5-.06*e;ly=1.32;CP.set(c.m.x+px*r+u.x*x,by+y,c.m.z+pz*r+u.z*x);CL.set(c.m.x,by+ly,c.m.z);return}
  const n=q<.2?0:q<.36?1:q<.56?2:q<.68?3:4;if(n!==c.cut){c.cut=n;c.c0=q}const s=(q-c.c0),R=Math.max(2.1,.82*fit+.35);
  if(n===1||n===3){const F=n===1?_a:_b,G=n===1?_b:_a,g=n===1?1:-1;CP.set(F.x-u.x*g*.72+px*.46,by+1.78+s*.3,F.z-u.z*g*.72+pz*.46);CL.set(G.x,by+1.42,G.z);return}
  const dn=Math.min(_a.y,_b.y)-by<.55,half=Math.hypot(_a.x-_b.x,_a.z-_b.z)/2+.8;c.wd=(c.wd||0)+((dn?1:0)-(c.wd||0))*(1-Math.exp(-dt*4));
  r=R*(n===4?1.02-s*.35:1.1-s*.6);r+=(Math.max(r,half*fit+.3)-r)*c.wd;x=(n===2?-1:1)*(.55-s*3.2)*(n===4?.6:1);y=n===4?.62+s*.9:n===2?1.2:1.5;ly=n===4?Math.max(.62,c.m.y-by+.08):1.14;CP.set(c.m.x+px*r+u.x*x,by+y,c.m.z+pz*r+u.z*x);CL.set(c.m.x,by+ly,c.m.z)}
const CUES={crowd:[0,0,1],impact:[.42,4,.4],bass:[.2,1.6,.3],flash:[.12,2.6,.6],level:[.1,2,1],cash:[0,1,.3],glitch:[.3,1.5,0],siren:[.12,0,0],riser:[0,-2,.3],flat:[0,-1.5,0]};
function cue(k){const c=CUES[k];if(!c)return;if(c[0])shake(c[0]);if(c[1])punch(c[1]);if(c[2])crowdPop(c[2])}
function sayLine(l,d){const two=MO.say(l,d);if(two&&camAnim)pair(two[0],two[1],d,'two')}
function brawl(a,b,k,o){a=who(a);b=who(b);const d=MO.fight(a,b,k,o);if(d)pair(a,b,d+.4,'fight');return d}
function camReset(){if(camAnim){blendFrom(1.1);camAnim=null}}
function shake(v){trauma=Math.min(1,trauma+(v==null?.5:v))}
function punch(v){punchV+=v==null?4:v}
const cnz=(t,s)=>MO.nz(t,s);
function camera(t,dt){camT=dt;
  if(camAnim&&camAnim.kind){pairCam(camAnim,(t-camAnim.t0)/camAnim.d,dt);fovK=1}
  else if(camAnim){const c=camAnim,q=(t-c.t0)/c.d,x=Math.min(1,q);// eases in quickly, lands softly, then keeps drifting so nothing ever freezes
    const e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,k=e*.9+x*.1,ov=Math.max(0,Math.min(6,(q-1)*c.d));
    CP.lerpVectors(c.a,c.b,k);CL.lerpVectors(c.la,c.lb,k);
    if(ov>0){_a.subVectors(CL,CP).normalize();CP.addScaledVector(_a,.035*(1-Math.exp(-ov*.5)))}
    if(c.arc){_a.subVectors(CL,CP);_b.set(_a.z,0,-_a.x).normalize();CP.addScaledVector(_b,c.arc*Math.sin(Math.PI*k))}
    track(c.tr);track(c.tr2);if(c.tr){const w=c.tr2?1-k:1;CL.addScaledVector(c.tr.v,.9*w);CP.addScaledVector(c.tr.v,(SC.follow?1:c.close?.72:.35)*w)}if(c.tr2){CL.addScaledVector(c.tr2.v,.9*k);CP.addScaledVector(c.tr2.v,.35*k)}
    fovK=1-.035*push*k}
  else{const c=SC.cam,dx=c.p[0]-c.t[0],dz=c.p[2]-c.t[2],r=SHEET&&SC.name==='dress'?Math.max(Math.hypot(dx,dz),2.05/(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+.35):Math.hypot(dx,dz),a=Math.atan2(dx,dz)+(SC.spin?0:Math.sin(t*.12)*.35);
    CP.set(c.t[0]+Math.sin(a)*r,c.p[1]+Math.sin(t*.3)*.05,c.t[2]+Math.cos(a)*r);CL.set(c.t[0],c.t[1],c.t[2]);if(SC.trav){CP.x+=SC.trav.x;CP.z+=SC.trav.z;CL.x+=SC.trav.x;CL.z+=SC.trav.z}fovK=1;fresh=false}
  if(SC.name==='yacht'){CP.y+=Math.sin(t*.7)*.03;CL.y+=Math.sin(t*.7+.5)*.02}else if(SC.name==='jet'){const j=Math.max(0,cnz(t*.13,31))*.012;CP.y+=cnz(t*9,32)*j;CL.y+=cnz(t*9,33)*j}
  if(bO>0){bO=Math.max(0,bO-dt/bD);const e=bO*bO*(3-2*bO);CP.lerp(CO,e);CL.lerp(LO,e)}
  // hands, hits and lens
  const cine=!!camAnim,H=(SC.hand!=null?SC.hand:HANDY[SC.name]!=null?HANDY[SC.name]:.8)*(HD?1:.45)*(cine?1:.4),D=Math.min(2.2,CP.distanceTo(CL)*.32+.35),h=H*.0125*D;
  trauma=Math.max(0,trauma-dt*1.7);const sh=trauma*trauma*.085*Math.min(2.4,.6+D),j=t*19;
  cam.position.set(CP.x+cnz(t*.55,11)*h+cnz(j,21)*sh,CP.y+cnz(t*.47,12)*h*.9+cnz(j,22)*sh,CP.z+cnz(t*.5,13)*h*.6+cnz(j,23)*sh*.5);
  look.set(CL.x+cnz(t*.62,14)*h*.8+cnz(t*2.3,17)*h*.12,CL.y+cnz(t*.71,15)*h*.8+cnz(t*2.7,18)*h*.12,CL.z+cnz(t*.4,16)*h*.5);cam.lookAt(look);
  cam.rotateZ((SC.name==='yacht'?Math.sin(t*.52)*.014:0)+cnz(t*.33,19)*.006*H+cnz(j*.8,24)*sh*.32);
  punchV*=Math.exp(-dt*6.5);const f=clampN((cam.userData.fov||50)*fovK-punchV,18,95);if(Math.abs(f-cam.fov)>.01){cam.fov=f;cam.updateProjectionMatrix()}}
// what lands on screen when a punch does: kick, squeeze, sound
const HITFX={hit:[.5,3.4,'hit'],body:[.42,2.6,'hit'],block:[.26,1.2,'tap'],shove:[.3,1.5,'tap'],swing:[0,0,null],miss:[.06,.6,null],ko:[.95,9,'impact'],ground:[.55,2,'bass']};
function fx(k,w){const f=HITFX[k];if(!f)return;if(f[0])shake(f[0]);if(f[1])punch(f[1]);if(f[2])try{AU.play(f[2])}catch(e){}if(k==='ko'||k==='hit')crowdPop(k==='ko'?1:.35)}
let popV=0;function crowdPop(v){popV=Math.min(1.3,popV+(v==null?1:v))}
MO.init({HD:()=>HD,patchM:m=>HD?patchHD(m):patch(m),patchL:m=>patch(m),M,E,BX,CY,SPH,add,fx});
const who=w=>w==='p'?player:npcs[w|0]||null;
// characters are moved by motion.js (MO); this file hands it the cast once a frame
// ---------- HD post pipeline: MSAA scene -> bright pass -> 5-level gaussian bloom -> filmic grade, CA, vignette, grain ----------
const PP=(()=>{
  const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
  const VSQ='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const sm=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VSQ,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  const type=HALF?THREE.HalfFloatType:THREE.UnsignedByteType;
  const rtO={type,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat};
  let main=null,refl=null,bright=null,tmp=[],lvl=[],W=0,H=0,ms=0;
  const bp=sm(`uniform sampler2D t;uniform vec2 px;uniform float thr;varying vec2 vUv;void main(){vec3 c=(min(texture2D(t,vUv+px*vec2(-.5,-.5)).rgb,3.)+min(texture2D(t,vUv+px*vec2(.5,-.5)).rgb,3.)+min(texture2D(t,vUv+px*vec2(-.5,.5)).rgb,3.)+min(texture2D(t,vUv+px*vec2(.5,.5)).rgb,3.))*.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(thr,thr+.45,m),1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},thr:{value:.75}});
  const bl=sm(`uniform sampler2D t;uniform vec2 dir;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227027;c+=(texture2D(t,vUv+dir*1.3846).rgb+texture2D(t,vUv-dir*1.3846).rgb)*.316216;c+=(texture2D(t,vUv+dir*3.2308).rgb+texture2D(t,vUv-dir*3.2308).rgb)*.07027;gl_FragColor=vec4(c,1.);}`,{t:{value:null},dir:{value:new THREE.Vector2()}});
  const cu={tS:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},tB3:{value:null},tB4:{value:null},uBloom:{value:1},uExp:{value:1},uT:{value:0},uCA:{value:.6},uVig:{value:.42},uGrain:{value:.045},uSat:{value:1.08},uCon:{value:1.06},uLo:{value:new THREE.Color('#3a1048')},uHi:{value:new THREE.Color('#ffb070')},uTone:{value:.85},uRes:{value:new THREE.Vector2(1,1)}};
  const co=sm(`uniform sampler2D tS,tB0,tB1,tB2,tB3,tB4;uniform float uBloom,uExp,uT,uCA,uVig,uGrain,uSat,uCon,uTone;uniform vec3 uLo,uHi;uniform vec2 uRes;varying vec2 vUv;
    vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){vec2 d=vUv-.5;float r2=dot(d,d);vec2 o=d*r2*uCA*.06;
      vec3 c=vec3(texture2D(tS,vUv+o).r,texture2D(tS,vUv).g,texture2D(tS,vUv-o).b);
      vec3 b=texture2D(tB0,vUv).rgb*.5+texture2D(tB1,vUv).rgb*.7+texture2D(tB2,vUv).rgb*.9+texture2D(tB3,vUv).rgb*1.1+texture2D(tB4,vUv).rgb*1.3;
      c+=b*uBloom*.26;c*=uExp;c=mix(c,aces(c*1.1),uTone);
      float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=(c-.5)*uCon+.5;
      c+=uLo*(1.-smoothstep(0.,.45,l))*.07+uHi*smoothstep(.55,1.,l)*.05;
      c*=mix(1.,1.-uVig,smoothstep(.12,.62,r2*1.6));
      c+=(hh(vUv*uRes+fract(uT*7.13)*311.)-.5)*uGrain;
      gl_FragColor=vec4(clamp(c,0.,1.),1.);}`,cu);
  function mk(w,h,depth){const t=new THREE.WebGLRenderTarget(w,h,Object.assign({depthBuffer:!!depth,stencilBuffer:false},rtO));t.texture.generateMipmaps=false;return t}
  function free(){[main,refl,bright].concat(tmp,lvl).forEach(t=>t&&t.dispose());main=refl=bright=null;tmp=[];lvl=[]}
  function size(w,h){const want=GL2&&STEP[LV][2]?(Q==='medium'?2:4):0;if(main&&w===W&&h===H&&ms===want)return;free();W=w;H=h;ms=want;
    if(want){main=new THREE.WebGLMultisampleRenderTarget(w,h,Object.assign({depthBuffer:true,stencilBuffer:false},rtO));main.samples=want}else main=mk(w,h,true);
    refl=new THREE.WebGLRenderTarget(Math.max(2,w>>1),Math.max(2,h>>1),{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,type,depthBuffer:true,stencilBuffer:false});refl.texture.generateMipmaps=false;HDU.tRefl.value=refl.texture;
    const base=Q==='medium'?2:1;let bw=Math.max(2,w>>base),bh=Math.max(2,h>>base);bright=mk(bw,bh);
    for(let i=0;i<5;i++){tmp.push(mk(bw,bh));lvl.push(mk(bw,bh));bw=Math.max(2,bw>>1);bh=Math.max(2,bh>>1)}
    ['tB0','tB1','tB2','tB3','tB4'].forEach((k,i)=>cu[k].value=lvl[i].texture);cu.uRes.value.set(w,h)}
  function pass(m,t){quad.material=m;R.setRenderTarget(t);R.render(qs,qc)}
  function run(t,P){bp.uniforms.t.value=main.texture;bp.uniforms.px.value.set(1/W,1/H);bp.uniforms.thr.value=P.thr;pass(bp,bright);
    const nb=window.G3_NODYN?5:STEP[LV][1];let src=bright;for(let i=0;i<5;i++)cu['tB'+i].value=lvl[Math.min(i,nb-1)].texture;for(let i=0;i<nb;i++){const T=tmp[i],L=lvl[i];bl.uniforms.t.value=src.texture;bl.uniforms.dir.value.set(1/T.width,0);pass(bl,T);bl.uniforms.t.value=T.texture;bl.uniforms.dir.value.set(0,1/L.height);pass(bl,L);src=L}
    cu.tS.value=main.texture;cu.uT.value=t;cu.uBloom.value=P.bloom;cu.uExp.value=P.exp;cu.uSat.value=P.sat;cu.uCon.value=P.con;cu.uVig.value=P.vig;cu.uGrain.value=P.grain;cu.uCA.value=ULTRA?1:Q==='high'?.7:0;cu.uTone.value=P.tone;cu.uLo.value.set(P.lo);cu.uHi.value.set(P.hi);
    pass(co,null)}
  return {size,run,free,get main(){return main},get refl(){return refl}}
})();
const POST0={bloom:1,thr:.86,exp:1.08,sat:1.04,con:1.14,vig:.45,grain:.045,tone:.8,lo:'#16141c',hi:'#f6ece0'};
// planar reflection camera (oblique near plane, after three's Reflector)
const vcam=new THREE.PerspectiveCamera(),_n=new THREE.Vector3(0,1,0),_rp=new THREE.Vector3(),_cp=new THREE.Vector3(),_rm=new THREE.Matrix4(),_la=new THREE.Vector3(),_tg=new THREE.Vector3(),_vw=new THREE.Vector3(),_pl=new THREE.Plane(),_cl=new THREE.Vector4(),_q=new THREE.Vector4();
function renderRefl(){const f=SC.refl;_rp.set(0,f.y,0);cam.updateMatrixWorld();_cp.setFromMatrixPosition(cam.matrixWorld);_vw.subVectors(_rp,_cp);if(_vw.dot(_n)>0)return;
  _vw.reflect(_n).negate();_vw.add(_rp);_rm.extractRotation(cam.matrixWorld);_la.set(0,0,-1).applyMatrix4(_rm).add(_cp);_tg.subVectors(_rp,_la);_tg.reflect(_n).negate();_tg.add(_rp);
  vcam.position.copy(_vw);vcam.up.set(0,1,0).applyMatrix4(_rm).reflect(_n);vcam.lookAt(_tg);vcam.far=cam.far;vcam.updateMatrixWorld();vcam.projectionMatrix.copy(cam.projectionMatrix);
  HDU.uTexMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse);
  _pl.setFromNormalAndCoplanarPoint(_n,_rp).applyMatrix4(vcam.matrixWorldInverse);_cl.set(_pl.normal.x,_pl.normal.y,_pl.normal.z,_pl.constant);const pm=vcam.projectionMatrix.elements;
  _q.x=(Math.sign(_cl.x)+pm[8])/pm[0];_q.y=(Math.sign(_cl.y)+pm[9])/pm[5];_q.z=-1;_q.w=(1+pm[10])/pm[14];_cl.multiplyScalar(2/_cl.dot(_q));pm[2]=_cl.x;pm[6]=_cl.y;pm[10]=_cl.z+1-.003;pm[14]=_cl.w;
  f.meshes.forEach(m=>m.visible=false);const bl=[];if(player&&player.userData.blob)bl.push(player.userData.blob);npcs.forEach(n=>n.userData.blob&&bl.push(n.userData.blob));bl.forEach(b=>b.visible=false);
  R.setRenderTarget(PP.refl);R.clear();R.render(SC.s,vcam);f.meshes.forEach(m=>m.visible=true);bl.forEach(b=>b.visible=true)}
// three.js throws a shader away when the last material using it goes, then compiles it again for the next scene.
// Holding one extra reference keeps them, so a scene type only ever compiles once.
let progN=0;function keepProg(){const P=R.info.programs;if(P.length===progN)return;for(const p of P)if(!p._k){p._k=1;p.usedTimes++}
  if(P.length>150)for(let i=0,n=40;i<P.length&&n;i++)if(P[i].usedTimes===1){const p=P[i];P.splice(i--,1);p.usedTimes=0;p.destroy();n--}progN=P.length}
function draw(t){if(!SC)return;
  if(!HD){R.setRenderTarget(null);R.render(SC.s,cam);keepProg();return}
  if(!PP.main){resize();if(!PP.main)return}
  R.shadowMap.needsUpdate=true;
  if(REFL&&SC.refl)renderRefl();
  R.setRenderTarget(PP.main);R.clear();R.render(SC.s,cam);
  PP.run(t||performance.now()/1000,SC.post||POST0);keepProg()}
// Adaptive quality: aims for 60 frames a second and gives up sharpness in small steps until it gets there.
// The step this phone settled on is remembered, so the next launch starts smooth.
const STEP=[[1,5,1],[.88,5,1],[.8,3,1],[.72,3,0],[.62,3,0],[.52,2,0]];// resolution, bloom levels, antialiasing
let LV=(()=>{try{return Math.min(STEP.length-1,Math.max(0,+localStorage.getItem('undaground.step.'+Q)||0))}catch(e){return 0}})(),lvMin=0,lvT=0,lvUp=0,hold=0,at=[],force=2,settle=0,skipN=0;
let lastT=0,ema=1/60,fc=0,DYN=window.G3_NODYN?1:STEP[LV][0],aT=0;
function setStep(n){LV=n;DYN=STEP[n][0];ema=1/60;settle=20;resize();try{localStorage.setItem('undaground.step.'+Q,n)}catch(e){}}
function adapt(t){const dt=t-lastT;if(!lastT||dt>.25||settle>0){if(settle>0)settle--;return}
  ema+=(dt-ema)*.08;if(++fc<40)return;fc=0;if(t<hold)return;at[LV]=ema;
  if(ema>1/48){if(LV<STEP.length-1){if(lvUp&&t-lvT<12)lvMin=LV+1;lvUp=0;setStep(LV+1);lvT=t}
    else{// lowest step and still slow: the browser itself may be capped (battery saver runs at 30). Go back to the sharpest step that was just as fast.
      const best=Math.min(...at.filter(v=>v)),i=at.findIndex(v=>v&&v<=best*1.08);at=[];hold=t+600;if(i>=0&&i!==LV)setStep(i)}}
  else if(ema<1/57&&LV>lvMin&&t-lvT>14){lvUp=1;setStep(LV-1);lvT=t}}
// menus and pop-ups over the room: the 3D behind them only needs a few frames a second
const gH=document.getElementById('gHost'),shE=document.getElementById('sheet'),poE=document.getElementById('pop');
const covered=()=>cv.parentElement===gH&&((shE&&shE.classList.contains('on'))||(poE&&poE.classList.contains('on')));
function loop(){
  requestAnimationFrame(loop);
  if(!SC||!cv.isConnected||document.hidden)return;
  const t=performance.now()/1000;
  if(window.PHONE_ON&&cv.parentElement===gH){lastT=0;return}// the phone covers the room: nothing to draw
  if(!window.G3_NODYN){const cvd=covered();if(HD&&!cvd)adapt(t);lastT=t;if(force>0)force--;else if(cvd&&++skipN%4)return}
  CWU.uCT.value=t%3600;CWU.uCB.value=MO.CK.g%4096;CWU.uPop.value=popV;if(player)CWU.uLk.value.copy(player.position);
  if(SC.upd)SC.upd(t);
  xupd.forEach(f=>f(t));
  const dt=Math.min(.1,Math.max(.001,t-(aT||t-.016)));aT=t;popV=Math.max(0,popV-dt*.55);
  if(player&&SC.spin){if(SHEET)player.rotation.y=0;else if(VIEWA!=null)player.rotation.y+=(VIEWA+yawOff-player.rotation.y)*.12;else player.rotation.y=yawOff+Math.sin(t*.4)*.5}
  MO.frame(dt,{player,npcs,mode:SC.mode,cam:cam.position,scene:SC.name,spin:SC.spin,cine:!!camAnim,stage:SC.name==='stage',pop:popV});
  if(player){const w=MO.walkIn(player);SC.trav=w&&!camAnim?w:null}camera(t,dt);
  draw(t);
}
const PRMAX={ultra:2,high:1.5,medium:1.25},PXCAP={ultra:2560*1600,high:1920*1200,medium:1280*800};
function resize(){const h=cv.parentElement;if(!h)return;const w=Math.max(1,h.clientWidth),hh=Math.max(1,h.clientHeight);
  cv.classList.toggle('retro',!HD);cam.aspect=w/hh;cam.updateProjectionMatrix();
  if(!HD){const s=Math.max(1,w/400);const iw=Math.max(80,Math.round(w/s)),ih=Math.max(60,Math.round(hh/s));R.setSize(iw,ih,false);snapU.value.set(iw/2,ih/2);return}
  let pr=Math.min(window.devicePixelRatio||1,PRMAX[Q]);if(w*hh*pr*pr>PXCAP[Q])pr=Math.sqrt(PXCAP[Q]/(w*hh));pr*=DYN;
  const iw=Math.max(2,Math.round(w*pr)),ih=Math.max(2,Math.round(hh*pr));if(R.domElement.width!==iw||R.domElement.height!==ih)R.setSize(iw,ih,false);force=Math.max(force,2);PP.size(iw,ih)}
const ro=new ResizeObserver(resize);
function mount(host){force=3;if(cv.parentElement!==host){host.prepend(cv)}ro.disconnect();ro.observe(host);resize()}
function setQuality(q){if(!QS.includes(q))return;clearPool();Q=q;qflags();LV=lvMin=hold=0;at=[];DYN=1;settle=30;try{localStorage.removeItem('undaground.step.'+q)}catch(e){}try{localStorage.setItem('undaground.quality',q)}catch(e){}R.shadowMap.enabled=SHADOWS;if(!HD)PP.free();resize()}
R.shadowMap.enabled=SHADOWS;
requestAnimationFrame(loop);
function dressPost(){return SHEET||CLAYV?{thr:.985,bloom:.28,exp:.9,sat:.92,vig:.35,lo:'#1c1c22',hi:'#f4efe8',tone:.85}:{thr:.94,bloom:.5,exp:.98,sat:1,lo:'#121216',hi:'#f6f0e6'}}
function rebuild(){if(SC&&lastLook){if(SC.name==='dress'&&SC.post)SC.post=Object.assign({},POST0,dressPost());placePlayer(lastLook)}}
return {ok:true,kit:{SCENES,mk,amb,pl,dl,add,BX,CY,CN,SPH,M,E,tex,softTex,shiny,rr,pk,get HD(){return HD}},get wire(){return WIRE},setWire(v){WIRE=!!v;try{localStorage.setItem('undaground.wire',v?'1':'0')}catch(e){}rebuild()},get clay(){return CLAYV},setClay(v){CLAYV=!!v;rebuild()},get sheet(){return SHEET},setSheet(v){SHEET=!!v;rebuild()},view(a){VIEWA=a;yawOff=0},setEdges(v){EDGES=!!v;try{localStorage.setItem('undaground.edges',v?'1':'0')}catch(e){}},get edges(){return EDGES&&!HD},fov(v){cam.fov=cam.userData.fov=v||50;cam.updateProjectionMatrix()},mount,setScene,setMode,swap,shot,camReset,shake,punch,crowdPop,npc:who,say:sayLine,cue,pair:(a,b,d)=>pair(who(a),who(b),d,'two'),act:(w,n,o)=>MO.act(who(w),n,o),duo:(a,b,n,o)=>MO.duo(who(a),who(b),n,o),fight:brawl,mood:(w,m)=>MO.mood(who(w),m),over:(w,m)=>MO.over(who(w),m),home:w=>{const c=who(w);if(c)MO.home(c)},later:(d,f)=>MO.later(d,f),slowmo:(k,d)=>MO.slowmo(k,d),canvas:cv,warm,yaw(d){yawOff+=d},render(){draw()},get scene(){return SC},
  get quality(){return Q},get qualityName(){return QN[Q]},setQuality,cycleQuality(){const n=QS[(QS.indexOf(Q)+1)%QS.length];setQuality(n);return n}};
})();
