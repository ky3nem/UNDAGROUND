// UNDAGROUND v12.0 · the come up. Everything you do earns XP; XP buys craft; craft changes how the game plays.
//  - CRAFT   four branches, twenty steps, four of them a choice you can't have both ways
//  - GOALS   three at a time, claimed by hand, one swap a month; the ROAD is five chapters of bigger ones
//  - LEGACY  what a finished life leaves behind: points for the next one, a wall of past lives, lifetime challenges
//  - RULES   make a new life harder for more legacy
// Other modules talk to it with DID('song',g), DID('show',{…}) and ask perk('id') / ruleOn('id').
(()=>{
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pk=a=>a[Math.floor(Math.random()*a.length)];
const nice=n=>{const p=Math.pow(10,Math.max(1,Math.floor(Math.log10(n))-1));return Math.ceil(n/p)*p};
Object.assign(ACH,{cu_lv10:'Student of the game',cu_lv25:'Master class',cu_branch:'Specialist',cu_goals:'Goal getter',cu_road:'The whole road',cu_rules:'Your own rules',cu_life2:'Second verse'});

// =====================================================================
// CRAFT
// =====================================================================
// a step with two entries is a choice: learning one closes the other
const TREE=[
 ['pen','Pen','Writing and recording',[
  [['note','Notebook habit','Every song you record comes out 3 points better.',1]],
  [['steady','Steady voice','Studio sessions forgive more when you slide off the note.',1]],
  [['quick','First take','Quick record is worth +6 quality.',2],['perf','Perfectionist','Studio sessions swing harder: up to +19 when you nail it, down to -9 when you don\'t.',2]],
  [['cook','Let it cook','Songs left in the vault get better: +1 a month, up to +5.',2]],
  [['hit','Hit maker','Songs graded A or better launch with a 60% bigger push.',3]]]],
 ['beats','Beats','Making and selling them',[
  [['ear','Trained ear','Beats goes up 50% faster from everything.',1]],
  [['digger','Digger\'s hands','Record digs: four more flips and room for one more record.',1]],
  [['dealer','Beat dealer','Beats you sell go for 60% more.',2],['keeper','Keep the best ones','Songs on your own Lab beats come out 6 points better.',2]],
  [['tape','Tape hiss','Records you sample are worth twice as much to a beat.',2]],
  [['tag','Producer tag','Every beat you\'ve sold pays you every month.',3]]]],
 ['stage','Stage','Shows, tours and the street',[
  [['mic','Mic control','Every show you play goes noticeably better.',1]],
  [['lungs','Stage lungs','Shows and tours take half as much out of your body.',1]],
  [['crowd','Crowd work','Shows bring in 35% more fans.',2],['door','Door money','Shows pay 40% more.',2]],
  [['team','Street team','City buzz grows 40% faster.',2]],
  [['encore','Encore','The first show you sell out each month gives you an energy back.',3]]]],
 ['name','Name','Business and staying out of trouble',[
  [['low','Low profile','Heat builds 30% slower.',1]],
  [['paper','Read the paperwork','Streaming pays 15% more.',1]],
  [['night','Night shift','+1 energy every month.',2],['people','Good with people','Relationships grow 50% faster.',2]],
  [['skin','Thick skin','Bad news hits your mood half as hard.',2]],
  [['own','Own your masters','While you\'re independent, streaming pays 30% more.',3]]]]];
const NODE={};TREE.forEach(b=>b[3].forEach((step,i)=>step.forEach(n=>NODE[n[0]]={b:b[0],i,n,step})));
const CAP=40,need=l=>40+l*18;
const L0=()=>({xp:0,lvl:1,pts:0,perks:{},n:{},goals:[],done:0,swap:-1,era:0,rules:[],e:null,seen:{},ch:{}});
const cu=()=>{if(!S)return null;if(!S.cu){S.cu=L0();
  // a life that started before this existed gets credit for the time it put in
  if(S.months>2){const l=cl(1+Math.floor(S.months/7)+S.tier,1,14);S.cu.lvl=l;S.cu.pts=l-1;S.cu.n={song:S.songs.length,drop:released().length,project:S.projects.length,show:S.flags.lastShow!=null?Math.max(1,Math.floor(S.months/6)):0};S.cu.old=1}}
  return S.cu};
window.CU=cu;
window.perk=id=>!!(S&&S.cu&&S.cu.perks[id]);
window.ruleOn=id=>!!(S&&S.cu&&S.cu.rules.includes(id));
const spent=b=>TREE.find(t=>t[0]===b)[3].flat().filter(n=>perk(n[0])).length;
function state(id){const N=NODE[id];if(perk(id))return 'own';if(N.step.some(n=>perk(n[0])))return 'shut';const prev=N.i?TREE.find(t=>t[0]===N.b)[3][N.i-1]:null;if(prev&&!prev.some(n=>perk(n[0])))return 'far';return cu().pts>=N.n[3]?'can':'poor'}
function learn(id){if(state(id)!=='can')return false;const c=cu(),N=NODE[id];c.pts-=N.n[3];c.perks[id]=1;AU.play('level');log(`Learned: <b>${N.n[1]}</b>.`,'good');if(spent(N.b)===5)ach('cu_branch');if(id==='night')S.energy++;save();return true}

let quiet=0;
function xp(n){const c=cu();if(!c||n<=0||S.dead)return;if(window.xpMod)n*=xpMod();c.xp+=Math.round(n);let up=0;while(c.lvl<CAP&&c.xp>=need(c.lvl)){c.xp-=need(c.lvl);c.lvl++;c.pts++;up++}
  if(c.lvl>=CAP)c.xp=Math.min(c.xp,need(CAP));
  if(up){if(c.lvl>=10)ach('cu_lv10');if(c.lvl>=25)ach('cu_lv25');log(`Level ${c.lvl}. You have ${c.pts} craft point${c.pts===1?'':'s'} to spend.`,'good');if(!quiet){toast(`${c.pts} craft point${c.pts===1?'':'s'} to spend`,`Level ${c.lvl}`);AU.play('level')}}
  chip()}
window.XP=xp;

// =====================================================================
// GOALS
// =====================================================================
const gen=()=>GENRES.map(g=>g[0]);
// on: counts an event · v: watches a number · c: when it can show up · x: the detail · n: how many
const GOALS={
 song:{on:'song',n:()=>ri(2,3),t:g=>`Record ${g.n} songs`},
 grade:{on:'song',x:()=>[30,45,60,75,88].find(q=>q>S.skill*.7+8)||88,f:(d,g)=>d.q>=g.x,t:g=>`Record a song graded ${GRADE(g.x)} or better`},
 trend:{on:'song',x:()=>S.trend,f:(d,g)=>d.g===g.x,t:g=>`Record a ${GN(g.x)} song while people want it`},
 other:{on:'song',x:()=>pk(gen().filter(k=>k!==S.genre&&k!==S.trend)),f:(d,g)=>d.g===g.x,t:g=>`Step out of your lane: record a ${GN(g.x)} song`},
 drop:{on:'drop',n:()=>ri(1,2),t:g=>g.n>1?`Put ${g.n} songs out`:'Put a song out'},
 project:{on:'project',c:()=>S.songs.length>4,big:1,t:()=>'Release a tape or an album'},
 show:{on:'show',n:()=>ri(1,3),t:g=>g.n>1?`Play ${g.n} shows`:'Play a show'},
 sold:{on:'show',c:()=>S.fans>1500,big:1,f:d=>d.sold,t:()=>'Sell out a show'},
 crowd:{on:'show',c:()=>S.cu.n.show>1,f:d=>d.perf>=70,big:1,t:()=>'Play a show people talk about all week'},
 gym:{on:'gym',n:()=>2,c:()=>S.health<85,t:()=>'Hit the gym twice'},
 mom:{on:'mom',n:()=>2,c:()=>S.rel.mom,t:()=>'Spend time with Mom twice'},
 tre:{on:'tre',c:()=>S.rel.tre&&S.rel.tre.r<85,t:()=>'Hang out with Tre'},
 mood:{v:()=>S.mood,n:()=>80,c:()=>S.mood<62,t:()=>'Get your mood up to 80'},
 cool:{v:()=>S.heat<=10?1:0,n:()=>1,c:()=>S.heat>30,t:()=>'Get your heat down to 10'},
 save:{v:()=>S.money,n:()=>nice(Math.max(400,S.money*1.5+300)),c:()=>S.money>=0,t:g=>`Have ${usd(g.n)} in the bank`},
 fans:{v:()=>S.fans,n:()=>nice(S.fans*1.35+100),big:1,t:g=>`Get to ${fmt(g.n)} fans`},
 flow:{v:()=>S.skill,n:()=>Math.min(100,Math.ceil((S.skill+7)/5)*5),c:()=>S.skill<88,t:g=>`Get your Flow to ${g.n}`},
 prod:{v:()=>S.prod,n:()=>Math.min(100,Math.ceil((S.prod+7)/5)*5),c:()=>S.prod<88,t:g=>`Get your Beats to ${g.n}`},
 lab:{on:'beat',t:()=>'Finish a beat in the Beat Lab'},
 labq:{on:'beat',c:()=>S.cu.n.beat>0,x:()=>Math.min(90,Math.round((S.prod*.5+38)/5)*5),f:(d,g)=>d.q>=g.x,t:g=>`Finish a Lab beat rated ${g.x} or better`},
 use:{on:'labsong',c:()=>S.cu.n.beat>0,t:()=>'Record a song on a beat you made in the Lab'},
 sell:{on:'sell',c:()=>S.cu.n.beat>0,t:()=>'Sell a beat'},
 dig:{on:'dig',n:()=>2,t:()=>'Bring home 2 records'},
 flyer:{on:'flyer',t:()=>'Do a poster run'},
 cypher:{on:'cypher',f:d=>d>=.6,t:()=>'Win over a cypher'},
 city:{on:'citylv',big:1,t:()=>'Take a city up a level'},
 crib:{on:'crib',c:()=>S.money>200,t:()=>'Add something to your place'},
 look:{on:'look',n:()=>3,t:()=>'Mess with 3 things around your place'},
 argue:{on:'argue',c:()=>S.fans>=100&&window.LIVE&&!LIVE.locked(),t:()=>'Argue with somebody on live'},
 arguew:{on:'argue',c:()=>S.onlive&&S.onlive.w>0&&!LIVE.locked(),big:1,f:d=>d&&d.win,t:()=>'Win an argument on live'},
 merch:{on:'merch',c:()=>S.fans>1200,t:()=>'Drop merch'}};
const PAY={
 cash:()=>{const m=nice(Math.min(60000,90+S.fans*.03));return [usd(m),()=>{S.money+=m}]},
 hype:()=>['+12 hype',()=>add('hype',12)],rep:()=>['+3 rep',()=>add('rep',3)],mood:()=>['+10 mood',()=>add('mood',10)],
 fans:()=>{const f=nice(60+S.fans*.03);return [`+${fmt(f)} fans`,()=>add('fans',f)]},flow:()=>['+2 flow',()=>add('skill',2)]};
function roll(){const c=cu(),have=c.goals.map(g=>g.k).concat(c.last||[]),pool=Object.keys(GOALS).filter(k=>!have.includes(k)&&(!GOALS[k].c||GOALS[k].c()));const k=pk(pool.length?pool:['song']),D=GOALS[k],g={k,p:0};if(D.x)g.x=D.x();g.n=D.n?D.n(g):1;g.r=pk(Object.keys(PAY).filter(r=>r!=='flow'||S.skill<95));if(D.v)g.b=D.v();return g}
const prog=g=>{const D=GOALS[g.k];return D.v?Math.min(g.n,D.v()):Math.min(g.n,g.p)},ready=g=>prog(g)>=g.n;
function fill(){const c=cu();while(c.goals.length<3)c.goals.push(roll())}
function claim(i){const c=cu(),g=c.goals[i];if(!g||!ready(g))return;const D=GOALS[g.k],R=PAY[g.r]();R[1]();c.done++;const x=D.big?80:45;c.last=[g.k].concat(c.last||[]).slice(0,4);log(`Goal done: ${D.t(g)}. ${R[0]}, +${x} XP.`,'good');AU.play('cash');if(c.done%4===0){c.pts++;toast('Every fourth goal is worth a craft point','+1 craft point')}if(c.done===20)ach('cu_goals');c.goals[i]=null;c.goals=c.goals.filter(Boolean);fill();const ng=c.goals.pop();c.goals.splice(i,0,ng);xp(x);render();save()}
function swap(i){const c=cu();if(c.swap===S.months)return;c.swap=S.months;c.last=[c.goals[i].k].concat(c.last||[]).slice(0,4);c.goals.splice(i,1,roll());AU.play('scratch');save()}

// the road: five chapters. Any four of the five clears one.
const N=k=>(cu().n[k]||0),cityN=v=>window.cityCount?cityCount(v):0;
const ROAD=[
 ['Bedroom','Nobody is listening yet. Good.',[['Record 3 songs',()=>[N('song'),3]],['Finish a beat in the Beat Lab',()=>[N('beat'),1]],['Put something new in your room',()=>[N('crib'),1]],['Put a song out',()=>[N('drop'),1]],['500 fans',()=>[S.fans,500]]],'firstmic','Your first mic, in a glass case'],
 ['Basement','Forty people who will tell everyone they were there.',[['Play 3 shows',()=>[N('show'),3]],['Win over a cypher',()=>[N('cywin'),1]],['Get your hometown buzzing',()=>[window.cityBuzz?cityBuzz(S.city):0,25]],['Own 3 records',()=>[window.recCount?recCount():0,3]],['5,000 fans',()=>[S.fans,5000]]],'setwall','A wall of your old setlists'],
 ['The road','The van smells like fries. You wouldn\'t trade it.',[['Be on the radar in 4 cities',()=>[cityN(25),4]],['Release a tape or album',()=>[N('project'),1]],['A song graded B or better on your own Lab beat',()=>[N('labB'),1]],['Craft level 10',()=>[cu().lvl,10]],['50,000 fans',()=>[S.fans,50000]]],'roadcase','A road case that has been everywhere you have'],
 ['Main stage','They built the stage before they knew your name. They know it now.',[['Sell out 5 shows',()=>[N('soldout'),5]],['Lock in 3 cities',()=>[cityN(75),3]],['Win a boss battle',()=>[bossWins(),1]],['Finish a record set',()=>[window.recSets?recSets():0,1]],['500,000 fans',()=>[S.fans,500000]]],'truss','A piece of the first arena stage you headlined'],
 ['Icon','Somebody\'s little cousin is copying your whole style right now.',[['Own 5 cities',()=>[cityN(100),5]],['Finish a whole craft branch',()=>[Math.max(...TREE.map(b=>spent(b[0]))),5]],['Release an album with an A average',()=>[N('albumA'),1]],['Win 5 boss battles',()=>[bossWins(),5]],['3 million fans',()=>[S.fans,3e6]]],'crownmic','The gold mic']];
function bossWins(){let n=0;if(S.bosses)Object.values(S.bosses).forEach(b=>{if(b&&b.beat)n++});if(S.boss&&S.boss.crowned)n++;return n}
const eraDone=()=>{const c=cu(),E=ROAD[c.era];return E?E[2].filter(t=>{const [a,b]=t[1]();return a>=b}).length:0};
function claimEra(){const c=cu(),E=ROAD[c.era];if(!E||eraDone()<4)return;c.era++;c.pts+=2;if(window.giveDecor)giveDecor(E[3]);log(`Chapter closed: <b>${E[0]}</b>. +2 craft points, and ${E[4].charAt(0).toLowerCase()+E[4].slice(1)} for your place.`,'big');AU.play('impact');if(c.era===ROAD.length){S.title='Underground icon';ach('cu_road')}xp(120);render();save()}

// =====================================================================
// WHAT HAPPENED
// =====================================================================
const XPOF={song:10,drop:5,project:25,show:12,tour:10,beat:12,sell:5,dig:5,flyer:0,cypher:0,citylv:20,crib:4,diss:8,merch:5,argue:8};
window.DID=(k,d)=>{const c=cu();if(!c)return;c.n[k]=(c.n[k]||0)+1;
  if(k==='show'&&d.sold){c.n.soldout=(c.n.soldout||0)+1;if(perk('encore')&&c.enc!==S.months){c.enc=S.months;S.energy++;log('Sold out. Encore. You got an energy back.','good')}}
  if(k==='cypher'&&d>=.6)c.n.cywin=(c.n.cywin||0)+1;
  if(k==='labsong'&&d&&d.q>=60)c.n.labB=(c.n.labB||0)+1;
  if(k==='project'&&d.type==='album'&&d.q>=75)c.n.albumA=(c.n.albumA||0)+1;
  c.goals.forEach(g=>{const D=GOALS[g.k];if(D&&D.on===k&&(!D.f||D.f(d,g)))g.p++});
  if(XPOF[k])xp(XPOF[k]);if(window.onDid)onDid(k,d)};
// the same functions as always, now they also count
const oMk=window.makeSong;window.makeSong=o=>{const g=oMk(o);if(S&&g)DID('song',g);return g};
const oRel=window.releaseSong;window.releaseSong=(g,q)=>{oRel(g,q);if(!S)return;if(perk('hit')&&g.q>=75)g.boost*=1.6;DID('drop',g);flop([g])};
const oPrj=window.releaseProject;window.releaseProject=(p,e)=>{oPrj(p,e);if(!S)return;const gs=S.songs.filter(g=>p.songs.includes(g.id));if(perk('hit'))gs.forEach(g=>{if(g.q>=75)g.boost*=1.6});DID('project',p);flop(gs)};
const oDis=window.dissTrack;window.dissTrack=r=>{const t=oDis(r);if(S&&t)DID('diss',r);return t};
const oMer=window.doMerch;window.doMerch=q=>{const g=oMer(q);if(S)DID('merch',g);return g};
const oAct=window.act;window.act=(n,c)=>{if(S&&S.cu)DID(n,c);return oAct&&oAct(n,c)};
function flop(gs){if(!ruleOn('critics'))return;const b=gs.filter(g=>g.q<60).length;if(b){const l=Math.round(S.fans*.03*b/gs.length+20);add('fans',-l);log(`The critics got to it first. ${fmt(l)} people unfollowed.`,'bad')}}
// one place where perks and rules bend a stat change
const oAdd=window.add;window.add=(k,n)=>{if(S&&S.cu){const P=S.cu.perks;
  if(k==='heat'&&n>0){if(P.low)n*=.7;if(ruleOn('hot'))n*=1.3}
  else if(k==='mood'&&n<0&&P.skin)n*=.5
  else if(k==='prod'&&n>0&&P.ear)n=Math.ceil(n*1.5)}
  oAdd(k,n)};
const oRA=window.relAdd;window.relAdd=(id,n)=>oRA(id,n>0&&perk('people')?Math.round(n*1.5):n);
const oQ=window.qBonus;window.qBonus=()=>(oQ?oQ():0)+(perk('note')?3:0);
const oP=window.perfBonus;window.perfBonus=()=>(oP?oP():0)+(perk('mic')?6:0);
const oE=window.energyBonus;window.energyBonus=()=>(oE?oE():0)+(perk('night')?1:0)-(ruleOn('short')?1:0)+(S&&S.cu&&S.cu.wind>S.months?1:0);
const oC=window.monthlyCost;window.monthlyCost=()=>(oC?oC():0)+(ruleOn('broke')?250:0);
window.streamMod=()=>(perk('paper')?1.15:1)*(perk('own')&&!S.label?1.3:1);
window.showMods=()=>({fans:perk('crowd')?1.35:1,pay:perk('door')?1.4:1,hp:perk('lungs')?.5:1});
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S||S.dead||S.jail>0)return;const c=cu();fill();
  if(perk('cook')){let n=0;vault().forEach(g=>{if((g.aged||0)<5&&S.months-g.made>=1){g.aged=(g.aged||0)+1;g.q=Math.min(99,g.q+1);n++}});if(n&&S.months%3===0)log(`${n} song${n>1?'s':''} in the vault ${n>1?'are':'is'} getting better with age.`)}
  if(ruleOn('hot')&&S.heat<70)oAdd('heat',3);
  if(S.home!=='mom')c.moved=1;if(S.label)c.signed=1;if(S.money<=0)c.zero=1;
  checkCh();c.e=null};
// energy spent on anything is worth something
window.HOOK_render=()=>{const c=cu();if(!c||S.dead)return;if(!c.goals.length)fill();if(c.e==null||S.energy>c.e)c.e=S.energy;else if(S.energy<c.e){const d=c.e-S.energy;c.e=S.energy;if(!(S.jail>0))xp(d*6)}chip()};

// =====================================================================
// LEGACY: what carries over between lives
// =====================================================================
const KEY='undaground.legacy';let LG=null;
const lg=()=>{if(LG)return LG;try{LG=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}LG=Object.assign({pts:0,up:{},lives:[],ch:{}},LG||{});return LG};
const lgSave=()=>{try{localStorage.setItem(KEY,JSON.stringify(LG))}catch(e){}};
window.LEGACY=lg;
const HAND=[
 ['box','A shoebox','Start with $400 more.',[8,16,28],(s,l)=>s.money+=400*l],
 ['blood','It runs in the family','Start with +4 Flow.',[10,20,35],(s,l)=>s.skill+=4*l],
 ['ears','Good ears','Start with +4 Beats.',[10,20,35],(s,l)=>s.prod+=4*l],
 ['name','A name people remember','Start with 150 more fans and +3 clout.',[12,24,40],(s,l)=>{s.fans+=150*l;s.clout+=3*l}],
 ['day','Day ones','Mom and Tre start closer to you.',[14],(s)=>{s.rel.mom.r=Math.min(100,s.rel.mom.r+12);s.rel.tre.r=Math.min(100,s.rel.tre.r+15)}],
 ['crate','A box of old records','Start with 2 random records.',[18,30],(s,l)=>{if(window.giveRecs)giveRecs(2*l)}],
 ['head','Heard it before','Start with 2 craft points.',[25,45],(s,l)=>{s.cu.pts+=2*l}],
 ['wind','Second wind','+1 energy a month for the first two years.',[40],s=>{s.cu.wind=24}],
 ['heir','Heirloom','Your best piece of furniture comes with you.',[30],()=>{if(window.giveHeirloom)giveHeirloom(lg().heir)}]];
const RULES=[
 ['broke','Broke for real','Start with nothing. Life costs $250 more every month.',.25],
 ['solo','No labels, ever','Nobody can sign you. Not once.',.2],
 ['glass','One collapse','End up in the hospital and it\'s over.',.35],
 ['hot','Hot block','Heat never cools off by itself, and builds faster.',.25],
 ['short','Short days','One less energy every month.',.4],
 ['critics','Everyone\'s a critic','Drop anything under a B and lose fans.',.25],
 ['cosign','No co-signs','No features on your songs, from anybody.',.15]];
const CHAL=[
 ['young','Before twenty','100,000 fans before you turn 20.',40,()=>S.fans>=1e5&&S.age<20],
 ['clean','Clear head','100,000 fans without ever touching a drug.',35,()=>S.fans>=1e5&&!(S.addict>0)&&(S.usedM==null||S.usedM<0)],
 ['self','Made it myself','50,000 fans with 6 songs out, every one self-produced.',35,()=>S.fans>=5e4&&released().length>=6&&released().every(g=>g.p==='self')],
 ['indie','Nobody\'s artist','A million fans without ever signing.',60,()=>S.fans>=1e6&&!S.label&&!S.cu.signed],
 ['room','Same bedroom','100,000 fans while you still live at Mom\'s.',35,()=>S.fans>=1e5&&S.home==='mom'&&!S.cu.moved],
 ['zero','From nothing','Go broke, then get to $1 million.',40,()=>S.cu.zero&&S.money>=1e6],
 ['noskip','No skips','An album of 8 songs or more, all graded A or better.',50,()=>S.projects.some(p=>p.type==='album'&&p.songs.length>=8&&p.songs.every(id=>{const g=S.songs.find(x=>x.id===id);return g&&g.q>=75}))],
 ['map','Coast to coast','Own 8 cities in one life.',55,()=>cityN(100)>=8],
 ['wax','Every last one','Own every record on the list.',55,()=>window.recAll&&recAll()],
 ['rules','Hard way','250,000 fans with three or more rules on.',60,()=>S.fans>=2.5e5&&S.cu.rules.length>=3]];
function checkCh(){const l=lg();CHAL.forEach(([k,n,d,p,f])=>{let ok=0;if(!l.ch[k])try{ok=f()}catch(e){}if(ok){l.ch[k]=1;l.pts+=p;lgSave();log(`Challenge done: <b>${n}</b>. +${p} legacy.`,'big');enqueue(()=>popup({tag:'Challenge',title:n,text:`<p>${d}</p><p>That counts in every life from here on. <b>+${p} legacy</b> to spend on the next one.</p>`,choices:['Continue'],sfx:'impact'}))}})}
const mult=()=>1+RULES.reduce((a,r)=>a+(ruleOn(r[0])?r[3]:0),0);
window.bankLife=(s,leg,tier)=>{const l=lg(),c=s.cu||L0(),m=mult(),p=s.months>=24?Math.round(Math.sqrt(Math.max(0,leg))*1.5*m):0;l.pts+=p;if(window.bestDecor)l.heir=bestDecor(s)||l.heir;
  l.lives.unshift({s:s.stage,c:s.city,t:tier,f:Math.round(s.fans),a:s.age,g:leg,k:s.endKind||'',lv:c.lvl,r:c.rules.length});l.lives=l.lives.slice(0,24);l.n=(l.n||0)+1;lgSave();
  return p?`<p>This life leaves you <b>${p} legacy</b>${m>1?` (×${m.toFixed(2).replace(/0$/,'')} for your rules)`:''}. Spend it when you start the next one.</p>`:'<p>Two years in, a life starts to leave something behind. This one was too short.</p>'};
window.onNewLife=(s,CR)=>{s.cu=null;const c=cu();c.old=0;c.rules=(CR.rules||[]).slice();if(c.rules.length)ach('cu_rules');if(c.rules.includes('broke'))s.money=0;const l=lg();if(l.lives.length)ach('cu_life2');
  if(window.ensureState)ensureState();HAND.forEach(h=>{const n=l.up[h[0]]||0;if(n)try{h[4](s,n)}catch(e){console.error(e)}});['skill','prod','clout'].forEach(k=>s[k]=cl(s[k],0,100));if(c.rules.includes('broke'))s.money=0;
  fill();if(c.rules.length)log(`Your rules: ${c.rules.map(r=>RULES.find(x=>x[0]===r)[1].toLowerCase()).join(', ')}.`)};
// the rules themselves
EVENTS.forEach(e=>{if(['major','indie','collective','vanta'].includes(e.id)){const o=e.c;e.c=s=>!ruleOn('solo')&&(!o||o(s))}});
const oHo=window.hospital;window.hospital=m=>{oHo(m);if(ruleOn('glass')&&!S.dead){S.endKind='glass';die('You made one rule about your body, and your body kept it.')}};
const oFC=window.featCands;window.featCands=()=>ruleOn('cosign')?[]:oFC?oFC():[];

// ---------- creator: two more tabs when you start a life ----------
window.CTABX=[['rules','Rules',1],['legacy','Legacy',1]];
const upH=()=>{const l=lg();return `<p class="desc">Every life that lasts two years leaves legacy. Spend it here: it counts for this life and all the ones after.</p><div class="lgPts"><b>${l.pts}</b><span>legacy to spend</span></div>${HAND.map(h=>{const n=l.up[h[0]]||0,mx=h[3].length,c=h[3][n];return `<button type="button" class="cuNode ${n>=mx?'own':l.pts>=c?'can':'poor'}" data-hand="${h[0]}" ${n>=mx||l.pts<c?'disabled':''}><span><b>${h[1]}${mx>1?` <i>${n}/${mx}</i>`:''}</b><small>${h[2]}${h[0]==='heir'&&l.heir&&window.decorName?` Right now: ${decorName(l.heir)}.`:''}</small></span><em>${n>=mx?'yours':c}</em></button>`}).join('')}`};
window.CTABH={rules:CR=>{const on=CR.rules||[];return `<p class="desc">Optional. Each one makes this life harder and worth more legacy when it ends.</p><div class="lgPts"><b>×${(1+RULES.reduce((a,r)=>a+(on.includes(r[0])?r[3]:0),0)).toFixed(2)}</b><span>legacy from this life</span></div>${RULES.map(r=>`<button type="button" class="cuNode ${on.includes(r[0])?'own':'can'}" data-rule="${r[0]}" aria-pressed="${on.includes(r[0])}"><span><b>${r[1]}</b><small>${r[2]}</small></span><em>+${Math.round(r[3]*100)}%</em></button>`).join('')}`},legacy:()=>upH()};
$('#cBody').addEventListener('click',e=>{const r=e.target.closest('[data-rule]'),h=e.target.closest('[data-hand]');if(!r&&!h)return;const CR=crRef();if(!CR)return;
  if(r){const k=r.dataset.rule,on=CR.rules=CR.rules||[],i=on.indexOf(k);i<0?on.push(k):on.splice(i,1);AU.play(i<0?'impact':'click')}else buyHand(h.dataset.hand);const b=$('#cBody'),y=b.scrollTop;drawCreator();b.scrollTop=y});
function buyHand(k){const l=lg(),h=HAND.find(x=>x[0]===k),n=l.up[k]||0,c=h[3][n];if(c==null||l.pts<c){AU.play('bad');return}l.pts-=c;l.up[k]=n+1;lgSave();AU.play('cash')}

// =====================================================================
// SCREENS
// =====================================================================
// every new full-screen page is one of these: a title, an optional row of tabs, a body, and a way out
window.PAGE=(title,o)=>{o=o||{};const el=document.createElement('div');el.className='rbx cuP '+(o.cls||'');el.setAttribute('role','dialog');el.setAttribute('aria-label',title);
  el.innerHTML=`<div class="cuTop"><h2 class="bl">${title}</h2><div class="cuR"></div><button type="button" class="rbQuit">${o.quit||'Close'}</button></div>${o.tabs?`<nav class="cuTabs">${o.tabs.map(t=>`<button type="button" data-tb="${t[0]}">${t[1]}<i></i></button>`).join('')}</nav>`:''}<div class="cuB"></div>`;
  document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));const A={el,Q:s=>el.querySelector(s),B:el.querySelector('.cuB'),over:false};
  const kd=e=>{if(e.key==='Escape'&&!document.querySelector('.pop.on')){e.stopPropagation();A.close()}else if(o.key)o.key(e)};document.addEventListener('keydown',kd,true);
  A.close=(q)=>{if(A.over)return;if(o.leave&&!q&&o.leave()===false)return;A.over=true;document.removeEventListener('keydown',kd,true);if(!q)AU.play('close');el.classList.remove('on');setTimeout(()=>el.remove(),220);if(o.done)o.done();if(S&&!S.dead){render();save()}};
  el.querySelector('.rbQuit').onclick=()=>A.close();
  if(o.tabs)el.querySelector('.cuTabs').onclick=e=>{const b=e.target.closest('[data-tb]');if(b){AU.play('tab');A.tab(b.dataset.tb)}};
  A.tab=t=>{A.cur=t;el.querySelectorAll('[data-tb]').forEach(b=>b.classList.toggle('on',b.dataset.tb===t));A.B.scrollTop=0;o.draw(t,A)};A.badge=(t,n)=>{const i=el.querySelector(`[data-tb="${t}"] i`);if(i)i.textContent=n?n:''};
  return A};
const bar=(a,b)=>`<span class="cuBar"><i style="width:${cl(a/Math.max(1,b)*100,0,100)}%"></i></span>`;
const lvH=()=>{const c=cu(),n=need(c.lvl);return `<div class="cuLv"><b>${c.lvl}</b><div><span>Level${c.lvl>=CAP?' · maxed':` · ${c.xp}/${n} XP`}</span>${bar(c.lvl>=CAP?1:c.xp,c.lvl>=CAP?1:n)}</div><em>${c.pts}<small>point${c.pts===1?'':'s'}</small></em></div>`};
let br='pen';
const DR={
 goals:A=>{const c=cu();fill();const E=ROAD[c.era],ed=E?eraDone():0;A.B.innerHTML=lvH()+`<div class="cuH">Goals <small>${4-c.done%4} more for a craft point</small></div><div class="cuGoals">${c.goals.map((g,i)=>{const D=GOALS[g.k],p=prog(g),ok=ready(g),R=PAY[g.r]();return `<div class="cuG ${ok?'ok':''}"><b>${D.t(g)}</b><div class="cuPr">${bar(D.v&&!ok&&g.b!=null&&g.n>1?p-g.b*.0:p,g.n)}<span>${g.n===1?(ok?'done':'not yet'):`${fmt(p)}/${fmt(g.n)}`}</span></div><div class="cuGf"><small>${R[0]} · ${D.big?80:45} XP</small>${ok?`<button type="button" class="cta" data-claim="${i}">Claim</button>`:`<button type="button" class="ghost" data-swap="${i}" ${c.swap===S.months?'disabled':''}>Swap</button>`}</div></div>`}).join('')}</div><p class="cuNote">${c.swap===S.months?'You can swap one again next month.':'You can swap one goal a month.'}</p>`
   +(E?`<div class="cuH">The road · ${c.era+1} of ${ROAD.length} <small>any 4 of 5</small></div><div class="cuEra"><h3 class="bl">${E[0]}</h3><p>${E[1]}</p>${E[2].map(t=>{const [a,b]=t[1](),ok=a>=b;return `<div class="cuT ${ok?'ok':''}"><i>${ok?'✱':'·'}</i><span>${t[0]}</span><em>${ok?'done':b===1?'':`${fmt(Math.min(a,b))}/${fmt(b)}`}</em></div>`}).join('')}<div class="cuGf"><small>2 craft points · ${E[4]}</small><button type="button" class="cta" data-era="1" ${ed<4?'disabled':''}>${ed<4?`${ed} of 4`:'Close the chapter'}</button></div></div>`:'<div class="cuH">The road</div><p class="cuNote">You walked all of it.</p>')},
 craft:A=>{const c=cu(),T=TREE.find(t=>t[0]===br);A.B.innerHTML=lvH()+`<div class="cuBr">${TREE.map(t=>`<button type="button" data-br="${t[0]}" class="${t[0]===br?'on':''}">${t[1]}<small>${spent(t[0])}/5</small></button>`).join('')}</div><p class="cuNote">${T[2]}</p><div class="cuTree">${T[3].map((step,i)=>`<div class="cuStep ${step.length>1?'two':''} ${step.some(n=>perk(n[0]))?'lit':''}">${step.length>1?'<span class="cuOr">pick one</span>':''}${step.map(n=>{const st=state(n[0]);return `<button type="button" class="cuNode ${st}" data-node="${n[0]}" ${st==='can'?'':'aria-disabled="true"'}><span><b>${n[1]}</b><small>${n[2]}</small></span><em>${st==='own'?'✱':st==='shut'?'closed':n[3]+(n[3]>1?' pts':' pt')}</em></button>`}).join('')}</div>`).join('')}</div>
   ${Object.keys(c.perks).length?`<button type="button" class="ghost cuReset" data-reset="1">${A.sure?'Sure? Tap again · ✱✱✱':'Unlearn everything and start over · ✱✱✱'}</button>`:''}`},
 legacy:A=>{const l=lg(),c=cu();A.B.innerHTML=`<div class="lgPts"><b>${l.pts}</b><span>legacy saved${c.rules.length?` · this life counts ×${mult().toFixed(2)}`:''}</span></div><p class="cuNote">When a life ends it leaves legacy behind. You spend it on the Legacy tab when you create the next one.</p>
   ${c.rules.length?`<div class="cuH">Your rules this life</div>${RULES.filter(r=>c.rules.includes(r[0])).map(r=>`<div class="cuT ok"><i>✱</i><span>${r[1]}<small>${r[2]}</small></span><em>+${Math.round(r[3]*100)}%</em></div>`).join('')}`:''}
   <div class="cuH">Challenges <small>${CHAL.filter(x=>l.ch[x[0]]).length}/${CHAL.length} · any life</small></div>${CHAL.map(x=>`<div class="cuT ${l.ch[x[0]]?'ok':''}"><i>${l.ch[x[0]]?'✱':'·'}</i><span>${x[1]}<small>${x[2]}</small></span><em>${l.ch[x[0]]?'done':'+'+x[3]}</em></div>`).join('')}
   <div class="cuH">Past lives <small>${l.n||0}</small></div>${l.lives.length?l.lives.map((v,i)=>`<div class="cuLife"><b>${esc(v.s)}</b><small>${v.t} · ${fmt(v.f)} fans · ${v.c} · made it to ${v.a}${v.r?` · ${v.r} rule${v.r>1?'s':''}`:''}</small><em>${fmt(v.g)}</em></div>`).join(''):'<p class="cuNote">Nobody yet. This is the first one.</p>'}`}};
function open(t){if(!S||S.dead)return;let sure=0;const c=cu();c.met=1;AU.play('open');
  const A=PAGE('The come up',{tabs:[['goals','Goals'],['craft','Craft'],['legacy','Legacy']],draw:(t,A)=>{DR[t](A);A.badge('goals',cu().goals.filter(ready).length+(eraDone()>=4&&ROAD[cu().era]?1:0));A.badge('craft',canLearn()?cu().pts:0)}});
  A.B.onclick=e=>{const q=s=>e.target.closest(s);let b;
    if(b=q('[data-claim]'))claim(+b.dataset.claim);else if(b=q('[data-swap]'))swap(+b.dataset.swap);else if(q('[data-era]'))claimEra();
    else if(b=q('[data-br]')){br=b.dataset.br;AU.play('tab')}
    else if(b=q('[data-node]')){const st=state(b.dataset.node);if(!learn(b.dataset.node)){AU.play('bad');if(st!=='own')toast(st==='shut'?'You picked the other one.':st==='far'?'Learn the step above it first.':'Not enough points yet.')}}
    else if(q('[data-reset]')){if(!A.sure){A.sure=1;setTimeout(()=>{A.sure=0;if(!A.over&&A.cur==='craft')DR.craft(A)},2500)}else if(S.energy<3){AU.play('bad');toast('You need 3 energy for that.');A.sure=0}else{A.sure=0;S.energy-=3;Object.keys(c.perks).forEach(k=>c.pts+=NODE[k]?NODE[k].n[3]:0);c.perks={};AU.play('scratch');log('You unlearned everything and started from the basics.')}}
    else return;const y=A.B.scrollTop;A.tab(A.cur);A.B.scrollTop=y;chip()};
  A.tab(t||(canLearn()?'craft':'goals'));return A}
window.openComeUp=open;
const canLearn=()=>S&&Object.keys(NODE).some(k=>state(k)==='can');

// the chip on the home view
const vp=$('.gLeft .vp'),ch=document.createElement('button');ch.type='button';ch.className='cuChip';ch.setAttribute('aria-label','The come up: goals, craft and legacy');vp.appendChild(ch);ch.onclick=()=>open();
let last='';function chip(){if(!S||!S.cu)return;const c=S.cu,n=c.goals.filter(ready).length+(ROAD[c.era]&&eraDone()>=4?1:0),p=canLearn()?c.pts:0,w=Math.round(c.lvl>=CAP?100:c.xp/need(c.lvl)*100),k=[c.lvl,w,n,p].join();if(k===last)return;last=k;ch.innerHTML=`<b>LV ${c.lvl}</b><span><i style="width:${w}%"></i></span>${n?`<em>${n} done</em>`:p?`<em>${p} pt${p>1?'s':''}</em>`:''}`;ch.classList.toggle('hot',!!(n||p))}
window.EXTRA=window.EXTRA||{};
const oX=EXTRA.Career;EXTRA.Career=()=>{const r=oX?oX():[];if(!S||S.jail>0)return r;const c=cu();return [{sec:'The come up'},{t:'Goals, craft and legacy',d:`Level ${c.lvl} · ${c.goals.filter(ready).length} goal${c.goals.filter(ready).length===1?'':'s'} to claim · ${c.pts} craft point${c.pts===1?'':'s'}`,fn:()=>open()}].concat(r)};
const oEn=window.ensureState;window.ensureState=()=>{oEn&&oEn();if(!S)return;const c=cu();for(const k in L0())if(c[k]===undefined)c[k]=L0()[k];c.goals=c.goals.filter(g=>GOALS[g.k]);if(!c.rules)c.rules=[];last='';if(c.old===1){c.old=2;if(c.pts)setTimeout(()=>S&&toast('Tap the LV chip on your room to spend it',`You have ${c.pts} craft points`),1200)}};
})();
