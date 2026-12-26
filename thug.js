// UNDAGROUND · STREET IMAGE (v9.9) — how tough you act, how tough you are, and what happens when people check.
// Image goes up when you act the part. Real goes up when you actually stand on something. The gap between them
// feeds suspicion, and every prop leaves a receipt somebody can find. CAP PATROL finds them for a living.
// Every person, page, block and company here is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LK=o=>Object.assign({},DEFLOOK,o||{});
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const R=window.REQ;
const C=(id,o)=>{CINE[id]=mkScene(Object.assign({greet:false},o))};
const card=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub||''}</p></div>`;
const free=s=>!s.jail&&!s.dead;
Object.assign(ACH,{thug_exp:'Caught in 4K',thug_own:'Owned the act',thug_cert:'Certified',thug_fade:'Good hands',thug_check:'Kept the receipts',thug_act:'Gangster #2',thug_peace:'Peacekeeper'});

// ---------- state ----------
// img: how tough you act · real: what you've stood on · sus: how hard people are looking · rc: receipts out there
const ens=()=>{if(!S)return null;if(!S.thug)S.thug={img:6,real:4,sus:0,hands:12,w:0,l:0,cap:0,claim:null,fraud:0,exp:0,own:0,last:-99,rc:[],told:0};return S.thug};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();ens()};
const real=()=>{const t=ens();if(!t)return 0;return clamp(t.real+(S.gang&&S.set?Math.min(35,S.set.cred*.35):0)+((S.flags&&S.flags.stints)||0)*8,0,100)};
const gap=()=>ens().img-real();
const img=n=>{const t=ens();t.img=clamp(t.img+n,0,100)};
const stand=n=>{const t=ens();t.real=clamp(t.real+n,0,100);if(real()>=70)ach('thug_cert')};
const sus=n=>{const t=ens();t.sus=clamp(t.sus+n,0,100)};
const hands=n=>{const t=ens();t.hands=clamp(t.hands+n,0,100)};
const rc=k=>{const t=ens();if(!t.rc.includes(k))t.rc.push(k)};
const unrc=k=>{const t=ens();t.rc=t.rc.filter(x=>x!==k)};
const fansBy=(a,b)=>{const g=Math.round(a+S.fans*b);add('fans',g);return fmt(Math.abs(g))};
const RCN={prop:'prop money',chain:'chain rental',car:'car rental',extras:'casting call',block:'a block you never lived on',story:'a story that doesn\'t add up',mask:'a live from your mom\'s house',gun:'a prop gun',mug:'a mugshot with the wrong wall',ran:'a doorbell camera'};
const BLOCKS=['Ninth & Marrow','Calloway Courts','the Eastline','Dunmore Ave','Pike Hollow','Verona Terrace'];
function rank(){const t=ens(),r=real(),g=t.img-r;
  if(t.fraud>0)return ['Exposed','The clip is everywhere. Give it time, or give them something real.'];
  if(t.own)return ['In on the joke','Everybody knows it\'s an act. They love the act.'];
  if(g>45)return ['Studio gangster','All of it is props. Somebody is going to check.'];
  if(g>18)return ['Acting tough','The story is ahead of the facts.'];
  if(r>=70)return ['Certified','Nobody needs to ask. Nobody asks.'];
  if(r>=40&&g<-12)return ['Quiet one','You\'ve seen more than you let on.'];
  if(t.img<20&&r<20)return ['Civilian','Nobody thinks you\'re tough. That\'s allowed.'];
  return ['Straight up','What they see is about what they get.']}

// ---------- the cast ----------
const CAPP=LK({body:'f',skin:'#8d5a3c',hair:'bob',hairCol:'#0d0b0a',hat:'trucker',hatCol:'#1d2a44',eyes:'rimless',top:'leather',topCol:'#b89b6a',bottom:'slim',botCol:'#111',shoes:'boots',shoeCol:'#3a2a1a'});
window.CAPLOOK=CAPP;
const PC={
 dealer:LK({body:'f',skin:'#c48b62',hair:'bob',hairCol:'#0d0b0a',top:'suit',topCol:'#0b0b0c',bottom:'skirt',botCol:'#0b0b0c',shoes:'boots'}),
 rental:LK({skin:'#e0b28c',hair:'short',hairCol:'#5a3a20',eyes:'specs',top:'polo',topCol:'#1d4a8a',bottom:'slim',botCol:'#c9b79a',shoes:'runner',shoeCol:'#eee'}),
 tow:LK({skin:'#9a6440',hair:'bald',beard:'full',top:'bomber',topCol:'#d6702a',bottom:'cargo',botCol:'#222',shoes:'boots'}),
 local:LK({skin:'#45291a',hair:'cornrows',top:'tee',topCol:'#e8e6e0',bottom:'sweats',botCol:'#3a3a3d',shoes:'runner',neck:'silver'}),
 local2:LK({skin:'#6e432a',hair:'locsshort',hat:'beanie',hatCol:'#111',top:'hoodie',topCol:'#2e5e2e',bottom:'cargo',botCol:'#0b0b0c',shoes:'hitop'}),
 auntie:LK({body:'f',skin:'#6e432a',hair:'short',hairCol:'#777',top:'polo',topCol:'#8a2a5a',bottom:'flare',botCol:'#333',shoes:'runner'}),
 actor:LK({skin:'#c48b62',hair:'curtain',top:'vtee',topCol:'#e8e6e0',bottom:'slim',botCol:'#111',shoes:'boots'}),
 host:LK({skin:'#6b4a35',hair:'buzz',top:'hoodie',topCol:'#1d1d22',bottom:'cargo',botCol:'#2a2a2a',shoes:'runner',shoeCol:'#ddd'}),
 ghost:LK({skin:'#45291a',hair:'locsback',beard:'full',top:'tee',topCol:'#0b0b0c',bottom:'sweats',botCol:'#555',shoes:'runner',tats:'sleeves',face:'tear'}),
 teach:LK({body:'f',skin:'#a87c5a',hair:'bob',hairCol:'#888',eyes:'specs',top:'blazer',topCol:'#4a6a5a',bottom:'slim',botCol:'#333',shoes:'boots'}),
 cast:LK({body:'f',skin:'#e0b896',hair:'long',hairCol:'#b0301a',eyes:'specs',top:'blazer',topCol:'#e8e6e0',bottom:'slim',botCol:'#111',shoes:'boots'}),
 kid:LK({skin:'#6e432a',hair:'twists',hat:'balaclava',hatCol:'#1a1a1d',top:'hoodie',topCol:'#0b0b0c',bottom:'sweats',botCol:'#333',shoes:'runner'})};
const CREW=[PC.local,PC.local2,LK({skin:'#c48b62',hair:'buzz',top:'puffer',topCol:'#5d0a12',bottom:'cargo',botCol:'#111',shoes:'skate'})];
// fades: name, how good they are, what it's worth
const OPPN=[
 {n:'Loud Marcus',d:'All mouth. Has never finished a sentence or a fight.',v:0,r:4,look:LK({skin:'#9a6440',hair:'curtain',top:'jersey',topCol:'#b0001a',bottom:'sweats',botCol:'#ddd',shoes:'runner'})},
 {n:'Tez from the barbershop',d:'Polite. Wide shoulders. Took his rings off already.',v:1,r:8,look:LK({skin:'#6e432a',hair:'buzz',top:'tank',topCol:'#0b0b0c',bottom:'cargo',botCol:'#222',shoes:'hitop',tats:'forearms'})},
 {n:'A rival\'s bodyguard',d:'Six foot five. Off the clock and bored.',v:2,r:13,look:LK({skin:'#45291a',hair:'bald',beard:'full',top:'tee',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c',shoes:'boots'})},
 {n:'Golden Gloves Ray',d:'Three regional belts. Says "no hard feelings" before, not after.',v:3,r:20,look:LK({skin:'#8a5a38',hair:'cornrows',top:'none',bottom:'sweats',botCol:'#8a0f1a',shoes:'runner',tats:'sleeves'})}];

// ---------- CAP PATROL's show: a desk, a ring light and a folder with your name on it ----------
const MASK={hat:'balaclava',hatCol:'#0b0b0c',eyes:'none'},SUIT={top:'suit',topCol:'#1a1d26',bottom:'slim',botCol:'#1a1d26',hat:'none'};
const capShow=(lines,end,o)=>(s,c)=>({scene:'streamroom',opts:{label:'CAP PATROL · LIVE',npcs:[{look:CAPP,mode:'talk'}]},music:'dark',fx:'vhs',shots:m=>{const L=lines(s,c),n=m.N&&m.N[0]?m.N[0].p:[0,0,-.12],X=n[0],Y=n[1],Z=n[2];return [
  {a:[X+.5,Y+1.55,Z+2.5],b:[X+.2,Y+1.5,Z+1.95],la:[X,Y+1.35,Z],d:3,line:L[0],sfx:'whoosh',card:c&&c.card||''},
  {a:[X-.35,Y+1.62,Z+1.5],b:[X-.15,Y+1.64,Z+1.12],la:[X,Y+1.6,Z],d:3.4,line:L[1],sfx:'riser'},
  {a:[X+.3,Y+1.6,Z+1.3],b:[X+.1,Y+1.62,Z+.95],la:[X,Y+1.6,Z],d:3,line:L[2]||'',on:()=>G3.mood&&G3.mood(0,'happy')},
  ...(end?[{a:[X,Y+1.5,Z+1.9],b:[X,Y+1.52,Z+1.6],la:[X,Y+1.45,Z],d:2.8,line:'',card:end(s,c),sfx:'impact',flash:1}]:[])]}});
const GOT=t=>()=>card('Caught in 4K','EXPOSED',t);

// ---------- how you get exposed ----------
// c: is this one possible · cine · t · x: what happened · own: a way out only this one has
const EXP={
 prop:{c:t=>t.rc.includes('prop'),t:'For motion picture use only',x:()=>'<p>You tried to pay a dealer with the wrong stack. She held a bill up to the light and read it out loud: <b>"For motion picture use only."</b> Eleven people were filming.</p>',
  own:['Tip her with real money',s=>{const k=Math.min(s.money,2000);s.money-=k;add('mood',2);return own(`You laughed first, tipped her ${usd(k)} in real cash and said "that one's for the art department." The clip turned in your favor by morning.`)}]},
 chain:{c:t=>t.rc.includes('chain'),t:'Three days late',x:()=>'<p>A man in a polo shirt walked up while you were filming and asked for the chain back. It was <b>three days late</b>. He had the paperwork. He also had a late fee.</p>',
  own:['Buy the chain on the spot',s=>{s.money-=25000;s.jewels.length<99&&s.jewels.push('owned'+s.months);add('clout',6);unrc('chain');ens().sus=30;img(-8);return 'You paid him in full on camera. "Now it\'s mine." It was the best $25,000 you ever panicked into spending. Most people let it go.'},{ok:s=>s.money>=25000,t:usd(25000)}]},
 car:{c:t=>t.rc.includes('car'),t:'That\'s a rental',x:()=>'<p>You were leaning on the car, mid-sentence, when a tow driver backed up to it. The video has your whole speech about ownership <b>and</b> the beeping.</p>',
  own:['Help him hook it up',()=>own('You held the chain for him, dead serious, and waved as your car left. "Everything\'s a rental, bro. Think about it." People have it on shirts.')]},
 block:{c:t=>t.rc.includes('block'),t:'Not from there',x:()=>`<p>You've been claiming <b>${esc(ens().claim||'the Eastline')}</b>. Tonight the actual people from there found you at a gas station. One question: <i>"What's the name of the corner store?"</i></p>`,
  own:['Say you moved in fourth grade',s=>{if(chance(.3)){sus(-40);return 'Somebody\'s cousin swore they remembered a kid with your haircut. It wasn\'t you. You\'ll never correct them.'}return fallout(8,.08,8,'Fourth grade was the year the whole block flooded and nobody lived there. Everybody knows that. Everybody except you.')}]},
 extras:{c:t=>t.rc.includes('extras'),t:'Shout out to my agency',x:()=>'<p>One of the "goons" from your video booked a toothpaste commercial. In the interview he thanked his mom, his acting coach and <b>"that rapper who paid us $75 to look mad."</b></p>',
  own:['Post his headshot and congratulate him',()=>own('"Proud of my guy. Best scowl in the business." He cried. The internet decided you\'re the nicest fake gangster alive.')]},
 story:{c:t=>t.rc.includes('story'),t:'The timeline',x:()=>'<p>CAP PATROL put your war story next to a calendar. The night you said you were "outside with it," you were <b>third place in a county spelling bee</b>. There is a photo. There is a ribbon.</p>',
  own:['Spell the word you lost on',()=>own('"R-E-N-A-I-S-S-A-N-C-E." You went live, got it right this time and dropped the mic. Four million views and not one of them was mad.')]},
 mask:{c:t=>t.rc.includes('mask')&&!S.flags.momGone,t:'Mom joined the live',x:()=>'<p>Ski mask on, lights off, 9,000 people watching you talk crazy. Then the door opened. <b>"Baby, your plate is getting cold. And take that thing off your face, you know you get rashes."</b></p>',
  own:['Eat dinner on live',()=>{add('mood',8);return own('You took off the mask and ate. Mac and cheese. Your mom answered questions for two hours. She has a bigger fan base than you now.')}]},
 gun:{c:t=>MAT()&&t.rc.includes('gun'),t:'It squirts',x:()=>'<p>Police saw your live and pulled you over with six cars. An officer picked up the piece, looked at it, and squeezed. <b>Water.</b> The body camera footage is public record.</p>',
  own:['Let them post the whole video',()=>{add('heat',-25);return own('No charges, no case and the funniest traffic stop in the history of the city. Even the officers asked for a picture.')}]},
 mug:{c:t=>MAT()&&t.rc.includes('mug'),t:'Wrong wall',x:()=>'<p>The county jail\'s official account replied to your mugshot: <b>"We have no record of this person. Also, our wall is blue."</b> It has more likes than any song you\'ve released.</p>',
  own:['Ask the jail to follow you back',()=>own('They did. You two have a bit going now. It\'s your most stable relationship.')]},
 ran:{c:t=>t.rc.includes('ran'),t:'Doorbell camera',x:()=>'<p>A doorbell camera caught you running from "the opps." It zooms out. It was <b>one goose</b>. You dropped a shoe. You did not go back for the shoe.</p>',
  own:['Sell the shoe',()=>{const k=ri(900,5200);S.money+=k;return own(`You auctioned the other one. ${usd(k)}, to a person whose profile picture is the goose.`)}]},
 year:{c:()=>true,t:'The yearbook',x:()=>`<p>Somebody from high school found the yearbook. Page 41. <b>${esc(S.name)}</b>: drama club president, two years of recorder, voted <b>"Most Likely to Apologize."</b></p>`,
  own:['Repost it yourself',()=>own('You made it your profile picture everywhere. Drama club kids have adopted you. They are loud, loyal and they buy vinyl.')]}
};
const expPick=()=>{const t=ens(),l=Object.keys(EXP).filter(k=>k!=='year'&&EXP[k].c(t));return l.length?pk(l):'year'};
const yearCard=()=>`<div class="thYear"><i>41</i><div class="thPic">${esc((S.name||'?')[0])}</div><b>${esc(S.name)}</b><span>Drama Club, President</span><span>Recorder Ensemble</span><em>"Most Likely to Apologize"</em></div>`;

C('thug_prop',{scene:'casino',opts:{label:'High table · 1 AM',npcs:[{look:PC.dealer,mode:'talk'},{look:CREW[0],mode:'idle'}]},music:'nite',sfx:'cash',lines:()=>['You drop ten thousand on the table like it\'s nothing.','Dealer: "Sir. This says \'for motion picture use only.\'"','You can hear people taking their phones out.','Dealer: "They all say it, sir."'],end:GOT('for motion picture use only')});
C('thug_chain',{scene:'street',opts:{label:'Your own video shoot',npcs:[{look:PC.rental,mode:'talk'},{look:CREW[1],mode:'idle'}]},music:'dark',lines:()=>['Cameras rolling. Chain out. Then somebody taps your shoulder.','Man in a polo: "Hi! So this was due back Tuesday?"','Nobody yells cut.','Man in a polo: "There is also a late fee."'],end:GOT('rented by the day')});
C('thug_car',{scene:'street',opts:()=>({label:'Parking lot',carCol:'#8a0f1a',npcs:[{look:PC.tow,mode:'talk'}]}),music:'dark',lines:()=>['"I own everything you see in this frame." Beep. Beep. Beep.','Tow driver: "This the one from the airport rental? Yeah. That\'s the one."','You keep talking for four more seconds. It\'s all on video.'],end:GOT('return by noon')});
C('thug_block',{scene:'street',opts:()=>({label:'Gas station · 11 PM',sign:'GAS',npcs:[{look:PC.local,mode:'talk'},{look:PC.local2,mode:'idle'},{look:PC.auntie,mode:'idle'}]}),music:'dark',fx:'red',lines:()=>[`Three people from ${ens().claim||'the Eastline'} walk up. One of them is somebody's aunt.`,'"You from the block? Cool. What\'s the corner store called?"','You say "the corner store." It\'s quiet for a long time.','"Been there forty years, baby. Never seen you once."'],end:GOT('not from there')});
C('thug_extras',{scene:'photo',opts:{label:'Toothpaste commercial · behind the scenes',npcs:[{look:PC.actor,mode:'talk'}]},music:'calm',lines:()=>['You know this guy. He was menacing in your last video.','Your "goon": "I trained four years for this. Shout out to my agency."','He smiles. It\'s a great smile. That\'s the problem.'],end:GOT('$75 a scowl')});
CINE.thug_story=capShow(()=>['Cap Patrol: "Good evening, detectives. Tonight, a calendar."','Cap Patrol: "He says he was outside that night. He was. Outside a spelling bee."','Cap Patrol: "Third place. I\'m proud of him, honestly."'],GOT('third place'));
C('thug_mask',{scene:'bedroom',opts:s=>({fit:MASK,label:'LIVE · 9,204 watching',npcs:[{look:LK(NPC.mom),mode:'talk'}]}),music:'dark',fx:'vhs',lines:()=>['Ski mask. Red light. You\'re saying things a person says in a ski mask.','Mom: "Baby, your plate is getting cold."','You reach for the laptop. You miss.','Mom: "Tell your little friends I said hi."'],end:GOT('dinner is at seven')});
C('thug_gun',{scene:'street',opts:()=>({police:true,label:'Traffic stop',carCol:carCol(),npcs:[{look:LK(NPC.cop),mode:'talk',p:[.6,0,1.3]},{look:LK(NPC.cop),mode:'idle',p:[-1.2,0,1.8]}]}),music:null,fx:'red',sfx:'siren',lines:()=>['Six cars. One spotlight. Hands on the hood.','Officer: "Sergeant? You\'re gonna want to see this. It squirts."','Somebody laughs. Then everybody laughs.'],end:GOT('ages 6 and up')});
C('thug_mug',{scene:'office',opts:{label:'County jail · social media office',npcs:[{look:PC.cast,mode:'sittalk'}]},music:'calm',lines:()=>['Somewhere, a county employee opens the jail\'s official account.','She types: "We have no record of this person."','She thinks about it. She adds: "Also, our wall is blue."'],end:GOT('no record of this person')});
CINE.thug_ran=()=>({scene:'street',opts:{label:'Doorbell camera · 11:48 PM',goose:1},music:'rage',fx:'vhs',shots:()=>[
  {a:[1.7,2.3,5.2],b:[1.5,2.2,4.9],la:[0,1,-2.6],lb:[0,1,-1.4],d:3.4,line:'You come around the corner at full speed, screaming.',sfx:'whoosh'},
  {a:[1,.5,-.9],b:[.95,.55,-1.2],la:[.3,.75,-7],lb:[.35,.6,-4],d:2.5,line:'There are no opps. There is a goose.',sfx:'impact'},
  {a:[1.7,2.3,5.2],b:[1.6,2.2,5],la:[0,1,-2.6],d:2.8,line:'',card:card('Caught in 4K','EXPOSED','one goose'),sfx:'impact',flash:1}]});
C('thug_year',{scene:'office',opts:{label:'Your old school · front desk',npcs:[{look:PC.teach,mode:'talk'}]},music:'calm',lines:()=>['Your old drama teacher found a box in the storage closet.','Ms. Alder: "Oh, he was wonderful. He cried at every curtain call."','She\'s so happy to help. That\'s the worst part.'],end:yearCard});
C('thug_court',{scene:'court',opts:{fit:SUIT,npcs:[{look:LK(NPC.judge),mode:'sittalk'},{look:LK(NPC.lawyer),mode:'talk'}]},music:'dark',speaker:1,lines:()=>['Your lawyer stands up with a folder and an apology in their eyes.','Your lawyer: "Your Honor, my client did four years of musical theater."','They play the tape. All of it. The judge taps along.'],end:GOT('for the defense')});

// what an exposure costs: how long you're the joke, share of fans gone, rep gone
function fallout(m,f,r,msg){const t=ens();t.fraud=Math.max(t.fraud,m);t.own=0;const n=fansBy(0,-f);add('rep',-r);add('hype',10);add('mood',-6);t.sus=25;t.img=Math.round(t.img*.55);return `${msg} You lost <b>${n}</b> fans. You're a joke for a while.`}
// saying it first: the cheap way out
function own(msg){const t=ens();t.own=1;t.fraud=0;t.sus=0;t.img=Math.min(t.img,18);t.rc=[];add('hype',12);add('mood',4);add('rep',-2);const n=fansBy(200,.02);ach('thug_own');log('You stopped pretending. It went over better than pretending did.','good');return `${msg} <b>+${n}</b> fans.`}
function expEv(k){const E=EXP[k];return {id:'thug_x_'+k,rare:0,cine:'thug_'+k,t:E.t,x:E.x,ch:[
  ...(E.own?[E.own]:[]),
  ...(MAT()?[['Fight the person who posted it',s=>{const t=ens(),w=chance(clamp(.3+t.hands/150+(s.health-60)/300,.08,.9));cine('scrap',{k:w?'win':'lose',n:3,l0:'"You wanna see if it\'s fake?"',l1:w?'Fake story. Real hands. The comments don\'t know what to do.':'Now there are two clips.',_t:1});add('heat',10);
     if(w){t.w++;hands(3);stand(14);add('rep',5);unrc(k);t.sus=20;t.fraud=2;return 'You were lying about the story. You weren\'t lying about the hands. People are confused, and a little impressed.'}t.l++;add('health',-18);unrc(k);return fallout(9,.1,10,'You got folded in front of the same camera. Now there\'s a remix.')}]]:[]),
  ['Double down',s=>{const t=ens();unrc(k);if(chance(clamp(.2+real()/220+s.clout/500,.1,.65))){t.sus=55;add('rep',-2);img(4);return 'You said it was edited, it was a setup and it was somebody else. You said it so many times that half of them gave up. The other half got a new folder.'}return fallout(9,.12,12,'"It\'s a deepfake." It was not a deepfake. Now your denial has its own remix.')}],
  ['Say nothing and wait it out',()=>{unrc(k);return fallout(6,.07,7,'No post, no statement. The silence got its own video essay.')}]]}}
function expose(k){const t=ens();t.exp++;t.last=S.months;ach('thug_exp');window.cancelAdd&&cancelAdd(5);log(`You got exposed: <b>${EXP[k].t}</b>.`,'bad');fireEvent(expEv(k));if(t.exp>=3&&!S.flags.thugMovie){S.flags.thugMovie=1;fireEvent(MOVIE)}}

// ---------- everyday events ----------
C('thug_press',{scene:'street',opts:()=>({label:'Corner · midnight',sign:'OPEN LATE',npcs:[{look:CREW[0],mode:'talk'},{look:CREW[1],mode:'idle'},{look:CREW[2],mode:'idle'}]}),music:'dark',fx:'red',sfx:'heart',lines:()=>['Three of them, spread out across the sidewalk. That\'s never by accident.','"Aye. Where you from?"','There are a lot of wrong answers.']});
CINE.thug_doubt=capShow((s,c)=>[`Cap Patrol: "Tonight's file: ${s.stage}."`,`Cap Patrol: "I have questions about ${c&&c.w||'the timeline'}."`,'Cap Patrol: "Not saying it\'s cap. I\'m saying I bought a corkboard."']);
C('thug_ghost',{scene:'studio',opts:{label:'Your session · uninvited guest',npcs:[{look:PC.ghost,mode:'talk'}]},music:'dark',lines:()=>['Nobody knows how he got past the front desk.','"I just did nine years. You been rapping about my nine years."','He isn\'t loud. He doesn\'t need to be.','"So. Tell me how it ends."']});
C('thug_pod',{scene:'photo',opts:{label:'No Script · podcast',npcs:[{look:PC.host,mode:'talk'}]},music:'calm',lines:()=>['Two mics, two chairs, a host who does his homework.','Host: "You mention the streets on every song. Which street?"','He lets the silence sit there. He\'s good at this.']});
C('thug_kid',{scene:'office',opts:{label:'Principal\'s office',npcs:[{look:PC.kid,mode:'talk',s:.8},{look:PC.teach,mode:'idle'}]},music:'calm',lines:()=>['A middle school called. A real one.','Kid in a ski mask: "But you do it."','He\'s eleven. The mask is on backwards.']});
C('thug_rec',{scene:'street',opts:()=>({label:ens().claim||'The block',npcs:[{look:PC.auntie,mode:'talk'},{look:Object.assign({},PC.kid,{hat:'none'}),mode:'hype',s:.8}]}),music:'calm',lines:()=>['She runs the rec center. The roof has been leaking since spring.','"You say our name in every song. Come say it to these kids."','They all know your ad-libs.']});
C('thug_cast',{scene:'office',opts:{label:'Casting office',npcs:[{look:PC.cast,mode:'talk'}]},music:'nite',lines:()=>['A casting director watched all of your interviews in one night.','Casting director: "I don\'t care if it\'s real. It\'s the best performance I\'ve seen all year."','She slides you a script. You\'re "Gangster #2."']});
C('thug_know',{scene:'street',opts:()=>({label:'Gas station · 3 AM',sign:'GAS 24H',npcs:[{look:LK(NPC.robber),mode:'talk'},{look:LK(NPC.robber),mode:'idle'}]}),music:'dark',fx:'red',sfx:'heart',lines:()=>['Two guys in ski masks step out of a car with no plates.','"Chain. Now... wait. Hold on. Is that—"','They look at each other.','"Our bad, big bro. Love the music."']});
C('thug_hold',{scene:'street',opts:()=>({label:`${S.set?S.set.name:'The block'} · back gate`,npcs:[{look:LK(S.set?S.set.ol:{}),mode:'talk'}]}),music:'dark',lines:()=>['A gym bag. Zipped. Heavier than it looks.',`${S.set?S.set.og:'The OG'}: "Hold this till morning. Don't open it."`,'He\'s watching your face more than your hands.']});
C('thug_truce',{scene:'stage',opts:s=>({size:'club',screen:'SOUNDCHECK',label:'Backstage, both sides',npcs:[{look:LK(S.set?S.set.hl:PC.local),mode:'argue',p:[1.1,1,.5]},{look:LK(S.set?S.set.pl:PC.local2),mode:'argue',p:[-1.1,1,.5]}]}),music:'dark',lines:()=>['Same show. Same hallway. Two sets that don\'t share a hallway.',`"Who booked this?"`,'Forty people are waiting on what you do next.']});
C('thug_ran2',{scene:'street',opts:()=>({label:'Outside the venue',npcs:[{look:CREW[2],mode:'hype'},{look:PC.kid,mode:'idle'}]}),music:'rage',lines:()=>['He\'s been yelling at your car since it parked.','"You ain\'t built like that! Get out the car! He ain\'t built like that!"','The whole line outside the venue turned around.']});

const FANTALK=['the timeline','the chain','the "crew"','that accent','the block you keep naming','the scar'];
const EVS=[
{id:'thug_press',w:4,cd:6,c:s=>free(s)&&s.fans>1500&&ens().img>=22,cine:'thug_press',t:'Where you from?',
 x:()=>`<p>Three people you don't know want to know where you're from. They've heard the songs.${ens().claim?` You've been saying <b>${esc(ens().claim)}</b>.`:''}</p>`,
 ch:[['Tell the truth',s=>{const t=ens();if(t.claim&&t.rc.includes('block')){sus(18);return `You named your real street. One of them tilted his head. "Thought you was from ${esc(t.claim)}." It's already in a group chat.`}stand(4);add('rep',2);return 'You told them, looked them in the eye and kept it short. "Respect." They wanted a picture.'}],
     ['Hold eye contact and say nothing',s=>{stareDown();return ''}],
     ['Say your set',()=>{S.set.cred+=8;stand(5);add('heat',4);return 'They nodded slowly. One of them knew a name you knew. That was enough.'},{ok:s=>!!(s.gang&&s.set),t:'to actually be in a set'}],
     ['Run',s=>{rc('ran');sus(14);add('health',2);add('mood',-3);return 'You ran. You ran well. Somewhere on that street, a doorbell lit up.'}]]},
{id:'thug_doubt',w:7,cd:5,c:s=>free(s)&&s.fans>800&&ens().sus>=30&&ens().fraud<=0,pre:()=>({w:pk(ens().rc.length?ens().rc.map(k=>RCN[k]):FANTALK)}),cine:'thug_doubt',t:'CAP PATROL opened a file',
 x:(s,c)=>`<p><b>CAP PATROL</b>, the page that checks rappers for a living, put your name on the corkboard. Tonight's question is about <b>${esc(c.w)}</b>.</p>`,
 ch:[['Invite her to your session',s=>{if(gap()>25){sus(20);return 'She came. She was very nice. She photographed everything.'}sus(-40);stand(3);add('rep',4);return 'She spent a whole day with you and found nothing to check. "Boring. Honest. I hate it here." File closed.'}],
     ['Clap back on live',s=>{add('hype',8);sus(12);return 'You talked for forty minutes. She needed about nine seconds of it.'}],
     ['Delete some old posts',s=>{if(chance(.55)){sus(-18);return 'Gone before anyone noticed. Probably.'}sus(16);return 'She had screenshots. She\'s had screenshots since March.'}],
     ['Ignore it',()=>{sus(5);return 'You didn\'t respond. She said "noted" and wrote it on a sticky note.'}]]},
{id:'thug_heckle',w:3,cd:8,c:s=>free(s)&&s.fans>3000&&ens().img>=25,cine:'thug_ran2',t:'"You ain\'t built like that"',
 x:()=>'<p>A guy outside the venue has been telling the whole line that you\'re not built like that. He wants you to come prove it. So does the line.</p>',
 ch:[['Get out of the car',()=>{fadeNow(OPPN[ri(0,1)],'Outside the venue');return ''}],
     ['Buy him a front-row ticket',s=>{s.money-=Math.min(s.money,150);add('rep',5);stand(3);return 'He cried during the third song. He\'s been defending you online ever since, and he is exactly as loud about it.'}],
     ['Send security',s=>{add('rep',-4);sus(10);return '"SEE? SEE?" He yelled it all the way down the block. The line laughed. With him.'}]]},
{id:'thug_ghost',w:3,once:1,c:s=>free(s)&&s.fans>6000&&(ens().cap===2||ens().rc.includes('story')),cine:'thug_ghost',t:'Somebody else\'s life',
 x:()=>'<p>His name is <b>Deacon</b>. He just came home from nine years. Your last few songs are about things that happened to <b>him</b>. A cousin played them for him over the phone.</p>',
 ch:[['Give him the credit and the money',s=>{const k=Math.max(2500,Math.round(s.money*.12));s.money-=Math.min(s.money,k);stand(12);unrc('story');sus(-30);add('rep',8);return `You wrote him a check for ${usd(k)} and put his name in the credits. "That's all I wanted. Somebody to say it was me." He comes by the studio sometimes now.`}],
     ['Ask him to tell it on a song',s=>{const g=makeSong({t:'NINE YEARS',feat:'Deacon'});g.q=clamp(g.q+14,1,99);stand(8);unrc('story');add('rep',6);return `He'd never been in a booth. He did it in one take. "${g.t}" is in your vault, and nobody in the room talked for a while after.`},R.skill(35)],
     ['Say it\'s a coincidence',s=>{sus(35);add('rep',-6);return '"Okay." He said it very calmly. Then he did four interviews.'}]]},
{id:'thug_pod',w:3,cd:14,c:s=>free(s)&&s.fans>8000&&ens().img>=20,cine:'thug_pod',t:'"Which street?"',
 x:()=>'<p>The podcast was going fine. Then the host asked which street, exactly. The cameras are still rolling.</p>',
 ch:[['Tell a real story',s=>{stand(5);add('rep',5);fansBy(300,.015);return 'It wasn\'t a tough story. It was about the bus, and your mom\'s shoes, and the winter with no heat. It\'s the most replayed clip they\'ve ever had.'},{ok:s=>real()>=20||gap()<15,t:'to have been mostly straight with people'}],
     ['Make something up',()=>{img(10);rc('story');add('hype',8);sus(8);return 'It had a chase, a betrayal and a boat. The host said "a boat?" You said "a boat." It\'s out there now.'}],
     ['Walk out',s=>{add('hype',10);add('rep',-3);sus(12);return 'You took the mic with you by accident. You had to come back in to return it.'}]]},
{id:'thug_kid',w:2,once:1,c:s=>free(s)&&s.fans>15000&&ens().img>=40,cine:'thug_kid',t:'He\'s copying you',
 x:()=>'<p>An eleven-year-old got suspended for showing up to school in a ski mask and telling the lunch lady he was "with that." He says he learned it from you.</p>',
 ch:[['Go talk to him yourself',s=>{img(-12);stand(8);add('rep',6);add('mood',6);return 'You told him which parts are real and which parts are a costume. He asked if you were scared when you were eleven. You said yes. He took the mask off.'}],
     ['Send a signed poster',()=>{add('clout',1);return 'He got suspended again. For the poster.'}],
     ['Say you\'re not a role model',()=>{add('rep',-3);window.cancelAdd&&cancelAdd(6);return 'It\'s true. It also played badly on the six o\'clock news.'}]]},
{id:'thug_rec',w:5,once:1,c:s=>free(s)&&s.fans>4000&&!!ens().claim,cine:'thug_rec',t:'Say it to these kids',
 x:()=>`<p>You've been claiming <b>${esc(ens().claim)}</b>. The woman who runs the rec center there has a question. Not "are you from here." Just: "Are you going to help?"</p>`,
 ch:[['Fix the roof',s=>{s.money-=12000;stand(18);unrc('block');sus(-35);add('rep',10);return `New roof, new floor, a small studio in the back. An old man on the corner looked you over and said, "He's from here." It isn't true. It is now.`},R.money(12000)],
     ['Teach a class every week',s=>{stand(12);unrc('block');sus(-20);add('mood',6);return 'Tuesdays at four. You were nervous for the first one. Nobody there asks where you\'re from anymore.'},R.energy(1)],
     ['Send a shoutout',()=>{sus(14);add('rep',-4);return 'She posted the voice memo with the sound of the leak behind it.'}]]},
{id:'thug_cast',w:3,cd:18,c:s=>free(s)&&s.fans>10000&&gap()>22&&(ens().exp>0||ens().img>55),cine:'thug_cast',t:'Gangster #2',
 x:()=>'<p>A casting director thinks you\'re faking all of it. She means that as a compliment. She has a part.</p>',
 ch:[['Take the part',s=>{const k=Math.round(8000+s.fans*.05);s.money+=k;add('clout',9);sus(16);ach('thug_act');s.flags.thugActs=(s.flags.thugActs||0)+1;return `${usd(k)} for two days and one line: "He ain't coming back." You nailed it. The credits say "Gangster #2," and the internet has read the credits.`}],
     ['Say it isn\'t acting',()=>{sus(8);add('hype',4);return '"See, that. Do exactly that." She\'s still emailing.'}],
     ['Ask for an honest role',s=>{add('clout',12);add('rep',3);img(-10);return 'You played a bus driver who misses his daughter. Eleven minutes on screen. People who never heard your music know your face.'},R.clout(35)]]},
{id:'thug_know',w:3,cd:16,c:s=>MAT()&&free(s)&&real()>=60,cine:'thug_know',t:'They know better',
 x:()=>'<p>Two guys in ski masks tried to rob you. Then they saw who it was, apologized and asked if the album was still coming in the fall.</p>',
 ch:[['Let them go',()=>{stand(3);add('rep',4);return '"Get home safe." They said it. To you.'}],
     ['Give them studio jobs',s=>{add('rep',6);add('heat',-3);s.flags.maskJobs=1;return 'They run your door now. Nobody has tried anything since. They also give really good notes on mixes.'}]]},
{id:'thug_hold',w:3,cd:12,c:s=>MAT()&&free(s)&&s.gang&&!!s.set,cine:'thug_hold',t:'Hold this till morning',
 x:()=>`<p><b>${esc(S.set.og)}</b> handed you a gym bag and told you not to open it. It's not a question. It's a test.</p>`,
 ch:[['Hold it. Don\'t open it',s=>{if(chance(.16+s.heat/500)){if(!s.caseQ)s.caseQ={c:'possession',sev:2,m:s.months+2};add('heat',14);s.set.cred+=12;stand(8);return 'Headlights at 4 AM, and not the ones you were waiting for. You didn\'t say whose bag it was. You have a court date, and the whole set knows why.'}s.set.cred+=10;stand(7);add('heat',5);return 'He picked it up at sunrise. He unzipped it in front of you: four bricks. Actual bricks, from a wall. "Good," he said.'}],
     ['Look inside',s=>{s.set.loyal=clamp(s.set.loyal-12,0,100);return 'Four bricks. Actual bricks, from a wall. One had a note taped to it: "I knew you would."'}],
     ['Tell him no',s=>{s.set.loyal=clamp(s.set.loyal-8,0,100);stand(4);return 'You looked him in the eye and said you had too much to lose. He was quiet a long time. "First smart thing anybody said to me this year."'}]]},
{id:'thug_truce',w:4,cd:20,c:s=>MAT()&&free(s)&&s.gang&&!!s.set&&s.set.war>0,cine:'thug_truce',t:'Same hallway',
 x:()=>`<p>The promoter booked <b>${esc(S.set.name)}</b> and <b>${esc(S.set.opp)}</b> on the same night. Both sides are in one hallway and everybody has gone quiet.</p>`,
 ch:[['Stand in the middle and end it',s=>{s.set.war=0;stand(12);s.set.cred+=12;add('rep',12);ach('thug_peace');return 'You didn\'t raise your voice. You named the people both sides had buried. All of them. Then you put your hand out, and after the longest minute of your life, somebody took it.'},{ok:()=>real()>=45,t:'45 real'}],
     ['Swing first',s=>{cine('scrap',{k:'brawl',n:4,looks:[LK(s.set.pl)].concat(CREW),lb:'The hallway',sc:'club',_t:1});s.set.cred+=8;stand(6);add('health',-14);add('heat',18);s.set.war+=2;return 'It took nine security guards and a fire extinguisher. Nobody performed. The war got longer.'}],
     ['Leave through the kitchen',s=>{s.set.loyal=clamp(s.set.loyal-10,0,100);sus(8);return 'The line cooks didn\'t say anything. One of them held the door.'}]]},
{id:'thug_setmad',w:4,cd:12,c:s=>MAT()&&free(s)&&s.gang&&!!s.set&&ens().img>70&&s.set.cred<30,cine:'set_block',t:'You talk too much',
 x:()=>`<p>The homies heard the podcast. And the song. And the other song. <b>${esc(S.set.homie)}</b> says you're telling stories that aren't yours, with details that aren't safe.</p>`,
 ch:[['Take the songs down',s=>{img(-14);s.set.loyal=clamp(s.set.loyal+10,0,100);sus(-10);add('fans',-Math.round(s.fans*.01));return 'You pulled two songs and an interview. Nobody said thank you. Somebody saved you a seat.'}],
     ['Say it\'s just music',s=>{s.set.loyal=clamp(s.set.loyal-18,0,100);return '"It\'s just music till somebody play it in court." He left before you could answer.'}],
     ['Earn it for real',s=>{s.set.cred+=6;stand(6);add('health',-10);add('heat',6);return 'You spent three weekends doing exactly what you\'d been rapping about. You don\'t rap about it anymore.'}]]}
];
SHOW_EVENTS.push({id:'thug_bill',t:'Something on the stage',c:()=>ens()&&ens().fraud>0,x:()=>'Somebody threw a stack of prop money at you mid-song. Then somebody else did. They came prepared.',ch:[
  ['Sign one and throw it back',s=>{const t=ens();t.fraud=Math.max(0,t.fraud-3);add('rep',4);add('hype',6);return 'The room lost it. A signed prop hundred is going for real hundreds online.'}],
  ['Stop the show and lecture them',()=>{add('rep',-5);add('mood',-5);return 'You talked about respect for eleven minutes. Every one of those minutes is on the internet.'}],
  ['Perform like it\'s not happening',()=>{const t=ens();if(S.skill>=50){t.fraud=Math.max(0,t.fraud-2);add('rep',5);return 'By the last song nobody was throwing anything. That\'s the only answer that ever works.'}return 'You slipped on a stack of twenties during the hook. They were not real, but the fall was.'}]]});
EVS.forEach(e=>EVENTS.push(e));

// three exposures in: the other career
const MOVIE={id:'thug_movie',cine:'thug_cast',t:'You\'re a better actor',
 x:()=>'<p>You\'ve been exposed three times. The offer on the table isn\'t for a cameo. It\'s a <b>three-picture deal</b>. The casting director says the fake rapper thing was "the longest character study in history." All you have to do is admit that\'s what it was.</p>',
 ch:[['Sign it. Leave music behind',()=>{endRun('actor');return ''}],
     ['Do both',s=>{s.money+=60000;add('clout',20);add('rep',-6);ach('thug_act');own('');return `${usd(60000)} up front. You play a rapper who fakes everything. The reviews call it "brave." Your mom calls it "about time."`}],
     ['Turn it down',()=>{stand(10);add('rep',8);add('mood',5);return 'You said no to more money than you\'ve ever seen, because the songs are the part that was never fake. Even CAP PATROL posted a heart.'}]]};

// ---------- fades and stare-downs ----------
function stareDown(){enqueue(async()=>{const a=await timingGame('Stare down','Don\'t blink. Tap when the line is in the zone.',2,.9);const won=a>=.5||chance(real()/160);
  if(won){stand(5);img(3);add('rep',4);await popup({tag:'Stare down',title:'They looked away first',text:'<p>Nine seconds. It felt like a semester. The one in front laughed, put a fist out and asked for a picture.</p>',choices:['Continue'],sfx:'good'})}
  else{sus(12);add('rep',-3);await popup({tag:'Stare down',title:'You blinked',text:'<p>Then you said "sorry." Then you said "I mean, what." One of them was recording.</p>',choices:['Continue'],sfx:'bad'})}render();save()})}
function fadeNow(o,lb){enqueue(async()=>{const t=ens();
  const a=await timingGame(`Hands up · ${o.n}`,'Land your punches inside the zone. The middle hits hardest.',3,.85+o.v*.17);
  const w=chance(clamp(.22+t.hands*.0058+(S.health-60)*.003-o.v*.15+a*.46,.04,.96));
  await runCine('scrap',{k:w?'win':'lose',looks:[o.look].concat(CREW),n:3,lb:lb||'Behind the corner store',l0:`${o.n}: "${pk(['No kicking. No crying.','Whenever you\'re ready.','I got work in the morning. Let\'s go.','You sure? You can still leave.'])}"`,l1:w?pk(['He gets up and shakes your hand.','Nobody says anything for a second. Then everybody does.']):pk(['The sky is nice tonight.','You can hear somebody counting.']),_t:1});
  if(w){t.w++;hands(4+o.v);stand(o.r);img(4+o.v);add('rep',3+o.v*2);add('heat',3);add('health',-ri(4,9)-o.v*2);const g=fansBy(60*(o.v+1),.003*(o.v+1));if(t.w>=5)ach('thug_fade');if(t.fraud>0)t.fraud=Math.max(0,t.fraud-2-o.v);
    await popup({tag:'The fade',title:'You won',text:`<p>You beat <b>${o.n}</b> fair, with a crowd around it. That one's real, and there's video.</p><p>Record <b>${t.w}–${t.l}</b> · +${g} fans</p>`,choices:['Continue'],sfx:'good'})}
  else{t.l++;hands(3);stand(Math.round(o.r*.35)+1);add('health',-ri(12,18)-o.v*3);add('mood',-5);add('rep',o.v>=2?1:-3);if(S.health<12)hospital('You took a fade you shouldn\'t have.');
    await popup({tag:'The fade',title:'You lost',text:`<p><b>${o.n}</b> put you down. ${o.v>=2?'Nobody expected you to win. Everybody saw you show up.':'There\'s video. There\'s always video.'}</p><p>Record <b>${t.w}–${t.l}</b>. You showed up, though. That counts for something.</p>`,choices:['Continue'],sfx:'bad'})}
  render();save()})}

// ---------- check somebody else ----------
// every rival has their own amount of cap, and it never changes
const capOf=r=>{let h=7;for(const ch of String(r.id||r.n))h=(h*31+ch.charCodeAt(0))%997;return h%100};
const hint=k=>k>64?'Nobody he names has ever met him.':k>34?'Hard to tell. Some of it checks out.':'Everybody back home vouches.';
function digRows(){return S.rivals.slice().sort((a,b)=>b.fans-a.fans).slice(0,12).map(r=>({t:esc(r.n),d:`${fmt(r.fans)} fans · ${hint(capOf(r)).replace('he names','they name').replace('met him','met them')}`,e:1,cost:500,fn:()=>dig(r)}))}
C('thug_dig',{scene:'street',opts:(s,c)=>({label:'Outside their show',npcs:[{look:LK(c&&c.r&&c.r.look),mode:'argue'}]}),music:'dark',fx:'red',lines:(s,c)=>['You brought a folder. An actual folder.',`${c.r.n}: "${c.ok?'Where did you GET that?':'You got the wrong one.'}"`,c.ok?'You let the crowd read it for themselves.':'It goes quiet in the wrong direction.']});
function dig(r){const k=capOf(r),t=ens(),ok=chance(clamp(k/118+S.rep/500+.06,.05,.93)),n=esc(r.n);
  if(S.rel[r.id])relAdd(r.id,-25);
  if(!ok&&k<35&&MAT()){cine('thug_dig',{r,ok:0});const w=chance(clamp(.25+t.hands/160,.1,.85));cine('scrap',{k:w?'win':'lose',looks:[LK(r.look)].concat(CREW),n:3,lb:'Outside their show',_t:1});if(w){t.w++;stand(8);add('rep',2);return result('Wrong one',`${n} is exactly who they say they are. You found that out up close. You held your own, and they respected it a little.`,'Receipts','impact')}t.l++;add('health',-16);add('rep',-6);sus(10);return result('Wrong one',`${n} is exactly who they say they are. You found that out up close.`,'Receipts','bad')}
  cine('thug_dig',{r,ok:ok?1:0});
  if(ok){const lost=Math.round(r.fans*.18);r.fans=Math.max(100,r.fans-lost);const g=Math.round(Math.min(lost*.35,S.fans*.12+400));add('fans',g);add('hype',10);add('clout',5);add('rep',5);ach('thug_check');
    let x=`${pk(['The mansion was a dentist\'s office on weekends.','The "bodyguards" were two cousins and a gym teacher.','The prison letters were postmarked from a cruise.','The scar washes off.'])} <b>${n}</b> lost ${fmt(lost)} fans overnight. You picked up ${fmt(g)}.`;
    if(gap()>18&&chance(.5)){sus(28);x+=' Then somebody asked the obvious question: "Okay, now check <b>you</b>."'}
    return result('Exposed',x,'Receipts','crowd')}
  add('rep',-5);sus(12);result('That\'s it?',`Your big reveal about <b>${n}</b> was a parking ticket. Now people want to see <b>your</b> folder.`,'Receipts','bad')}

// ---------- the menu ----------
const act=(o)=>Object.assign({e:1},o);
function story(){const l=pk([['the night on the roof','Four floors, no shoes, a duffel bag. You added the helicopter in the second telling.'],['the summer you were "gone"','You said you were locked up. You were at your aunt\'s. She has a pool.'],['the scar','It\'s from a rollerblade. You said it\'s from "a situation."'],['the one with the boat','There has never been a boat.']]);return l}
C('thug_flex',{scene:'photo',opts:(s,c)=>({label:'"Candid" shoot',pm:'pose',fit:c&&c.fit,rain$:c&&c.rain}),music:'rage',sfx:'flash',lines:(s,c)=>[c&&c.a||'You practice the face in the mirror first.','',c&&c.b||'Forty takes. You post the one where you look like you didn\'t try.']});
C('thug_vid',{scene:'street',opts:(s,c)=>({label:c&&c.lb||'Video shoot',carCol:c&&c.car||carCol(),npcs:CREW.map((l,i)=>({look:l,mode:i?'hype':'talk'}))}),music:'rage',fx:'vhs',lines:(s,c)=>[c&&c.a||'Everybody look mad. Madder. You in the back, stop smiling.',`${c&&c.q||'Extra: "Do we get lunch?"'}`,c&&c.b||'On camera, it looks like an army.']});
C('thug_gym',{scene:'gym',opts:{label:'Boxing gym · 6 AM',pm:'idle',npcs:[{look:OPPN[3].look,mode:'talk'}]},music:'rage',lines:()=>['Six in the morning. The heavy bag does not care who you are.','Coach Ray: "Hands up. Up. That\'s your ear. Your hands go in front of your face."','You can\'t lift your arms on the drive home.']});
const LYR=[['Keep it honest','Rap about what you know. No image, no risk.'],['Talk tough','Every release: image and hype up. A little suspicion.'],['Cap in every bar','Every release: big image, big hype. People will check.']];
function rowsFor(){const t=ens(),m=MAT(),r=real(),rows=[],soft=t.own;
  const fake=(o)=>act(Object.assign({},o,{fn:()=>{const f=o.f||1;if(t.own){t.own=0;log('You put the mask back on. Some people sighed.','bad')}img(o.i);if(o.k)rc(o.k);sus(o.s||4);add('hype',o.h||4);const g=fansBy(o.fb||40,.004*f);o.after&&o.after();if(o.cine)cine(o.cine,o.cc||{});result(o.t2||o.t,`<p>${o.x}</p><p class="desc">Image +${o.i} · +${g} fans${o.k?` · loose end: ${RCN[o.k]}`:''}</p>`,'Street image','impact')}}));
  rows.push({sec:'Act tough'},
   fake({t:'Post with stacks of prop money',d:'$40 of paper that photographs like $40,000.',cost:40,i:7,k:'prop',cine:'thug_flex',cc:{rain:70,a:'Forty dollars of prop money. You fan it out. You fan it out again.',b:'You post it with no caption. That\'s how they know.'},x:'The comments are money bags and question marks, mostly money bags.'}),
   fake({t:'Rent a chain for the weekend',d:'It has to be back Tuesday.',cost:600,i:8,k:'chain',f:1.4,cine:'thug_flex',cc:{fit:{neck:'cuban'},a:'It\'s so heavy. You sign for it. You initial the damage waiver.',b:'It catches the light like it knows it\'s being rented.'},x:'Three jewelry pages asked who made it. You said "family."'}),
   fake({t:'Rent a car and say it\'s yours',d:'Airport counter. Full tank or they charge you.',cost:1500,i:9,k:'car',f:1.6,cine:'thug_vid',cc:{lb:'Airport long-term parking',car:'#8a0f1a',a:'Back plate out of frame. Good. Now lean on it.',q:'Extra: "Is this the one with the sticker?"',b:'You find the rental sticker after you post it.'},x:'"All paid for." Technically true until noon.'}),
   fake({t:'Pay extras to stand behind you',d:'Six actors at $75 each. They bring their own scowls.',cost:450,i:9,k:'extras',f:1.4,cine:'thug_vid',x:'It looks like you roll forty deep. One of them has a callback at four.'}),
   fake({t:'Tell a war story on a podcast',d:'You weren\'t there. Nobody has to know.',i:10,s:7,h:7,k:'story',f:1.5,cine:'thug_pod',x:(()=>{const l=story();return `You told them about <b>${l[0]}</b>. ${l[1]}`})()}),
   ...(S.gang?[]:[t.claim?{t:`Claiming ${t.claim}`,d:t.rc.includes('block')?'You say it in every song. You\'ve been there twice.':'They claim you back now.',keep:1,fn:()=>toast(t.rc.includes('block')?'Give something back there and it might stop being a lie.':'You\'re good there.')}:
     fake({t:'Claim a block you never lived on',d:'Every song needs a street name.',i:14,s:6,k:'block',f:1.6,after:()=>{t.claim=pk(BLOCKS)},x:'You said the name on live and it felt great. You\'ve been there twice. Once was a wrong turn.'})]),
   fake({t:'Go live in a ski mask',d:'Dark room, red light, whisper everything.',i:7,k:'mask',f:1.3,cine:'thug_flex',cc:{fit:MASK,a:'Lights off. Mask on. You bump into the dresser.',b:'Nine thousand people watched you say nothing in a low voice.'},x:'Very menacing. You were in your childhood bedroom and the mic picked up the dishwasher.'}),
   ...(m?[fake({t:'Flash a prop gun on live',d:'It\'s plastic. The police won\'t know that. Heat up.',i:12,s:6,h:8,k:'gun',f:1.8,after:()=>add('heat',14),cine:'thug_flex',cc:{a:'You painted over the orange tip with nail polish.',b:'You held it backwards for the first minute.'},x:'The chat went crazy. So did a detective.'}),
     fake({t:'Post a fake mugshot',d:'A white wall, a towel and a letter board.',i:11,s:6,h:7,k:'mug',f:1.6,cine:'thug_flex',cc:{a:'Chin up. Less happy. You\'re supposed to be in jail.',b:'"FREE ME." You\'re in your kitchen.'},x:'"FREE ME" is trending in two cities. You\'re free. You were always free.'})]:[]),
   {t:`How you rap about it: ${LYR[t.cap][0]}`,d:LYR[t.cap][1]+' Tap to change.',keep:1,fn:()=>{t.cap=(t.cap+1)%3;toast(LYR[t.cap][0]);open_()}});
  rows.push({sec:'Stand on it'},
   {t:'Train at the boxing gym',d:`Hands ${Math.round(t.hands)}/100. Better hands, better odds in every fade.`,e:1,cost:120,fn:()=>{const n=t.hands<40?ri(6,10):ri(3,6);hands(n);add('health',3);stand(2);cine('thug_gym',{});result('Boxing gym',`Hands +${n}. Coach Ray says you drop your left when you're thinking. He says you're always thinking.`,'Street image','good')}},
   {t:'Take a fade',d:`One on one, no jumping in. Record ${t.w}–${t.l}.`,lock:S.health<25?'You\'re too beat up':0,defer:1,keep:1,fn:()=>list('Take a fade',OPPN.map(o=>({t:o.n,d:o.d,e:1,right:`<span class="grade">${['D','C','B','S'][o.v]}</span>`,fn:()=>fadeNow(o)})))},
   {t:'Walk through a rough block alone',d:'No crew, no camera. Word gets around anyway.',e:1,fn:()=>{const o=.68+r/400-(t.fraud>0?.2:0);if(chance(o)){stand(6);add('rep',2);sus(-5);cine('thug_press',{});stareDown()}else if(m){cine('scrap',{k:'jumped',n:4,looks:CREW,lb:'Wrong block',music:'dark',fx:'red',cold:1,_t:1});stand(3);add('health',-20);const k=Math.min(S.money,ri(100,900));S.money-=k;if(S.health<12)hospital('You walked down the wrong block alone.');result('Wrong block',`They took ${usd(k)} and your left shoe. You walked home anyway. People heard about the walking home part.`,'Street image','bad')}else{add('mood',-4);result('Wrong block','Somebody\'s grandmother told you to go home. You went home.','Street image','bad')}}},
   {t:'Give back quietly',d:'Rent, groceries, bail. No cameras, no post.',e:1,cost:Math.max(800,Math.round(S.money*.02)),fn:()=>{stand(7);sus(-8);add('mood',4);if(S.gang&&S.set)S.set.loyal=clamp(S.set.loyal+4,0,100);result('Quietly','You paid three people\'s rent and asked them not to say who. They told everybody. That\'s how it works when it\'s real.','Street image','good')}});
  rows.push({sec:'Check somebody else'},
   {t:'Pull receipts on a rival',d:t.fraud>0?'Not while you\'re the joke.':gap()>18?'Careful. You\'ve got a folder too.':'$500 for an investigator. If they\'re faking, the scene finds out.',defer:1,keep:1,lock:t.fraud>0?'Nobody will believe you right now':!(S.rivals&&S.rivals.length)?'No rivals yet':0,fn:()=>list('Pull receipts on…',digRows())});
  if(t.sus>10||t.rc.length||t.fraud>0){rows.push({sec:'Clean it up'});
   if(t.rc.length)rows.push({t:'Make a loose end disappear',d:`Pay to bury: ${RCN[t.rc[0]]}. Sometimes it makes it worse.`,e:1,cost:Math.max(700,Math.round(400+S.fans*.02)),fn:()=>{const k=t.rc[0];if(chance(.72)){unrc(k);sus(-14);result('Buried',`Nobody will ever hear about ${RCN[k]}. You tipped the guy twice.`,'Street image','good')}else{sus(22);result('That made it worse',`The person you paid sold the story about ${RCN[k]} <b>and</b> the story about you paying them.`,'Street image','bad')}}});
   if(!soft)rows.push({t:'Come clean before they catch you',d:'Say it\'s a character. Lose the image, keep the career.',e:1,fn:()=>{cine('thug_flex',{a:'No mask. No chain. Just you and the front camera.',b:'"So. None of that was real. The songs are, though."'});result('It was a character',own('You said all of it, out loud, before anybody else could. The first comment was "we know lol." The second one was "respect."'),'Street image','good')}})}
  return rows}
const bar=(n,v,c)=>`<div class="bhRow ${c||''}"><span>${n}</span><i><u style="width:${clamp(v,0,100)}%"></u></i><b>${Math.round(v)}</b></div>`;
function open_(){ens();const t=S.thug,[a,b]=rank();
  const intro=`<div class="thCard${t.fraud>0?' ex':''}"><b>${a}</b><small>${b}</small><div class="bossHP">${bar('Image',t.img)}${bar('Real',real())}${bar('Suspicion',t.sus,'sus')}</div>${t.rc.length?`<p>Loose ends: ${t.rc.map(k=>`<span>${RCN[k]}</span>`).join('')}</p>`:''}${t.fraud>0?`<p>The jokes should die down in about <b>${t.fraud}</b> month${t.fraud===1?'':'s'}.</p>`:''}</div>`;
  list('Street image',rowsFor(),intro)}
window.openThug=open_;
window.EXTRA=window.EXTRA||{};
const oL=EXTRA.Life;EXTRA.Life=()=>{const r=oL?oL():[];if(!S||S.jail)return r;ens();const t=S.thug;
  const row=[{sec:'Street image'},{t:`Street image: ${rank()[0]}`,d:t.fraud>0?'You\'re the joke right now. Here\'s how to come back.':t.rc.length?`Act tough, get tough or get caught. ${t.rc.length} loose end${t.rc.length===1?'':'s'} out there.`:'Act tough, get tough or get caught.',keep:1,fn:open_}];
  const i=r.findIndex(x=>x.sec&&/^Street · mature/.test(x.sec));if(i>=0){r.splice(i,0,...row);return r}return row.concat(r)};

// ---------- wiring into the rest of the life ----------
// what you rap about, every release
const oRel=window.releaseSong;window.releaseSong=(g,q)=>{const x=oRel(g,q);if(!S)return x;const t=ens();
  if(t.cap&&!t.own){const lived=real()>=50;img(t.cap===2?8:4);add('hype',t.cap===2?6:3);if(lived)g.boost+=.5;else{sus(t.cap===2?6:2);if(t.fraud>0){g.boost=Math.max(.2,g.boost-.6);log(`Under "${esc(g.t)}", the top comment is a goose emoji.`,'bad')}else g.boost+=t.cap===2?.35:.15}}
  return x};
// fights that happen anywhere in the game count toward your record
const oCine=window.cine;window.cine=(n,c)=>{oCine(n,c);try{if(S&&c&&!c._t&&(n==='m_fight'&&c.w!=null||n==='scrap')){const t=ens(),k=n==='scrap'?c.k:c.w?'win':'lose';if(k==='win'){t.w++;stand(6);hands(3)}else if(k==='lose'||k==='jumped'){t.l++;stand(3);hands(1)}else{stand(4);hands(2)}if(t.w>=5)ach('thug_fade')}}catch(e){}};
// court: the persona is evidence, and the best defense is embarrassing
const COURTX=['Tell the judge it\'s all an act',s=>{const c=s.caseQ,t=ens();if(!c)return '';if(chance(.8)){s.caseQ=null;cine('thug_court',{});t.exp++;t.last=S.months;ach('thug_exp');add('heat',-20);log('Your defense was that none of it is real.','bad');return fallout(6,.06,8,'Case dismissed. The transcript is public, and so is the musical theater.')}s.caseQ=null;s.jail=c.sev*3;s.energy=0;add('heat',-15);cine('arrest');cine('jail');return `The judge didn't believe you were faking. It's the best review you ever got. ${s.jail} months.`},{ok:()=>gap()>10||ens().img>=30,t:'an image worth denying'}];
const oOn=window.onEvent;window.onEvent=ev=>{oOn&&oOn(ev);if(ev&&ev.id==='court'&&S){ens();ev.ch=ev.ch.filter(x=>x!==COURTX).concat([COURTX])}};

// month to month: the gap feeds suspicion, and suspicion comes due
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S||S.dead||S.jail>0)return;const t=ens(),g=gap();
  if(t.img>0)t.img=Math.max(0,t.img-1);
  if(t.own){t.sus=Math.max(0,t.sus-6)}
  else if(g>10)sus((g-10)*.13*(.55+Math.min(1.1,Math.log10(1+S.fans)/5))+t.rc.length*.5);else t.sus=Math.max(0,t.sus-5);
  if(t.fraud>0){t.fraud--;add('fans',-Math.round(S.fans*.012));add('hype',2);if(t.fraud===0)log('The internet found somebody else to laugh at. You\'re off the hook.','good');else if(chance(.4))log(pk(['Somebody edited you into the goose video again.','A kid at the store asked if you were "the prop money guy."','CAP PATROL sells a mug with your face on it. It\'s doing well.','Your old drama teacher commented a heart.']),'bad');return}
  if(real()>=70&&chance(.3))add('rep',1);
  if(!t.own&&S.months-t.last>=3&&(t.sus>=100||t.sus>52&&chance((t.sus-48)/130)))expose(expPick())};
window.THUG={ens,real,gap,rank,expose,EXP,capOf,fade:fadeNow,open:open_};
})();
