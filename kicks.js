// UNDAGROUND — v11.4 · three sneakers, painted here and shaped in g3d.js. Every mark on them is a microphone.
// Side-view units: f runs heel (-.1145) to toe (.2025), y is height off the floor. m.S/m.T/m.F turn those into canvas points.
const KICKS=(()=>{
const PI=Math.PI,BK='#101013',lum=c=>{const n=parseInt(c.slice(1),16);return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
const cat=(P,closed,n)=>{const o=[],N=P.length,g=i=>closed?P[(i+N)%N]:P[Math.max(0,Math.min(N-1,i))];n=n||8;for(let i=0;i<(closed?N:N-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}if(!closed)o.push(P[N-1]);return o};
const seg=(P,closed,n)=>{const o=[],N=P.length;n=n||6;for(let i=0;i<(closed?N:N-1);i++){const a=P[i],b=P[(i+1)%N];for(let k=0;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}if(!closed)o.push(P[N-1]);return o};
const path=(x,P,m,closed)=>{x.beginPath();P.forEach((p,i)=>{const q=m(p[0],p[1]);x[i?'lineTo':'moveTo'](q[0],q[1])});if(closed)x.closePath()};
function fill(x,m,P,c,o){o=o||{};x.save();path(x,o.hard?seg(P,1):cat(P,1),m,1);x.fillStyle=c;x.fill();if(o.edge){x.strokeStyle=o.edge;x.lineWidth=o.lw||.8;x.stroke()}x.restore()}
function run(x,m,P,c,lw,dash,hard){x.save();x.strokeStyle=c;x.lineWidth=lw||.6;x.lineCap='butt';x.lineJoin='round';if(dash)x.setLineDash(dash);path(x,hard?seg(P):cat(P),m);x.stroke();x.restore()}
const D=[1.9,1],sew=(x,m,P,c,hard)=>{run(x,m,P,'rgba(0,0,0,.55)',1.2,null,hard);run(x,m,P,c,.72,D,hard)};// a seam: the dent, then the thread
const net=(x,m,P,bg,ln,st,w,hard)=>{x.save();path(x,hard?seg(P,1):cat(P,1),m,1);x.fillStyle=bg;x.fill();x.clip();const Q=P.map(p=>m(p[0],p[1])),X=Q.map(q=>q[0]),Y=Q.map(q=>q[1]),x0=Math.min(...X)-6,x1=Math.max(...X)+6,y0=Math.min(...Y)-6,y1=Math.max(...Y)+6,H=y1-y0;x.strokeStyle=ln;x.lineWidth=w;
  for(let i=x0-H;i<x1+H;i+=st){x.beginPath();x.moveTo(i,y0);x.lineTo(i+H*.45,y1);x.stroke();x.beginPath();x.moveTo(i+H*.9,y0);x.lineTo(i-H*.2,y1);x.stroke()}x.restore()};
// the mark: a stage mic. Local units: head at 0,0 radius 1, handle runs to +x 4.4
function mic(x,m,cx,cy,s,rot,c,o){o=o||{};const C=Math.cos(rot),Z=Math.sin(rot),k=o.k||1,M=(a,b)=>m(cx+(a*C-b*Z)*s*k,cy+(a*Z+b*C)*s),head=[],H=o.hl||4.4;for(let i=0;i<22;i++){const a=i/22*PI*2;head.push([Math.cos(a)*1.16-.18,Math.sin(a)*1.12])}
  const body=[[1.05,.8],[1.42,.7],[1.62,.54],[H,.3],[H+.22,.18],[H+.22,-.18],[H,-.3],[1.62,-.54],[1.42,-.7],[1.05,-.8]];
  if(o.line){x.save();x.lineJoin='round';x.strokeStyle=o.line;x.lineWidth=o.lw||2;for(const P of[head,body]){path(x,seg(P,1,3),M,1);x.stroke()}x.restore()}
  if(o.cord)run(x,M,[[H+.2,0],[H+1,.1],[H+1.5,.9],[H+.9,1.5],[H+.2,1.1],[H+.7,.3],[H+2.2,.2]],c,o.cw||1);
  x.save();x.fillStyle=c;for(const P of[head,body]){path(x,seg(P,1,3),M,1);x.fill()}
  const g=o.gap||'rgba(255,255,255,.75)',w=o.gw||.5;path(x,head,M,1);x.clip();const g2=o.net||g;for(let i=-2;i<=2;i++){run(x,M,[[i*.5-.85,-1.2],[i*.5+.45,1.2]],g2,w,null,1);run(x,M,[[i*.5+.45,-1.2],[i*.5-.85,1.2]],g2,w,null,1)}x.restore();
  if(!o.plain)run(x,M,[[2,.08],[2.7,.06]],g,w*1.7,null,1)}
const holes=(x,m,L,r,c)=>L.forEach(p=>{const q=m(p[0],p[1]);x.beginPath();x.ellipse(q[0],q[1],r,r*1.15,0,0,7);x.fillStyle=c;x.fill()});
const nub=(x,w,h,a)=>{for(let i=0;i<w*h/5;i++){x.fillStyle=Math.random()<.5?`rgba(255,255,255,${Math.random()*a})`:`rgba(0,0,0,${Math.random()*a*2})`;x.fillRect(Math.random()*w,Math.random()*h,.8,.5)}};
// the tongue art sits in its own 80 x 120 corner of the sheet, the small plate under it
const TX=360,flat=(a,b)=>[a,b];
const SPEC={
 // black and white patent mule
 micmule:{acc:BK,shin:78,s:f=>.047,lift:.004,d:.0068,sock:1,hem:.118,
  top:[[0,0,.080,.170],[.12,0,.085,.150],[.24,0,.092,.124],[.34,.006,.099,.098],[.4,.0145,.104,.078],[.5,.018,.117,.046],[.6,.022,.133,.012],[.645,.029,.136,-.004],[.7,.038,.121,-.03],[.77,.0415,.097,-.056],[.85,.036,.081,-.082],[.93,.02,.076,-.098],[1,0,.077,-.103]],
  tongue:{y:.17,f:.019,w:.031,c:'#e2e2df'},lace:{c:'#dcdcd9',n:6,w:.0062,h:.0026},lining:'#f1f1ef',roll:null,
  paint(x,m,A){const S=m.S,T=m.T,F=m.F,W='#d6d6d3',st=lum(A)>.4?'rgba(0,0,0,.45)':'rgba(150,150,158,.8)';x.fillStyle=A;x.fillRect(0,0,360,140);
   // white toe box with its holes
   const tb=[[.178,-.02],[.178,.004],[.173,.02],[.16,.034],[.143,.0415],[.127,.041],[.1155,.033],[.111,.018],[.1095,0],[.1095,-.02]];fill(x,T,tb,W,{edge:'rgba(0,0,0,.6)',lw:1});for(let r=0;r<7;r++)for(let c=0;c<4;c++){const f=.168-r*.0098-c*c*.0012,X=.0045+c*.0088+(r%2?.0044:0);if(X<.0365-(r<1?.016:0)-(r<2?.004:0)&&f>.1165)holes(x,T,[[f,X]],.85,'#26262a')}
   run(x,T,[[.183,0],[.178,.023],[.163,.039],[.143,.0465],[.125,.0462],[.111,.038],[.106,.02],[.1045,0]],st,.6,D);run(x,T,[[.0885,.0],[.0885,.014]],st,.6,D);
   // white side panel, open to the sole
   const sp=[[.0725,.0905],[.05,.0955],[.026,.105],[.003,.1165],[-.007,.1135],[-.02,.099],[-.031,.08],[-.036,.06],[-.0365,.034],[.012,.034],[.02,.05],[.04,.064],[.06,.0785]];fill(x,S,sp,W,{hard:1,edge:'rgba(0,0,0,.65)',lw:1});
   run(x,S,[[.0795,.0925],[.066,.076],[.044,.0605],[.0245,.0475]],st,.6,D);run(x,S,[[.077,.0955],[.051,.1005],[.027,.11],[.002,.1225]],st,.6,D);run(x,S,[[-.0115,.1155],[-.025,.0995],[-.036,.08],[-.041,.06],[-.0415,.047]],st,.6,D);run(x,F,[[.64,.95],[.72,.94],[.85,.92],[1,.92]],st,.6,D);run(x,F,[[.36,.9],[.45,.91],[.55,.92],[.62,.93]],st,.6,D);
   // the mic: head toward the toe, handle climbing back, the way the old mark leaned
   mic(x,S,.0355,.0755,.0122,PI-.36,lum(A)>.85?BK:A,{hl:4.1,gap:'#d8d8d5',net:'rgba(225,225,222,.5)',gw:.55});
   const e=S(.0005,.1265);x.beginPath();x.arc(e[0],e[1],4,0,7);x.fillStyle='#b9bcc0';x.fill();x.beginPath();x.arc(e[0],e[1],2.1,0,7);x.fillStyle='#4a4a4e';x.fill()},
  sole(x,m,A){const P=m.P;x.fillStyle='#dededa';x.fillRect(0,140,360,50);run(x,P,[[.2,.0385],[.1,.0385],[0,.0385],[-.1,.0385],[-.1145,.0385]],'#8f8f8b',1.9,null,1);run(x,P,[[.2,.0385],[.1,.0385],[0,.0385],[-.1145,.0385]],'#e6e6e2',1.1,[4,1.3],1);
   const O=[[.2025,-.004],[.2025,.0125],[.055,.0125],[.052,.0088],[-.028,.0088],[-.0325,.0185],[-.1145,.0185],[-.1145,-.004]];fill(x,P,O,lum(A)>.6?'#26262a':BK,{hard:1});for(let f=-.112;f<.2;f+=.004)run(x,P,[[f,0],[f,f<-.034?.006:.0045]],'rgba(255,255,255,.1)',.6);run(x,P,[[.2,.0085],[.057,.0085]],'rgba(255,255,255,.12)',.5,null,1);
   // raised mic and speed lines on the heel wall
   mic(x,P,-.074,.0275,.0052,0,'#d2d2ce',{line:'#7d7d79',lw:1.5,gap:'#8c8c88',gw:.6,hl:3.8});run(x,P,[[-.03,.0315],[-.046,.0315]],'#c9c9c4',.8,null,1);run(x,P,[[-.034,.0265],[-.0445,.0265]],'#c9c9c4',.8,null,1);run(x,P,[[-.078,.0315],[-.092,.0315]],'#c9c9c4',.8,null,1);run(x,P,[[-.078,.0265],[-.088,.0265]],'#c9c9c4',.8,null,1)},
  tag(x,A){x.fillStyle='#e2e2df';x.fillRect(0,0,80,120);x.strokeStyle='#cfcfca';x.lineWidth=1;x.strokeRect(12,7,56,34);mic(x,flat,29,27,8,-.38,lum(A)>.85?BK:A,{k:1,hl:3.7,gap:'#e2e2df',gw:.8})},
  relief(p){p([[.0,-.02],[.0,.4],[.2,.46],[.37,.55],[.47,.02],[.37,-.02]],.003)}},
 // black suede high, ice sole, shark teeth
 icehigh:{acc:'#6db6ee',shin:8,s:f=>.037+.014*m01((.05-f)/.1),lift:.007,d:.0052,hem:.152,
  top:[[0,0,.074,.170],[.12,0,.080,.150],[.24,0,.089,.124],[.34,.006,.098,.098],[.4,.0145,.105,.078],[.5,.018,.124,.048],[.58,.0215,.146,.022],[.625,.026,.166,.006],[.66,.0335,.172,-.012],[.71,.0405,.163,-.034],[.78,.042,.149,-.06],[.86,.036,.150,-.084],[.94,.018,.158,-.1],[1,0,.160,-.1045]],
  tongue:{y:.234,f:.0165,w:.0355,c:'#8b9097'},lace:{c:'#141417',n:6,w:.0052,h:.0026,top:1},lining:null,roll:1,lock:1,
  paint(x,m,A){const S=m.S,T=m.T,F=m.F,G='#8e939a';x.fillStyle='#131316';x.fillRect(0,0,360,140);nub(x,360,140,.045);
   // clear side window over grey mesh
   const w=[[-.043,.071],[-.037,.088],[-.029,.1075],[-.022,.1125],[-.002,.1075],[.024,.0965],[.0465,.0835],[.0475,.0785],[.035,.0725],[-.005,.0675],[-.038,.0665]];x.save();path(x,cat(w,1),S,1);x.fillStyle=G;x.fill();x.clip();for(let j=0;j<11;j++)for(let i=0;i<20;i++){const q=S(-.05+i*.0056+(j%2)*.0028,.062+j*.0052);x.beginPath();x.ellipse(q[0],q[1],1.55,1,.5,0,7);x.fillStyle='#5b6067';x.fill()}const q0=S(-.04,.11),q1=S(.04,.07),g=x.createLinearGradient(q0[0],q0[1],q1[0],q1[1]);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.2)');x.fillStyle=g;x.fillRect(0,0,360,140);x.restore();
   const wo=[[-.0475,.0655],[-.0415,.09],[-.033,.1105],[-.023,.1165],[-.001,.1115],[.026,.1005],[.05,.086],[.0525,.0775],[.037,.0685],[-.005,.0635],[-.042,.0615],[-.0475,.0655]];sew(x,S,wo,A);
   // ankle line, heel counter
   sew(x,S,[[-.034,.1165],[-.028,.1265],[-.016,.1325],[.004,.134],[.0205,.1375]],A);sew(x,S,[[-.046,.092],[-.056,.099],[-.069,.0985],[-.084,.0885],[-.095,.082],[-.108,.086]],A);sew(x,S,[[-.049,.062],[-.0535,.0785],[-.0565,.0985]],A);
   // front overlays: two rows sweeping from the arch over the toe
   for(const k of[0,.0042])sew(x,S,[[.03+k,.047],[.043+k,.0615],[.064+k*.6,.0735],[.09,.0795+k],[.115,.0815+k]],A);sew(x,T,[[.112,.034],[.12,.022],[.124,.009],[.125,-.004]],A);sew(x,T,[[.117,.036],[.1255,.023],[.13,.009],[.131,-.004]],A);
   for(const k of[0,.004])sew(x,S,[[.054,.0835-k*.5],[.072,.088-k],[.09,.0935-k]],A);
   // moulded eyestays with holes
   const pl='#202025',E=[[[.083,.0945],[.0655,.1],[.0475,.1115],[.043,.1075],[.046,.099],[.06,.0905],[.078,.088]],[[.0405,.119],[.0275,.1285],[.0195,.1265],[.0195,.1185],[.03,.1105],[.0395,.1095]]];E.forEach(P=>{fill(x,S,P,pl,{edge:A,lw:.9});run(x,S,P.concat([P[0]]),'rgba(0,0,0,.6)',.5,[1,1.2])});holes(x,S,[[.073,.093],[.059,.0985],[.0495,.105],[.0345,.1155],[.026,.121]],1.5,'#050506');
   const cp=[[.0135,.1395],[.0165,.1505],[.0075,.1625],[-.005,.1665],[-.0125,.1615],[-.012,.15],[-.002,.138],[.0065,.135]];fill(x,S,cp,pl,{edge:A,lw:.9});holes(x,S,[[-.004,.159],[.0005,.151],[.0065,.1435]],1.7,'#050506');
   sew(x,F,[[.66,.93],[.72,.92],[.8,.9],[.9,.9],[1,.9]],A);
   // mic on the heel
   heelMic(x,F,A,'#131316')},
  sole(x,m,A){const P=m.P,ice=mix(A,'#dff1fb',.2);x.fillStyle='#17171a';x.fillRect(0,140,360,50);
   // white blade with the teeth, ice rubber under it
   fill(x,P,[[.2025,-.004],[.2025,.0085],[.15,.0095],[.12,.0125],[.1,.0185],[.07,.0165],[.062,.0235],[.0585,.0205],[.0475,.0315],[.046,.0245],[.033,.0385],[.034,.0265],[.018,.0435],[.0205,.028],[.0035,.0445],[.004,.02],[-.0025,-.004]],'#e4e6e8',{hard:1,edge:'rgba(0,0,0,.4)',lw:.6});
   fill(x,P,[[.2025,-.004],[.2025,.0125],[.15,.0125],[.12,.0128],[.09,.0112],[.05,.0088],[0,.0092],[-.004,-.004]],ice,{hard:1});fill(x,P,[[-.062,-.004],[-.066,.006],[-.09,.0125],[-.1145,.0135],[-.1145,-.004]],ice,{hard:1});for(const f of[.13,.105,.075,.05,.02])run(x,P,[[f,-.004],[f+.003,.0085]],'rgba(40,90,130,.35)',.8,null,1);
   // air window
   fill(x,P,[[-.03,.0155],[-.032,.0265],[-.078,.0285],[-.084,.0235],[-.08,.0165]],'#050506',{edge:'#3a3a40',lw:.9});fill(x,P,[[-.036,.0185],[-.037,.0245],[-.074,.0258],[-.078,.0225],[-.074,.019]],'#8f959b');run(x,P,[[-.04,.0225],[-.072,.0235]],'rgba(255,255,255,.55)',1.1);for(const f of[-.05,-.062])run(x,P,[[f,.0187],[f,.0252]],'#55595f',1);
   run(x,P,[[.2,.0305],[.12,.0305],[.07,.029]],'rgba(255,255,255,.1)',.7);run(x,P,[[-.03,.034],[-.06,.0385],[-.1145,.04]],'rgba(255,255,255,.12)',.8)},
  tag(x,A){const g=x.createLinearGradient(0,0,80,60);g.addColorStop(0,'#969ba2');g.addColorStop(.5,'#7f848b');g.addColorStop(1,'#92979e');x.fillStyle=g;x.fillRect(0,0,80,120);nub(x,80,120,.1);x.strokeStyle='rgba(0,0,0,.18)';x.strokeRect(9,6,62,56);mic(x,flat,46,20,8.8,PI/2+.42,'#0c0c0e',{hl:3.8,gap:'#878c93',gw:.9})},
  relief(p){}},
 // black, cement grey and red high
 redhigh:{acc:'#d3152c',shin:10,s:f=>.034+.013*m01((.03-f)/.08),lift:.007,d:.0055,hem:.152,
  top:[[0,0,.073,.170],[.12,0,.079,.150],[.24,0,.088,.124],[.34,.006,.098,.098],[.4,.0145,.106,.078],[.5,.018,.125,.046],[.58,.0215,.144,.018],[.625,.027,.156,.002],[.66,.0345,.158,-.014],[.71,.041,.150,-.034],[.78,.042,.146,-.06],[.86,.036,.156,-.084],[.93,.021,.171,-.101],[1,0,.176,-.108]],
  tongue:{y:.214,f:.0135,w:.0355,c:'#141416'},lace:{c:'#151518',n:7,w:.0052,h:.0026,top:1},lining:'#8f8f94',tab:1,roll:1,
  paint(x,m,A){const S=m.S,T=m.T,F=m.F,GR='#808086',th='rgba(140,140,148,.75)';x.fillStyle='#141416';x.fillRect(0,0,360,140);nub(x,360,140,.045);
   // rubber netting beside the laces and on the quarter
   net(x,S,[[.093,.0925],[.079,.1025],[.0655,.1095],[.056,.1],[.061,.0885],[.077,.0855]],'#050506','#4c4c53',4.2,1.25);net(x,S,[[.0355,.0935],[.0335,.1135],[.022,.128],[.0095,.1335],[-.013,.1165],[-.0265,.0985],[-.0205,.0885],[.01,.0865]],'#050506','#4c4c53',4.6,1.35);
   sew(x,S,[[.0385,.0915],[.0365,.1145],[.024,.1315],[.0095,.1375]],th);sew(x,S,[[.0405,.0895],[.01,.0825],[-.0225,.0845],[-.0345,.0985]],th);
   // toe seam and the wave down the side
   for(const k of[0,.0036]){sew(x,T,[[.118-k,.0385],[.1275-k,.026],[.132-k,.012],[.133-k,-.004]],th);sew(x,S,[[.1185-k,.0755],[.1,.0765+k],[.083,.0735+k],[.0665,.0785+k],[.054,.0835+k],[.0405,.0805+k],[.029,.0695+k],[.0195,.0665+k],[.006,.0705+k],[-.004,.0655+k],[-.0135,.0545+k]],th)}
   sew(x,S,[[-.05,.052],[-.057,.081],[-.0615,.107],[-.0725,.1285],[-.082,.1395]],th);
   // glossy strap from the top wing down to the heel, with its cut-out
   fill(x,S,[[-.001,.1415],[-.011,.1465],[-.0225,.1425],[-.04,.1205],[-.0525,.092],[-.0555,.0705],[-.0455,.068],[-.0315,.0885],[-.0125,.1165]],'#26262b',{hard:1,edge:'#050506',lw:1});fill(x,S,[[-.0165,.133],[-.0225,.1335],[-.037,.1155],[-.047,.091],[-.0425,.0875],[-.03,.1055]],'#08080a',{hard:1,edge:'#3b3b42',lw:.7});
   // cement wings
   const w1=[[.0625,.1065],[.0465,.1165],[.036,.1075],[.0345,.0935],[.0385,.0845],[.0455,.0845]],w2=[[.0165,.1405],[.0085,.1505],[-.0055,.1555],[-.0155,.1465],[-.0145,.1355],[-.0035,.1265],[.0055,.1285]];for(const P of[w1,w2])fill(x,S,P,GR,{hard:1,edge:'#5c5c61',lw:.9});
   const sq=(L,r)=>L.forEach(p=>{const d=r;fill(x,S,[[p[0]-d,p[1]-d*.8],[p[0]+d*.7,p[1]-d],[p[0]+d,p[1]+d*.8],[p[0]-d*.7,p[1]+d]],'#17171a',{hard:1})});sq([[.0545,.1062],[.0475,.1102],[.0492,.1015],[.0425,.1055],[.0452,.0955],[.0395,.0985],[.042,.0895]],.0019);sq([[.0095,.1415],[.0035,.1465],[-.0035,.1498],[.003,.1385],[-.0025,.1428],[-.009,.1455],[-.0035,.1342],[-.0088,.1382]],.0021);
   sew(x,F,[[.67,.92],[.74,.9],[.82,.88],[.9,.84],[1,.82]],th);heelMic(x,F,GR,'#141416')},
  sole(x,m,A){const P=m.P,GR='#6c6c74';x.fillStyle='#101013';x.fillRect(0,140,360,50);
   // cement forefoot, wing in the arch, white air unit, red rubber
   fill(x,P,[[.2025,-.004],[.2025,.0345],[.09,.0345],[.066,.0315],[.054,.0235],[.036,.0165],[.02,.0175],[.0085,.0265],[-.0005,.0445],[-.0125,.046],[-.0195,.036],[-.031,.019],[-.04,-.004]],GR,{hard:1,edge:'rgba(0,0,0,.5)',lw:.7});
   fill(x,P,[[-.0245,.0275],[-.0325,.0165],[-.0405,.0105],[-.1145,.0125],[-.1145,.0345],[-.07,.0345],[-.035,.0325]],'#d9d9d5',{hard:1,edge:'rgba(0,0,0,.45)',lw:.7});fill(x,P,[[-.039,.0165],[-.0395,.0265],[-.079,.0285],[-.0835,.0225],[-.079,.0175]],'#55555c',{edge:'#c9c9c6',lw:1.1});fill(x,P,[[-.043,.0195],[-.044,.0245],[-.074,.0258],[-.0775,.0225],[-.074,.0198]],'#a4a6ad');run(x,P,[[-.047,.0228],[-.072,.0237]],'rgba(255,255,255,.65)',1);
   fill(x,P,[[-.0385,-.004],[-.0405,.0105],[-.1145,.0125],[-.1145,-.004]],A,{hard:1});fill(x,P,[[.2025,-.004],[.2025,.0225],[.17,.0225],[.13,.021],[.1015,.0175],[.0965,.0115],[.099,-.004]],A,{hard:1,edge:'rgba(60,0,8,.6)',lw:.7});
   for(let y=.0045;y<.021;y+=.0036)run(x,P,[[.2015,y],[.15,y],[.103,y*.92]],'rgba(70,0,10,.4)',.55,null,1);for(let f=.106;f<.2;f+=.0042)run(x,P,[[f,.001],[f,.019]],'rgba(70,0,10,.22)',.5,null,1);run(x,P,[[.2,.0288],[.15,.0288],[.096,.0285]],'rgba(20,20,24,.75)',.9,[8,1.6],1);for(const f of[.075,.047,.0185])run(x,P,[[f,-.002],[f-.002,.0075]],'rgba(25,25,30,.7)',1.3,null,1);
   run(x,P,[[.052,.0305],[.03,.0262],[.014,.0305]],'rgba(255,255,255,.18)',1.4)},
  tag(x,A){x.fillStyle='#141416';x.fillRect(0,0,80,120);nub(x,80,120,.05);x.fillStyle='#2b2b30';x.fillRect(13,12,54,50);x.strokeStyle='rgba(150,150,158,.55)';x.lineWidth=.7;x.setLineDash([1.7,1.1]);x.strokeRect(14.5,13.5,51,47);x.setLineDash([]);mic(x,flat,49,24,8.8,PI/2+.5,A,{hl:3.2,gap:'#1a1a1e',gw:.75});run(x,flat,[[25,54],[32,50],[37,55],[43,51],[48,55],[56,50]],'#ececea',1.3)},
  relief(p){p([[.415,.62],[.435,.985],[.485,.985],[.5,.8],[.5,.62],[.475,.52]],.0042,1);p([[.565,.8],[.575,.985],[.625,.985],[.665,.93],[.655,.8],[.61,.72]],.0045,1)}}
};
function m01(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function mix(a,b,t){const p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16),f=s=>Math.round((p>>s&255)*(1-t)+(q>>s&255)*t);return '#'+((1<<24)|f(16)<<16|f(8)<<8|f(0)).toString(16).slice(1)}
// upright mic on the back of the heel. The sheet is mirrored there, so half of it is enough
function heelMic(x,F,c,g){const o=F(1,.62),M=(a,b)=>[o[0]-a*1.75,o[1]-b*1.42],hd=[];for(let i=0;i<=20;i++){const a=-PI/2+i/20*PI;hd.push([Math.cos(a)*5.6,12.6+Math.sin(a)*5.8])}hd.push([-1,18.4],[-1,6.8]);x.save();x.fillStyle=c;path(x,hd,M,1);x.fill();path(x,[[-1,5.8],[3.3,5.8],[2.9,3.4],[1.2,-13],[-1,-13.5]],M,1);x.fill();path(x,hd,M,1);x.clip();for(let i=-3;i<4;i++){run(x,M,[[i*2.8-6,5],[i*2.8+6,20]],g,.7,null,1);run(x,M,[[i*2.8+6,5],[i*2.8-6,20]],g,.7,null,1)}x.restore()}
function sheet(x,id,acc,m){const k=SPEC[id];x.save();x.beginPath();x.rect(0,0,360,140);x.clip();k.paint(x,m,acc);x.restore();x.save();x.beginPath();x.rect(0,140,360,50);x.clip();k.sole(x,m,acc);x.restore();
  x.save();x.translate(TX,0);x.beginPath();x.rect(0,0,80,120);x.clip();k.tag(x,acc);x.restore();
  x.save();x.translate(TX,120);x.fillStyle='#c6cacf';x.fillRect(0,0,80,35);mic(x,flat,20,17,8,0,'#2a2a2e',{gap:'#c6cacf',gw:.9,hl:4.2});x.fillStyle=k.tongue.c;x.fillRect(0,35,80,35);x.fillStyle=k.lining||acc;x.fillRect(40,35,40,35);x.restore()}
return {SPEC,sheet,cat}})();
window.KICKS=KICKS;
