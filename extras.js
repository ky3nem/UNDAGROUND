// UNDAGROUND v8.4 — every character's theme plays while you deal with them, unlockable background music,
// multi-artist features, new early-career and late-career moves, the luxury store, more cars/homes/studio levels,
// and the new music-making minigame (studio session: flow line + mix desk).
'use strict';
(()=>{
const $=s=>document.querySelector(s);
const pk=a=>a[Math.floor(Math.random()*a.length)];
const isOn=id=>{const e=document.getElementById(id);return !!(e&&e.classList.contains('on'))};
const fmet=id=>!!(S&&S.friends&&S.friends[id]&&S.friends[id].met&&S.rel[id]);
const MSG=(title,text,tag,sfx)=>result(title,text,tag||'Career',sfx||'good');
const ensureX=()=>{if(!S)return;if(!S.lux)S.lux={};if(!S.xf)S.xf={};if(S.bgm===undefined)S.bgm=null;if(!S.bgmSeen)S.bgmSeen=[];if(typeof AU!=="undefined"&&AU.setHome)AU.setHome(bgmOk(S.bgm)?S.bgm:null)};
const oldEnsure=window.ensureState;window.ensureState=()=>{oldEnsure&&oldEnsure();ensureX()};
// once-per-period helper: lock text while on cooldown
const cdLock=(k,m)=>S.xf[k]!=null&&S.months-S.xf[k]<m?`Again in ${m-(S.months-S.xf[k])} month${m-(S.months-S.xf[k])>1?'s':''}`:0;
const stamp=k=>{S.xf[k]=S.months};
const fanLock=(n,txt)=>S.fans<n?`Needs ${fmt(n)} fans${txt?' · '+txt:''}`:0;

// =====================================================================
// 1. Everyone's theme plays whenever you deal with them
// =====================================================================
const THEME_OF={ben:'ben',sunny:'sunny',jolly:'jolly',infant:'infant',beam:'beam',webb:'webb',smudgo:'smudgo',eightd:'eightd',brick:'brick',dstroy:'dstroy',grim:'grim',sofanta:'sofanta',solo:'solo',rbmax:'rbmax',scare:'scare',fuze:'fuze'};
window.THEME_OF=THEME_OF;
let held=null,hT=null,idle=0;
const minigameOn=()=>!!(document.getElementById('rgC')||document.getElementById('ssC'));
function check(){if(!held){clearInterval(hT);hT=null;return}
  if(isOn('cine')){idle=0;return}// a cinematic owns the music while it runs
  if(isOn('sheet')||isOn('pop')||window.PHONE_CAMF){idle=0;if(!minigameOn()&&AU.on.music&&AU.mode!==held)AU.music(held);return}
  if(++idle>=3){held=null;clearInterval(hT);hT=null;if(isOn('game'))AU.home()}}
function holdTheme(id){const k=THEME_OF[id];if(!k||typeof AU==="undefined")return;held=k;idle=0;if(AU.on.music&&AU.mode!==k&&!isOn('cine'))AU.music(k);if(!hT)hT=setInterval(check,350)}
window.holdTheme=holdTheme;
// their events (ids start with their name), their profiles, their scenes
window.onEvent=ev=>{if(!ev||!ev.id)return;const id=Object.keys(THEME_OF).find(k=>ev.id.startsWith(k+'_'));if(id)holdTheme(id)};
const oPE=window.personExtra;window.personExtra=(id,p,rows)=>{oPE&&oPE(id,p,rows);if(THEME_OF[id])holdTheme(id)};

// =====================================================================
// 2. Background music: beat a boss or make a special friend, unlock their theme for home
// =====================================================================
const BGM=[
  {k:'ben',n:'PROMO · Ben Boatson',by:'prod. omatbeatzz',need:'Dethrone Ben Boatson',ok:()=>S.boss&&S.boss.crowned},
  {k:'sunny',n:'Sunny theme',by:'prod. luvmarko',need:'Beat Sunny',ok:()=>S.bosses&&S.bosses.sunny&&S.bosses.sunny.beat},
  {k:'jolly',n:'Jolly Santuna theme',by:'clip supplied by the player',need:'Beat Jolly Santuna',ok:()=>S.bosses&&S.bosses.jolly&&S.bosses.jolly.beat},
  {k:'eightd',n:'eightdangerous theme',by:'prod. jamxxl4',need:'???',hide:()=>!(S.bosses&&S.bosses.eightd&&S.bosses.eightd.met),ok:()=>S.bosses&&S.bosses.eightd&&S.bosses.eightd.beat},
  {k:'brick',n:'brickseason theme',by:'prod. xhj3',need:'Beat brickseason',ok:()=>S.bosses&&S.bosses.brick&&S.bosses.brick.beat},
  {k:'dstroy',n:'dstroyerr theme',by:'prod. RollieRevenge',need:'???',hide:()=>!(S.bosses&&S.bosses.dstroy&&S.bosses.dstroy.met),ok:()=>S.bosses&&S.bosses.dstroy&&S.bosses.dstroy.beat},
  {k:'grim',n:'2grimeyy theme',by:'clip supplied by the player',need:'???',hide:()=>!(S.bosses&&S.bosses.grim&&S.bosses.grim.met),ok:()=>S.bosses&&S.bosses.grim&&S.bosses.grim.beat},
  {k:'sofanta',n:'sofanta theme',by:'prod. starfinesse_',need:'???',hide:()=>!(S.bosses&&S.bosses.sofanta&&S.bosses.sofanta.met),ok:()=>S.bosses&&S.bosses.sofanta&&S.bosses.sofanta.beat},
  {k:'infant',n:'Infantladen theme',by:'prod. xay3k',need:'Become friends with Infantladen',ok:()=>fmet('infant')},
  {k:'beam',n:'Beamdull600 theme',by:'prod. 100K',need:'Become friends with Beamdull600',ok:()=>fmet('beam')},
  {k:'webb',n:'CRASH OUT · Webbsplurg',by:'prod. DJ HARMOR',need:'Become friends with Webbsplurg',ok:()=>fmet('webb')},
  {k:'smudgo',n:'Smudgo intro loop',by:'clip supplied by the player',need:'Become friends with Smudgo',ok:()=>fmet('smudgo')},
  {k:'solo',n:'Solo theme',by:'prod. ProdbyB3_',need:'???',hide:()=>!fmet('solo'),ok:()=>fmet('solo')},
  {k:'rbmax',n:'Recordboymax theme',by:'prod. drippxyblue',need:'Become friends with Recordboymax',ok:()=>fmet('rbmax')},
  {k:'scare',n:'scaretakinn theme',by:'boohavinn type beat, prod. lazermade',need:'Become friends with scaretakinn',ok:()=>fmet('scare')},
  {k:'fuze',n:'shortfuze theme',by:'prod. dmntxo',need:'Run into shortfuze',ok:()=>S.bosses&&S.bosses.fuze&&S.bosses.fuze.met}];
const BGV=()=>BGM.filter(b=>!b.hide||!b.hide());
window.SECRET_ACH={gr_met:1,gr_beat:1,sf_met:1,sf_beat:1,f_solo:1,ds_met:1,ds_beat:1,e8_met:1,e8_beat:1,bruck_met:1,bruck_fire:1,bruck_trash:1};window.SECRET_LOCK={'bag:tote':1,'grill:ruby':1,'hat:redbrim':1,'top:bomber':1,'neck:glove':1};
function bgmOk(k){if(!k)return true;const b=BGM.find(x=>x.k===k);return !!(b&&S&&b.ok())}
window.bgmRow=()=>{if(!S)return '';const n=BGV().filter(b=>b.ok()).length,cur=S.bgm&&BGM.find(b=>b.k===S.bgm);
  return `<button class="rw" data-a="bgm"><span><b>Background music · ${cur?cur.n:'Radio'}</b><small>${n}/${BGV().length} themes unlocked · beat bosses and make special friends to unlock more</small></span><span class="cost">pick ›</span></button>`};
window.bgmPick=()=>{ensureX();
  const rows=[{sec:'Home music'},{t:'Radio',d:'KICK THE DOOR and the synth stations. Skip tracks with the Radio button.',right:S.bgm?'':'<span class="grade">on</span>',keep:1,fn:()=>{S.bgm=null;AU.setHome(null);AU.home();save();bgmPick()}}];
  rows.push({sec:'Unlocked themes'});
  BGV().forEach(b=>{const ok=b.ok();rows.push({t:b.n,d:ok?b.by:b.need,lock:ok?0:'Locked · '+b.need,right:S.bgm===b.k?'<span class="grade">on</span>':ok?'<span class="grade">play</span>':'',keep:1,
    fn:()=>{S.bgm=b.k;AU.setHome(b.k);AU.home();toast(`Now playing at home: ${b.n}`,'Background music');save();bgmPick()}})});
  list('Background music',rows,'<p class="desc" style="padding:10px 18px 0">Beat a boss or make a special friend and their theme song can play at home.</p>')};

// =====================================================================
// 3. Features: put up to three artists on one song
// =====================================================================
window.featCands=()=>{const c=[];if(!S)return c;
  if(S.inv&&S.inv.feat)c.push({id:'_bought',n:S.inv.feat,cost:0,q:6,fixed:1,d:'verse you already paid for'});
  if(S.rel.tre&&S.inv.feat!=='Tre')c.push({id:'tre',n:'Tre',cost:0,q:2,d:'your day one'});
  if(window.FRIENDS)Object.keys(FRIENDS).forEach(id=>{if(fmet(id))c.push({id,n:FRIENDS[id].n,cost:0,q:Math.round(FRIENDS[id].sk/11),d:'special friend',lock:rel(id)<30?'Bond 30+':0})});
  (S.rivals||[]).forEach(r=>{if(!S.rel[r.id]||(S.inv&&S.inv.feat===r.n))return;const beat=(r.boss&&S.boss&&S.boss.crowned)||(S.bosses&&S.bosses[r.id]&&S.bosses[r.id].beat);
    c.push({id:r.id,n:r.n,cost:beat?0:Math.round(Math.min(60000,800+(r.fans||0)*.04)),q:Math.round(4+(r.sk||60)/14),d:beat?'you beat them · free':'rival',lock:!beat&&rel(r.id)<50?'Respect 50+':0})});
  return c};
window.featName=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' & '+a[a.length-1];

// =====================================================================
// 4. New things to do: the come-up (early) and the big leagues (late)
// =====================================================================
CINE.x_fest=mkScene({scene:'stage',opts:{size:'big',label:'Festival main stage',pm:'perform'},music:'rage',sfx2:'flash',
  lines:(s,c)=>['Ninety thousand people. Golden hour. Your name on the screen the size of a building.','',c.l||'You can\'t hear yourself. You don\'t need to. They know every word.']});
CINE.x_stadium=mkScene({scene:'stage',opts:{size:'big',label:'Stadium · sold out',pm:'perform'},music:'nite',sfx2:'flash',
  lines:()=>['A stadium. Your stadium. Phone lights from the floor to the top row.','','Fireworks on the last drop. The whole place shakes.']});
CINE.x_tv=mkScene({scene:'stage',opts:{size:'venue',label:'Late-night TV',pm:'perform'},music:'dark',
  lines:()=>['"Ladies and gentlemen, performing their new single..."','','Four minutes on network TV. Your mom recorded it on three devices.']});
CINE.x_runway=mkScene({scene:'runway',opts:{label:'Fashion week',pm:'walk'},music:'vamp',
  lines:()=>['Fashion week. Front row is people you used to screenshot.','','One walk down the runway. Every camera follows you.']});
const EARLY=()=>S.fans>=30000?[]:[{sec:'The come-up'},
  {t:'Open mic night',d:'Five minutes, a broken mic, twelve people. Flow up and maybe a few fans.',e:1,fn:()=>{act('club');add('skill',2);const f=ri(10,60);add('fans',f);
    if(chance(.3)){add('rep',2);S.money+=100;MSG('Open mic',`The host slipped you $100 and asked you back next week. +${f} fans.`,'Come-up')}else MSG('Open mic',`Somebody filmed it. +${f} fans.`,'Come-up')}},
  {t:'Hand out CDs at the mall',d:'Burned CDs with your name in Sharpie. $25 in blank discs.',e:1,cost:25,fn:()=>{const f=ri(20,120);add('fans',f);
    if(chance(.22)){add('mood',-2);MSG('Mall security',`Security walked you out after forty CDs. +${f} fans anyway.`,'Come-up','bad')}else MSG('Hand-to-hand',`Two hundred CDs, gone. +${f} fans, and one guy says he'll play it in his barbershop.`,'Come-up')}},
  {t:'Busk at the train station',d:'Speaker, mic, open backpack. Cash and a few new listeners.',e:1,fn:()=>{const m=ri(20,160),f=ri(5,40);S.money+=m;add('fans',f);add('mood',2);MSG('Busking',`${usd(m)} in the backpack and ${f} new followers.`,'Come-up','cash')}},
  {t:'Parking-lot cypher',d:'Six rappers, one speaker, a crowd forming. Win and the block knows your name.',e:1,fn:()=>{act('battle');const w=chance(.35+S.skill/200);add('skill',ri(1,3));
    if(w){add('rep',3);add('fans',ri(30,150));MSG('Cypher','You closed it out. Somebody yelled "who is that" and now everybody wants to know.','Come-up')}else{add('rep',-1);add('mood',-3);MSG('Cypher','You lost your place mid-verse. The clip is going around. You\'ll be back.','Come-up','bad')}}},
  {t:'Sneak into an industry event',d:'No badge, a confident walk. Maybe you meet someone.',e:1,lock:S.fans>=10000?'You get invited now':0,fn:()=>{if(chance(.5)){const p=pk(PRODUCERS.filter(p=>p.id!=='vanta'));if(!S.rel[p.id])S.rel[p.id]={n:p.n,role:'Producer',r:15};else relAdd(p.id,10);add('rep',1);MSG('You got in',`You ended up talking to ${p.n} by the bar for an hour. Numbers exchanged.`,'Come-up')}else{add('heat',2);add('mood',-3);MSG('Escorted out','Security asked for your badge. You did not have a badge.','Come-up','bad')}}},
  {t:'DM a hundred playlist curators',d:'Copy, paste, pray. Needs a released song.',e:1,lock:released().length?0:'Release a song first',fn:()=>{const g=released().sort((a,b)=>b.rel-a.rel)[0];
    if(chance(.15+S.clout/300)){g.boost=Math.max(1,g.boost)*1.5;add('fans',ri(150,600));MSG('Playlisted',`One curator answered. "${g.t}" is on a 40K-follower playlist now.`,'Come-up')}else MSG('Seen','Ninety-nine seen, one "lol." Keep going.','Come-up','bad')}},
  {t:'Get a local blog to write about you',d:'A small site, a big headline. $60 for the "feature fee."',e:1,cost:60,fn:()=>{add('hype',6);const f=ri(40,200);add('fans',f);MSG('Press','"The next name out of the city." Your mom shared it four times. +'+f+' fans.','Come-up')}},
  {t:'Start a dance challenge',d:'Make up a dance to your song and post it. Might catch, might not.',e:1,lock:released().length?0:'Release a song first',fn:()=>{const g=released().sort((a,b)=>b.st-a.st)[0];
    if(chance(.16+S.clout/220)){const f=Math.round(800+S.fans*.15);add('fans',f);add('hype',12);g.boost=Math.max(1,g.boost)*1.6;MSG('It caught',`Ten thousand people did your dance to "${g.t}". +${fmt(f)} fans.`,'Come-up')}else{add('fans',ri(10,80));MSG('Cute','Your cousin did it. Two of your friends did it. That was the whole trend.','Come-up','bad')}}}];
const LATE=()=>[{sec:'Big leagues'},
  {t:'Brand deal',d:'Energy drink, headphones, a phone. Big check, a little "sellout" talk.',e:1,lock:fanLock(100000)||cdLock('brand',6),fn:()=>{stamp('brand');const m=Math.round(20000+S.fans*.08);S.money+=m;add('clout',4);add('rep',-2);act('photo');MSG('Brand deal',`One shoot, three posts, ${usd(m)}. The comments called you a sellout for about a day.`,'Big leagues','cash')}},
  {t:'Mentor a newcomer',d:'Take a kid from your old block under your wing.',e:1,lock:fanLock(100000)||cdLock('mentor',4),fn:()=>{stamp('mentor');add('rep',3);add('mood',3);if(chance(.25)){add('rep',3);add('fans',Math.round(S.fans*.01));MSG('Mentor','The kid you mentored just went viral and thanked you first. The scene noticed.','Big leagues')}else MSG('Mentor','Studio time, honest notes, a ride home. They\'re getting better.','Big leagues')}},
  {t:'Sneaker collab',d:'Your own colorway. Lines around the block. Drip 50+.',e:2,lock:fanLock(150000)||(drip()<50?'Drip 50+ needed':0)||cdLock('sneaker',12),fn:()=>{stamp('sneaker');const m=Math.round(60000+S.fans*.15);S.money+=m;add('clout',10);act('photo');MSG('Sneaker collab',`Sold out in four minutes. Resale is three times retail. ${usd(m)} to you.`,'Big leagues','cash')}},
  {t:'Headline a festival',d:'Main stage, golden hour. Big money, big fans, rough on your body.',e:3,lock:fanLock(250000)||cdLock('fest',12),fn:()=>{stamp('fest');const m=Math.round(40000+S.fans*.06),f=Math.round(S.fans*.04);S.money+=m;add('fans',f);add('health',-8);add('clout',6);cine('x_fest',{});MSG('Festival headliner',`${usd(m)} and +${fmt(f)} fans. You lost your voice for three days.`,'Big leagues','good')}},
  {t:'Hometown charity concert',d:'Free show where you grew up. $25,000 out of your pocket.',e:2,cost:25000,lock:fanLock(250000)||cdLock('charity',12),fn:()=>{stamp('charity');add('rep',8);add('mood',8);add('fans',Math.round(S.fans*.02));relAdd('mom',10);MSG('Hometown show','Your old teachers came. Your mom cried in the front row. The city will never forget it.','Big leagues')}},
  {t:'Late-night TV performance',d:'Four minutes on network TV.',e:2,lock:fanLock(400000)||cdLock('tv',6),fn:()=>{stamp('tv');const f=Math.round(S.fans*.03);add('fans',f);add('rep',3);cine('x_tv',{});MSG('On TV',`Your performance trended all night. +${fmt(f)} fans.`,'Big leagues')}},
  {t:'Walk at fashion week',d:'One walk, every camera on you. Drip 60+.',e:2,lock:fanLock(500000)||(drip()<60?'Drip 60+ needed':0)||cdLock('runway',12),fn:()=>{stamp('runway');add('clout',12);add('fans',Math.round(S.fans*.02));cine('x_runway',{});MSG('Fashion week','You closed the show. The photos are everywhere.','Big leagues')}},
  {t:'Launch a fashion house',d:'Your own label of clothes. Pays every month and builds clout. $1.2M to start.',e:2,cost:1200000,lock:fanLock(750000)||(S.xf.house!=null?'Already running':0),fn:()=>{S.xf.house=S.months;add('clout',10);MSG('Fashion house','Your first collection sold out online in an hour. It pays you every month now.','Big leagues','cash')}},
  {t:'Documentary deal',d:'A streaming service wants your whole story.',e:2,lock:fanLock(1000000)||(S.xf.doc!=null?'Already made':0),fn:()=>{S.xf.doc=S.months;const m=400000;S.money+=m;add('rep',6);add('fans',Math.round(S.fans*.05));MSG('Documentary',`${usd(m)} and a crew following you for six months. It was number one in twelve countries.`,'Big leagues','cash')}},
  {t:'Stadium show',d:'Your own stadium. Needs a manager.',e:3,lock:fanLock(1000000)||(!S.manager?'Needs a manager':0)||cdLock('stadium',6),fn:()=>{stamp('stadium');const m=Math.round(250000+S.fans*.1),f=Math.round(S.fans*.06);S.money+=m;add('fans',f);add('health',-10);add('clout',8);cine('x_stadium',{});MSG('Stadium',`Sold out. ${usd(m)} and +${fmt(f)} fans.`,'Big leagues','cash')}},
  {t:'Halftime show guest spot',d:'Two minutes during the biggest game of the year.',e:2,lock:fanLock(2000000)||(S.xf.half!=null?'Already done':0),fn:()=>{S.xf.half=S.months;const f=Math.round(S.fans*.12);add('fans',f);add('clout',15);add('rep',-3);cine('x_stadium',{});MSG('Halftime','A hundred million people saw you. Some of the underground called it selling out. +'+fmt(f)+' fans.','Big leagues')}},
  {t:'Lifetime achievement honor',d:'They want to give you a trophy for your whole career.',e:1,lock:fanLock(5000000)||(S.xf.life!=null?'Already honored':0),fn:()=>{S.xf.life=S.months;add('rep',15);add('mood',10);S.title='Living legend';MSG('Honored','A standing ovation from people you grew up listening to. "Living legend" is your title now.','Big leagues')}}];
const wrapX=(k,fn)=>{window.EXTRA=window.EXTRA||{};const old=EXTRA[k];EXTRA[k]=()=>(old?old():[]).concat(S&&S.jail>0?[]:fn())};
wrapX('Career',()=>EARLY().concat(LATE()));
wrapX('Studio',()=>S.fans>=30000?[]:[{sec:'Come-up studio'},
  {t:'Rap over a free type beat',d:'YouTube beat, phone mic, no budget. A quick song for the vault.',e:1,fn:()=>{const g=makeSong({p:'self',pq:S.prod*.7});g.q=clamp(g.q-6,3,99);add('skill',1);
    if(chance(.2)){add('hype',5);add('fans',ri(40,200));MSG('Reposted',`The producer of the beat reposted "${g.t}". Grade ${grade(g.q)}.`,'New song','bass')}else MSG('In the vault',`"${g.t}" on a free beat. Grade ${grade(g.q)}.`,'New song','bass')}}]);

// =====================================================================
// 5. More to buy: cars, homes, studio levels, streetwear, the luxury store
// =====================================================================
[['bike','Superbike',32000,5,'#b0001a'],['jdm','Tuned import coupe',28000,5,'#d8d8dc'],['truck','Lifted pickup',61000,6,'#1a1a1a'],['electric','Electric sedan',89000,7,'#e8e6e0'],['vintage','Vintage convertible',120000,9,'#6b0f1a'],['ultra','Ultra-luxury sedan',450000,16,'#0b0b0c'],['hyper','Hypercar',2400000,22,'#101418']].forEach(c=>{if(!CARS.find(x=>x[0]===c[0]))CARS.push(c)});
CARS.sort((a,b)=>a[2]-b[2]);
if(!HOMES.find(h=>h[0]==='condo'))HOMES.splice(2,0,['condo','Midtown condo',2600,'studio']);
[['penthouse','Skyline penthouse',45000,'mansion'],['estate','Gated estate',90000,'mansion']].forEach(h=>{if(!HOMES.find(x=>x[0]===h[0]))HOMES.push(h)});
[[4,'Analog console room',180000,19],[5,'Private studio compound',900000,24]].forEach(s=>{if(!STUDIO.find(x=>x[0]===s[0]))STUDIO.push(s)});
// streetwear in the boutique (two of them are serious money)
const WEAR=[['top:camohoodie','Red camo jaw hoodie','All-over red camo, a shark jaw with teeth on the hood when you wear it up. Drip +14.'],['top:workjacket','Hooded canvas work jacket','Washed black duck canvas, flannel-lined hood, arched SINNERS letters. Drip +12.'],['top:skytee','Rhinestone skyline tee','Studded collar, airbrushed city at night, green rhinestone letters. Drip +10.'],['top:desiretee','Halftone face tee','Black tee, grainy halftone portrait, typewriter "Desire". Drip +8.']];
wrapX('Archive boutique',()=>[{sec:'The HOLLOWELL drop'}].concat(DROP.SHELF.concat([['','','']],WEAR).map(([k,n,d])=>{if(!k)return {sec:'Streetwear drop'};const own=S.owned[k];return {t:n,d,cost:own?0:LOCKED[k],lock:own?'Owned':0,
  fn:()=>{S.owned[k]=1;const [sl,v]=k.split(':');S.look[sl]=v;DROP.dress(S.look,sl,v);AU.play('cash');log(`Bought: ${n}.`,'good');refreshHome();toast(n+' is in your wardrobe','Boutique')}}})));
// the luxury store: things that keep paying you back in mood, health, clout or energy
const LUX=[
  ['gaming','Gaming setup',3500,'+2 mood a month.',{mood:2}],
  ['rig','Streaming rig and ring light',4500,'+1 clout a month.',{clout:1}],
  ['arcade','Vintage arcade cabinet',7500,'+1 mood a month.',{mood:1}],
  ['luggage','Designer luggage set',9000,'Drip +3.',{drip:3}],
  ['jetski','Jet ski',18000,'+3 mood a month.',{mood:3}],
  ['trainer','Personal trainer',30000,'+3 health a month. $1,500 a month.',{health:3,up:1500}],
  ['logo','Custom iced logo pendant',45000,'Drip +5, clout +4.',{drip:5,clout0:4}],
  ['piano','Grand piano',60000,'+1 flow and +1 beats a month.',{skill:1,prod:1}],
  ['phone','Diamond phone case',85000,'Drip +2, clout +6.',{drip:2,clout0:6}],
  ['chef','Private chef',90000,'+2 health and +2 mood a month. $4,000 a month.',{health:2,mood:2,up:4000}],
  ['art','Blue-chip painting',150000,'Rep +3, clout +8, drip +2.',{drip:2,clout0:8,rep0:3}],
  ['security','Security team',220000,'Heat −3 a month. $12,000 a month.',{heat:-3,up:12000}],
  ['boat','Speedboat',240000,'+4 mood a month, clout +5.',{mood:4,clout0:5}],
  ['horse','Racehorse',600000,'Clout +10. Sometimes it wins a purse.',{clout0:10,horse:1}],
  ['jetcard','Private jet card',900000,'+1 energy every month. $20,000 a month.',{energy:1,up:20000}],
  ['island','Private island',8000000,'+6 mood a month, rep +5, clout +20.',{mood:6,rep0:5,clout0:20}]];
window.LUX=LUX;
const owned=id=>!!(S&&S.lux&&S.lux[id]);
const luxP=k=>LUX.reduce((a,L)=>a+(owned(L[0])&&L[4][k]||0),0);
function openLux(){ensureX();list('Luxury & toys',[{sec:`Bank ${usd(S.money)}`}].concat(LUX.map(([id,n,c,d,p])=>({t:n,d,cost:owned(id)?0:c,lock:owned(id)?'Owned':0,
  fn:()=>{S.lux[id]=1;if(p.clout0)add('clout',p.clout0);if(p.rep0)add('rep',p.rep0);AU.play('cash');log(`Bought: ${n}.`,'good');ach('lux_first');if(LUX.every(L=>owned(L[0])))ach('lux_all');result('Bought',`${n}. ${d}`,'Luxury','cash')}}))))}
window.openLux=openLux;
Object.assign(ACH,{lux_first:'Treat yourself',lux_all:'Own everything',posse_cut:'Posse cut'});
wrapX('Life',()=>[{sec:'Spend it'},{t:'Luxury & toys',d:`${LUX.filter(L=>owned(L[0])).length}/${LUX.length} owned · jet skis to a private island`,fn:openLux,keep:1}]);
const oDrip=window.drip;window.drip=L=>(oDrip?oDrip(L):0)+(S?luxP('drip'):0);
const oCost=window.monthlyCost;window.monthlyCost=()=>(oCost?oCost():0)+(S?luxP('up'):0);
window.energyBonus=()=>S?luxP('energy'):0;
// monthly: luxury perks, fashion house income, newly unlocked background music
const oHook=window.HOOK_month;window.HOOK_month=()=>{oHook&&oHook();if(!S)return;ensureX();
  ['mood','health','clout','skill','prod','heat'].forEach(k=>{const v=luxP(k);if(v)add(k,v)});
  if(owned('horse')&&chance(.12)){const m=ri(20000,90000);S.money+=m;log(`Your racehorse won a purse: ${usd(m)}.`,'good')}
  if(S.xf.house!=null){const m=Math.round(30000+S.fans*.012);S.money+=m;add('clout',1)}
  BGM.forEach(b=>{if(b.ok()&&!S.bgmSeen.includes(b.k)){S.bgmSeen.push(b.k);log(`Unlocked background music: <b>${b.n}</b>. Pick it in Me → Background music.`,'big')}})};

// =====================================================================
// 6. The new music-making minigame: studio session
//    Part 1 · FLOW: one bar at a time, a playhead sweeps the line. Tap SPIT on every syllable, hold the long ones,
//             hit AD-LIB on the red diamonds. Part 2 · MIX: stop three moving faders in the green.
// =====================================================================
const PAT=[[[0,1],[4,1],[8,1],[12,1]],
  [[0,1],[2,1],[4,1],[8,1],[10,1],[12,4,'h']],
  [[0,1],[3,1],[6,1],[8,1],[10,1],[12,1],[14,1,'a']],
  [[0,1],[2,1],[3,1],[6,1],[8,1],[10,1],[12,3,'h']],
  [[0,1],[2,1],[4,1],[5,1],[6,1],[8,5,'h'],[14,1,'a']],
  [[0,1],[1,1],[2,1],[4,1],[6,1],[7,1],[8,1],[10,1],[12,1],[14,1,'a']]];
const FILL=['yeah','we','up','late','in','the','back','with','the','gang','no','sleep','pull','up','it','go','smoke','on','that','left','right','all','night','ice','on','me','run','it','back'];
const ADL=['WHAT','HUH','AYY','YEAH','GO','LET\'S GO'];
const SPITK=['Space','KeyJ','KeyF','ArrowDown','Digit2','Enter'],ADK=['KeyA','KeyK','KeyD','ArrowLeft','ArrowRight','Digit1','Digit3'];
const setPop=(tag,title,html,btns)=>{$('#popTag').textContent=tag;$('#popTitle').textContent=title;$('#popText').innerHTML=html;$('#popCh').innerHTML=btns;$('#popCh').onclick=null;$('#pop').classList.add('on')};
window.studioSession=(title,opt)=>new Promise(res=>{
  opt=opt||{};const beat=opt.mode==='beat',bpm=Math.min(opt.bpm||(beat?128:122),beat?128:122),B=60/bpm,ST=B/4,bars=Math.min(opt.bars||(beat?4:5),beat?4:5),pre=4*B,PF=.095,GD=.2;
  const words=(opt.words||'').toUpperCase().split(/\s+/).filter(Boolean);let wi=0;
  const notes=[];for(let b=0;b<bars;b++){const pool=b<2?PAT.slice(0,2):b<4?PAT.slice(0,4):PAT.slice(1,5);
    pk(pool).forEach(([s0,l,ty],j)=>{const t=pre+(b*16+s0)*ST,hk=(b%2===1&&j===0&&words.length);
      notes.push({b,s:s0,l,ty:ty||'t',t,e:t+l*ST,st:0,w:beat?(ty==='a'?'CRASH':ty==='h'?'808':pk(['KICK','HAT','SNARE','CLAP'])):ty==='a'?pk(ADL):hk?words[(wi++)%words.length]:FILL[(b*7+j)%FILL.length]})})}
  const end=pre+bars*16*ST+.5;
  setPop('Studio',title,`<p>${beat?'Chop the sample on the grid.':'Lay the verse down.'} Tap <b>SPIT</b> when the playhead reaches each circle (the shrinking ring shows when), <b>hold</b> through the long bars, and hit <b>AD-LIB</b> on the red diamonds. Close enough counts. Keys: <b>Space/J</b> spit · <b>A/K</b> ad-lib.</p>
    <div class="rg ss"><canvas id="ssC" width="300" height="300"></canvas><div class="rgJ" id="ssJ"></div></div>
    <div class="rgPads ssPads"><button class="rgPad" data-k="a" style="--c:#ff3348">AD-LIB</button><button class="rgPad" data-k="s" style="--c:#f4f1ea">SPIT</button></div>`,'');
  const cv=$('#ssC'),x=cv.getContext('2d'),W=300,H=300,X0=22,X1=278,LX=s=>X0+(X1-X0)*s/16;
  let pf=0,gd=0,ms=0,combo=0,maxc=0,done=false,fl=0,holdN=null,down=false;
  const a0=.25;for(let b=0;b<bars+1;b++){const bt=b*4*B;AU.drumAt('b',a0+bt,b%4===3?28:30);AU.drumAt('p',a0+bt,[54,57,61].map(n=>n+(b%4===2?-4:b%4===3?-2:0)));
    for(let k=0;k<8;k++)AU.drumAt('h',a0+bt+k*B/2);AU.drumAt('k',a0+bt);AU.drumAt('k',a0+bt+2.5*B);if(b>0)AU.drumAt('s',a0+bt+2*B);else for(let k=0;k<4;k++)AU.drumAt('s',a0+bt+k*B)}
  const prev=AU.mode;AU.music(null);const T0=performance.now()+a0*1000,now=()=>(performance.now()-T0)/1000;
  const judge=(t,c)=>{const j=$('#ssJ');if(!j)return;j.textContent=t+(combo>2?` · ${combo}x`:'');j.className='rgJ on '+c;clearTimeout(j._t);j._t=setTimeout(()=>j.className='rgJ',380)};
  const hitN=(n,d)=>{n.st=d<=PF?2:1;if(n.st===2){pf++;judge(n.ty==='a'?'AD-LIB!':'PERFECT','p')}else{gd++;judge('GOOD','g')}combo++;maxc=Math.max(maxc,combo);fl=1};
  const press=k=>{if(done)return;const t=now();let best=null,bd=9;for(const n of notes){if(n.st||n.hold)continue;const d=Math.abs(n.t-t);if(d<bd){bd=d;best=n}}
    if(!best||bd>.32)return;
    const want=best.ty==='a'?'a':'s';if(bd<=GD&&k!==want&&best.ty!=='h'){best.st=1;gd++;combo++;maxc=Math.max(maxc,combo);judge('GOOD','g');AU.hit(1);fl=1;return}
    if(bd<=GD){if(best.ty==='h'){best.hold=1;best.d=bd;holdN=best;AU.hit(2);judge('HOLD','g')}else{hitN(best,bd);AU.hit(best.ty==='a'?0:1)}}
    else{combo=0;judge('OFF BEAT','m');AU.play('click')}};
  const release=()=>{down=false;if(!holdN||done)return;const t=now(),n=holdN;holdN=null;if(t>=n.t+(n.e-n.t)*.55)hitN(n,n.d);else{n.st=-1;ms++;combo=0;judge('DROPPED','m')}};
  const kd=e=>{if(e.repeat)return;if(SPITK.includes(e.code)){e.preventDefault();down=true;press('s')}else if(ADK.includes(e.code)){e.preventDefault();press('a')}};
  const ku=e=>{if(SPITK.includes(e.code))release()};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  document.querySelectorAll('.ssPads .rgPad').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();if(b.dataset.k==='s'){down=true;press('s')}else press('a')});if(b.dataset.k==='s'){b.addEventListener('pointerup',release);b.addEventListener('pointerleave',()=>{if(down)release()})}});
  cv.addEventListener('pointerdown',e=>{e.preventDefault();down=true;press('s')});cv.addEventListener('pointerup',release);
  const drawBar=(b,y,t,dim)=>{const bs=pre+b*16*ST;x.globalAlpha=dim?.35:1;x.strokeStyle='#3a3a3a';x.lineWidth=2;x.beginPath();x.moveTo(X0,y);x.lineTo(X1,y);x.stroke();
    for(let s=0;s<=16;s++){x.fillStyle=s%4?'#2a2a2a':'#6a6a6a';x.fillRect(LX(s)-.5,y-(s%4?4:8),1,s%4?8:16)}
    for(const n of notes){if(n.b!==b||n.st===2&&!dim&&t-n.t>.25)continue;const cx=LX(n.s),cl=n.st>0?'#2affb0':n.st<0?'#5a1a20':n.ty==='a'?'#ff3348':'#f4f1ea';
      if(n.ty==='h'){x.fillStyle=n.hold&&!dim?'rgba(42,255,176,.55)':'rgba(244,241,234,.25)';x.fillRect(cx,y-6,LX(n.s+n.l)-cx,12);if(n.hold&&!dim){x.fillStyle='#2affb0';x.fillRect(cx,y-6,Math.min(1,(t-n.t)/(n.e-n.t))*(LX(n.s+n.l)-cx),12)}}
      x.fillStyle=cl;if(n.ty==='a'){x.save();x.translate(cx,y);x.rotate(Math.PI/4);x.fillRect(-7,-7,14,14);x.restore()}else{x.beginPath();x.arc(cx,y,8,0,6.3);x.fill()}
      if(!dim&&!n.st){const k=Math.max(0,Math.min(1,(n.t-t)/(B*2)));if(k>0){x.strokeStyle=n.ty==='a'?'rgba(255,51,72,.8)':'rgba(255,255,255,.7)';x.lineWidth=1.5;x.beginPath();x.arc(cx,y,8+k*22,0,6.3);x.stroke()}}
      x.fillStyle=dim?'#777':'#d8d4cb';x.font='bold 9px "Space Mono",monospace';x.textAlign='center';x.fillText(n.w,cx,y-16)}
    x.globalAlpha=1;return bs};
  const draw=()=>{if(done)return;const t=now();x.fillStyle='#050405';x.fillRect(0,0,W,H);
    if(fl>0){x.fillStyle=`rgba(42,255,176,${fl*.12})`;x.fillRect(0,0,W,H);fl=Math.max(0,fl-.08)}
    const cb=Math.max(0,Math.min(bars-1,Math.floor((t-pre)/(16*ST))));
    for(const n of notes){if(n.st||n.hold)continue;if(t-(n.ty==='h'?n.t:n.t)>GD){n.st=-1;ms++;combo=0;judge('MISS','m')}}
    if(holdN&&t>=holdN.e){const n=holdN;holdN=null;hitN(n,n.d)}
    if(holdN&&!down&&t<holdN.t+(holdN.e-holdN.t)*.55){const n=holdN;holdN=null;n.st=-1;ms++;combo=0;judge('DROPPED','m')}
    x.font='bold 10px "Space Mono",monospace';x.textAlign='left';x.fillStyle='#8a8a8a';x.fillText(`BAR ${Math.min(bars,cb+1)}/${bars}`,10,18);
    const bs=drawBar(cb,130,t,false);if(cb+1<bars)drawBar(cb+1,220,t,true);
    if(t>=pre){const ph=Math.max(0,Math.min(1,(t-bs)/(16*ST)));x.fillStyle='#ff1a3a';x.fillRect(LX(ph*16)-1,92,2,76);x.fillStyle='rgba(255,26,58,.25)';x.fillRect(LX(ph*16)-6,92,12,76)}
    else{x.fillStyle='#f4f1ea';x.font='900 40px "Space Mono",monospace';x.textAlign='center';x.fillText(String(Math.max(1,4-Math.floor(t/B))),W/2,62)}
    const sc=Math.round((pf+gd*.75)/notes.length*100);x.textAlign='right';x.fillStyle='#d8d4cb';x.font='bold 11px "Space Mono",monospace';x.fillText(`FLOW ${sc}%`,W-10,18);
    if(t>end){mixStage();return}requestAnimationFrame(draw)};
  // ---- part 2: the mix desk
  const mixStage=()=>{done=true;document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);
    const flow=Math.min(1,(pf+gd*.75)/notes.length*1.06),F=[['VOCAL','#f4f1ea'],['808','#a9b0b8'],[beat?'SWING':'REVERB','#ff3348']],got=[];let i=0,t0=performance.now(),zone=.2+Math.random()*.6,locked=false;
    setPop('Studio','Mix it down',`<p>Stop each fader inside the green. Tap <b>LOCK</b> or press <b>Space</b>.</p><div class="rg ss"><canvas id="ssC" width="300" height="300"></canvas></div><div class="rgPads ssPads"><button class="rgPad" data-k="l" style="--c:#2affb0">LOCK</button></div>`,'');
    const c2=$('#ssC'),y=c2.getContext('2d');let raf=0;
    const lock=()=>{if(locked||i>=3)return;const sp=.85+i*.3,ps=.5+.5*Math.sin((performance.now()-t0)/1000*sp*Math.PI),dz=Math.abs(ps-zone),v=dz<.1?1:Math.max(0,1-(dz-.1)/.45);got.push({ps,zone,v});AU.play(v>.8?'good':v>.4?'click':'bad');i++;locked=true;
      setTimeout(()=>{locked=false;t0=performance.now();zone=.15+Math.random()*.7;if(i>=3)finish(flow,got)},450)};
    const k2=e=>{if(SPITK.includes(e.code)||ADK.includes(e.code)){e.preventDefault();lock()}};document.addEventListener('keydown',k2);
    document.querySelector('.ssPads .rgPad').addEventListener('pointerdown',e=>{e.preventDefault();lock()});c2.addEventListener('pointerdown',e=>{e.preventDefault();lock()});
    const d2=()=>{if(!document.getElementById('ssC')){document.removeEventListener('keydown',k2);return}y.fillStyle='#050405';y.fillRect(0,0,300,300);
      for(let r=0;r<3;r++){const Y=70+r*80,g=got[r],act=r===i;y.fillStyle=act?F[r][1]:'#6a6a6a';y.font='bold 11px "Space Mono",monospace';y.textAlign='left';y.fillText(F[r][0]+(g?`  ${Math.round(g.v*100)}%`:''),22,Y-18);
        y.fillStyle='#161616';y.fillRect(22,Y-6,256,12);const z=g?g.zone:act?zone:null;if(z!=null){y.fillStyle='rgba(42,255,176,.35)';y.fillRect(22+(z-.1)*256,Y-8,.2*256,16)}
        const ps=g?g.ps:act&&!locked?.5+.5*Math.sin((performance.now()-t0)/1000*(.85+r*.3)*Math.PI):null;if(ps!=null){y.fillStyle=act?'#ff1a3a':'#f4f1ea';y.fillRect(22+ps*256-3,Y-12,6,24)}}
      raf=requestAnimationFrame(d2)};d2();
    const finish=async(flow,got)=>{cancelAnimationFrame(raf);document.removeEventListener('keydown',k2);const mix=got.reduce((a,g)=>a+g.v,0)/3,acc=Math.max(0,Math.min(1,flow*.75+mix*.25)),g=acc>.88?'S':acc>.74?'A':acc>.58?'B':acc>.4?'C':'D';
      setPop('Studio','Take '+(g==='S'||g==='A'?'locked':'done'),`<div class="rgRes"><b class="grade">${g}</b><div><p>Flow <b>${Math.round(flow*100)}%</b> · Mix <b>${Math.round(mix*100)}%</b></p><p>Perfect ${pf} · Good ${gd} · Miss ${ms}</p><p>Max combo ${maxc}</p></div></div>`,'<button>Continue</button>');
      AU.play(acc>.62?'good':'bad');if(acc>.78)AU.ad('yeah');
      await new Promise(r=>{$('#popCh').onclick=r});$('#pop').classList.remove('on');if(prev)AU.music(prev);else AU.home();res(acc)}};
  AU.play('riser');requestAnimationFrame(draw);
});

// =====================================================================
// 6. bruckpickemup: a reaction streamer who raids your livestreams. Impress him and he says it's fire on stream;
//    fail and he calls it trash. His clip plays every time you deal with him, then your music keeps going.
// =====================================================================
const BR={body:'m',skin:'#5a3523',hair:'cornrows',hairCol:'#0d0b0a',beard:'goatee',ears:'studs',neck:'goldcross',top:'redtee',topCol:'#0e0e10',bottom:'cargo',botCol:'#141414',shoes:'hitop',shoeCol:'#f2f2f2',hat:'none',eyes:'none',tats:'none',pierce:'none'};
if(typeof NPC!=='undefined')NPC.bruck=BR;
const BRL=hs=>Object.assign({},DEFLOOK,BR,hs?{hat:'headset'}:{});
Object.assign(ACH,{bruck_met:'Raided',bruck_fire:'Certified fire',bruck_trash:'Called it trash'});
const bst=()=>{if(!S.bruck)S.bruck={met:0,last:-99,sent:-99,good:0,trash:0};return S.bruck};
const ESC=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const USERS=['xoDrip','lilnoodle','chiefkeefsfan','wavy','808mafia_jr','ghostface99','yungtaco','nocap','sadboy','plugwalk','skrrt','4am'],UC=['#ff3348','#2affb0','#ffd23a','#7ab8ff','#e46aa8','#f4f1ea'];
const viewers=()=>fmt(Math.round(41000+bst().good*1800+Math.random()*9000));
const liveCard=(chat,v)=>`<div class="bkLive"><div class="bkTop"><i>● LIVE</i><span>${v||viewers()} watching</span></div><div class="bkName">bruckpickemup</div><div class="bkChat">${chat.map((m,i)=>`<p><b style="color:${UC[i%UC.length]}">${pk(USERS)}</b> ${ESC(m)}</p>`).join('')}</div></div>`;
const CH0=['he live','bruck react to my song pls','W stream','who we listening to','RUN IT'],CH1=['W','RUN IT BACK','who is this??','bro cooked','W SONG','added','this hard'],CH2=['L','trash fr','skip','ratio','next','💀💀','he cooked YOU'];
CINE.bruck_live=(s,c)=>({scene:'streamroom',opts:{label:'',npcs:[{look:BRL(1),mode:'sittalk'}]},shots:m=>{const n=m.N[0].p,X=n[0],Z=n[2],v=viewers();
  return [{a:[X,1.34,Z+1.95],b:[X,1.32,Z+1.78],la:[X,1.2,Z],d:2.1,on:()=>{AU.vox&&AU.vox('bruckvox')},card:liveCard([pk(CH0),pk(CH0)],v)},
    {a:[X+.05,1.3,Z+1.48],b:[X+.04,1.29,Z+1.34],la:[X,1.24,Z],d:2.1,card:liveCard([pk(CH0),pk(CH0),pk(CH0)],v)}]}});
CINE.bruck_react=(s,c)=>({scene:'streamroom',opts:{label:'',npcs:[{look:BRL(1),mode:c.good?'hype':'sittalk'}]},shots:m=>{const n=m.N[0].p,X=n[0],Z=n[2],v=viewers(),C=c.good?CH1:CH2;
  return [{a:[X,1.42,Z+1.9],b:[X,1.4,Z+1.7],la:[X,c.good?1.45:1.22,Z],d:2.7,line:`bruckpickemup: "${c.l1}"`,sfx:c.good?'crowd':'impact',card:liveCard([pk(C),pk(C),pk(C)],v)},
    {a:[X+.06,c.good?1.62:1.3,Z+1.3],b:[X+.04,c.good?1.62:1.29,Z+1.15],la:[X,c.good?1.55:1.24,Z],d:2.5,line:c.l2||'',card:liveCard([pk(C),pk(C),pk(C),pk(C)],v)}]}});
// the clip: the full scene when cutscenes are on, just the sound when they're off; never changes the music
let bkT=0;const bruckClip=async(force)=>{if(!force&&performance.now()-bkT<4500)return;bkT=performance.now();
  if(S&&S.opts&&S.opts.cine===false){AU.vox&&AU.vox('bruckvox');return}await runCine('bruck_live',{})};
window.bruckClip=bruckClip;
const GOOD=[['Damn! Nah, this go crazy. Run it back.','He ran it back three times. Chat went insane.'],['Okay, okay. This is fire. Chat, go follow.','Your follower count jumped while the song was still playing.'],['That\'s hard. I\'m adding it to my playlist right now.','He actually added it. On stream. People clipped it.']];
const TRASH=[['Nah. This is trash. Next.','He skipped it before the hook.'],['Who told you this was ready? This trash, bro.','Chat spammed L for a full minute.'],['Chat, be honest... yeah, it\'s trash.','The clip of him saying it is everywhere.']];
async function bruckEncounter(sent){const b=bst();if(!sent)await bruckClip(true);
  const first=!b.met;if(first){b.met=1;S.rel.bruck={n:'bruckpickemup',role:'Streamer · reacts to music',r:ri(0,10)};ach('bruck_met')}
  const best=released().slice().sort((x,y)=>y.q-x.q)[0],vb=vault().slice().sort((x,y)=>y.q-x.q)[0],v=viewers(),bar=Math.min(78,60+b.good*2);
  const i=await popup({tag:sent?'You sent him a song':'Live',title:sent?'bruckpickemup is reacting':'bruckpickemup raided your stream',
    text:sent?`<p>You sent <b>bruckpickemup</b> a song. He's live with ${v} people watching. "Let's see what you got. If it's trash, I'm saying it."</p>`:
      `<p>${first?'Your chat explodes. ':''}<b>bruckpickemup</b> just raided your stream with ${v} people: cornrows, gold bead chain, headset on. "Run me something. If it's fire, I'll say it. If it's trash, I'm saying that too."</p>`,
    choices:[best?`Play your best release · "${ESC(best.t)}" · grade ${grade(best.q)}`:'Play your best release (nothing out yet)',vb?`Debut a vault song · "${ESC(vb.t)}" · risky`:'Debut a vault song (vault is empty)','Freestyle for him · minigame',sent?'Never mind':'End the stream'],sfx:'crowd'});
  if(i===3){if(!sent){add('hype',-3);relAdd('bruck',-2);return result('Stream over','You ended the stream on him. He laughed and said "scared" to forty thousand people.','Livestream','bad')}return}
  let q=0,g=null;
  if(i===0){g=best;q=best?best.q+rnd(-10,10)+S.hype*.08:0}
  else if(i===1){g=vb;q=vb?vb.q+rnd(-14,16):0;if(vb){releaseSong(vb,true);vb.boost+=1}}
  else{const acc=await studioSession('Freestyle for bruckpickemup',{bars:3});q=acc*72+S.skill*.32+rnd(-5,6)}
  const good=q>=bar,L=pk(good?GOOD:TRASH);
  await runCine('bruck_react',{good,l1:L[0],l2:L[1]});
  let t;
  if(good){const f=Math.round(2500+S.fans*.09);add('fans',f);add('hype',12);add('clout',6);add('mood',8);if(g)g.boost+=1.5;relAdd('bruck',10);b.good++;ach('bruck_fire');
    t=`<p>bruckpickemup: <b>"${L[0]}"</b></p><p>${L[1]} +${fmt(f)} fans, hype up${g?`, "${ESC(g.t)}" is climbing`:''}.</p>`}
  else{add('hype',-6);add('mood',-10);add('clout',-2);relAdd('bruck',-3);b.trash++;ach('bruck_trash');let ex='';
    if(chance(.25)){const f=Math.round(800+S.fans*.03);add('fans',f);ex=` Weird part: the clip went viral and +${fmt(f)} people looked you up anyway.`}
    t=`<p>bruckpickemup: <b>"${L[0]}"</b></p><p>${L[1]} Hype and mood took a hit.${ex}</p>`}
  result(good?'He said it\'s fire':'He called it trash',t,'bruckpickemup',good?'good':'bad');save()}
window.bruckEncounter=bruckEncounter;
// going live: he might raid you
window.onStream=()=>{if(!S||S.jail>0)return false;const b=bst();if(S.months-b.last<2)return false;const p=b.met?.25:S.fans>=600?.45:0;if(Math.random()>=p)return false;b.last=S.months;enqueue(()=>bruckEncounter(false));return true};
// his profile: the clip plays when you open it
const oPE2=window.personExtra;window.personExtra=(id,p,rows)=>{oPE2&&oPE2(id,p,rows);if(id!=='bruck')return;const b=bst();
  if(S.opts&&S.opts.cine===false)bruckClip();else enqueue(()=>bruckClip());
  const w=2-(S.months-b.sent);
  rows.unshift({sec:'Streamer'},
    {t:'Send him a song',d:'He reacts live, in front of everyone. Fire or trash.',e:1,lock:w>0?`Again in ${w} month${w>1?'s':''}`:0,fn:()=>{b.sent=S.months;enqueue(()=>bruckEncounter(true))}},
    {t:'Watch his stream',d:'Laugh, chill, see what\'s blowing up.',e:1,fn:()=>{add('mood',6);add('clout',1);relAdd('bruck',3);result('Watched bruckpickemup','<p>Three hours of reactions. He called four songs trash and one fire. You took notes.</p>','Streamer','good')}},
    {sec:'Record'},{t:`Fire ${b.good} · Trash ${b.trash}`,d:'What he\'s said about your music on stream.',keep:1,fn:()=>{}})};
// a random event once you know him
EVENTS.push({id:'bruck_reacts',w:3,cd:9,c:s=>s.bruck&&s.bruck.met&&released().length>0,pre:s=>{AU.vox&&AU.vox('bruckvox');return {g:released().slice().sort((a,b)=>b.q-a.q)[0]}},cine:'bruck_live',t:'bruckpickemup found your song',
  x:(s,c)=>`<p><b>bruckpickemup</b> is reacting to "${ESC(c.g.t)}" on stream without telling you. Forty thousand people are watching. Your phone is blowing up.</p>`,
  ch:[['Pop into his chat',(s,c)=>{const good=c.g.q+rnd(-12,12)>=Math.min(78,60+bst().good*2);if(good){bst().good++;add('fans',Math.round(1500+s.fans*.06));add('hype',8);relAdd('bruck',6);c.g.boost+=1;return '"Yo, the artist is in chat! This go crazy, bro." The song jumped on every chart.'}bst().trash++;add('hype',-4);add('mood',-6);relAdd('bruck',-2);return '"The artist is in chat? Bro... it\'s trash. Sorry." Chat spammed L at you.'}],
      ['Don\'t watch',s=>{add('mood',2);return 'You stayed off your phone. Somebody texted you a clip anyway. You didn\'t open it.'}]]});

// =====================================================================
// 7. A logo on every activity row
// =====================================================================
const ICONS=[[/visit the grave/i,'🥀'],[/what follows you/i,'🕯️'],[/go to a meeting|pour it out/i,'☕'],[/overdose training|naloxone/i,'🩹'],[/mr\. ozzie|settle up/i,'🍝'],[/law library/i,'📖'],[/play chess/i,'♟️'],[/^call home/i,'📞'],[/say it out loud|tell the truth/i,'🎙️'],[/^stay in with/i,'🔑'],[/go see the family/i,'🚪'],[/prop money/i,'💵'],[/rent a chain/i,'💎'],[/street image/i,'🎭'],[/pay extras|war story/i,'🎬'],[/ski mask/i,'🥷'],[/prop gun/i,'🔫'],[/mugshot/i,'📸'],[/boxing gym|take a fade/i,'🥊'],[/rough block|claim a block|^claiming /i,'🏙️'],[/pull receipts|loose end/i,'🧾'],[/come clean/i,'🙏'],[/give back quietly/i,'🤝'],
 [/your label|start your own label|scout|showcase|label tape|distribution|rename the label|sell the label|back to the roster/i,'🏷️'],[/their single|their song|session for them|their music video|opener|bonus|their deal|drop them|bail them/i,'🎤'],[/your set|local set|leave the set/i,'🏴'],[/the block|homie|put in work|pay dues|payroll|the opps|squash it|hold the block|ride along|package|collect a debt/i,'🧱'],[/shroom/i,'🍄'],[/molly|rave/i,'💊'],[/subscriber/i,'🔒'],[/lessons|piano|guitar|bass\b/i,'🎹'],[/mastered|lock-in/i,'🎚️'],[/your sound/i,'🎧'],[/real life/i,'📓'],[/secret show|drop a pin/i,'📍'],[/a&r/i,'💼'],[/open verse/i,'📣'],[/penthouse/i,'🍾'],[/rap battle|battle|cypher|diss|beef|clash|challenge|fight/i,'🥊'],[/stream|live|podcast|twitch/i,'📡'],[/record|song|session|verse|freestyle|type beat|remix|vault|feature|hook/i,'🎙️'],
 [/beat|producer|808|sample|\btag\b|\blab\b/i,'🎛️'],[/show|open mic|concert|gig|headline|festival|stadium|halftime|tour|perform|stage/i,'🎤'],[/video|documentary|tv|late-night/i,'🎬'],
 [/merch|fashion|runway|boutique|clothes|wardrobe|drop|sneaker|outfit|streetwear/i,'👕'],[/playlist|chart|radio|vinyl|deluxe|cd|license|album|mixtape|era/i,'💿'],
 [/label|a&r|contract|deal|brand|sign/i,'📝'],[/manager|mentor|hire|fire/i,'🤝'],[/job|work|burger|ghostwrite|sell|money|bank|invest|loan|tax/i,'💵'],
 [/car|ride/i,'🚗'],[/home|house|condo|penthouse|estate|move|rent/i,'🏠'],[/luxury|toy|jewel|chain|watch|ice|grill/i,'💎'],[/dating|date|partner|love|swipe/i,'💘'],
 [/gym|health|doctor|rehab|therapy|sleep|rest|hospital/i,'🩺'],[/party|club|hang|friend|night out/i,'🎉'],[/social|post|dm|blog|follow|viral|dance|challenge|meme/i,'📱'],
 [/charity|donat|give/i,'🤲'],[/honor|award|achievement|lifetime/i,'🏆'],[/music|background|radio/i,'🎧'],[/graphics|setting|sound|save|mature/i,'⚙️']];
const icon=t=>(ICONS.find(([re])=>re.test(t))||[0,'✱'])[1];
const deco=()=>{const t=((document.getElementById('shTitle')||{}).textContent||'').trim(),ppl=/^people$/i.test(t),sh=document.getElementById('sheet');if(sh)sh.classList.toggle('ppl',ppl);
  document.querySelectorAll('#shBody .shSec:not([data-tg])').forEach(x=>{x.dataset.tg=1;if(ppl||/boss|secret|special friend/i.test(x.textContent))x.classList.add('tagSec')});
  document.querySelectorAll('#shBody .rw:not([data-ic])').forEach(r=>{r.dataset.ic=1;if(ppl||r.closest('.bossBox')){r.classList.add('pRow');return}const b=r.querySelector('b');if(!b)return;const s=document.createElement('span');s.className='rwIc';s.textContent=icon(b.textContent);r.prepend(s);r.classList.add('hasIc')})};
const shb=document.getElementById('shBody'),sht=document.getElementById('shTitle');if(shb)new MutationObserver(deco).observe(shb,{childList:true,subtree:true});if(sht)new MutationObserver(deco).observe(sht,{childList:true,characterData:true,subtree:true});
})();
