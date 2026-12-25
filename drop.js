// UNDAGROUND — v11.3 · the HOLLOWELL drop: every print is painted here, g3d.js cuts and sews the shapes.
// (Hollowell is made up. Letters, script, patches and numbers are all drawn for this game.)
const DROP=(()=>{
const PI=Math.PI,RED='#b01f2b',CR='#ece4d3',INK='#17161a',NV='#1c2146',YL='#dba21c';
const rng=s=>()=>{s=(s*16807+11)%2147483647;return (s&0xfffff)/0x100000};
const lum=c=>{const n=parseInt(c.slice(1),16);return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
const mix=(a,b,t)=>{const p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16),f=s=>Math.round((p>>s&255)*(1-t)+(q>>s&255)*t);return '#'+((1<<24)|f(16)<<16|f(8)<<8|f(0)).toString(16).slice(1)};
const rug2=c=>c==='#7f9c7c'?'#d9938f':'#e2d8c4';
const FT='"Archivo","Arial Black",Impact,sans-serif';
// ---------- lettering ----------
// "Hollowell" as one continuous pen line, so it looks the same on every phone
function scriptPath(x){let X=0,Y=0;const c=(a,b,d,e,f,g)=>{x.bezierCurveTo(X+a,b,X+d,e,X+f,g)},go=(dx,y)=>{X+=dx;Y=y};
  x.beginPath();x.moveTo(4,-19);x.bezierCurveTo(0,-26,7,-25,5,-15);x.bezierCurveTo(4,-8,3,-2,-2,0);x.moveTo(19,-24);x.bezierCurveTo(15,-14,13,-4,14,-1);x.bezierCurveTo(15,1.5,18,0,20,-3);x.moveTo(1,-10);x.bezierCurveTo(7,-14,12,-8,17,-12);
  X=20;x.moveTo(X,-3);
  const o=()=>{c(1,-7,4,-10,7,-9.5);c(1,-10,0,-1,5,-.4);c(10,0,11,-8,7,-9.5);c(8,-7,11,-7,13,-8);go(13,-8)},l=()=>{c(5,-10,9,-19,7,-23);c(4,-27,1,-19,1.5,-8);c(2,.5,5,1,9,-2);go(9,-2)},
    e=()=>{c(5,-3,8,-6,6.5,-9);c(4.5,-11.5,1.5,-8,2,-4);c(2.7,.7,7,1,10.5,-2);go(10.5,-2)},w=()=>{c(1,-9.6,1.5,-9.6,2.2,-9.5);c(1,-4,1,0,4.2,0);c(7.5,0,8.5,-4,8.5,-9);c(8,-3,8.5,0,11.5,0);c(14.5,0,15.8,-5,15,-9.5);c(15.6,-7,18,-7.4,19,-7.8);go(19,-7.8)};
  o();l();l();o();w();e();l();l();return X}
function script(x,cx,cy,w,o){o=o||{};x.save();x.translate(cx,cy);if(o.rot)x.rotate(o.rot);const k=w/122;x.scale(k*(o.sx||1),k);x.transform(1,0,-.2,1,0,0);x.translate(-60,9);x.lineJoin=x.lineCap='round';
  const swoosh=()=>{x.beginPath();x.moveTo(118,-1);x.bezierCurveTo(126,8,60,7,20,13);x.bezierCurveTo(55,16,108,14,123,3);x.closePath()};
  for(const [c,lw,s] of [[o.edge,(o.lw||6)+5.5,5.5],[o.line||CR,(o.lw||6)+3,3],[o.fill||RED,o.lw||6,0]]){if(!c)continue;x.strokeStyle=x.fillStyle=c;x.lineWidth=lw*.8;scriptPath(x);x.stroke();if(!o.noTail){swoosh();x.fill();if(s){x.lineWidth=s*.8;x.stroke()}}}x.restore()}
function word(x,t,cx,cy,sz,fill,line,lw,o){o=o||{};x.save();x.translate(cx,cy);if(o.rot)x.rotate(o.rot);x.scale(o.sx||.86,o.sy||1);x.font=`900 ${sz}px ${FT}`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';if(line){x.strokeStyle=line;x.lineWidth=lw||2;x.strokeText(t,0,0)}x.fillStyle=fill;x.fillText(t,0,0);x.restore()}
function arch(x,t,cx,cy,r,sz,sp,fill,line,lw,gap){const n=t.length,cut=gap?n/2:0;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*sp+(gap?(i<cut?-gap:gap):0);x.save();x.translate(cx+Math.sin(a)*r*.9,cy-Math.cos(a)*r);x.rotate(a);x.scale(.9,1.12);x.font=`900 ${sz}px ${FT}`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';if(line){x.strokeStyle=line;x.lineWidth=lw||2;x.strokeText(t[i],0,0)}x.fillStyle=fill;x.fillText(t[i],0,0);x.restore()}}
// ---------- wear and tear ----------
function fade(x,w,h,a,seed,dark){const r=rng(seed||7);for(let i=0;i<16;i++){const cx=r()*w,cy=r()*h,R=(.12+.22*r())*h+8,d=dark?r()<.6:r()<.35,g=x.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,d?`rgba(0,0,0,${a*1.1})`:`rgba(255,245,225,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-R,cy-R,R*2,R*2)}
  for(let i=0;i<w*h/16;i++){x.fillStyle=r()<.5?`rgba(255,255,255,${r()*.07})`:`rgba(0,0,0,${r()*.09})`;x.fillRect(r()*w,r()*h,.5+r()*1.6,.4)}}
const line=(x,p,c,lw,dash)=>{x.save();x.strokeStyle=c;x.lineWidth=lw||.6;x.lineCap='round';if(dash)x.setLineDash(dash);x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke();x.restore()};
const dbl=(x,p,c)=>{line(x,p,c,.5,[1.5,.9]);const q=p.map((v,i)=>i%2?v+1.4:v+1.2);line(x,q,c,.5,[1.5,.9])};
function pocket(x,c){line(x,[104,117,110,92,146,92,152,117],c||'rgba(0,0,0,.4)',.9);line(x,[105.5,117,111.5,93.6,144.5,93.6,150.5,117],c||'rgba(0,0,0,.25)',.4,[1.4,.9])}
const oval=(x,cx,cy,w,h,c,l)=>{x.beginPath();x.ellipse(cx,cy,w,h,0,0,7);x.fillStyle=c;x.fill();if(l){x.strokeStyle=l;x.lineWidth=.9;x.stroke()}};
function badge(x,cx,cy,s,kind,t,c1,c2,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);x.scale(s*.86,s);x.lineJoin='round';
  if(kind==='o'){oval(x,0,0,9,5.4,c2);oval(x,0,0,8,4.4,c1);word(x,t,0,.3,4.2,c2,null,0,{sx:.9})}
  else if(kind==='c'){oval(x,0,0,6.4,6.4,c2);oval(x,0,0,5.5,5.5,c1);x.strokeStyle=c2;x.lineWidth=.5;x.beginPath();x.arc(0,0,4,0,7);x.stroke();word(x,t,0,.3,4.4,c2)}
  else if(kind==='r'){x.fillStyle=c2;x.fillRect(-9.5,-4.4,19,8.8);x.fillStyle=c1;x.fillRect(-8.7,-3.6,17.4,7.2);word(x,t,0,.3,4.6,c2,null,0,{sx:.9})}
  else if(kind==='k'){x.fillStyle=INK;x.fillRect(-9.5,-5,19,10);for(let i=0;i<10;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#eee':INK;x.fillRect(-9+i*1.8,2+j*1.3,1.8,1.3)}word(x,t,0,-1.2,4.4,c1)}
  else word(x,t,0,0,12,c1,c2,3.4);x.restore()}
const PCH=[['o','HOLLOW','#1f4fa0',CR],['r','NITE',RED,CR],['c','09',INK,CR],['r','SOUTH','#1b6a45',CR],['k','LOUD','#fff',CR],['o','GHOST',YL,INK],['L','H',RED,'#fff'],['c','H','#1b6a45',CR],['r','1998','#1f4fa0',CR],['L','W','#e2691d',INK],['o','DEPT',INK,CR],['r','SLOW',YL,INK],['L','09','#1f4fa0',CR],['c','UG',RED,CR],['o','VOID','#c98ab0',INK],['L','HW',INK,CR],['k','RUIN',YL,CR],['r','EAST','#5e2a8a',CR]];
// worn thigh and shin: strongest down the middle of the leg, gone by the seams
function worn(x,g,x0,x1,y,h){x.save();x.fillStyle=g;for(let X=x0;X<x1;X++){x.globalAlpha=Math.pow(Math.sin((X+.5-x0)/(x1-x0)*PI),1.2);x.fillRect(X,y,1.05,h)}x.restore()}
function rip(x,cx,cy,w,h,seed,under){const r=rng(seed),pts=[];for(let i=0;i<30;i++){const a=i/30*PI*2,k=.68+.5*r();pts.push([cx+Math.cos(a)*w*k,cy+Math.sin(a)*h*k])}x.fillStyle='rgba(230,215,180,.8)';x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](cx+(p[0]-cx)*1.22,cy+(p[1]-cy)*1.3));x.closePath();x.fill();x.fillStyle=under;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.closePath();x.fill();
  for(let i=0;i<w*2.4;i++){const a=r()*6.28,ex=cx+Math.cos(a)*w*1.05,ey=cy+Math.sin(a)*h*1.05;line(x,[ex,ey,ex+(r()-.5)*5,ey+2+r()*5],`rgba(232,218,184,${.4+r()*.5})`,.4)}
  for(let i=0;i<w*1.5;i++){const X=cx-w+r()*w*2,Y=cy-h*.9+r()*h*1.9;line(x,[X,Y,X+2+r()*w*.8,Y+(r()-.5)*2],`rgba(240,228,200,${.45+r()*.5})`,.45)}}
function camo(x,w,h,seed){const r=rng(seed);x.fillStyle='#8a8259';x.fillRect(0,0,w,h);for(const c of['#4f5a33','#4a3826','#22231b'])for(let i=0;i<w*h/900;i++){const X=r()*w,Y=r()*h;x.fillStyle=c;x.beginPath();for(let k=0;k<3;k++)x.ellipse(X+(r()-.5)*16,Y+(r()-.5)*9,4+r()*8,2+r()*5,r()*3,0,7);x.fill()}}
function checks(x,w,h,n,m){const r=rng(5);x.fillStyle=CR;x.fillRect(0,0,w,h);const cw=w/n,ch=h/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2){for(let k=0;k<4;k++){x.fillStyle='rgba(48,43,40,.36)';x.fillRect(i*cw-.8+k*.5+r()*.6,j*ch-.8+k*.5+r()*.6,cw+1.2-k,ch+1.2-k)}}fade(x,w,h,.13,9)}
function bars(x,w,h,a,b,n){for(let i=0;i<n;i++){x.fillStyle=i%2?b:a;x.fillRect(0,i*h/n,w,h/n+.6)}}
const seam=(x,h)=>[64,192].forEach(X=>line(x,[X,0,X,h],'rgba(0,0,0,.28)',.6));
// ---------- tops: 256 x 128 around the body, front middle at 128, collar at the top ----------
const TOPS={
  patchbomber(x,c){x.fillStyle=c;x.fillRect(0,0,256,128);fade(x,256,128,.05,3);const r=rng(12);
    const at=[[96,34,1],[112,26,.9],[146,27,.95],[163,33,1],[94,52,1],[162,54,1],[92,70,1],[111,88,1],[146,90,1],[166,74,1],[96,90,.95],[164,95,.95],[116,104,.85],[143,107,.85],[80,44,1],[178,44,1],[78,82,1],[180,86,1]];
    at.forEach((p,i)=>{const q=PCH[(i*5+2)%PCH.length];badge(x,p[0],p[1],p[2]*(q[0]==='L'?1.05:1.28),q[0],q[1],q[2],q[3],(r()-.5)*.35)});
    badge(x,111,54,1.55,'L','H',RED,'#fff',-.1);badge(x,146,56,1.75,'L','W',lum(c)>.5?INK:'#fff',lum(c)>.5?'#fff':INK,.08);badge(x,110,73,1.5,'L','09','#e2691d',INK,.05);badge(x,147,76,1.35,'L','HW',NV,CR,-.06);
    script(x,0,46,74,{fill:RED,line:CR,edge:INK});script(x,256,46,74,{fill:RED,line:CR,edge:INK});for(let i=0;i<8;i++){const q=PCH[(i*3+1)%PCH.length];badge(x,[22,234,30,226,14,242,38,218][i],[70,70,88,88,106,106,26,26][i],1.35,q[0],q[1],q[2],q[3],(r()-.5)*.4)}
    seam(x,128)},
  checkzip(x){checks(x,256,128,16,8);for(const [X,Y,s] of[[158,42,1],[166,47,.8],[153,49,.7]]){x.fillStyle='rgba(190,40,40,.85)';for(let i=0;i<5;i++){const a=i/5*PI*2;x.beginPath();x.arc(X+Math.cos(a)*3*s,Y+Math.sin(a)*3*s,2.7*s,0,7);x.fill()}x.fillStyle=YL;x.beginPath();x.arc(X,Y,2*s,0,7);x.fill()}
    script(x,128,54,82,{fill:'#c4212c',line:'#fbf5e8'});pocket(x);seam(x,128)},
  archzip(x,c){x.fillStyle=c;x.fillRect(0,0,256,128);fade(x,256,128,.1,21);const l=lum(c)>.55,e=l?INK:CR;arch(x,'HOLLOWELL',128,102,58,14.5,.165,'#c4212c',e,3,.075);
    oval(x,128,68,10,5.2,'#c4212c',e);word(x,'09',128,68.4,7,e);x.fillStyle=e;x.fillRect(143,64.5,9,6);x.fillStyle='#1f4fa0';x.fillRect(143,64.5,3.6,3);x.fillStyle='#c4212c';x.fillRect(146.6,65.4,5.4,1);x.fillRect(143,68,9,1);pocket(x,l?'rgba(0,0,0,.3)':'rgba(0,0,0,.45)');
    arch(x,'ATHLETIC DEPT',0,92,56,9,.12,e,null,0);arch(x,'ATHLETIC DEPT',256,92,56,9,.12,e,null,0);word(x,'09',0,66,30,'#c4212c',e,3);word(x,'09',256,66,30,'#c4212c',e,3);seam(x,128)},
  stripezip(x,c){bars(x,256,128,c,INK,7);fade(x,256,128,.1,33);word(x,'HOLLOW',128,52,25,'rgba(20,18,22,.85)','#b9b7b4',2.2,{sy:1.25,sx:.72});badge(x,112,50,1.7,'L','H','#f2efe8','#8a8a8f',-.12);const r=rng(4);for(let i=0;i<40;i++){x.fillStyle=`rgba(236,228,211,${.3+r()*.5})`;x.fillRect(r()*256,r()*128,.6+r()*1.2,.6+r())}pocket(x,'rgba(0,0,0,.5)');word(x,'HW',0,54,40,CR,INK,3);word(x,'HW',256,54,40,CR,INK,3);seam(x,128)},
  rugby(x,c){bars(x,256,128,c,rug2(c),8);fade(x,256,128,.09,41);script(x,128,54,78,{fill:'#a8202c',line:CR,lw:6.5,noTail:1});word(x,'ATHLETIC DEPT',128,69,8.4,'#a8202c',CR,1.4);
    // little skater crest
    x.save();x.translate(154,30);x.fillStyle=INK;x.beginPath();x.arc(0,-5,1.8,0,7);x.fill();line(x,[0,-3,-1,1,-4,4,-2,7],INK,1.5);line(x,[-1,1,3,3,2,7],INK,1.5);line(x,[-5,-2,0,-2,5,-4],INK,1.2);line(x,[-6,7.6,6,7.6],INK,1.3);x.restore();word(x,'09',0,50,30,'#a8202c',CR,3);word(x,'09',256,50,30,'#a8202c',CR,3);seam(x,128)},
  blockpuffer(x,c){x.fillStyle=NV;x.fillRect(0,0,256,128);x.fillStyle=c;for(const X of[128,0,256]){x.beginPath();x.moveTo(X-46,0);x.lineTo(X+46,0);x.quadraticCurveTo(X+34,40,X+48,84);x.lineTo(X-48,84);x.quadraticCurveTo(X-34,40,X-46,0);x.fill()}
    x.fillStyle=YL;for(const X of[128,0,256])for(const s of[-1,1]){x.beginPath();x.moveTo(X+s*46,0);x.quadraticCurveTo(X+s*34,40,X+s*48,84);x.lineTo(X+s*57,84);x.quadraticCurveTo(X+s*46,38,X+s*62,0);x.fill()}
    badge(x,128,28,.95,'o','DEPT',INK,CR,0);for(let Y=6;Y<128;Y+=13){const g=x.createLinearGradient(0,Y-5,0,Y+5);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.38)');g.addColorStop(1,'rgba(255,255,255,.05)');x.fillStyle=g;x.fillRect(0,Y-5,256,10)}
    script(x,128,50,80,{fill:'#c4212c',line:CR,lw:7});word(x,'ATHLETIC DEPT',128,72,9.5,'#c4212c',CR,1.6);script(x,0,46,70,{fill:'#c4212c',line:CR});script(x,256,46,70,{fill:'#c4212c',line:CR});seam(x,128)},
  racer(x,c){x.fillStyle=c;x.fillRect(0,0,256,128);const r=rng(17);for(let i=0;i<60;i++){const X=r()*256,Y=60+r()*68;line(x,[X,Y,X+4+r()*8,Y+(r()-.5)*3],`rgba(255,255,255,${r()*.07})`,.7)}line(x,[108,88,113,106],'#b9bcc2',1.4);line(x,[148,88,143,106],'#b9bcc2',1.4);badge(x,147,42,.8,'o','HOLLOW',INK,CR,0);line(x,[70,22,186,22],'rgba(0,0,0,.5)',.8);line(x,[0,30,60,30],'rgba(0,0,0,.5)',.8);line(x,[196,30,256,30],'rgba(0,0,0,.5)',.8);line(x,[0,112,256,112],'rgba(0,0,0,.45)',.8);seam(x,128)},
  icejersey(x,c){const l=lum(c)>.6,b=l?INK:'#eceae4',o=l?c:c;x.fillStyle=b;x.fillRect(0,0,256,128);x.fillStyle=o;x.beginPath();x.moveTo(0,0);x.lineTo(256,0);x.lineTo(256,24);x.quadraticCurveTo(192,40,128,24);x.quadraticCurveTo(64,40,0,24);x.fill();
    x.fillStyle=o;x.fillRect(0,106,256,6);x.fillStyle=l?'#77777c':NV;x.fillRect(0,113.5,256,3);const r=rng(6);x.fillStyle='rgba(0,0,0,.06)';for(let X=0;X<256;X+=2)for(let Y=0;Y<128;Y+=2)if((X/2+Y/2)%2)x.fillRect(X,Y,.8,.8);
    arch(x,'HOLLOWELL',128,170,128,13,.082,o,l?null:NV,1.6);word(x,'09',128,74,38,o,NV,2.6,{sy:1.1});for(const X of[0,256]){arch(x,'HOLLOWELL',X,160,120,12,.085,o,l?null:NV,1.4);word(x,'09',X,72,46,o,NV,2.6,{sy:1.1})}badge(x,150,28,.7,'c','H',NV,CR,0);seam(x,128)},
  trackjkt(x,c){x.fillStyle=c;x.fillRect(0,0,256,128);fade(x,256,128,.07,51);x.fillStyle='#e9e6df';for(const X of[64,192]){x.fillRect(X-7,0,5,30);x.fillRect(X+2,0,5,30)}word(x,'HOLLO',107,48,14,'#c4212c',CR,2.2,{sx:.74});word(x,'WELL',149,48,14,'#c4212c',CR,2.2,{sx:.74});word(x,'SOUND DEPT 09',128,60,5.6,CR);line(x,[104,84,109,108],'#8c8f95',1.2);line(x,[152,84,147,108],'#8c8f95',1.2);x.fillStyle=CR;x.fillRect(150,112,9,4.5);x.fillStyle=RED;x.fillRect(150,112,4,4.5);script(x,0,44,74,{fill:'#c4212c',line:CR});script(x,256,44,74,{fill:'#c4212c',line:CR});seam(x,128)}
};
// ---------- sleeves: 128 x 128, the outside of the arm is at 32 and at 96 ----------
const SLV={
  patchbomber(x,c){x.fillStyle=c;x.fillRect(0,0,128,128);const r=rng(31);for(const X of[32,96])for(let i=0;i<9;i++){const q=PCH[(i*7+(X>40?3:0))%PCH.length];x.save();x.translate(X+[-9,9,0,-10,10,0,-8,9,0][i],[18,24,38,52,58,70,84,90,104][i]);x.scale(1.35,1);badge(x,0,0,q[0]==='L'?.95:1.12,q[0],q[1],q[2],q[3],(r()-.5)*.4);x.restore()}},
  checkzip(x){checks(x,128,128,8,8)},
  archzip(x,c){x.fillStyle=c;x.fillRect(0,0,128,128);fade(x,128,128,.09,61);const e=lum(c)>.55?INK:CR;for(const X of[32,96]){oval(x,X,44,12,11,YL,INK);oval(x,X,44,8,7.4,e==='#17161a'?CR:NV,INK);word(x,'H',X,44.6,9,YL,null,0,{sx:1.3});word(x,'HW',X,72,17,'#3a62b0',CR,2,{sx:1.2})}},
  stripezip(x,c){bars(x,128,128,c,INK,8);fade(x,128,128,.1,71)},
  rugby(x,c){bars(x,128,128,c,rug2(c),9);fade(x,128,128,.08,81)},
  blockpuffer(x,c){x.fillStyle=NV;x.fillRect(0,0,128,128);x.fillStyle=YL;for(const X of[0,64,128]){x.beginPath();x.moveTo(X-12,0);x.quadraticCurveTo(X-26,60,X-6,100);x.lineTo(X+6,100);x.quadraticCurveTo(X+26,60,X+12,0);x.fill()}},
  racer(x,c){x.fillStyle=c;x.fillRect(0,0,128,128);x.fillStyle='#e6e3dc';for(const X of[32,96]){x.fillRect(X-8,0,5.5,128);x.fillRect(X+2.5,0,5.5,128)}},
  icejersey(x,c){const l=lum(c)>.6,b=l?INK:'#eceae4';x.fillStyle=b;x.fillRect(0,0,128,128);x.fillStyle=c;x.fillRect(0,0,128,14);x.fillRect(0,56,128,7);x.fillRect(0,70,128,7);x.fillRect(0,114,128,14);x.fillStyle=l?'#77777c':NV;x.fillRect(0,64.5,128,4);for(const X of[32,96]){word(x,'09',X,36,17,c,NV,1.8,{sx:1.2});badge(x,X,92,1.15,'r','NITE',RED,CR,0)}},
  trackjkt(x,c){x.fillStyle=c;x.fillRect(0,0,128,128);fade(x,128,128,.06,91);x.fillStyle='#e9e6df';for(const X of[32,96]){x.fillRect(X-10,0,7,128);x.fillRect(X+3,0,7,128)}}
};
// ---------- pants: 128 x 256 for each leg, front at 64, outside of the leg at o, waist at the top ----------
const plaid=(x,w,h,a,b,l)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){x.fillStyle=b;x.fillRect(i,0,6,h);x.fillStyle=l;x.fillRect(i+10,0,1.2,h)}for(let j=0;j<h;j+=16){x.fillStyle=b;x.globalAlpha=.75;x.fillRect(0,j,w,6);x.globalAlpha=1;x.fillStyle=l;x.fillRect(0,j+10,w,1.2)}};
const LEG={
  scriptsweats(x,c,s,o){x.fillStyle=c;x.fillRect(0,0,128,256);fade(x,128,256,.08,101+s,1);const l=lum(c)>.55?INK:'#e9e6df';for(const d of[-5,0,5]){x.fillStyle=l;x.fillRect(o+d-.8,0,1.6,256)}
    if(s>0)script(x,o-s*17,98,128,{rot:PI/2,fill:'#c4212c',line:CR,edge:INK,lw:7.5,noTail:1});else{badge(x,o-s*16,70,1,'r','09',RED,CR,0);word(x,'DEPT',o-s*15,190,12,l,null,0,{rot:PI/2})}},
  trackers(x,c,s,o){x.fillStyle=c;x.fillRect(0,0,128,256);fade(x,128,256,.05,111);const q=mix(NV,'#5a4a8a',.35);x.fillStyle=q;x.beginPath();const i=o-s*52;x.moveTo(o-s*13,0);x.quadraticCurveTo(o-s*18,150,i+s*4,226);x.lineTo(i-s*10,256);x.lineTo(o+s*40,256);x.lineTo(o+s*40,0);x.fill();x.strokeStyle='#ddd6c6';x.lineWidth=1.3;x.beginPath();x.moveTo(o-s*13,0);x.quadraticCurveTo(o-s*18,150,i+s*4,226);x.lineTo(i-s*10,250);x.stroke();
    x.fillStyle='#ddd6c6';for(const d of[-6,-2,2,6])x.fillRect(o+d-.7,0,1.4,256);if(s<0)word(x,'HOLLOWELL',o-s*24,74,7.5,'#ddd6c6',null,0,{rot:PI/2})},
  carpenter(x,c,s,o){x.fillStyle=c;x.fillRect(0,0,128,256);fade(x,128,256,.08,121+s,1);const st=mix(c,'#f0e2c4',.55),g=x.createLinearGradient(0,30,0,200);g.addColorStop(0,'rgba(255,240,215,0)');g.addColorStop(.6,'rgba(255,240,215,.08)');g.addColorStop(1,'rgba(255,240,215,0)');worn(x,g,30,98,30,170);
    dbl(x,[34,84,94,84],st);dbl(x,[34,84,34,190],st);dbl(x,[93,84,93,190],st);dbl(x,[34,189,94,189],st);dbl(x,[o,0,o,256],st);dbl(x,[64+s*8,16,64+s*30,38],st);for(const [X,Y] of[[36,87],[92,87],[36,187],[92,187]]){x.fillStyle='#b9a27a';x.beginPath();x.arc(X,Y,1.3,0,7);x.fill()}x.fillStyle=mix(c,'#000000',.2);x.fillRect(o-s*6-6,70,12,4.5);line(x,[0,250,128,250],st,.5,[1.5,.9])},
  destroyer(x,c,s,o){x.fillStyle=c;x.fillRect(0,0,128,256);fade(x,128,256,.1,131+s,1);const g=x.createLinearGradient(0,20,0,230);g.addColorStop(0,'rgba(222,196,140,0)');g.addColorStop(.45,'rgba(176,148,98,.3)');g.addColorStop(1,'rgba(120,88,48,.26)');worn(x,g,14,114,20,220);for(let i=0;i<9;i++)line(x,[36+i,30+i*4,64-s*6,34+i*5,92-i,28+i*4],'rgba(240,230,205,.16)',1.4);
    const st='rgba(224,170,84,.85)';dbl(x,[o,0,o,256],st);dbl(x,[30,176,98,176],st);const U='#26365c',W='#d8c9a4';if(s>0){rip(x,62,112,17,17,41,U);rip(x,74,58,14,4.5,42,W);rip(x,52,76,12,3.6,43,W);rip(x,66,152,12,3.4,44,W)}else{rip(x,64,128,18,6.5,51,U);rip(x,66,54,18,5,52,W);rip(x,60,76,15,4.4,53,W);rip(x,68,98,14,4,54,W);rip(x,60,158,11,3,55,W)}line(x,[0,249,128,249],st,.6,[1.5,.9])},
  paintcargo(x,c,s,o){x.fillStyle=c;x.fillRect(0,0,128,256);fade(x,128,256,.06,141+s);const r=rng(144+s),P=lum(c)>.5?['#1d1d22','#3a62b0','#6a6a70','#1d1d22','#8a3a3a']:['#e9e6df','#8fa7d8','#e9e6df','#c4a24a'];for(let i=0;i<150;i++){x.fillStyle=P[r()*P.length|0];x.globalAlpha=.75;const X=22+r()*84,Y=26+r()*150;x.beginPath();x.ellipse(X,Y,.6+r()*2.4,.5+r()*1.2,r()*3,0,7);x.fill();if(r()<.1)line(x,[X,Y,X+(r()-.5)*2,Y+4+r()*9],x.fillStyle,.7)}x.globalAlpha=1;
    for(const Y of[108,120,132]){line(x,[24,Y,64,Y+4,104,Y],'rgba(0,0,0,.28)',1.2);line(x,[24,Y+1.6,64,Y+5.6,104,Y+1.6],'rgba(255,255,255,.3)',.7)}line(x,[34,62,64,70,94,62],'rgba(0,0,0,.25)',.9);if(s>0)badge(x,o-s*16,160,1.05,'r','NITE',YL,INK,0);dbl(x,[o,0,o,256],'rgba(0,0,0,.22)')},
  armor(x,c,s,o){x.fillStyle=mix(c,'#8d8155',.72);x.fillRect(0,0,128,256);fade(x,128,256,.16,151+s,1);for(let i=0;i<8;i++)line(x,[18,196+i*6,50+i*2,192+i*6,84,199+i*6,112,194+i*6],'rgba(240,232,205,.22)',1.2);rip(x,62-s*4,148,11,9,61+s,'#cbb98d');if(s>0)word(x,'09',o-s*16,116,26,YL,null,0,{});
    x.save();const r=rng(77);x.beginPath();x.moveTo(0,0);x.lineTo(128,0);x.lineTo(128,100);for(let X=128;X>=0;X-=3)x.lineTo(X,99+r()*7);x.closePath();x.clip();plaid(x,128,110,c,'rgba(70,52,84,.8)','#efe4c4');fade(x,128,110,.07,78);x.restore();for(let X=1;X<128;X+=2.2)line(x,[X,100+r()*3,X+(r()-.5)*2,106+r()*6],mix(c,'#efe4c4',r()*.7),.7);if(s<0)rip(x,60,66,12,3.6,79,'#cbb98d');for(let Y=122;Y<246;Y+=17)badge(x,o,Y,.5,'c','',mix(c,'#56604a',.8),'#6a5a34',0)},
  pinstripe(x,c,s,o){x.fillStyle=c;x.fillRect(0,0,128,256);const l=lum(c)>.5?'rgba(20,20,30,.35)':'rgba(235,232,245,.34)';for(let X=2;X<128;X+=5.3){x.fillStyle=l;x.fillRect(X,0,.75,256)}line(x,[64,0,64,256],'rgba(0,0,0,.35)',.9);line(x,[65.2,0,65.2,256],'rgba(255,255,255,.14)',.7);line(x,[64+s*8,10,64+s*26,34],'rgba(0,0,0,.4)',1)}
};
function pants(x,b,c){for(const s of[-1,1]){x.save();if(s>0)x.translate(128,0);x.beginPath();x.rect(0,0,128,256);x.clip();LEG[b](x,c,s,s>0?96:32);x.restore()}}
function seat(x,b,c){if(b==='armor'){plaid(x,128,64,c,'rgba(70,52,84,.8)','#efe4c4');return}x.fillStyle=c;x.fillRect(0,0,128,64);if(b==='pinstripe')for(let X=2;X<128;X+=4){x.fillStyle=lum(c)>.5?'rgba(20,20,30,.35)':'rgba(235,232,245,.34)';x.fillRect(X,0,.6,64)}else fade(x,128,64,.08,5);line(x,[64,6,64,60],'rgba(0,0,0,.35)',.6)}
// ---------- hats ----------
const HATS={
  snowbeanie(x){const g=x.createLinearGradient(0,0,0,48);g.addColorStop(0,'#7fb2e0');g.addColorStop(1,'#d9ebf6');x.fillStyle=g;x.fillRect(0,0,192,48);const r=rng(8);for(let k=0;k<2;k++)for(let i=-1;i<9;i++){const X=i*24+k*12,H=(k?15:22)+r()*8,B=k?46:40;x.fillStyle=k?'#5f7f9e':'#86a5c2';x.beginPath();x.moveTo(X,B);x.lineTo(X+13,B-H);x.lineTo(X+27,B);x.fill();x.fillStyle='#fafcff';x.beginPath();x.moveTo(X+7.5,B-H*.58);x.lineTo(X+13,B-H);x.lineTo(X+19,B-H*.58);x.lineTo(X+15.5,B-H*.42);x.lineTo(X+13,B-H*.6);x.lineTo(X+10,B-H*.42);x.fill()}
    x.fillStyle='#f3f8fc';x.fillRect(0,37,192,11);for(let i=0;i<34;i++){const X=r()*192,H=5+r()*6;x.fillStyle='#24463a';x.beginPath();x.moveTo(X-2.4,42);x.lineTo(X,42-H);x.lineTo(X+2.4,42);x.fill()}line(x,[84,30,90,40],'#c4212c',1.2);oval(x,112,42,11,4.4,INK,CR);word(x,'HOLLOW',112,42.3,4.6,CR)},
  xxlcap(x,c){x.fillStyle=c;x.fillRect(0,0,96,64);fade(x,96,64,.16,14);arch(x,'HOLLOWELL ATHLETIC',48,66,46,8.2,.115,'#f0ece2',null,0);oval(x,48,38,15,7.6,'#f0ece2');word(x,'XXL',48,38.6,10.5,c);word(x,'SPORT PROGRAM',48,53,7,'#f0ece2')}
};
// what each piece comes in when you first put it on
const COL={'shoes:court':'#1d5c46','shoes:redhigh':'#d3152c','shoes:icehigh':'#6db6ee','shoes:micmule':'#101013','shoes:hikers':'#9a7444','shoes:clogs':'#a65f28','top:patchbomber':'#e8e6e0','top:archzip':'#17694a','top:stripezip':'#7e2735','top:rugby':'#7f9c7c','top:blockpuffer':'#5a1f24','top:racer':'#0b0b0c','top:icejersey':'#5b93c9','top:trackjkt':'#1b1b20','bottom:scriptsweats':'#1d1d23','bottom:trackers':'#1d4a36','bottom:carpenter':'#3b2a28','bottom:destroyer':'#3b4a61','bottom:paintcargo':'#dedcd6','bottom:armor':'#c79a22','bottom:pinstripe':'#262a52','hat:xxlcap':'#1a7a68'};
return {TOPS,SLV,LEG,HATS,COL,pants,seat,RED,CR,INK,NV,YL,
  dress(L,k,v){const c=COL[k+':'+v];if(!c)return;L[{shoes:'shoeCol',top:'topCol',bottom:'botCol',hat:'hatCol'}[k]]=c},
  sw(k,v){const c=COL[k+':'+v];return c&&!SWATCH.includes(c)?[c].concat(SWATCH):SWATCH},// a piece's own color stays pickable
  // the shelf at the boutique: [key, name, line]
  SHELF:[['top:patchbomber','Patch leather bomber','White leather, forty patches, striped ribs. Takes any color. Drip +13.'],['top:racer','Stripe-sleeve racer jacket','Black leather, two white stripes down each arm. Drip +11.'],['top:blockpuffer','Color-block puffer','Three colors, one script, no neck. Drip +10.'],['bottom:armor','Half-plaid denim','Plaid to the knee, wrecked denim under it. Drip +10.'],['top:checkzip','Faded checker zip','Airbrushed checks and a red script. Drip +10.'],['bottom:destroyer','Shredded wide denim','More hole than jean. Drip +9.'],['bottom:paintcargo','Paint-splatter cargos','Somebody painted a room in these. Drip +9.'],['top:icejersey','Ice jersey long-sleeve','Number 09, any team color. Drip +8.'],['shoes:hikers','Rope-lace hikers','Suede, rubber toe, laces you can climb with. Drip +8.'],['shoes:clogs','Suede clogs','Outside shoes that feel like inside shoes. Drip +6.'],['hat:snowbeanie','Snow-day beanie','A whole ski trip printed on your head. Drip +6.'],['hat:xxlcap','Faded XXL cap','Sun-bleached snapback. Drip +5.']]};
})();
window.DROP=DROP;
