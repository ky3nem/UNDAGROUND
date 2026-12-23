// UNDAGROUND v8.6 · more cinematic events, a harder adult life (18+ with mature content on), and a deeper music side.
// Every name here is fictional.
'use strict';
{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const LK=o=>Object.assign({},DEFLOOK,o||{});
const MAT=()=>S&&S.opts&&S.opts.mature!==false&&S.age>=18;
const sc=o=>mkScene(o);
const bigCard=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub||''}</p></div>`;
const ens=()=>{if(!S)return;if(!S.flags)S.flags={};if(!S.inv)S.inv={};if(!S.sound)S.sound={};if(!S.lv)S.lv={inst:0};if(!S.lv.inst)S.lv.inst=0};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();ens()};
const latest=()=>released().slice().sort((a,b)=>b.rel-a.rel)[0];
const pickSongs=(title,songs,fn,e,cost)=>{if(!songs.length){toast('No songs yet.');return}
  list(title,songs.map(g=>({t:g.t,e:e||0,cost:cost||0,d:`${GN(g.g)} · grade ${grade(g.q)}${g.rel!=null?' · '+fmt(g.st)+' streams':''}${g.mast?' · mastered':''}`,right:`<span class="grade">${grade(g.q)}</span>`,fn:()=>fn(g)})))};
const lose=n=>{const v=vault().slice(-n);v.forEach(g=>g.gone=true);return v.length};
const charge=(c,sev)=>{if(!S.caseQ)S.caseQ={c,sev,m:S.months+2}};
Object.assign(ACH,{v_plaque2:'Platinum',v_plaque3:'Diamond',v_number1:'Number one',v_legend:'Your sound',v_lockin:'Lock-in',v_fight:'Fight night',v_onefan:'Subscribers only'});

// ---------- the cast ----------
const COP=LK({skin:'#c48b62',hair:'buzz',hairCol:'#2b1a10',top:'puffer',topCol:'#1d2a44',bottom:'cargo',botCol:'#1d2a44',shoes:'boots',eyes:'slim'});
const DIRECTOR=LK({skin:'#e0b28c',hair:'curtain',hairCol:'#e8e1c9',top:'longtee',topCol:'#e8e6e0',bottom:'cargo',botCol:'#0b0b0c',shoes:'skate',eyes:'rimless'});
const DANCER=LK({body:'f',skin:'#6e432a',hair:'long',hairCol:'#e46aa8',top:'corset',topCol:'#0b0b0c',bottom:'skirt',botCol:'#0b0b0c',shoes:'platform',lash:'mega',pierce:'nose',ears:'hoops'});
const STAR=()=>LK(S.flags.starF?{body:'f',skin:'#e0b28c',hair:'long',hairCol:'#e8e1c9',top:'leather',topCol:'#0b0b0c',bottom:'skirt',botCol:'#0b0b0c',shoes:'boots',lash:'smoky',ears:'hoops',neck:'pearlcross'}:{skin:'#9a6440',hair:'curtain',hairCol:'#0d0b0a',top:'blazer',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c',shoes:'boots',neck:'silver'});
const OPP=LK({hat:'balaclava',hatCol:'#0b0b0c',top:'hoodie',topCol:'#0b0b0c',bottom:'cargo',botCol:'#0b0b0c',shoes:'runner'});
const PLUG=LK({skin:'#45291a',hair:'cornrows',top:'puffer',topCol:'#0b0b0c',bottom:'sweats',botCol:'#3a3a3d',shoes:'runner',neck:'cuban',grill:'gold'});
const FIGHTER=LK({skin:'#6e432a',hair:'bald',top:'none',bottom:'sweats',botCol:'#0b0b0c',shoes:'runner',tats:'sleeves',face:'tear'});
const PARTYGUY=LK({skin:'#f3d6bd',hair:'mullet',hairCol:'#e8e1c9',top:'mesh',topCol:'#0b0b0c',bottom:'flare',shoes:'platform',eyes:'shield',neck:'cuban'});
const ENGINEER=LK({skin:'#c48b62',hair:'twists',top:'hoodie',topCol:'#26262b',bottom:'sweats',botCol:'#26262b',shoes:'lowtop',eyes:'rimless'});
const pal=()=>S.rel.tre?LK(NPC.tre):PARTYGUY;
const STARN=()=>S.flags.starF?'Vesper Lane':'Dorian Vale';

// ---------- cinematics ----------
Object.assign(CINE,{
 v_power:sc({scene:'stage',opts:{size:'club',screen:'NO SIGNAL',label:'Power cut'},music:null,fx:'mono',sfx:'impact',lines:()=>['Second song. The power dies. Pitch black, three hundred people breathing.','', 'One phone flashlight comes on. Then fifty. Then all of them.']}),
 v_shoot:sc({scene:'street',opts:{label:'Video shoot · 4 AM',sign:'ACTION',npcs:[{look:DIRECTOR,mode:'talk'}]},music:'rage',lines:()=>['Rented lights, a fog machine and a getaway car with no plates.','Director: "One take. You jump off the roof of the car on the drop. Trust me."','The roof of the car is higher than it looked.']}),
 v_fire:sc({scene:'studio',opts:{label:'Your studio · 3 AM'},music:null,fx:'red',sfx:'impact',lines:()=>['Smoke under the door. The power strip behind the desk is on fire.','','Every unreleased song you have is on that hard drive.']}),
 v_rooftop:sc({scene:'stage',opts:{size:'house',screen:'ROOFTOP',label:'Rooftop · 1 AM'},music:'rage',fx:'vhs',lines:()=>['Somebody\'s roof, a borrowed PA, two hundred kids and one staircase.','','Blue lights on the street below. Everyone looks at you.']}),
 v_secret:sc({scene:'stage',opts:{size:'basement',screen:'SECRET SHOW',label:'Laundromat lot · 11 PM'},music:'rage',fx:'vhs',sfx:'crowd',lines:()=>['You dropped a pin at 9 PM. By 11 the parking lot is full.','','Six hundred phones in the air. Nobody was supposed to know.']}),
 v_crash:sc({scene:'street',opts:s=>({label:'Highway shoulder · 2 AM',carCol:carCol()}),music:null,fx:'mono',sfx:'impact',lines:()=>['Glass on the asphalt. One headlight still on. Your ears are ringing.','','You\'re alive. You check twice.']}),
 v_ar:sc({scene:'office',opts:{npcs:[{look:LK(EXEC_LOOK),mode:'talk'}]},music:'calm',lines:()=>['A corner office forty floors up. Gold plaques on every wall, none of them yours.','A&R: "Play me something. Not your favorite. The one that sells."','You plug your phone into a speaker that costs more than your car.']}),
 v_plaque:sc({scene:'office',opts:{npcs:[{look:LK(EXEC_LOOK),mode:'talk'}]},music:'nite',sfx:'crowd',card:(s,c)=>bigCard(['','Gold','Platinum','Diamond'][c.lvl]+' plaque',`"${c.g.t}"`,fmt(c.g.st)+' streams'),
   lines:(s,c)=>['A framed record under a glass case. Your name is engraved on the bottom.',`Label rep: "${c.lvl>2?'Diamond. People don\'t get these. You got one.':c.lvl>1?'Platinum. Hang it somewhere your mom can see it.':'Gold. First of many.'}"`,'You hold it like it might disappear.']}),
 v_number1:sc({scene:'stage',opts:s=>({size:'venue',screen:'#1',label:'Underground Top 10'}),music:'rage',sfx:'crowd',card:(s,c)=>bigCard('Underground Top 10','#1',`"${c.g.t}"`),lines:(s,c)=>[`"${c.g.t}" is the number one song in the underground.`,'','Your phone has not stopped buzzing for nine hours.']}),
 v_lockin:sc({scene:'studio',opts:s=>({npcs:[{look:ENGINEER,mode:'sittalk'}]}),music:'dark',lines:()=>['Friday night. Phones in a drawer. Door locked from the inside.','Engineer: "Nobody leaves until we have three. I mean it."','Sunday, 6 AM. You have three.']}),
 m_penthouse:sc({scene:'mansion',opts:s=>({label:'Penthouse · 4 AM',npcs:[{look:PARTYGUY,mode:'dance'},{look:DANCER,mode:'dance'}]}),music:'nite',fx:'vhs',lines:()=>['Forty floors up. Bottles everywhere and a little white mountain on the glass table.','A guy you barely know: "Relax. Have a bump. It\'s a party."','The bathroom door has been locked for way too long.']}),
 m_star:sc({scene:'dinner',opts:s=>({label:'Maison Nuit · 11 PM',npcs:[{look:STAR(),mode:'sittalk'}]}),music:'nite',lines:()=>['Candles, a private room and a waiter who pretends not to recognize either of you.',`${STARN()}: "I've had your song on repeat for a month. I needed to see if you're real."`,'Paparazzi are already outside. Somebody always tells them.']}),
 m_night:sc({scene:'bedroom',opts:{label:'Later'},music:'nite',fx:'mono',lines:()=>['The door closes. The lights go off.','','What happened next is nobody\'s business.']}),
 m_hotel:sc({scene:'bedroom',opts:{label:'Hotel room · 6 AM'},music:null,fx:'vhs',sfx:'impact',lines:()=>['You wake up on the floor of a hotel room you don\'t remember booking.','','Sixty-four missed calls. Somebody\'s shoe is in the ice bucket.']}),
 m_traffic:sc({scene:'street',opts:s=>({label:'Traffic stop · 1 AM',carCol:carCol(),npcs:[{look:COP,mode:'talk'}]}),music:null,fx:'red',sfx:'impact',lines:()=>['Blue lights in the mirror. You pull over.','Officer: "License and registration. Know why I stopped you?"','You can feel exactly where everything in this car is.']}),
 m_opps:sc({scene:'street',opts:{label:'Your block · 11 PM',npcs:[{look:OPP,mode:'hype'},{look:OPP,mode:'talk'}]},music:'dark',fx:'red',lines:()=>['A video is going around: your people, caught slipping on your own block.','Masked up, laughing: "Where he at? Tell him come outside."','Everybody is waiting to see what you do.']}),
 m_dancer:sc({scene:'club',opts:{label:'Velvet Hour',pm:'idle',npcs:[{look:DANCER,mode:'dance'}]},music:'nite',sfx:'cash',lines:(s,c)=>[`Velvet Hour, 2 AM. The DJ cuts to "${c.g?c.g.t:'your song'}" and the whole room changes.`,'The headliner: "I do my whole set to this. Every night. You\'re welcome."','Money is falling from the ceiling. Literally.']}),
 m_plug:sc({scene:'street',opts:{label:'Gas station · 3 AM',sign:'GAS',npcs:[{look:PLUG,mode:'talk'}]},music:'dark',lines:(s,c)=>['He\'s leaning on your car before you even see him.',`Your plug: "${usd(c.amt||2000)}. You been ducking me. I don't like being ducked."`,'His friend in the car hasn\'t looked away from you once.']}),
 m_fight:sc({scene:'gym',opts:{label:'Warehouse fight night',pm:'idle',npcs:[{look:FIGHTER,mode:'hype'}]},music:'rage',sfx:'impact',lines:()=>['A warehouse, a chalk circle and two hundred people holding cash.','Your opponent: "Rappers can\'t fight. Prove me wrong."','Bare knuckles. No rounds. Nobody calls it but you two.']}),
 m_trip:sc({scene:'tokyo',opts:{label:'Somewhere · 3 AM (you think)'},music:'vamp',fx:'trip',lines:()=>['The streetlights are breathing. The signs are speaking in your ad-libs.','','You write a whole verse on your arm. Tomorrow it will either be genius or nothing.']}),
 m_rave:sc({scene:'club',opts:{label:'Warehouse rave · 5 AM',npcs:[{look:PARTYGUY,mode:'dance'},{look:DANCER,mode:'dance'}]},music:'rage',fx:'glitch',lines:()=>['The bass is a physical object. Everybody loves everybody.',`${S&&S.rel.tre?'Tre':'A stranger'}: "I love you, bro. I mean it. Drink water."`,'You haven\'t stopped dancing in four hours.']}),
 m_subs:sc({scene:'streamroom',opts:{label:'Subscribers only'},music:'nite',fx:'mono',lines:()=>['Ring light. Locked door. A paywall.','','You hit "go live." The subscriber count starts climbing.']})
});

// ---------- events with cinematics ----------
const EV=[
{id:'v_power',w:3,cd:10,c:s=>s.fans>1500&&s.flags.lastShow>=s.months-1,cine:'v_power',t:'Power cut',
 x:()=>'<p>The power died in the middle of your set. No mic, no beat, three hundred people in the dark.</p>',
 ch:[['Keep going a cappella',s=>{if(s.skill+rnd(-15,25)>55){add('rep',6);add('fans',Math.round(400+s.fans*.03));add('hype',6);return 'You rapped the whole song with no beat and the room sang every hook back with their flashlights up. The clip is everywhere.'}add('rep',-2);add('mood',-4);return 'You forgot the second verse with no beat under it. Somebody filmed it. Of course they did.'}],
     ['Crowd surf in the dark',s=>{add('health',-4);add('hype',9);add('fans',Math.round(200+s.fans*.015));return 'You jumped. They caught you. Mostly.'}],
     ['Call it',s=>{add('mood',-3);return 'You walked off. Half the crowd asked for refunds. The other half stayed and waited.'}]]},
{id:'v_shoot',w:3,cd:9,c:s=>released().length>0&&s.fans>2500,cine:'v_shoot',t:'The video shoot',
 x:()=>'<p>Your director wants you to jump off the roof of a moving car on the drop. One take, no permit.</p>',
 ch:[['Jump',s=>{const g=latest();if(chance(.6)){if(g)g.boost+=2;add('hype',10);add('clout',4);return `You landed it. The video for "${g?g.t:'the song'}" looks insane and the song is climbing again.`}add('health',-18);hospital('You broke your wrist jumping off a car for a music video.');return 'You did not land it. The footage is still fire. Your wrist is not.'}],
     ['Pay a stunt double',s=>{s.money-=Math.min(s.money,2000);const g=latest();if(g)g.boost+=1;add('hype',4);return 'The stunt double nailed it in a wig. Nobody can tell. You tell everyone anyway.'}],
     ['Rewrite the scene',s=>{add('skill',1);add('hype',2);return 'You moved the shoot to a laundromat. The video is weird. Weird works.'}]]},
{id:'v_fire',w:2,cd:24,c:s=>vault().length>=2,cine:'v_fire',t:'The studio is on fire',
 x:()=>'<p>A power strip behind the desk caught fire at 3 AM. The hard drive with every unreleased song is on the desk.</p>',
 ch:[['Run back in for the drive',s=>{add('health',-12);add('mood',4);add('rep',2);return 'You came out coughing, eyebrows singed, hard drive in your hand. Every song survived. You are a legend in the group chat.'}],
     ['Get out and save yourself',s=>{const n=lose(2);add('mood',-10);return `You got out. ${n} unreleased song${n>1?'s are':' is'} gone forever. You keep humming them in the shower.`}],
     ['Trust the cloud backup',s=>{if(s.studio>=2||chance(.4))return 'You did back up. Of course you did. Nothing lost but a desk.';const n=lose(3);add('mood',-14);return `The backup stopped syncing in March. ${n} songs, gone.`}]]},
{id:'v_rooftop',w:3,cd:12,c:s=>s.fans>800&&s.fans<120000,cine:'v_rooftop',t:'Rooftop show',
 x:()=>'<p>Your rooftop pop-up got way too big. Police are on the street below telling everyone to clear out.</p>',
 ch:[['One more song',s=>{add('heat',8);add('hype',10);add('fans',Math.round(500+s.fans*.03));if(chance(.25)){charge('unpermitted event',1);return 'One more song turned into three. A ticket turned into a court date. The video turned into 2 million views.'}return 'One more song. The crowd went crazy, the cops waited it out, and the video is on every page.'}],
     ['Move it downstairs',s=>{add('rep',3);add('fans',Math.round(200+s.fans*.01));return 'Two hundred kids in a basement with one working light. Somehow better.'}],
     ['Talk to the officers',s=>{add('heat',-3);add('rep',-1);return 'You shut it down politely. The officers asked for a selfie. Twice.'}]]},
{id:'v_crash',w:2,cd:24,c:s=>s.cars.length>0&&s.fans>5000,cine:'v_crash',t:'The crash',
 x:s=>`<p>You wrapped your car around a guardrail at 2 AM.${s.usedM>=s.months-1&&MAT()?' You had been drinking.':''}</p>`,
 ch:[['Call for help',s=>{add('health',-14);if(MAT()&&s.usedM>=s.months-1){add('heat',12);charge('DUI crash',2)}add('mood',-6);return s.usedM>=s.months-1&&MAT()?'Paramedics, then police, then a court date. You are alive. Keep saying that.':'Paramedics, a neck brace and a very long night. You are alive. Keep saying that.'}],
     ['Walk away before anyone comes',s=>{add('health',-10);add('heat',10);if(chance(.5)){charge('hit and run',2);return 'There was a camera on the guardrail. There is always a camera.'}return 'You walked four miles home in the dark. The car is in an impound lot under somebody else\'s name.'}],
     ['Write a song in the ambulance',s=>{add('health',-14);const g=makeSong({t:'GUARDRAIL',q:clamp(s.skill+10+rnd(0,12),10,98)});return `"${g.t}" is in your vault. The paramedic says it slaps.`}]]},
// ----- mature -----
{id:'m_penthouse',w:3,cd:8,c:s=>MAT()&&s.fans>4000,cine:'m_penthouse',t:'Penthouse afterparty',
 x:()=>'<p>An afterparty forty floors up. Somebody is cutting lines on the glass table. Somebody has been locked in the bathroom for twenty minutes.</p>',
 ch:[['Do a line and stay',s=>{S.addict=clamp(S.addict+10,0,100);S.usedM=s.months;add('mood',12);add('health',-6);add('clout',3);if(chance(S.addict/300)){hospital('Too much at a penthouse party. You woke up in an ambulance.');return 'Your heart was going a hundred miles an hour. Then nothing. You woke up in an ambulance.'}return 'You talked to everyone. You loved everyone. You don\'t remember any of it. The sun came up and you were still talking.'}],
     ['Check the bathroom',s=>{add('heat',5);add('rep',5);add('mood',-4);return 'A kid on the floor, lips blue. You called 911 and did chest compressions until they came. The party scattered. He texted you "thank you" a week later.'}],
     ['Leave quietly',s=>{add('mood',-2);return 'You left. The news the next morning said someone at a penthouse party almost didn\'t make it.'}]]},
{id:'m_star',w:3,cd:12,once:0,c:s=>MAT()&&s.fans>25000,pre:s=>{s.flags.starF=chance(.6)?1:0;return {}},cine:'m_star',t:'In your DMs',
 x:s=>`<p><b>${STARN()}</b>, the most famous face on every billboard in the city, slid into your DMs: <i>"dinner? just us."</i></p>${s.rel.partner?'<p>You have a partner at home.</p>':''}`,
 ch:[['Go to dinner, then go home with them',s=>{S.hookups++;add('mood',10);add('clout',8);add('fans',Math.round(1500+s.fans*.03));cine('m_night',{});if(s.rel.partner){S.cheat=true;relAdd('partner',-5)}return `Dinner turned into their place. The paparazzi caught you both leaving at 7 AM. Your name is trending next to ${STARN()}'s.`+(s.rel.partner?' Your partner has seen the photos.':'')}],
     ['Just dinner',s=>{add('clout',4);add('mood',4);return 'Dinner only. Great conversation, one photo, a thousand rumors.'}],
     ['Screenshot it and post it',s=>{add('clout',5);add('rep',-3);add('fans',Math.round(500+s.fans*.02));return 'Clout move. They blocked you. The screenshot has 400K likes.'}]]},
{id:'m_hotel',w:3,cd:8,c:s=>MAT()&&s.usedM>=s.months-1&&S.addict>20,cine:'m_hotel',t:'Hotel room, 6 AM',
 x:()=>'<p>You woke up on the floor of a hotel room you don\'t remember booking. Sixty-four missed calls. You were supposed to be somewhere last night.</p>',
 ch:[['Call your manager',s=>{add('rep',-4);s.money-=Math.min(s.money,3000);return 'You missed a paid show. The promoter wants the deposit back. Your manager just said "again?" and hung up.'}],
     ['Check what you posted',s=>{if(chance(.5)){add('fans',Math.round(800+s.fans*.03));add('rep',-3);return 'You went live at 3 AM and freestyled for an hour, shirtless, crying. It has 3 million views. Half of them are worried about you.'}add('rep',-7);add('clout',-3);return 'You posted your ex\'s number. And your manager\'s. And a picture of your manager.'}],
     ['Go back to sleep',s=>{add('health',-4);S.addict=clamp(S.addict+4,0,100);return 'Room service, blackout curtains, another twelve hours. Nobody can find you. That\'s the point, right?'}]]},
{id:'m_traffic',w:3,cd:10,c:s=>MAT()&&s.cars.length>0&&(s.gun||s.usedM>=s.months-1),cine:'m_traffic',t:'Pulled over',
 x:s=>`<p>Blue lights at 1 AM.${s.gun?' There\'s a gun under the seat.':''}${s.usedM>=s.months-1?' The car smells like last night.':''}</p>`,
 ch:[['Hands on the wheel, stay calm',s=>{if((s.gun||chance(.3))&&chance(.45)){add('heat',10);charge(s.gun?'gun possession':'possession',s.gun?2:1);if(s.gun)s.gun=false;return 'He searched the car. He found it. You are booked, printed and out by morning with a court date.'}add('heat',2);return 'A warning and a long stare. You drove home at exactly the speed limit.'}],
     ['Floor it',s=>{if(chance(.4)){add('heat',18);add('clout',5);return 'You lost them on the highway. Your car is on the news. You are not, yet.'}add('heat',20);add('health',-10);charge('evading police',3);return 'Spike strips, a fence and four officers. You are going to need a very good lawyer.'}],
     ['Call your lawyer on speaker',s=>{if(s.staff&&s.staff.lawyer){add('heat',-2);return 'Your lawyer said six words. The officer let you go.'}add('heat',6);return 'You don\'t have a lawyer. You called your mom on speaker. It did not help.'}]]},
{id:'m_opps',w:3,cd:9,c:s=>MAT()&&s.gang&&s.fans>2000,cine:'m_opps',t:'Caught slipping',
 x:()=>'<p>The opps caught one of your people slipping on your own block and posted the video. Everyone is waiting to see what you do.</p>',
 ch:[['Slide back',s=>{add('heat',22);add('rep',8);add('clout',4);if(chance(.35)){add('health',-30);hospital('You got shot sliding on the opps.');return 'It went wrong. You got hit twice. You lived. The streets are talking about it either way.'}if(chance(.35)){charge('assault',3);return 'You made your point. Somebody made a call. Now there\'s a warrant.'}return 'You made your point. Nobody is laughing on that block anymore. Nobody is sleeping either.'}],
     ['Answer with a diss track',s=>{add('heat',6);add('rep',5);const g=makeSong({t:'NO SMOKE',q:clamp(s.skill+8+rnd(0,12),10,98)});return `"${g.t}" is in your vault. It names names. Your lawyer would hate it.`}],
     ['Let it go',s=>{add('rep',-6);add('heat',-6);add('mood',-5);return 'You let it go. Some people called you soft. Your mom called you smart.'}]]},
{id:'m_dancer',w:3,cd:10,c:s=>MAT()&&released().length>0&&s.fans>3000,pre:s=>({g:released().slice().sort((a,b)=>b.q-a.q)[0]}),cine:'m_dancer',t:'Club anthem',
 x:(s,c)=>`<p>The headliner at Velvet Hour, the biggest strip club in the city, does her whole set to "${c.g.t}" every night. Now every club in town plays it.</p>`,
 ch:[['Pull up and make it rain',(s,c)=>{s.money-=Math.min(s.money,5000);c.g.boost+=2;add('clout',6);add('fans',Math.round(800+s.fans*.03));return `You threw five thousand singles off the balcony. "${c.g.t}" is the biggest song in every club in the city.`}],
     ['Shout her out',(s,c)=>{c.g.boost+=1.2;add('fans',Math.round(400+s.fans*.02));return 'You posted her set with your song on it. Both of you went up.'}],
     ['Stay home',(s,c)=>{c.g.boost+=.6;return 'You stayed home. The song kept running without you.'}]]},
{id:'m_plug',w:3,cd:8,c:s=>MAT()&&S.addict>30,pre:s=>({amt:Math.round(1500+S.addict*90)}),cine:'m_plug',t:'You owe the plug',
 x:(s,c)=>`<p>Your plug says you owe him <b>${usd(c.amt)}</b>. He's leaning on your car. He's not asking.</p>`,
 ch:[['Pay him',(s,c)=>{s.money-=Math.min(s.money,c.amt);return s.money<=0?'You paid him everything you had. He said "see you next week." He meant it.':'You paid. He smiled. "See, we good." For now.'}],
     ['Pay him with a feature',(s,c)=>{add('rep',-4);const g=makeSong({feat:'Lil Plug',q:clamp(s.skill*.6+rnd(0,15),5,80)});return `"${g.t}" feat. Lil Plug is in your vault. He cannot rap. You're square now.`}],
     ['Tell him no',(s,c)=>{if(chance(.6)){cine('scrap',{k:'jumped',n:2,looks:[PLUG,OPP],lb:'Gas station · 3 AM',music:'dark',fx:'red',cold:1,opts:{sign:'GAS'}});add('health',-22);add('mood',-10);hospital('You got jumped at a gas station over a drug debt.');return 'They jumped you right there by pump four. You woke up in the hospital. You still owe him.'}add('rep',3);add('heat',4);return 'You stared him down. He laughed and drove off. That might be worse.'}]]}
];
EV.forEach(e=>EVENTS.push(e));

// ---------- the music side ----------
const LV=[[0,'New'],[3,'Learning'],[7,'Fluent'],[12,'Native'],[20,'Pioneer'],[32,'Legend']];
const lvl=g=>{const x=(S.sound&&S.sound[g])||0;let i=0;LV.forEach((l,k)=>{if(x>=l[0])i=k});return i};
const mk0=window.makeSong;
window.makeSong=o=>{const g=mk0(o);if(!S)return g;ens();const k=g.g,b=lvl(k)*2+S.lv.inst;g.q=clamp(g.q+b,1,99);
  {const was=lvl(k);S.sound[k]=(S.sound[k]||0)+1;const now=lvl(k);if(now>was){toast(`Your ${GN(k)} is now ${LV[now][1]}: +${now*2} quality on every ${GN(k)} song.`,'Your sound');log(`Your <b>${GN(k)}</b> sound levelled up: ${LV[now][1]}.`,'good');if(now===5)ach('v_legend')}}
  return g};
function soundSheet(){ens();list('Your sound',[{sec:'Genre mastery'}].concat(GENRES.map(([k,n,d])=>{const i=lvl(k),x=S.sound[k]||0,nx=LV[i+1];
  return {t:`${n} · ${LV[i][1]}`,d:`${x} songs made${nx?` · ${nx[0]-x} more to ${nx[1]}`:' · maxed'} · +${i*2} quality`,right:`<span class="grade">${i}/5</span>`,keep:1,fn:()=>{}}})),
  '<p class="desc" style="padding:10px 18px 0">Every song you make in a genre teaches you that sound. Higher levels add quality to every song in it.</p>')}
const INST=['Piano','Guitar','Bass'];
function lessons(){const i=S.lv.inst;if(i>=3)return;S.lv.inst++;add('skill',2);add('mood',2);act('session');
  result(`${INST[i]} lessons`,`Three nights a week with a teacher who has no idea who you are. You can play ${INST[i].toLowerCase()} now, badly but on purpose. <b>+1 quality</b> on every song from now on.`,'Music','good')}
function lockin(){const n=3,out=[];for(let i=0;i<n;i++){const g=makeSong({});g.q=clamp(g.q+ri(0,8),1,99);out.push(g)}add('health',-10);add('mood',-3);add('skill',2);ach('v_lockin');cine('v_lockin',{});
  result('Lock-in',`Three songs in one weekend: ${out.map(g=>`"${g.t}" (${grade(g.q)})`).join(', ')}. You need a shower and a week of sleep.`,'Studio','bass')}
function master(g){g.mast=1;const b=ri(4,8);g.q=clamp(g.q+b,1,99);act('session');result('Mastered',`"${g.t}" came back louder, wider and cleaner. <b>+${b} quality</b>. Grade ${grade(g.q)} now.`,'Studio','good')}
const TOPICS=[
 ['money','Money','Easy to write. Easy to forget.',()=>true,s=>{add('hype',3);return [2,'PAPER ROUTE']}],
 ['mom','Your mom','The song you play for her in the car.',()=>true,s=>{if(S.rel.mom)relAdd('mom',10);add('mood',4);return [6,'MAMA DONT CRY']}],
 ['ex','Your ex','Petty, specific, extremely replayable.',()=>true,s=>{if(S.rel.partner)relAdd('partner',-8);add('clout',2);return [6,'READ RECEIPTS']}],
 ['opps','The opps','Name names. Heat follows.',()=>MAT(),s=>{add('heat',6);add('rep',3);return [7,'NO WITNESS']}],
 ['habit','Your habit','The truth about the cup, the pills, all of it.',()=>MAT()&&S.addict>15,s=>{add('mood',-6);add('rep',4);return [11,'PURPLE MOUTH']}],
 ['her','Infantladen','Don\'t tell her. She\'ll know anyway.',()=>S.friends&&S.friends.infant&&S.friends.infant.dating,s=>{relAdd('infant',8);return [8,'SKATE PARK SAD']}],
 ['night','Last night','Things you can\'t say in interviews.',()=>MAT(),s=>{add('clout',3);return [5,'4 AM CONFESSIONS']}]];
function realLife(){list('Write about what?',TOPICS.filter(t=>t[3]()).map(([k,n,d,ok,fx])=>({t:n,d,e:1,fn:()=>{const [b,ti]=fx(S);const g=makeSong({t:ti});g.q=clamp(g.q+b+ri(-3,5),1,99);act('session');result('From real life',`"${g.t}" is in your vault, grade ${grade(g.q)}. The truth hits different.`,'New song','bass')}})))}
function openVerse(){const n=Math.round(300+S.fans*.03);add('fans',n);add('hype',6);add('rep',2);
  if(chance(.3)){const a={n:pk(['yung static','Saint Lowkey','babygirl.exe','KID ASHTRAY','lil faultline']),fans:ri(500,4000),pot:rnd(1.02,1.12)};S.artists.push(a);
    result('Open verse challenge',`Thousands of kids rapped on your beat. One of them, <b>${a.n}</b>, was crazy. You signed them on the spot. +${fmt(n)} fans.`,'Music','good');return}
  result('Open verse challenge',`Thousands of kids rapped on your beat and tagged you. +${fmt(n)} fans. The best verse was by a twelve-year-old. You are a little scared.`,'Music','good')}
function secretShow(){const n=Math.round(300+S.fans*.025);add('fans',n);add('rep',5);add('hype',8);S.flags.secretY=S.months;cine('v_secret',{});
  result('Secret show',`You dropped a pin at 9 PM. By 11 there were 600 people in a laundromat parking lot. +${fmt(n)} fans.`,'Live','crowd')}
function arSession(){fireEvent(AR)}
const AR={id:'v_ar',cine:'v_ar',t:'A&R listening session',x:()=>'<p>The label\'s top A&R wants to hear your vault. He\'ll pick one song to push with real money.</p>',
 ch:[['Play the one that sells',s=>{const g=vault().sort((a,b)=>b.q-a.q)[0];if(!g)return 'You had nothing to play. Awkward.';releaseSong(g);g.boost+=2.5;add('hype',8);return `He picked "${g.t}". It's out now with a real budget behind it.`}],
     ['Play the one you love',s=>{const g=vault().sort((a,b)=>a.q-b.q)[0];if(!g)return 'You had nothing to play.';add('rep',4);if(chance(.4)){releaseSong(g);g.boost+=2;return `He didn't get it at first. Then he played it four more times. "${g.t}" is out with label money behind it.`}return '"Interesting." He checked his phone. You know what that means.'}],
     ['Walk out',s=>{add('rep',3);add('clout',2);return 'You said "I\'ll put it out myself" and left. It felt incredible for about an hour.'}]]};
// plaques, #1 songs and the adult side of the month
const oH=window.HOOK_month;
window.HOOK_month=()=>{oH&&oH();if(!S)return;ens();
  let shown=0;released().forEach(g=>{if(g.pl==null&&g.plaque)g.pl=1;const l=g.st>=2e8?3:g.st>=5e7?2:g.st>=1e7?1:0;if(l>(g.pl||0)){g.pl=l;if(l>1){ach(l===3?'v_plaque3':'v_plaque2');add('clout',l*4);log(`"${g.t}" went ${l===3?'diamond':'platinum'}.`,'big')}if(!shown++)cine('v_plaque',{g,lvl:l})}});
  const top=released().filter(g=>g.mst>0).sort((a,b)=>b.mst-a.mst)[0];
  if(top&&!top.n1&&S.rivals&&S.rivals.length){const best=Math.max(...S.rivals.map(r=>r.fans*9));if(top.mst>best){top.n1=1;ach('v_number1');add('clout',6);add('hype',10);log(`"${top.t}" is the number one song in the underground.`,'big');cine('v_number1',{g:top})}}
  if(S.flags.onefan&&MAT()){const m=Math.round(800+S.clout*120+S.fans*.004);S.money+=m;if(chance(.08)){if(S.rel.mom)relAdd('mom',-6);log('Your mom found your subscriber page. She hasn\'t called since.','bad')}}};

// ---------- new rows ----------
window.EXTRA=window.EXTRA||{};
const wrap=(k,fn)=>{const old=EXTRA[k];EXTRA[k]=()=>(old?old():[]).concat(fn())};
wrap('Studio',()=>S.jail>0?[]:[{sec:'Your sound'},
  {t:'Your sound',d:'Genre mastery: every song in a genre makes you better at it.',keep:1,fn:soundSheet},
  {t:'Write from real life',d:'Pick something true. The truth adds quality.',defer:1,fn:realLife},
  {t:'Lock-in weekend',d:'Three songs at once, with an engineer. Rough on your health.',e:3,lock:S.studio<1?'Upgrade your studio first':0,fn:lockin},
  {t:'Get a song mastered',d:'A real engineer. +4 to +8 quality on one vault song.',defer:1,lock:vault().filter(g=>!g.mast).length?0:'No unmastered vault songs',fn:()=>pickSongs('Master which song?',vault().filter(g=>!g.mast),master,1,1500)},
  {t:S.lv&&S.lv.inst>=3?'You play piano, guitar and bass':`Take ${INST[(S.lv&&S.lv.inst)||0].toLowerCase()} lessons`,d:'+1 quality on every song, for good.',e:1,cost:800,lock:S.lv&&S.lv.inst>=3?'All three learned':0,fn:lessons}]);
wrap('Career',()=>S.jail>0?[]:[{sec:'Getting heard'},
  {t:'Open verse challenge',d:'Post a beat. Let the internet rap on it.',e:1,lock:S.fans<5000?'Needs 5K fans':0,fn:openVerse},
  {t:'Drop a pin: secret show',d:'Free pop-up. Fans, rep and hype.',e:2,lock:S.fans<2000?'Needs 2K fans':S.flags.secretY>S.months-4?'Once every 4 months':0,fn:secretShow},
  {t:'A&R listening session',d:'A label picks one vault song and pushes it.',e:1,lock:S.fans<10000?'Needs 10K fans':vault().length<2?'Need 2 vault songs':0,fn:arSession}]);
wrap('Life',()=>{if(!MAT()||S.jail>0)return [];return [{sec:'After dark · mature'},
  {t:'Take shrooms',d:'A long, strange night. Your next song could be genius.',e:1,cost:80,fn:()=>{add('mood',8);S.inv.high=1;S.usedM=S.months;cine('m_trip',{});if(chance(.5)){add('skill',2);result('The trip','You came back with a verse written on your arm. It\'s the best thing you\'ve ever written. You think.','Vices','tab')}else{add('mood',-10);result('Bad trip','Six hours convinced your phone was judging you. You threw it in a lake.','Vices','bad')}}},
  {t:'Molly at a warehouse rave',d:'Pure love for eight hours. The comedown is real.',e:1,cost:200,fn:()=>{add('mood',14);add('health',-6);S.addict=clamp(S.addict+5,0,100);S.usedM=S.months;cine('m_rave',{});result('Warehouse rave','You hugged two hundred strangers and told every one of them about your mixtape. Tuesday is going to be rough.','Vices','bass')}},
  {t:'Throw a penthouse party',d:'Bottles, strangers, bad decisions. Clout up.',e:1,cost:20000,lock:S.fans<4000?'Needs 4K fans':0,fn:()=>{add('clout',6);fireEvent(EV.find(e=>e.id==='m_penthouse'))}},
  {t:'Warehouse fight night',d:'Bare knuckles for cash. Win big or get hurt.',e:2,fn:()=>{const w=chance(clamp(.25+S.health/250,.2,.7));cine('m_fight',{w});if(w){const m=ri(3000,9000);S.money+=m;add('rep',6);add('clout',4);add('health',-8);ach('v_fight');result('Fight night',`You won. Swollen hands, ${usd(m)} in a paper bag and a clip that has the whole internet talking.`,'Street','good')}else{add('health',-25);add('rep',-3);add('mood',-6);if(S.health<20)hospital('You got knocked out cold at a warehouse fight.');result('Fight night','You lost. Badly. The clip has twice as many views as your last song.','Street','bad')}}},
  {t:S.flags.onefan?'Close your subscriber page':'Start a subscriber page',d:S.flags.onefan?'Your family will be relieved.':'18+ content. Money every month. Your family will find out.',e:1,fn:()=>{if(S.flags.onefan){S.flags.onefan=0;add('rep',2);log('You closed your subscriber page.');return}S.flags.onefan=1;ach('v_onefan');add('clout',5);add('rep',-4);cine('m_subs',{});result('Subscribers only','Ring light, locked door, paywall. Money every month from now on. Your mom will find out. Moms always find out.','Mature','cash')}}]});

// =====================================================================
// THE SET: joining, ranks, loyalty, work, the opps, funerals, and what leaving costs (18+, mature content on)
// Every set, street and person here is made up.
// =====================================================================
const SETA=['Low End','Northgate','Ashblock','Ninth Street','Eastline','Hollow Hill','Dead End','Cypress Court'],SETB=['Crows','Kings','Ghosts','Wolves','Saints','Mob','Boys','Gang'];
const SETC=['#5a2a7a','#2e5e2e','#c89a1a','#e8e6e0','#0b0b0c','#7a4a1a'];
const HOMIES=['Lil Ash','Tank','Boogie','Smoke','Peanut','Juju','K-Rock','Bam','Tiny','Dre'],OGN=['Big Saint','Unc Ray','OG Moe','Pops','Big Lou'];
const RANKS=[[0,'Lil homie'],[20,'Soldier'],[50,'Respected'],[90,'Big homie'],[140,'OG']];
Object.assign(ACH,{set_in:'Blessed in',set_og:'OG status',set_solid:'Stayed solid',set_out:'Walked away',set_war:'Survived a war'});
const ST=()=>S&&S.gang&&S.set;
const rankI=()=>{let i=0;if(S.set)RANKS.forEach((r,k)=>{if(S.set.cred>=r[0])i=k});return i};
const rankN=()=>RANKS[rankI()][1];
const loyal=n=>{S.set.loyal=clamp(S.set.loyal+n,0,100)};
const cred=n=>{S.set.cred=Math.max(0,S.set.cred+n)};
const homie=()=>S.set.homie,og=()=>S.set.og;
function setObj(){const col=pk(SETC),name=pk(SETA)+' '+pk(SETB);let opp;do{opp=pk(SETA)+' '+pk(SETB)}while(opp.split(' ')[0]===name.split(' ')[0]);
  const top=col==='#0b0b0c'?'#e8e6e0':col;
  const hl={skin:pk(SKINS),hair:pk(['twists','cornrows','locsshort','buzz']),hat:pk(['bandana','durag','trucker']),hatCol:col,top:pk(['hoodie','puffer','tee']),topCol:top,bottom:pk(['cargo','sweats','stack']),botCol:'#0b0b0c',shoes:'runner',neck:'silver',tats:'forearms'};
  return {name,opp,col,cred:0,rank:0,loyal:50,joined:S.months,seen:S.months,work:-99,war:0,payroll:0,fallen:0,left:0,snitch:0,homie:pk(HOMIES),og:pk(OGN),
    hl,ml:Object.assign({},hl,{skin:pk(SKINS),hair:pk(['locsback','short','sponge']),hat:'hood',hatCol:top,top:'hoodie'}),
    ol:{skin:pk(['#45291a','#6e432a','#9a6440']),hair:'bald',hairCol:'#9a9a9a',beard:'full',top:'leather',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c',shoes:'boots',neck:'rosary',eyes:'slim'},
    pl:{skin:pk(SKINS),hair:pk(['twists','buzz','cornrows']),hat:'balaclava',hatCol:pk(SETC.filter(c=>c!==col)),top:'hoodie',topCol:'#0b0b0c',bottom:'cargo',botCol:'#0b0b0c',shoes:'runner'}}}
function setRel(){const t=S.set;if(!S.rel.sethomie)S.rel.sethomie={n:t.homie,role:`${t.name} · your homie`,r:55};if(!S.rel.setog)S.rel.setog={n:t.og,role:`${t.name} · the OG`,r:35}}
const ensSet=()=>{if(!S)return;if(S.gang&&!S.set){S.set=setObj();setRel()}if(S.set){NPC.sethomie=S.set.hl;NPC.setog=S.set.ol}};
const oE2=window.ensureState;window.ensureState=()=>{oE2&&oE2();ensSet()};
const P=()=>S.setP||S.set;
const HL=()=>LK(P().hl),ML=()=>LK(P().ml),OL=()=>LK(P().ol),PL=()=>LK(P().pl);
function joinSet(how){const t=S.setP||setObj();delete S.setP;S.set=t;S.gang=true;setRel();ensSet();add('rep',10);add('heat',15);ach('set_in');log(`You're <b>${t.name}</b> now. ${how}`,'big')}
function leave(clean){const t=S.set;S.gang=false;t.left=clean?2:1;delete S.rel.sethomie;delete S.rel.setog;add('heat',-12);ach('set_out');log(`You left <b>${t.name}</b>.`,clean?'':'bad')}

// ---------- the set's cinematics ----------
Object.assign(CINE,{
 set_join:sc({scene:'street',opts:()=>({label:`${P().name} · the block`,sign:'CORNER STORE',npcs:[{look:HL(),mode:'talk'},{look:ML(),mode:'idle'},{look:OL(),mode:'idle'}]}),music:'dark',
   lines:()=>['Corner store, 11 PM. Everybody on the block stops talking when you walk up.',`${P().homie}: "You want in? Then you're in all the way. Ain't no part-time."`,'You know there\'s no small version of this.',`${P().og} hasn't said a word. He's just watching.`]}),
 set_block:sc({scene:'street',opts:()=>({label:`${S.set.name} · the block`,npcs:[{look:HL(),mode:pk(['talk','dance'])},{look:ML(),mode:'idle'}]}),music:'dark',
   lines:()=>[pk(['Folding chairs, a speaker on a milk crate and the same four songs on repeat.','Summer night. Somebody\'s grilling. Somebody\'s little cousin is doing wheelies.','The block at 2 AM. Quiet until it isn\'t.']),`${homie()}: "${pk(['You famous now and still out here. That\'s love.','Play the new one. Again. Again.','Ain\'t nobody touching you while we out here.','Remember when you was rapping on the bus? Look at you.'])}"`,'']}),
 set_work:sc({scene:'street',opts:s=>({label:'Across town · 1 AM',carCol:carCol(),npcs:[{look:ML(),mode:'idle'}]}),music:'dark',fx:'mono',lines:(s,c)=>[c.l0||'Headlights off. Engine running.','',c.l2||'Nobody says a word the whole ride back.']}),
 set_video:sc({scene:'street',opts:()=>({label:'Video shoot · the block',sign:S.set.name.toUpperCase(),npcs:[{look:HL(),mode:'hype'},{look:ML(),mode:'hype'}]}),music:'rage',fx:'vhs',lines:()=>['The whole block came out. Forty people in the frame, no permits.',`${homie()}: "Put us all in it. Every last one."`,'You\'ve never meant a song more.']}),
 set_og:sc({scene:'street',opts:()=>({label:'Front porch · Sunday',npcs:[{look:OL(),mode:'talk'}]}),music:'calm',lines:(s,c)=>['Sunday. He\'s on his porch like he\'s been there forty years. He has.',`${og()}: "${c.l||'Sit down.'}"`,'You listen. You don\'t always, but you do today.']}),
 set_rank:sc({scene:'street',opts:()=>({label:`${S.set.name}`,npcs:[{look:OL(),mode:'talk'},{look:HL(),mode:'hype'}]}),music:'dark',sfx:'impact',card:()=>bigCard(S.set.name,rankN(),'your new rank'),
   lines:()=>['The whole set in one parking lot. They called it for you.',`${og()}: "You earned it. Don't make me regret it."`,'Everybody is looking at you different now.']}),
 set_funeral:sc({speaker:1,scene:'street',opts:(s,c)=>({label:'Funeral · Saturday',npcs:[{look:ML(),mode:'idle'},{look:OL(),mode:'idle'}]}),music:null,fx:'mono',lines:(s,c)=>[`White T-shirts with ${c.n}'s face on them. His mom is holding everybody up.`,`${og()}: "Too young. They always too young."`,'You can\'t stop looking at his little brother.']}),
 set_war:sc({scene:'street',opts:()=>({label:`${S.set.opp} · their block`,npcs:[{look:PL(),mode:'hype'},{look:Object.assign(PL(),{hat:'hood'}),mode:'talk'}]}),music:'dark',fx:'red',lines:()=>[`${S.set.opp} posted a video on your block. In your colors. Laughing.`,'Masked up: "Tell your little rapper to come see us."','Now it\'s personal.']}),
 set_hit:sc({scene:'street',opts:s=>({label:'Your block · 3 AM',carCol:carCol()}),music:null,fx:'red',sfx:'impact',lines:(s,c)=>[c.l0||'Glass everywhere. Car alarms all the way down the street.','',c.l2||'Everybody\'s phone is ringing at once.']})
});

// ---------- events ----------
const SET_JOIN={id:'set_join',cine:'set_join',pre:s=>{S.setP=S.setP||setObj();return {}},t:'Getting put on',
 x:()=>`<p><b>${P().name}</b> run your block. <b>${P().homie}</b> grew up two doors down from you. <b>${P().og}</b> has been on that porch since before you were born.</p><p>Getting in costs something. Getting out costs more.</p>`,
 ch:[['Get jumped in',s=>{cine('scrap',{k:'jumped',n:4,hug:1,looks:[HL(),ML(),OL(),HL()],lb:P().name+' · the block',music:'dark',opts:{sign:'CORNER STORE'},l0:P().homie+': "Thirteen seconds. Don\'t fall."',l1:'You get up on your own. That\'s the part they were watching for.',cold:1});add('health',-22);joinSet('You got jumped in.');loyal(25);cred(8);return 'Thirteen seconds. Six of them. You got up on your own and every one of them hugged you after.'}],
     ['Put in work first',s=>{if(chance(.7)){joinSet('You put in work to get in.');loyal(12);cred(12);add('heat',8);s.money+=ri(800,2500);return 'They sent you on a run across town. You came back with the bag and no questions. You\'re in.'}joinSet('You got in the hard way.');charge('possession with intent',2);add('heat',14);return 'Police stopped the car three blocks in. You didn\'t say a word, and that\'s the only reason they let you in.'}],
     ['Pay your way in',s=>{s.money-=Math.min(s.money,5000);joinSet('You paid your way in.');loyal(-15);return 'They took the money. You\'re in. Nobody looks at you the same, and not in a good way.'}],
     ['Not today',s=>{const n=P().homie;delete S.setP;add('rep',-1);return `${n}: "Door's open. For now."`}]]};
const SET_RANK={id:'set_rank',cine:'set_rank',t:'Promoted',x:()=>`<p>The set made it official. You're <b>${rankN()}</b> in <b>${S.set.name}</b> now.</p>`,
 ch:[['Throw a party for the block',s=>{s.money-=Math.min(s.money,4000);loyal(10);add('mood',8);add('rep',3);return 'Grills, a bounce house for the kids and a sound system that set off car alarms for three blocks.'}],
     ['Keep it quiet',s=>{add('heat',-3);return 'No posts. No party. The people who need to know already know.'}]]};
const SET_LEAVE={id:'set_leave',cine:'set_og',pre:()=>({l:'So you want out.'}),t:'Leaving the set',
 x:()=>`<p>You want out of <b>${S.set.name}</b>. ${og()} is listening. Everybody else is pretending not to.</p>`,
 ch:[['Ask the OG for a pass',s=>{if(rel('setog')>=50||S.set.loyal>=70){leave(true);add('rep',-3);return `${og()} nodded. "You made it out. That's what we wanted for you." You're out clean.`}loyal(-10);return `${og()}: "Not yet. You ain't earned that." You're still in.`}],
     ['Buy your way out',s=>{const k=Math.round(20000+s.fans*.08);if(s.money<k)return `They want ${usd(k)}. You don't have it.`;s.money-=k;leave(true);add('rep',-6);return `${usd(k)} and you're out. Nobody hugged you goodbye.`}],
     ['Just stop showing up',s=>{leave(false);add('rep',-8);return 'You stopped answering. You moved your mom. You started looking over your shoulder.'}],
     ['Stay',s=>{loyal(5);return 'You stayed. Maybe next year.'}]]};
const SEV=[
{id:'set_funeral',w:2,cd:14,c:s=>MAT()&&ST()&&s.rel.sethomie&&(S.set.war>0||S.set.cred>25),pre:s=>{const n=S.set.homie;S.set.fallen++;delete S.rel.sethomie;S.set.homie=pk(HOMIES.filter(x=>x!==n));add('mood',-15);return {n}},cine:'set_funeral',t:'Rest easy',
 x:(s,c)=>`<p><b>${c.n}</b> got killed last night outside the corner store. He was twenty.</p>`,
 ch:[['Pay for the funeral',(s,c)=>{s.money-=Math.min(s.money,8000);loyal(12);add('rep',4);return `You paid for everything. The casket, the shirts, the repast. His mom held your face and said thank you.`}],
     ['Make a tribute song',(s,c)=>{const g=makeSong({t:c.n.toUpperCase()+' FOREVER'});g.q=clamp(g.q+9,1,99);loyal(8);add('rep',3);return `"${g.t}" is in your vault. You couldn't get through the second verse without stopping.`}],
     ['Ride for him',(s,c)=>{S.set.war=6;cred(12);loyal(10);add('heat',16);if(chance(.3))charge('assault',3);return `${S.set.opp} took one of yours. Everybody knows what comes next.`}]]},
{id:'set_beef',w:3,cd:10,c:s=>MAT()&&ST()&&!S.set.war&&s.fans>2500,cine:'set_war',t:'The opps',
 x:()=>`<p><b>${S.set.opp}</b> came through your block and posted it. They want smoke.</p>`,
 ch:[['Ride on them',s=>{S.set.war=5;cred(8);loyal(6);add('heat',10);return 'It\'s a war now. Everybody on both blocks knows it.'}],
     ['Answer with a diss track',s=>{S.set.war=3;const g=makeSong({t:pk(['NO SMOKE','CROW KILLER','WRONG BLOCK','OPP PACK'])});g.q=clamp(g.q+6,1,99);cred(4);add('heat',5);return `"${g.t}" names every one of them. It's in your vault. It's a war on wax first.`}],
     ['Let the OGs handle it',s=>{loyal(-4);add('heat',-2);return `${og()} made some calls. Quiet for now.`}]]},
{id:'set_hit',w:6,cd:2,c:s=>MAT()&&ST()&&S.set.war>0,pre:()=>pk([{l0:'Somebody shot up the block at 3 AM. Glass everywhere.',l2:'Nobody died. This time.',k:'block'},{l0:'Your car. Eleven holes in the driver\'s door.',l2:'You were supposed to be in it.',k:'car'},{l0:`${S.set.homie} got caught at a red light.`,l2:'He\'s in surgery.',k:'homie'}]),cine:'set_hit',t:'They slid',
 x:(s,c)=>`<p>${c.l0} ${c.l2}</p><p>You're at war with <b>${S.set.opp}</b>.</p>`,
 ch:[['Retaliate',s=>{cred(10);loyal(8);add('heat',14);const r=Math.random();if(r<.2){add('health',-35);hospital('You got shot in a war between sets.');return 'It went wrong. You took two. The surgeon says you\'re lucky.'}if(r<.4){charge('attempted murder',4);return 'You made it back. So did a witness. There\'s a warrant now.'}S.set.war=Math.max(0,S.set.war-2);return `${S.set.opp} felt that one. It's quiet for now.`}],
     ['Lay low',s=>{loyal(-6);add('heat',-4);add('mood',-6);return 'You stayed inside for two weeks. Some of the homies noticed.'}],
     ['Squash it through the OGs',s=>{const k=Math.max(5000,Math.round(s.fans*.05));s.money-=Math.min(s.money,k);S.set.war=0;loyal(-5);add('heat',-8);ach('set_war');return `${og()} sat down with their OG. ${usd(k)} later, it's over. For now.`}]]},
{id:'set_snitch',w:5,cd:20,c:s=>MAT()&&ST()&&s.caseQ&&!S.set.snitch&&s.heat>35,cine:'court',t:'The deal',
 x:s=>`<p>Two detectives in a room with no windows. They'll make your <b>${s.caseQ.c}</b> case go away. All you have to do is talk about <b>${S.set.name}</b>.</p>`,
 ch:[['Take the deal',s=>{s.caseQ=null;S.set.snitch=1;add('heat',-20);add('rep',-4);return 'You talked for three hours. The case is gone. You feel sick. Paperwork has a way of getting out.'}],
     ['Stay solid',s=>{loyal(20);cred(14);ach('set_solid');add('rep',6);return 'You said "lawyer" and nothing else for six hours. Word got back to the block before you did.'}],
     ['Ask for your lawyer',s=>{if(s.staff&&s.staff.lawyer){add('heat',-6);return 'Your lawyer walked in and the detectives walked out.'}add('heat',2);return 'You asked for one. A public defender showed up the next day with forty other cases.'}]]},
{id:'set_paper',w:6,once:1,c:s=>MAT()&&s.set&&s.set.snitch===1&&chance(.35),pre:()=>{S.set.snitch=2;return {}},cine:'set_hit',t:'Paperwork',
 x:()=>'<p>Somebody posted your paperwork. Every page. Your name, highlighted.</p>',
 ch:[['Leave the city',s=>{if(S.gang)leave(false);s.money-=Math.min(s.money,15000);add('mood',-12);add('rep',-15);return 'New city, new number. You still check every car that slows down.'}],
     ['Face them',s=>{add('rep',-10);if(chance(.15)&&S.health<40){die('Paperwork caught up with you. The underground went quiet for a week.');return ''}add('health',-40);hospital('You got jumped by your own set over leaked paperwork.');if(S.gang)leave(false);return 'They didn\'t want to talk. You woke up in a hospital. You\'re not in the set anymore.'}],
     ['Say it\'s fake',s=>{if(chance(.3)){loyal(-30);add('rep',-6);return 'Some believe you. Most don\'t. Nobody passes you the aux anymore.'}if(S.gang)leave(false);add('rep',-20);return 'It wasn\'t fake. Everybody knows it wasn\'t fake.'}]]},
{id:'set_kid',w:2,cd:18,c:s=>MAT()&&ST()&&rankI()>=2&&s.fans>8000,pre:()=>({n:pk(['Lil Tay-Tay','Mookie','Baby Kash','Lil Saint','Tiny Dre'])}),cine:'set_block',t:'He wants in',
 x:(s,c)=>`<p>A fourteen-year-old from the block, <b>${c.n}</b>, keeps following you around. He wants to be in the set. He wants to be you.</p>`,
 ch:[['Tell him to stay in school',(s,c)=>{add('rep',4);add('mood',4);return 'You bought him a laptop and told him to make beats instead. He sends you one every week. They\'re getting good.'}],
     ['Put him on a song',(s,c)=>{S.artists.push({n:c.n,fans:ri(300,2000),pot:rnd(1.03,1.12)});add('rep',2);return `${c.n} is on your roster now. Music, not the street. That's the deal.`}],
     ['Let him in',(s,c)=>{loyal(6);cred(3);add('mood',-5);return 'He threw up the sign in your video. His mom stopped talking to you.'}]]},
{id:'set_tax',w:3,cd:12,c:s=>MAT()&&ST()&&s.fans>50000&&!S.set.payroll,cine:'set_og',pre:()=>({l:'You eating. The block ain\'t.'}),t:'The block wants a plate',
 x:()=>'<p>You blew up. The set wants a cut. Not a request.</p>',
 ch:[['Pay 10%',s=>{const k=Math.round(s.money*.1);s.money-=k;loyal(10);return `${usd(k)}. The block ate for a month.`}],
     ['Put them on payroll',s=>{S.set.payroll=1;loyal(15);return 'Five homies on payroll as "security." $5K a month. Everybody\'s happy.'}],
     ['Say no',s=>{loyal(-25);if(chance(.35)){s.money-=Math.min(s.money,Math.round(s.money*.2));add('health',-10);return 'They took it anyway. Your house, 2 AM. They knew where everything was.'}return 'Nobody said anything. That\'s worse.'}]]},
{id:'set_cut',w:9,once:0,cd:12,c:s=>MAT()&&ST()&&S.set.loyal<=10,cine:'set_war',t:'Cut off',
 x:()=>`<p>You haven't been around. You haven't been loyal. <b>${S.set.name}</b> decided for you.</p>`,
 ch:[['Take the beating',s=>{add('health',-25);leave(true);return 'They jumped you out the same way they jumped you in. It\'s over.'}],
     ['Pay your way out',s=>{const k=Math.max(10000,Math.round(s.money*.3));s.money-=Math.min(s.money,k);leave(true);return `${usd(k)} and you're out.`}]]},
{id:'set_ghost',w:4,cd:10,c:s=>MAT()&&!s.gang&&s.set&&s.set.left===1,cine:'set_war',t:'They remember',
 x:()=>`<p>You stopped showing up to <b>${S.set.name}</b> without a word. They found your new address.</p>`,
 ch:[['Pay them off',s=>{const k=Math.max(8000,Math.round(s.money*.2));s.money-=Math.min(s.money,k);s.set.left=2;return `${usd(k)} in a shoebox. They said you're good now.`}],
     ['Let security handle it',s=>{if(s.staff&&s.staff.security){s.set.left=2;add('heat',6);return 'Your security handled it. It made the news. You\'re left alone after that.'}add('health',-20);hospital('You got jumped by your old set.');return 'You don\'t have security. You do now have a hospital bill.'}],
     ['Ask the OG to call them off',s=>{if(chance(.5)){s.set.left=2;return 'He made one call. It\'s done.'}return 'He didn\'t pick up.'}]]}
];
SEV.forEach(e=>EVENTS.push(e));

// ---------- month to month ----------
const oH2=window.HOOK_month;
window.HOOK_month=()=>{oH2&&oH2();if(!S||!S.gang)return;ensSet();const t=S.set;if(!MAT())return;
  cred(1);if(S.months-t.seen>2){loyal(-4);if(t.loyal<30&&chance(.3))log(`${t.homie}: "You forgot where you came from?"`,'bad')}
  if(t.payroll){S.money-=5000;loyal(3)}
  add('fans',Math.round(S.fans*.0015*rankI()));if(rankI()>=3)add('rep',1);
  if(t.war>0){t.war--;if(t.war===0){ach('set_war');log(`The war with <b>${t.opp}</b> cooled off.`,'good')}}
  if(!S.rel.sethomie&&S.months%3===0){S.rel.sethomie={n:t.homie,role:`${t.name} · your homie`,r:45};log(`<b>${t.homie}</b> stepped up. He's your right hand now.`)}
  const r=rankI();if(r>t.rank){t.rank=r;if(r===4)ach('set_og');fireEvent(SET_RANK)}};

// ---------- the set sheet ----------
const MISS=[['hold','Hold the block down','Stand outside all night. Watch everything.',.12,[200,800],4,'Twelve hours on a corner. Nothing happened. That\'s the job.'],
 ['ride','Ride along','Drive the homies where they need to go. Don\'t ask.',.22,[500,2000],7,'You drove. You didn\'t ask. They paid you anyway.'],
 ['run','Run a package across town','Don\'t open it. Don\'t get pulled over.',.3,[1500,5000],10,'You never opened it. You never got pulled over.'],
 ['debt','Collect a debt','Somebody owes the set. Go get it.',.35,[1000,4000],12,'He paid. You didn\'t have to raise your voice. Much.']];
function work(m){const t=S.set;t.work=S.months;t.seen=S.months;const fail=m[3]*(1+S.heat/120)-rankI()*.03;
  if(chance(fail)){add('heat',12);if(m[0]==='debt'&&chance(.5)){add('health',-22);hospital('A debt collection went bad.');cine('set_work',{l0:'He had friends with him.',l2:'You woke up in a hospital.'});return result(m[1],'It went bad. You got hurt. The set still expects the money.','The set','bad')}
    charge(pk(['possession with intent','conspiracy','assault']),2);cine('set_work',{l0:'Blue lights out of nowhere.',l2:'Hands on the hood.'});return result(m[1],'Police. You didn\'t say a word, so the set respects you. The judge won\'t.','The set','bad')}
  const k=ri(m[4][0],m[4][1]);S.money+=k;cred(m[5]);loyal(5);add('heat',Math.round(m[3]*25));cine('set_work',{l0:pk(['Headlights off. Engine running.','A gas station that closed years ago.','Somebody\'s grandma\'s basement.']),l2:m[6]});
  result(m[1],`${m[6]} +${usd(k)}, more respect on the block.`,'The set','cash')}
function setSheet(){ensSet();const t=S.set,r=rankI(),nx=RANKS[r+1];t.seen=S.months;
  const rows=[{sec:`${t.name} · ${rankN()}`},
   {t:'Loyalty',d:t.loyal>=70?'They\'d ride for you.':t.loyal>=40?'You\'re good with them.':t.loyal>=20?'People are talking.':'You\'re about to get cut off.',bar:t.loyal,keep:1,fn:()=>{}},
   {t:'Street cred',d:nx?`${t.cred} · ${nx[0]-t.cred} more to ${nx[1]}`:`${t.cred} · as high as it goes`,keep:1,fn:()=>{}},
   {sec:'On the block'},
   {t:'Kick it on the block',d:'Time with the homies. Loyalty up.',e:1,fn:()=>{loyal(ri(6,10));add('mood',5);add('heat',1);if(S.rel.sethomie)relAdd('sethomie',4);cine('set_block',{});result('The block',pk(['Folding chairs, a speaker on a milk crate and your songs on repeat. Nobody here cares that you\'re famous.','Somebody\'s auntie made plates for everybody. You ate two.','You taught the little kids your ad-libs. They do them better than you.']),'The set','good')}},
   {t:'Put in work',d:'Money and street cred. Real risk.',defer:1,lock:t.work===S.months?'Already put in work this month':0,fn:()=>list('Put in work',MISS.map(m=>({t:m[1],d:`${m[2]} Risk: ${m[3]<.2?'low':m[3]<.3?'medium':'high'}.`,e:2,fn:()=>work(m)})))},
   {t:'Shoot a video on the block',d:'The whole set in the frame. Your song climbs. Heat follows.',e:1,lock:released().length?0:'Release a song first',fn:()=>{const g=latest();g.boost+=1.6;add('fans',Math.round(300+S.fans*.02));cred(3);loyal(6);add('heat',5);cine('set_video',{});result('Block video',`Forty people in the frame for "${g.t}". The song is climbing and the police department is watching it too.`,'The set','crowd')}},
   {t:'Put the homies on a song',d:`${t.homie} on the hook.`,e:1,fn:()=>{const g=makeSong({feat:t.homie,g:pk(['dark','rage','jerk'])});loyal(5);cred(2);if(S.rel.sethomie)relAdd('sethomie',6);act('session');result('Block anthem',`"${g.t}" feat. ${t.homie} is in your vault, grade ${grade(g.q)}. He can't stop playing it.`,'New song','bass')}},
   {t:'Pay dues',d:'Keep the lights on for the set.',cost:Math.max(500,Math.round(S.money*.03)),fn:()=>{loyal(10);log('You paid your dues to the set.')}},
   {t:'Look out for a homie\'s family',d:'Rent, groceries, shoes for the kids.',cost:3000,fn:()=>{loyal(8);add('rep',3);add('mood',3);result('Family','You paid a month of rent for a homie\'s mom. She sent you a plate and a prayer.','The set','good')}},
   {t:`Talk to ${t.og}`,d:'Advice from the OG. Heat down, head clear.',e:1,fn:()=>{if(S.rel.setog)relAdd('setog',6);add('heat',-4);add('mood',4);const l=pk(['Music is your way out. Don\'t let us be the reason you don\'t take it.','Every one of my friends from your age is dead or locked up. Every one.','Stop posting the block. Police watch your videos more than your fans do.','You got a gift. The street don\'t care about gifts.']);cine('set_og',{l});result(t.og,`"${l}"`,'The set','good')}},
   {sec:`The opps · ${t.opp}`},
   ...(t.war>0?[{t:'At war',d:`${t.war} month${t.war>1?'s':''} until it cools off, if nothing else happens.`,keep:1,fn:()=>{}},
     {t:'Squash it through the OGs',d:'Costs money and a little respect.',cost:Math.max(5000,Math.round(S.fans*.05)),fn:()=>{t.war=0;loyal(-5);add('heat',-8);ach('set_war');result('Peace','The OGs sat down. It\'s over. For now.','The set','good')}}]
    :[{t:'Start beef with the opps',d:'Street cred now. A war after.',e:1,fn:()=>{t.war=5;cred(6);add('heat',8);fireEvent(SEV.find(e=>e.id==='set_hit'))}}]),
   ...(S.fans>=50000?[{sec:'Your bag'},{t:t.payroll?'Take the homies off payroll':'Put the homies on payroll',d:t.payroll?'Saves $5K a month. They will notice.':'$5K a month as "security." Loyalty up every month.',fn:()=>{t.payroll=t.payroll?0:1;loyal(t.payroll?10:-15);log(t.payroll?'The homies are on payroll.':'You took the homies off payroll.')}}]:[]),
   {sec:'Out'},
   {t:'Leave the set',d:'Getting in cost something. Getting out costs more.',fn:()=>fireEvent(SET_LEAVE)}];
  list(t.name,rows)}
window.setRows=()=>S.gang?[{t:`Your set · ${(S.set||{}).name||'the set'}`,d:S.set?`${rankN()} · loyalty ${S.set.loyal}${S.set.war>0?` · at war with ${S.set.opp}`:''}`:'',keep:1,fn:setSheet}]
  :[{t:'Link with the local set',d:S.set&&S.set.left?'You walked away once. They might not take you back.':'Rep, protection and a family. Getting out is the hard part.',e:1,lock:S.set&&S.set.left===1?'They don\'t want you back':0,fn:()=>{if(S.set&&S.set.left===2){S.gang=true;setRel();add('heat',10);log(`You're back with <b>${S.set.name}</b>.`,'big');return}fireEvent(SET_JOIN)}}];
// their profiles in the People tab
const oPE=window.personExtra;window.personExtra=(id,p,rows)=>{oPE&&oPE(id,p,rows);if(!ST())return;
  if(id==='sethomie')rows.unshift({sec:S.set.name},{t:'Open the set',d:`${rankN()} · loyalty ${S.set.loyal}`,keep:1,fn:setSheet});
  if(id==='setog')rows.unshift({sec:S.set.name},{t:'Ask him for advice',e:1,fn:()=>{relAdd('setog',6);add('heat',-3);const l=pk(['Take care of your mama first. Then the block.','You don\'t owe nobody a war.','The ones who make it out are the ones who leave quiet.']);cine('set_og',{l});result(og(),`"${l}"`,'The set','good')}})};

// =====================================================================
// brickseason's clip: talking to the camera on a yellow wall, then a big blue cap fades in over him. Plays sometimes when you deal with him.
// The sound is a clip supplied by the player (private use).
// =====================================================================
const CAPSVG='<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cpG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fb4ff"/><stop offset=".55" stop-color="#2f6cf2"/><stop offset="1" stop-color="#1d4fd0"/></linearGradient></defs>'
 +'<path d="M60 200 C60 80 150 30 230 40 C300 50 330 120 330 200 Z" fill="url(#cpG)"/><path d="M200 40 C180 100 175 150 178 200" stroke="#2457c4" stroke-width="4" fill="none"/><path d="M265 55 C260 110 262 160 268 200" stroke="#2457c4" stroke-width="4" fill="none"/>'
 +'<circle cx="226" cy="40" r="9" fill="#2a60d8"/><rect x="60" y="192" width="270" height="14" rx="6" fill="#2557cc"/><path d="M300 196 C340 190 395 205 398 222 C380 236 320 232 286 214 Z" fill="#4a86ff"/></svg>';
CINE.brick_cap=(s,c)=>({scene:'yellowwall',music:null,opts:{label:'',npcs:[{look:LK(RIVALS.find(r=>r.id==='brick').look),mode:'talk'}]},shots:m=>{const n=m.N[0].p,X=n[0],Z=n[2];
  return [{a:[X,1.6,Z+1.08],b:[X,1.6,Z+1.02],la:[X,1.56,Z],d:2.3,on:()=>{AU.vox&&AU.vox('brickvox')}},
    {a:[X,1.6,Z+1.02],b:[X,1.6,Z+.97],la:[X,1.56,Z],d:4.2,card:`<div class="capFx">${CAPSVG}</div>`},
    {a:[X,1.6,Z+1.08],b:[X,1.6,Z+1.05],la:[X,1.56,Z],d:1.4}]}});
let bcT=0;const brickCap=()=>{if(performance.now()-bcT<5000)return;bcT=performance.now();if(S&&S.opts&&S.opts.cine===false){AU.vox&&AU.vox('brickvox');return}enqueue(()=>runCine('brick_cap',{}))};
window.brickCap=brickCap;
const oPE3=window.personExtra;window.personExtra=(id,p,rows)=>{oPE3&&oPE3(id,p,rows);if(id==='brick'&&chance(.4))brickCap()};
const oOE=window.onEvent;window.onEvent=ev=>{oOE&&oOE(ev);if(ev&&/^brick_/.test(ev.id||'')&&ev.id!=='brick_intro'&&chance(.35))brickCap()};
}

{const o=CINE.m_fight;CINE.m_fight=(s,c)=>{const d=o(s,c),f=d.shots;d.shots=m=>{const a=f(m);if(c&&c.w!=null&&window.fightShot)a.push(fightShot(m,0,c.w?'win':'lose',{sfx:'crowd'}));return a};return d}}
