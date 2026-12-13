// UNDAGROUND · BOSS LEVELS AND SIGNATURE REWARDS
// Every boss has a level (1 to 6). The level sets how hard the fight is (their aura, how hard they hit, how fast
// their signature minigame runs) and how much a win pays. Each boss also hands over something that's theirs, with
// a lasting effect, on top of the clothing piece. All names and items are made up.
(()=>{
const LV={grim:0,sunny:1,jolly:2,brick:3,eightd:3,sofanta:3,dstroy:4,ben:5,fuze:6};
// difficulty per level: clash threshold, aura weight, your damage, their damage, minigame speed, extra tempo for round 1
// (level 5 is Ben, tuned in boss.js)
const DIFF={0:{base:-30,k:.05,dm:3.2,hm:.12,spd:.6,bpm:-24},1:{base:32,k:.52,dm:1.28,hm:.86,spd:1.15,bpm:0},2:{base:46,k:.56,dm:1.1,hm:1,spd:1.25,bpm:2},3:{base:56,k:.6,dm:1,hm:1.1,spd:1.35,bpm:4},
  4:{base:62,k:.62,dm:.95,hm:1.17,spd:1.45,bpm:6},6:{base:74,k:.64,dm:.86,hm:1.28,spd:1.6,bpm:10}};
if(window.BOSSES)Object.keys(LV).forEach(id=>{const C=BOSSES[id],D=DIFF[LV[id]];if(!C)return;C.lvl=LV[id];if(D){const bpm=C.bpm;Object.assign(C,D);C.bpm=bpm+D.bpm}});
window.BOSSLV=LV;

const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAME=id=>id==='ben'?'Ben Boatson':(window.BOSSES&&BOSSES[id]?BOSSES[id].n:id);
const ens=()=>{if(S&&!S.loot)S.loot={};return S&&S.loot};
const has=id=>!!(S&&S.loot&&S.loot[id]);
const crowned=()=>!!(S&&S.boss&&S.boss.crowned);

// ---------- what each boss gives you ----------
const LOOT={
 sunny:{name:'The Slowed Tape',
  from:'Sunny chopped and slowed your whole catalog onto one tape and mailed it to you in a purple case. "Now everybody can hear it right."',
  perk:'Slowed versions of every song you drop: <b>+15% streaming money</b> every month.',
  give:()=>{const best=released().slice().sort((a,b)=>b.q-a.q)[0];if(!best)return '';
    const g=Object.assign({},best,{id:S.sid++,t:`${best.t} (SLOWED)`,q:clamp(best.q-2,1,99),rel:null,st:0,mst:0,boost:1,snip:false,leaked:false,made:S.months,plaque:0});delete g.diss;
    S.songs.push(g);releaseSong(g,true);g.boost+=1.5;return `He already put out <b>"${esc(g.t)}"</b>. It's in your discography.`}},
 jolly:{name:'Her Diary',
  from:'Jolly hands you the notebook she writes everything in. Half the pages are lyrics, half are about people who let her down. One page has your name on it.',
  perk:'<b>+4 quality</b> on every song, and <b>+10</b> instead when your mood is low. Heartbreak writes itself.',
  give:()=>{add('mood',8);return ''}},
 brick:{name:'The Blown Speaker',
  from:'brickseason rips the cone out of the speaker you blew and signs it. Then he sends the one preset he masters everything with: everything in the red.',
  perk:'<b>+8 quality</b> on rage songs and <b>+3</b> on everything else, and tour months turn into mosh pits: <b>+25% tour money</b> and extra fans.',
  give:()=>{add('hype',10);return ''}},
 eightd:{name:'The 24-Hour Studio Key',
  from:'eightdangerous gives you a key on a pizza-cutter keychain. It opens the basement studio under the pizza spot, any hour, forever. The slices are free.',
  perk:'<b>+1 energy</b> every month and <b>+3 quality</b> on every song.',
  give:()=>{S.energy=(S.energy||0)+1;return ''}},
 sofanta:{name:'The Shelved Album',
  from:'sofanta hands you a hard drive labeled MY YEAR, the album he has been "about to drop" for years. "Use the beats. I\'m still finishing the rollout."',
  perk:'Your next <b>3 songs</b> are made on his shelved beats: <b>+12 quality</b> each.',
  give:()=>{ens().sfBeats=3;return ''}},
 dstroy:{name:'The Guild',
  from:'dstroyerr\'s army of nerds, cosplayers and speedrunners finally found an artist they understand. They follow you now. He still doesn\'t get it.',
  perk:'<b>+2% fans</b> a month from the Guild, plus convention bookings: <b>extra money</b> every month.',
  give:()=>{const g=Math.round(S.fans*.03);add('fans',g);return `The Guild raided your page the same night: <b>+${fmt(g)} fans</b>.`}},
 grim:{name:'The Participation Trophy',
  from:'2grimeyy hands you a plastic trophy he ordered for himself. The plate says WORLD\'S BEST RAPPER. He crossed out "WORLD\'S BEST" with a marker and wrote "for now."',
  perk:'Every time you remember beating him: <b>+3 mood</b> a month. And your F-grade songs flop softer (his fans think they\'re disses on him).',
  give:()=>{add('mood',20);return 'You laughed about it for a whole day: <b>+20 mood</b>.'}},
 ben:{name:'The Underworld Tour',
  from:'Ben hands over his tour: the Blackout Arena dates, the all-black crowds that line up for hours, the pit that needs medics. "It\'s yours as long as the crown is."',
  perk:'While you hold the crown: <b>arena money</b>, <b>+1.5% fans</b> and <b>+3 hype</b> every month.',
  give:()=>''},
 fuze:{name:'His Ring Light',
  from:'shortfuze ends his stream for the last time and leaves his ring light, his mic and his whole chat behind. NO CHILL follows you now. Somebody clipped him logging off.',
  perk:'His old chat clips you every week: <b>+3% fans</b> and <b>+4 hype</b> a month.',
  give:()=>{add('hype',20);const g=Math.round(S.fans*.05);add('fans',g);return `The clip of him logging off did numbers: <b>+${fmt(g)} fans</b>.`}}
};

// ---------- win payouts scale with the boss's level ----------
// fans from his crowd and yours, rep, clout, hype, a skill bump, and a purse multiplier
const reward=(id,rf)=>{const L=LV[id]||1;return {fans:Math.round((rf||0)*(.1+.04*L)+S.fans*(.04+.015*L)),rep:6+3*L,clout:6+4*L,hype:8+2*L,skill:L,mult:.7+.15*L,lvl:L}};

// hand the reward over (once) and return the win-screen block
const grant=id=>{const L=LOOT[id];if(!L||!S)return '';const o=ens();if(o[id])return '';o[id]=1;let extra='';try{extra=L.give()||''}catch(e){}
  log(`${NAME(id)} gave you <b>${L.name}</b>.`,'big');
  return `<div class="lootBox"><small>✶ ${esc(NAME(id))} gave you ✶</small><b>${L.name}</b><p>${L.from}</p><p class="lootPerk">${L.perk}</p>${extra?`<p>${extra}</p>`:''}</div>`};

// one line for the boss card and profile: the level and what's at stake (or what you got)
const cardLine=(id,beat)=>{const L=LOOT[id];if(!L)return '';const lv=LV[id];
  const left=id==='sofanta'&&has('sofanta')&&S.loot.sfBeats>0?` (${S.loot.sfBeats} beat${S.loot.sfBeats>1?'s':''} left)`:'';
  return `<p class="desc lootLine"><span class="lvTag">Level ${lv}</span> ${beat?`You got <b>${L.name}</b>${left}: ${L.perk}`:`Win: <b>${L.name}</b>. ${L.perk}`}</p>`};

window.BOSSLOOT={reward,grant,cardLine,name:id=>LOOT[id]?LOOT[id].name:'',has,LOOT};

// ---------- the effects ----------
// songs: diary, speaker preset, studio key, shelved beats
const mk=window.makeSong;
window.makeSong=o=>{const g=mk(o);if(!S||!S.loot||!g)return g;let b=0;
  if(has('jolly'))b+=S.mood<45?10:4;
  if(has('brick'))b+=g.g==='rage'?8:3;
  if(has('eightd'))b+=3;
  if(has('grim')&&g.q<30)b+=4;
  if(has('sofanta')&&S.loot.sfBeats>0){S.loot.sfBeats--;b+=12;g.sf=1;log(`"${g.t}" is on one of sofanta's shelved beats. ${S.loot.sfBeats} left.`,'good')}
  if(b)g.q=clamp(g.q+b,1,99);return g};
// energy: the studio key
const eb=window.energyBonus;window.energyBonus=()=>(eb?eb():0)+(has('eightd')?1:0);
// every month: slowed tape, guild, the tour (while crowned), the ring light, mosh-pit tour months
const oH=window.HOOK_month;
window.HOOK_month=()=>{oH&&oH();if(!S||S.dead)return;const o=ens();
  // rewards for bosses beaten before this update
  if(S.bosses)Object.keys(LOOT).forEach(id=>{if(id!=='ben'&&S.bosses[id]&&S.bosses[id].beat&&!o[id]){o[id]=1;if(id==='sofanta')o.sfBeats=3}});
  if(crowned()&&!o.ben)o.ben=1;
  if(S.jail>0)return;
  if(o.sunny&&S.lastStreams){const m=Math.round(S.lastStreams*.0035*.15*(1-(S.cut||0)));if(m>0){S.money+=m;log(`The Slowed Tape: slowed versions brought in ${usd(m)}.`,'good')}}
  if(o.dstroy){const g=Math.round(S.fans*.02),m=Math.round(1500+S.fans*.002);add('fans',g);S.money+=m;if(chance(.3))log(`The Guild booked you at a convention panel: ${usd(m)}, +${fmt(g)} fans.`,'good')}
  if(o.ben&&crowned()){const m=Math.round(8000+S.fans*.01),g=Math.round(S.fans*.015);S.money+=m;add('fans',g);add('hype',3);log(`The Underworld Tour: ${usd(m)}, +${fmt(g)} fans. The crowds still come in all black.`,'good')}
  if(o.fuze){add('fans',Math.round(S.fans*.03));add('hype',4)}
  if(o.grim)add('mood',3);
  if(o.brick&&(o.tprev||0)>0&&(S.tour||0)<o.tprev){const m=Math.round((5000+S.fans*.06)*.25),g=Math.round(S.fans*.02);S.money+=m;add('fans',g);log(`Mosh pits every night of the tour: +${usd(m)}, +${fmt(g)} fans.`,'good')}
  o.tprev=S.tour||0};

// ---------- a list of what you've won, under the bosses on the Me tab ----------
const oSec=window.bossSec;
window.bossSec=()=>{const h=oSec?oSec():'';if(!S||!S.loot)return h;const ids=Object.keys(LOOT).filter(has);if(!ids.length)return h;
  return h+`<div class="shSec">Boss rewards</div><div class="lootList">${ids.map(id=>`<div class="lootItem"><b>${LOOT[id].name}</b><small>from ${esc(NAME(id))} · Level ${LV[id]}${id==='ben'&&!crowned()?' · paused until you take the crown back':''}${id==='sofanta'&&S.loot.sfBeats>0?` · ${S.loot.sfBeats} beat${S.loot.sfBeats>1?'s':''} left`:''}</small><span>${LOOT[id].perk}</span></div>`).join('')}</div>`};
})();
