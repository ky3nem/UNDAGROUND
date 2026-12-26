// UNDAGROUND v12.0 · the Beat Lab and the record crates
//  LAB    a real sixteen-step sequencer: eight tracks, an A and a B bar, swing, key and tempo. The game listens to what you
//         built (bounce, low end, tune, switch-up) and rates it. Rap on it in a studio session, sell it, or play it at home.
//  CRATES flip through a record shop with a limited number of flips. Thirty records, six sets. Records are samples in the Lab.
(()=>{
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pk=a=>a[Math.floor(Math.random()*a.length)];
const rng=s=>{let a=s*2654435761>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}};
Object.assign(ACH,{lab_one:'Made a beat',lab_90:'Ear like a producer',lab_sell:'Beat for sale',rec_one:'Dusty fingers',rec_set:'Full set',rec_all:'Every last one',rec_grail:'Holy grail'});

// =====================================================================
// RECORDS
// =====================================================================
const RG={soul:['Soul','#c98a4a'],jazz:['Jazz','#5a7fb8'],gospel:['Gospel','#b8a04a'],psych:['Psych','#a45ab0'],library:['Library','#4aa08a'],bossa:['Bossa','#b85a5a']};
const SETB={soul:'Every song you record is 2 points better.',jazz:'Cyphers give you a little longer to think.',gospel:'+3 mood every month.',psych:'+4 hype every month.',library:'Lab beats are rated 3 points higher.',bossa:'Heat cools off faster.'};
// id, title, artist, year, genre, how rare (1 common … 4 grail)
const REC=[
 ['s1','Don\'t Wait Up','The Odessa Four',1971,'soul',1],['s2','Kitchen Light','Marva Tillery',1974,'soul',1],['s3','Half a Letter','Lonnie Brisk',1969,'soul',2],['s4','Sunday Clothes','The Fontaine Sisters',1973,'soul',3],['s5','Say It to the Rain','Ruthie Vance',1968,'soul',4],
 ['j1','Corner Table','Eddie Marlin Trio',1959,'jazz',1],['j2','Smoke Break','The Hal Dorsey Five',1962,'jazz',1],['j3','Blue Elevator','Vernon Ames',1965,'jazz',2],['j4','After the Last Train','Ines Coleman',1961,'jazz',3],['j5','Live at the Lantern, Second Set','Eddie Marlin Trio',1964,'jazz',4],
 ['g1','Carry the Morning','Mt. Olive Youth Choir',1976,'gospel',1],['g2','River Road','Rev. Amos Tate',1970,'gospel',1],['g3','He Kept the Porch Light On','The Dawson Family',1972,'gospel',2],['g4','Tambourine Tuesday','Greater Hope Ensemble',1978,'gospel',3],['g5','Private Pressing for Mother Lee','Greater Hope Ensemble',1967,'gospel',4],
 ['p1','Lemon Staircase','The Velvet Weather',1968,'psych',1],['p2','Moth Parade','Glass Orchard',1970,'psych',1],['p3','Eleven Suns','Karavan Moon',1972,'psych',2],['p4','The Hallway Is Breathing','Glass Orchard',1969,'psych',3],['p5','Untitled (White Sleeve)','Karavan Moon',1971,'psych',4],
 ['l1','Industrial Moods Vol. 4','Studio Ferrante',1977,'library',1],['l2','Documentary Themes','G. Halloran',1975,'library',1],['l3','Underwater Investigation','Studio Ferrante',1979,'library',2],['l4','Tension Beds and Stingers','P. Lindqvist',1974,'library',3],['l5','Not for Broadcast','G. Halloran',1973,'library',4],
 ['b1','Tarde Lenta','Duo Marisol',1966,'bossa',1],['b2','Wet Sand','Paulo Vieira',1968,'bossa',1],['b3','Window Seat to Recife','Lucia Prado',1964,'bossa',2],['b4','Chuva Fina','Duo Marisol',1970,'bossa',3],['b5','Demos for a Friend','Lucia Prado',1963,'bossa',4]];
const DUD=[['Learn Dutch in a Weekend','Side B is just numbers.'],['Aerobics with Denise','Denise is not okay.'],['Christmas with the Andersens','There are eleven Andersens.'],['Truck Sounds in Stereo','It is exactly that.'],['A Salute to Local Bowling','Forty minutes. Two microphones. One lane.'],['Hits of the Accordion 6','You did not know there was a 5.']];
const RN=['','Common','Good find','Rare','Holy grail'],rec=id=>REC.find(r=>r[0]===id)||(window.HIDREC&&HIDREC[id])||null;
const own=()=>S&&S.recs||{},setOf=g=>REC.filter(r=>r[4]===g),hasSet=g=>setOf(g).every(r=>own()[r[0]]);
window.recCount=()=>REC.filter(r=>own()[r[0]]).length;window.recSets=()=>Object.keys(RG).filter(hasSet).length;window.recAll=()=>REC.every(r=>own()[r[0]]);window.recSet=g=>!!S&&hasSet(g);
window.giveRecs=n=>{S.recs=S.recs||{};for(let i=0;i<n;i++){const l=REC.filter(r=>r[5]<4&&!S.recs[r[0]]);if(l.length)S.recs[pk(l)[0]]=1}};
function gotRec(r){S.recs=S.recs||{};const dup=S.recs[r[0]];S.recs[r[0]]=(dup||0)+1;if(!dup){const s=hasSet(r[4]);ach('rec_one');if(r[5]===4)ach('rec_grail');if(s){ach('rec_set');log(`You have the whole ${RG[r[4]][0]} set. ${SETB[r[4]]}`,'big')}if(recAll())ach('rec_all')}if(window.DID)DID('dig',r);return !dup}

// ---------- what a record sounds like, played in whatever key the beat is in ----------
const MIN=[0,2,3,5,7,8,10,12],MAJ=[0,2,4,5,7,9,11,12];
const KITS={rage:{bpm:150,k:54,sc:MIN,in:'saw',sn:[8],hard:1},jerk:{bpm:142,k:55,sc:MIN,in:'sq',sn:[4,12]},plugg:{bpm:132,k:53,sc:MAJ,in:'bell',sn:[8]},dark:{bpm:124,k:52,sc:MIN,in:'pad',sn:[8]},pluggnb:{bpm:134,k:51,sc:MAJ,in:'keys',sn:[4,12]},digi:{bpm:152,k:57,sc:MAJ,in:'chip',sn:[4,12]}};
const sem=(sc,d)=>sc[((d%7)+7)%7]+12*Math.floor(d/7),low=n=>{while(n>38)n-=12;while(n<26)n+=12;return n};
const seedOf=id=>{let h=7;for(const c of id)h=h*31+c.charCodeAt(0)|0;return Math.abs(h)};
const chops={};const chopsOf=id=>{if(chops[id])return chops[id];const r=rng(seedOf(id)),P=[[0,3,4,5],[5,3,0,4],[0,5,1,4],[3,4,2,5],[0,2,3,4],[1,4,0,5]];return chops[id]={d:P[Math.floor(r()*P.length)],v:Math.floor(r()*3),o:r()<.5?0:12,r}};
function chop(R,j,k,sc,t,dur){const I=AU.rig.I,c=chopsOf(R[0]),d=c.d[j%4],n=x=>k+sem(sc,d+x),rare=R[5]||2,ch=[n(0),n(2),n(4)].concat(rare>1?[n(6)]:[]);
  I.h(t,.02);if(dur>.2)I.h(t+dur*.5,.012);// the crackle
  switch(R[4]){case'soul':I.keys(t,ch,dur,.05);I.bell(t+dur*.25,n(4)+12,dur*.6,.03);if(rare>2)I.saw(t,[n(0)+12,n(4)+12],dur,.03,{a:.06,cut:1500,voices:[-8,8]});break;
   case'jazz':I.keys(t,ch.map((x,i)=>x+(i%2?12:0)),dur*.8,.05);I.keys(t+dur*.5,[n(4)+12,n(1)+12],dur*.4,.028);if(rare>2)I.bell(t+dur*.3,n(8)+12,dur*.5,.035);break;
   case'gospel':I.saw(t,ch,dur,.06,{a:.03,cut:1300,voices:[-5,5]});I.keys(t,[n(0)-12],dur,.05);if(rare>2)I.saw(t+dur*.25,[n(7)+12],dur*.7,.035,{a:.1,cut:2400,voices:[-10,0,10]});break;
   case'psych':I.saw(t,ch,dur,.055,{a:.02,cut:3600,sweep:500,voices:[-18,18]});I.sq(t+dur*.25,n(4)+12,dur*.3,.03);if(rare>2)I.sq(t+dur*.6,n(6)+12,dur*.3,.03);break;
   case'library':[0,2,4,7].forEach((x,i)=>I.sq(t+i*dur/4,n(x)+12,dur/4,.04));I.keys(t,[n(0)-12,n(4)-12],dur,.045);if(rare>2)I.bell(t+dur*.75,n(9)+12,dur*.5,.04);break;
   default:[0,4,2,6].forEach((x,i)=>I.bell(t+i*dur/5,n(x),dur*.5,.05));I.keys(t,[n(0)-12],dur*.9,.05);if(rare>2)I.keys(t+dur*.5,[n(4)+12,n(6)+12],dur*.5,.03)}}
// the first few seconds of a record, on its own
function preview(R){const k=50+seedOf(R[0])%8,sc=['psych','library','jazz'].includes(R[4])?MIN:MAJ,bpm=78+seedOf(R[0])%26;AU.rig.start(bpm,(i,t,sp)=>{if(i<16&&i%4===0)chop(R,i/4,k,sc,t,sp*4);if(i===17)setTimeout(()=>AU.rig.stop(),500)})}

// ---------- sleeves ----------
const ART={};
function sleeve(R,sz){const key=R[0]+sz;if(ART[key])return ART[key];const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),r=rng(seedOf(R[0])),u=sz/100,G=RG[R[4]]||['','#888'],bone='#ddd8cc',ink='#0d0d0d';
  const lt=r()<.45;x.fillStyle=lt?bone:ink;x.fillRect(0,0,sz,sz);const A=lt?ink:bone,k=Math.floor(r()*5);x.save();x.beginPath();x.rect(6*u,20*u,88*u,74*u);x.clip();
  if(k===0){for(let i=0;i<7;i++){x.strokeStyle=i%3===1?G[1]:A;x.lineWidth=3.2*u;x.beginPath();x.arc(50*u,58*u,(8+i*6.4)*u,0,7);x.stroke()}}
  else if(k===1){for(let i=0;i<5;i++){x.fillStyle=i===2?G[1]:A;x.globalAlpha=.9;x.fillRect((8+i*17.6)*u,(24+r()*40)*u,13*u,80*u)}x.globalAlpha=1}
  else if(k===2){x.fillStyle=G[1];x.beginPath();x.arc((36+r()*28)*u,54*u,24*u,0,7);x.fill();x.fillStyle=A;for(let i=0;i<6;i++)x.fillRect(6*u,(56+i*6.6)*u,88*u,(1+i*.75)*u)}
  else if(k===3){for(let i=0;i<38;i++){x.fillStyle=r()<.16?G[1]:A;const s=(2+r()*7)*u;x.beginPath();x.arc((8+r()*84)*u,(22+r()*70)*u,s,0,7);x.fill()}}
  else{x.fillStyle=A;x.beginPath();x.moveTo(6*u,94*u);for(let i=0;i<=8;i++)x.lineTo((6+i*11)*u,(44+r()*30)*u);x.lineTo(94*u,94*u);x.fill();x.fillStyle=G[1];x.beginPath();x.arc(70*u,36*u,9*u,0,7);x.fill()}
  x.restore();x.fillStyle=A;x.textBaseline='top';x.font=`900 ${7*u}px Archivo,Arial,sans-serif`;x.fillText(R[1].toUpperCase().slice(0,30),6*u,5*u,88*u);x.font=`400 ${4.6*u}px "Space Mono",monospace`;x.fillText(R[2],6*u,13*u,88*u);
  // ring wear: it has been in a box for fifty years
  x.strokeStyle=lt?'rgba(0,0,0,.13)':'rgba(255,255,255,.1)';x.lineWidth=u;x.beginPath();x.arc(50*u,50*u,46*u,0,7);x.stroke();for(let i=0;i<26;i++){x.fillStyle='rgba(255,255,255,.14)';x.fillRect(r()*sz,r()<.5?r()*2*u:sz-r()*2*u,r()*7*u,u*.8)}
  return ART[key]=c.toDataURL('image/jpeg',.8)}
window.SLEEVE=sleeve;

// ---------- the crate ----------
const SPEC={Atlanta:['soul','gospel'],Charlotte:['gospel','jazz'],Phoenix:['psych','library'],Houston:['soul','psych'],'Los Angeles':['library','bossa'],'New York':['jazz','library'],Detroit:['soul','jazz'],Memphis:['soul','gospel'],Chicago:['jazz','gospel'],Philadelphia:['soul','library'],Dallas:['psych','gospel'],Cleveland:['psych','jazz'],Baltimore:['bossa','soul']};
const SHOP={Atlanta:'Peach Pit Records',Charlotte:'Second Spin',Phoenix:'Cactus Wax',Houston:'Bayou Breaks','Los Angeles':'Sunset Dubs','New York':'Stairwell Records',Detroit:'Assembly Line Vinyl',Memphis:'The Runout Groove',Chicago:'Third Rail Records',Philadelphia:'Corner Crate',Dallas:'Lone Needle',Cleveland:'Lakefront Listening',Baltimore:'Rowhouse Records'};
window.SHOPOF=c=>SHOP[c]||'The record shop';window.SPECOF=c=>(SPEC[c]||['soul','jazz']).map(g=>RG[g][0].toLowerCase()).join(' and ');
window.digRecords=city=>new Promise(res=>{city=city||S.city;
  const sp=SPEC[city]||['soul','jazz'],W=[0,50,30,15,6],have=r=>own()[r[0]]?.45:1,wt=r=>W[r[5]]*(sp.includes(r[4])?2.4:.7)*have(r),L=[];
  const pool=REC.slice();for(let i=0;i<13&&pool.length;i++){let tot=pool.reduce((a,r)=>a+wt(r),0),q=Math.random()*tot,j=0;for(;j<pool.length-1;j++){q-=wt(pool[j]);if(q<=0)break}const r=pool.splice(j,1)[0];L.push({r,p:Math.round(([0,6,11,22,44][r[5]]*(.55+Math.random()*.95)+2)*(1+S.tier*.35))})}
  const dd=DUD.slice().sort(()=>Math.random()-.5);for(let i=0;i<4;i++)L.splice(Math.floor(Math.random()*(L.length+1)),0,{d:dd[i],p:[1,2,3][i%3]});
  const hx=window.HIDDIG?HIDDIG(city):null;if(hx)L.splice(4+Math.floor(Math.random()*4),0,hx);
  let i=0,flips=perk('digger')?18:14,bag=[],heard={},busy=0;const mx=perk('digger')?3:2,mode=AU.mode;AU.music(null);
  const A=PAGE(SHOPOF(city),{cls:'dig',quit:'Leave',leave:()=>{finish();return false}});
  const FEEL=['','It\'s fine. It\'s pretty. You\'ve heard it before.','There\'s something in there. You could flip that.','Oh, that\'s good. Why is nobody holding this?','Your neck hair stood up. Don\'t say anything. Act normal.'];
  function finish(){if(A.over)return;AU.rig.stop();const cost=bag.reduce((a,x)=>a+x.p,0);S.money-=cost;const got=bag.map(x=>{if(x.d||x.hid)return x;x.nw=gotRec(x.r);return x});
    A.el.querySelector('.rbQuit').style.display='none';if(mode)AU.music(mode);else AU.home();
    if(!bag.length){A.close(1);result('Empty hands',`An hour in ${esc(SHOPOF(city))} and nothing spoke to you. Your fingers are black with dust.`,'Records');return res([])}
    A.B.innerHTML=`<div class="cuH">You brought home</div><div class="digBag">${got.map(x=>x.d?`<div><div class="digDud">${esc(x.d[0])}</div><b>${esc(x.d[0])}</b><small>${esc(x.d[1])}</small></div>`:x.hid?`<div><img src="${sleeve(x.r,220)}" alt=""><b>${esc(x.r[1])}</b><small>${esc(x.r[2])}</small></div>`:`<div class="r${x.r[5]}"><img src="${sleeve(x.r,220)}" alt="Sleeve of ${esc(x.r[1])}"><b>${esc(x.r[1])}</b><small>${esc(x.r[2])} · ${x.r[3]}</small><em>${RN[x.r[5]]}${x.nw?'':' · you had it'}</em></div>`).join('')}</div><p class="cuNote">${usd(cost)} spent. ${got.some(x=>x.r&&!x.hid&&!x.nw)?'You can sell doubles from your record shelf. ':''}Use records on the Sample track in the Beat Lab.</p><button type="button" class="cta cuGo">Head home</button>`;
    const best=Math.max(0,...got.map(x=>x.r?x.r[5]||0:0));AU.play(best>2?'good':'cash');log(`${SHOPOF(city)}: ${got.map(x=>x.d?x.d[0]:x.r[1]).join(', ')}. ${usd(cost)}.`,best>2?'good':'');got.forEach(x=>{if(x.hid)x.hid()});
    A.Q('.cuGo').onclick=()=>{A.close(1);AU.play('close');res(got)}}
  const draw=dir=>{const x=L[i],in_=bag.includes(x),cost=bag.reduce((a,b)=>a+b.p,0),left=L.length-i-1;
    A.B.innerHTML=`<div class="digTop"><span><b>${flips}</b> flips left</span><span><b>${bag.length}/${mx}</b> in hand</span><span><b>${usd(S.money-cost)}</b> on you</span></div>
     <div class="digCr"><div class="digBk">${[3,2,1].map(k=>L[i+k]?`<i style="--k:${k}"></i>`:'').join('')}</div><div class="digSl ${dir||''}">${x.d?`<div class="digDud">${esc(x.d[0])}</div>`:`<img src="${sleeve(x.r,360)}" alt="Sleeve: ${esc(x.r[1])} by ${esc(x.r[2])}">`}<span class="digP">${usd(x.p)}</span></div></div>
     <div class="digIn"><b>${esc(x.d?x.d[0]:x.r[1])}</b><small>${x.d?'Various':esc(x.r[2])}${x.d?'':` · ${x.r[3]} · ${(RG[x.r[4]]||['?'])[0]}`}${x.r&&own()[x.r[0]]?' · you own this':''}</small><p>${heard[i]?(x.d?x.d[1]:x.hid?x.feel:FEEL[x.r[5]]):'Hold it to the light. Or put the needle on it.'}</p></div>
     <div class="digBt"><button type="button" class="ghost" data-a="hear" ${heard[i]||flips<1?'disabled':''}>${heard[i]?'Heard it':'Listen · 1 flip'}</button><button type="button" class="${in_?'ghost':'cta'}" data-a="keep">${in_?'Put it back':'Take it'}</button><button type="button" class="ghost" data-a="next" ${left<1||flips<1?'disabled':''}>${left<1?'End of the crate':'Next ›'}</button></div>
     <button type="button" class="ghost cuGo" data-a="done">${bag.length?`Pay ${usd(cost)} and go`:'Leave with nothing'}</button>`};
  const act=a=>{if(A.over||busy)return;const x=L[i];
    if(a==='next'&&flips>0&&i<L.length-1){flips--;i++;AU.rig.stop();AU.play('tap');draw('in')}
    else if(a==='hear'&&!heard[i]&&flips>0){flips--;heard[i]=1;if(x.r)preview(x.r);else AU.play('scratch');draw()}
    else if(a==='keep'){const j=bag.indexOf(x);if(j>=0)bag.splice(j,1);else{if(bag.length>=mx){AU.play('bad');return toast(`Your hands are full. ${mx} is the limit.`)}if(S.money-bag.reduce((q,b)=>q+b.p,0)<x.p){AU.play('bad');return toast('You can\'t cover it.')}bag.push(x)}AU.play('slap');draw()}
    else if(a==='done')finish()};
  A.B.onclick=e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)};
  // swipe the sleeve to flip
  let sx=null;A.B.addEventListener('pointerdown',e=>{if(e.target.closest('.digSl'))sx=e.clientX});A.B.addEventListener('pointerup',e=>{if(sx!=null&&sx-e.clientX>40)act('next');sx=null});
  draw()});
function shelf(){const A=PAGE('Record shelf',{done:()=>AU.rig.stop()});const dr=()=>{A.B.innerHTML=`<p class="cuNote">${recCount()} of ${REC.length} records. Tap one to hear it. A full set changes the game a little.</p>${Object.keys(RG).map(g=>`<div class="cuH">${RG[g][0]} <small>${hasSet(g)?'✱ ':''}${SETB[g]}</small></div><div class="recRow">${setOf(g).map(r=>{const n=own()[r[0]];return n?`<button type="button" data-r="${r[0]}"><img src="${sleeve(r,160)}" alt=""><b>${esc(r[1])}</b><small>${RN[r[5]]}</small>${n>1?`<em data-dup="${r[0]}">sell ×${n-1}</em>`:''}</button>`:'<div class="recNo"><span>?</span></div>'}).join('')}</div>`).join('')}${Object.keys(own()).filter(k=>!REC.find(r=>r[0]===k)&&rec(k)).length?`<div class="cuH">No label</div><div class="recRow">${Object.keys(own()).filter(k=>!REC.find(r=>r[0]===k)&&rec(k)).map(k=>`<button type="button" data-r="${k}"><img src="${sleeve(rec(k),160)}" alt=""><b>${esc(rec(k)[1])}</b><small>no price</small></button>`).join('')}</div>`:''}`};
  A.B.onclick=e=>{const d=e.target.closest('[data-dup]'),b=e.target.closest('[data-r]');if(d){const r=rec(d.dataset.dup),n=S.recs[r[0]]-1,m=n*[0,6,16,60,240][r[5]]*(1+S.tier);S.recs[r[0]]=1;S.money+=m;AU.play('cash');toast(`+${usd(m)}`,'Sold your doubles');dr()}else if(b){AU.init();preview(rec(b.dataset.r))}};dr()}
window.openShelf=shelf;

// =====================================================================
// THE SEQUENCER
// =====================================================================
const TRK=[['k','Kick'],['s','Snare'],['h','Hats'],['o','Open hat'],['p','Rim'],['b','808'],['m','Melody'],['c','Sample']],DR='kshop',MEL='bm';
const E16='................',blank=()=>{const o={};TRK.forEach(t=>o[t[0]]=E16);return o},put=(s,i,c)=>s.slice(0,i)+c+s.slice(i+1);
const SW=[['Straight',0],['Swung',.16],['Loose',.3]];
// play one sixteenth of a pattern. on: which layers (the studio session asks for the melody alone during its count-in)
function step(p,i,t,sp,on,solo){const I=AU.rig.I,K=KITS[p.g]||KITS.rage,k=i%16,bi=Math.floor(i/16)%4,P=solo?p[solo]:bi===3&&p.B?p.B:p.A,t2=t+(k%2?sp*SW[p.sw||0][1]:0);on=on||{m:1,b:1,d:1};
  const next=(s,j)=>{for(let q=1;q<16;q++)if(s[(j+q)%16]!=='.')return q;return 16};
  if(on.d){if(P.k[k]!=='.')I.k(t2,.5);if(P.s[k]!=='.')I.s(t2,.32);if(P.h[k]==='x')I.h(t2,k%4?.065:.09);else if(P.h[k]==='r')for(let q=0;q<3;q++)I.h(t2+q*sp/3,.06);if(P.o[k]!=='.')I.h(t2,.1,true);if(P.p[k]!=='.')I.stick(t2,.07)}
  if(on.b&&P.b[k]!=='.'){const n=low(p.k+sem(K.sc,+P.b[k]));I.b(t2,n,sp*Math.min(7,next(P.b,k))*.95,.4,null,K.hard?1:0)}
  if(on.m){if(P.m[k]!=='.'){const n=p.k+sem(K.sc,+P.m[k]),ln=Math.min(4,next(P.m,k));if(K.in==='saw')I.saw(t2,[n+12],sp*ln*.8,.085,{cut:4200,voices:[-10,0,10]});else if(K.in==='pad'){I.sq(t2,n,sp*ln*.9,.055);I.saw(t2,[n-12],sp*ln,.05,{a:.05,cut:900,voices:[-8,8]})}else if(K.in==='keys')I.keys(t2,[n+12,n+(K.sc===MAJ?16:15)],sp*ln*1.4,.045);else if(K.in==='bell')I.bell(t2,n+12,sp*5,.085);else I.sq(t2,n+(K.in==='chip'?12:0),sp*ln*.7,.07)}
    if(P.c[k]!=='.'&&p.rec&&rec(p.rec))chop(rec(p.rec),+P.c[k]-1,p.k,K.sc,t2,sp*Math.min(8,next(P.c,k)))}}
// ---------- how good is it, and what would help ----------
const on=(s,i)=>s[i]!=='.',cnt=s=>[...s].filter(c=>c!=='.').length,idx=s=>[...s].map((c,i)=>c!=='.'?i:-1).filter(i=>i>=0);
function judge(p){const K=KITS[p.g],A=p.A,B=p.B||A,tips=[];const tip=(w,t)=>tips.push([w,t]);
  const sn=idx(A.s),want=K.sn,hit=want.filter(i=>on(A.s,i)).length/want.length,ks=idx(A.k),hs=cnt(A.h)+cnt(A.o);
  let bn=hit*.34-Math.max(0,sn.length-want.length-2)*.06;if(hit<1)tip(.3,want.length>1?'Put the snare on 5 and 13. That\'s where people nod.':'Put the snare on 9. This sound lives in half time.');
  bn+=on(A.k,0)?.14:0;if(!on(A.k,0))tip(.2,'Start the bar with a kick.');
  bn+=ks.length>=2&&ks.length<=7?.12:ks.length?.04:0;if(ks.length<2)tip(.18,'It needs more kick.');if(ks.length>7)tip(.12,'Too many kicks. Let it breathe.');
  const syn=ks.filter(i=>i%4).length;bn+=syn?.14:0;if(ks.length&&!syn)tip(.14,'Move a kick off the beat, like step 4, 7 or 11.');
  bn+=hs>=5&&hs<=15?.14:hs?.06:0;if(hs<5)tip(.12,'The hats are thin. Fill them in.');const orn=[...A.h].includes('r')||cnt(A.o)||cnt(A.p);bn+=orn?.12:0;if(hs>=5&&!orn)tip(.1,'Add a hat roll or an open hat so it has a face.');
  const bs=idx(A.b),lk=bs.length?bs.filter(i=>on(A.k,i)).length/bs.length:0,bp=new Set([...A.b].filter(c=>c!=='.')).size;
  let lo=bs.length?.16:0;if(!bs.length)tip(.4,'There\'s no 808. That\'s the whole bottom half.');lo+=on(A.b,0)?.22:0;if(bs.length&&!on(A.b,0))tip(.18,'Land an 808 on step 1.');lo+=lk>=.5?.24:lk*.3;if(bs.length&&lk<.5)tip(.16,'Line the 808 up with the kick more often.');lo+=bp>=2?.2:0;if(bs.length&&bp<2)tip(.15,'The 808 never moves. Change a note.');lo+=bs.length>=2&&bs.length<=7?.18:.05;if(bs.length>7)tip(.12,'The 808 is stepping on itself. Take some out.');
  const mn=idx(A.m),mv=mn.map(i=>+A.m[i]),md=new Set(mv).size,cs=idx(A.c),cd=new Set(cs.map(i=>A.c[i])).size;let tu=0;
  const iv=mv.slice(1).map((v,i)=>Math.abs(v-mv[i])),av=iv.length?iv.reduce((a,b)=>a+b,0)/iv.length:0,h1=A.m.slice(0,8),h2=A.m.slice(8),same=[...h1].filter((c,i)=>(c!=='.')===(h2[i]!=='.')).length/8;
  const mel=mn.length?(mn.length>=3&&mn.length<=11?.26:.1)+(md>=3?.24:md>1?.12:0)+(av&&av<=3?.18:av?.06:0)+([0,2,4,7].includes(mv[0])?.1:0)+(same>=.5&&h1!==h2?.22:same>=.5?.12:0):0;
  const smp=p.rec&&cs.length?(cs.length>=2&&cs.length<=8?.4:.2)+(cd>=2?.25:0)+(on(A.c,0)?.15:0)+(cd>=3?.1:0):0;tu=Math.min(1,Math.max(mel,smp)+Math.min(mel,smp)*.35);
  if(!mn.length&&!smp)tip(.45,'It has no tune. Try the melody, or a record on the Sample track.');else if(mel>=smp){if(md<3)tip(.16,'The melody needs a third note.');if(av>3)tip(.12,'The melody jumps around. Walk it instead.');if(mn.length>11)tip(.12,'The melody never stops talking.');if(same>=.5&&h1===h2)tip(.08,'The second half repeats the first exactly. Change the ending.');if(same<.5)tip(.12,'Give the melody a rhythm it comes back to.')}else if(cd<2)tip(.14,'Use more than one chop.');
  let df=0,tt=0;TRK.forEach(([q])=>{for(let i=0;i<16;i++){if(A[q][i]!=='.'||B[q][i]!=='.'){tt++;if(A[q][i]!==B[q][i])df++}}});const dr=tt?df/tt:0,swt=!p.B||dr===0?.12:dr<.06?.45:dr<=.6?1:.6;if(swt<.4)tip(.13,'Bar B is the same as A. Switch something up.');if(dr>.6)tip(.06,'Bar B sounds like a different song.');
  const r={bounce:cl(bn,0,1),low:cl(lo,0,1),tune:cl(tu,0,1),swt};r.tot=r.bounce*.31+r.low*.25+r.tune*.3+r.swt*.14;r.tip=tips.sort((a,b)=>b[0]-a[0]).map(t=>t[1])[0]||'Don\'t touch it.';return r}
const recB=p=>{const r=p.rec&&(on(p.A.c,0)||cnt(p.A.c)+cnt((p.B||p.A).c)>0)&&rec(p.rec);return r?[0,2,3,5,8][r[5]||4]*(window.perk&&perk('tape')?2:1):0};
const rate=(p,J)=>cl(Math.round(S.prod*.48+J.tot*46+recB(p)+S.studio*1.2+(recSet('library')?3:0)),5,99);

// a starting point: right for the sound, but nobody's idea of finished
function rough(g){const K=KITS[g],r=a=>pk(a),p={g,k:K.k,bpm:K.bpm,sw:g==='plugg'||g==='pluggnb'?1:0,A:blank(),B:null,rec:null},set=(q,l,c)=>l.forEach((i,j)=>p.A[q]=put(p.A[q],i,Array.isArray(c)?c[j%c.length]:c));
  const k=r([[0,10],[0,6,10],[0,3,10],[0,8]]);set('k',k,'x');set('s',K.sn,'x');set('h',[0,2,4,6,8,10,12,14],'x');set('b',k.slice(0,2),'0');const m=r([[0,4,8,12],[0,3,6,12],[0,6,8]]);let v=r([0,2,4]);m.forEach(i=>{p.A.m=put(p.A.m,i,String(v));v=cl(v+r([-2,-1,1,2]),0,7)});return p}
const NAMES=['COLD HALLWAY','NIGHT BUS','GLASS TEETH','PORCH LIGHT','SHOEBOX','ELEVATOR 9','SLEEP DEBT','MOTEL POOL','FAKE DIAMOND','STATIC KISS','GHOST KITCHEN','LOW BATTERY','PARKING LEVEL 3','WET PAINT','NO CEILING FAN','LAUNDRY DAY','TWO PERCENT','WRONG FLOOR'];
const L=()=>{if(!S.lab2)S.lab2={b:[],id:1,roy:0,sold:[],draft:null};return S.lab2};window.LABST=L;
let NW=null;
function openLab(from){if(!S||S.dead)return;AU.init();const D=L(),dr=from?JSON.parse(JSON.stringify(from.p)):D.draft?JSON.parse(JSON.stringify(D.draft)):rough(S.genre);
  let p=dr,cur='k',bar='A',play=0,nm=from?from.n+' 2':pk(NAMES),J=judge(p),dirty=!!D.draft&&!from,raf=0,last=-1,edit=0;const mode=AU.mode;AU.music(null);const undo=[];
  const A=PAGE('Beat Lab',{cls:'labP',key:e=>{if(e.code==='Space'&&e.target.tagName!=='INPUT'){e.preventDefault();toggle()}},done:()=>{cancelAnimationFrame(raf);AU.rig.stop();if(mode)AU.music(mode);else AU.home();D.draft=p}});
  A.B.innerHTML=`<div class="lbSet"><div class="lbG">${GENRES.map(g=>`<button type="button" data-g="${g[0]}">${g[1]}</button>`).join('')}</div><div class="lbK"><span><button type="button" data-n="bpm-" aria-label="Slower">−</button><b id="lbBpm"></b><button type="button" data-n="bpm+" aria-label="Faster">+</button></span><span><button type="button" data-n="key-" aria-label="Lower key">−</button><b id="lbKey"></b><button type="button" data-n="key+" aria-label="Higher key">+</button></span><button type="button" id="lbSw"></button></div></div>
   <div class="lbOv" id="lbOv">${TRK.map(t=>`<button type="button" data-t="${t[0]}"><span>${t[1]}</span><canvas></canvas></button>`).join('')}</div>
   <div class="lbTb"><div class="lbAB"><button type="button" data-bar="A">A</button><button type="button" data-bar="B">B</button><button type="button" data-cp="1" aria-label="Copy bar A to bar B">A→B</button><button type="button" id="lbUndo">Undo</button><button type="button" id="lbClr" aria-label="Clear this track">Clear</button><button type="button" id="lbNew" aria-label="Rough out a new idea">New</button></div></div>
   <div class="lbEd" id="lbEd"></div>
   <div class="lbJ" id="lbJ"></div>
   <div class="lbFt"><button type="button" class="ghost" id="lbPlay">▶ Play</button><button type="button" class="cta" id="lbSave">Bounce it · ✱</button></div>`;
  const Q=A.Q,cv={};A.B.querySelectorAll('.lbOv [data-t]').forEach(b=>cv[b.dataset.t]=b.querySelector('canvas'));
  const KEYN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],P=()=>{if(bar==='B'&&!p.B)p.B=JSON.parse(JSON.stringify(p.A));return p[bar]};
  const keep=()=>{undo.push(JSON.stringify(p));if(undo.length>30)undo.shift()};
  function run(){AU.rig.start(p.bpm,(i,t,sp)=>step(p,i,t,sp,null,edit?bar:null));play=1;Q('#lbPlay').textContent='■ Stop'}
  function toggle(){if(play){AU.rig.stop();play=0;last=-1;Q('#lbPlay').textContent='▶ Play';over()}else run()}
  function over(){const b=play&&AU.rig.beat(),s=b?Math.floor(b.b*4):-1,k=s<0?-1:((s%16)+16)%16;TRK.forEach(([q])=>{const c=cv[q],r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h}const x=c.getContext('2d'),cw=w/16,pt=p[bar]||p.A,s=pt[q];x.clearRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=i===k?'rgba(255,255,255,.32)':Math.floor(i/4)%2?'rgba(255,255,255,.05)':'rgba(255,255,255,.1)';x.fillRect(i*cw+d*.5,d,cw-d,h-2*d);if(s[i]!=='.'){x.fillStyle=i===k?'#ff2a3c':'#fff';if(MEL.includes(q)){const bh=h*.3;x.fillRect(i*cw+d*.5,(h-bh-d)*(1-+s[i]/7),cw-d,bh)}else if(s[i]==='r')for(let z=0;z<3;z++)x.fillRect(i*cw+d*.5+z*(cw-d)/3,d+h*.15,(cw-d)/3-d*.6,h*.7);else x.fillRect(i*cw+d*.5,d+h*.15,cw-d,h*.7-d)}}});
    if(k!==last){last=k;Q('#lbEd').querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('ph',+b.dataset.s===k))}}
  const loop=()=>{if(A.over)return;if(play)over();raf=requestAnimationFrame(loop)};
  function meters(){J=judge(p);const q=rate(p,J);Q('#lbJ').innerHTML=`<div class="lbM">${[['Bounce',J.bounce],['Low end',J.low],['Tune',J.tune],['Switch-up',J.swt]].map(m=>`<span><small>${m[0]}</small><i><b style="width:${Math.round(m[1]*100)}%"></b></i></span>`).join('')}</div><p><b>${GRADE(q)}</b><span>${J.tip}</span></p>`}
  function ed(){const E=Q('#lbEd'),t=TRK.find(t=>t[0]===cur),s=P()[cur];A.B.querySelectorAll('.lbOv [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===cur));
    if(MEL.includes(cur)){E.className='lbEd roll';E.innerHTML=`<div class="lbRoll">${[7,6,5,4,3,2,1,0].map(r=>Array.from({length:16},(_,i)=>`<i data-s="${i}" data-r="${r}" class="${+s[i]===r&&s[i]!=='.'?'on':''} ${i%4===0?'q':''} ${r===0||r===7?'rt':''}"></i>`).join('')).join('')}</div>`}
    else{E.className='lbEd';const smp=cur==='c',my=Object.keys(own()).filter(rec);E.innerHTML=(smp?`<div class="lbRec">${my.length?`<button type="button" data-rec="" class="${p.rec?'':'on'}">None</button>`+my.map(k=>`<button type="button" data-rec="${k}" class="${p.rec===k?'on':''}"><img src="${sleeve(rec(k),80)}" alt="">${esc(rec(k)[1])}</button>`).join(''):'<p>You don\'t own any records yet. Go digging: Studio, then Dig for records.</p>'}</div>`:'')+`<div class="lbPads">${[...s].map((c,i)=>`<button type="button" data-s="${i}" class="${c!=='.'?'on':''} ${c==='r'?'rl':''} ${i%4===0?'q':''}" aria-label="${t[1]} step ${i+1}">${smp&&c!=='.'?c:c==='r'?'≡':i+1}</button>`).join('')}</div>`}
    last=-1}
  function all(){A.B.querySelectorAll('[data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===p.g));A.B.querySelectorAll('[data-bar]').forEach(b=>b.classList.toggle('on',b.dataset.bar===bar));Q('#lbBpm').textContent=p.bpm+' BPM';Q('#lbKey').textContent=KEYN[p.k%12]+(KITS[p.g].sc===MIN?'m':'');Q('#lbSw').textContent=SW[p.sw||0][0];ed();meters();over()}
  const hear=(q,i)=>{if(play||!AU.rig.I)return;const c=P()[q][i];if(c==='.')return;const solo={g:p.g,k:p.k,bpm:p.bpm,sw:0,rec:p.rec,A:Object.assign(blank(),{[q]:put(E16,0,c)}),B:null};AU.rig.start(p.bpm,(j,t,sp)=>{if(j===0)step(solo,0,t,sp);if(j===4)setTimeout(()=>{if(!play)AU.rig.stop()},60)})};
  // paint with one finger: the first cell decides whether you're adding or erasing
  let pv=null;const paint=(el,first)=>{if(!el||el.dataset.s==null||!Q('#lbEd').contains(el))return;const i=+el.dataset.s,q=cur,o=P()[q][i];
    if(MEL.includes(q)){const r=el.dataset.r;if(first){keep();pv=o===r?'.':r}const v=pv==='.'?'.':r;if(P()[q][i]===v)return;P()[q]=put(P()[q],i,v);Q('#lbEd').querySelectorAll(`[data-s="${i}"]`).forEach(b=>b.classList.toggle('on',b.dataset.r===v))}
    else{if(first){keep();pv=q==='h'?({'.':'x',x:'r',r:'.'})[o]:q==='c'?({'.':'1',1:'2',2:'3',3:'4',4:'.'})[o]:o==='.'?'x':'.'}if(!first&&(q==='c'||P()[q][i]===pv))return;P()[q]=put(P()[q],i,pv);el.classList.toggle('on',pv!=='.');el.classList.toggle('rl',pv==='r');el.textContent=q==='c'&&pv!=='.'?pv:pv==='r'?'≡':i+1}
    dirty=true;hear(q,i);meters();over()};
  const E=Q('#lbEd');E.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-s]');if(!el)return;e.preventDefault();try{e.target.releasePointerCapture(e.pointerId)}catch(_){}pv=null;paint(el,1);const mv=v=>{paint(document.elementFromPoint(v.clientX,v.clientY),0)},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
  // keyboard and screen readers: the pads are buttons too
  E.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.s!=null){e.preventDefault();e.stopPropagation();paint(e.target,1)}});
  A.B.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
    if(b=q('.lbOv [data-t]')){cur=b.dataset.t;AU.play('click');ed();over()}
    else if(b=q('[data-g]')){keep();const o=KITS[p.g],n=KITS[b.dataset.g];if(p.bpm===o.bpm)p.bpm=n.bpm;p.g=b.dataset.g;AU.play('tab');if(play)run();all()}
    else if(b=q('[data-n]')){const [w,d]=[b.dataset.n.slice(0,3),b.dataset.n.slice(3)==='+'?1:-1];if(w==='bpm')p.bpm=cl(p.bpm+d*2,96,172);else p.k=cl(p.k+d,48,60);if(play&&w==='bpm')run();all()}
    else if(q('#lbSw')){p.sw=((p.sw||0)+1)%3;AU.play('click');all()}
    else if(b=q('[data-bar]')){bar=b.dataset.bar;if(bar==='B')P();AU.play('click');all()}
    else if(q('[data-cp]')){keep();p.B=JSON.parse(JSON.stringify(p.A));bar='B';AU.play('tab');toast('Now change something in B','Bar A copied');all()}
    else if(b=q('[data-rec]')){keep();p.rec=b.dataset.rec||null;if(p.rec){if(!cnt(P().c)){P().c=put(put(E16,0,'1'),8,'2')}if(!play)preview(rec(p.rec))}all()}
    else if(q('#lbUndo')){if(!undo.length)return AU.play('bad');p=JSON.parse(undo.pop());AU.play('scratch');all()}
    else if(q('#lbClr')){keep();P()[cur]=E16;AU.play('scratch');all()}
    else if(q('#lbNew')){keep();const rr=p.rec;p=rough(p.g);p.rec=rr;bar='A';AU.play('good');if(play)run();all()}
    else if(q('#lbPlay')){AU.play('click');toggle()}
    else if(q('#lbSave'))save_()});
  async function save_(){if(D.b.length>=12){AU.play('bad');return toast('Twelve beats is a full hard drive. Sell or delete one.')}if(!cnt(p.A.k)&&!cnt(p.A.b)&&!cnt(p.A.m)&&!cnt(p.A.c)){AU.play('bad');return toast('There\'s nothing on it yet.')}if(S.energy<1){AU.play('bad');return toast('Out of energy this month.')}
    if(play)toggle();const q=rate(p,J);S.energy--;const b={id:D.id++,n:nm,g:p.g,q,tot:J.tot,p:JSON.parse(JSON.stringify(p)),m:S.months};if(!b.p.B)b.p.B=null;D.b.unshift(b);D.draft=null;dirty=false;add('prod',1+Math.round(J.tot*2));ach('lab_one');if(q>=90)ach('lab_90');if(window.DID)DID('beat',b);if(window.HIDBEAT)HIDBEAT(b);log(`Made a beat: "${b.n}" (${GN(b.g)}, ${b.p.bpm} BPM). Grade <b>${GRADE(q)}</b>.`,q>=75?'good':'');AU.play(q>=60?'good':'bass');
    A.B.innerHTML=`<div class="lbDone"><b>${GRADE(q)}</b><p>${q>=88?'You played it back nine times. You\'d kill for this beat if it was somebody else\'s.':q>=75?'This one is going to make somebody\'s summer.':q>=60?'It knocks. It\'s got a spot on a tape.':q>=45?'It\'s an album track. Those pay too.':'Everybody has forty of these. You have to make them to get to the good ones.'}</p><label for="lbN">Name it</label><input id="lbN" maxlength="20" value="${esc(nm)}"><div class="lbDr"><button type="button" class="cta" data-z="rap">Rap on it</button><button type="button" class="ghost" data-z="more">Make another</button><button type="button" class="ghost" data-z="out">Done</button></div></div>`;
    const nmz=()=>{const v=A.Q('#lbN').value.replace(/[<>&"]/g,'').trim().slice(0,20);if(v)b.n=v;if(window.HIDNAME)HIDNAME(b)};
    A.B.querySelector('.lbDr').onclick=e=>{const z=e.target.closest('[data-z]');if(!z)return;nmz();p=rough(b.g);D.draft=null;const zz=z.dataset.z;A.close(zz!=='out');D.draft=null;if(zz==='rap'){window.LABPICK='lab:'+b.id;openSongForm()}else if(zz==='more')openLab()}}
  if(from)toast('A copy. The original is safe.','Remix');all();raf=requestAnimationFrame(loop);if(!S.flags.labT){S.flags.labT=1;toast('Pick a track, tap the steps, press Play. The line under the meters tells you what it needs.','Beat Lab')}}
const get=id=>{const m=/^lab:(\d+)$/.exec(id||'');return m?L().b.find(b=>b.id===+m[1]):null};
window.labGet=get;window.labBeats=()=>L().b.map(b=>({id:'lab:'+b.id,n:'Your beat: '+b.n,q:b.q,g:b.g}));
window.labUsed=(id,g)=>{const b=get(id);if(!b)return;const k=perk('keeper')?6:0;if(k)g.q=cl(g.q+k,3,99);g.beat=b.n;L().b=L().b.filter(x=>x!==b);if(window.DID)DID('labsong',g)};

// ---------- the hard drive: play, rap, sell ----------
const price=b=>Math.max(20,Math.round(Math.pow(b.q/60,2.2)*(90+S.clout*14+S.fans*.0035)*(perk('dealer')?1.6:1)));
function buyers(b){const r=rng(b.id*97+S.months*13),pr=price(b),rv=S.rivals.filter(x=>!x.boss&&S.rel[x.id]&&S.rel[x.id].r>-60),x=rv[Math.floor(r()*rv.length)],o=[['A kid online',Math.round(pr*(.75+r()*.3)),'Pays right away. Will spell your name wrong.',()=>{}]];
  if(x)o.push([x.n,Math.round(pr*(.5+r()*.3)),`Less money, but ${x.n} remembers who gave them heat. Respect +12.`,()=>relAdd(x.id,12)]);
  if(b.q>=55)o.push(['An ad agency',Math.round(pr*(1.4+r()*.5)),'Your beat will sell mattresses. Rep -3.',()=>add('rep',-3)]);return o}
function drive(){const D=L(),mode=AU.mode;let pl=null;const A=PAGE('Your beats',{done:()=>{if(pl!=null){AU.rig.stop();if(mode)AU.music(mode);else AU.home()}}});
  const dr=()=>{A.B.innerHTML=`<button type="button" class="cta cuGo" data-new="1">Open the Beat Lab</button>${D.b.length?D.b.map(b=>`<div class="lbB"><button type="button" class="lbPl" data-pl="${b.id}" aria-label="Play ${esc(b.n)}">${pl===b.id?'■':'▶'}</button><div><b>${esc(b.n)}</b><small>${GN(b.g)} · ${b.p.bpm} BPM${b.p.rec&&rec(b.p.rec)?` · samples ${esc(rec(b.p.rec)[1])}`:''}</small></div><em>${GRADE(b.q)}</em><div class="lbBt"><button type="button" data-rap="${b.id}">Rap on it</button><button type="button" data-sell="${b.id}">Sell</button><button type="button" data-mix="${b.id}">Remix</button><button type="button" data-del="${b.id}">Delete</button></div>${A.sell===b.id?`<div class="lbSell">${buyers(b).map((o,i)=>`<button type="button" data-to="${i}"><span><b>${esc(o[0])}</b><small>${o[2]}</small></span><em>${usd(o[1])}</em></button>`).join('')}</div>`:''}</div>`).join(''):'<p class="cuNote">Nothing on the drive yet.</p>'}${D.sold.length?`<p class="cuNote">Sold so far: ${D.sold.length}.${perk('tag')?` Your tag pays you ${usd(Math.round(D.roy))} a month.`:''}</p>`:''}`};
  A.B.onclick=e=>{const q=s=>e.target.closest(s);let b;const f=k=>D.b.find(x=>x.id===+k);
    if(q('[data-new]')){A.close(1);pl=null;return openLab()}
    if(b=q('[data-pl]')){AU.init();const x=f(b.dataset.pl);if(pl===x.id){AU.rig.stop();pl=null}else{AU.music(null);AU.rig.start(x.p.bpm,(i,t,sp)=>step(x.p,i,t,sp));pl=x.id}return dr()}
    if(b=q('[data-rap]')){const k=b.dataset.rap;A.close();window.LABPICK='lab:'+k;return openSongForm()}
    if(b=q('[data-mix]')){const x=f(b.dataset.mix);A.close(1);pl=null;return openLab(x)}
    if(b=q('[data-del]')){if(A.del!==b.dataset.del){A.del=b.dataset.del;b.textContent='Sure?';return}D.b=D.b.filter(x=>x!==f(b.dataset.del));AU.play('scratch');return dr()}
    if(b=q('[data-sell]')){A.sell=A.sell===+b.dataset.sell?0:+b.dataset.sell;AU.play('click');return dr()}
    if(b=q('[data-to]')){const x=f(A.sell),o=buyers(x)[+b.dataset.to];S.money+=o[1];o[3]();D.b=D.b.filter(y=>y!==x);D.sold.unshift({n:x.n,to:o[0],q:x.q,m:S.months,p:o[1]});D.sold=D.sold.slice(0,20);D.roy+=o[1]*.035;A.sell=0;ach('lab_sell');if(window.DID)DID('sell',x);AU.play('cash');log(`Sold "${x.n}" to ${o[0]} for ${usd(o[1])}.`,'good');toast(`${o[0]} bought "${x.n}"`,usd(o[1]));dr()}};dr()}
window.openBeats=drive;

window.LAB={step,judge,open:openLab,drive,rec,preview,chop,REC,RN,RG,own,
  // play one of your beats at home, quietly standing in for the radio
  loop(b){AU.init();AU.music(null);AU.rig.start(b.p.bpm,(i,t,sp)=>step(b.p,i,t,sp))}};
const oQ=window.qBonus;window.qBonus=()=>(oQ?oQ():0)+(recSet('soul')?2:0);
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S||S.dead||S.jail>0)return;const D=L();
  if(perk('tag')&&D.roy>=1){const m=Math.round(D.roy);S.money+=m;log(`Your producer tag paid ${usd(m)} this month.`)}
  if(recSet('gospel'))add('mood',3);if(recSet('psych'))add('hype',4);if(recSet('bossa')&&S.heat>0)add('heat',-2);
  const h=D.sold.find(x=>!x.hit&&S.months-x.m>=1&&S.months-x.m<14&&x.q>=50);
  if(h&&chance(.05+h.q/900)){h.hit=1;const f=Math.round(300+S.fans*.05),m=Math.round(h.p*1.5);S.money+=m;add('fans',f);add('clout',4);if(perk('tag'))D.roy+=h.p*.1;log(`"${h.n}" blew up for ${h.to}.`,'good');result('That\'s your beat',`${esc(h.to)} put something over "${esc(h.n)}" and it's in every car that goes by. ${usd(m)} on the back end, and ${fmt(f)} people looked up who made it.`,'Beats','bass')}};
const oS=EXTRA.Studio;EXTRA.Studio=()=>{const r=oS?oS():[];if(!S||S.jail>0)return r;const D=L();return [{sec:'Beats and records'},
  {t:'Beat Lab',d:D.draft?'You left something half done in there.':'Build a beat step by step. Rap on it, sell it, or keep it.',fn:()=>openLab()},
  {t:'Your beats',d:D.b.length?`${D.b.length} on the drive. Best one: ${esc(D.b.slice().sort((a,b)=>b.q-a.q)[0].n)} (${GRADE(Math.max(...D.b.map(b=>b.q)))}).`:'Nothing on the drive yet.',fn:drive},
  {t:'Dig for records',d:`${SHOPOF(S.city)}. They're strong on ${SPECOF(S.city)}. Bring cash.`,e:1,lock:S.money<5?'You need at least a few dollars':0,fn:()=>{digRecords(S.city)}},
  {t:'Record shelf',d:`${recCount()} of ${REC.length} records · ${recSets()} of 6 sets`,fn:shelf}].concat(r)};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();if(!S)return;if(!S.recs)S.recs={};L()};
})();
