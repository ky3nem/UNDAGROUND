// UNDAGROUND v8.9 · run your own label, a mobile-first rap battle, and genre clips when you record.
// Every artist, label and battler here is fictional.
'use strict';
{
const $=s=>document.querySelector(s);
const pk=a=>a[Math.floor(Math.random()*a.length)];
const LK=o=>Object.assign({},DEFLOOK,o||{});
const MAT=()=>S&&S.opts&&S.opts.mature!==false&&S.age>=18;
const sc=o=>mkScene(o);
const bigCard=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub||''}</p></div>`;
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
Object.assign(ACH,{lab_full:'Full roster',lab_tape:'Label tape',lab_star:'Star maker',lab_tower:'Label tower',lab_sold:'Cashed out',lab_hit:'Hit factory'});

// =====================================================================
// GENRE CLIPS · record a pluggnb, rage, jerk or plugg song and its clip plays
// =====================================================================
const CLIPG={pluggnb:1,rage:1,jerk:1,plugg:1};
let clipP=null;const blobs={};
function loadClips(){if(window.GCLIPS_OK)return Promise.resolve(true);if(clipP)return clipP;
  clipP=new Promise(res=>{const s=document.createElement('script');s.src='clips.js';s.onload=()=>res(!!window.GCLIPS_OK);s.onerror=()=>{clipP=null;res(false)};Promise.resolve(window.BGMWAIT).then(()=>{window.BGMS=window.BGMS||{};document.head.appendChild(s)})});return clipP}
setTimeout(()=>{(window.requestIdleCallback||(f=>setTimeout(f,1)))(()=>loadClips())},6000);
// v9.0: audio only. A small strip at the bottom says what's playing; it never blocks the screen.
let clipH=null,clipEl=null;
function stopClip(){if(clipH){try{clipH.stop()}catch(e){}clipH=null}if(clipEl){const e=clipEl;clipEl=null;e.classList.remove('on');setTimeout(()=>e.remove(),260)}}
async function playClip(song){
  const ok=await loadClips();const C=ok&&window.GCLIPS&&GCLIPS[song.g];if(!C||!AU.clip)return;
  stopClip();let h=null;try{h=await AU.clip('gc_'+song.g)}catch(e){h=null}if(!h)return;clipH=h;
  const el=document.createElement('div');el.className='gcChip';clipEl=el;
  el.innerHTML=`<span class="gcEq"><i></i><i></i><i></i></span><span class="gcTx"><b>${GN(song.g)} · "${esc(song.t)}"</b><small>${esc(C.name)} · ${esc(C.by)}</small></span><button class="gcX" type="button" aria-label="Stop the beat">✕</button><i class="gcBar"></i>`;
  document.body.appendChild(el);el.querySelector('.gcX').onclick=e=>{e.stopPropagation();stopClip()};
  const bar=el.querySelector('.gcBar');bar.style.animationDuration=(h.dur||8)+'s';requestAnimationFrame(()=>{el.classList.add('on');bar.classList.add('go')});
  setTimeout(()=>{if(clipH===h)stopClip()},(h.dur||8)*1000+150)}
window.playClip=playClip;
let clipNext=null;
window.genreClip=g=>{if(!g||!CLIPG[g.g]||g.clipped)return;g.clipped=1;clipNext=null;enqueue(()=>{playClip(g)})};
// any other way a song gets made (events, lock-ins…) plays the clip once, after whatever is on screen
const oMS=window.makeSong;window.makeSong=o=>{const g=oMS(o);if(g&&CLIPG[g.g]){clipNext=g;setTimeout(()=>{if(clipNext===g)window.genreClip(g)},0)}return g};

// =====================================================================
// RAP BATTLE · rebuilt for phones: pick a comeback, then tap the beat
// =====================================================================
const ANG={drip:'LOOKS',bag:'MONEY',cred:'STREET'};
const OPPL={drip:['Your fit look like a group-chat dare.','You dress like a clearance rack with Wi-Fi.','Those shoes got more creases than your verses.','Your stylist must be your little cousin.'],
 bag:['You rap about racks and your rent is late.','Your chain is a loan with a lobster clasp.','You splurged on the beat, now you\'re broke on the bridge.','Your merch table had one shirt and it was yours.'],
 cred:['Nobody on your block has heard of you.','You learned the streets from a playlist.','Your hardest bar got flagged kid-friendly.','You moved here last spring, stop it.']};
const MYL={drip:['I dress like the plan, you dress like the receipt','My closet got a lobby, yours got a sale tag','You copied my fit and still wore it wrong','Your drip is a puddle, mine is the weather'],
 bag:['I pay my mom\'s rent, you still borrow the aux','Your bag is a rumor, mine has a building','You count the views, I count what they pay','You flex the rental, I own the dealership'],
 cred:['They know my name in rooms you can\'t get in','I came up in basements, you came up in comments','My block got my back, your block got your ex','I was here before the lights, you came with the cameras']};
const chunks=t=>{const w=t.split(' '),n=Math.ceil(w.length/4);return [0,1,2,3].map(i=>w.slice(i*n,(i+1)*n).join(' '))};
window.battleGame=(opp,o)=>new Promise(res=>{
  o=o||{};const lvl=o.lvl!=null?o.lvl:.5,speed=o.speed||1.15,R=o.rounds||3,skillM=.85+clamp((S&&S.skill)||40,0,100)/250;
  const el=document.createElement('div');el.className='rbx';
  el.innerHTML=`<div class="rbHd"><b>${esc(S.stage)}</b><div class="rbMeter" aria-label="Crowd"><i id="rbFill" style="width:50%"></i></div><b>${esc(opp)}</b></div>
   <div class="rbRd" id="rbRd"></div><div class="rbLine" id="rbLine"></div>
   <div class="rbArea"><div class="rbCards" id="rbCards"></div>
   <div class="rbPad" id="rbPad"><div class="tgt"></div><div class="ring" id="rbRing"></div><div class="fb" id="rbFb"></div><div class="lbl" id="rbLbl">TAP ANYWHERE HERE ON THE BEAT</div></div></div>
   <div class="rbFoot"><span id="rbHint"></span><button type="button" class="rbQuit" id="rbQuit">Walk off</button></div>`;
  document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));
  const fill=el.querySelector('#rbFill'),line=el.querySelector('#rbLine'),rd=el.querySelector('#rbRd'),cards=el.querySelector('#rbCards'),pad=el.querySelector('#rbPad'),ring=el.querySelector('#rbRing'),fb=el.querySelector('#rbFb'),lbl=el.querySelector('#rbLbl'),hint=el.querySelector('#rbHint');
  let meter=50,done=false,raf=0,phase='',beats=[],bi=0,mult=1,words=[],shown=0,onTap=null,cardPick=null;
  const setM=v=>{meter=clamp(v,0,100);fill.style.width=meter+'%'};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const finish=()=>{if(done)return;done=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',key);el.classList.remove('on');setTimeout(()=>el.remove(),250);res(clamp(meter/100,0,1))};
  el.querySelector('#rbQuit').onclick=()=>{setM(Math.min(meter,20));finish()};
  const tap=e=>{if(e){e.preventDefault()}if(onTap)onTap()};
  pad.addEventListener('pointerdown',tap);
  const key=e=>{if(phase==='pick'&&/^[123]$/.test(e.key)){const b=cards.children[+e.key-1];b&&b.click();return}if(e.code==='Space'||e.key==='Enter'){e.preventDefault();tap()}};
  document.addEventListener('keydown',key);
  const showFb=(t,c)=>{fb.textContent=t;fb.className='fb '+c;void fb.offsetWidth;fb.classList.add('pop')};
  const judge=(k,dt)=>{const b=beats[k];if(!b||b.j)return;b.j=1;const a=Math.abs(dt);let g,t,c;
    if(a<=.085){g=6;t='PERFECT';c='p';AU.ad&&AU.ad(pk(['yeah','what','huh','ayy']))}else if(a<=.17){g=3.5;t='GOOD';c='g';AU.play('coin')}else{g=-2;t=dt<0?'EARLY':'LATE';c='m';AU.play('bad')}
    if(g>0)pad.classList.add('hit'),setTimeout(()=>pad.classList.remove('hit'),110);
    setM(meter+g*(g>0?mult*skillM:1));showFb(t,c);shown++;line.innerHTML=`<span>${esc(words.slice(0,shown).join(' '))}</span>`};
  const loop=()=>{if(done)return;const now=performance.now()/1000;
    if(phase==='beat'){const b=beats[bi];if(b){const T=b.T,u=(b.t-now)/T;if(u>-.1&&u<1.6){ring.style.opacity=1;ring.style.transform=`scale(${1+Math.max(0,u)*1.6})`}else ring.style.opacity=0;
      if(!b.j&&now-b.t>.17){judge(bi,now-b.t)}if(b.j)bi++}}
    raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop);
  (async()=>{
    for(let r=0;r<R&&!done;r++){
      const ang=pk(Object.keys(ANG));phase='opp';cards.innerHTML='';cards.style.display='none';pad.style.display='grid';pad.classList.add('dim');lbl.textContent='THEIR TURN';ring.style.opacity=0;fb.textContent='';
      rd.textContent=`ROUND ${r+1} / ${R} · ${opp.toUpperCase()}`;line.className='rbLine opp';line.innerHTML=`<small>THEY WENT AT YOUR ${ANG[ang]}</small>"${esc(pk(OPPL[ang]))}"`;AU.play('crowd');
      await sleep(1700);if(done)return;setM(meter-(8+lvl*12));AU.play('bad');await sleep(500);if(done)return;
      // pick a comeback
      phase='pick';rd.textContent=`ROUND ${r+1} / ${R} · YOUR COMEBACK`;hint.textContent='Flip their angle back on them for a bonus.';
      const opts=Object.keys(ANG).map(a=>({a,t:pk(MYL[a])})).sort(()=>Math.random()-.5);
      cards.innerHTML=opts.map((c,i)=>`<button type="button" class="${c.a===ang?'match':''}" data-i="${i}"><small>${i+1} · ${ANG[c.a]}${c.a===ang?' · FLIP IT':''}</small>${esc(c.t)}</button>`).join('');
      cards.style.display='grid';pad.style.display='none';
      const pick=await new Promise(rr=>{cardPick=rr;cards.onclick=e=>{const b=e.target.closest('button');if(!b)return;AU.play('click');rr(opts[+b.dataset.i])}});if(done)return;
      mult=pick.a===ang?1.3:1;words=chunks(pick.t);shown=0;hint.textContent=mult>1?'Flipped it. Bars hit 30% harder.':'Different angle. No bonus.';
      cards.style.display='none';pad.style.display='grid';pad.classList.remove('dim');line.className='rbLine me';line.innerHTML='<span>&nbsp;</span>';
      // count in, then 4 beats
      const T=clamp(.78/speed,.46,.8)*(1-.05*r),t0=performance.now()/1000+T*2;rd.textContent=`ROUND ${r+1} / ${R} · SPIT`;lbl.textContent='TAP WHEN THE RING HITS THE CIRCLE';
      beats=[0,1,2,3].map(i=>({t:t0+i*T,T,j:0}));bi=0;
      for(let i=0;i<6;i++){const dl=(t0-2*T+i*T)-performance.now()/1000;AU.drumAt&&AU.drumAt(i<2?'h':(i%2?'s':'k'),dl);AU.drumAt&&AU.drumAt('h',dl+T/2)}
      showFb('2','c');setTimeout(()=>!done&&phase==='beat'&&bi===0&&showFb('1','c'),T*1000);
      phase='beat';onTap=()=>{const now=performance.now()/1000,b=beats[bi];if(!b)return;const dt=now-b.t;if(dt<-.45)return;judge(bi,dt)};
      while(!done&&bi<4)await sleep(40);onTap=null;ring.style.opacity=0;if(done)return;
      phase='react';await sleep(380);const crowd=meter>=50;rd.textContent=crowd?'THE CROWD IS WITH YOU':'THE CROWD IS WITH THEM';if(crowd)AU.play('crowd');await sleep(900)}
    if(done)return;phase='end';cards.style.display='none';pad.style.display='none';line.className='rbLine fin';line.innerHTML=meter>=50?`<small>CROWD PICKS</small>${esc(S.stage)}`:`<small>CROWD PICKS</small>${esc(opp)}`;rd.textContent='';hint.textContent='';
    AU.play(meter>=50?'level':'bad');await sleep(1400);finish()})();
});
// bigger, tappable timing bar for the boss round (the old one was a thin strip)
const oTG=window.timingGame;window.timingGame=(...a)=>{const p=oTG(...a);setTimeout(()=>{const tg=document.querySelector('#pop .tg'),b=document.querySelector('#tgHit');if(tg)tg.onpointerdown=e=>{e.preventDefault();b&&b.click()};if(b)b.textContent='TAP · HIT'},0);return p};

// =====================================================================
// YOUR LABEL
// =====================================================================
const LABN=['Night Shift Recs','Cold Room Records','Low Battery','Ghost Signal','Wet Paint Audio','Lost Cause Records','Sixth Floor Tapes','Black Ice Recs','Static Bloom','Nosebleed Section','Bad Reception','Afterhours Unit'];
const NA=['lil ','yung ','baby ','saint ','','','','DJ '],NB=['Cutthroat','Moth','Kerosene','Glitch','Halo','Rot','Cherub','Sinner','Velvet','Ashtray','Bleach','Nosebleed','Pixel','Bandaid','Hex','Lighter','Lucid','Cinder','Wisp','Ricochet','Static','Gravel','Peroxide','Thorn'];
const HAIRS=['short','dreads','locsshort','long','braids','freeform','spikes','curtain','twists','mohawk','mullet','buzz','sponge','shag','starburst','curlylocs','cornrows'],FHAIR=['long','pigtails','bob','braids','shag','curtain','starburst'];
const TOPS=['longtee','denim','tee','leather','hoodie','mesh','bandtee','fur','puffer','jersey','polo','vtee','blazer','workjacket'],BOTS=['flare','slim','stack','cargo','jorts','sweats','plaid'];
const COLS=['#0b0b0c','#e8e6e0','#3a3a3d','#26262b','#5a4a3a','#1d2a44','#4a4b30','#7a1424'],HCOLS=['#0d0b0a','#2b1a10','#e8e1c9','#e46aa8','#8a8f99','#a8773a','#0d0b0a'];
const TIERS=[[0,'Bedroom imprint'],[50e3,'Indie label'],[400e3,'Indie powerhouse'],[2e6,'Major-backed'],[10e6,'Empire']];
const HQ=[['Garage studio',0,0],['Office suite',250000,.004],['Label tower',1500000,.01]];
const QUOTES=['"I read it twice. I still don\'t get the points thing. Where do I sign?"','"My mom said don\'t sign nothing. My mom isn\'t here."','"If I go platinum I want a chain with your logo on it."','"Just don\'t change my sound."','"I\'ve been waiting my whole life for this pen."'];
function artLook(f){return LK({body:f?'f':'m',skin:pk(SKINS),hair:pk(f?FHAIR:HAIRS),hairCol:pk(HCOLS),top:pk(TOPS),topCol:pk(COLS),bottom:f&&chance(.4)?'skirt':pk(BOTS),botCol:pk(COLS),shoes:pk(['lowtop','hitop','boots','platform','runner','skate']),neck:pk(['none','silver','padlock','choker','rosary','cuban','crosses','beads']),...(f?{lash:'smoky',ears:'hoops'}:{})})}
const MONS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const gkeys=()=>GENRES.map(g=>g[0]);
const ensA=a=>{if(a.loy!=null)return a;a.f=a.f!=null?a.f:chance(.4);a.g=a.g||pk(gkeys());a.look=a.look||artLook(a.f);a.loy=60;a.cut=35;a.songs=0;a.hits=0;a.best=0;a.m=a.m!=null?a.m:S.months;a.seen=S.months;a.jail=0;a.id='la'+(S.lab?S.lab.k++:ri(100,999));return a};
const ensL=()=>{if(!S)return;if(!S.artists)S.artists=[];if(S.biz&&S.biz.label&&!S.lab)S.lab={n:S.stage+' Records',hq:0,k:0,pros:[],tapes:0,dist:0,offer:0,showM:-9,tapeM:-9,scoutM:-9};if(S.lab){if(S.lab.k==null)S.lab.k=0;S.artists.forEach(ensA)}};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();ensL()};
const rosterFans=()=>S.artists.reduce((t,a)=>t+a.fans,0);
const tierI=()=>{let i=0;TIERS.forEach((t,k)=>{if(rosterFans()>=t[0])i=k});return i};
const hqB=()=>HQ[(S.lab&&S.lab.hq)||0][2];
const income=a=>a.jail>0?0:Math.round(a.fans*.06*(a.cut/35));
const loyW=l=>l>=80?'ride or die':l>=60?'loyal':l>=40?'restless':l>=20?'unhappy':'wants out';
const potW=p=>p>1.065?'superstar':p>1.04?'solid':'a gamble';
const A=id=>S.artists.find(a=>a.id===id);
const ALOOK=a=>LK(a.look);
window.labelDesc=()=>{ensL();return `${S.lab.n} · ${TIERS[tierI()][1]} · ${S.artists.length} signed · ~${usd(S.artists.reduce((t,a)=>t+income(a),0))}/mo`};

// ---------- cinematics ----------
Object.assign(CINE,{
 lab_launch:sc({scene:'office',opts:{label:'Day one'},music:'calm',sfx:'impact',card:s=>bigCard('Now open',esc(s.lab.n),'Your label'),lines:()=>['An empty office, one desk, a mini fridge and a logo you drew at 4 AM.','','You hang the logo crooked. You leave it crooked.']}),
 lab_sign:sc({scene:'office',opts:(s,c)=>({label:s.lab.n,npcs:[{look:ALOOK(c.a),mode:'talk'}]}),music:'calm',lines:(s,c)=>[`${c.a.n} reads the contract twice. Their manager is their older cousin.`,`${c.a.n}: ${pk(QUOTES)}`,'They sign. You frame the pen.'],end:(s,c)=>bigCard('Signed',esc(c.a.n),GN(c.a.g)+' · '+esc(s.lab.n))}),
 lab_studio:sc({scene:'studio',opts:(s,c)=>({label:'Their session',npcs:[{look:ALOOK(c.a),mode:'talk'}]}),music:'nite',lines:(s,c)=>['Your beat, their voice, your engineer pretending not to be tired.',`${c.a.n}: "${pk(['One more take. That one was for me.','Can you make the 808 meaner?','I wrote this in the car on the way here.','Turn my headphones up. No, UP.'])}"`,'You stop the take halfway through. They did it in one.']}),
 lab_hit:sc({scene:'stage',opts:(s,c)=>({size:'club',screen:c.a.n.toUpperCase(),label:'Their first headline set',pm:'perform',npcs:[{look:ALOOK(c.a),mode:'perform',p:[1.4,1,.3]}]}),music:'rage',sfx:'crowd',lines:(s,c)=>[`"${c.t}" is on every playlist that matters. The room knows every word.`,`${c.a.n}: "Shout out ${s.stage}. Shout out ${s.lab.n}."`,'You watch from the side of the stage like a proud parent.'],end:(s,c)=>bigCard('Hit single',`"${esc(c.t)}"`,esc(c.a.n)+' · '+esc(s.lab.n))}),
 lab_video:sc({scene:'street',opts:(s,c)=>({label:'Their video shoot · 2 AM',sign:'ACTION',carCol:carCol(),npcs:[{look:ALOOK(c.a),mode:'talk'}]}),music:'rage',fx:'vhs',lines:(s,c)=>['Two smoke machines, one permit, zero chill.',`${c.a.n}: "${pk(['Get my good side. Both of them.','Is the car supposed to be on fire?','Can we do the slow-mo part again?'])}"`,'The director says it\'s a wrap at sunrise. Nobody believes him.']}),
 lab_show:sc({scene:'stage',opts:(s,c)=>({size:'venue',screen:s.lab.n.toUpperCase(),label:'Label showcase',pm:'perform',npcs:S.artists.slice(0,3).map((a,i)=>({look:ALOOK(a),mode:'perform',p:[[1.6,1,.3],[-1.6,1,.3],[2.8,1,-.5]][i]}))}),music:'rage',sfx:'crowd',lines:s=>[`One night, the whole roster. Your logo is ten feet tall behind them.`,'','You come out for the last song. The roof almost lifts.'],end:s=>bigCard('Showcase',esc(s.lab.n),S.artists.map(a=>esc(a.n)).join(' · '))}),
 lab_tape:sc({scene:'photo',opts:s=>({label:'Label tape · cover shoot',npcs:S.artists.slice(0,3).map((a,i)=>({look:ALOOK(a),mode:'idle',p:[[1,0,.2],[-1,0,.2],[2,0,-.4]][i]}))}),music:'nite',sfx:'flash',sfx2:'flash',lines:s=>['Everybody on the label in one frame. Somebody is always blinking.','','Flash. Flash. That\'s the cover.'],end:(s,c)=>bigCard('Label tape',`"${esc(c.t)}"`,esc(s.lab.n)+' presents')}),
 lab_cell:sc({scene:'cell',opts:(s,c)=>({npcs:[{look:ALOOK(c.a),mode:'idle'}]}),music:null,fx:'mono',sfx:'siren',lines:(s,c)=>[`Your artist is in a holding cell in the same outfit from the video.`,`${c.a.n}: "${pk(['It wasn\'t mine. Okay it was mine.','Tell the fans I\'m good.','Get me out before the blogs find out.'])}"`,'']}),
 lab_poach:sc({scene:'dinner',opts:{label:'A steakhouse with no prices',npcs:[{look:LK(EXEC_LOOK),mode:'sit'}]},music:'calm',lines:(s,c)=>['A steakhouse with no prices on the menu. The exec already ordered for you.',`Exec: "We want ${c.a.n}. Name a number. Then double it, we don\'t care."`,'You cut your steak very slowly.']}),
 lab_beef:sc({scene:'street',opts:(s,c)=>({label:'Outside the studio',npcs:[{look:ALOOK(c.a),mode:'talk',p:[.6,0,1.3]},{look:ALOOK(c.b),mode:'talk',p:[1.6,0,.4]}]}),music:null,sfx:'impact',lines:(s,c)=>[`${c.a.n} and ${c.b.n} are shouting in the parking lot. Phones are already out.`,`${c.a.n}: "${pk(['You stole my flow and my cousin\'s girl.','Say it again. Say it on a song.','I was here first!'])}"`,'Your label is trending. Not in the good way.']}),
 lab_star:sc({scene:'office',opts:(s,c)=>({label:s.lab.n,npcs:[{look:ALOOK(c.a),mode:'talk'}]}),music:'nite',sfx:'crowd',lines:(s,c)=>[`${c.a.n} just passed a million fans. There\'s a plaque on your wall with their name on it.`,`${c.a.n}: "Remember when you found me? I had eleven followers."`,'You remember. You were one of them.'],end:(s,c)=>bigCard('Star maker','1,000,000 fans',esc(c.a.n)+' · '+esc(s.lab.n))}),
 lab_sold:sc({scene:'office',opts:{label:'Forty floors up',npcs:[{look:LK(EXEC_LOOK),mode:'talk'}]},music:'calm',sfx:'impact',lines:(s,c)=>['A glass table. Six lawyers. One pen.',`Exec: "${usd(c.v)}. Final offer. Your artists come with us."`,'You sign. Your logo goes in a box.']})
});

// ---------- start / rename ----------
function nameForm(first){let n=first?pk(LABN):S.lab.n;
  const draw=()=>`<div class="form"><div class="fld"><label for="lbN">Label name</label><div class="row2"><input id="lbN" maxlength="24" value="${esc(n)}"><button class="ghost" id="lbR" type="button">Random</button></div></div>
   <p class="desc">${first?'Costs $150K: an office, a lawyer and a logo. You sign artists, drop their music and take a cut of everything they make.':'New name, same paperwork.'}</p><button class="cta" id="lbGo" type="button">${first?'Open the label · $150K':'Rename'}</button></div>`;
  openSheet(first?'Start your label':'Rename your label',draw(),b=>{b.onclick=e=>{const i=$('#lbN');if(i)n=i.value;
    if(e.target.id==='lbR'){n=pk(LABN);i.value=n;AU.play('click')}
    else if(e.target.id==='lbGo'){n=(n||'').replace(/[<>]/g,'').trim().slice(0,24)||pk(LABN);
      if(first){if(S.money<150000){AU.play('bad');return toast('Not enough money.')}S.money-=150000;S.biz.label=1;S.lab=null;ensL();S.lab.n=n;ach('mogul');log(`You opened your own label: <b>${esc(n)}</b>.`,'big');closeSheet();cine('lab_launch');result('Label boss',`<b>${esc(n)}</b> is open. Go scout somebody who reminds you of you.`,'Label','impact')}
      else{S.lab.n=n;AU.play('click');toast('Renamed: '+n);labelSheet()}render();save()}}});
}
window.startLabel=()=>nameForm(true);

// ---------- scouting ----------
function prospect(){const f=chance(.4),t=tierI(),pot=rnd(1.01,1.09),fans=Math.round(ri(300,6000)*(1+t*.8));
  let n;for(let k=0;k<12;k++){n=(pk(NA)+pk(NB)).trim();const w=n.split(' ').pop();if(!S.artists.some(x=>x.n.split(' ').pop()===w))break}
  return {n,f,g:pk(gkeys()),fans,pot,look:artLook(f),adv:Math.round((8000+fans*1.5+(pot-1)*260000)/500)*500,rep:chance(.75)?potW(pot):pk(['superstar','solid','a gamble'])}}
function scout(){ensL();S.lab.pros=[0,1,2].map(prospect).filter((p,i,a)=>!S.artists.some(x=>x.n===p.n)&&a.findIndex(q=>q.n===p.n)===i);S.lab.scoutM=S.months;act('club',{});prosSheet()}
function prosSheet(){const P=S.lab.pros||[];
  list('Scouting report',[...P.map((p,i)=>({t:`${p.n} · ${GN(p.g)}`,d:`${fmt(p.fans)} fans · your A&R says: ${p.rep} · wants a ${usd(p.adv)} advance`,cost:p.adv,defer:1,lock:S.artists.length>=6?'Roster full (6)':0,fn:()=>offer(i)})),{t:'Pass on all of them',d:'Come back next month.',fn:()=>{S.lab.pros=[]}}],
  `<p class="desc" style="padding:4px 18px">Three names from the open mic, the comments and a friend of a friend. Scouting reports lie sometimes.</p>`)}
function offer(i){const p=S.lab.pros[i];if(!p)return;
  enqueue(async()=>{const c=await popup({tag:'Contract',title:`Sign ${p.n}?`,text:`${GN(p.g)} · ${fmt(p.fans)} fans. Advance: <b>${usd(p.adv)}</b>.<br>How much of their money does the label keep?`,choices:[['Take 50%','More money, they\'ll resent it'],['Take 35%','Industry standard'],['Take 20%','They\'ll ride for you'],'Walk away']});
    if(c===3)return;if(S.money<p.adv){toast('Not enough money for the advance.');AU.play('bad');return}
    S.money-=p.adv;const a=ensA({n:p.n,f:p.f,g:p.g,fans:p.fans,pot:p.pot});a.look=p.look;a.cut=[50,35,20][c];a.loy=[42,64,86][c];
    S.artists.push(a);S.lab.pros.splice(i,1);if(S.artists.length>=3)ach('lab_full');log(`Signed <b>${esc(a.n)}</b> to ${esc(S.lab.n)} (${a.cut}% to the label).`,'good');
    await runCine('lab_sign',{a});
    await popup({tag:'Label',title:'New signee',text:`${esc(a.n)} · ${GN(a.g)} · ${fmt(a.fans)} fans. Loyalty: ${loyW(a.loy)}.`,choices:['Continue'],sfx:'good'});render();save()})}

// ---------- the label sheet ----------
window.labelSheet=function labelSheet(){ensL();const L=S.lab,ti=tierI(),inc=S.artists.reduce((t,a)=>t+income(a),0),hq=HQ[L.hq],nx=HQ[L.hq+1];
  const intro=`<div class="labHd"><small>${TIERS[ti][1]} · ${hq[0]}${L.dist?' · major distribution':''}</small><h3>${esc(L.n)}</h3><p>${S.artists.length} artists · ${fmt(rosterFans())} fans on the roster · ~${usd(L.dist?Math.round(inc*.8):inc)} a month${L.tapes?` · ${L.tapes} label tape${L.tapes>1?'s':''}`:''}</p></div>`;
  list(L.n,[
    {sec:'Roster'},
    ...(S.artists.length?S.artists.map(a=>({t:`${a.n}${a.jail>0?' · locked up':''}`,d:`${GN(a.g)} · ${fmt(a.fans)} fans · ${a.cut}% to you · ${loyW(a.loy)}${a.hits?` · ${a.hits} hit${a.hits>1?'s':''}`:''}`,bar:a.loy,keep:1,fn:()=>artistSheet(a.id)})):[{t:'Nobody signed yet',d:'Scout some talent.',fn:()=>{}}]),
    {sec:'Grow the label'},
    {t:'Scout new talent',d:L.scoutM===S.months&&(L.pros||[]).length?'Your scouting report is ready.':'Open mics, comment sections, a friend of a friend.',e:L.scoutM===S.months?0:1,cost:L.scoutM===S.months?0:5000,lock:S.artists.length>=6?'Roster full (6)':0,keep:1,fn:()=>{if(L.scoutM===S.months&&(L.pros||[]).length)prosSheet();else scout()}},
    {t:'Throw a label showcase',d:'Whole roster on one stage. Everyone grows, you get rep.',e:2,cost:25000,lock:S.artists.length<2?'Needs 2 artists':L.showM===S.months?'Already did one this month':0,fn:showcase},
    {t:'Drop a label tape',d:'A compilation with the whole roster and you. Big push for everyone.',e:2,cost:40000,lock:S.artists.length<3?'Needs 3 artists':S.months-L.tapeM<6?`Next one in ${6-(S.months-L.tapeM)} months`:0,fn:labelTape},
    nx?{t:`Move to a ${nx[0].toLowerCase()}`,d:`Your artists grow faster and stay happier. Now: ${hq[0].toLowerCase()}.`,cost:nx[1],fn:()=>{L.hq++;if(L.hq===2)ach('lab_tower');add('clout',6);S.artists.forEach(a=>a.loy=clamp(a.loy+8,0,100));AU.play('cash');result('New HQ',`${esc(L.n)} moved into a ${nx[0].toLowerCase()}. Your artists keep taking selfies in the lobby.`,'Label','impact')}}:{t:'Label tower',d:'You own the building. Your logo is on the roof.',fn:()=>{}},
    {sec:'Business'},
    ...(L.offer&&!L.dist?[{t:'Major distribution deal',d:`${usd(L.offer)} up front. They keep 20% of label income forever, and your artists grow faster.`,fn:distDeal}]:[]),
    {t:'Rename the label',d:esc(L.n),keep:1,fn:()=>nameForm(false)},
    {t:'Sell the label',d:`A major would pay about ${usd(value())}. Your artists go with it.`,lock:S.artists.length?0:'Nothing to sell yet',fn:sellLabel}
  ],intro)};
const value=()=>Math.round(rosterFans()*9+HQ[S.lab.hq][1]*.7+S.artists.reduce((t,a)=>t+a.hits*60000,0)+100000);

function artistSheet(id){const a=A(id);if(!a)return labelSheet();a.seen=S.months;const L=S.lab;
  const intro=`<div class="labHd"><small>${GN(a.g)} · signed ${MONS[a.m%12]} ${2025+Math.floor(a.m/12)}</small><h3>${esc(a.n)}</h3><p>${fmt(a.fans)} fans · ${a.cut}% to the label (~${usd(income(a))}/mo) · ${a.songs} songs · ${a.hits} hits · loyalty: ${loyW(a.loy)}${a.best?` · next single: grade ${grade(a.best)}`:''}</p></div>`;
  const back={t:'← Back to the roster',keep:1,fn:labelSheet};
  if(a.jail>0)return list(a.n,[back,{t:`Bail them out (${usd(20000+Math.round(a.fans*.05))})`,d:`${a.jail} months left otherwise. Loyalty way up.`,cost:20000+Math.round(a.fans*.05),fn:()=>{a.jail=0;a.loy=clamp(a.loy+25,0,100);add('heat',3);log(`You bailed out <b>${esc(a.n)}</b>.`,'good');result('Free',`${esc(a.n)} walked out and went straight to the studio. Then they called their mom. Then they called you.`,'Label','good')}}],intro);
  list(a.n,[back,
    {sec:'Music'},
    {t:'Produce a session for them',d:'Your beat, their voice. Makes their next single better.',e:1,cost:8000,fn:()=>{const q=clamp(Math.round(S.prod*.5+S.skill*.2+rnd(5,30)+(a.pot-1)*200),10,99);a.best=Math.max(a.best,q);a.songs++;a.loy=clamp(a.loy+5,0,100);add('prod',1);act('lab_studio',{a});log(`Cooked up a song with <b>${esc(a.n)}</b> (grade ${grade(q)}).`);result('Session',`${esc(a.n)} has a grade <b class="grade">${grade(q)}</b> song ready. Their next single will use it.`,'Label','bass')}},
    {t:'Drop their single',d:a.best?`Their best song is grade ${grade(a.best)}. Includes a $5K marketing push.`:'No great song yet. It\'ll be whatever they recorded on their phone.',e:1,cost:5000,fn:()=>single(a)},
    {t:'Hop on their song',d:`Your ${fmt(S.fans)} fans hear them. They owe you one.`,e:1,fn:()=>{const g=Math.round(S.fans*rnd(.02,.05)+500);a.fans+=g;a.loy=clamp(a.loy+8,0,100);add('fans',Math.round(a.fans*.03));add('clout',2);act('lab_studio',{a});log(`You featured on <b>${esc(a.n)}</b>'s song.`,'good');result('Feature',`${esc(a.n)} gained ${fmt(g)} fans off your verse. You picked up a few of theirs too.`,'Label','bass')}},
    {t:'Shoot their music video',d:'Big fan boost. Loyalty up.',e:1,cost:30000,fn:()=>{const g=Math.round(a.fans*rnd(.15,.4)+2000);a.fans+=g;a.loy=clamp(a.loy+6,0,100);act('lab_video',{a});log(`Shot a video for <b>${esc(a.n)}</b>.`,'good');result('Video',`${fmt(g)} new fans in a week. The comments are all about the car.`,'Label','good')}},
    {t:'Bring them on tour as your opener',d:'Needs 20K fans of your own.',e:2,lock:S.fans<20000?'Needs 20K fans':0,fn:()=>{const g=Math.round(S.fans*rnd(.04,.1));a.fans+=g;a.loy=clamp(a.loy+10,0,100);S.money+=Math.round(g*2);add('rep',3);cine('tour');log(`Toured with <b>${esc(a.n)}</b> opening.`,'good');result('On the road',`${esc(a.n)} opened ${ri(8,22)} shows and gained ${fmt(g)} fans. They cried at the last one.`,'Label','crowd')}},
    {sec:'Business'},
    {t:'Pay them a bonus',d:`${usd(10000+Math.round(a.fans*.02))}. Loyalty way up.`,cost:10000+Math.round(a.fans*.02),fn:()=>{a.loy=clamp(a.loy+20,0,100);log(`Paid <b>${esc(a.n)}</b> a bonus.`);toast(`${a.n}: "${pk(['You\'re different for this.','Real one.','I\'m buying my mom a couch.'])}"`)}},
    {t:'Change their deal',d:`Right now the label keeps ${a.cut}%.`,keep:1,fn:()=>list(`${a.n} · deal`,[{t:'Take more (+10%)',d:'More money. They\'ll hate it.',lock:a.cut>=60?'Already at 60%':0,fn:()=>{a.cut+=10;a.loy=clamp(a.loy-22,0,100);log(`You raised your cut on <b>${esc(a.n)}</b> to ${a.cut}%.`,'bad')}},{t:'Give them more (-10%)',d:'Less money. Loyalty way up.',lock:a.cut<=10?'Already at 10%':0,fn:()=>{a.cut-=10;a.loy=clamp(a.loy+18,0,100);log(`You lowered your cut on <b>${esc(a.n)}</b> to ${a.cut}%.`,'good')}},{t:'← Back',keep:1,fn:()=>artistSheet(a.id)}])},
    {t:'Drop them from the label',d:'They keep their masters. People will talk.',fn:()=>{S.artists=S.artists.filter(x=>x!==a);add('rep',-3);log(`Dropped <b>${esc(a.n)}</b> from ${esc(S.lab.n)}.`,'bad');result('Dropped',`${esc(a.n)} posted a long story about it. Then a diss track.`,'Label','bad')}}
  ],intro)}

const SONGA=['Paper Wings','Nosebleed','Low Battery','Cold Hands','Glass Jaw','Group Chat','Ghost Town','Cherry Cola','Night Bus','Static','Sugar Rush','Lighter Fluid','No Signal','Blue Flame','Dead Battery'];
function single(a){const q=a.best||ri(20,55);a.best=0;a.songs++;const t=pk(SONGA),ti=tierI();
  const p=clamp(q/120+(ti*.04)+(S.lab.dist?.08:0)+(a.pot-1)*2,.05,.85),hit=chance(p);
  const st=Math.round((a.fans*rnd(2,6)+q*800)*(hit?rnd(4,9):1)),pay=Math.round(st*.004*(a.cut/100));
  a.fans+=Math.round(st*(hit?.02:.006));S.money+=pay;
  if(hit){a.hits++;a.loy=clamp(a.loy+6,0,100);add('rep',2);add('clout',3);if(S.artists.reduce((t,x)=>t+x.hits,0)>=5)ach('lab_hit');cine('lab_hit',{a,t});log(`<b>${esc(a.n)}</b> has a hit: "${t}". ${fmt(st)} streams.`,'big')}
  else log(`<b>${esc(a.n)}</b> dropped "${t}". ${fmt(st)} streams.`);
  result(hit?'Hit single':'Single out',`"${t}" by ${esc(a.n)} · grade ${grade(q)}<br>${fmt(st)} streams in the first month · ${usd(pay)} to the label.${hit?'':'<br>It did okay. Next one.'}`,'Label',hit?'crowd':'notify')}
function showcase(){S.lab.showM=S.months;S.artists.forEach(a=>{a.fans+=Math.round(a.fans*rnd(.06,.18)+800);a.loy=clamp(a.loy+4,0,100)});add('rep',5);add('fans',Math.round(S.fans*.02));S.money+=Math.round(S.artists.length*ri(3000,9000));cine('lab_show',{});log(`${esc(S.lab.n)} showcase sold out.`,'good');
  if(MAT()&&chance(.25)&&S.artists.length>=2){const [x,y]=S.artists.slice().sort(()=>Math.random()-.5);setTimeout(()=>fireEvent(BEEF,{a:x,b:y}),0)}
  else result('Showcase',`Sold out. Every artist on ${esc(S.lab.n)} picked up fans, and two A&Rs asked who your lawyer is.`,'Label','crowd')}
function labelTape(){const t=pk(['Family Business','Signed in Blood','Night Shift Vol. 1','The Roster','In-House','Group Chat Vol. 1','No Outside Help']);S.lab.tapeM=S.months;S.lab.tapes++;ach('lab_tape');
  const st=Math.round((rosterFans()+S.fans)*rnd(3,7));S.artists.forEach(a=>{a.fans+=Math.round(a.fans*rnd(.2,.45)+1500);a.loy=clamp(a.loy+6,0,100)});add('fans',Math.round(S.fans*.05));add('clout',6);S.money+=Math.round(st*.004*.5);
  cine('lab_tape',{t});log(`${esc(S.lab.n)} dropped the label tape "${t}". ${fmt(st)} streams.`,'big');result('Label tape',`"${t}" · ${S.artists.length+1} artists, one cover.<br>${fmt(st)} streams. Every artist on the label grew.`,'Label','crowd')}
function distDeal(){const v=S.lab.offer;S.lab.dist=1;S.lab.offer=0;S.money+=v;AU.play('cash');log(`${esc(S.lab.n)} signed a distribution deal: ${usd(v)}.`,'big');result('Distribution','Your logo is next to a major\'s logo now. Bigger playlists, bigger checks, a 20% cut for them.','Label','cash')}
function sellLabel(){enqueue(async()=>{const v=value();const c=await popup({tag:'Label',title:'Sell the label?',text:`A major offers <b>${usd(v)}</b> for ${esc(S.lab.n)}. Your artists go with it. You can start a new one later.`,choices:['Sell it','Keep building']});
  if(c)return;await runCine('lab_sold',{v});S.money+=v;S.artists=[];S.biz.label=0;S.lab=null;ach('lab_sold');add('clout',8);log(`You sold your label for ${usd(v)}.`,'big');await popup({tag:'Label',title:'Cashed out',text:`${usd(v)} in the bank. It feels weird.`,choices:['Continue'],sfx:'cash'});render();save()})}

// ---------- monthly label business + events ----------
const BEEF={id:'lab_beef',cine:'lab_beef',t:'Label beef',x:(s,c)=>`${esc(c.a.n)} and ${esc(c.b.n)} want to fight. The whole internet is watching your label.`,ch:[
  ['Lock them in the studio together',(s,c)=>{const g=Math.round((c.a.fans+c.b.fans)*.15);c.a.fans+=g;c.b.fans+=g;c.a.loy=clamp(c.a.loy+5,0,100);c.b.loy=clamp(c.b.loy+5,0,100);return `They came out with a song and a handshake. ${fmt(g)} new fans each.`}],
  ['Let it play out for promo',(s,c)=>{c.a.fans=Math.round(c.a.fans*1.25);c.b.fans=Math.round(c.b.fans*1.25);c.a.loy=clamp(c.a.loy-15,0,100);c.b.loy=clamp(c.b.loy-15,0,100);if(MAT()&&chance(.3)){c.a.jail=ri(2,4);return `Streams up for both. Then ${esc(c.a.n)} got arrested outside a club.`}return 'Streams up for both. They both blame you.'}],
  ['Pick a side',(s,c)=>{c.a.loy=clamp(c.a.loy+20,0,100);c.b.loy=clamp(c.b.loy-35,0,100);return `${esc(c.a.n)} feels protected. ${esc(c.b.n)} unfollowed you.`}]]};
const LEV=[
 {id:'lab_viral',w:4,c:()=>S.artists.length,pre:()=>({a:pk(S.artists)}),cine:'lab_video',t:'Your artist went viral',x:(s,c)=>`A clip of ${esc(c.a.n)} is everywhere. Twelve million views and climbing.`,ch:[
  ['Rush out an EP ($15K)',(s,c)=>{s.money-=Math.min(s.money,15000);c.a.fans=Math.round(c.a.fans*2.4);const p=Math.round(c.a.fans*.3*(c.a.cut/100));s.money+=p;c.a.hits++;return `It charted. ${usd(p)} to the label.`}],
  ['Let it breathe',(s,c)=>{c.a.fans=Math.round(c.a.fans*1.6);c.a.loy=clamp(c.a.loy+5,0,100);return 'No rush. The fans stuck around anyway.'}]]},
 {id:'lab_poach',w:3,c:()=>S.artists.some(a=>a.fans>30000),pre:()=>{const a=S.artists.slice().sort((x,y)=>y.fans-x.fans)[0];return {a,v:Math.round(a.fans*5+50000)}},cine:'lab_poach',t:'A major wants your artist',x:(s,c)=>`They'll buy ${esc(c.a.n)}'s contract for <b>${usd(c.v)}</b>.`,ch:[
  ['Sell the contract',(s,c)=>{s.money+=c.v;s.artists=s.artists.filter(x=>x!==c.a);return `${usd(c.v)} in the bank. ${esc(c.a.n)} sent you a heart emoji and nothing else.`}],
  ['Not for sale',(s,c)=>{if(c.a.loy<40&&chance(.6)){s.artists=s.artists.filter(x=>x!==c.a);add('rep',-2);return `${esc(c.a.n)} found a loophole and left anyway. You got nothing.`}c.a.loy=clamp(c.a.loy+12,0,100);return `${esc(c.a.n)} heard you turned it down. They posted your logo.`}]]},
 {id:'lab_arrest',w:2,c:()=>MAT()&&S.artists.some(a=>!a.jail),pre:()=>({a:pk(S.artists.filter(a=>!a.jail))}),cine:'lab_cell',t:'Your artist got arrested',x:(s,c)=>`${esc(c.a.n)} got picked up after a show. The blogs have the mugshot.`,ch:[
  ['Post bail ($25K)',(s,c)=>{s.money-=Math.min(s.money,25000);c.a.loy=clamp(c.a.loy+20,0,100);c.a.fans=Math.round(c.a.fans*1.15);return 'Out by morning. "Free" merch sold out.'}],
  ['Let them sit',(s,c)=>{c.a.jail=ri(2,5);c.a.loy=clamp(c.a.loy-25,0,100);return `${c.a.jail} months. No releases, no income, and they won't forget it.`}]]},
 {id:'lab_adv',w:3,c:()=>S.artists.length,pre:()=>{const a=pk(S.artists);return {a,v:Math.round(5000+a.fans*.08)}},t:'They want an advance',x:(s,c)=>`${esc(c.a.n)} is asking for ${usd(c.v)} "for a car, for the image."`,ch:[
  ['Pay it',(s,c)=>{s.money-=Math.min(s.money,c.v);c.a.loy=clamp(c.a.loy+15,0,100);return 'They posted the car. It\'s purple.'}],
  ['Say no',(s,c)=>{c.a.loy=clamp(c.a.loy-12,0,100);return 'They took the bus to the studio and told everyone.'}]]},
 {id:'lab_out',w:6,c:()=>S.artists.some(a=>a.loy<22),pre:()=>({a:S.artists.slice().sort((x,y)=>x.loy-y.loy)[0]}),t:'They want out',x:(s,c)=>`${esc(c.a.n)}'s new manager sent a letter. They want out of their deal.`,ch:[
  ['Let them go',(s,c)=>{s.artists=s.artists.filter(x=>x!==c.a);return 'Clean break. You kept your dignity.'}],
  ['Give them a better deal',(s,c)=>{c.a.cut=Math.max(10,c.a.cut-15);c.a.loy=55;return `The label now keeps ${c.a.cut}%. They stayed.`}],
  ['Hold them to the contract',(s,c)=>{c.a.loy=10;add('rep',-4);if(!s.caseQ)s.caseQ={c:'contract dispute',sev:1,m:s.months+3};return 'They\'re suing. The comments are not on your side.'}]]},
 {id:'lab_party',w:2,c:()=>MAT()&&S.artists.length>=2,pre:()=>({a:pk(S.artists)}),cine:'m_penthouse',t:'Label afterparty',x:(s,c)=>`The ${esc(s.lab.n)} afterparty is out of control. ${esc(c.a.n)} is on the balcony railing filming a story.`,ch:[
  ['Shut it down',(s,c)=>{c.a.loy=clamp(c.a.loy-6,0,100);add('rep',2);return 'Lights on, everybody out. The neighbors clapped.'}],
  ['Let it rock',(s,c)=>{add('clout',5);add('heat',4);c.a.fans=Math.round(c.a.fans*1.1);if(chance(.25)){hospital('A label afterparty got out of hand.');return 'Somebody pushed you into the pool. The pool was empty.'}return 'The story got two million views. Somebody\'s couch is gone.'}]]}
];
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S||!S.biz||!S.biz.label)return;ensL();const L=S.lab;let tot=0;
  S.artists.forEach(a=>{if(a.jail>0){a.jail--;a.loy=clamp(a.loy-2,0,100);return}
    a.fans=Math.round(a.fans*rnd(1,a.pot+hqB()+(L.dist?.01:0))+50);tot+=income(a);
    a.loy=clamp(a.loy+(a.cut>=45?-2:a.cut<=25?1:0)-(S.months-a.seen>4?2:0)+(L.hq?1:0),0,100);
    if(a.fans>=1e6&&!a.star){a.star=1;ach('lab_star');cine('lab_star',{a});log(`<b>${esc(a.n)}</b> passed a million fans.`,'big')}});
  if(L.dist)tot=Math.round(tot*.8);
  if(tot){S.money+=tot;log(`${esc(L.n)} brought in ${usd(tot)}.`,'good')}
  if(!L.offer&&!L.dist&&rosterFans()>400000&&chance(.3)){L.offer=Math.round(rosterFans()*2+500000);log(`A major wants to distribute ${esc(L.n)}. Check the label page.`,'big')}
  if(S.artists.length&&chance(.28)){const ok=LEV.filter(e=>{try{return e.c()}catch(x){return false}});if(S.artists.length>=2&&chance(.15))ok.push({beef:1,w:2});
    let t=ok.reduce((s,e)=>s+e.w,0)*Math.random();for(const e of ok){t-=e.w;if(t<=0){if(e.beef){const [x,y]=S.artists.slice().sort(()=>Math.random()-.5);fireEvent(BEEF,{a:x,b:y})}else fireEvent(e);break}}}
};
}
