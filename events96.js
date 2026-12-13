// UNDAGROUND · v9.6 — thirty more events, each with its own cinematic. Some choices need something
// before you can pick them (see reqChoices in game.js). Every name, place and line here is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LK=o=>Object.assign({},DEFLOOK,o||{});
const R=window.REQ;
const C=(id,o)=>{CINE[id]=mkScene(o)};
const free=s=>!s.jail;
const gain=(s,a,b)=>{const g=Math.round(a+s.fans*b);add('fans',g);return fmt(g)};
const heat=n=>{if(window.cancelAdd)cancelAdd(n)};
const DRIP=n=>({ok:()=>drip()>=n,t:`${n} drip`});
Object.assign(ACH,{v96_doc:'On camera',v96_game:'Playable character',v96_cover:'Cover star',v96_cypher:'Park legend',v96_one:'Number one'});

const P={
 dir:LK({body:'f',skin:'#d9b28e',hair:'bob',hairCol:'#111',top:'blazer',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c',shoes:'boots',shoeCol:'#111',eyes:'rimless'}),
 dev:LK({skin:'#b5835e',hair:'curtain',hairCol:'#2a1a10',hat:'beanie',hatCol:'#2a3d2a',top:'hoodie',topCol:'#3c4a3c',bottom:'cargo',botCol:'#222',shoes:'skate',shoeCol:'#ddd'}),
 og:LK({skin:'#4a2c1c',hair:'bald',top:'leather',topCol:'#1a1210',bottom:'slim',botCol:'#111',neck:'cuban',shoes:'boots',shoeCol:'#111',eyes:'rimless'}),
 coach:LK({skin:'#7a4b30',hair:'buzz',top:'tee',topCol:'#b0001a',bottom:'sweats',botCol:'#222',shoes:'runner',shoeCol:'#eee'}),
 dealer:LK({body:'f',skin:'#c48b62',hair:'bob',hairCol:'#0d0b0a',top:'suit',topCol:'#0b0b0c',bottom:'skirt',botCol:'#0b0b0c',shoes:'boots'}),
 mogul:LK({skin:'#e3c2a2',hair:'short',hairCol:'#bbb',top:'suit',topCol:'#e8e6e0',bottom:'slim',botCol:'#e8e6e0',shoes:'boots',shoeCol:'#6b4a2a',neck:'none'}),
 streamer:LK({skin:'#e0b28c',hair:'curtain',hairCol:'#e46aa8',top:'hoodie',topCol:'#6a2be0',bottom:'sweats',botCol:'#222',shoes:'runner',shoeCol:'#fff'}),
 tok:LK({skin:'#e8c9a8',hair:'curtain',hairCol:'#0d0b0a',top:'longtee',topCol:'#e8e6e0',bottom:'stack',botCol:'#111',shoes:'platform',shoeCol:'#111',neck:'silver'}),
 therapist:LK({body:'f',skin:'#a87c5a',hair:'long',hairCol:'#3a2a1a',top:'blazer',topCol:'#c9b79a',bottom:'slim',botCol:'#5a4a3a',shoes:'boots',shoeCol:'#3a2a1a'}),
 star:LK({body:'f',skin:'#e6c2a0',hair:'long',hairCol:'#f2d27a',top:'corset',topCol:'#f2f0ea',bottom:'flare',botCol:'#f2f0ea',shoes:'platform',shoeCol:'#f2f0ea',neck:'tennis'}),
 principal:LK({skin:'#c49a78',hair:'short',hairCol:'#888',top:'blazer',topCol:'#2a3448',bottom:'slim',botCol:'#2a3448',shoes:'boots',shoeCol:'#111'}),
 fan:LK({skin:'#c48b62',hair:'buzz',top:'tee',topCol:'#e8e6e0',bottom:'cargo',botCol:'#444',shoes:'hitop',shoeCol:'#b0001a'}),
 vendor:LK({skin:'#8a5a3a',hair:'locsshort',top:'hoodie',topCol:'#0b0b0c',bottom:'sweats',botCol:'#333',hat:'beanie',hatCol:'#b0001a',shoes:'runner'}),
 rapper:LK({skin:'#6e432a',hair:'twists',top:'longtee',topCol:'#0b0b0c',bottom:'stack',botCol:'#1d2a44',shoes:'hitop',shoeCol:'#fff',neck:'silver'}),
 rapper2:LK({body:'f',skin:'#9a6440',hair:'braids',top:'crop',topCol:'#e8e6e0',bottom:'cargo',botCol:'#3a3a3d',shoes:'platform',shoeCol:'#111'}),
 exec:LK({skin:'#d8b08c',hair:'short',hairCol:'#3a2a1a',top:'suit',topCol:'#1a1d26',bottom:'slim',botCol:'#1a1d26',shoes:'boots',shoeCol:'#111',eyes:'rimless'}),
 photog:LK({body:'f',skin:'#f3d6bd',hair:'bob',hairCol:'#e8e1c9',top:'tee',topCol:'#0b0b0c',bottom:'cargo',botCol:'#0b0b0c',shoes:'skate',shoeCol:'#eee'}),
 host:LK({skin:'#b98a66',hair:'short',top:'blazer',topCol:'#1b1b55',bottom:'slim',botCol:'#1b1b55',shoes:'boots',shoeCol:'#111'}),
 chef:LK({skin:'#c9a07a',hair:'short',hairCol:'#3a2a1a',top:'blazer',topCol:'#b0001a',bottom:'slim',botCol:'#222',shoes:'boots',shoeCol:'#111'}),
 kid:LK({skin:'#7a4b30',hair:'sponge',top:'tee',topCol:'#b0001a',bottom:'sweats',botCol:'#333',shoes:'hitop',shoeCol:'#b0001a'}),
 kid2:LK({body:'f',skin:'#c48b62',hair:'pigtails',top:'hoodie',topCol:'#1d2a44',bottom:'sweats',botCol:'#333',shoes:'runner',shoeCol:'#eee'})
};

// ---------- cinematics ----------
C('v96_blackout',{scene:'studio',opts:{label:'Lights out · 1:40 AM'},music:null,lines:s=>['The whole block goes dark in the middle of a take.','','Your laptop says 14%. The verse is still in your head.','']});
C('v96_cypher',{scene:'street',opts:{label:'The park · Sunday cypher',npcs:[{look:P.rapper,mode:'hype'},{look:P.rapper2,mode:'hype'}]},music:'rage',lines:s=>['Forty people in a circle. Somebody brought a speaker the size of a fridge.','Rapper: "Yo, I know you! Get in here!"','The beat drops out. Everyone turns to look at you.','Rapper: "Go, go, go!"']});
C('v96_tattoo',{scene:'street',opts:{label:'Outside the tattoo shop',npcs:[{look:P.fan,mode:'pose'}]},music:'calm',lines:s=>['He rolls up his sleeve before you can say anything.','Fan: "Seven hours. Didn\'t even flinch."','It\'s your face. It\'s a really good likeness of your face.','Fan: "Sign it? I\'ll get the signature done too."']});
C('v96_doc',{scene:'office',opts:{label:'Production office',npcs:[{look:P.dir,mode:'talk'}]},music:'calm',lines:s=>['A director with two film-festival wins and a very serious haircut.','Director: "Twelve months. Cameras everywhere. The real you."','"Define everywhere."','Director: "Everywhere."']});
C('v96_game',{scene:'office',opts:{label:'Game studio · demo room',npcs:[{look:P.dev,mode:'talk'}]},music:'rage',lines:s=>['A wall of screens. A racing game where the cars drift to bass.','Dev: "Our players have been modding your songs into the game for a year."','"So make it official."','Dev: "That\'s why you\'re here."']});
C('v96_stolen',{scene:'bedroom',opts:{label:'The window is open'},music:null,lines:s=>['The window you never lock is wide open. The desk is empty.','','Your laptop is gone. Every unreleased song you have was on it.','']});
C('v96_dive',{scene:'stage',opts:s=>({size:'big',screen:esc(String(s.stage||'').toUpperCase()),label:'Festival · main stage',pm:'perform'}),music:'rage',lines:s=>['Sixty thousand people as far as the speakers reach.','','The front row is reaching for you. The barricade looks very far down.','']});
C('v96_gym',{scene:'gym',opts:{label:'Gym · 6 AM',npcs:[{look:P.coach,mode:'talk'}]},music:'rage',lines:s=>['Your trainer set up three phones on tripods before you got here.','Trainer: "Fans want to see the work. Let\'s give them the work."','"It\'s 6 AM."','Trainer: "The work doesn\'t care what time it is."']});
C('v96_casino',{scene:'casino',opts:{label:'The private room',npcs:[{look:P.dealer,mode:'talk'}]},music:'nite',lines:s=>['No clocks. No windows. A table with a $25,000 minimum.','Dealer: "The house sent over a chair for you."','The chips are heavier than they look.','Dealer: "Place your bet."']});
C('v96_yacht',{scene:'yacht',opts:{label:'Somewhere off the coast',npcs:[{look:P.mogul,mode:'talk'}]},music:'calm',lines:s=>['A billionaire\'s boat with a smaller boat parked inside it.','Billionaire: "My kids say you\'re important. Are you important?"','"Depends who you ask."','Billionaire: "I\'m asking."']});
C('v96_jet',{scene:'jet',opts:{label:'41,000 feet',npcs:[{look:P.mogul,mode:'sittalk'}]},music:'calm',lines:s=>['Cream leather. A flight attendant who knows your order already.','Mogul: "You have until we land in Miami. Pitch me."','You\'ve been practicing this in the mirror for years.','Mogul: "Go."']});
C('v96_tokyo',{scene:'tokyo',opts:{label:'Shibuya · midnight',npcs:[{look:P.tok,mode:'talk'}]},music:'nite',lines:s=>['Neon in every direction. Your face is on a screen above the crossing.','Promoter: "They have been waiting for you. Truly."','Kids in your merch are taking photos from across the street.','Promoter: "One night. Sold out already."']});
C('v96_haunted',{scene:'studio',opts:{label:'Studio B · 3:33 AM'},music:null,lines:s=>['Everyone says a singer recorded his last song in Studio B and never left.','','The talkback mic clicks on. Nobody is touching it.','']});
C('v96_beats',{scene:'club',opts:{label:'Beat battle · round 1',npcs:[{look:P.dev,mode:'hype'},{look:P.rapper,mode:'hype'}]},music:'rage',lines:s=>['Two laptops, one speaker, a crowd that will boo you in a heartbeat.','Host: "Sixteen producers. One winner. Five hundred dollars and bragging rights."','Your palms are sweating onto the trackpad.','Host: "Producers, load up!"']});
C('v96_chart',{scene:'office',opts:{label:'Label office · chart day',npcs:[{look:P.exec,mode:'talk'}]},music:null,lines:s=>['The chart drops Friday. You\'re in second place by a hair.','Exec: "One more push and you\'re number one. One."','A pop song has been at the top for nine weeks.','Exec: "How badly do you want it?"']});
C('v96_react',{scene:'streamroom',opts:{label:'LIVE · 240K watching',npcs:[{look:P.streamer,mode:'sittalk'}]},music:'rage',lines:s=>['A streamer with a quarter million people watching just pulled up your song.','Streamer: "Chat, chat, CHAT. Listen to this."','You\'re watching it on your phone, in bed, holding your breath.','Streamer: "...Run it back."']});
C('v96_og',{scene:'studio',opts:{label:'The OG\'s studio',npcs:[{look:P.og,mode:'sittalk'}]},music:'calm',lines:s=>['He had a platinum record before you were born. It\'s framed in the bathroom.','OG: "I\'ve been watching you. You\'re close. You\'re not there."','"Then tell me what I\'m missing."','OG: "Sit down. This will take a while."']});
C('v96_bootleg',{scene:'street',opts:{label:'Outside your own show',npcs:[{look:P.vendor,mode:'talk'}]},music:'calm',lines:s=>['A folding table outside the venue. Your face, misspelled, twenty dollars.','Vendor: "Real merch, real merch, get it before the show!"','He has no idea who you are.','Vendor: "You want a medium?"']});
C('v96_van',{scene:'street',opts:{label:'Exit 114 · the middle of nowhere'},music:null,lines:s=>['Smoke from the hood. One gas station. Two bars of signal.','','The next show is in nine hours, four hundred miles away.','']});
C('v96_court',{scene:'street',opts:s=>({label:`${esc(s.city||'Home')} · the old court`,npcs:[{look:P.kid,mode:'hype'},{look:P.kid2,mode:'idle'}]}),music:'calm',lines:s=>['The rims have no nets. The court is cracked down the middle. You learned everything here.','Kid: "You used to play here? For real?"','The city is about to tear it out for a parking lot.','Kid: "Can you stop them?"']});
C('v96_school',{scene:'stage',opts:{size:'club',screen:'ASSEMBLY',label:'Your old high school',npcs:[{look:P.principal,mode:'talk',p:[2.4,1.6,.8]}]},music:'calm',lines:s=>['The same gym. The same bleachers. You got suspended in this room.','Principal: "Students, please welcome a graduate of this school..."','Somebody in the back is already chanting your name.','Principal: "...who I am told is now very famous."']});
C('v96_burnout',{scene:'therapy',opts:{label:'You haven\'t slept',npcs:[{look:P.therapist,mode:'sittalk'}]},music:'calm',lines:s=>['You can\'t remember the last day off. You can\'t remember last week.','Therapist: "When did you last do something just because you wanted to?"','You open your mouth and nothing comes out.','Therapist: "That\'s alright. Take your time."']});
C('v96_popfeat',{scene:'office',opts:{label:'Pop label · top floor',npcs:[{look:P.star,mode:'talk'}]},music:'calm',lines:s=>['Gold records on every wall. Not one of them sounds like you.','Pop star: "I want sixteen bars. Your energy. My song."','Your fans will have opinions.','Pop star: "Name your number."']});
C('v96_name',{scene:'stage',opts:{size:'big',screen:'AWARDS',label:'Live on network TV',npcs:[{look:P.host,mode:'talk',p:[2.6,1.6,.8]}]},music:null,lines:s=>['Forty million people watching. The envelope opens.','Host: "And the award goes to..." He reads your name. Wrong. Very wrong.','The crowd laughs. Your fans are already typing.','Host: "...did I say that right?"']});
C('v96_cover',{scene:'photo',opts:{label:'Cover shoot',npcs:[{look:P.photog,mode:'pose'}]},music:'nite',lines:s=>['A white room, eleven lights and a creative director holding a live snake.','Photographer: "We\'re doing something nobody has done before."','"Is the snake necessary?"','Photographer: "The snake is the concept."']});
C('v96_push',{scene:'office',opts:{label:'Label office',npcs:[{look:P.exec,mode:'talk'}]},music:null,lines:s=>['Your album is finished. The art is finished. The date is announced.','Exec: "We\'re moving you back six months. Market reasons."','A bigger artist on the label is dropping the same week.','Exec: "It\'s not personal."']});
C('v96_hacked',{scene:'bedroom',opts:{label:'Your account · not you'},music:null,lines:s=>['Your account just posted a crypto link. Then another. Then a picture of a foot.','','You\'re locked out. Two-factor is going to a number you don\'t recognize.','']});
C('v96_storm',{scene:'stage',opts:{size:'big',screen:'SEVERE WEATHER',label:'Outdoor show · lightning in the area'},music:'rage',lines:s=>['The sky went green twenty minutes before you were supposed to go on.','','Ten thousand people in ponchos are refusing to leave.','']});
C('v96_meal',{scene:'dinner',opts:{label:'Fast food HQ · tasting room',npcs:[{look:P.chef,mode:'sittalk'}]},music:'calm',lines:s=>['A tray with your name printed on the paper liner. Fries, a burger, a neon drink.','Exec: "The Signature Meal. Every location. Your face on the cup."','"What\'s in the drink?"','Exec: "That\'s up to you."']});
C('v96_double',{scene:'club',opts:s=>({label:'Somebody is being you',npcs:[{look:LK(s.look),mode:'perform'}]}),music:'nite',lines:s=>['A club two cities over. The flyer has your name on it. You\'re not there.','Impostor: "Make some noise for the real one!"','He has your chain, your hair and your ad-libs. He\'s better at the ad-libs.','Impostor: "I said MAKE SOME NOISE!"']});

// ---------- events ----------
const EV=[
{id:'v96_blackout',w:4,cd:20,c:s=>free(s)&&s.months>=2,cine:'v96_blackout',t:'Blackout mid-session',
 x:()=>'The power dies halfway through the best verse you\'ve written all year.',
 ch:[['Finish it on your phone in the dark',s=>{const g=makeSong({t:pk(['14 PERCENT','BLACKOUT TAPE','NO POWER','DARK ROOM'])});g.q=clamp(g.q+7,5,99);return `"${g.t}" is in the vault, recorded on a phone by the light of the screen. It sounds like nothing else you\'ve made. Grade ${grade(g.q)}.`},R.skill(35)],
     ['Rent a generator ($800)',s=>{s.money-=800;const g=makeSong({});return `Back up in an hour. "${g.t}" is done. Grade ${grade(g.q)}.`},R.money(800)],
     ['Call it a night',s=>{add('mood',-3);return 'The verse was gone by morning. You\'ll remember it in five years at a red light.'}]]},
{id:'v96_cypher',w:4,cd:16,c:s=>free(s)&&s.fans>=1500,cine:'v96_cypher',t:'Park cypher',
 x:()=>'There\'s a cypher at the park and somebody just shouted your name.',
 ch:[['Jump in the middle',s=>{const g=gain(s,300,.02);add('rep',5);add('skill',1);ach('v96_cypher');return `Thirty-two bars, no stumbles. Somebody filmed it vertical. +${g} fans.`},R.skill(40)],
     ['Run ad-libs for everyone else',s=>{add('rep',3);relAdd('tre',4);return 'Forty minutes on ad-libs. Everybody remembers who held it down.'}],
     ['Watch from the bench',s=>{add('mood',3);return 'Good music, good weather. You stole two flows for later.'}]]},
{id:'v96_tattoo',w:3,cd:24,c:s=>free(s)&&s.fans>=8000,cine:'v96_tattoo',t:'Your face, on his arm',
 x:()=>'A superfan got your face tattooed on his forearm and wants you to see it.',
 ch:[['Pull up to the shop and sign it',s=>{add('rep',6);add('mood',6);heat(-6);return 'You signed under it. He went straight back in the chair to get the signature done too.'},R.energy(1)],
     ['Repost it',s=>{add('clout',5);const g=gain(s,100,.01);return `The repost did numbers. Forty more people booked the same artist. +${g} fans.`}],
     ['Pay to have it covered up ($1,500)',s=>{s.money-=1500;add('rep',2);return 'It\'s a panther now. He\'s honestly happier.'},R.money(1500)]]},
{id:'v96_doc',w:3,once:1,c:s=>free(s)&&s.fans>=40000,cine:'v96_doc',t:'Documentary offer',
 x:()=>'A serious director wants to follow you for a year for a streaming documentary.',
 ch:[['Full access, nothing off limits',s=>{const g=gain(s,2000,.06);add('clout',8);ach('v96_doc');if(chance(.3)){add('rep',-6);heat(12);return `They kept the worst night of your year in the final cut. Everybody saw it. +${g} fans anyway.`}add('rep',8);return `It made people cry. Real ones finally got it. +${g} fans.`},R.rep(35)],
     ['Final cut or no deal',s=>{const m=Math.round(25000+s.fans*.05);s.money+=m;add('clout',5);ach('v96_doc');return `They agreed. It\'s a little polished, but it\'s yours. ${usd(m)}.`},R.clout(40)],
     ['Not ready to be filmed',s=>{add('mood',2);return 'Maybe in ten years.'}]]},
{id:'v96_game',w:3,cd:30,c:s=>free(s)&&s.fans>=30000&&released().length>=2,cine:'v96_game',t:'Video game soundtrack',
 x:()=>'A big racing game wants your music in its soundtrack.',
 ch:[['Ask to be a playable character',s=>{add('clout',12);gain(s,1000,.05);s.money+=20000;ach('v96_game');return 'You\'re a secret unlockable driver. Kids are posting videos of you doing donuts.'},R.clout(50)],
     ['Make an exclusive track for it',s=>{const g=makeSong({t:pk(['RESPAWN','FINAL LAP','BOSS LEVEL','NITRO'])});g.q=clamp(g.q+8,5,99);s.money+=12000;return `"${g.t}" is in the vault, and the game pays ${usd(12000)} up front. Grade ${grade(g.q)}.`},R.skill(50)],
     ['License your biggest song',s=>{const m=Math.round(15000+s.fans*.08);s.money+=m;const g=gain(s,500,.02);return `${usd(m)} and +${g} fans from people who heard it on the loading screen.`}],
     ['Pass',()=>'You don\'t even play racing games.']]},
{id:'v96_stolen',w:3,cd:30,c:s=>free(s)&&vault().length>=1,cine:'v96_stolen',t:'Laptop stolen',
 x:()=>'Someone broke in and took your laptop. Every song in your vault was on it.',
 ch:[['Post a $5,000 reward',s=>{s.money-=5000;if(chance(.6)){add('rep',2);return 'It came back in a shoebox with a note: "big fan, sorry."'}const g=pk(vault());if(g)g.leaked=true;return `No luck. "${g?g.t:'A song'}" just showed up on a leak forum.`},R.money(5000)],
     ['Drop the best one before they can',s=>{const g=vault().sort((a,b)=>b.q-a.q)[0];if(g){releaseSong(g);add('hype',8)}return g?`"${g.t}" went live at midnight. The thief has nothing worth selling now.`:'You had nothing left to protect.'}],
     ['Let it go',s=>{const g=pk(vault());if(g)g.leaked=true;add('hype',-2);return `A week later "${g?g.t:'a song'}" leaked. People like it more than you expected.`}]]},
{id:'v96_dive',w:3,cd:18,c:s=>free(s)&&s.fans>=20000,cine:'v96_dive',t:'Festival main stage',
 x:()=>'Last song of your set and the crowd is chanting for you to jump.',
 ch:[['Climb the lighting rig',s=>{add('clout',14);const g=gain(s,800,.04);add('heat',6);return `Thirty feet up, still rapping. The festival banned you for life and it\'s the best thing that ever happened to you. +${g} fans.`},R.health(70)],
     ['Stage dive',s=>{add('clout',8);const g=gain(s,500,.025);if(chance(.2)){add('health',-12);return `They didn\'t catch you. Sprained wrist, legendary clip. +${g} fans.`}return `They carried you all the way to the soundboard and back. +${g} fans.`},R.health(50)],
     ['Stay on stage and rap',s=>{add('rep',3);return 'Clean set. The rappers in the wings noticed.'}]]},
{id:'v96_gym',w:3,cd:16,c:s=>free(s)&&s.fans>=4000,cine:'v96_gym',t:'Gym challenge',
 x:()=>'Your trainer wants to film a workout for your fans.',
 ch:[['Max out on camera',s=>{add('clout',5);add('health',3);return 'You hit a new record and screamed your own ad-lib. The clip is a sound now.'},R.health(60)],
     ['Do the whole workout',s=>{add('health',6);add('mood',3);return 'You threw up once. You felt amazing after.'}],
     ['Post an old gym pic',s=>{add('clout',1);add('rep',-1);return 'People noticed the date on the photo.'}]]},
{id:'v96_casino',w:2,cd:24,c:s=>free(s)&&s.age>=21&&s.money>=20000,cine:'v96_casino',t:'High-roller table',
 x:()=>'A casino comped your suite and wants you at the private table.',
 ch:[['Bet $25,000 on one hand',s=>{if(chance(.48)){s.money+=25000;add('clout',6);return 'Blackjack. The whole room clapped. You left immediately, like a genius.'}s.money-=25000;add('mood',-6);return 'Dealer had twenty-one. Of course they did.'},R.money(25000)],
     ['Play small, tip big',s=>{s.money-=2000;add('rep',2);add('clout',3);return 'You lost a little and tipped the staff well. Word gets around.'},R.money(2000)],
     ['Leave before it gets bad',s=>{add('mood',1);return 'You took the free shrimp and went home.'}]]},
{id:'v96_yacht',w:3,cd:24,c:s=>free(s)&&s.fans>=60000,cine:'v96_yacht',t:'Billionaire\'s yacht',
 x:()=>'A billionaire\'s kids are fans. You\'re invited to a weekend on the boat.',
 ch:[['Network all weekend',s=>{const m=Math.round(20000+s.fans*.04);s.money+=m;add('clout',6);return `A tech founder put ${usd(m)} into your next project before you got off the boat.`},R.clout(45)],
     ['Perform on the deck',s=>{s.money+=10000;const g=gain(s,300,.01);add('rep',-1);return `${usd(10000)} for twenty minutes. The billionaire\'s kids filmed the whole thing. +${g} fans.`}],
     ['Leave on the first tender',s=>{add('rep',3);return 'You get seasick. Also, the vibes were off.'}]]},
{id:'v96_jet',w:2,cd:30,c:s=>free(s)&&s.fans>=150000,cine:'v96_jet',t:'A seat on the jet',
 x:()=>'A media mogul offers you a seat on his jet to Miami. You have one flight to pitch him.',
 ch:[['Pitch your label',s=>{s.money+=100000;add('rep',4);return 'He invested $100,000 in your label before the drinks came.'},R.label()],
     ['Pitch a brand',s=>{s.money+=40000;add('clout',6);return 'A sneaker collab. $40,000 up front and a sample pair in every color.'},R.clout(55)],
     ['Sleep the whole flight',s=>{add('health',5);add('mood',5);return 'Best sleep of your life. He respected it, somehow.'}]]},
{id:'v96_tokyo',w:3,cd:30,c:s=>free(s)&&s.fans>=80000&&!s.tour,cine:'v96_tokyo',t:'Tokyo calls',
 x:()=>'A promoter in Tokyo says one show there will sell out in a minute.',
 ch:[['Fly out for one show',s=>{s.money+=Math.round(15000+s.fans*.03);const g=gain(s,1500,.05);add('clout',8);return `The crowd knew every word, including the ones you mumble. +${g} fans.`},R.money(8000)],
     ['Open a pop-up merch store',s=>{const m=Math.round(30000+s.fans*.06);s.money+=m;add('clout',4);return `The line wrapped around the block. ${usd(m)} in three days.`},R.clout(40)],
     ['Not this year',()=>'They said they\'ll wait.']]},
{id:'v96_haunted',w:3,cd:30,c:s=>free(s)&&s.fans>=2000,cine:'v96_haunted',t:'The haunted booth',
 x:()=>'The only room open tonight is Studio B. Nobody books Studio B.',
 ch:[['Record anyway',s=>{const g=makeSong({t:pk(['STUDIO B','WHO\'S THERE','3:33','OPEN MIC NIGHT'])});g.q=clamp(g.q+ri(-4,14),5,99);add('mood',-2);return `There\'s a second voice on the ad-libs. You didn\'t record a second voice. "${g.t}" · grade ${grade(g.q)}.`},R.health(40)],
     ['Burn sage first, then record',s=>{s.money-=60;const g=makeSong({});return `Nothing weird happened. "${g.t}" · grade ${grade(g.q)}.`}],
     ['Wait for a different room',s=>{add('mood',1);return 'You went home. The engineer said the talkback clicked on after you left.'}]]},
{id:'v96_beats',w:3,cd:18,c:s=>free(s)&&s.fans>=1000,cine:'v96_beats',t:'Beat battle',
 x:()=>'A local beat battle is short one producer. They saw you in the crowd.',
 ch:[['Enter with your own beats',s=>{if(chance(.25+s.prod/140)){s.money+=500;add('prod',3);add('rep',5);return 'You flipped a ringtone into a drill beat in the final. You won.'}add('prod',2);return 'Lost in the semis to a fourteen-year-old. You learned a lot.'},R.prod(40)],
     ['Judge it',s=>{add('rep',3);relAdd('nyx',6);return 'You crowned the fourteen-year-old. Everybody agreed.'},R.rep(45)],
     ['Just watch',s=>{add('prod',1);return 'You left with three ideas and a headache.'}]]},
{id:'v96_chart',w:3,cd:24,c:s=>free(s)&&s.fans>=50000&&released().length>=3,cine:'v96_chart',pre:()=>({g:released().slice().sort((a,b)=>(b.st||0)-(a.st||0))[0]}),t:'One spot from #1',
 x:(s,c)=>`<b>"${esc(c.g.t)}"</b> is number two on the chart, behind a pop song that has been on top for nine weeks.`,
 ch:[['Drop a remix with a surprise verse',(s,c)=>{c.g.boost+=1.2;const g=gain(s,1500,.05);if(chance(.6)){ach('v96_one');add('clout',10);return `Number one. The remix did it. +${g} fans.`}return `Still number two, but the remix is everywhere. +${g} fans.`},R.skill(60)],
     ['Pay for a last push ($30K)',(s,c)=>{s.money-=30000;c.g.boost+=1;if(chance(.55)){ach('v96_one');add('clout',8);return 'Number one, by eleven hundred sales. Some of them were your mom.'}return 'Still number two. The money\'s gone.'},R.money(30000)],
     ['Let it ride',(s,c)=>{if(chance(.25)){ach('v96_one');add('rep',6);return 'Number one, with zero tricks. That one means more.'}add('rep',2);return 'Number two. Honestly? Still crazy.'}]]},
{id:'v96_react',w:4,cd:16,c:s=>free(s)&&s.fans>=15000,cine:'v96_react',t:'A streamer is reacting live',
 x:()=>'A huge streamer is reacting to your song live, right now.',
 ch:[['Pop into the stream',s=>{const g=gain(s,800,.04);add('clout',6);return `You called in. Chat lost its mind. +${g} fans.`},R.clout(30)],
     ['Send a voice note for them to play',s=>{const g=gain(s,300,.015);return `He played it twice. +${g} fans.`}],
     ['Ignore it',s=>{add('rep',1);return 'Too cool. Some people respected that.'}]]},
{id:'v96_og',w:3,once:1,c:s=>free(s)&&s.fans>=10000,cine:'v96_og',t:'The OG wants to talk',
 x:()=>'A legend who had a platinum record before you were born wants a sit-down.',
 ch:[['Take the mentorship',s=>{add('skill',4);add('rep',5);s.flags.ogMentor=1;return 'Six hours. He made you rewrite one verse eleven times. It\'s the best thing you\'ve ever written.'},R.rep(40)],
     ['Pay for a studio session with him ($5K)',s=>{s.money-=5000;add('skill',2);return 'One session. One note that changed everything.'},R.money(5000)],
     ['"I\'m good, thanks"',s=>{add('rep',-3);return 'He laughed and said he used to be like you.'}]]},
{id:'v96_bootleg',w:3,cd:20,c:s=>free(s)&&s.fans>=25000,cine:'v96_bootleg',t:'Bootlegs everywhere',
 x:()=>'Bootleg merch with your face (spelled wrong) is outselling your real merch.',
 ch:[['Wear one on stage',s=>{add('clout',8);add('rep',4);return 'You wore the misspelled shirt for the whole set. Now everybody wants the misspelled one.'}],
     ['Sue them',s=>{s.money-=10000;if(chance(.5)){s.money+=30000;return 'You won. They paid $30,000 and the shirts are gone.'}add('rep',-2);return 'You lost, and the shirts are still out there.'},R.money(10000)],
     ['Restock and undercut them',s=>{const m=Math.round(5000+s.fans*.02);s.money+=m;return `Real merch at bootleg prices. ${usd(m)}.`}]]},
{id:'v96_van',w:3,cd:18,c:s=>free(s)&&s.fans>=3000,cine:'v96_van',t:'Van breakdown',
 x:()=>'The tour van died on the highway, nine hours before your next show.',
 ch:[['Play a show at the gas station',s=>{const g=gain(s,200,.01);add('rep',4);add('clout',3);return `Thirty people, one speaker, a parking lot. Best show of the tour. +${g} fans.`},R.energy(1)],
     ['Tow and a rental ($2,000)',s=>{s.money-=2000;return 'You made the show with ten minutes to spare.'},R.money(2000)],
     ['Hitchhike to the next town',s=>{add('health',-4);add('mood',-4);add('rep',1);return 'A trucker drove you the whole way. He hates rap now.'}]]},
{id:'v96_court',w:3,once:1,c:s=>free(s)&&s.fans>=20000,cine:'v96_court',t:'The court you grew up on',
 x:()=>'The city wants to tear out the court you learned everything on.',
 ch:[['Pay to rebuild it ($40K)',s=>{s.money-=40000;add('rep',10);heat(-20);return 'New rims, new nets, your name painted at center court.'},R.money(40000)],
     ['Throw a free show there',s=>{s.energy=Math.max(0,s.energy-2);const g=gain(s,500,.02);add('rep',6);return `The city backed off after four thousand people showed up. +${g} fans.`},R.energy(2)],
     ['Post the old photos',s=>{add('rep',1);return 'Nice photos. It\'s a parking lot now.'}]]},
{id:'v96_school',w:3,once:1,c:s=>free(s)&&s.age>=19&&s.fans>=5000,cine:'v96_school',t:'Your old school called',
 x:()=>'Your old high school wants you to speak at an assembly.',
 ch:[['Perform at the assembly',s=>{const g=gain(s,300,.015);add('rep',4);return `The principal turned it off after one verse. The students turned it back on. +${g} fans.`},R.rep(30)],
     ['Tell them the truth about the industry',s=>{add('rep',6);add('mood',4);return 'You told them about the contracts and the bad months. A kid in the front row took notes.'}],
     ['Decline',()=>'Too many memories.']]},
{id:'v96_burnout',w:4,cd:18,c:s=>free(s)&&(s.mood<45||s.health<45)&&s.fans>=1000,cine:'v96_burnout',t:'Burned out',
 x:()=>'You haven\'t had a day off in months and it\'s starting to show.',
 ch:[['See a real therapist ($1,200)',s=>{s.money-=1200;add('mood',18);add('health',4);return 'It took four sessions to say the thing out loud. You said it.'},R.money(1200)],
     ['Put it all in a song',s=>{const g=makeSong({t:pk(['TALK TO ME','NO DAYS OFF','CHECK ON ME']),g:'pluggnb'});g.q=clamp(g.q+8,5,99);add('mood',6);return `"${g.t}" is the most honest thing you\'ve made. Grade ${grade(g.q)}.`},R.skill(30)],
     ['Push through',s=>{add('mood',-8);add('health',-4);return 'You pushed through. You don\'t remember the month.'}]]},
{id:'v96_popfeat',w:3,cd:30,c:s=>free(s)&&s.fans>=70000,cine:'v96_popfeat',t:'A pop feature',
 x:()=>'A massive pop star wants a verse from you. The underground will have opinions.',
 ch:[['Only on your kind of beat',s=>{s.money+=30000;add('rep',4);const g=gain(s,2000,.05);return `She let you pick the beat. It\'s the weirdest pop song of the year. +${g} fans.`},R.skill(65)],
     ['Take the bag',s=>{const m=Math.round(50000+s.fans*.1);s.money+=m;add('rep',-6);const g=gain(s,3000,.06);return `${usd(m)}. Radio is playing it nonstop. The underground is not happy. +${g} fans.`}],
     ['Turn it down',s=>{add('rep',6);return 'The underground clocked it. Respect.'}]]},
{id:'v96_name',w:2,cd:30,c:s=>free(s)&&s.fans>=100000,cine:'v96_name',t:'They said your name wrong',
 x:()=>'A presenter butchered your name live on TV while you were winning an award.',
 ch:[['Correct them on the mic',s=>{add('clout',10);add('rep',2);return '"It\'s pronounced..." The clip got more views than the show.'},R.clout(50)],
     ['Laugh it off',s=>{add('rep',4);return 'Gracious. Your mom was proud.'}],
     ['Walk off the stage',s=>{add('clout',6);add('rep',-5);heat(15);return 'You left the award on the podium. Everybody has a take.'}]]},
{id:'v96_cover',w:3,once:1,c:s=>free(s)&&s.fans>=50000,cine:'v96_cover',t:'Magazine cover',
 x:()=>'A big fashion magazine wants you on the cover.',
 ch:[['Do the wild concept',s=>{add('clout',12);ach('v96_cover');return 'You, a live snake and a wedding dress. It sold out in a day.'},DRIP(50)],
     ['Classic portrait',s=>{add('rep',4);add('clout',5);ach('v96_cover');return 'Black and white, no smile. It\'ll be in a museum someday.'}],
     ['Pass',()=>'Print is dead anyway. (It isn\'t.)']]},
{id:'v96_push',w:4,cd:18,c:s=>free(s)&&!!s.label&&s.fans>=5000,cine:'v96_push',t:'Your album got pushed back',
 x:()=>'Your label wants to delay your album six months so a bigger artist can drop first.',
 ch:[['Threaten to leak it yourself',s=>{add('hype',6);add('rep',3);return 'They moved it back to your date. Nobody at the label will make eye contact with you.'},R.rep(50)],
     ['Buy your way out ($50K)',s=>{s.money-=50000;add('hype',4);return 'You paid them to keep your own date. Business.'},R.money(50000)],
     ['Accept the new date',s=>{add('hype',-8);add('mood',-4);return 'Six more months of fans asking where the album is.'}]]},
{id:'v96_hacked',w:3,cd:24,c:s=>free(s)&&s.fans>=5000,cine:'v96_hacked',t:'Account hacked',
 x:()=>'Someone hacked your account and it\'s posting crypto scams.',
 ch:[['Call your contact at the app',s=>{add('clout',2);return 'Back in an hour. They even deleted the foot picture.'},R.clout(40)],
     ['Pay the hacker ($3,000)',s=>{s.money-=3000;if(chance(.5))return 'They gave it back. Weirdly polite about it.';add('mood',-4);return 'They took the money and kept the account.'},R.money(3000)],
     ['Start a new account and post through it',s=>{add('clout',4);add('fans',-Math.round(s.fans*.02));return 'New account, same energy. A few fans didn\'t follow you over.'}]]},
{id:'v96_storm',w:3,cd:20,c:s=>free(s)&&s.fans>=10000,cine:'v96_storm',t:'Storm at the outdoor show',
 x:()=>'Lightning in the area, and ten thousand people refusing to leave.',
 ch:[['Play through the rain',s=>{add('health',-5);add('clout',8);const g=gain(s,600,.03);return `Soaking wet, mic shorting out, the best show of your life. +${g} fans.`},R.health(55)],
     ['Move it to a club downtown ($3K)',s=>{s.money-=3000;add('rep',5);return 'Two thousand fit in the club. The rest partied outside.'},R.money(3000)],
     ['Cancel and refund',s=>{add('rep',-2);return 'Safe call. Some fans didn\'t see it that way.'}]]},
{id:'v96_meal',w:2,once:1,c:s=>free(s)&&s.fans>=200000,cine:'v96_meal',t:'Your own fast-food meal',
 x:()=>'A fast-food chain wants to name a meal after you, in every location.',
 ch:[['Only if you pick every item',s=>{s.money+=150000;add('clout',12);add('rep',2);return 'Three nuggets, a pickle and a blue drink. It sold out in the first week.'},R.clout(65)],
     ['Sign the deal',s=>{s.money+=200000;add('clout',8);add('rep',-3);return '$200,000 and your face on the cup.'}],
     ['Decline',s=>{add('rep',2);return 'You don\'t even eat there.'}]]},
{id:'v96_double',w:3,cd:30,c:s=>free(s)&&s.fans>=40000,cine:'v96_double',t:'There are two of you',
 x:()=>'Someone has been booking shows as you, two cities over. People believe it.',
 ch:[['Show up at his show',s=>{s.energy=Math.max(0,s.energy-1);add('clout',10);return 'You walked on stage mid-song. The crowd went crazy. He finished the verse with you.'},R.energy(1)],
     ['Hire him as a body double ($10K)',s=>{s.money-=10000;s.energy+=2;return 'He does your mall appearances now. You get the afternoons back.'},R.money(10000)],
     ['Expose him online',s=>{add('clout',5);add('rep',2);return 'The internet found him in an hour.'}]]}
];
EVENTS.push(...EV);
})();
