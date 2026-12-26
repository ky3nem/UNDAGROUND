// UNDAGROUND — expansion: money tab, staff, investments, businesses, vices, romance, street life, courts, minigames, mature events.
'use strict';
{
const $=s=>document.querySelector(s);
const MAT=()=>S&&S.opts&&S.opts.mature!==false&&S.age>=18;
Object.assign(ACH,{battle:'Battle tested',parent:'Parent',married:'Married',rehab:'Got clean',mogul:'Label boss',brand:'Fashion house',jet:'Private jet',casino:'High roller',rug:'Rug pull',acquitted:'Not guilty',award:'Award winner'});

window.ensureState=()=>{if(!S)return;const d={addict:0,usedM:-99,staff:{},kids:[],biz:{},crypto:0,cryptoPx:1,props:0,jewels:[],pets:[],caseQ:null,gang:false,gun:false,married:null,hookups:0,cheat:false,coin:null,artists:[],jet:false};for(const k in d)if(S[k]===undefined)S[k]=JSON.parse(JSON.stringify(d[k]));if(!S.opts)S.opts={cine:true};if(S.opts.mature===undefined)S.opts.mature=true};

// ---------- data ----------
const STAFF=[
  ['stylist','Stylist',2000,'Drip +10.',0],
  ['dj','Tour DJ',1500,'Shows hit harder.',3000],
  ['security','Security detail',5000,'Robberies and stage rushes get handled.',5000],
  ['trainer','Trainer & private chef',3000,'Health +3 every month.',8000],
  ['lawyer','Lawyer on retainer',6000,'Much better odds in court.',10000],
  ['engineer','Mix engineer',3500,'Every song +5 quality.',12000],
  ['publicist','Publicist',4000,'Scandals hit half as hard.',20000]
];
const JEWELS=[['tennis','Tennis chain',25000,3],['watch','Iced-out watch',45000,4],['rosary','Solid gold rosary',9000,2],['pendant','Diamond pendant of your own face',85000,6],['rings','Stack of silver skull rings',6000,2],['grillfull','Full diamond fangs',30000,5]];
const PETS=[['dog','Rescue pit bull',1500,'Mood +15, loyal forever.'],['cat','Hairless cat',2500,'Very on-brand.'],['tiger','Exotic big cat',120000,'Clout +12. Very illegal.']];
const BATTLERS=['MC Scalpel','Grimm Reapa','Lil Tombstone','Ghostface Kid','DEADSTOCK','Young Abyss','Miss Venom','Krypt'];
const ARTISTN=['lil cutthroat','Babyface Doom','yung moth','SAINT NOBODY','Kid Kerosene','Bratz Angel','PVRGATORY','glitchboy','Teeny Sinner'];
const KIDN=['Nova','Zion','Saint','Legend','Kai','Ivy','Onyx','Rain','Jett','Lux'];

// ---------- hooks into game.js ----------
window.monthlyCost=()=>{let c=0;STAFF.forEach(s=>{if(S.staff&&S.staff[s[0]])c+=s[2]});c+=(S.kids||[]).length*2500;if(S.jet)c+=60000;if(S.pets)c+=S.pets.length*200;if(S.married)c+=1000;return c};
window.qBonus=()=>{let q=0;if(S.staff&&S.staff.engineer)q+=5;if(S.inv.high>0){S.inv.high=0;q+=rnd(-6,9)}if(S.addict>60)q-=6;return q};
window.perfBonus=()=>(S.staff&&S.staff.dj?6:0)+(S.addict>50?-8:0);
const scandal=n=>Math.round(n*(S.staff.publicist?.5:1));
function sentence(m,why){S.jail=m;S.energy=0;S.heat=15;S.gun=false;ach('jail');log(`${why} Sentenced to ${m} months.`,'bad');cine('arrest');cine('jail')}
function addKid(){const n=pick(KIDN),id='kid'+S.kids.length;S.kids.push({id,n,born:S.months});S.rel[id]={n:`${n} (your kid)`,role:'Child',r:70};ach('parent');return n}

window.HOOK_month=()=>{
  ensureState();
  // addiction
  if(S.addict>0){add('health',-S.addict/22);
    if(S.usedM<S.months-1&&S.addict>35){add('mood',-10);log('Withdrawal. Your hands won\'t stop shaking.','bad')}
    if(S.usedM<S.months-1)S.addict=Math.max(0,S.addict-4);
    if(S.addict>65&&chance(.3))fireEvent(SPIRAL);}
  if(S.staff.trainer)add('health',3);
  // businesses
  let biz=0;
  if(S.biz.brand){const r=Math.round(S.fans*.0025*(drip()/50)*30);biz+=r}
  if(S.props)biz+=S.props*3200;
  // label artists are paid out in label.js
  if(biz){S.money+=biz;log(`Businesses brought in ${usd(biz)}.`,'good')}
  // markets
  if(S.crypto>0||true){let m=Math.exp(rnd(-.3,.34));if(chance(.07))m=.35;if(chance(.04))m=2.8;S.cryptoPx=Math.max(.02,S.cryptoPx*m);if(S.crypto>0&&(m<.5||m>2))log(`Crypto ${m>1?'mooned':'crashed'}. Your bag is worth ${usd(S.crypto*S.cryptoPx)}.`,m>1?'good':'bad')}
  // street
  if(S.gang){add('heat',2);add('rep',1);if(MAT()&&S.heat>55&&!S.caseQ&&chance(.25))fireEvent(RAID)}
  if(S.pets.includes('tiger')&&chance(.12))fireEvent(TIGER);
  // court
  if(S.caseQ&&S.months>=S.caseQ.m)fireEvent(COURT);
};

// ---------- minigames ----------
function setPop(tag,title,html,btns){$('#popTag').textContent=tag;$('#popTitle').textContent=title;$('#popText').innerHTML=html;$('#popCh').innerHTML=btns;$('#pop').classList.add('on')}
window.timingGame=(title,help,rounds,speed)=>new Promise(res=>{
  speed=speed||1;let r=0,score=0,pos=0,dir=1,zc=0,zw=0,raf=0,last=performance.now(),locked=false;const marks=[];
  const draw=()=>{setPop('Minigame',title,`<p>${help}</p><div class="tg"><div class="zone" id="tgZ"></div><div class="core" id="tgC"></div><div class="mark" id="tgM"></div></div><div class="tgRes" id="tgR"></div><div class="tgDots">${Array.from({length:rounds},(_,i)=>`<i class="${marks[i]||''}"></i>`).join('')}</div>`,'<button id="tgHit">HIT · space</button>')};
  const setRound=()=>{zw=.2-r*.035;zc=rnd(zw/2+.05,.95-zw/2);const z=$('#tgZ'),c=$('#tgC');z.style.left=(zc-zw/2)*100+'%';z.style.width=zw*100+'%';c.style.left=(zc-zw/6)*100+'%';c.style.width=zw/3*100+'%'};
  const tick=t=>{const dt=(t-last)/1000;last=t;if(!locked){pos+=dir*dt*(.75+r*.3)*speed;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}const m=$('#tgM');if(m)m.style.left=`calc(${pos*100}% - 2px)`}raf=requestAnimationFrame(tick)};
  const hit=()=>{if(locked)return;locked=true;const d=Math.abs(pos-zc);let s,txt,cls;if(d<=zw/6){s=1;txt='PERFECT';cls='p';AU.play('bass')}else if(d<=zw/2){s=.6;txt='GOOD';cls='g';AU.play('coin')}else{s=0;txt='MISS';cls='m';AU.play('bad')}
    score+=s;marks[r]=cls;$('#tgR').textContent=txt;const dots=document.querySelectorAll('.tgDots i');dots[r]&&(dots[r].className=cls);r++;
    setTimeout(()=>{if(r>=rounds){cancelAnimationFrame(raf);document.removeEventListener('keydown',key);$('#pop').classList.remove('on');res(score/rounds)}else{locked=false;$('#tgR').textContent='';setRound()}},650)};
  const key=e=>{if(e.code==='Space'||e.key==='Enter'){e.preventDefault();hit()}};
  draw();setRound();$('#popCh').onclick=hit;document.addEventListener('keydown',key);AU.play('riser');raf=requestAnimationFrame(tick);
  setTimeout(()=>{const b=$('#tgHit');b&&b.focus()},60);
});
function roulette(again){
  if(!again)act('casino');
  enqueue(async()=>{
    const bets=[1000,10000,Math.max(1000,Math.round(S.money*.25))].filter((v,i,a)=>a.indexOf(v)===i&&v<=S.money);
    if(!bets.length){toast('You can\'t afford a chip.');return}
    const bi=await popup({tag:'Casino',title:'Roulette',text:`Bank: ${usd(S.money)}. Place your bet.`,choices:bets.map(b=>usd(b)).concat(['Walk away'])});
    if(bi>=bets.length)return;const bet=bets[bi];
    const ci=await popup({tag:'Casino',title:`${usd(bet)} on…`,text:'Red and black pay 2x. Green pays 14x.',choices:['Red','Black','Green']});
    S.money-=bet;AU.play('whoosh');
    const roll=ri(0,36),col=roll===0?'g':roll%2?'r':'b';
    setPop('Casino','Spinning…','<div class="wheel" id="wh">--</div>','');
    for(let i=0;i<18;i++){const n=ri(0,36);const w=$('#wh');w.textContent=n;w.className='wheel '+(n===0?'g':n%2?'r':'');AU.play('click');await new Promise(r=>setTimeout(r,60+i*12))}
    const w=$('#wh');w.textContent=roll;w.className='wheel '+(col==='b'?'':col);$('#pop').classList.remove('on');
    const won=['r','b','g'][ci]===col,pay=won?bet*(ci===2?14:2):0;S.money+=pay;
    if(won){AU.play('cash');if(pay>=100000)ach('casino')}else AU.play('bad');
    log(`Roulette: ${won?'won '+usd(pay):'lost '+usd(bet)}.`,won?'good':'bad');
    const again=await popup({tag:'Casino',title:won?'Winner':'House wins',text:`The ball landed on <b>${roll} ${col==='g'?'green':col==='r'?'red':'black'}</b>. ${won?`You won ${usd(pay)}.`:`You lost ${usd(bet)}.`}<br>Bank: ${usd(S.money)}`,choices:['Spin again','Cash out']});
    render();save();if(again===0)roulette(true);
  });
}
function rapBattle(){
  const opp=pick(BATTLERS),lvl=clamp(.35+S.battles*.04+rnd(0,.15),.3,.85);S.battles=(S.battles||0)+1;
  enqueue(async()=>{
    await popup({tag:'Rap battle',title:`${S.stage} vs ${opp}`,text:`Underground battle league. Three rounds, a crowd of 200 and a cameraman. ${opp} has been battling for six years.`,choices:['Step up'],sfx:'crowd'});
    await runCine('battle',{opp});
    const sc=window.battleGame?await battleGame(opp,{lvl,speed:1.1+S.battles*.03}):await timingGame(`vs ${opp}`,'Land your bars: hit inside the zone.',3,1.15+S.battles*.03);
    const win=window.battleGame?sc>=.5:sc*.8+S.skill/500>lvl;
    if(win){add('rep',8);add('fans',Math.round(300+S.fans*.04));add('clout',5);S.money+=2500;ach('battle');AU.play('crowd')}else{add('rep',-3);add('clout',3);add('mood',-5)}
    log(`Rap battle vs ${opp}: ${win?'won':'lost'}.`,win?'good':'bad');
    await popup({tag:'Rap battle',title:win?'You bodied them':'You choked',text:win?`The crowd picked you unanimously. $2.5K purse, and the clip is going crazy.`:`${opp} flipped your own bars on you. The clip still got views, though.`,choices:['Continue'],sfx:win?'good':'bad'});
    render();save();
  });
}

// ---------- vices ----------
function vice(k){
  act(k==='drink'?'club':'vice',{k});
  const V={drink:[6,-3,3,1,'You drank way too much at the club.'],weed:[5,-1,1,0,'You smoked and wrote three verses you\'ll probably delete.'],lean:[10,-7,9,2,'Purple cup all night. Everything moves slow.'],pills:[14,-11,12,3,'You took something. The night is a blur.']}[k];
  add('mood',V[0]);add('health',V[1]);S.addict=clamp(S.addict+V[2],0,100);add('heat',V[3]);S.usedM=S.months;S.inv.high=1;log(V[4]);
  const od=(k==='pills'||k==='lean')?(S.addict/450)*(S.health<40?2.5:1):0;
  if(chance(od)){if(S.health<20&&chance(.4)){die('An overdose. The scene posted black squares for a week.');return}hospital('You overdosed. Paramedics brought you back.');add('rep',-scandal(4));result('Overdose','You woke up in a hospital bed with your mom holding your hand. The internet already knows.','Bad news','flat')}
  else result('Late night',V[4]+(S.addict>40?'<br><b>You\'re starting to need it.</b>':''),'Vices',k==='weed'?'tab':'bass');
}
function rehab(){act('rehab');S.addict=0;add('mood',15);add('health',20);add('rep',2);S.energy=0;ach('rehab');log('You checked into rehab for a month.','big');result('Rehab','Thirty days. No phone. Group therapy at 8 AM. For the first time in years, your head is quiet.','Recovery','good')}

// ---------- events ----------
const SPIRAL={id:'spiral',t:'The cup is never empty',x:()=>'Your crew stopped joking about it. Your mom stopped calling. You can\'t remember the last show you did sober.',ch:[
  ['Check into rehab ($25K)',s=>{if(s.money<25000)return 'You can\'t afford a good one. You tried to quit cold turkey for a week.';s.money-=25000;rehab();return ''}],
  ['Cut back',s=>{s.addict=Math.max(0,s.addict-15);add('mood',-8);return 'Down to weekends. Mostly.'}],
  ['"It\'s fine."',s=>{s.addict=Math.min(100,s.addict+8);add('health',-8);return 'It isn\'t.'}]]};
const RAID={id:'raid',cine:'raid',t:'6 AM raid',x:()=>'Battering ram, flashbangs, a dozen agents. Prosecutors say your set is a criminal enterprise, and they\'re printing your lyrics as evidence.',ch:[
  ['Lawyer up ($50K)',s=>{const k=Math.min(s.money,50000);s.money-=k;s.caseQ={c:'conspiracy',sev:3,m:s.months+2,paid:k>=50000};add('heat',-20);return 'Your lawyer says the lyrics argument is weak. Court date in two months.'}],
  ['Public defender',s=>{s.caseQ={c:'conspiracy',sev:3,m:s.months+2};add('heat',-10);return 'Your public defender has 140 other cases. Court date in two months.'}]]};
const TIGER={id:'tiger',t:'Animal control is at the gate',x:()=>'Someone posted your big cat on a livestream. The state wants it.',ch:[
  ['Hand it over',s=>{s.pets=s.pets.filter(p=>p!=='tiger');add('heat',-5);return 'It went to a sanctuary. Honestly, it\'s happier.'}],
  ['Hide it at a friend\'s',s=>{add('heat',25);return 'Bad idea, and now there\'s paperwork.'}]]};
const COURT={id:'court',cine:'court',t:'Court date',x:s=>`Charge: <b>${s.caseQ.c}</b>. The courtroom sketch artist is drawing your face tattoos.`,ch:[
  ['Fight it at trial',s=>{const c=s.caseQ;s.caseQ=null;const odds=.4+(s.staff.lawyer?.25:0)+(c.paid?.2:0)-(c.sev-1)*.05;if(chance(odds)){ach('acquitted');add('rep',5);add('hype',10);return 'NOT GUILTY. You walked out to a crowd of fans.'}sentence(c.sev*ri(3,5),'Guilty.');return ''}],
  ['Take a plea deal',s=>{const c=s.caseQ;s.caseQ=null;if(c.sev<=1){s.money-=Math.min(s.money,5000);add('rep',-2);return 'Probation and a fine. You\'re free.'}sentence(c.sev*2,'Plea deal.');return ''}]]};
const NEW_EVENTS=[
{id:'pregnant',w:3,c:s=>MAT()&&s.hookups>=2,t:'"The baby is yours"',x:()=>'Someone you hooked up with on the road posted an ultrasound and tagged you. The comments are a circus.',ch:[
  ['Get a paternity test ($2K)',s=>{s.money-=Math.min(s.money,2000);s.hookups=0;if(chance(.55)){const n=addKid();return `It\'s yours. Meet ${n}. Child support is $2.5K a month.`}add('rep',2);return 'Not yours. You posted the results. Brutal.'}],
  ['Step up, no test',s=>{s.hookups=0;const n=addKid();add('rep',4);return `You\'re a parent now. Meet ${n}.`}],
  ['Deny it publicly',s=>{s.hookups=0;add('rep',-scandal(10));s.caseQ={c:'paternity suit',sev:1,m:s.months+3};return 'Their lawyer filed the same day.'}]]},
{id:'cheat',w:4,c:s=>MAT()&&s.cheat&&s.rel.partner,t:'You got caught',x:s=>`Screenshots of you and someone else are all over the timeline. ${s.rel.partner.n} saw them before you woke up.`,ch:[
  ['Apologize publicly',s=>{s.cheat=false;relAdd('partner',-40);add('rep',-scandal(4));return 'A long notes-app apology. Fans are split.'}],
  ['Deny everything',s=>{s.cheat=false;if(chance(.4)){relAdd('partner',-10);return 'They believed you. This time.'}relAdd('partner',-60);add('rep',-scandal(8));return 'More screenshots dropped. It got worse.'}],
  ['Make a song about it',s=>{s.cheat=false;relAdd('partner',-50);const g=makeSong({t:'GUILTY CONSCIENCE',q:clamp(s.skill+12,10,97),g:'pluggnb'});releaseSong(g,true);g.boost+=2.5;return 'Toxic, honest and your biggest streaming day in months.'}]]},
{id:'divorce',w:5,c:s=>s.married&&s.rel.partner&&s.rel.partner.r<15,t:'Divorce papers',x:s=>`${s.rel.partner.n} wants out. ${s.married.prenup?'Thank god for the prenup.':'There\'s no prenup.'}`,ch:[
  ['Sign them',s=>{const loss=Math.round(s.money*(s.married.prenup?.1:.5));s.money-=loss;s.married=null;delete s.rel.partner;add('mood',-15);return `It\'s over. It cost you ${usd(loss)}.`}],
  ['Beg for another chance',s=>{if(chance(.35)){s.rel.partner.r=40;return 'Couples therapy. It might work.'}const loss=Math.round(s.money*(s.married.prenup?.1:.5));s.money-=loss;s.married=null;delete s.rel.partner;add('mood',-20);return `They still left. It cost you ${usd(loss)}.`}]]},
{id:'snatch',w:3,cine:'robbery',c:s=>MAT()&&s.fans>8000&&!s.staff.security&&(s.jewels.length||s.look.neck!=='none'),t:'Gas station, 3 AM',x:()=>'Two guys in ski masks step out of a car with no plates. They want your chain.',get ch(){return [
  ['Hand it over',s=>{if(s.jewels.length)s.jewels.pop();else s.look.neck='none';add('rep',-3);refreshHome();return 'They took it and left. You\'re alive. Hire security.'}],
  ['Fight back',s=>{add('rep',6);const hurt=chance(.45);cine('scrap',{k:hurt?'lose':'win',cold:!hurt,looks:[NPC.robber],n:2,fx:'red',music:'dark',lb:'Gas station, 3 AM',opts:{sign:'GAS 24H'}});if(hurt){hospital('You got hurt badly in the robbery.');return 'They didn\'t get the chain. You\'re in the hospital.'}add('health',-12);return 'They ran. Black eye, chain still on.'}],
  ...(S&&S.gun?[['Reach for your strap',s=>{add('heat',35);add('rep',8);if(chance(.3)){s.caseQ={c:'weapons charge',sev:2,m:s.months+2};return 'They ran, but the cameras caught everything. You\'ve been charged.'}return 'They ran. Nobody was hurt. Your hands won\'t stop shaking.'}]]:[])]}},
{id:'set',w:2,once:1,c:s=>MAT()&&s.fans>5000&&!s.gang,t:'The set wants you',x:s=>`A respected local set from ${s.city} wants you to rep them. Real protection, real cred, real problems.`,ch:[
  ['Rep them',s=>{s.gang=true;add('rep',12);add('heat',15);add('clout',5);return 'You\'re throwing up their sign in videos now. Police noticed too.'}],
  ['Stay neutral',s=>{add('rep',-2);return 'They said they respect it. Mostly.'}]]},
{id:'shots',w:3,c:s=>MAT()&&s.flags.lastShow===s.months-1&&s.fans>5000,t:'Shots fired outside',x:()=>'After your set, shots rang out in the parking lot. Nobody you know was hit, but every news station is running your name.',ch:[
  ['Release a statement',s=>{add('rep',-scandal(2));add('heat',5);return 'You asked for peace and paid for a victim\'s hospital bill. Respect.'}],
  ['Say nothing',s=>{add('heat',12);add('clout',4);return 'Venues in three cities cancelled your dates.'}],
  ['Cancel the rest of your shows',s=>{add('rep',4);s.money-=Math.min(s.money,8000);return 'Safety first. It cost you.'}]]},
{id:'lawsuit',w:2,c:s=>s.fans>20000&&s.flags.lastShow>=s.months-2,pre:s=>({a:Math.round(20000+s.fans*.2)}),t:'You\'re being sued',x:(s,c)=>`A fan says they broke an arm in your mosh pit. They want ${usd(c.a)}.`,ch:[
  ['Settle',(s,c)=>{s.money-=Math.min(s.money,c.a);return 'Settled quietly.'}],
  ['Fight it',(s,c)=>{if(chance(s.staff.lawyer?.75:.45))return 'Case dismissed. "Assumption of risk," the judge said.';s.money-=Math.min(s.money,c.a*1.5);return `You lost. ${usd(c.a*1.5)} with legal fees.`}]]},
{id:'photos',w:2,c:s=>MAT()&&s.fans>15000,t:'Private photos leaked',x:()=>'Explicit photos from your phone are spreading across every forum. You know exactly who had them.',ch:[
  ['Own it',s=>{add('clout',10);add('rep',-scandal(5));return '"Yeah, and?" The internet moved on in a week.'}],
  ['Lawyer up ($10K)',s=>{s.money-=Math.min(s.money,10000);add('mood',-6);return 'Takedowns went out. It mostly worked.'}],
  ['Delete your accounts',s=>{add('hype',10);add('clout',-6);add('mood',-10);return 'Gone for a month. Hardest month of your life.'}]]},
{id:'coke',w:2,c:s=>MAT()&&s.label&&s.fans>20000,t:'Label party',x:()=>'In a hotel penthouse, an executive pulls out a little bag and slides a key across the glass table to you.',ch:[
  ['Pass',s=>{add('rep',1);return 'You kept your head clear. The exec didn\'t seem to care.'}],
  ['Partake',s=>{add('mood',10);add('health',-12);s.addict=Math.min(100,s.addict+10);s.usedM=s.months;relAdd('vanta',5);return 'You stayed up for two days and agreed to things you don\'t remember.'}]]},
{id:'treod',w:2,c:s=>MAT()&&s.rel.tre&&s.fans>3000,t:'Tre overdosed',x:()=>'He survived. He\'s in a hospital in your hometown, and he keeps asking for you.',ch:[
  ['Pay for his rehab ($15K)',s=>{if(s.money<15000)return 'You couldn\'t cover it. You sat with him all night instead.';s.money-=15000;relAdd('tre',30);add('mood',5);return 'He\'s 60 days clean. He calls you every Sunday.'}],
  ['Fly home to see him',s=>{relAdd('tre',15);add('mood',-5);s.energy=Math.max(0,s.energy-2);return 'You held his hand and told him to stay.'}],
  ['Send a text',s=>{relAdd('tre',-20);return 'He left you on read.'}]]},
{id:'dui',w:2,c:s=>MAT()&&s.cars.length&&s.usedM>=s.months-1,t:'Blue lights in the mirror',x:()=>'You drove home from the club. You shouldn\'t have.',ch:[
  ['Cooperate',s=>{add('heat',20);s.caseQ={c:'DUI',sev:1,m:s.months+2};return 'Booked and released. Court in two months.'}],
  ['Floor it',s=>{add('heat',45);add('clout',6);if(chance(.6)){s.caseQ={c:'evading police',sev:2,m:s.months+1};return 'They caught you four blocks later. It\'s on the news.'}return 'You got away. You won\'t sleep for a week.'}]]},
{id:'ghost',w:2,c:s=>s.fans>30000,t:'"I wrote that song"',x:s=>`A songwriter claims they ghostwrote your biggest hit and posts voice memos as proof.`,ch:[
  ['Freestyle live for an hour to prove it',s=>{if(s.skill>55){add('rep',10);add('clout',6);return 'Sixty minutes, no breaks. The accusation died.'}add('rep',-8);return 'You fumbled. The memes are relentless.'}],
  ['Pay them to go away',s=>{s.money-=Math.min(s.money,20000);return 'An NDA and a check. Quiet again.'}]]},
{id:'award',w:3,c:s=>s.fans>200000&&!(s.flags.awardY===s.year),t:'You\'re nominated',x:()=>'Best New Artist at a big televised award show. They want you on the red carpet.',ch:[
  ['Go, in full archive fit',s=>{s.flags.awardY=s.year;cine('fashion');add('clout',10);if(chance(.35+drip()/300)){ach('award');add('fans',Math.round(s.fans*.1));if(window.onBNA)setTimeout(onBNA,0);return 'You won. Your speech was eleven words long.'}return 'You lost to a pop star. Your fit won the night though.'}],
  ['Skip it, "award shows are fake"',s=>{s.flags.awardY=s.year;add('rep',6);return 'The underground loved that.'}]]},
{id:'overseas',w:2,c:s=>s.fans>100000&&!s.tour,t:'Europe wants you',x:()=>'A promoter offers a ten-date European tour: London, Paris, Berlin, Amsterdam.',ch:[
  ['Book it',s=>{s.tour=2;ach('tour');s.money+=Math.round(20000+s.fans*.05);add('fans',Math.round(s.fans*.12));cine('tour');return 'Kids in Paris knew every word.'}],['Not this year',()=>'Next time.']]},
{id:'sponsor',w:2,c:s=>s.fans>25000,pre:s=>({a:Math.round(10000+s.fans*.15)}),t:'Energy drink deal',x:(s,c)=>`A neon-coloured energy drink wants you in an ad. ${usd(c.a)}.`,ch:[
  ['Take the bag',(s,c)=>{s.money+=c.a;add('rep',-3);AU.play('cash');return 'The ad is ridiculous. The check cleared.'}],['Decline',s=>{add('rep',3);return 'Not for sale.'}]]},
{id:'kidbday',w:2,c:s=>s.kids.length>0,pre:s=>({k:pick(s.kids)}),t:'Birthday party',x:(s,c)=>`${c.k.n} has a birthday this month, and you have a show the same night.`,ch:[
  ['Cancel the show and be there',(s,c)=>{relAdd(c.k.id,20);add('mood',10);s.money-=Math.min(s.money,3000);return 'Best night of the year.'}],
  ['Do the show, FaceTime in',(s,c)=>{relAdd(c.k.id,-15);s.money+=3000;return 'They cried on FaceTime. You did too.'}]]},
{id:'bm',w:2,c:s=>MAT()&&s.kids.length>0&&s.fans>10000,t:'Co-parent drama',x:()=>'Your kid\'s other parent went live to say you\'ve missed three months of support.',ch:[
  ['Pay up and then some ($10K)',s=>{s.money-=Math.min(s.money,10000);add('rep',3);return 'Paid and posted the receipt.'}],
  ['Go live and argue back',s=>{add('clout',6);add('rep',-scandal(6));if(window.LIVE&&!LIVE.locked()){LIVE.start(s.flags.exN?'ex':'troll',{big:1.4});return ''}return 'Messy. Everyone took a side.'}]]},
{id:'stds',w:1,c:s=>MAT()&&s.hookups>=3,t:'The clinic called',x:()=>'A tour hookup called. You should get tested.',ch:[
  ['Get tested ($300)',s=>{s.money-=Math.min(s.money,300);s.hookups=Math.max(0,s.hookups-2);if(chance(.25)){add('health',-6);return 'Something treatable. Antibiotics and a long think.'}return 'All clear. Wrap it up.'}],['Ignore it',s=>{add('health',-10);return 'Bad idea.'}]]}
];
EVENTS.push(...NEW_EVENTS);
SHOW_EVENTS.push(
 {id:'groupie',t:'Green room',c:()=>MAT(),x:()=>'After the show, someone backstage is making it extremely clear they want to leave with you.',ch:[
   ['Leave together',s=>{s.hookups++;add('mood',8);if(s.rel.partner)s.cheat=true;return s.rel.partner?'You told yourself it didn\'t count.':'You didn\'t make it to the afterparty.'}],
   ['Go back to the hotel alone',s=>{add('health',2);return 'Room service and sleep.'}]]},
 {id:'fight',t:'Brawl in the crowd',c:()=>MAT(),x:()=>'Two groups are fighting in front of the stage. Someone in your crew is in the middle of it.',ch:[
   ['Stop the show and calm it down',s=>{add('rep',4);return 'Everyone respected that.'}],['Jump in for your guy',s=>{cine('scrap',{k:'win',n:4,lb:'In front of the stage',sc:'club'});add('heat',18);add('rep',6);add('health',-8);return 'You won the fight. The venue pressed charges.'}]]}
);
PARTY_EVENTS.push(
 {id:'hook',t:'Last call',c:()=>MAT(),x:()=>'Someone has been staring at you all night. Now they\'re walking over.',ch:[['Go home with them',s=>{s.hookups++;add('mood',8);if(s.rel.partner)s.cheat=true;return 'A blur of a night.'}],['Call it a night',()=>'You went home alone.']]},
 {id:'cokeparty',t:'Bathroom line',c:()=>MAT(),x:()=>'Your friend\'s friend says there\'s "something" in the bathroom.',ch:[['Nah',()=>'Good call.'],['Follow them',s=>{add('mood',10);add('health',-10);s.addict=Math.min(100,s.addict+8);s.usedM=s.months;return 'You talked to strangers until 7 AM.'}]]}
);

// ---------- people extras ----------
window.personExtra=(id,p,rows)=>{
  if(id==='partner'){
    if(!S.married)rows.push({t:'Propose',d:'Ring, then a wedding.',lock:p.r<70?'You\'re not there yet (70+)':0,fn:propose});
    else rows.push({t:'Vow renewal on a yacht',cost:80000,fn:()=>{relAdd('partner',25);add('clout',6);log('Vow renewal on a yacht.','good')}});
    rows.push({t:'Take them on a trip',cost:12000,e:1,fn:()=>{relAdd('partner',15);add('mood',12);log(`Took ${p.n} to Tokyo.`,'good')}});
  }
  if(id.startsWith('kid')){rows.push({t:'Spend the day together',e:1,fn:()=>{relAdd(id,10);add('mood',10);log(`Spent the day with ${p.n.split(' ')[0]}.`,'good')}},{t:'Buy them something big',cost:5000,fn:()=>{relAdd(id,8);log('A gift for your kid.')}},{t:'Set up a college fund',cost:100000,lock:S.flags['fund'+id]?'Done':0,fn:()=>{S.flags['fund'+id]=1;relAdd(id,15);add('rep',3);log('College fund set up.','good')}})}
};
function propose(){
  enqueue(async()=>{
    const rings=[[5000,'Simple band'],[40000,'Real diamond'],[250000,'Absurd rock']].filter(r=>r[0]<=S.money);
    if(!rings.length){toast('You can\'t afford a ring.');return}
    const i=await popup({tag:'Love',title:'Pick a ring',text:'Down on one knee.',choices:rings.map(r=>`${r[1]} · ${usd(r[0])}`).concat(['Not yet'])});
    if(i>=rings.length)return;S.money-=rings[i][0];
    if(!chance(S.rel.partner.r/110+i*.05)){relAdd('partner',-20);add('mood',-15);await popup({tag:'Love',title:'They said no',text:'In front of everyone. Ouch.',choices:['Continue'],sfx:'bad'});return}
    const pn=await popup({tag:'Love',title:'They said yes',text:'Prenup?',choices:[['Sign a prenup','They\'re hurt, but your money is safe'],['No prenup','Pure love, pure risk']],sfx:'good'});
    S.married={prenup:pn===0,m:S.months};S.rel.partner.role='Spouse';relAdd('partner',pn===0?-10:15);ach('married');add('mood',20);
    log(`You married ${S.rel.partner.n}.`,'big');await runCineW();render();save();
  });
}
async function runCineW(){if(!CINE.wedding)CINE.wedding=s=>({scene:'mansion',music:'calm',shots:m=>[{a:[0,4,6],b:[0,1.8,3],la:[0,1.3,-1],d:4,card:`<div><h2>Just married</h2><p>${s.stage} & ${s.rel.partner.n}</p></div>`,sfx:'impact'}]});cine('wedding')}

// ---------- extra rows for existing tabs ----------
window.EXTRA={
Studio:()=>S.jail>0?[]:[{sec:'Hustle'},
  {t:'Sell beats online',d:`Your beats skill: ${Math.round(S.prod)}.`,e:1,fn:()=>{const m=Math.round(S.prod*rnd(5,30));S.money+=m;add('prod',1);log(`Sold beats for ${usd(m)}.`)}},
  {t:'Ghostwrite for a pop star',d:'Good money. Nobody can ever know.',e:2,lock:S.skill<50?'Flow 50+ needed':0,fn:()=>{const m=Math.round(5000+S.fans*.03);S.money+=m;add('rep',-2);add('skill',2);AU.play('cash');result('Ghostwriting',`You wrote a chorus for someone famous. ${usd(m)}, an NDA, and it\'s on the radio already.`,'Hustle','cash')}},
  {t:'Sell a feature verse',d:'Up-and-comers pay for your name on their song.',e:1,lock:S.fans<10000?'Needs 10K fans':0,fn:()=>{const m=Math.round(S.fans*.08);S.money+=m;add('skill',1);AU.play('cash');log(`Sold a verse for ${usd(m)}.`,'good')}}],
Career:()=>S.jail>0?[]:[{sec:'Compete'},
  {t:'Enter a rap battle',d:'Pick your comebacks, tap the beat, win the crowd. Rep, fans and a purse.',e:2,fn:rapBattle},
  {t:'Go live on stream',d:'Fans, clout and a little money.',e:1,fn:()=>{const raid=window.onStream?onStream():false;if(!raid)act('live');const m=Math.round(S.fans*.01+50);S.money+=m;add('fans',Math.round(S.fans*.015+10));add('clout',2);log(`Streamed for six hours. ${usd(m)} in donations.`)}},
  {t:'Throw a listening party',d:'Play the vault for 300 fans. Hype up big.',e:1,cost:8000,lock:vault().length<4?'Need 4 vault songs':0,fn:()=>{act('listening');add('hype',20);add('clout',3);S.leakRisk+=.06;log('Listening party. Phones were confiscated. Mostly.','good')}}],
Social:()=>S.jail>0?[]:[{sec:'More'},
  ...(MAT()?[{t:'Post a thirst trap',d:'Clout up. Your mom will see it.',e:1,fn:()=>{add('clout',4+drip()/20);add('fans',Math.round(S.fans*.015+20));relAdd('mom',-3);if(S.rel.partner)relAdd('partner',-4);log('You posted a thirst trap. It worked.')}}]:[]),
  {t:'Start a podcast',d:'Weekly. Unhinged. Monetized.',e:2,lock:S.fans<15000?'Needs 15K fans':S.flags.pod?'Already running':0,fn:()=>{S.flags.pod=1;S.biz.pod=1;add('clout',5);log('You launched a podcast.','good')}}],
Life:()=>{const r=[];
  if(S.addict>20)r.push({sec:'Recovery'},{t:'Check into rehab',d:`Dependency ${Math.round(S.addict)}. Takes the whole month.`,cost:25000,e:1,fn:rehab});
  if(MAT()&&!S.jail){r.push({sec:'Vices · mature'},
    {t:'Drink at the club',d:'Mood up a little. Health down a little.',e:1,cost:200,fn:()=>vice('drink')},
    {t:'Smoke',d:'Your next song gets weird. Could be genius.',e:1,cost:60,fn:()=>vice('weed')},
    {t:'Sip lean',d:'Big mood boost. Hard on your body. Very addictive.',e:1,cost:400,fn:()=>vice('lean')},
    {t:'Pop pills',d:'Biggest high. Biggest risk. Overdoses happen.',e:1,cost:300,fn:()=>vice('pills')});
    r.push({sec:'Street · mature'},
    ...(window.setRows?setRows():[]),
    {t:S.gun?'Get rid of the strap':'Buy a strap',d:S.gun?'Heat down.':'Protection. If police find it, it\'s a charge.',cost:S.gun?0:1500,fn:()=>{S.gun=!S.gun;add('heat',S.gun?10:-10);log(S.gun?'You started carrying.':'You got rid of it.')}})}
  if(!S.jail)r.push({sec:'Love'},
    {t:'Swipe on dating apps',d:S.rel.partner?'You\'re taken.':'Find someone.',e:1,lock:S.rel.partner?'You\'re in a relationship':0,fn:()=>fireEvent(PARTY_EVENTS.find(e=>e.id==='meet'))},
    ...(MAT()?[{t:'Hook up with someone',d:S.rel.partner?'You have a partner. This is cheating.':'No strings. Probably.',e:1,fn:()=>{S.hookups++;add('mood',8);if(S.rel.partner)S.cheat=true;log(S.rel.partner?'You cheated.':'You hooked up with someone from your DMs.',S.rel.partner?'bad':'')}}]:[]));
  return r},
};

// ---------- money tab ----------
TABS.money=()=>{
  if(S.jail>0)return toast('Your money is frozen while you\'re locked up.');
  ensureState();
  const cv=S.crypto*S.cryptoPx;
  list('Money',[
    {sec:`Bank ${usd(S.money)} · monthly costs ${usd(monthlyCost()+HOMES.find(h=>h[0]===S.home)[2]+S.cars.length*150)}`},
    {sec:'Shopping'},
    {t:'Wardrobe & look',d:'Change your fit, hair, tats and jewelry.',fn:openWardrobe},
    {t:'Archive boutique',d:'Designer upgrades, iced cuban, grills.',fn:openShop,keep:1},
    {t:'Jeweler & watches',d:`You own ${S.jewels.length} pieces. Each adds drip and clout.`,fn:openJewels,keep:1},
    {sec:'Assets'},
    {t:'Car lot',d:S.cars.length?`You own ${S.cars.length}.`:'No car yet.',fn:openCars,keep:1},
    {t:'Where you live',d:HOMES.find(h=>h[0]===S.home)[1],fn:openHomes,keep:1},
    {t:'Upgrade your studio',d:S.studio?`Level ${S.studio}`:'Laptop mic.',fn:openStudio,keep:1},
    {t:'Rental properties',d:`You own ${S.props}. Each pays $3.2K a month.`,fn:openProps,keep:1},
    {t:S.jet?'Sell the jet':'Buy a private jet',d:S.jet?'$60K a month to keep it in the air.':'Fly anywhere free. $60K a month upkeep.',cost:S.jet?0:4500000,fn:()=>{if(S.jet){S.jet=false;S.money+=3000000;log('Sold the jet for $3M.')}else{S.jet=true;cine('jet');add('clout',15);ach('jet');AU.play('cash');result('Wheels up','A jet with your name stitched into the headrests.','Assets','impact')}}},
    {t:'Pets',d:S.pets.length?`You have: ${S.pets.map(p=>PETS.find(x=>x[0]===p)[1].toLowerCase()).join(', ')}`:'No pets.',fn:openPets,keep:1},
    {sec:'Staff'},
    {t:'Hire and fire your team',d:`${Object.keys(S.staff).filter(k=>S.staff[k]).length} on payroll.`,fn:openStaff,keep:1},
    {sec:'Investments'},
    {t:'Crypto',d:S.crypto?`Your bag: ${usd(cv)} (price moves every month)`:'Extremely volatile.',fn:openCrypto,keep:1},
    {t:'Launch your own meme coin',d:'Your fans, your face, your token. What could go wrong.',e:2,lock:S.coin?'Already launched one':S.fans<50000?'Needs 50K fans':0,fn:memecoin},
    {t:'Flip sneakers',d:'Buy $2K of pairs, hope they go up.',e:1,cost:2000,fn:()=>{const r=Math.round(2000*rnd(.5,2.4));S.money+=r;log(`Flipped sneakers: ${usd(r)} back.`,r>2000?'good':'bad');toast(`${r>2000?'Profit':'Loss'}: ${usd(r-2000)}`)}},
    {sec:'Businesses'},
    {t:S.biz.brand?'Drop a clothing collection':'Start a clothing brand',d:S.biz.brand?'Costs $15K to produce. Drip and fans drive sales.':'Monthly income from your fans. $40K to launch.',e:S.biz.brand?2:1,cost:S.biz.brand?15000:40000,lock:S.fans<5000?'Needs 5K fans':0,fn:()=>{if(!S.biz.brand){S.biz.brand=1;ach('brand');log('Launched your clothing brand.','big');result('Brand launched','Your own label tag, your own cut-and-sew. Monthly sales roll in now.','Business','impact')}else{const m=Math.round(S.fans*rnd(.01,.03)*(drip()/50)*40);S.money+=m;add('clout',4);AU.play('cash');result('Collection dropped',`Sold ${usd(m)} in the first weekend.`,'Business','cash')}}},
    {t:S.biz.label?`Run your label${S.lab?': '+S.lab.n:''}`:'Start your own label',d:S.biz.label?(window.labelDesc?labelDesc():''):'$150K. Scout artists, drop their music, take a cut of everything.',keep:1,lock:!S.biz.label&&S.fans<30000?'Needs 30K fans':0,fn:()=>{if(S.biz.label)labelSheet();else startLabel()}},
    {sec:'Splurge'},
    {t:'Casino',d:'Roulette. The house always wins. Usually.',lock:S.age<21?'21+ only':0,fn:roulette},
    {t:'Vegas weekend',d:'Mood and clout up. Anything happens in Vegas.',e:2,cost:15000,lock:S.age<21?'21+ only':0,fn:()=>{act('casino',{vegas:1});add('mood',18);add('clout',4);log('Vegas weekend.','good');if(chance(.5))roulette();else if(MAT()&&chance(.5))fireEvent(pick(PARTY_EVENTS.filter(e=>!e.c||e.c(S))));else result('Vegas','Pool party, two shows, zero sleep.','Splurge','good')}},
    ...(MAT()?[{t:'Strip club night',d:'Make it rain. Somebody is filming.',e:1,cost:10000,lock:S.age<18?'18+':0,fn:()=>{act('strip');add('clout',5);add('mood',10);add('heat',2);if(chance(.35)){add('fans',Math.round(S.fans*.03));add('clout',6);result('Viral','A video of you throwing ten thousand singles is everywhere.','Splurge','cash')}else if(chance(.2))fireEvent(pick(PARTY_EVENTS.filter(e=>!e.c||e.c(S))));else log('A long night at the club.')}}]:[]),
    {t:'Yacht party',d:'Clout and mood way up.',e:1,cost:60000,fn:()=>{act('yacht');add('clout',10);add('mood',12);add('fans',Math.round(S.fans*.02));log('Yacht party off the coast.','good')}},
    {t:'Fly to Tokyo for inspiration',d:S.jet?'Free with your jet.':'Flow and mood up. Come back with a new sound.',e:2,cost:S.jet?0:25000,fn:()=>{act(S.jet?'jet':'tokyo');if(S.jet)act('tokyo');add('skill',4);add('mood',15);add('prod',3);log('Two weeks in Tokyo. Notebook full.','good')}},
    {t:'Donate to charity',d:'Rep and mood up.',e:1,cost:Math.max(1000,Math.round(S.money*.05)),fn:()=>{add('rep',8);add('mood',6);log('You donated to a youth music program back home.','good')}}
  ]);
};
function openJewels(){list('Jeweler',JEWELS.map(j=>({t:j[1],d:`Clout +${j[3]}, drip +2`,cost:S.jewels.includes(j[0])?0:j[2],lock:S.jewels.includes(j[0])?'Owned':0,fn:()=>{S.jewels.push(j[0]);act('drip',{n:j[1],id:j[0]});add('clout',j[3]);AU.play('cash');log(`Bought: ${j[1]}.`,'good')}})))}
function openPets(){list('Pets',PETS.map(p=>({t:p[1],d:p[3],cost:S.pets.includes(p[0])?0:p[2],lock:S.pets.includes(p[0])?'Yours':0,fn:()=>{S.pets.push(p[0]);if(p[0]==='tiger'){add('clout',12);add('heat',15)}else add('mood',15);log(`You got a ${p[1].toLowerCase()}.`,'good')}})))}
function openStaff(){list('Your team',STAFF.map(s=>({t:`${S.staff[s[0]]?'Fire':'Hire'}: ${s[1]}`,d:`${s[3]} ${usd(s[2])} a month.`,lock:!S.staff[s[0]]&&S.fans<s[4]?`Needs ${fmt(s[4])} fans`:0,fn:()=>{S.staff[s[0]]=!S.staff[s[0]];log(`${S.staff[s[0]]?'Hired':'Fired'}: ${s[1]}.`);openStaff()},keep:1})))}
function openProps(){list('Rental properties',[{t:'Buy a property',d:'$3.2K a month in rent.',cost:350000,fn:()=>{S.props++;AU.play('cash');log('Bought a rental property.','good');openProps()},keep:1},{t:'Sell a property',d:'Get $315K back.',lock:S.props?0:'You don\'t own any',fn:()=>{S.props--;S.money+=315000;log('Sold a property.');openProps()},keep:1}])}
window.openCrypto=openCrypto;
function openCrypto(){const v=S.crypto*S.cryptoPx;list('Crypto',[{sec:`Your bag: ${usd(v)} · price ${S.cryptoPx.toFixed(2)}x`},...[1000,10000,100000].map(a=>({t:`Buy ${usd(a)}`,cost:a,fn:()=>{S.crypto+=a/S.cryptoPx;log(`Bought ${usd(a)} of crypto.`);openCrypto()},keep:1})),{t:'Sell everything',lock:S.crypto?0:'Nothing to sell',fn:()=>{S.money+=Math.round(v);S.crypto=0;AU.play('cash');log(`Sold your crypto for ${usd(v)}.`,'good');openCrypto()},keep:1}])}
function signArtist(){const a={n:pick(ARTISTN.filter(n=>!S.artists.some(x=>x.n===n)))||'new kid',fans:ri(500,5000),pot:rnd(1.01,1.08)};S.artists.push(a);log(`Signed <b>${a.n}</b> to your label.`,'good');result('New signee',`${a.n} · ${fmt(a.fans)} fans. Potential: ${a.pot>1.06?'superstar':a.pot>1.035?'solid':'gamble'}.`,'Label','good')}
function memecoin(){
  const cap=Math.round(S.fans*rnd(3,12));S.coin={cap};
  fireEvent({t:`$${S.stage.replace(/[^a-z0-9]/gi,'').toUpperCase().slice(0,8)||'RAP'} is live`,x:`Your coin hit a ${usd(cap)} market cap in four hours. You hold 30% of the supply. Fans are buying with their rent money.`,ch:[
    ['Rug pull: dump everything',s=>{const m=Math.round(cap*.3*.7);s.money+=m;add('rep',-scandal(30));add('fans',-Math.round(s.fans*.15));add('heat',20);ach('rug');s.caseQ={c:'securities fraud',sev:2,m:s.months+4};AU.play('cash');return `You walked away with ${usd(m)}. The chart is a cliff. Prosecutors are interested.`}],
    ['Sell a little',s=>{const m=Math.round(cap*.05);s.money+=m;add('rep',-5);return `You took ${usd(m)} off the table. People noticed.`}],
    ['Hold and burn your supply',s=>{add('rep',12);add('clout',8);return 'You burned your whole stake on stream. Fans called it legendary.'}]]});
}
}
