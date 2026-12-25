// UNDAGROUND · SPECIAL FRIENDS — Infantladen, Beamdull600, Webbsplurg and Smudgo. Not rivals, not bosses: people you earn your way into knowing.
// Fictional characters: their names and every line here are made up. Each has a sampled theme song (themes.js); Beamdull600 has a voice line;
// Smudgo does his stream intro (thumbs down, zoom, name card, the sound) every time you deal with him.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc2=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const vsCard=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub}</p></div>`;
const FR={
 infant:{n:'Infantladen',N:'INFANTLADEN',s:'she',o:'her',p:'her',theme:'infant',sk:74,g:'pluggnb',cd:3,
  role:'Special friend · tomboy, sad songs, will fight you',tag:'skates, hoops, roasts everybody, sings like an angel',
  look:{body:'f',skin:'#a8714d',hair:'short',hairCol:'#1a120d',hat:'trucker',hatCol:'#0b0b0c',top:'hoodie',topCol:'#3a3a3d',bottom:'cargo',botCol:'#2a2a2e',shoes:'skate',shoeCol:'#141414',neck:'beads',ears:'studs',pierce:'brow',grill:'braces',tats:'forearms',gloves:'fingerless',lash:'none'},
  need:s=>s.fans>=6000&&released().length>=2,needTxt:['6K fans','2 released songs'],prog:s=>[s.fans>=6000,released().length>=2],
  gift:'neck:beads',giftName:'bead necklace',
  perks:['her notes on your melodies: <b>+3 quality</b> on every song','<b>+5 quality</b> instead, <b>+2 clout</b> a month and her <b>bead necklace</b>'],
  hang:['A skate session in an empty parking garage. She landed everything. You landed on your back. She filmed it and posted it.','One-on-one at the court by her building. She won 21 to 6 and talked the whole time.','She dragged you to the army surplus store and made you try on cargo pants for an hour. "Pockets are a lifestyle."','You sat on a curb outside the corner store and wrote hooks on receipts. She called yours mid, then stole one.'],
  quotes:['Don\'t call me cute. I will put you through that fence.','This song is about a boy who never texted back. Tell anyone and you\'re dead.','Sing it softer. Sad songs are quiet. Also, your jump shot is ugly.','Your fit is fine. Fine is not a compliment, bro.','Race you to the corner store. Loser buys.'],
  hangSoft:['She saw the skirt and went quiet for a full minute. Then she asked where you got it, very softly, looking at the ground.','A thrift run where she held every door for you and kept saying "that\'s so cute on you" under her breath.','She put her hoodie on you over the skirt. She says you looked cold. You did not look cold.','Rooftop at sunset. She sang you the song she never plays anyone, and her voice cracked on the last line.'],
  quotesSoft:['…you wore that for me? No. Shut up. It\'s cute. You\'re cute.','I\'m not blushing. It\'s cold out.','Okay, I take back everything I ever said. The skirt goes hard.','Sit closer. For the photo. Only for the photo.','Don\'t tell anyone I\'m like this. I have a reputation.'],
  special:['Let her style you','Skate shop, army surplus, one thrift run. Clout up. Every 3 months.']},
 beam:{n:'Beamdull600',N:'BEAMDULL600',s:'he',o:'him',p:'his',theme:'beam',sk:66,g:'rage',cd:2,
  role:'Special friend · professional goofball',tag:'booms, chaos and zero explanations',
  look:{body:'m',skin:'#6a4029',hair:'sponge',hairCol:'#0e0b09',top:'tee',topCol:'#ecebe6',bottom:'shorts',botCol:'#151518',shoes:'runner',shoeCol:'#e8e6e0',tats:'forearms',beard:'stache'},
  need:s=>s.fans>=2500&&(s.hype>=25||s.clout>=20),needTxt:['2.5K fans','25 hype or 20 clout'],prog:s=>[s.fans>=2500,s.hype>=25||s.clout>=20],
  perks:['he keeps you laughing: <b>+4 mood</b> a month, and skits with him can go viral','<b>+8 mood</b> and <b>−1 heat</b> a month, and viral skits twice as often'],
  hang:['You drove around for three hours. He narrated every stop sign.','He taught you a dance. He made it up while teaching it.','Gas station, 2 AM, forty minutes of hand signs at a phone camera. Best night all month.','He played you a song with no words, just booms. Then a song that was only words. Genius, probably.'],
  quotes:['How old u is?','I don\'t write nothing down. It\'s all up here. And sometimes over there.','We not even recording. I just like saying stuff.','Bro asked what it means. It means booms.'],
  special:['Film a skit with him','Pure nonsense. Could go viral. Every 2 months.']},
 webb:{n:'Webbsplurg',N:'WEBBSPLURG',s:'he',o:'him',p:'his',theme:'webb',sk:88,g:'jerk',cd:6,
  role:'Special friend · respected in the underground',tag:'the underground listens when he talks',
  look:{body:'m',skin:'#dcb49a',hair:'shag',hairCol:'#d8c69a',hairTip:'#141110',top:'slogantee',topCol:'#0d0d0f',bottom:'slim',botCol:'#151518',shoes:'skate',shoeCol:'#141414',ears:'hoops'},
  need:s=>s.fans>=20000&&s.rep>=45,needTxt:['20K fans','45 rep'],prog:s=>[s.fans>=20000,s.rep>=45],
  gift:'top:slogantee',giftName:'slogan tee',
  perks:['his word carries: <b>+1 rep</b> and <b>+1% fans</b> a month, and he runs out as your <b>guest in boss fights</b>','<b>+2 rep</b> and <b>+2% fans</b> a month, every boss you haven\'t beaten loses <b>1 aura</b> a month, and his <b>slogan tee</b>'],
  hang:['A basement show you\'d never have found alone. He knew everybody there. Now they know you.','Midnight session. He made four songs. You made one, and it\'s your best.','He listened to your whole vault in silence, then pointed at one song: "that one."','Corner booth, cold fries, two hours about who in the scene is real.'],
  quotes:['Stop chasing what\'s working. Make what\'s next.','Everybody\'s copying everybody. Don\'t.','I don\'t care how many people heard it. Who heard it?','The underground is small. People remember who was real.'],
  special:['Ask for a co-sign','One post from him moves the whole scene. Every 6 months.']},
 smudgo:{n:'Smudgo',N:'SMUDGO',s:'he',o:'him',p:'his',theme:'smudgo',sk:58,g:'rage',cd:3,
  role:'Special friend · reaction streamer',tag:'the loudest reaction streamer online',
  look:{body:'m',skin:'#3e2417',hair:'starburst',hairCol:'#0c0b0c',top:'blazer',topCol:'#121214',bottom:'slim',botCol:'#0b0b0c',shoes:'lowtop',shoeCol:'#111',neck:'pearlcross',ears:'studs',pierce:'dermals'},
  need:s=>s.fans>=3000&&released().length>=1&&s.clout>=10,needTxt:['3K fans','1 released song','10 clout'],prog:s=>[s.fans>=3000,released().length>=1,s.clout>=10],
  gift:'neck:pearlcross',giftName:'pearl cross chain',
  perks:['his chat clips you every week: <b>+3 hype</b> and <b>+2% fans</b> a month','<b>+5 hype</b>, <b>+3% fans</b> and <b>+2 clout</b> a month, clip-farming costs you <b>no rep</b>, and his <b>pearl cross chain</b>'],
  hang:['Eleven hours on stream. You were in the background of nine of them. Chat named your chair.','He reacted to the same song of yours fourteen times. He stood up for the drop every time.','Two in the morning, a gas station, a ring light, his whole chat yelling your name.','He lost a video game on stream, unplugged everything, then plugged it all back in and said "anyway."'],
  quotes:['Chat. Chat. CHAT. Run that back.','This the hardest thing I\'ve heard all year. I\'m not even playing.','Certified. Certified. That\'s certified.','Thumbs down for the haters. Way down.','Hold on. Hold on. Let it breathe.'],
  special:['Go on his stream','He reacts to your latest song live. Fans and streams up. Every 3 months.']},
 solo:{n:'Solo',N:'SOLO',s:'he',o:'him',p:'his',theme:'solo',sk:72,g:'dark',cd:3,secret:1,
  role:'Special friend · beefing with everybody',tag:'Charlotte\'s loudest problem, at war with half the city',
  look:{body:'m',skin:'#4e2e1d',hair:'locpuffs',hairCol:'#0d0b0a',top:'emblemtee',topCol:'#0b0b0c',bottom:'slim',botCol:'#f0efea',shoes:'hitop',shoeCol:'#f0efea',neck:'glove',tats:'forearms',beard:'stache'},
  need:s=>s.city==='Charlotte'&&s.fans>=1500,needTxt:['???'],prog:s=>[false],
  gift:'neck:glove',giftName:'gold glove chain',
  perks:['the streets know you\'re with him: <b>+3 rep</b> a month, and your rivals get nervous','<b>+5 rep</b> and <b>+2 clout</b> a month, every boss on the ladder feels it, and his <b>gold glove chain</b>'],
  hang:['A gas station on the west side at 1 AM. He knew everybody who walked in. He had beef with two of them.','You rode around Charlotte for three hours. He pointed out every block he\'s not allowed on. It was most of them.','Wings, a parking lot and a phone call on speaker where he threatened a man over a parking spot. Then he asked about your mama.','He took you to his old high school gym. He got kicked out of it again.'],
  quotes:['Grab your mama.','Aye. Grab your mama real quick.','Nah for real. Go grab your mama.','Who that is? Don\'t worry about it. Grab your mama.','I ain\'t even gon lie to you. Grab your mama.','Everybody in this city an opp. Except you. And your mama. Grab her.'],
  special:['Ride through the city with him','He settles your beef his way. Rep and clout up, heat up. Every 3 months.']},
 rbmax:{n:'Recordboymax',N:'RECORDBOYMAX',s:'he',o:'him',p:'his',theme:'rbmax',sk:64,g:'jerk',cd:3,
  role:'Special friend · streamer, beatmaker, Song Wars host',tag:'the streamer who turns rappers into songs live, and hosts Song Wars',
  look:{body:'m',skin:'#9c6646',hair:'buzz',hairCol:'#0d0b0a',hat:'fitted',hatCol:'#26271a',top:'maxtee',topCol:'#0c0c0d',bottom:'slim',botCol:'#1a1a1c',shoes:'lowtop',shoeCol:'#efeee9',neck:'icecross',tats:'sleeves',beard:'goatee',ears:'studs'},
  need:s=>s.fans>=2500&&s.prod>=10,needTxt:['2.5K fans','Beats 10+'],prog:s=>[s.fans>=2500,s.prod>=10],
  gift:'hat:fitted',giftName:'fitted cap',
  perks:['you watch him cook every night: <b>+1 beats</b> and <b>+1 flow</b> a month','he plays your songs on stream: <b>+2% fans</b> a month, and Song Wars pay out <b>double</b>, plus his <b>fitted cap</b>'],
  hang:['Six hours on his stream. He made eleven beats. Chat named every one of them.','He showed you his drum kit folder. It has four thousand kicks in it. He knows all of them by name.','You sat off camera eating wings while he judged a beat battle. He let you break the tie.','He made a beat out of you saying "nah" into the mic. It goes crazy. You hate that it goes crazy.'],
  quotes:['Chat. CHAT. We cooking.','Run it back. Run it back right now.','Who made this beat? Put the producer in the chat.','Type 1 if this a hit, type 2 if it\'s not. ...Okay chat that\'s a lot of 2s.','That\'s crazy. That\'s actually crazy.','We not leaving till this is done.'],
  special:['Go in the booth on his stream','He makes the beat live, you write and record on stream. Song in your vault, fans, beats and flow up. Every 3 months.']},
 scare:{n:'scaretakinn',N:'SCARETAKINN',s:'he',o:'him',p:'his',theme:'scare',sk:70,g:'plugg',cd:3,
  role:'Special friend · next up · his own beats, his own flow',tag:'the rookie everybody says is next: beats nobody else makes, a flow nobody can copy',
  look:{body:'m',skin:'#4a2c1c',hair:'buzz',hairCol:'#0d0b0a',hat:'flowerbeanie',hatCol:'#26232a',eyes:'specs',top:'tee',topCol:'#efefea',bottom:'cargo',botCol:'#141416',shoes:'lowtop',shoeCol:'#ecebe6',bag:'backpack',hold:'cash',beard:'goatee',ears:'studs'},
  need:s=>s.months>=4&&s.prod>=8,needTxt:['4 months in','Beats 8+'],prog:s=>[s.months>=4,s.prod>=8],
  gift:'hat:flowerbeanie',giftName:'flower-patch beanie',
  perks:['you trade beats and flows every week: <b>+1 beats</b>, <b>+1 flow</b> a month and <b>+2 quality</b> on every song','his rise pulls you up with him: <b>+2% fans</b> and <b>+3 hype</b> a month, plus his <b>flower-patch beanie</b>'],
  hang:['He played you thirty beats off his laptop. Every one sounds like a different planet. He has names for none of them.','You rode around with him counting cash he made off one show. He counted it twice. "Rookie money," he said. It was not rookie money.','He freestyled a whole verse in a pocket you didn\'t know the beat had. You asked him to do it again. He couldn\'t. He did a different one instead.','Fast food at 3 AM. He drew the next album cover on a napkin. Then he ate on the napkin.'],
  quotes:['Rookie of the year. Write it down.','I don\'t make beats that sound like other beats.','Find the pocket nobody\'s in. Then live there.','Last month nobody knew me. Watch next month.','Every time somebody copies my flow I just make a new one.','I count it twice. Every time.'],
  special:['Cook up with him','He builds a beat from scratch while you find a pocket on it nobody has used. Song in your vault, beats and flow up. Every 3 months.']}};
const IDS=Object.keys(FR);
window.FRIENDS=FR;window.FGIFT={'neck:beads':'Infantladen','top:slogantee':'Webbsplurg','neck:pearlcross':'Smudgo','neck:glove':'Solo','hat:fitted':'Recordboymax','hat:flowerbeanie':'scaretakinn'};
Object.assign(NPC,{infant:FR.infant.look,beam:FR.beam.look,webb:FR.webb.look,smudgo:FR.smudgo.look,solo:FR.solo.look,rbmax:FR.rbmax.look,scare:FR.scare.look});
Object.assign(ACH,{f_infant:'Sweet and sad',f_beam:'Nobody named Molly',f_webb:'Noticed',f_smudgo:'Certified',f_solo:'Grab your mama',f_rbmax:'Chat knows your name',f_scare:'Next up',sw_champ:'Song Wars champion',sw_clip:'Clipped',f_all:'Inner circle'});
const LOOKF=id=>Object.assign({},DEFLOOK,FR[id].look);

// ---------- state ----------
const ensureF=()=>{if(!S)return;if(!S.friends)S.friends={};IDS.forEach(id=>{if(!S.friends[id])S.friends[id]={met:0,gift:0,sp:-99};if(S.rel[id]){S.rel[id].n=FR[id].n;S.rel[id].role=id==='infant'&&S.friends.infant.dating?'Special friend · dating you':FR[id].role}})};
const oldEnsure=window.ensureState;window.ensureState=()=>{oldEnsure&&oldEnsure();ensureF()};
const f=id=>S&&S.friends&&S.friends[id];
const met=id=>!!(f(id)&&f(id).met&&S.rel[id]);
const tier=id=>!met(id)?0:rel(id)>=75?2:rel(id)>=40?1:0;
const soft=()=>!!(S&&S.look&&S.look.body==='m'&&S.look.bottom==='skirt');window.infantSoft=soft;
const tierTxt=t=>t===2?'Close friend':t===1?'Friend':'Getting to know each other';
let smT=0;
const smIntro=()=>{if(performance.now()-smT<4500)return;smT=performance.now();if(S&&S.opts&&S.opts.cine===false){AU.vox&&AU.vox('smudgovox');return}cine('smudgo_intro',{})};
const vox=id=>{if(id==='beam'&&typeof AU!=='undefined'&&AU.vox)AU.vox('beamvox');if(id==='smudgo')smIntro()};
window.smudgoIntro=smIntro;
function meet(id,r0){ensureF();const C=FR[id];f(id).met=1;S.rel[id]={n:C.n,role:C.role,r:r0};ach('f_'+id);log(`You met <b>${C.n}</b>. Special friend unlocked: get close for perks.`,'big');if(window.PHONE&&PHONE.meetPic)PHONE.meetPic(id)}
window.friendTier=tier;

// ---------- cinematics: meeting them, hanging out ----------
CINE.infant_meet=mkScene({scene:'street',opts:{label:'Thrift store lot',npcs:[{look:LOOKF('infant'),mode:'talk'}]},music:'infant',card:()=>vsCard('✶ Special friend ✶','INFANTLADEN',FR.infant.tag),
  lines:()=>soft()?['After dark, the skate spot behind the only thrift store still open. A girl in a trucker hat is landing tricks.','Infantladen stops mid-push. She looks at the skirt, then at you, then at the ground. "…Hi. I like your… hi."','She is suddenly very interested in her shoelaces.']:
    ['After dark, the skate spot behind the only thrift store still open. A girl in a trucker hat is landing tricks and filming every one.','Infantladen: "You\'re the one with that sad song. It was good. Don\'t make it weird."','Braces, beads, a scraped elbow and a board under one arm.']});
CINE.beam_meet=mkScene({scene:'street',opts:{label:'Empty lot',npcs:[{look:LOOKF('beam'),mode:'talk'}]},music:'beam',card:()=>vsCard('✶ Special friend ✶','BEAMDULL600',FR.beam.tag),
  lines:()=>['An empty parking lot. Somebody in a white tee is doing hand signs at a phone camera.','Beamdull600: "How old u is, Molly?"','Nobody here is named Molly. He does not care.']});
CINE.webb_meet=mkScene({scene:'club',opts:{npcs:[{look:LOOKF('webb'),mode:'talk'}]},music:'webb',card:()=>vsCard('✶ Special friend ✶','WEBBSPLURG',FR.webb.tag),
  lines:()=>['A packed basement show. The crowd splits down the middle when he walks in.','Webbsplurg: "I heard your tape. You\'re not copying anybody. That\'s rare."','Every kid in the room is pretending not to stare at you two.']});
CINE.smudgo_meet=mkScene({scene:'photo',opts:{label:'Streamer house',npcs:[{look:LOOKF('smudgo'),mode:'talk'}]},music:'smudgo',card:()=>vsCard('✶ Special friend ✶','SMUDGO',FR.smudgo.tag),
  lines:()=>['A streamer house with a ring light in every room. Eighty thousand people are watching one guy react to your song.','Smudgo: "Chat. CHAT. Who made this? Get them in here. Now."','Spikes everywhere, pearls, a blazer over a tee. He points the camera at you.']});
CINE.solo_meet=mkScene({scene:'street',opts:{label:'West side · 1 AM',sign:'GAS 24H',npcs:[{look:LOOKF('solo'),mode:'talk'}]},music:'solo',card:()=>vsCard('✶ Special friend ✶','SOLO',FR.solo.tag),
  lines:()=>['A gas station on the west side at 1 AM. Somebody in white jeans is arguing with three people at once.','Solo: "You from here? I knew it. Grab your mama."','Two bunches of locs, a gold glove on his chain, beef with everybody in the lot. He is your friend now. You did not agree to this.']});
CINE.rbmax_meet=mkScene({scene:'studio',opts:{label:'● LIVE · 41K watching',npcs:[{look:LOOKF('rbmax'),mode:'talk'}]},music:'rbmax',card:()=>vsCard('✶ Special friend ✶','RECORDBOYMAX',FR.rbmax.tag),
  lines:()=>['A gaming chair, three monitors, a ring light and forty thousand people in the chat.','Recordboymax: "Chat, they actually picked up. You\'re live. Say what\'s up."','The chat moves too fast to read. It\'s all your name.']});
CINE.rbmax_booth=mkScene({scene:'studio',opts:{label:'● LIVE · in the booth',npcs:[{look:LOOKF('rbmax'),mode:'talk'}]},music:'rbmax',lines:()=>['He builds the beat from nothing while chat argues about the 808.','Recordboymax: "Go in. Don\'t write it. Just go."','Red light on. Forty thousand people listening.']});
CINE.solo_mama=mkScene({scene:()=>{const h=HOMES.find(x=>x[0]===S.home);return h?h[3]:'bedroom'},opts:()=>({npcs:[{look:LOOKF('solo'),mode:'talk',p:[.6,0,1.2]},{look:Object.assign({},DEFLOOK,NPC.mom),mode:'idle',p:[-.6,0,1.1]}]}),music:'solo',
  lines:()=>['You actually grabbed your mama. Solo stood up when she walked in.','Solo: "Ma\'am. Finally."','Two hours later they\'re still talking. Nobody will tell you about what.']});
// his intro, every time: dead stare, thumbs down, the sound hits, snap zoom, vignette, the name card
CINE.smudgo_intro=(s,c)=>({scene:'photo',music:null,opts:{label:'',npcs:[{look:LOOKF('smudgo'),mode:'thumbsdown',p:[2.7,0,.5],ry:0}]},shots:m=>{
  const n=m.N[0].p,X=n[0],Z=n[2],vg=on=>{const e=document.getElementById('cine');if(e)e.classList.toggle('smVig',on)};
  const fol=s&&s.friends&&s.rel.smudgo?(2.1+rel('smudgo')/40).toFixed(1)+'M':'2.1M';
  return [{a:[X+.1,1.55,Z+1.5],b:[X+.08,1.55,Z+1.44],la:[X+.04,1.47,Z],d:.55,on:()=>vg(false)},
    {a:[X+.08,1.55,Z+1.44],b:[X+.07,1.55,Z+1.4],la:[X+.04,1.47,Z],d:.36,on:()=>{AU.vox&&AU.vox('smudgovox')}},
    {a:[X+.06,1.66,Z+1.02],b:[X+.05,1.67,Z+.88],la:[X+.06,1.63,Z],d:2.75,on:()=>vg(true),card:`<div class="smCard"><b>smudgo <i>✓</i></b><span>Certified Streamer</span><span>${fol} followers</span></div>`}]}});
CINE.scare_meet=mkScene({scene:'mansion',opts:{label:'A rented house, too big for one rookie',npcs:[{look:LOOKF('scare'),mode:'talk'}]},music:'scare',card:()=>vsCard('✶ Special friend ✶','SCARETAKINN',FR.scare.tag),
  lines:()=>['A rented house with a chandelier nobody asked for. A beat is coming out of a laptop speaker that sounds like nothing you\'ve heard.','scaretakinn: "You hear that? Nobody makes that. I made that this morning."','Beanie with a little flower on it, black frames, a white tee, a backpack he never takes off, and a stack of cash he keeps counting. Every blog says he\'s next.']});
CINE.scare_cook=mkScene({scene:'studio',opts:{label:'Cooking up',npcs:[{look:LOOKF('scare'),mode:'idle'}]},music:'scare',lines:()=>['He builds the drums first, then deletes half of them. "Space is a sound too."','scaretakinn: "Don\'t ride it like everybody. Find the pocket nobody\'s in."','You find it on the fourth try. He nods once. That\'s the whole compliment.']});
IDS.forEach(id=>{const C=FR[id];CINE[id+'_hang']=mkScene({scene:id==='webb'?'club':id==='smudgo'?'photo':id==='scare'?'studio':'street',opts:{label:C.n,npcs:[{look:LOOKF(id),mode:'talk'}]},music:C.theme,
  lines:(s,c)=>[c.l0||`Out with ${C.n}.`,`${C.n}: "${c.l1||pk(id==='infant'&&soft()?C.quotesSoft:C.quotes)}"`,c.l2||'']})});
// v9.7.3: Beamdull600's voice line plays inside his cinematics, on the shot where he talks, so it lines up with "How old u is, Molly?" and plays in Intros replays too
['beam_meet','beam_hang'].forEach(k=>{const f=CINE[k];if(!f)return;CINE[k]=(s,c)=>{const r=f(s,c),sh=r.shots;r.shots=m=>{const L=sh(m),i=L.findIndex(x=>/^Beamdull600:/.test(x.line||'')),x=L[i>=0?i:Math.min(1,L.length-1)];if(x){const o=x.on;x.on=mm=>{if(o)o(mm);vox('beam')}}return L};return r}});

// ---------- what they do for you ----------
const oq=window.qBonus;window.qBonus=()=>(oq?oq():0)+(tier('infant')===2?5:tier('infant')===1?3:0)+(tier('scare')>=1?2:0);
const weaken=n=>{if(S.bosses)Object.values(S.bosses).forEach(b=>{if(!b.beat)b.aura=Math.max(50,b.aura-n)});if(S.boss&&!S.boss.crowned)S.boss.aura=Math.max(55,S.boss.aura-n)};
const oldHook=window.HOOK_month;
window.HOOK_month=()=>{oldHook&&oldHook();if(!S)return;ensureF();
  const ti=tier('infant'),tb=tier('beam'),tw=tier('webb'),ts=tier('smudgo');
  if(ts){add('hype',ts===2?5:3);add('fans',Math.round(S.fans*(ts===2?.03:.02)));if(ts===2)add('clout',2)}
  if(ti===2)add('clout',2);
  {const F=f('scare');if(F){if(F.fans==null)F.fans=9000;const k=rnd(.08,.16);F.fans=Math.round(F.fans*(1+k));F.up=Math.round(k*100)}}
  const tsc=tier('scare');if(tsc){add('prod',1);add('skill',1);if(tsc===2){add('fans',Math.round(S.fans*.02));add('hype',3)}}
  const trb=tier('rbmax');if(trb){add('prod',1);add('skill',1);if(trb===2)add('fans',Math.round(S.fans*.02))}
  const tso=tier('solo');if(tso){add('rep',tso===2?5:3);if(S.rivals&&S.rivals.length){const r=pk(S.rivals);if(S.rel[r.id])relAdd(r.id,-1)}if(tso===2){add('clout',2);weaken(1)}}
  if(tb){add('mood',tb===2?8:4);if(tb===2)add('heat',-1);
    if(chance(tb===2?.22:.11)){const g=Math.round(400+S.fans*rnd(.02,.05));add('fans',g);add('hype',4);log(`A skit you filmed with Beamdull600 went viral out of nowhere. +${fmt(g)} fans.`,'good')}}
  if(tw){add('rep',tw);add('fans',Math.round(S.fans*.01*tw));if(tw===2)weaken(1)}
  IDS.forEach(id=>{const F=f(id),C=FR[id];if(C.gift&&tier(id)===2&&!F.gift){F.gift=1;S.owned[C.gift]=1;log(`<b>${C.n}</b> gave you ${C.p} ${C.giftName}. It's in your wardrobe now.`,'big')}});
  if(IDS.filter(id=>!FR[id].secret).every(id=>tier(id)===2))ach('f_all')};
// the surprise guest in boss fights (round 3)
window.friendGuest=()=>{if(!S||!S.friends)return null;
  if(met('solo')&&rel('solo')>=60&&chance(.5))return {n:'Solo',id:'solo',d:32,line:'Solo walked out with eleven people behind him, pointed at the other side, then leaned into your mic: "Grab your mama." Nobody knows why. The room went insane.'};
  if(met('scare')&&rel('scare')>=60&&chance(.4))return {n:'scaretakinn',id:'scare',d:34,line:'scaretakinn walked out, cut the beat, and played one of his own off his phone through the PA. Nobody had heard anything like it. The room lost its mind, then found it again on the drop.'};
  if(tier('webb')>=1)return {n:'Webbsplurg',id:'webb',d:42,line:'Webbsplurg walked out from backstage. The room went silent, then lost its mind.'};
  if(met('infant')&&rel('infant')>=60)return {n:'Infantladen',id:'infant',d:34,line:'Infantladen ran out and sang the hook so softly the whole room went quiet to hear her. Devastating.'};
  if(met('smudgo')&&rel('smudgo')>=60)return {n:'Smudgo',id:'smudgo',d:28,line:'Smudgo ran out filming, stopped dead center stage, threw a thumbs down at the other side, and the whole room screamed his intro.',on:()=>AU.vox&&AU.vox('smudgovox')};
  if(met('beam')&&rel('beam')>=60)return {n:'Beamdull600',id:'beam',d:30,line:'Beamdull600 ran out, grabbed the mic, said one sentence nobody understood, and the crowd went insane.',on:()=>vox('beam')};
  return null};

// ---------- their profiles ----------
function hang(id){const C=FR[id],sf=id==='infant'&&soft();relAdd(id,ri(7,11)+(sf?ri(4,7):0));add('mood',ri(4,8)+(sf?4:0));if(id==='smudgo'||(S.opts&&S.opts.cine===false))vox(id);if(id!=='smudgo')cine(id+'_hang',{});
  let t=pk(sf?C.hangSoft:C.hang);if(id==='infant'&&!sf&&chance(.3)){add('mood',-2);t+=' On the way home she roasted your shoes for ten straight minutes.'}
  result(C.n,t,'Special friend','good')}
function collab(id){const C=FR[id],g=makeSong({feat:C.n,q:clamp(S.skill*.6+C.sk*.45+rnd(-2,9),5,99),g:C.g});relAdd(id,8);vox(id);cine(id+'_hang',{l0:'Studio. Lights low. Phones off.'});result('Collab',`"${g.t}" feat. ${C.n} is in the vault. Grade ${grade(g.q)}.`,'New song','bass')}
function special(id){const C=FR[id];f(id).sp=S.months;let t;
  if(id==='infant'){add('clout',ri(5,8));add('hype',4);relAdd(id,soft()?8:4);t=soft()?'She styled you around the skirt: her hoodie, her chain, your boots. She took two hundred photos and posted one. Everybody wants to know who styled you.':'Cargos, a hoodie three sizes too big, skate shoes she beat up herself. The fit pics did numbers. Everybody wants to know who styled you.'}
  else if(id==='beam'){vox(id);relAdd(id,5);add('mood',6);if(chance(.45+tier(id)*.1)){const g=Math.round(800+S.fans*rnd(.03,.08));add('fans',g);add('hype',10);add('clout',3);t=`Forty seconds of complete nonsense. +${fmt(g)} fans by morning. Nobody can explain why it works.`}else t='It made no sense. 300 views. You both watched it forty times and cried laughing.'}
  else if(id==='smudgo'){vox(id);relAdd(id,5);const L=released().sort((a,b)=>b.rel-a.rel)[0],g=Math.round(600+S.fans*rnd(.04,.07));add('fans',g);add('hype',8);add('clout',3);
    if(L){L.boost=Math.max(L.boost,1)*1.8;L.mst=Math.round(L.mst*1.5);t=`He played "${L.t}" four times in a row, stood up for every drop, and made chat spam your name. +${fmt(g)} fans, and the song is moving again.`}
    else t=`No song out yet, so he reacted to your freestyle instead. Chat loved it. +${fmt(g)} fans.`}
  else if(id==='rbmax'){f(id).sp=S.months;cine('rbmax_booth',{});enqueue(async()=>{const sc=window.studioSession?await studioSession('In the booth · live on stream',{bars:3,mode:'song',g:pk(['jerk','rage','pluggnb','plugg']),by:'Recordboymax',keep:1}):.6;
      const tk=window.TAKES&&TAKES.last,g=makeSong({q:clamp(sc*55+S.skill*.35+FR.rbmax.sk*.25+rnd(-3,5),5,99),g:tk?tk.g:pk(['jerk','rage','pluggnb','plugg'])});if(tk)TAKES.keep(g);const fg=Math.round(300+S.fans*(.02+sc*.05));add('fans',fg);add('prod',ri(2,4));add('skill',ri(2,4));relAdd(id,6);
      await popup({tag:'Special friend',title:'In the booth',text:`<p>"${esc2(g.t)}" (prod. Recordboymax) is in your vault. Grade ${grade(g.q)}.</p><p>${sc>.7?'Chat called it the best one of the month.':sc>.45?'Chat was split. The replays were not.':'Chat was quiet. He kept it anyway.'} +${fmt(fg)} fans.</p>`,choices:['Continue']});render();save()});return}
  else if(id==='scare'){cine('scare_cook',{});const g=makeSong({q:clamp(S.skill*.5+S.prod*.25+C.sk*.3+rnd(-2,10),5,99),g:pk(['plugg','pluggnb','jerk','digi'])});g.p='scare';add('prod',ri(2,3));add('skill',ri(2,3));relAdd(id,6);
    t=`"${esc2(g.t)}" (prod. scaretakinn) is in your vault. Grade ${grade(g.q)}. ${g.q>=60?'He played it back twice and said "okay. okay." That\'s a lot, from him.':'He said the beat carried you. He\'s right. You\'re still keeping it.'}`;result(C.special[0],t,'Special friend','good');return}
  else if(id==='solo'){relAdd(id,6);add('rep',6);add('clout',5);add('heat',6);weaken(3);const r=S.rivals&&S.rivals.length?pk(S.rivals):null;if(r&&S.rel[r.id])relAdd(r.id,-8);
    t=`Three hours, every side of the city. ${r?`Somehow you ended up outside ${r.n}'s studio. Solo did all the talking. ${r.n} posted a peace sign the next morning.`:'Everybody you passed nodded at you.'} On the way home: "Tell your mama I said wassup."`;
    if(MAT()&&chance(.12)&&!S.caseQ){S.caseQ={c:'disorderly conduct',sev:1,m:S.months+2};t+=' Then the blue lights. Solo ran. You did not. Court date in two months.'}}
  else{add('rep',6);add('clout',6);const g=Math.round(S.fans*.04);add('fans',g);weaken(5);relAdd(id,3);t=`He posted your song with no caption. That was enough. +${fmt(g)} fans, and every boss on the ladder felt it.`}
  if(id!=='smudgo')cine(id+'_hang',{});result(C.special[0],t,'Special friend','good')}
const oldPE=window.personExtra;
window.personExtra=(id,p,rows)=>{oldPE&&oldPE(id,p,rows);const C=FR[id];if(!C||!met(id))return;vox(id);if(id==='solo'){const F=f('solo');F.mama=(F.mama||0)+1;toast(`"${pk(C.quotes)}"`,'Solo')}const F=f(id),t=tier(id),r=rel(id),wait=C.cd-(S.months-F.sp);
  rows.unshift({sec:'Special friend'},
    {t:tierTxt(t),d:t===2?'Every perk unlocked.':t===1?'Reach 75 to become close friends.':'Reach 40 to become friends.',right:`<span class="grade">${r}/${t===2?100:t===1?75:40}</span>`,keep:1,fn:()=>{}},
    {t:'Friend perk (40+)',d:C.perks[0],lock:t>=1?0:1,right:`<span class="grade">${t>=1?'Active':'40+'}</span>`,keep:1,fn:()=>{}},
    {t:'Close friend perk (75+)',d:C.perks[1],lock:t>=2?0:1,right:`<span class="grade">${t>=2?'Active':'75+'}</span>`,keep:1,fn:()=>{}},
    ...(id==='infant'&&soft()?[{t:'She\'s soft on you',d:'Only you, only like this. Bigger bonds, sweeter lines.',keep:1,fn:()=>{}}]:[]),
    ...(id==='infant'&&F.dating?[{t:'Date night',d:soft()?'She planned the whole thing.':'She\'s yours, but she\'s tougher when you\'re not in the skirt.',e:1,cost:300,fn:infDate}]:[]),
    ...(id==='rbmax'?[{t:'Enter Song Wars',d:'Random beat, one hour, chat votes. Three rounds against whoever he booked.',e:2,lock:window.songWarsLock?songWarsLock():0,fn:()=>window.songWars&&songWars()}]:[]),
    ...(id==='scare'?[{t:'His rise',d:`${fmt(F.fans||9000)} fans and climbing (+${F.up||10}% last month). Every blog has him on a "next up" list.`,right:'<span class="grade">↑</span>',keep:1,fn:()=>{}}]:[]),
    ...(id==='solo'&&S.rel.mom?[{t:'Grab your mama',d:F.mamaDone?'She asks about him every week now.':`He has asked ${F.mama||1} time${(F.mama||1)>1?'s':''}. Just do it.`,e:1,fn:grabMama}]:[]),
    {t:'Hang out',d:'Time together. Bond up, mood up.',e:1,fn:()=>hang(id)},
    ...(window.PHONE&&PHONE.cam?[{t:'Take a picture together',d:PHONE.shots(id)?`${PHONE.shots(id)} so far. They're in your phone.`:'No pictures together yet. Fix that.',defer:1,fn:()=>PHONE.cam(id)}]:[]),
    {t:'Make a song together',d:`${C.n} on the song.`,e:2,lock:r<30?'Get closer first (30+)':0,fn:()=>collab(id)},
    {t:C.special[0],d:C.special[1],e:1,lock:r<50?'Get closer first (50+)':wait>0?`Again in ${wait} month${wait>1?'s':''}`:0,fn:()=>special(id)})};
function grabMama(){const F=f('solo');relAdd('solo',F.mamaDone?4:14);relAdd('mom',F.mamaDone?3:8);add('mood',6);cine('solo_mama',{});
  if(!F.mamaDone){F.mamaDone=1;result('Grab your mama','You grabbed your mama. Solo stood up, took his hat off, and said "Ma\'am. Finally." They talked for two hours. You were not invited to the conversation. On the way out she said "I like him." He has not mentioned your mama since. He mentions her the next day.','Solo','good')}
  else result('Grab your mama',pk(['Your mama made him a plate. He ate two. "See? I told you."','They watched a cooking show together and argued about seasoning. You went to bed.','He fixed the screen door. Nobody asked him to. "That\'s your mama, that\'s my mama."','She calls him by his government name now. He lets her.']),'Solo','good')}
function infDate(){const sf=soft();relAdd('infant',sf?10:4);add('mood',sf?12:5);if(S.rel.partner&&S.rel.partner.n)S.cheat=true;cine('infant_date',{});
  result('Date night',sf?'A sweaty basement show, a slice on the curb, then her hoodie on your shoulders until 4 AM. She walked you home and kissed you at the door.':'She beat you at pool, made you carry her board and called you "bro" all night. She still held your hand on the walk home.','Infantladen','good')}
CINE.infant_soft=mkScene({scene:'street',opts:{label:'Skate spot',npcs:[{look:LOOKF('infant'),mode:'pose'}]},music:'infant',lines:()=>['The skate spot, golden hour. She stopped skating ten minutes ago.','Infantladen: "I wasn\'t looking. I was looking at the… parking sign."','You do a little spin. She makes a noise you\'ve never heard a human make.']});
CINE.infant_date=mkScene({scene:'street',opts:{label:'Corner store, 3 AM',sign:'OPEN 24H',npcs:[{look:LOOKF('infant'),mode:'talk'}]},music:'infant',lines:()=>soft()?['3 AM. Two slices, one curb, her hoodie on your shoulders.','Infantladen: "If you tell anybody I was nice to you, I\'m denying it."','She leans on your shoulder anyway.']:['3 AM. She\'s doing kickflips in the parking lot while you hold the drinks.','Infantladen: "Hold my drink. Hold my board. Hold my hand. Kidding. Unless."','You hold her hand.']});
// Beamdull600's voice line and Smudgo's intro fire whenever you open their profile (personExtra above) or do anything with them

// ---------- the storylines ----------
const FRIEND_EVENTS=[
{id:'infant_meet',w:8,once:1,c:s=>!met('infant')&&FR.infant.need(s),cine:'infant_meet',t:'INFANTLADEN',
 x:()=>'<p><b>Infantladen</b> is the toughest girl in the underground with the sweetest voice in it: she skates, hoops, roasts everybody, then sings the saddest songs you\'ve ever heard over pluggnb beats. She just rolled up on you outside a thrift store.</p><p>She\'s a <b>special friend</b>: get close to unlock her perks. She\'s rough on everybody. Almost everybody.</p>',
 ch:[['Compliment the fit',s=>soft()?(meet('infant',34),'"Me? You\'re the one in the skirt." She went red and put her number in your phone with a bow emoji. Then deleted the bow. Then put it back.'):(meet('infant',20),add('clout',2),'"It\'s cargos and a hoodie, bro. Calm down." She showed you the receipts anyway. Nine dollars total.')],
     ['Tell her her songs made you cry',s=>soft()?(meet('infant',36),'"…Really?" Her voice went tiny. "That\'s… thanks." She looked away so you wouldn\'t see her smile. You saw.'):(meet('infant',26),'"Good. Cry more." She punched your shoulder way too hard. That means she likes you.')],
     ['Race her to the end of the block',s=>soft()?(meet('infant',30),add('mood',4),'She let you win. She has never let anybody win at anything.'):(meet('infant',22),add('health',1),'She lapped you twice and stood on your board when you fell. "Again?" She\'s grinning.')]]},
{id:'infant_roast',w:3,cd:8,c:s=>met('infant')&&!soft(),t:'Roasted on her story',
 x:()=>'Infantladen posted a clip of you tripping over your own shoelace with the caption <i>"my opp."</i> Two hundred thousand views and counting.',
 ch:[['Roast her back',s=>{if(chance(.5)){relAdd('infant',6);add('clout',3);return 'You posted her airballing a free throw. She called you at 3 AM screaming laughing. Truce.'}relAdd('infant',-2);add('mood',-3);return 'She had receipts. So many receipts. You logged off.'}],
     ['Challenge her to one-on-one',s=>{relAdd('infant',5);add('health',2);return 'She won 21 to 9. Then she bought you a drink, which she has never done for anybody.'}],
     ['Ignore it',s=>{relAdd('infant',-3);return '"Boring," she texted. Then a skull emoji.'}]]},
{id:'infant_skirt',w:7,once:1,c:s=>met('infant')&&soft()&&rel('infant')>=15,cine:'infant_soft',t:'She noticed',
 x:()=>'<p>Infantladen has been staring at you for ten minutes. Not at your face. At the skirt. When you catch her, she pretends to read a parking sign.</p>',
 ch:[['Do a little spin',s=>{relAdd('infant',12);add('mood',6);return 'She covered her face with her hat and made a sound you\'ve never heard a person make. Then she took forty pictures.'}],
     ['Ask if she likes it',s=>{relAdd('infant',9);return '"…It\'s whatever." Her ears are bright red. "It\'s really cute. Shut up."'}],
     ['Tease her about it',s=>{relAdd('infant',4);add('mood',3);return '"I WAS NOT LOOKING." She was looking.'}]]},
{id:'infant_ask',w:4,once:1,c:s=>S.opts&&S.opts.mature!==false&&s.age>=18&&met('infant')&&soft()&&rel('infant')>=55&&!f('infant').dating,t:'Two tickets',
 x:s=>`A text from Infantladen: <i>"there's a show friday. i have two tickets. one is for you. wear the skirt. or don't. whatever."</i>${s.rel.partner?`<p>You have a partner at home.</p>`:''}`,
 ch:[['Go with her',s=>{f('infant').dating=1;S.rel.infant.role='Special friend · dating you';relAdd('infant',12);add('mood',10);if(s.rel.partner)s.cheat=true;cine('infant_date',{});return 'A sweaty basement show, a slice on the curb, then her hoodie on your shoulders until 4 AM. She kissed you at the door and skated off before you could say anything. You\'re dating Infantladen now.'+(s.rel.partner?' Your phone buzzed all night. You didn\'t check it.':'')}],
     ['Keep it friends',s=>{relAdd('infant',2);return '"Cool. Yeah. Totally. Friends." She skated away very fast.'}]]},
{id:'infant_4am',w:3,cd:8,c:s=>met('infant')&&rel('infant')>=15,t:'4 AM voice memo',
 x:()=>'Infantladen sent you an unreleased song at 4 AM with one line: <i>"thoughts? and if you laugh i\'m blocking you"</i> It\'s the saddest thing you\'ve ever heard.',
 ch:[['Send real notes',s=>{relAdd('infant',8);add('skill',1);return 'You sent three paragraphs. She sent back "ok you get it." From her, that\'s a lot.'}],
     ['Ask to hop on it',s=>{if(rel('infant')<35){relAdd('infant',-2);return '"Not yet." Fair.'}const g=makeSong({feat:'Infantladen',q:clamp(s.skill*.6+FR.infant.sk*.45+rnd(0,9),5,99),g:'pluggnb'});relAdd('infant',6);return `"${g.t}" feat. Infantladen is in your vault. Grade ${grade(g.q)}.`}],
     ['Go back to sleep',s=>{relAdd('infant',-3);return 'You left her on delivered. She posted "nobody listens" at 4:12.'}]]},
{id:'infant_fit',w:3,cd:9,c:s=>met('infant')&&s.fans>8000,t:'Background of her fit check',
 x:()=>'Infantladen posted a fit check and you\'re in the background, blurry. Her fans want to know who you are.',
 ch:[['Post your own fit check',s=>{add('clout',4);add('fans',Math.round(500+s.fans*.02));relAdd('infant',4);return 'Side by side, the internet decided you two are a duo now.'}],
     ['Comment "me"',s=>{add('fans',Math.round(300+s.fans*.015));relAdd('infant',2);return 'Twelve thousand likes on a comment that just says "me."'}],
     ['Stay mysterious',s=>{add('hype',4);return 'You said nothing. The mystery did more than a post would have.'}]]},
{id:'beam_meet',w:9,once:1,c:s=>!met('beam')&&FR.beam.need(s),pre:s=>{if(S.opts&&S.opts.cine===false)vox('beam');return {}},cine:'beam_meet',t:'BEAMDULL600',
 x:()=>'<p><b>Beamdull600</b> just walked up to you in a parking lot, asked you a question meant for somebody named Molly, and started filming. Nobody understands his songs: distorted booms, lyrics that change subject mid-bar. Everybody plays them anyway.</p><p>He\'s a <b>special friend</b>: get close to unlock his perks.</p>',
 ch:[['Answer the question',s=>{meet('beam',25);add('mood',4);vox('beam');return '"Wrong answer," he said. Then he laughed for a full minute and followed you.'}],
     ['Ask who Molly is',s=>{meet('beam',22);vox('beam');return 'He looked at you like you were the strange one, then sent you a voice memo of himself saying it again. You saved it.'}],
     ['Do the hand signs back',s=>{meet('beam',30);add('hype',3);return 'You did the hand signs back. He has no idea what they mean either. Instant friends.'}]]},
{id:'beam_door',w:4,cd:7,c:s=>met('beam'),pre:s=>{vox('beam');return {}},t:'He\'s outside your door',
 x:()=>'Beamdull600 is outside your door with a ring light, a bucket hat that isn\'t his and a script he did not write down. "We filming."',
 ch:[['Film it',s=>{relAdd('beam',6);if(chance(.3+tier('beam')*.12)){const g=Math.round(800+s.fans*rnd(.04,.08));add('fans',g);add('hype',8);return `Forty seconds of nonsense. +${fmt(g)} fans by morning. Nobody can explain why it works.`}add('mood',5);return 'It made no sense. 300 views. You both watched it forty times and cried laughing.'}],
     ['Make him explain the skit first',s=>{relAdd('beam',2);add('mood',3);return 'He tried. It took an hour. You understand it less now.'}],
     ['Pretend you\'re not home',s=>{relAdd('beam',-4);return 'He filmed the skit with your doorbell camera instead. It\'s actually pretty good.'}]]},
{id:'beam_live',w:3,cd:9,c:s=>met('beam')&&rel('beam')>=20,pre:s=>{vox('beam');return {}},t:'He added you to his live',
 x:()=>'Beamdull600 added you to his live with thirty thousand people watching, then put his phone down and walked away.',
 ch:[['Hold it down',s=>{add('fans',Math.round(400+s.fans*.03));add('clout',3);relAdd('beam',5);return 'You talked to thirty thousand strangers for twenty minutes. He came back eating cereal and said "good job."'}],
     ['Play something unreleased',s=>{const v=vault()[0];if(!v){add('rep',-1);return 'Your vault was empty. You played someone else\'s song. Awkward.'}v.snip=true;add('hype',6);relAdd('beam',4);return `"${v.t}" premiered on a goofball's live. The comments flooded.`}],
     ['Leave the live',s=>{relAdd('beam',-2);return 'He came back to an empty live and asked nobody how old they were.'}]]},
{id:'webb_meet',w:8,once:1,c:s=>!met('webb')&&FR.webb.need(s),cine:'webb_meet',t:'WEBBSPLURG',
 x:()=>'<p><b>Webbsplurg</b> is one of the most respected names in the underground: glitchy, jerk-heavy songs, a whole generation copying his hair, and a say in who gets taken seriously. He came to your show. He\'s waiting by the door.</p><p>He\'s a <b>special friend</b>: get close to unlock his perks.</p>',
 ch:[['Thank him for coming',s=>{meet('webb',20);add('rep',2);return '"Don\'t thank me. Keep making that." He left. Your phone buzzed: he followed you.'}],
     ['Ask what he really thought',s=>{meet('webb',26);add('skill',1);return 'He told you, honestly, for ten minutes. Two compliments, five notes. You wrote all of it down.'}],
     ['Play it cool',s=>{meet('webb',16);add('clout',3);return 'You nodded and kept walking. He respected it. Probably.'}]]},
{id:'webb_studio',w:3,cd:10,c:s=>met('webb')&&rel('webb')>=25,t:'Midnight session',
 x:()=>'Webbsplurg invited you to a session that starts at midnight. Three producers, one mic, a lot of auto-tune.',
 ch:[['Record something risky',s=>{const g=makeSong({feat:'Webbsplurg',q:clamp(s.skill*.6+FR.webb.sk*.45+rnd(-4,12),5,99),g:'jerk'});relAdd('webb',8);return `"${g.t}" feat. Webbsplurg. Grade ${grade(g.q)}. It sounds like nothing else in your vault.`}],
     ['Just listen and learn',s=>{add('skill',3);relAdd('webb',5);return 'You watched how he works for six hours. Your next song is going to be different.'}],
     ['Leave early',s=>{relAdd('webb',-3);return 'You left at 2. They finished four songs after you left.'}]]},
{id:'webb_bringout',w:3,cd:10,c:s=>tier('webb')>=1&&s.fans>25000,t:'He said your name',
 x:()=>'Webbsplurg is headlining. Mid-set, he points at the side of the stage and says your name into the mic.',
 ch:[['Run out',s=>{const g=Math.round(1500+s.fans*.05);add('fans',g);add('rep',4);add('clout',6);relAdd('webb',6);cine('webb_hang',{l0:'Lights, smoke, your song. He hands you the mic.',l1:'Run it back.'});return `The room knew your song. +${fmt(g)} fans, and the whole underground saw who brought you out.`}],
     ['Wave from the side',s=>{add('rep',2);relAdd('webb',2);return 'You waved. Half the room still turned around to see who he meant.'}]]},
{id:'smudgo_meet',w:12,once:1,c:s=>!met('smudgo')&&FR.smudgo.need(s),cine:'smudgo_meet',t:'SMUDGO',
 x:()=>'<p><b>Smudgo</b> is the loudest reaction streamer online: eighty thousand people a night watch him stand up for drops, crash out over video games and decide which underground songs are "certified." He just played yours. Twice. Now he wants you on the stream.</p><p>He\'s a <b>special friend</b>: get close to unlock his perks.</p>',
 ch:[['Join the stream',s=>{meet('smudgo',26);const g=Math.round(500+s.fans*.03);add('fans',g);smT=0;smIntro();return `You sat down, he did his intro, chat lost it. +${fmt(g)} fans.`}],
     ['Do the intro with him',s=>{meet('smudgo',32);add('clout',4);smT=0;smIntro();return 'Thumbs down, dead stare, snap zoom. Two of you. The clip got stitched ten thousand times.'}],
     ['Send him a voice memo instead',s=>{meet('smudgo',18);add('hype',3);return 'He played the voice memo on stream at full volume. Then he followed you.'}]]},
{id:'smudgo_react',w:6,cd:5,c:s=>met('smudgo')&&released().length>0,pre:s=>{vox('smudgo');return {}},t:'He reacted to your song',
 x:()=>'Smudgo just reacted to your latest song in front of sixty thousand people. He hasn\'t sat down since the drop.',
 ch:[['Pop into his chat',s=>{const g=Math.round(400+s.fans*.025);add('fans',g);relAdd('smudgo',5);return `He read your message out loud and screamed. +${fmt(g)} fans.`}],
     ['Repost the clip',s=>{add('hype',6);add('clout',2);relAdd('smudgo',3);return 'The clip of him standing up for your drop is everywhere now.'}],
     ['Let it breathe',s=>{add('hype',3);return 'You stayed quiet. Chat did the rest.'}]]},
{id:'smudgo_crash',w:4,cd:7,c:s=>met('smudgo')&&rel('smudgo')>=20,pre:s=>{vox('smudgo');return {}},t:'He\'s crashing out on stream',
 x:()=>'Smudgo lost a video game, unplugged his whole setup, and is now live from his phone, calling you to "explain what just happened."',
 ch:[['Calm him down',s=>{relAdd('smudgo',7);add('mood',3);return 'Twenty minutes later he was laughing about it. Chat clipped you as "the only adult in the building."'}],
     ['Crash out with him',s=>{relAdd('smudgo',5);add('clout',4);add('rep',-2);add('fans',Math.round(300+s.fans*.02));return 'Two grown people yelling at a video game. It did huge numbers. Some people were embarrassed for you.'}],
     ['Clip it and post it',s=>{relAdd('smudgo',-3);add('hype',5);return 'Your clip got more views than his stream. He has not said a word to you since. Yet.'}]]},
{id:'smudgo_camp',w:4,cd:10,c:s=>tier('smudgo')>=1&&s.fans>10000,pre:s=>{vox('smudgo');return {}},t:'Streamer camp',
 x:()=>'Smudgo got invited to a week-long streamer camp: twenty creators, one house, cameras on 24/7. He wants you there as his guest.',
 ch:[['Pack a bag',s=>{const g=Math.round(1200+s.fans*.05);add('fans',g);add('clout',6);add('health',-6);relAdd('smudgo',8);return `A week of no sleep and nonstop content. +${fmt(g)} fans. You came home a different person.`}],
     ['Stop by for one night',s=>{add('fans',Math.round(400+s.fans*.02));relAdd('smudgo',3);return 'One night. You were in every highlight video anyway.'}],
     ['Pass',s=>{relAdd('smudgo',-2);return 'He sent you a thumbs down. The real one.'}]]}
];
FRIEND_EVENTS.push(
{id:'scare_meet',w:9,once:1,c:s=>!met('scare')&&FR.scare.need(s),cine:'scare_meet',t:'SCARETAKINN',
 x:()=>'<p><b>scaretakinn</b> is the rookie every blog has on its "next up" list: he makes his own beats, and they don\'t sound like anybody else\'s. His flow is the same way. Six months ago nobody knew his name. Now he\'s counting cash in a rented house with a chandelier.</p><p>He heard one of your beats and DM\'d you: "you cook too? pull up."</p><p>He\'s a <b>special friend</b>: get close for perks.</p>',
 ch:[['Pull up with your laptop',s=>{meet('scare',24);add('prod',2);return '"Show me what you got." You played him four beats. He skipped three. He stopped on the fourth and started rapping on it. "We\'re keeping this one."'}],
     ['Ask how he found his flow',s=>{meet('scare',20);add('skill',2);return '"I stopped listening to everybody for a year." He means it. He showed you a pocket on the beat you never noticed. You can\'t un-hear it now.'}],
     ['Just say congrats on the run',s=>{meet('scare',16);add('mood',3);return '"Appreciate it. It\'s the rookie year. Next year\'s the real one." He gave you a beat pack on the way out.'}]]},
{id:'scare_list',w:4,cd:6,c:s=>met('scare'),cine:'scare_hang',pre:()=>({l0:'A big music blog just dropped its "next up" list.',l1:pk(['Rookie of the year. Write it down.','They put me at number one. I\'m putting me at number one too.','Last month nobody knew me. Look at this month.']),l2:'He\'s number one. He sent you the screenshot with no message.'}),t:'Next up',
 x:()=>'<p>A big blog put scaretakinn at <b>number one</b> on its "next up" list. He sent you the screenshot with no message. Then: "you\'re on the next one. watch."</p>',
 ch:[['Post him: "told y\'all"',s=>{relAdd('scare',8);add('fans',Math.round(80+s.fans*.012));return 'His fans found your page. Some of them stayed. He replied with one word: "rookie." He means it nicely.'}],
     ['Ask him to put you on',s=>{relAdd('scare',4);if(rel('scare')>=40){add('hype',5);add('fans',Math.round(120+s.fans*.02));return 'He did. One story, your song, no caption. That was enough.'}return '"When you\'re ready." You\'re not ready yet. You know it. He knows it.'}]]},
{id:'scare_pack',w:3,cd:8,c:s=>met('scare')&&rel('scare')>=25,cine:'scare_hang',pre:()=>({l0:'A zip file lands in your inbox. 40 beats. No names, just numbers.',l1:'Use whatever. Don\'t tell nobody where you got it.',l2:'Beat 17 is the one. You know it instantly.'}),t:'Beat pack',
 x:()=>'<p>scaretakinn sent you a zip file: <b>40 beats</b>, no names, just numbers. "Use whatever. Don\'t tell nobody."</p>',
 ch:[['Record on beat 17 tonight',s=>{const g=makeSong({q:clamp(s.skill*.55+FR.scare.sk*.4+rnd(-2,10),5,99),g:'plugg'});g.p='scare';relAdd('scare',5);add('skill',1);return `"${esc2(g.t)}" (prod. scaretakinn) is in your vault. Grade ${grade(g.q)}.`}],
     ['Save the pack',s=>{S.inv.pack=(S.inv.pack||0)+1;relAdd('scare',3);return 'You kept it for later. Your next song gets a boost.'}]]},
{id:'rbmax_meet',w:9,once:1,c:s=>!met('rbmax')&&FR.rbmax.need(s),cine:'rbmax_meet',t:'RECORDBOYMAX',
 x:()=>'<p><b>Recordboymax</b> is the streamer every underground rapper wants to be on: he makes beats live, brings rappers on to finish songs in front of forty thousand people, and hosts <b>Song Wars</b>, where artists get a random beat and one hour, and chat picks the winner. He just called you on stream.</p><p>"Song Wars is tonight. I got a spot. You in?"</p><p>He\'s a <b>special friend</b>: get close to unlock his perks.</p>',
 ch:[['Get in the bracket',s=>{meet('rbmax',26);if(window.songWars)songWars(true);return ''}],
     ['Just say what\'s up to chat',s=>{meet('rbmax',18);add('fans',Math.round(150+s.fans*.01));return '"Next time, then. I\'m holding a spot for you." Chat followed you by the hundreds.'}],
     ['Send him a beat instead',s=>{meet('rbmax',22);add('prod',2);return 'He played it on stream and ran it back three times. "Who MADE this?" You did.'}]]},
{id:'rbmax_wars',w:6,cd:4,c:s=>met('rbmax')&&!(window.songWarsLock&&songWarsLock()),t:'Song Wars tonight',
 x:()=>`<p>A text from Recordboymax: <i>"song wars tonight. ${pk(['I got Infantladen and Beamdull600 in the bracket already','chat been asking for you','I need one more. you in?','random beats this time, no excuses'])}"</i></p>`,
 ch:[['Pull up',s=>{if(window.songWars)songWars();return ''}],['Not tonight',s=>{relAdd('rbmax',-2);return '"Aight, next one." He gave your spot to somebody worse. They won.'}]]},
{id:'rbmax_beat',w:3,cd:8,c:s=>met('rbmax')&&rel('rbmax')>=25,t:'He made you a beat live',
 x:()=>'<p>Recordboymax spent the whole stream making a beat with your name in the file. Chat is spamming for you to hop on it.</p>',
 ch:[['Hop on it tonight',s=>{const g=makeSong({q:clamp(s.skill*.55+FR.rbmax.sk*.35+rnd(-2,10),5,99),g:'jerk'});relAdd('rbmax',6);add('fans',Math.round(200+s.fans*.02));return `"${esc2(g.t)}" (prod. Recordboymax) is in your vault. Grade ${grade(g.q)}.`}],
     ['Save it for later',s=>{S.inv.pack=(S.inv.pack||0)+1;relAdd('rbmax',3);return 'You took the beat. Your next song gets a boost.'}]]},
{id:'solo_meet',w:9,once:1,c:s=>!met('solo')&&FR.solo.need(s),cine:'solo_meet',t:'SOLO',
 x:()=>'<p><b>Solo</b> is the most dangerous name in Charlotte rap and the reason half the city has a subtweet saved in drafts. Gangster music, beef with everybody, a gold glove on his chain. You\'re at a gas station at 1 AM and he\'s staring at you.</p><p>"You from here?"</p><p>He\'s a <b>special friend</b>: get close to unlock his perks.</p>',
 ch:[['Say where you grew up',s=>{meet('solo',28);add('rep',2);return '"I KNEW it." He dapped you so hard your hand hurt. "Grab your mama, I wanna meet her." You have been friends for eleven seconds.'}],
     ['Ask what all the beef is about',s=>{meet('solo',22);add('heat',2);return 'He explained it for forty minutes. Six names, three neighborhoods, one guy who looked at him wrong in 2019. "Anyway. Grab your mama."'}],
     ['Keep walking',s=>{meet('solo',16);add('clout',2);return 'He followed you to your car, talking the whole time, and put his number in your phone as "SOLO (GRAB YA MAMA)."'}]]},
{id:'solo_beef',w:4,cd:6,c:s=>met('solo')&&s.rivals&&s.rivals.length,pre:s=>({r:pk(s.rivals)}),t:'He put you in his beef',
 x:(s,c)=>`Solo just posted a video calling out <b>${c.r.n}</b>, then tagged you in it. You've never said a word about ${c.r.n}. You are now in this.`,
 ch:[['Back him up',(s,c)=>{relAdd('solo',8);add('rep',4);add('heat',4);if(s.rel[c.r.id])relAdd(c.r.id,-12);return `You quote-posted it with one word. ${c.r.n}'s fans have been in your comments for three days. Solo is thrilled.`}],
     ['Make a diss track together',(s,c)=>{relAdd('solo',10);add('heat',5);if(s.rel[c.r.id])relAdd(c.r.id,-18);const g=makeSong({feat:'Solo',q:clamp(s.skill*.6+FR.solo.sk*.45+rnd(-2,10),5,99),g:'dark'});add('clout',4);return `"${g.t}" feat. Solo. Grade ${grade(g.q)}. He did three verses about ${c.r.n} and one about your mama, respectfully.`}],
     ['Stay out of it',(s,c)=>{relAdd('solo',-5);return '"So you with them?" He hasn\'t texted back. Then he texted back: "grab your mama tho."'}]]},
{id:'solo_opps',w:3,cd:8,c:s=>met('solo')&&s.fans>4000,t:'His opps showed up',
 x:()=>'You\'re doing a show. Solo is in the front row. So are four people he has beef with. Everybody in the room has noticed.',
 ch:[['Shout him out from the stage',s=>{relAdd('solo',7);add('rep',5);add('clout',3);if(MAT())add('heat',4);return 'The room split in half and both halves screamed. Nothing happened. It was the most tense twelve minutes of your life.'}],
     ['Keep the set short',s=>{add('rep',1);add('mood',-2);relAdd('solo',2);return 'Three songs and you were in the car. Solo: "smart. grab your mama tho."'}],
     ['Call security',s=>{relAdd('solo',-6);add('heat',-3);return 'Security walked out the wrong four people. Solo left laughing. You\'re hearing about it forever.'}]]},
{id:'solo_mama_txt',w:4,cd:5,c:s=>met('solo')&&!f('solo').mamaDone,t:'Text from SOLO (GRAB YA MAMA)',
 x:()=>pk(['<i>"u grabbed ya mama yet"</i>','<i>"wassup wit ya mama"</i>','A voice memo, eleven seconds, wind noise, then clearly: <i>"grab your mama."</i>','<i>"ok so when am i meeting ya mama"</i> Sent at 4:12 AM.','He sent a photo of a plate of wings. Caption: <i>"for ya mama."</i>']),
 ch:[['Ask why he keeps saying that',s=>{relAdd('solo',3);return pk(['"Respect." That\'s all he said.','"You\'ll see." You will not see.','He left you on read for six hours, then: "grab her."'])}],
     ['Send him a picture of your mom',s=>{relAdd('solo',6);if(s.rel.mom)relAdd('mom',-2);return '"Beautiful woman. Grab her." Your mom found out you sent it. She is confused and a little flattered.'}],
     ['Leave it on delivered',s=>{relAdd('solo',-2);return '"Aight." Then, nine minutes later: "grab ur mama tho."'}]]},
{id:'solo_mom_call',w:3,once:1,c:s=>met('solo')&&f('solo').mamaDone&&s.rel.mom&&rel('solo')>=40,t:'Your mom is on the phone with Solo',
 x:()=>'You walk into the kitchen and your mom is on speakerphone with Solo. She is laughing. She has never laughed like that at anything you said.',
 ch:[['Ask what\'s so funny',s=>{relAdd('mom',6);relAdd('solo',6);add('mood',4);return '"Grown folks business," they said, at the same time.'}],
     ['Leave them alone',s=>{relAdd('mom',4);relAdd('solo',4);return 'They talked for an hour. She hung up and said "that boy needs to stay out of trouble." He will not.'}]]},
{id:'solo_charlotte',w:3,cd:12,c:s=>tier('solo')>=1&&s.fans>15000,t:'Queen City block party',
 x:()=>'Solo is throwing a block party on his side of town and says you\'re closing it out. He also says your mama has to be there.',
 ch:[['Bring your mama',s=>{const g=Math.round(1200+s.fans*.04);add('fans',g);add('rep',5);relAdd('solo',10);if(s.rel.mom)relAdd('mom',8);return `Your mom sat on a cooler next to Solo all night like she owned the block. You closed it out. +${fmt(g)} fans, and somebody made her a T-shirt.`}],
     ['Just perform',s=>{const g=Math.round(800+s.fans*.03);add('fans',g);add('rep',3);relAdd('solo',4);return `Great show. +${fmt(g)} fans. Solo asked where your mama was eleven times.`}],
     ['Skip it',s=>{relAdd('solo',-6);return 'He posted the flyer with your face crossed out. Then un-crossed it. Then "grab ur mama."'}]]});
FRIEND_EVENTS.forEach(e=>EVENTS.push(e));

// ---------- Me tab ----------
const fcard=id=>{const C=FR[id];if(C.secret&&!met(id))return '';
  if(!met(id)){const pr=C.prog(S);return `<div class="bossBox"><div class="bbTop"><b>${C.N}</b><small>Special friend · not met yet</small></div><p class="desc">${C.tag}. Hit these and you'll cross paths.</p><ul class="bossReq">${C.needTxt.map((x,i)=>`<li class="${pr[i]?'ok':''}">${x}</li>`).join('')}</ul></div>`}
  const r=rel(id),t=tier(id);
  return `<div class="bossBox"><div class="bbTop"><b>${C.N}</b><small>${tierTxt(t)} · ${C.tag}</small></div>
   <div class="bossHP"><div class="bhRow"><span>Bond</span><i><u style="width:${clamp(r,0,100)}%"></u></i><b>${r}</b></div></div>
   <ul class="bossReq"><li class="${t>=1?'ok':''}">40+ · ${C.perks[0]}</li><li class="${t>=2?'ok':''}">75+ · ${C.perks[1]}</li></ul>
   <button class="rw" data-a="boss" data-id="${id}"><span><b>Open ${C.p} profile</b><small>${C.n}</small></span><span class="cost">›</span></button></div>`};
const oldSec=window.bossSec;window.bossSec=()=>{const b=oldSec?oldSec():'';if(!S)return b;ensureF();return b+'<div class="shSec">Special friends</div>'+IDS.map(fcard).join('')};
const oldOpen=window.bossOpen;window.bossOpen=id=>{if(id&&FR[id]){if(met(id))person(id);return}oldOpen&&oldOpen(id)};
})();
