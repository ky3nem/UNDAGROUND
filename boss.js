// UNDAGROUND · BEN BOATSON — king of the underground and the game's final boss: a dark, chaotic rage act with a theme song (themes.js).
// A fictional character: his label BLACK POPPY, the Blackout Arena and every line here are made up.
(()=>{
const BID='ben';
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const BEN=()=>Object.assign({},DEFLOOK,RIVALS.find(r=>r.id===BID).look);
const ben=()=>S.rivals.find(r=>r.id===BID);
const B=()=>S.boss;
const LBL='BLACK POPPY';
const signed=()=>!!(S.label&&(S.label.n===LBL||S.label.n==='DEEPWATER'));
window.BENLOOK=BEN;

Object.assign(ACH,{ben_met:'Face to face',ben_blood:'First blood',crown:'King of the underground',crown_def:'Heavy is the head'});

// ---------- state ----------
const oldEnsure=window.ensureState;
window.ensureState=()=>{oldEnsure&&oldEnsure();if(!S)return;
  if(!S.rivals.find(r=>r.id===BID))S.rivals.unshift(Object.assign({},RIVALS.find(r=>r.id===BID)));
  if(!S.rel[BID])S.rel[BID]={n:'Ben Boatson',role:'',r:-5};
  S.rel[BID].n='Ben Boatson';
  if(!S.boss)S.boss={met:0,aura:100,wins:0,losses:0,crowned:0,def:0,fights:0,last:-99,adv:0};
  S.rel[BID].role=S.boss.crowned?'Dethroned king · '+LBL:'King of the underground · final boss'};

// your strength against him: craft first, then reputation, clout and reach
const power=()=>clamp((S.skill+S.rep*.5+S.clout*.4+Math.min(30,Math.log10(Math.max(10,S.fans))*5))/170,.35,1.15);
// a clash (skirmish) with Ben: his weakened aura makes him beatable
const clash=bonus=>power()*100+rnd(-18,18)+(bonus||0)>66+(B().aura-60)*.63+rnd(-15,15);
function skWin(n){const b=B();b.wins++;b.aura=Math.max(55,b.aura-(n||10));ach('ben_blood');const r=ben();if(r)r.fans=Math.round(r.fans*.97)}
function skLose(){const b=B();b.losses++;b.aura=Math.min(100,b.aura+4);const r=ben();if(r)r.fans=Math.round(r.fans*1.02)}
const auraTxt=()=>` His aura is at <b>${Math.round(B().aura)}</b>.`;

// what stands between you and the crown ('' = you can challenge)
function why(){const b=B();if(!b)return 'Not yet';
  if(S.jail>0)return 'Locked up';
  if(!b.met)return 'You haven\'t crossed paths yet';
  if(signed())return 'You\'re signed to his label';
  if(S.months-b.last<4)return `Rematch in ${4-(S.months-b.last)} month${4-(S.months-b.last)>1?'s':''}`;
  if(b.crowned)return 'You already hold the crown';
  if(!(S.fans>=300000||(S.fans>=100000&&b.wins>=2)))return 'Need 100K fans + 2 wins against him, or 300K fans';
  return ''}
window.bossWhy=why;

function bossDiss(){const r=ben();if(!r)return '';
  const g=makeSong({t:pk(['LIGHTS ON','DAYLIGHT','STAKE','GARLIC','SUNRISE','NIGHTLIGHT','COSTUME PARTY']),q:clamp(S.skill*.9+rnd(-5,15),5,99)});g.diss=r.n;releaseSong(g,true);g.boost+=3;
  relAdd(BID,-20);add('heat',4);cine('beef',{r});
  if(clash(g.q*.12)){skWin(10);add('fans',Math.round(2000+S.fans*.08));add('rep',8);add('clout',12);return `"${g.t}" is the most-shared song in the underground. Ben's comments are full of your fans.${auraTxt()}`}
  skLose();add('rep',-6);add('mood',-10);add('fans',Math.round(S.fans*.03));return `Ben answered in four hours with "${pk(['DAYWALKER','BABY TEETH','TOURIST','LIGHTS OUT'])}". It's better than yours. The internet buried you, but exposure is exposure.`}

// ---------- cinematics ----------
const vsCard=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub}</p></div>`;
// Ben faces whoever is at P; return a camera pair in front of him
const faceCam=(bp,P,dist,side,lo,hi)=>{const dx=P[0]-bp[0],dz=P[2]-bp[2],l=Math.hypot(dx,dz)||1,fx=dx/l,fz=dz/l;return {a:[bp[0]+fx*dist+fz*side,bp[1]+lo,bp[2]+fz*dist-fx*side],b:[bp[0]+fx*dist*.7+fz*side*.6,bp[1]+hi,bp[2]+fz*dist*.7-fx*side*.6],la:[bp[0],bp[1]+1.74,bp[2]]}};
CINE.ben_intro=(s,c)=>({scene:'stage',opts:{size:'venue',screen:'BEN BOATSON',label:'BLACK POPPY showcase',pp:[1.3,0,4.6,Math.PI],pm:'idle',npcs:[{look:BEN(),mode:'perform',p:[0,1.6,0],ry:0,s:1.04}]},music:'ben',shots:m=>{const H=1.6,bp=[0,H,0],P=m.P;return [
  {a:[-6,H+4,16],b:[-2,H+2.5,10],la:[0,H+1.4,0],d:3.2,line:'BLACK POPPY showcase. Lights off, strobes only. The whole city came out dressed in black for one man.',sfx:'crowd'},
  {a:[.9,H-.55,2.7],b:[.45,H+.15,2],la:[0,H+1.6,0],d:3.2,line:'Ben Boatson. King of the underground.',sfx:'bass'},
  {a:[.4,H+1,2.2],b:[.22,H+1.22,1.65],la:[0,H+1.66,0],d:2.9,line:'Ben Boatson: "So you\'re the one they keep tagging under my posts."',on:()=>G3.setMode(0,'talk')},
  {a:[P[0]+.3,P[1]+1.76,P[2]-1.25],b:[P[0]+.14,P[1]+1.72,P[2]-.92],la:[P[0],P[1]+1.63,P[2]],d:2.4,line:'Every phone in the dark turns toward you.'},
  {a:[0,H+1.1,6.2],b:[0,H+1.3,4.6],la:[0,H+1.5,0],d:3.2,line:'Ben Boatson: "Lights out, kid."',card:vsCard('✶ Final boss ✶','BEN BOATSON','king of the underground'),sfx:'impact',flash:1,on:()=>G3.setMode(0,'perform')}]}});
CINE.ben_face=mkScene({scene:'street',opts:{label:'Outside the club',npcs:[{look:BEN(),mode:'talk',s:1.04}]},music:'ben',lines:(s,c)=>[
  c.l0||'2 AM. His whole BLACK POPPY crew is posted outside the club, dressed in black, saying nothing.',
  `Ben Boatson: "${c.l1||pk(['You still here? Figured the dark ate you by now.','Underground ain\'t big enough for two thrones.','Nice chain. Mine keeps me down here.','I don\'t do daylight. Or you.'])}"`,
  c.l2||'Every phone on the block is recording.']});
CINE.ben_crown=(s,c)=>({scene:'stage',opts:{size:'big',screen:'THE CROWN',label:'THE CROWN · Blackout Arena',pm:'idle',npcs:[{look:BEN(),mode:'hype',p:[2.4,1.6,.5],s:1.04}]},music:'ben',shots:m=>{const H=m.H||1.6,P=m.P,bp=m.N&&m.N[0]?m.N[0].p:[2.4,H,.5];return [
  {a:[-9,H+7,24],b:[0,H+4,14],la:[0,H+1.5,0],d:3.4,line:c.defend?'The Blackout Arena again. Same crowd. This time the crown is yours to lose.':'The Blackout Arena. Forty thousand people in black. Red strobes. One crown.',sfx:'crowd'},
  Object.assign(faceCam(bp,P,1.7,.35,.55,.9),{d:3.1,line:`Ben Boatson: "${c.defend?'You borrowed my crown. I came to collect.':pk(['I been king down here since you were posting covers.','Winner runs the underground. Loser goes back to the daylight.','You want the crown? Come take it. In the dark.'])}"`,sfx:'bass',on:()=>G3.setMode(0,'talk')}),
  {a:[P[0]-.35,P[1]+1.72,P[2]+1.45],b:[P[0]-.15,P[1]+1.7,P[2]+1.05],la:[P[0],P[1]+1.62,P[2]],d:2.4,line:'Your turn.',on:()=>G3.setMode(0,'hype')},
  {a:[0,H+1.1,6.5],b:[0,H+1.4,4.6],la:[0,H+1.4,0],d:3.2,line:'',card:vsCard('✶ Final boss ✶',`${esc(s.stage)}<em>vs</em>BEN BOATSON`,'the crown'),sfx:'impact',flash:1}]}});
CINE.ben_win=(s,c)=>({scene:'stage',opts:{size:'big',screen:esc(s.stage),label:'THE CROWN',pm:'hype',npcs:[{look:BEN(),mode:'defeat',p:[2.6,1.6,.2],s:1.04}]},music:'rage',shots:m=>{const H=m.H||1.6,P=m.P;return [
  {a:[0,H+2.4,-2],b:[.8,H+2.9,-1.2],la:[0,1,12],d:2.8,line:'The arena chants your name. Ben\'s side of the stage goes quiet.',sfx:'crowd',flash:1},
  {a:[P[0]+.5,P[1]+1.6,P[2]+1.4],b:[P[0]+.2,P[1]+1.68,P[2]+1],la:[P[0],P[1]+1.62,P[2]],d:2.6,line:'Ben takes off the anchor chain, the thing that kept him down here, and drops it in your hand.',sfx:'cash'},
  {a:[0,H+1.2,6.4],b:[0,H+1.5,4.4],la:[0,H+1.5,0],d:3.4,card:vsCard('✶ Final boss defeated ✶',esc(s.stage),'king of the underground'),sfx:'level'}]}});
CINE.ben_lose=(s,c)=>({scene:'stage',opts:{size:'big',screen:'BEN BOATSON',label:'THE CROWN',pm:'defeat',npcs:[{look:BEN(),mode:'hype',p:[2.4,1.6,.5],s:1.04}]},music:'ben',shots:m=>{const H=m.H||1.6,bp=m.N&&m.N[0]?m.N[0].p:[2.4,H,.5];return [
  Object.assign(faceCam(bp,m.P,1.8,.4,.6,.9),{d:3,line:'Ben Boatson: "Lights out. Stay down there."',sfx:'bass'}),
  {a:[0,H+1.2,6.4],b:[0,H+1.4,4.8],la:[0,H+1.4,0],d:3,card:vsCard('✶ Game over? Not yet ✶','BEN BOATSON','keeps the crown'),sfx:'impact'}]}});

// ---------- the final boss fight: three rounds, two health bars ----------
const bars=(me,him)=>`<div class="bossHP"><div class="bhRow"><span>${esc(S.stage)}</span><i><u style="width:${clamp(me,0,100)}%"></u></i><b>${Math.max(0,Math.round(me))}</b></div><div class="bhRow boss"><span>Ben Boatson</span><i><u style="width:${clamp(him,0,100)}%"></u></i><b>${Math.max(0,Math.round(him))}</b></div></div>`;
let fighting=false;
async function bossFight(defend){
  if(fighting||!S||S.dead)return;const b=B(),r=ben();if(!r)return;fighting=true;
  try{
  b.fights++;let me=100,him=defend?88:b.aura;
  await popup({boss:1,tag:'✶ Final boss · Level 5 ✶',title:defend?'Defend the crown':'THE CROWN',text:`<p>${defend?'Ben Boatson wants his crown back, live, in front of the whole underground.':'One night at the Blackout Arena: lights off, red strobes, a pit that needs medics. You against Ben Boatson, king of the underground. Three rounds. Winner runs the scene.'}</p><p>${defend?'':b.aura<100?`You've worn him down. His aura starts at <b>${Math.round(b.aura)}</b>.`:'You haven\'t landed a single clash on him. He walks in at full strength.'}</p>${bars(me,him)}`,choices:['Walk out'],sfx:'impact'});
  await runCine('ben_crown',{defend});AU.music('ben');
  // round 1: trade verses (rhythm)
  await popup({boss:1,tag:'Round 1 of 3',title:'Trade verses',text:`<p>Ben goes first: sixteen bars over blown-out synths, no breaths, the whole pit screaming along in the dark. Your turn. Hit every note.</p>${bars(me,him)}`,choices:['Grab the mic'],sfx:'crowd'});
  const a1=await rhythmGame('Round 1 · vs Ben Boatson',{bars:8,bpm:defend?172:164});
  const d1=Math.round((16+a1*36)*power()*.88),t1=Math.round((12+(1-a1)*24+him*.06)*1.2);him-=d1;me-=t1;
  await popup({boss:1,tag:'Round 1',title:a1>.75?'Bar for bar':a1>.5?'Close round':'He ate that round',text:`<p>${a1>.75?'You matched him word for word. Ben actually nodded.':a1>.5?'Solid, not spotless. The crowd is split.':'You fumbled the second half. Ben mouthed "next" at the crowd.'}</p><p>You hit him for <b>${d1}</b>. He hit you for <b>${t1}</b>.</p>${bars(me,him)}`,choices:['Next round'],sfx:a1>.5?'good':'bad'});
  // round 2: crowd control (timing)
  if(him>0&&me>0){
    const SG=window.BOSSSIG&&BOSSSIG.ben;
    await popup({boss:1,tag:'Round 2 of 3',title:SG?SG.round:'Crowd control',text:`<p>${SG?SG.pre:'The beat cuts out. It\'s punchlines now. Land them inside the zone or the crowd turns on you.'}</p>${bars(me,him)}`,choices:[SG?SG.go:'Go a cappella'],sfx:'crowd'});
    if(SG){await runCine('ben_sig',{});window.BFX&&BFX.stop();AU.music('ben')}
    const a2=SG&&window.bossGame?await bossGame('ben',defend?1.6:1.5):await timingGame('Round 2 · Crowd control','Land your punchlines inside the zone.',3,defend?1.6:1.5);
    const d2=Math.round((14+a2*34)*power()*.88),t2=Math.round((10+(1-a2)*24+him*.05)*1.2);him-=d2;me-=t2;
    await popup({boss:1,tag:'Round 2',title:a2>.6?'The crowd flipped':'The crowd stayed with him',text:`<p>${a2>.6?'Your last line about him being scared of daylight made forty thousand people scream.':'He had a comeback for every line. The pit chanted his name over yours.'}</p><p>You hit him for <b>${d2}</b>. He hit you for <b>${t2}</b>.</p>${bars(me,him)}`,choices:['Final round'],sfx:a2>.6?'good':'bad'})}
  // round 3: your closer
  if(him>0&&me>0){
    const best=released().slice().sort((x,y)=>y.q-x.q)[0],vb=vault().slice().sort((x,y)=>y.q-x.q)[0];
    const fg=window.friendGuest?friendGuest():null,guest=fg?fg.n:S.rel.cherry&&S.rel.cherry.r>=40?'Cherry Vendetta':S.rel.tre&&S.rel.tre.r>=50?'Tre':null;
    const ch=[['Run your biggest song',best?`"${best.t}" · grade ${grade(best.q)}`:'You haven\'t released anything'],['Debut a song from the vault',vb?`"${vb.t}" · grade ${grade(vb.q)} · risky`:'Your vault is empty'],guest?[`Bring out ${guest}`,'A surprise guest. Big swing.']:['Freestyle the closer','No beat. Just your skill.']];
    const i=await popup({boss:1,tag:'Round 3 of 3',title:'The closer',text:`<p>Ben closes with his biggest record. Forty thousand phones in the air. What do you close with?</p>${bars(me,him)}`,choices:ch,sfx:'crowd'});
    let d3,t3,line;
    if(i===0){const reach=clamp(.6+S.fans/Math.max(1,r.fans),.6,1.3);d3=best?Math.round(best.q*.45*reach):6;t3=best?Math.round(Math.max(4,30-best.q*.24)*1.2):36;line=best?`The whole arena knew "${best.t}". Even his fans.`:'You had nothing to run. Silence.'}
    else if(i===1){const q=vb?vb.q:15,hit=chance(clamp(q/100,.15,.95));d3=hit?Math.round(q*.62):Math.round(q*.15);t3=hit?6:28;if(vb){releaseSong(vb,true);vb.boost+=2.5}line=hit?`Nobody had heard "${vb.t}" before tonight. It's all anyone will talk about tomorrow.`:'New songs are a gamble. The crowd didn\'t know the words, and Ben\'s did.'}
    else if(guest){d3=fg?fg.d:30;t3=8;relAdd(fg?fg.id:guest==='Tre'?'tre':'cherry',8);line=fg?fg.line:`${guest} ran out from backstage. The roof nearly came off.`;if(fg&&fg.on)fg.on()}
    else{d3=Math.round(S.skill*.36+rnd(-6,10));t3=Math.round(Math.max(4,26-S.skill*.16)*1.2);line=S.skill>70?'Off the dome, about him, his label and his whole vampire act. Surgical.':'You ran out of words halfway. He finished your rhyme for you.'}
    him-=d3;me-=t3;
    await popup({boss:1,tag:'Round 3',title:'The closer',text:`<p>${line}</p><p>You hit him for <b>${d3}</b>. He hit you for <b>${t3}</b>.</p>${bars(me,him)}`,choices:['The judges decide'],sfx:d3>t3?'good':'bad'})}
  const win=him<=0&&me>0?true:me<=0&&him>0?false:me>=him;
  b.last=S.months;
  if(win){
    const was=b.crowned;b.crowned=1;if(defend||was)b.def++;b.aura=60;S.owned['neck:anchor']=1;S.title='King of the underground';
    // level 5 payouts, and Ben's tour (bossloot.js) the first time you take the crown
    const RW=window.BOSSLOOT?BOSSLOOT.reward('ben',r.fans):{fans:Math.round(r.fans*.25+S.fans*.1),rep:20,clout:25,hype:20,skill:0,mult:1};
    add('fans',RW.fans);r.fans=Math.round(r.fans*.6);add('rep',RW.rep);add('clout',RW.clout);add('hype',RW.hype);add('mood',20);if(RW.skill)add('skill',RW.skill);
    const purse=Math.round((50000+S.fans*.2)*RW.mult);S.money+=purse;const loot=window.BOSSLOOT?BOSSLOOT.grant('ben'):'';relAdd(BID,15);ach('crown');if(defend)ach('crown_def');
    log(defend?'You defended the crown against Ben Boatson.':'You beat Ben Boatson at THE CROWN. You run the underground now.','big');
    if(window.bossKO)await bossKO('ben',true);
    await runCine('ben_win',{});
    const w=await popup({boss:1,tag:'✶ Final boss defeated ✶',title:defend?'Still the king':'King of the underground',text:`<p>${defend?'He came for it and left with nothing. The crown stays on your head.':'Ben Boatson is dethroned. The underground has a new name at the top, and it\'s yours.'}</p>${loot}<p>${usd(purse)} purse · +${fmt(RW.fans)} fans · +${RW.rep} rep · +${RW.clout} clout${RW.skill?` · +${RW.skill} skill`:''}.</p>${was||defend?'':'<p>Bonus: his <b>iced anchor piece</b> is in your wardrobe.</p>'}`,choices:was||defend?['Continue']:['Wear his chain','Keep it in the safe'],sfx:'level'});
    if(!was&&!defend&&w===0){S.look.neck='anchor';refreshHome()}}
  else{
    b.losses++;b.aura=Math.min(100,b.aura+6);add('rep',-8);add('mood',-12);add('hype',-10);add('fans',Math.round(S.fans*.02));r.fans=Math.round(r.fans*1.05);relAdd(BID,-5);
    if(defend){b.crowned=0;S.title=null}
    log(defend?'Ben Boatson took his crown back.':'Ben Boatson beat you at THE CROWN.','bad');
    if(window.bossKO)await bossKO('ben',false);
    await runCine('ben_lose',{});
    await popup({boss:1,tag:'Final boss',title:defend?'You lost the crown':'Ben keeps the crown',text:`<p>${defend?'He took it back in front of forty thousand people. The clips are brutal.':'Close enough that people are still arguing about it. Not close enough to win.'}</p><p>Weaken him in clashes (diss tracks, call-outs, face-offs) and come back stronger. Rematch in 4 months.</p>`,choices:['Run it back later'],sfx:'bad'})}
  }finally{fighting=false;render();save()}
}
window.bossFight=bossFight;
const oldDiss=window.dissTrack;window.dissTrack=rid=>rid===BID?bossDiss():oldDiss(rid);

// ---------- the storyline: events ----------
const st=()=>B()||{};
const live=s=>s.boss&&s.boss.met&&!s.boss.crowned&&!signed();
const BEN_EVENTS=[
{id:'ben_intro',w:8,once:1,c:s=>s.boss&&!s.boss.met&&(s.fans>=1500||s.months>=5),cine:'ben_intro',t:'BEN BOATSON',
 x:()=>`<p><b>Ben Boatson</b> runs the underground: ${fmt((ben()||{}).fans||850000)} fans, the label BLACK POPPY, an iced anchor the size of a fist that he says keeps him underground, a sound like a riot in a cathedral, and an opinion about everyone. Tonight he's in the same room as you.</p>`,
 ch:[['Introduce yourself',s=>{st().met=1;ach('ben_met');relAdd(BID,-2);add('skill',2);return '"I know who you are. I just don\'t care yet." You go home and write four songs out of spite.'}],
     ['Ask him for a feature',s=>{st().met=1;ach('ben_met');add('clout',2);add('rep',-2);return '"Two hundred fifty thousand. Cash. And I pick the beat." His whole crew laughed. You didn\'t.'}],
     ['Stare him down from across the room',s=>{st().met=1;ach('ben_met');relAdd(BID,-10);add('clout',4);add('heat',2);return 'His security noticed. So did a camera. "Who\'s the kid?" is trending in three cities.'}]]},
{id:'ben_sub',w:4,cd:6,c:s=>live(s)&&s.fans>2500,t:'Subliminal',
 x:()=>'Ben posted: <i>"some of y\'all rapping like you found the flow on the back of a cereal box"</i>. Everyone in your comments thinks it\'s about you.',
 ch:[['Fire back with a diss track',()=>bossDiss()],
     ['Laugh it off',s=>{add('rep',2);add('mood',2);return 'You posted a cereal box emoji. Petty, effective, a little bit funny.'}],
     ['Answer with a snippet',s=>{const v=vault()[0];if(!v){add('rep',-1);return 'You had nothing in the vault to post. The silence spoke for you.'}v.snip=true;add('hype',6);if(clash(s.hype*.15)){skWin(8);return `The "${v.t}" snippet went everywhere. Nobody remembers his post.${auraTxt()}`}skLose();return 'The snippet was fine. His post was funnier.'}]]},
{id:'ben_poach',w:3,cd:10,c:s=>live(s)&&PRODUCERS.some(p=>s.rel[p.id]&&s.rel[p.id].r>15),pre:s=>({p:pk(PRODUCERS.filter(p=>s.rel[p.id]&&s.rel[p.id].r>15))}),t:'BLACK POPPY wants your producer',
 x:(s,c)=>`Ben's camp is offering <b>${c.p.n}</b> a BLACK POPPY deal: exclusive beats, a studio, a salary. Your sound walks out the door with them.`,
 ch:[['Match the offer',(s,c)=>{const m=Math.round(3000+s.fans*.03);if(s.money<m){relAdd(c.p.id,-20);return `You couldn't cover ${usd(m)}. ${c.p.n} signed with BLACK POPPY.`}s.money-=m;relAdd(c.p.id,15);return `${usd(m)} and a handshake. ${c.p.n} stays.`}],
     ['Call Ben out for it',(s,c)=>{add('heat',2);if(clash(s.rep*.15)){skWin(9);relAdd(c.p.id,10);add('rep',4);return `The receipts made BLACK POPPY look desperate. ${c.p.n} stayed out of loyalty.${auraTxt()}`}skLose();relAdd(c.p.id,-25);add('rep',-3);return `It looked like jealousy. ${c.p.n} signed with him anyway.`}],
     ['Let them go',(s,c)=>{relAdd(c.p.id,-15);add('mood',-4);return `${c.p.n} is BLACK POPPY now. You'll hear your old drums on his next tape.`}]]},
{id:'ben_lineup',w:3,cd:12,c:s=>live(s)&&s.fans>15000,t:'Lineup politics',
 x:()=>'The festival lineup dropped: <b>BEN BOATSON</b> in letters the size of a building. You, in the font of the terms and conditions. His team wants you moved to the daytime stage.',
 ch:[['Take the daytime slot',s=>{add('fans',Math.round(1500+s.fans*.03));add('rep',2);return 'Two in the afternoon, ninety degrees, packed anyway.'}],
     ['Threaten to pull out',s=>{if(clash(s.clout*.15)){skWin(10);add('fans',Math.round(3000+s.fans*.05));add('clout',6);return `They moved you to the slot right before Ben. You outdrew him.${auraTxt()}`}skLose();add('clout',-4);return 'They called your bluff. You played the daytime stage anyway, and everyone knew it.'}],
     ['Play it and steal the show',s=>{add('health',-4);if(clash(s.skill*.12)){skWin(8);add('fans',Math.round(2500+s.fans*.05));return `Your daytime set has more views than his headline set.${auraTxt()}`}skLose();add('fans',Math.round(800+s.fans*.02));return 'Good set. His was better. The bill was right this time.'}]]},
{id:'ben_flow',w:3,cd:9,c:s=>live(s)&&vault().length>0&&s.fans>6000,t:'He jacked your flow',
 x:()=>'Ben previewed a new song on Live. The flow, the cadence, the ad-libs: it\'s your unreleased snippet. 400K people already heard his version.',
 ch:[['Drop yours first, tonight',s=>{const g=vault().sort((a,b)=>b.q-a.q)[0];releaseSong(g,true);g.boost+=1.5;if(clash(g.q*.12+s.hype*.1)){skWin(10);return `"${g.t}" was out by midnight. Everyone heard the original first.${auraTxt()}`}skLose();return `"${g.t}" is out, but his version got there first. Yours is "the copy" now.`}],
     ['Post the receipts',s=>{if(clash(s.rep*.18)){skWin(9);add('rep',5);return `Timestamps, voice memos, the session file. Undeniable.${auraTxt()}`}skLose();add('rep',-2);return '"Flows aren\'t copyrighted, kid." The internet agreed with him.'}],
     ['Let it slide',s=>{add('mood',-6);add('rep',1);return 'You let it go. It eats at you every time his song plays.'}]]},
{id:'ben_club',w:3,cd:8,c:s=>live(s)&&MAT()&&s.fans>4000,t:'Face to face',
 x:()=>'You and Ben arrive at the same club at the same time. His BLACK POPPY crew, all in black, is blocking the VIP stairs.',
 ch:[['Step to him',s=>{add('heat',6);cine('ben_face',{l2:'Phones up. Nobody blinks.'});if(clash(s.clout*.15)){skWin(10);add('clout',8);return `He blinked first. The clip has eight million views.${auraTxt()}`}skLose();add('clout',-3);return 'His crew laughed you out of VIP. The clip has eight million views.'}],
     ['Buy out the bar',s=>{const m=Math.round(4000+s.fans*.01);if(s.money<m)return 'Your card got declined in front of his whole crew. Brutal.';s.money-=m;add('clout',6);return `${usd(m)} later, the whole club is in your section. Ben left early.`}],
     ['Leave',s=>{add('mood',-2);add('rep',1);return 'Not tonight. Smart, probably.'}]]},
{id:'ben_offer',w:2,cd:20,c:s=>live(s)&&s.fans>40000&&!s.label,pre:s=>({a:Math.round(80000+s.fans*.4)}),t:'"Join me in the dark"',
 x:(s,c)=>`Ben invites you to his studio: blacked-out windows, one red light, cables all over the floor. On the mixing desk, a BLACK POPPY contract: <b>${usd(c.a)}</b> up front, his features, his tour slots. His cut is 55%.`,
 ch:[['Sign with BLACK POPPY',(s,c)=>{s.money+=c.a;st().adv=c.a;s.label={n:LBL,type:'major'};s.cut=.55;relAdd(BID,30);add('rep',-10);add('fans',Math.round(s.fans*.15));ach('signed');return `You're on his team now. ${usd(c.a)} landed. You can't challenge your own boss: buy yourself out from his profile when you're ready.`}],
     ['Turn it down',s=>{relAdd(BID,-12);add('clout',5);add('rep',3);return 'He smiled like he already knew. "Then I\'ll see you in the dark."'}],
     ['Rip up the contract',s=>{relAdd(BID,-30);add('clout',10);add('heat',3);if(clash(10)){skWin(6);return `On camera. The video is the most-watched thing in the scene this month.${auraTxt()}`}return 'On camera. His security walked you out into the daylight. Worth it.'}]]},
{id:'ben_follow',w:2,cd:12,c:s=>live(s)&&s.boss.wins>=2,t:'Ben followed you',
 x:()=>'After months of shade, Ben Boatson just followed you. No comment, no caption. The whole scene saw it.',
 ch:[['Follow back',s=>{relAdd(BID,10);add('rep',2);return 'Mutuals. The comment sections are losing it.'}],
     ['Screenshot it and post it',s=>{relAdd(BID,-8);add('clout',8);if(clash(5)){skWin(5);return `"Look who's watching." He unfollowed in ten minutes, which made it worse for him.${auraTxt()}`}return 'He unfollowed in ten minutes. Everyone saw both.'}]]},
{id:'ben_callout',w:14,cd:6,c:s=>s.boss&&!s.boss.crowned&&!why()&&!fighting,t:'BEN BOATSON called you out',
 x:()=>`<p>He posted a date, a venue and one sentence: <b>"Pull up to THE CROWN. Winner runs the underground."</b></p><p>This is the final boss fight. Three rounds at the Blackout Arena.${B().aura<100?auraTxt():' You haven\'t weakened him at all yet.'}</p>`,
 ch:[['Accept. Tonight.',()=>{enqueue(()=>bossFight(false));return 'Forty thousand tickets sold out in eleven minutes.'}],
     ['Not yet',()=>'You left him on read. Challenge him for the crown from his profile or the Me tab when you\'re ready.']]},
{id:'ben_rematch',w:6,cd:8,c:s=>s.boss&&s.boss.crowned&&s.months-s.boss.last>=6&&!fighting,t:'Ben wants his crown back',
 x:()=>'Six months of silence, then a new song, a new chain and one line: <b>"Same place. Same crown. Mine."</b>',
 ch:[['Defend the crown',()=>{enqueue(()=>bossFight(true));return 'The Blackout Arena. Round two of history.'}],
     ['Duck him',s=>{add('rep',-8);add('clout',-5);st().last=s.months;return 'You kept the crown and lost a little respect. The comments are calling you scared.'}]]},
{id:'ben_truce',w:4,once:1,c:s=>s.boss&&s.boss.crowned&&rel(BID)>=0&&s.months-s.boss.last>=3,t:'A text from Ben',
 x:()=>'"Respect. You earned it. Let\'s make one, no gimmicks." Ben Boatson wants to put a song out with you.',
 ch:[['Make the song',s=>{const r=ben();const g=makeSong({feat:'Ben Boatson',q:clamp(s.skill*.6+r.sk*.45+rnd(-2,8),5,99)});relAdd(BID,30);act('collab',{id:BID});return `"${g.t}" feat. Ben Boatson, grade ${grade(g.q)}. It's in your vault, and the scene is going to lose its mind.`}],
     ['Decline politely',s=>{add('rep',3);return '"Another time, king." He sent back a black heart.'}]]}
];
BEN_EVENTS.forEach(e=>EVENTS.push(e));

// ---------- monthly upkeep: his aura slowly recovers; his fanbase grows but has a ceiling ----------
const oldHook=window.HOOK_month;
window.HOOK_month=()=>{oldHook&&oldHook();if(!S||!S.boss)return;const b=S.boss,r=ben();
  if(!b.crowned&&b.aura<100&&S.months%2===0)b.aura=Math.min(100,b.aura+1);
  if(r&&r.fans>3500000)r.fans=3500000};

// ---------- his profile: the crown section replaces the generic rival rows ----------
const oldPE=window.personExtra;
window.personExtra=(id,p,rows)=>{oldPE&&oldPE(id,p,rows);if(id!==BID)return;const b=B();
  for(let i=rows.length-1;i>=0;i--){const t=rows[i].t||'';
    if(t==='Challenge them to a battle'||(t==='Co-headline tour'&&!b.crowned)||t==='Co-sign them publicly')rows.splice(i,1);
    else if(t==='Diss track')rows[i].fn=()=>result('Diss track',bossDiss(),'Beef','impact');
    else if(t==='Collab'&&!b.crowned)rows[i].lock='He doesn\'t feature for people under him';}
  rows.unshift({sec:'The crown'},
    {t:b.crowned?'You hold the crown':'Challenge for the crown',d:b.crowned?`Defended ${b.def} time${b.def===1?'':'s'}. He'll come for it.`:'Final boss fight. Three rounds at the Blackout Arena.',lock:b.crowned?'Yours':why()||0,fn:()=>enqueue(()=>bossFight(false))},
    {t:'Size him up',d:'Check his aura and what he\'s been up to.',e:0,fn:()=>{cine('ben_face',{l0:'You find him outside his studio. He\'s been waiting.',l1:b.crowned?'Enjoy it while it lasts.':pk(['Lights out.','You getting closer. I can hear you breathing in the dark.','I\'ll let you know when you\'re a problem.']),l2:''});result('Ben Boatson',`<p>${fmt((ben()||{}).fans||0)} fans · aura <b>${Math.round(b.aura)}</b> · your record vs him: ${b.wins}–${b.losses}</p><p>${b.crowned?'He\'s rebuilding. Quietly. That\'s when he\'s dangerous.':why()||'Ready. Winner runs the underground.'}</p>`,'Final boss','tab')}},{sec:'Rivalry'});
  if(signed())rows.unshift({t:`Buy out your ${S.label.n} contract`,d:'Leave his label and the fight is back on.',cost:Math.round((b.adv||100000)*1.5),fn:()=>{S.label=null;S.cut=0;relAdd(BID,-20);add('rep',6);result('Free agent','You wired the money and walked out of his studio into the daylight. "Bad move," he texted. Game on.','Label','impact')}});
};

// ---------- Me tab section ----------
window.bossSec=()=>{if(!S||!S.boss)return '';const b=S.boss,r=ben();if(!r)return '';const w=why();
  const req=[[S.fans>=100000,`${fmt(Math.min(S.fans,100000))} / 100K fans`],[b.wins>=2,`${Math.min(b.wins,2)} / 2 wins against him`],[S.fans>=300000,'or 300K fans on your own']];
  return `<div class="shSec">Final boss</div><div class="bossBox${b.crowned?' down':''}"><div class="bbTop"><b>BEN BOATSON</b><small>${b.crowned?`Dethroned · you hold the crown${b.def?` · ${b.def} defense${b.def>1?'s':''}`:''}`:`King of the underground · ${fmt(r.fans)} fans`}</small></div>
   <div class="bossHP"><div class="bhRow boss"><span>Aura</span><i><u style="width:${clamp(b.aura,0,100)}%"></u></i><b>${Math.round(b.aura)}</b></div></div>
   ${window.BOSSLOOT?BOSSLOOT.cardLine('ben',b.crowned):''}
   <p class="desc">${b.crowned?'He wants it back. Expect him.':b.met?`Record vs him: ${b.wins}–${b.losses}. Win clashes (diss tracks, call-outs, face-offs) to wear his aura down before the fight.`:'You haven\'t crossed paths yet. Keep climbing and he\'ll notice.'}</p>
   ${b.crowned?'':`<ul class="bossReq">${req.map(([ok,t])=>`<li class="${ok?'ok':''}">${t}</li>`).join('')}</ul>`}
   <button class="rw" data-a="boss"><span><b>${b.crowned?'Open his profile':'Challenge for the crown'}</b><small>${b.crowned?'Ben Boatson · '+LBL:w||'Ready. Winner runs the underground.'}</small></span><span class="cost">›</span></button></div>`};
window.bossOpen=()=>{if(window.person)person(BID)};
})();
