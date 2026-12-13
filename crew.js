// UNDAGROUND · LINK UP — things to do with several friends at once.
// Pick two to four people (special friends, Tre, your partner, Cherry, bosses you've made peace with) and one activity.
// Everyone shows up in the cinematic, every relationship moves, and some people bring their own chaos. All made up.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const nm=id=>(S.rel[id]&&S.rel[id].n)||id;
const FRD=()=>window.FRIENDS||{};
const skOf=id=>{const F=FRD()[id];if(F)return F.sk;const r=(window.RIVALS||[]).find(x=>x.id===id);if(r)return r.sk;return id==='tre'?55:id==='cherry'?62:40};
const themeOf=id=>{const F=FRD()[id];if(F)return F.theme;const B=window.BOSSES&&BOSSES[id];return B?B.theme:null};

// who can come: people you're on good terms with
function cands(){const out=[];if(!S||!S.rel)return out;const F=FRD();
  Object.keys(F).forEach(id=>{if(S.friends&&S.friends[id]&&S.friends[id].met&&S.rel[id]&&rel(id)>=10)out.push(id)});
  ['tre','partner','cherry'].forEach(id=>{if(S.rel[id]&&S.rel[id].n&&rel(id)>=10)out.push(id)});
  if(S.bosses)Object.keys(S.bosses).forEach(id=>{const b=S.bosses[id];if(b&&b.beat&&S.rel[id]&&rel(id)>=10)out.push(id)});
  return out.filter((v,i,a)=>a.indexOf(v)===i)}
window.crewCands=cands;

// ---------- the activities ----------
const ACTS=[
 {k:'studio',n:'Studio night · posse cut',d:'Everybody gets a verse. One song, every name on it.',e:2,cost:n=>150*n,sc:'studio',lb:'Posse cut',mode:'talk'},
 {k:'cypher',n:'Cypher',d:'A circle, one speaker, everybody goes.',e:1,cost:()=>0,sc:'street',lb:'The cypher',mode:'perform'},
 {k:'out',n:'Night out',d:'Club, a section, too many photos.',e:1,cost:n=>180*n,sc:'club',lb:'VIP',mode:'dance'},
 {k:'trip',n:'Road trip',d:'One car, one aux cord, no plan.',e:2,cost:n=>90*n,sc:'street',lb:'Gas station, 300 miles out',mode:'talk'},
 {k:'hoop',n:'Pickup game',d:'Shirts vs skins. Trash talk is mandatory.',e:1,cost:()=>0,sc:'court',lb:'Pickup game',mode:'hype'},
 {k:'content',n:'Content day',d:'Film a month of posts in one afternoon.',e:1,cost:()=>0,sc:'photo',lb:'Content day',mode:'pose'},
 {k:'cook',n:'Cookout',d:'A grill, folding chairs, somebody\'s aunt.',e:1,cost:n=>50*n,sc:'dinner',lb:'Cookout',mode:'sittalk'}
];
const BOND=['found out they grew up four streets apart','have the exact same favorite album','hate the same producer, for different reasons','argued about the best fast food for an hour and both lost','made a handshake. It has eleven steps','both think your second song is your best one','swapped numbers. You\'re now in two group chats'];
// people who bring their own energy
const QUIRK={
 grim:['2grimeyy showed up with his own speaker. Nobody invited him. He played "the song that\'s gonna change everything." It changed nothing.','2grimeyy told everyone he\'s "basically the reason" you got good. Nobody corrected him. Nobody had the energy.','2grimeyy asked for a group photo, then asked to be in the middle, then cropped everyone else out.'],
 scare:['scaretakinn counted his cash twice, then paid for everybody.','scaretakinn played one beat off his phone and the whole group went quiet. "I made that this morning."'],
 solo:['Solo asked every single person where their mama was.','Solo started beef with a stranger, ended it, and made a new friend, all in under ten minutes.'],
 rbmax:['Recordboymax streamed the whole thing. Chat named the group.','Recordboymax turned somebody\'s laugh into a beat on the spot. It goes hard.'],
 smudgo:['Smudgo filmed everything and gave everybody a thumbs down. Affectionately.'],
 beam:['Beamdull600 asked everyone "how old u is, Molly?" Nobody was named Molly.'],
 infant:['Infantladen roasted everyone\'s shoes, one by one, including her own.'],
 webb:['Webbsplurg barely said a word all night. Everybody wanted his approval anyway.'],
 tre:['Tre told the story about you two at fourteen. Again. It gets better every time.'],
 partner:['Your partner got along with everybody. Almost suspiciously well.'],
 cherry:['Cherry Vendetta showed up two hours late in a full look and was instantly the main character.'],
 dstroy:['dstroyerr brought three fans in cosplay. They were great. He still doesn\'t know who they are.'],
 sofanta:['sofanta said his album is dropping "any day now." Everyone nodded.'],
 fuze:['shortfuze went live halfway through to explain that he was "chilling." He was chilling. It was weird.']
};

// cinematic with the whole crew in it
CINE.crew_hang=(s,c)=>{const ids=c.ids||[],spk=c.spk||0;return mkScene({scene:c.sc||'street',music:c.mu||'calm',speaker:spk,
  opts:{label:c.lb||'The crew',npcs:ids.map((id,i)=>({look:lookOf(id),mode:i===spk?'talk':(c.mode||'idle')}))},
  lines:()=>[c.l0||'',ids[spk]?`${nm(ids[spk])}: "${c.l1||''}"`:'',c.l2||'']})(s,c)};

const SAY={
 studio:['Everybody pick a pocket. Nobody steps on nobody.','Eight bars each. Hook\'s mine.','Run it back. One more time. Okay, two more.'],
 cypher:['Who\'s next? Nobody\'s skipping.','Keep it going, keep it going!','Pass the aux. No, the OTHER aux.'],
 out:['Section\'s booked. Phones down. Actually, phones up.','Tonight we don\'t talk about music. Okay, a little.','Who\'s paying for this? I\'m kidding. You are.'],
 trip:['Aux is mine. Rules are rules.','No plan is the plan.','Gas station snacks are a food group.'],
 hoop:['Shirts and skins. You\'re skins.','Call your own fouls. Honor system. No honor.','Next bucket wins. Then next bucket wins again.'],
 content:['Three outfits each. We\'re posting till next month.','Do the bit again. Funnier.','That\'s the one. That\'s the thumbnail.'],
 cook:['Don\'t touch the grill. Nobody touches the grill.','Who brought the potato salad? Who made it?','Plate up. Seconds are earned.']};

function run(a,ids){const n=ids.length,names=ids.map(nm);let sum=0,line='',extra=[];
  const avgSk=ids.reduce((t,id)=>t+skOf(id),0)/n;
  const bond=ri(6,10)+(a.k==='trip'?3:0);ids.forEach(id=>relAdd(id,bond+ri(0,3)));
  if(!S.flags)S.flags={};S.flags.crew=(S.flags.crew||0)+1;ach('crew_up');if(n>=4)ach('crew_full');
  const spk=ri(0,n-1),mu=themeOf(ids[spk])||'calm';
  if(a.k==='studio'){const g=makeSong({feat:featName(names),q:clamp(S.skill*.5+avgSk*.4+n*3+rnd(-3,8),5,99)});g.fn=n;add('prod',1);add('skill',1);if(n>1)ach('posse_cut');
    line=`"${esc(g.t)}" feat. ${esc(g.feat)} is in your vault. Grade <b>${grade(g.q)}</b>. ${g.q>=75?'Everybody wants it out tomorrow.':g.q>=45?'Solid. Somebody\'s verse is carrying it. Nobody will say whose.':'Too many cooks. It\'s a mess. A fun mess.'}`}
  else if(a.k==='cypher'){add('skill',2);add('rep',2+n);const best=ids.slice().sort((x,y)=>skOf(y)-skOf(x))[0];add('mood',6);
    line=`It went around the circle ${ri(4,9)} times. ${esc(nm(best))} had the bar of the night. ${S.skill>avgSk?'You had the second-best. Then the best, on the last lap.':'You held your own.'}`}
  else if(a.k==='out'){add('mood',10);add('clout',2*n);add('hype',2);
    line=`Photos from the section are everywhere by morning. ${MAT()&&chance(.25)?'Somebody got kicked out. Nobody will say who. (It was you.)':'Nobody got kicked out. A personal best.'}`;if(MAT()&&chance(.15))add('heat',2)}
  else if(a.k==='trip'){add('mood',14);add('health',3);add('skill',1);
    line=`${ri(240,610)} miles, ${ri(3,7)} gas stations, one wrong turn that became the best part. You wrote a whole verse in the back seat.`}
  else if(a.k==='hoop'){add('health',5);add('mood',7);const mvp=pk(ids.concat(['you']));
    line=mvp==='you'?'You hit the game winner. You will be bringing this up for years.':`${esc(nm(mvp))} was the MVP and will not stop talking about it.`}
  else if(a.k==='content'){const g=Math.round((120+S.fans*.008)*n*(1+S.clout/200));add('fans',g);add('hype',3*n);
    line=`A month of posts in one afternoon. The group video did numbers: <b>+${fmt(g)} fans</b>.`}
  else if(a.k==='cook'){add('mood',9);add('health',2);
    line=`Somebody's aunt adopted all of you. ${chance(.5)?'There are leftovers in your fridge for a week.':'She asked when you\'re "getting a real job." You told her. She is unconvinced.'}`}
  if(n>=2){const x=pk(ids),y=pk(ids.filter(i=>i!==x));if(y){extra.push(`${esc(nm(x))} and ${esc(nm(y))} ${pk(BOND)}.`);relAdd(x,1);relAdd(y,1)}}
  ids.forEach(id=>{if(QUIRK[id]&&chance(.6))extra.push(pk(QUIRK[id]))});
  if(ids.includes('grim')&&ids.includes('scare'))extra.push('scaretakinn played 2grimeyy one beat. 2grimeyy said "mine\'s better." It was not. scaretakinn just nodded and counted his cash.');
  const l1=pk(SAY[a.k]);
  cine('crew_hang',{ids,spk,sc:a.sc,lb:a.lb,mode:a.mode,mu,l0:`${a.n.split(' · ')[0]} with ${featName(names)}.`,l1,l2:extra[0]||''});
  log(`${a.n.split(' · ')[0]} with ${esc(featName(names))}.`,'good');
  result(a.n.split(' · ')[0],`<p>${line}</p>${extra.length?`<p>${extra.join(' ')}</p>`:''}<p class="desc">Everybody: +${bond} or more.</p>`,'The crew','good')}

function openCrew(){const C=cands();if(C.length<2){toast('You need at least two friends at 10+.');return}
  let sel=C.slice().sort((a,b)=>rel(b)-rel(a)).slice(0,Math.min(3,C.length));
  const draw=()=>`<div class="form"><div class="fld"><span class="lb">Who's coming · 2 to 4 · ${sel.length} picked</span><div class="chips">${C.map(id=>`<button class="chip ${sel.includes(id)?'on':''}" data-c="${id}">${esc(nm(id))}<small>${rel(id)}</small></button>`).join('')}</div></div>
    <div class="fld"><span class="lb">What are we doing</span>${ACTS.map(a=>{const cost=a.cost(sel.length);return `<button class="ghost crewAct" data-a="${a.k}" style="display:block;width:100%;text-align:left;margin:6px 0"><b>${a.n}</b><br><small>${a.d} · ${'✝'.repeat(a.e)}${cost?' · '+usd(cost):''}</small></button>`}).join('')}</div>
    <p class="desc">Everyone you bring gets closer to you. Some of them bring their own chaos.</p></div>`;
  openSheet('Link up with the crew',draw(),b=>{b.onclick=e=>{const c=e.target.closest('[data-c]'),ab=e.target.closest('[data-a]');
    if(c){const id=c.dataset.c,i=sel.indexOf(id);if(i>=0)sel.splice(i,1);else{if(sel.length>=4){AU.play('bad');return toast('Four max. The car only fits five.')}sel.push(id)}AU.play('click');b.innerHTML=draw()}
    else if(ab){const a=ACTS.find(x=>x.k===ab.dataset.a);if(sel.length<2){AU.play('bad');return toast('Pick at least two people.')}
      const cost=a.cost(sel.length);if(S.energy<a.e){AU.play('bad');return toast('Not enough energy this month.')}if(S.money<cost){AU.play('bad');return toast(`That costs ${usd(cost)}.`)}
      S.energy-=a.e;S.money-=cost;closeSheet();const ids=sel.slice();enqueue(async()=>{run(a,ids);render();save()})}}})}
window.openCrew=openCrew;

Object.assign(ACH,{crew_up:'Link up',crew_full:'Whole squad'});

// the Life tab: a Crew section
const oL=EXTRA.Life;
EXTRA.Life=()=>{const r=oL?oL():[];if(!S||S.jail)return r;const C=cands();
  r.push({sec:'Crew'},{t:'Link up with the crew',d:C.length>=2?`Pick 2 to 4 of your ${C.length} people. Studio, cypher, a night out, a road trip and more.`:'Two friends at 10+ first: special friends, Tre, your partner, bosses you made peace with.',lock:C.length<2?'Need two friends at 10+':0,keep:1,fn:openCrew});
  return r};

// the group chat sometimes makes the plan for you
EVENTS.push({id:'crew_chat',w:4,cd:6,c:s=>!s.jail&&cands().length>=3,
  pre:s=>{const ids=cands().sort(()=>Math.random()-.5).slice(0,3),a=pk(ACTS.filter(x=>x.e===1));return {ids,a,spk:0,sc:a.sc,lb:'The group chat',mode:'talk',mu:themeOf(ids[0])||'calm',l0:'Your phone won\'t stop buzzing. The group chat has a plan.',l1:pk(SAY[a.k]),l2:'Everybody is waiting on you.'}},
  cine:'crew_hang',t:'The group chat',
  x:(s,c)=>`<p>The group chat is going off. <b>${esc(featName(c.ids.map(nm)))}</b> want to do a <b>${c.a.n.split(' · ')[0].toLowerCase()}</b> today.${c.a.cost(3)?` Your share is ${usd(c.a.cost(3))}.`:''}</p>`,
  ch:[['Pull up',(s,c)=>{const cost=c.a.cost(c.ids.length);if(s.money<cost){relAdd(c.ids[0],-2);return 'You couldn\'t cover your share. They went without you and sent photos.'}s.money-=cost;s.energy-=1;run(c.a,c.ids);return ''},{ok:s=>s.energy>=1,t:'Needs ✝'}],
      ['Leave them on read',(s,c)=>{c.ids.forEach(id=>relAdd(id,-2));return 'They went without you. The photos look fun. You looked at them twice.'}]]});
})();
