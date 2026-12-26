// UNDAGROUND — activity cinematics with on-screen characters, Cherry Vendetta's storyline, and the rhythm recording game.
'use strict';
{
const $=s=>document.querySelector(s);
const MAT=()=>S&&S.opts&&S.opts.mature!==false&&S.age>=18;
const LK=o=>Object.assign({},DEFLOOK,o||{});
const pk=a=>a[Math.floor(Math.random()*a.length)];

// ---------- cast ----------
const CHERRY=()=>LK(RIVALS.find(r=>r.id==='cherry').look);
const DEALER={body:'f',skin:'#c48b62',hair:'bob',hairCol:'#0d0b0a',top:'suit',topCol:'#0b0b0c',bottom:'skirt',botCol:'#0b0b0c',shoes:'boots'};
const SHOOTER={skin:'#e0b28c',hair:'curtain',hairCol:'#e8e1c9',top:'longtee',topCol:'#e8e6e0',bottom:'cargo',botCol:'#0b0b0c',shoes:'skate',eyes:'rimless'};
const TRAINER={skin:'#45291a',hair:'buzz',top:'tee',topCol:'#0b0b0c',bottom:'sweats',botCol:'#3a3a3d',shoes:'runner',neck:'silver'};
function partnerLook(){const p=S.rel.partner;if(!p)return null;
  if(!p.look){const f=Math.random()<.55;p.look={body:f?'f':'m',skin:pk(SKINS),hair:pk(f?['long','bob','braids','pigtails']:['twists','curtain','buzz','dreads']),hairCol:pk(['#0d0b0a','#2b1a10','#e8e1c9','#b0001a','#e46aa8']),top:pk(f?['crop','corset','leather']:['leather','hoodie','longtee']),topCol:pk(['#0b0b0c','#e8e6e0','#5d0a12']),bottom:pk(f?['skirt','flare','stack']:['flare','stack','cargo']),botCol:'#0b0b0c',shoes:pk(['platform','boots']),shoeCol:'#0b0b0c',neck:pk(['silver','choker','none']),face:'none'}}
  return LK(p.look)}
function kidLook(id){const k=(S.kids||[]).find(x=>x.id===id);if(!k)return LK({});
  if(!k.look)k.look={body:pk(['m','f']),skin:pk(SKINS),hair:pk(['twists','pigtails','buzz','bob']),hairCol:'#0d0b0a',top:'hoodie',topCol:pk(['#b0001a','#e8e6e0','#1d2a44']),bottom:'sweats',botCol:'#3a3a3d',shoes:'runner',shoeCol:'#e8e6e0'};
  return LK(k.look)}
function rivalLook(id){const r=RIVALS.find(x=>x.id===id);return LK(r?r.look:{})}
function prodLook(id){return LK(NPC[id]||{skin:pk(SKINS),hair:pk(['twists','curtain']),top:'hoodie',topCol:'#0b0b0c'})}
const pName=()=>S.rel.partner?S.rel.partner.n.split(' ')[0]:'';
function lookOf(id){if(id==='partner')return partnerLook()||LK({});if(id==='cherry')return CHERRY();if(id&&id.startsWith('kid'))return kidLook(id);if(NPC[id])return LK(NPC[id]);if(RIVALS.find(r=>r.id===id))return rivalLook(id);if(PRODUCERS.find(p=>p.id===id))return prodLook(id);return LK({skin:pk(SKINS)})}

// ---------- camera language ----------
const v3=(a,b,k)=>[a[0]+b[0]*(k==null?1:k),a[1]+b[1]*(k==null?1:k),a[2]+b[2]*(k==null?1:k)];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const nrm=a=>{const l=Math.hypot(a[0],a[2])||1;return [a[0]/l,0,a[2]/l]};
const sits=m=>m==='sit'||m==='sittalk';
function headP(m){return [m.P[0],m.P[1]+(sits(m.mode)?1.28:1.7),m.P[2]]}
function headN(m,i){const n=m.N[i],md=n.o.userData.mode,sc=n.o.scale.x;return [n.p[0],n.p[1]+(sits(md)?1.28:1.7)*sc,n.p[2]]}
function front(h,ry,d,side){const f=[Math.sin(ry),0,Math.cos(ry)];return [h[0]+f[0]*d+f[2]*side,h[1]-.03,h[2]+f[2]*d-f[0]*side]}
function wide(m){const c=m.cam,d=sub(c.p,c.t);return {a:v3(v3(c.t,d,1.55),[0,.7,0]),b:c.p.slice(),la:c.t.slice()}}
function closeP(m){const h=headP(m),ry=m.ry||0;return {a:front(h,ry,1.4,.35),b:front(h,ry,1.08,.15),la:[h[0],h[1]-.05,h[2]]}}
function ots(m,i){const hp=headP(m),hn=headN(m,i),d=nrm(sub(hn,hp)),side=[d[2],0,-d[0]];
  const la=[hn[0],hn[1]-.08,hn[2]];return {a:v3(v3(v3(hp,d,-1.05),side,.8),[0,.24,0]),b:v3(v3(v3(hp,d,-.85),side,.68),[0,.2,0]),la,lb:la}}
function closeN(m,i){const hn=headN(m,i),ry=m.N[i].o.rotation.y;return {a:front(hn,ry,1.3,-.3),b:front(hn,ry,1.02,-.12),la:hn}}
const talkOf=md=>md==='sit'?'sittalk':md==='dance'||md==='walk'||md==='perform'||md==='hype'?md:'talk';

// one generic three-beat scene: establishing wide, a character speaks, close-up on you
const FRIENDLY=['tre','dez','vanta','infant','beam','webb','smudgo','solo','rbmax','scare'],NOSHAKE=['judge','cop','robber','therapist','shortfuze','fuze'];
const same=(a,b)=>a&&b&&['skin','hair','hairCol','top','bottom'].every(k=>a[k]===b[k]);
function greet(m,o){if(o.greet===false||!window.G3||!G3.ok||o.fx||o.music===null||/^(court|jail|hospital|therapy|stage|jet|dinner|yacht)$/.test(m.name||'')||!m.N||!m.N.length||/sit|walk|dance|lie|perform|hype/.test(m.mode||''))return;
  const i=o.speaker||0,n=m.N[i],u=n&&n.o.userData;if(!u||!/^(idle|talk)?$/.test(u.mode||'')||Math.abs(n.p[1]-m.P[1])>.3||Math.hypot(n.p[0]-m.P[0],n.p[2]-m.P[2])>3)return;
  const L=u.look||{},id=MO.who(L),pt=S.rel&&S.rel.partner,r=id&&S.rel&&S.rel[id]?S.rel[id].r:null;let k=null;
  if(pt&&same(L,pt.look))k='hug';else if(id&&NOSHAKE.includes(id))return;else if(o.music==='dark')return;
  else if(id&&(FRIENDLY.includes(id)||r!=null)){if(r!=null&&r<10)return;k=r>=75&&Math.random()<.35?'hug':id==='cherry'?(r>=40?'hug':'bump'):Math.random()<.22?'bump':'dap'}
  else if(/suit|blazer/.test(L.top||''))k='shake';
  if(k)G3.later(.2,()=>G3.duo('p',i,k))}
// a scuffle as one shot: the camera cuts between angles and the shot lasts exactly as long as the fight does
function fightShot(m,i,k,x){const sh=Object.assign({a:m.cam.p,b:m.cam.p,la:m.cam.t,d:6,line:''},x||{}),on=sh.on;sh.on=()=>{const t=G3.fight('p',i||0,k,x&&x.o);if(t)sh.d=t;if(on)on()};return sh}
window.fightShot=fightShot;
function scene(o){return (s,c)=>{
  const opts=Object.assign({},typeof o.opts==='function'?o.opts(s,c):(o.opts||{}));
  const L=o.lines(s,c);
  return {scene:typeof o.scene==='function'?o.scene(s,c):o.scene,opts,music:o.music===undefined?'calm':o.music,fx:o.fx,shots:m=>{
    const sh=[],w=wide(m);
    sh.push(Object.assign(w,{d:o.d0||2.6,line:L[0]||'',on:()=>greet(m,o),sfx:o.sfx||'whoosh',card:o.card?o.card(s,c):''}));
    if(m.N&&m.N.length&&L[1]){const i=o.speaker||0,md=m.N[i].o.userData.mode||'idle';
      sh.push(Object.assign(ots(m,i),{d:2.9,line:L[1],sfx:o.sfx1,on:()=>G3.setMode(i,talkOf(md))}));
      if(L[3])sh.push(Object.assign(closeN(m,i),{d:2.4,line:L[3]}));
      if(L[2])sh.push(Object.assign(closeP(m),{d:2.3,line:L[2],sfx:o.sfx2,on:()=>G3.setMode(i,md)}))}
    else if(L[2])sh.push(Object.assign(closeP(m),{d:2.4,line:L[2],sfx:o.sfx2}));
    if(o.end)sh.push(Object.assign(wide(m),{d:2.6,line:'',card:o.end(s,c),sfx:'impact'}));
    return sh}}}}

const home=()=>{const [sc,o]=homeScene();return [sc,o]};
const E=(id,o)=>{CINE[id]=scene(o)};

E('gym',{scene:'gym',opts:s=>({npcs:[{look:s.staff&&s.staff.trainer?LK(TRAINER):s.rel.tre?LK(NPC.tre):LK(TRAINER),mode:'idle'}]}),music:'rage',lines:s=>[
  pk(['Iron Saints Gym. 6 AM. Nobody here knows your songs.','Headphones in. Your unreleased tape on repeat.','Mirror wall. Chalk dust. One more set.']),
  s.rel.tre&&!(s.staff&&s.staff.trainer)?pk(['Tre: "Lock in. Stage energy gets built in here."','Tre: "You jump off speakers for a living. Two more."']):pk(['Trainer: "Two more. Don\'t cheat the rep."','Trainer: "Your cardio is why you\'re out of breath on the second song."']),
  pk(['Sore tomorrow. Worth it.','Your lungs thank you.'])]});
E('therapy',{scene:'therapy',opts:{npcs:[{look:LK(NPC.therapist),mode:'sit'}]},music:'calm',lines:()=>[
  'Dr. Lane\'s office. Tissues on the table. You don\'t touch them.',
  pk(['Dr. Lane: "Who are you when nobody\'s filming?"','Dr. Lane: "You keep saying \'fine\'. Let\'s talk about that."','Dr. Lane: "Tell me about your dad."','Dr. Lane: "Is the persona protecting you, or are you protecting it?"']),
  'For once, you don\'t perform.']});
E('rehab',{scene:'therapy',opts:{label:'Recovery center',npcs:[{look:LK(NPC.therapist),mode:'sit'}]},music:'calm',lines:()=>[
  'Day one. They took your phone at the door.','Counselor: "Nobody here cares how many streams you have. Good."','Thirty days. One at a time.']});
E('club',{scene:'club',opts:(s,c)=>{const ch=s.rel.cherry&&s.rel.cherry.r>-20&&(c.industry||Math.random()<.4);c._who=ch?'cherry':s.rel.tre?'tre':'cherry';return {npcs:[{look:c._who==='cherry'?CHERRY():LK(NPC.tre),mode:'dance'}]}},music:'rage',lines:(s,c)=>[
  pk(['NOX. 1 AM. The bass is so loud your teeth hum.','VIP section. Bottles with sparklers. Nobody is drinking water.','The DJ runs back the same song three times.']),
  c._who==='cherry'?pk(['Cherry Vendetta: "Took you long enough to pull up."','Cherry Vendetta: "Your last song? I had it on repeat. Don\'t make it weird."','Cherry Vendetta: "VIP is boring. Let\'s go to the mosh."']):pk(['Tre: "They playing your song. THEY PLAYING YOUR SONG."','Tre: "Bro, act normal. Everybody\'s looking."']),
  pk(['The night goes on without a plan.','Somebody is filming. Somebody is always filming.'])]});
E('strip',{scene:'club',opts:s=>({strip:1,rain$:90,label:'Velvet Room',pm:'hype',npcs:[{look:LK(NPC.tre),mode:'hype'}]}),music:'nite',lines:()=>[
  'Velvet Room. Ten thousand in singles.','Tre: "Throw it! THROW IT!"','Somebody is filming. Somebody is always filming.']});
E('vice',{scene:()=>home()[0],opts:()=>Object.assign({},home()[1]),music:'dark',fx:'red',lines:(s,c)=>[
  {drink:'Another round. Then another one.',weed:'Smoke rolls across the ceiling like fog.',lean:'Purple cup. Everything moves slow.',pills:'Something small and pink. Then nothing makes sense.'}[c.k]||'Late night.',
  '',pk(['The ceiling spins a little.','You don\'t remember falling asleep.','Your phone has 14 missed calls.'])]});
E('casino',{scene:'casino',opts:{npcs:[{look:LK(DEALER),mode:'idle'}]},music:'nite',lines:(s,c)=>[
  c.vegas?'Las Vegas. No clocks, no windows, no rules.':'Casino floor. Your chips are stacked like a skyline.','Dealer: "Place your bets."','You can feel your pulse in your rings.']});
E('yacht',{scene:'yacht',opts:s=>{const n=[];if(s.rel.partner)n.push({look:partnerLook(),mode:'dance'});if(s.rel.cherry&&s.rel.cherry.r>=40&&!s.flags.cherryBae)n.push({look:CHERRY(),mode:'dance'});if(s.rel.tre)n.push({look:LK(NPC.tre),mode:'dance'});if(!n.length)n.push({look:LK(NPC.dez),mode:'dance'});return {npcs:n}},music:'calm',
  card:(s,c)=>c.vow?`<div><h2>Vow renewal</h2><p>${s.stage} & ${s.rel.partner.n}</p></div>`:'',lines:(s,c)=>[
  'Off the coast. The city is a thin line of light.',
  s.rel.partner?`${pName()}: "${pk(['Is this real? Tell me this is real.','Promise me we\'ll still do this when nobody cares.','Dance with me. Phone down.'])}"`:s.rel.tre?'Tre: "From your mom\'s basement to this. Crazy."':'Dez: "Write this off as a business expense."',
  'The music carries across the water.']});
E('jet',{scene:'jet',opts:s=>({npcs:[{look:s.rel.partner?partnerLook():s.rel.vanta?LK(NPC.vanta):LK(NPC.dez),mode:'sit'}]}),music:'calm',lines:s=>[
  '41,000 feet. Leather seats. Champagne you didn\'t ask for.',
  s.rel.partner?`${pName()}: "Where are we even going?"`:s.rel.vanta?'Saint Vanta: "Altitude is the only place nobody can reach you."':'Dez: "Paris, then Berlin, then back for the award show."','Wheels up.']});
E('tokyo',{scene:'tokyo',opts:(s,c)=>({pm:'walk',npcs:[{look:c.partner&&s.rel.partner?partnerLook():s.rel.tre?LK(NPC.tre):CHERRY(),mode:'walk'}]}),music:'calm',lines:(s,c)=>[
  'Shibuya. 3 AM. Neon bleeding into the rain.',
  c.partner&&s.rel.partner?`${pName()}: "Let's never go home."`:s.rel.tre?'Tre: "Bro. The vending machines have hot coffee."':'Cherry Vendetta: "Fancy seeing you here. The pink hair? Tokyo did that."',
  'You come home with a notebook full of new flows.']});
E('photo',{scene:'photo',opts:{npcs:[{look:LK(SHOOTER),mode:'talk'}]},music:'vamp',sfx2:'flash',lines:()=>[
  'White backdrop. Two strobes. One shot that has to be perfect.',
  pk(['Photographer: "Don\'t smile. Perfect. Again."','Photographer: "Chin down. Look through the lens, not at it."','Photographer: "That\'s the cover. That\'s the cover right there."']),
  'Flash.']});
E('live',{scene:()=>home()[0],opts:()=>home()[1],music:null,sfx:'notify',lines:()=>[
  'Phone propped on a stack of shoeboxes. You hit Go Live.','',
  pk(['"W rizz"  "drop the tape"  "who\'s in the back??"','Viewer count: climbing. Comments: unhinged.','Someone in chat asks where your chain is from. Twelve times.'])]});
E('car',{scene:'street',opts:(s,c)=>({carCol:c.col,label:'Dealership',sign:'SOLD'}),music:'rage',sfx2:'cash',lines:(s,c)=>[
  `Fresh off the lot: ${c.n||'something fast'}.`,'','Keys in hand. Seats still smell new.']});
E('court',{scene:'court',opts:{npcs:[{look:LK(NPC.judge),mode:'sit'},{look:LK(NPC.lawyer),mode:'idle'}]},music:'dark',lines:s=>[
  'County courthouse. The sketch artist is drawing your face tattoos.',
  pk(['Judge: "The defendant will rise."','Judge: "I\'ve read the lyrics, counsel. All of them."']),
  'Your lawyer squeezes your shoulder.']});
E('robbery',{scene:'street',opts:{label:'Gas station, 3 AM',sign:'GAS 24H',npcs:[{look:LK(NPC.robber),mode:'talk',p:[.2,0,1.5]}]},music:null,fx:'red',sfx:'heart',lines:()=>[
  'Gas station. 3 AM. A car with no plates.','Masked man: "Chain. Now. Don\'t be a hero."','']});
E('raid',{scene:'street',opts:{police:true,label:'6 AM',npcs:[{look:LK(NPC.cop),mode:'talk',p:[.4,0,1.6]},{look:LK(NPC.cop),p:[-1,0,2.2]}]},music:null,sfx:'siren',lines:()=>[
  '6 AM. Battering ram. Flashbangs.','Agent: "Hands where I can see them!"','']});
E('date',{scene:'dinner',opts:s=>({npcs:[{look:partnerLook()||CHERRY(),mode:'sit'}]}),music:'calm',lines:s=>[
  'Maison Nuit. Candlelight. A table you booked under a fake name.',
  `${pName()||'Cherry'}: "${pk(['You were amazing last night.','Put the phone down. Just tonight.','Do you ever stop working?','I liked you before any of this, you know.'])}"`,
  pk(['For a while, there\'s no internet.','You actually listen.'])]});
CINE.wedding=scene({scene:'mansion',opts:s=>({npcs:[{look:partnerLook(),mode:'idle',p:[.9,0,-.6]}]}),music:'calm',lines:s=>[
  'White flowers everywhere. Your whole crew in black.',`${pName()}: "I do."`,'You do.'],end:s=>`<div><h2>Just married</h2><p>${s.stage} & ${s.rel.partner?s.rel.partner.n:''}</p></div>`});
E('mom',{scene:()=>home()[0],opts:()=>Object.assign({},home()[1],{npcs:[{look:LK(NPC.mom),mode:'idle'}]}),music:'calm',lines:s=>[
  pk(['Sunday dinner. Same plates since you were six.','Mom put the TV on mute just for you.']),
  pk(['Mom: "You eating? You look skinny."','Mom: "I heard your song at the grocery store. I told the whole line."','Mom: "Don\'t forget where you came from."','Mom: "Why are there tattoos on your FACE?"']),
  'She hugs you a little too long.']});
E('tre',{scene:'street',opts:s=>({carCol:carCol(),npcs:[{look:LK(NPC.tre),mode:'talk',p:[.9,0,1.4]}]}),music:'nite',lines:()=>[
  'Driving around all night with nowhere to be.',
  pk(['Tre: "Remember when we recorded in your closet?"','Tre: "Whatever happens, I\'m still here."','Tre: "Bro, play the unreleased one again."']),
  'Streetlights slide over the windshield.']});
E('session',{scene:()=>home()[0],opts:(s,c)=>Object.assign({},home()[1],{npcs:[{look:prodLook(c.id),mode:'talk'}]}),music:'nite',lines:(s,c)=>{const pr=PRODUCERS.find(x=>x.id===c.id);return [
  'The beat drops. Everyone in the room makes the same face.',`${pr?pr.n:'The producer'}: "${pk(['Run it back. Do that flow again.','Don\'t write it. Just go in.','That ad-lib. Keep that.'])}"`,'Red light on.']}});
E('collab',{scene:()=>home()[0],opts:(s,c)=>Object.assign({},home()[1],{npcs:[{look:rivalLook(c.id),mode:'talk'}]}),music:'rage',lines:(s,c)=>{const r=RIVALS.find(x=>x.id===c.id);return [
  'Two artists, one booth, too much ego.',c.id==='cherry'?'Cherry Vendetta: "I\'m taking the hook. You can have the second verse. Maybe."':`${r?r.n:'They'}: "${pk(['Let me get the first verse.','This is gonna break the internet.'])}"`,'Back and forth until sunrise.']}});
E('battle',{scene:'stage',opts:(s,c)=>({size:'basement',label:'Battle league',pm:'idle',npcs:[{look:LK({skin:pk(SKINS),hair:pk(['buzz','twists','freeform']),hat:pk(['durag','trucker','none']),top:pk(['hoodie','tee','puffer']),topCol:pk(['#b0001a','#e8e6e0','#0b0b0c']),bottom:'cargo',shoes:'boots'}),mode:'talk',p:[1.1,.25,.5]}]}),music:null,sfx:'crowd',lines:(s,c)=>[
  `Underground battle league. ${c.opp} is pacing the stage.`,`${c.opp}: "${pk(['You a playlist rapper.','I\'ve been doing this since you were in diapers.','Who let the TikTok kid in here?'])}"`,'Your turn.']});
E('kid',{scene:()=>home()[0],opts:(s,c)=>Object.assign({},home()[1],{npcs:[{look:kidLook(c.id),mode:'idle',s:.62}]}),music:'calm',lines:(s,c)=>{const k=(s.kids||[]).find(x=>x.id===c.id);return [
  'A whole day. No phone.',`${k?k.n:'Your kid'}: "${pk(['Can you play the song with the sirens again?','My friends think you\'re famous. Are you famous?','Can we get ice cream?'])}"`,'Nothing you\'ve bought feels like this.']}});
E('listening',{scene:'club',opts:{label:'Listening party',pm:'hype'},music:'rage',lines:()=>[
  'Three hundred fans. Phones in pouches. Lights off.','','The bass drops. The room loses it.']});
E('drip',{scene:'dress',music:'vamp',sfx2:'flash',lines:(s,c)=>[c.n?`New piece: ${c.n}.`:'Fresh ice.','','It catches every light in the room.']});
E('cherry',{scene:'club',opts:{npcs:[{look:CHERRY(),mode:'dance'}]},music:'nite',lines:(s,c)=>[c.l0||'Somewhere loud. Pink pigtails in the strobe light.',c.l1||'Cherry Vendetta: "Took you long enough."',c.l2||'']});
E('cherryshow',{scene:'stage',opts:{size:'club',screen:'CHERRY VENDETTA',label:'Cherry Vendetta live',pm:'perform',npcs:[{look:CHERRY(),mode:'perform',p:[1.4,1,.3]}]},music:'rage',sfx:'crowd',lines:()=>[
  'Her crowd. Her stage. She hands you the mic.','Cherry Vendetta: "Y\'all know who this is. Make some noise!"','Two thousand people scream your lyrics.']});

window.mkScene=scene;window.SHOTS={wide,ots,closeP,closeN,headP,headN,front,talkOf};window.lookOf=lookOf;window.CHERRYLOOK=CHERRY;
// ---------- act(): play an activity scene once per month per activity ----------
const seen={};
window.act=(name,c)=>{if(!S||!S.opts||S.opts.actCine===false||S.opts.cine===false||!CINE[name])return;if(S.jail>0)return;
  const k=name+':'+(c&&c.id||'');if(seen[k]===S.months)return;seen[k]=S.months;cine(name,c)};

// ---------- Cherry Vendetta: a rising rage artist with her own storyline ----------
const oldEnsure=window.ensureState;
window.ensureState=()=>{oldEnsure&&oldEnsure();if(!S)return;
  if(!S.rivals.find(r=>r.id==='cherry'))S.rivals.push(Object.assign({},RIVALS.find(r=>r.id==='cherry')));
  if(!S.rel.cherry)S.rel.cherry={n:'Cherry Vendetta',role:'Rising rapper · rage',r:ri(0,15)};
  else if(/^Rival/.test(S.rel.cherry.role))S.rel.cherry.role='Rising rapper · rage';
  if(S.opts&&S.opts.actCine===undefined)S.opts.actCine=true};
const CV=()=>S.rel.cherry?S.rel.cherry.r:-100;
const cherryFans=()=>{const r=S.rivals.find(x=>x.id==='cherry');return r?r.fans:20000};
const CH_EVENTS=[
{id:'cv_dm',w:4,once:1,c:s=>s.rel.cherry&&s.fans>1500,t:'CHERRY VENDETTA slid in your DMs',x:()=>'"ur sound is crazy. studio this week?" She\'s the pink-pigtailed rage girl every mosh pit in the city is obsessed with.',ch:[
  ['Pull up to the studio',s=>{relAdd('cherry',22);const g=makeSong({feat:'Cherry Vendetta',q:clamp(s.skill*.6+38+rnd(-4,10),5,99),g:'rage'});cine('collab',{id:'cherry'});add('clout',4);return `You made "${g.t}" feat. Cherry Vendetta. Grade ${grade(g.q)}. It's in the vault.`}],
  ['Leave her on read',s=>{relAdd('cherry',-12);add('rep',1);return 'She screenshotted it and posted "noted". The comments are feral.'}]]},
{id:'cv_bring',w:3,cd:8,c:s=>CV()>=30&&s.fans>4000,t:'Cherry wants to bring you out',x:()=>`She's headlining a sold-out club show tonight. ${fmt(cherryFans())} fans. She wants you to run out for your song.`,ch:[
  ['Run out on stage',s=>{relAdd('cherry',10);const f=Math.round(800+cherryFans()*.04);add('fans',f);add('clout',6);add('hype',6);cine('cherryshow');return `The place went nuclear. +${fmt(f)} fans overnight.`}],
  ['Can\'t make it',s=>{relAdd('cherry',-5);return 'She brought out someone else. They went viral instead.'}]]},
{id:'cv_rumor',w:3,cd:10,c:s=>CV()>=45&&!s.flags.cherryBae,t:'Dating rumors',x:()=>'A blurry photo of you and Cherry leaving a club together is the most-liked post on every underground gossip page.',get ch(){const o=[
  ['Lean into it',s=>{add('clout',7);add('hype',5);relAdd('cherry',5);if(s.rel.partner){relAdd('partner',-25);return `Clout went up. ${s.rel.partner.n} isn't speaking to you.`}return 'You posted a pink heart and nothing else. The internet did the rest.'}],
  ['Shut it down',s=>{add('rep',2);relAdd('cherry',-3);return '"We\'re just friends." Nobody believes you.'}]];
  if(!S.rel.partner)o.push(['Ask her out for real',s=>{if(chance(CV()/110)){s.flags.cherryBae=1;s.rel.partner={n:'Cherry Vendetta',role:'Partner · rapper',r:65,look:RIVALS.find(r=>r.id==='cherry').look};relAdd('cherry',20);add('mood',15);add('clout',8);cine('date');return 'She said yes. The scene\'s new power couple.'}relAdd('cherry',-8);add('mood',-8);return 'She laughed. "You\'re sweet." Ouch.'}]);
  return o}},
{id:'cv_tour',w:2,cd:14,c:s=>CV()>=55&&s.fans>15000&&!s.tour,t:'Co-headline tour offer',x:()=>'Cherry\'s booking agent wants a co-headline run: you and her, 20 cities, matching merch.',ch:[
  ['Sign on',s=>{s.tour=2;const m=Math.round(15000+s.fans*.1);s.money+=m;add('fans',Math.round(s.fans*.08+2000));relAdd('cherry',10);cine('tour');return `Two months on the road. ${usd(m)} up front.`}],
  ['Pass',s=>{relAdd('cherry',-6);return 'She toured with someone else. It sold out.'}]]},
{id:'cv_diss',w:4,cd:6,c:s=>CV()<=-20,t:'Cherry dissed you',x:()=>'She dropped a 90-second song with your name in the first line. It\'s already the top sound on the app.',ch:[
  ['Fire back',s=>dissTrack('cherry')],
  ['Stay silent',s=>{add('rep',3);add('clout',-4);return 'Silence. Half the scene calls it mature, the other half says you folded.'}]]},
{id:'cv_fit',w:2,cd:10,c:s=>CV()>=20&&MAT(),t:'Matching fits',x:()=>'A fashion account wants to shoot you and Cherry in matching archive pieces.',ch:[
  ['Do the shoot',s=>{add('clout',5);relAdd('cherry',6);cine('photo');return 'The photos are everywhere. Your drip score is up.'}],['Skip it',()=>'Maybe next time.']]}
];
CH_EVENTS.forEach(e=>EVENTS.push(e));
// extra rows on Cherry's profile
const oldPE=window.personExtra;
window.personExtra=(id,p,rows)=>{oldPE&&oldPE(id,p,rows);
  if(id==='cherry'){rows.push({t:'Link up at the club',e:1,cost:300,fn:()=>{cine('cherry',{l1:pk(['Cherry Vendetta: "VIP is boring. Mosh pit. Now."','Cherry Vendetta: "Do NOT post me in your story."','Cherry Vendetta: "My album\'s done. You\'re the first to hear it."']),l2:'You lose track of time.'});relAdd('cherry',ri(6,12));add('mood',8);add('clout',2);log('Linked up with Cherry Vendetta.','good')}});
    if(!S.rel.partner&&p.r>=60&&!S.flags.cherryBae)rows.push({t:'Ask her out',e:1,fn:()=>{if(chance(p.r/105)){S.flags.cherryBae=1;S.rel.partner={n:'Cherry Vendetta',role:'Partner · rapper',r:65,look:RIVALS.find(r=>r.id==='cherry').look};add('mood',15);add('clout',8);cine('date');result('She said yes','You and Cherry Vendetta are official. Underground power couple.','Love','good')}else{relAdd('cherry',-6);result('Not yet','"Let\'s not ruin it." She means it nicely.','Love','bad')}}})}
  if(id.startsWith('kid')){const r=rows.find(x=>x.t==='Spend the day together');if(r){const f=r.fn;r.fn=()=>{act('kid',{id});f()}}}
  if(id==='partner'){const r=rows.find(x=>x.t==='Take them on a trip');if(r){const f=r.fn;r.fn=()=>{act('tokyo',{partner:1});f()}}const v=rows.find(x=>/Vow renewal/.test(x.t));if(v){const f=v.fn;v.fn=()=>{cine('yacht',{vow:1});f()}}}
};

// ---------- rhythm recording game ----------
const LANES=[['AD-LIB','#a9b0b8',['KeyA','KeyJ','ArrowLeft','Digit1']],['BARS','#f4f1ea',['KeyS','KeyK','ArrowDown','Digit2','Space']],['808','#7a7a7a',['KeyD','KeyL','ArrowRight','Digit3']]];
const BARS=[
  [[0,2],[1,1],[2,1],[2.5,2],[3,1],[3.5,0]],
  [[0,2],[1,1],[1.5,1],[2,1],[3,1],[3.5,0]],
  [[0,2],[.5,1],[1,1],[2,1],[2.5,2],[3.5,0]],
  [[0,2],[.75,2],[1.5,1],[2,1],[3,1],[3.25,1],[3.5,0]],
  [[0,2],[.5,1],[1,1],[1.5,1],[2,1],[2.5,2],[3,1],[3.5,0]],
  [[0,2],[.75,2],[1.5,2],[2,1],[2.5,1],[3,0],[3.5,1]]];
window.rhythmGame=(title,opt)=>new Promise(res=>{
  opt=opt||{};const bpm=opt.bpm||150,B=60/bpm,bars=opt.bars||7,lead=1.25,pre=4*B,LOW=.07,GOOD=.14;
  const notes=[];for(let b=0;b<bars;b++){const pool=b<2?BARS.slice(0,3):b<5?BARS.slice(1,5):BARS.slice(2);pk(pool).forEach(([o,l])=>notes.push({t:pre+(b*4+o)*B,l,st:0}))}
  const end=pre+bars*4*B+.6;
  setPop2('Studio',title,`<p>Tap the lanes as the notes hit the line. Keys: <b>A S D</b>, <b>J K L</b> or arrows.</p>
    <div class="rg"><canvas id="rgC" width="300" height="300"></canvas><div class="rgJ" id="rgJ"></div></div>
    <div class="rgPads">${LANES.map((L,i)=>`<button class="rgPad" data-l="${i}" style="--c:${L[1]}">${L[0]}</button>`).join('')}</div>`,'');
  const cv=$('#rgC'),x=cv.getContext('2d'),W=cv.width,H=cv.height,HL=H-44,lw=W/3;
  let perfect=0,good=0,miss=0,combo=0,maxc=0,done=false,flash=[0,0,0];
  // backing track on the audio clock
  const a0=.25;for(let b=0;b<bars+1;b++){const bt=b*4*B;AU.drumAt('b',a0+bt,b%4===3?28:30);if(b>0||true){AU.drumAt('p',a0+bt,[54,57,61].map(n=>n+(b%4===2?-4:b%4===3?-2:0)))}
    for(let k=0;k<8;k++)AU.drumAt('h',a0+bt+k*B/2);AU.drumAt('k',a0+bt);AU.drumAt('k',a0+bt+2.5*B);if(b>0)AU.drumAt('s',a0+bt+2*B);else for(let k=0;k<4;k++)AU.drumAt('s',a0+bt+k*B)}
  const prevMusic=AU.mode;AU.music(null);const T0=performance.now()+a0*1000;const now=()=>(performance.now()-T0)/1000;
  const judge=(txt,cls)=>{const j=$('#rgJ');if(!j)return;j.textContent=txt+(combo>2?` · ${combo}x`:'');j.className='rgJ on '+cls;clearTimeout(j._t);j._t=setTimeout(()=>j.className='rgJ',380)};
  const press=l=>{if(done)return;const t=now();flash[l]=1;let best=null,bd=9;for(const n of notes){if(n.l!==l||n.st)continue;const d=Math.abs(n.t-t);if(d<bd){bd=d;best=n}}
    if(best&&bd<=GOOD){best.st=bd<=LOW?2:1;if(best.st===2){perfect++;judge('PERFECT','p')}else{good++;judge('GOOD','g')}combo++;maxc=Math.max(maxc,combo);AU.hit(l)}
    else if(best&&bd<=.25){combo=0;judge('OFF BEAT','m');AU.play('click')}};
  const key=e=>{if(e.repeat)return;const l=LANES.findIndex(L=>L[2].includes(e.code));if(l>=0){e.preventDefault();press(l)}};
  document.addEventListener('keydown',key);
  document.querySelectorAll('.rgPad').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();press(+b.dataset.l)}));
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();press(Math.min(2,Math.floor((e.clientX-r.left)/r.width*3)))});
  const draw=()=>{if(done)return;const t=now();
    x.fillStyle='#030303';x.fillRect(0,0,W,H);
    for(let i=0;i<3;i++){x.fillStyle=i%2?'#0d0a0c':'#0a0809';x.fillRect(i*lw,0,lw,H);if(flash[i]>0){x.fillStyle=`rgba(195,0,27,${flash[i]*.35})`;x.fillRect(i*lw,0,lw,H);flash[i]=Math.max(0,flash[i]-.08)}}
    const bp=((t%B)+B)%B/B;x.fillStyle=`rgba(255,26,58,${.5-bp*.4})`;x.fillRect(0,HL-2,W,4);
    x.strokeStyle='#5a5a5a';x.lineWidth=1;x.strokeRect(1,HL-14,W-2,28);
    for(const n of notes){if(n.st)continue;if(t-n.t>GOOD){n.st=-1;miss++;combo=0;judge('MISS','m');continue}
      const y=HL-(n.t-t)/lead*HL;if(y<-20)continue;const c=LANES[n.l][1];x.fillStyle=c;x.fillRect(n.l*lw+10,y-7,lw-20,14);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(n.l*lw+10,y+3,lw-20,4);x.fillStyle='#fff';x.fillRect(n.l*lw+12,y-6,lw-24,2)}
    x.font='bold 10px "Space Mono",monospace';x.textAlign='center';LANES.forEach((L,i)=>{x.fillStyle=L[1];x.fillText(L[0],i*lw+lw/2,H-10)});
    const sc=Math.round((perfect+good*.6)/notes.length*100);x.textAlign='left';x.fillStyle='#d8d4cb';x.font='bold 11px "Space Mono",monospace';x.fillText(`ACC ${sc}%`,6,16);x.textAlign='right';x.fillText(t<pre?`${Math.max(1,4-Math.floor(t/B))}…`:`${Math.max(0,Math.ceil(end-t))}s`,W-6,16);
    if(t>end){finish();return}requestAnimationFrame(draw)};
  const finish=async()=>{done=true;document.removeEventListener('keydown',key);
    const acc=(perfect+good*.6)/notes.length,g=acc>.92?'S':acc>.8?'A':acc>.65?'B':acc>.45?'C':'D';
    setPop2('Studio','Take '+(g==='S'||g==='A'?'locked':'done'),`<div class="rgRes"><b class="grade">${g}</b><div><p>Accuracy <b>${Math.round(acc*100)}%</b></p><p>Perfect ${perfect} · Good ${good} · Miss ${miss}</p><p>Max combo ${maxc}</p></div></div>`,'<button>Continue</button>');
    AU.play(acc>.65?'good':'bad');if(acc>.8)AU.ad('yeah');
    await new Promise(r=>{$('#popCh').onclick=r});$('#pop').classList.remove('on');
    if(prevMusic)AU.music(prevMusic);else AU.home();res(acc)};
  AU.play('riser');requestAnimationFrame(draw);
});
function setPop2(tag,title,html,btns){$('#popTag').textContent=tag;$('#popTitle').textContent=title;$('#popText').innerHTML=html;$('#popCh').innerHTML=btns;$('#popCh').onclick=null;$('#pop').classList.add('on')}
}

// ---------- scuffles: k is how it goes for you (win, lose, draw, brawl, jumped) ----------
{const LK=o=>Object.assign({},DEFLOOK,o||{}),pk=a=>a[Math.floor(Math.random()*a.length)];
const GUYS=[{skin:'#8a5a38',hair:'twists',top:'hoodie',topCol:'#1d2a44',bottom:'cargo',botCol:'#111111',shoes:'skate'},{skin:'#c48b62',hair:'buzz',top:'longtee',topCol:'#e8e6e0',bottom:'stack',botCol:'#1b2a44',shoes:'runner'},{skin:'#45291a',hair:'dreads',top:'tee',topCol:'#0b0b0c',bottom:'sweats',botCol:'#3a3a3d',shoes:'runner'},{skin:'#6e432a',hair:'cornrows',top:'puffer',topCol:'#5d0a12',bottom:'sweats',botCol:'#0b0b0c',shoes:'runner'}];
CINE.scrap=(s,c)=>{const L=c.looks||GUYS,n=c.n||1,at=[[.95,0,.95,-2.36],[-1.35,0,-1.3,.75],[2.45,0,-.7,-1.1],[.35,0,-1.95,.05]];
  return {scene:c.sc||'street',opts:Object.assign({label:c.lb||'Outside · 1 AM',npcs:Array.from({length:n},(_,i)=>({look:LK(L[i%L.length]),mode:i?pk(['argue','cheer','talk']):'guard',p:at[i%4].slice(0,3),ry:at[i%4][3]}))},c.opts||{}),music:c.music===undefined?'rage':c.music,fx:c.fx,shots:m=>{const P=m.P,sh=[];
    sh.push({a:[P[0]-1.5,P[1]+1.5,P[2]+3.3],b:[P[0]-1,P[1]+1.5,P[2]+2.7],la:[P[0]+.45,P[1]+1.25,P[2]+.4],d:c.l0?2.3:1.3,line:c.l0||'',sfx:'heart',on:()=>{G3.over('p','guard');G3.pair('p',0,c.l0?2.3:1.3)}});
    sh.push(fightShot(m,0,c.k,{sfx:'riser',o:{cold:c.cold}}));
    if(c.hug)sh.push({a:[P[0]+1.9,P[1]+1.5,P[2]+3.1],b:[P[0]+1.5,P[1]+1.45,P[2]+2.6],la:[P[0]+.4,P[1]+1.1,P[2]+.4],d:4.6,line:c.l1||'',on:()=>{G3.over(0,null);G3.setMode(0,'talk');G3.act('p','getup');G3.later(2.2,()=>G3.duo('p',0,'hug',{stay:1}))}});
    else if(c.l1)sh.push({a:[P[0]+.6,P[1]+(/lose|jumped/.test(c.k)?2.3:1.75),P[2]+1.7],b:[P[0]+.35,P[1]+(/lose|jumped/.test(c.k)?2.1:1.7),P[2]+1.35],la:[P[0],P[1]+(/lose|jumped/.test(c.k)?.4:1.6),P[2]],d:2.4,line:c.l1,sfx:c.cops?'siren':undefined,on:/lose|jumped/.test(c.k)?undefined:()=>{G3.over('p',null);G3.over(0,null);G3.setMode(0,'talk');G3.pair('p',0,2.4)}});
    return sh}}};
}
