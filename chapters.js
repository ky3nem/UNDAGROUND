// UNDAGROUND · v9.5 — more events with cinematics (some choices need something to unlock), the trophy case,
// new ways a run can end (cancelled, fell off, retired, walked away, locked up for good, back on the block),
// and Tre's storyline in chapters. Every name, place and line here is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const LK=o=>Object.assign({},DEFLOOK,o||{});
const fk=n=>n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+'M':n>=1000?Math.round(n/1000)+'K':String(n);
const SC=window.mkScene;
const TRE=()=>LK(NPC.tre);
Object.assign(ACH,{day_ones:'Day ones',free_tre:'Free Tre',case_full:'Running out of shelf space',v95_late:'Coast to coast'});

// requirement helpers: the third item of an event choice (see reqChoices in game.js)
const R={
 skill:n=>({ok:s=>s.skill>=n,t:`${n} flow`}),
 prod:n=>({ok:s=>s.prod>=n,t:`${n} beat skill`}),
 rep:n=>({ok:s=>s.rep>=n,t:`${n} rep`}),
 clout:n=>({ok:s=>s.clout>=n,t:`${n} clout`}),
 money:n=>({ok:s=>s.money>=n,t:usd(n)}),
 health:n=>({ok:s=>s.health>=n,t:`${n} health`}),
 energy:n=>({ok:s=>s.energy>=n,t:`${n} energy left this month`}),
 rel:(id,n,who)=>({ok:s=>rel(id)>=n,t:`${who} at ${n}+ with you`}),
 hit:q=>({ok:s=>released().some(g=>g.q>=q),t:`a released song graded ${grade(q)}+`}),
 plaque:()=>({ok:s=>released().some(g=>g.plaque),t:'a plaque (a song past 10M streams)'}),
 label:()=>({ok:s=>!!(s.biz&&s.biz.label),t:'your own label'}),
 any:(...rs)=>({ok:(s,c)=>rs.some(r=>r.ok(s,c)),t:rs.map(r=>r.t).join(' or ')})
};
window.REQ=R;

// people in the new scenes
const P={
 host:LK({skin:'#6b4a35',hair:'buzz',top:'hoodie',topCol:'#1d1d22',bottom:'cargo',botCol:'#2a2a2a',shoes:'runner',shoeCol:'#ddd'}),
 lawyer:LK({skin:'#c9a07a',hair:'short',hairCol:'#3a2a1a',top:'blazer',topCol:'#1a1d26',bottom:'slim',botCol:'#1a1d26',shoes:'boots',shoeCol:'#111'}),
 fan:LK({body:'f',skin:'#8d5a3c',hair:'braids',top:'tee',topCol:'#e8e6e0',bottom:'sweats',botCol:'#666',shoes:'runner'}),
 promo:LK({skin:'#a87c5a',hair:'bald',top:'leather',topCol:'#111',bottom:'slim',botCol:'#111',neck:'cuban',shoes:'boots',shoeCol:'#111'}),
 pr:LK({body:'f',skin:'#e0b896',hair:'bob',hairCol:'#1a1210',top:'blazer',topCol:'#e8e6e0',bottom:'slim',botCol:'#111',shoes:'boots',shoeCol:'#111'}),
 designer:LK({skin:'#d8b08c',hair:'long',hairCol:'#e8e6e0',top:'fur',topCol:'#111',bottom:'flare',botCol:'#111',shoes:'platform',shoeCol:'#111'}),
 tv:LK({skin:'#b98a66',hair:'short',top:'blazer',topCol:'#1b1b55',bottom:'slim',botCol:'#1b1b55',shoes:'boots',shoeCol:'#111'}),
 prod:LK({skin:'#5a3a28',hair:'locsshort',top:'hoodie',topCol:'#3a3f4a',bottom:'cargo',botCol:'#111',hat:'beanie',hatCol:'#111'}),
 dancer:LK({body:'f',skin:'#a66b48',hair:'pigtails',hairCol:'#ff4fc8',top:'crop',topCol:'#ff4fc8',bottom:'cargo',botCol:'#222',shoes:'platform',shoeCol:'#eee'}),
 kid:LK({skin:'#7a4b30',hair:'sponge',top:'tee',topCol:'#b0001a',bottom:'sweats',botCol:'#333',shoes:'hitop',shoeCol:'#b0001a'}),
 star:LK({body:'f',skin:'#e6c2a0',hair:'long',hairCol:'#f2d27a',top:'corset',topCol:'#f2f0ea',bottom:'flare',botCol:'#f2f0ea',shoes:'platform',shoeCol:'#f2f0ea',neck:'tennis'}),
 judge:LK({skin:'#c49a78',hair:'short',hairCol:'#bbb',top:'blazer',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c'}),
 mom:LK(NPC.mom||{body:'f',skin:'#8a5a3a',hair:'bob',top:'denim',topCol:'#46566e',bottom:'slim',botCol:'#222'})
};

// ---------- cinematics ----------
const C=(id,o)=>{CINE[id]=SC(o)};
C('v95_radio',{scene:'studio',opts:{label:'Morning radio · live',npcs:[{look:P.host,mode:'sittalk'}]},music:'calm',lines:s=>['On air. The red light means the whole city is listening.','Host: "Ten minutes, no hook, no autotune. Let\'s see it."','"Run the beat."','Host: "Whenever you\'re ready."']});
C('v95_sample',{scene:'office',opts:{label:'Law office · 34th floor',npcs:[{look:P.lawyer,mode:'talk'}]},music:null,lines:s=>['A letter on thick paper. Three lawyers\' names at the top.','Lawyer: "That loop in your song belongs to my client. Since 1979."','"It was on a free beat site."','Lawyer: "That\'s not a legal defense."']});
C('v95_fan',{scene:'hospital',opts:{label:'Children\'s ward · room 4',npcs:[{look:P.fan,mode:'lie'}]},music:'calm',lines:s=>['Her mom sent the message at 3 AM. Then sent it again.','"She knows every word of your tape. Every word."','"Tell her I\'m pulling up."','She mouths your lyrics from the bed and grins.']});
C('v95_promo',{scene:'club',opts:{label:'Backstage · 2 AM',npcs:[{look:P.promo,mode:'talk'}]},music:'nite',lines:s=>['The show sold out. The promoter is counting cash in the back.','Promoter: "Turnout was soft. I can do half."','"It was sold out. I saw the door."','Promoter: "Half. Take it or leave it."']});
C('v95_dms',{scene:'bedroom',opts:{label:'4:12 AM'},music:null,lines:s=>['Your phone has been buzzing for an hour straight.','','Screenshots of your DMs. Somebody posted all of them.','']});
C('v95_tweets',{scene:'office',opts:{label:'Crisis call',npcs:[{look:P.pr,mode:'talk'}]},music:null,lines:s=>['Somebody dug up posts from when you were fifteen.','PR: "It\'s on every timeline. We have maybe an hour."','"I don\'t even remember writing that."','PR: "Doesn\'t matter. Everyone else does now."']});
C('v95_late',{scene:'stage',opts:{size:'big',screen:'LATE NIGHT',label:'Late-night TV · live to tape',npcs:[{look:P.tv,mode:'talk',p:[2.6,1.6,.8]}]},music:'calm',lines:s=>['Studio audience. A band. Cue cards. This is network TV.','Host: "Please welcome to the show, making their TV debut..."','Your whole family is watching at home.','Host: "The stage is yours."']});
C('v95_fashion',{scene:'runway',opts:{label:'Fashion week · front row',npcs:[{look:P.designer,mode:'pose'}]},music:'nite',lines:s=>['Flashbulbs. Silence. A runway made of black glass.','Designer: "I need one more walker. You. Can you walk?"','"I can walk."','Designer: "Don\'t smile. Never smile."']});
C('v95_mural',{scene:'street',opts:s=>({label:`${s.city||'Your hometown'} · the old block`,npcs:[{look:P.kid,mode:'hype'},{look:P.mom,mode:'idle'}]}),music:'calm',lines:s=>['Three stories tall on the side of the corner store: your face.','Kid: "That\'s really you? You lived HERE?"','Your old window is right above it.','Mom is crying. She says she isn\'t.']});
C('v95_royalty',{scene:'studio',opts:{label:'The old studio',npcs:[{look:P.prod,mode:'talk'}]},music:null,lines:s=>['nyxbeats has a printout of your streams.','nyxbeats: "I made the beats. You made the money. Make it make sense."','"We never signed anything."','nyxbeats: "That\'s exactly the problem."']});
C('v95_dance',{scene:'club',opts:{label:'Your song is a dance now',npcs:[{look:P.dancer,mode:'dance'},{look:LK({body:'f',hair:'bob',top:'mesh',topCol:'#111',bottom:'skirt',botCol:'#111'}),mode:'dance'}]},music:'rage',lines:s=>['Forty million views. Everybody is doing the same eight counts to your second verse.','Dancer: "You HAVE to do it. Chat is begging."','You have never danced on camera in your life.','Dancer: "Five, six, seven, eight!"']});
C('v95_benefit',{scene:'stage',opts:{size:'club',screen:'BENEFIT SHOW',label:'Benefit show · all ages'},music:'calm',lines:s=>['A youth center lost its funding. The show is tonight.','','Every dollar from the door goes to the center.','']});
C('v95_ghost',{scene:'dinner',opts:{label:'A private dining room',npcs:[{look:P.star,mode:'sittalk'}]},music:'calm',lines:s=>['A pop star you\'ve only seen on billboards booked a private room.','Pop star: "I need songs that sound like the underground. I need them to sound like you."','"So you want me to write and stay invisible."','Pop star: "I want you to get paid and stay invisible."']});
// endings and crises
C('v95_crisis',{scene:'office',opts:{label:'You\'re trending',npcs:[{look:P.pr,mode:'talk'}]},music:null,lines:s=>['Every timeline. Every group chat. Your name, and not for a song.','PR: "Brands are pulling out. Venues are calling. Decide now."','You read the comments. You shouldn\'t have.','PR: "Whatever you say next is the rest of your career."']});
C('v95_felloff_q',{scene:'bedroom',opts:{label:'Back at Mom\'s'},music:null,lines:s=>['Your last song did a fraction of what your first one did.','','The comments are just people asking what happened to you.','']});
C('v95_strikes',{scene:'court',opts:{label:'Courtroom 6B',npcs:[{look:P.judge,mode:'sittalk'}]},music:null,lines:s=>['Third time in front of a judge. The room knows your name.','Judge: "I have seen you in my courtroom before. Twice."','Your lawyer won\'t look at you.','Judge: "This time the sentence will mean something."']});
C('end_cancel',{scene:'bedroom',opts:{label:'Logged off'},music:null,lines:s=>['You deleted every app. The phone is face down on the floor.','','The songs are still up. Nobody says your name out loud anymore.','']});
C('end_felloff',{scene:'street',opts:{label:'Nobody turns around'},music:null,lines:s=>['You walk past the venue you used to sell out. Somebody else\'s name is on the marquee.','','Nobody turns around.','']});
C('end_legend',{scene:'stage',opts:s=>({size:'big',screen:esc(String(s.stage||'').toUpperCase()),label:'The last show',pm:'perform'}),music:'rage',lines:s=>['Last show. Forty thousand people. Every phone in the air.','','"That\'s it. I\'m done. Thank you for all of it."','']});
C('end_walk',{scene:'dinner',opts:{label:'Sunday dinner',npcs:[{look:P.mom,mode:'sittalk'}]},music:'calm',lines:s=>['No studio tonight. No studio tomorrow either.','Mom: "So what are you going to do now?"','"Sleep. Then I\'ll figure it out."','Mom: "Good. Eat."']});
C('end_lifer',{scene:'cell',opts:{label:'Twenty-five years'},music:null,lines:s=>['The door closes. The sound is different when it\'s for good.','','Somewhere outside, somebody is still selling FREE shirts with your name on them.','']});
C('end_actor',{scene:'stage',opts:{size:'big',screen:'BEST ACTOR',label:'Awards night',pm:'talk',fit:{top:'suit',topCol:'#0b0b0c',bottom:'slim',botCol:'#0b0b0c',hat:'none'}},music:'nite',sfx:'flash',lines:s=>['The credits used to say "Gangster #2." Tonight they say your name first.','Reporter: "How did you prepare for the role?"','"About ten years. Nobody told me I was preparing."']});
C('end_home',{scene:'street',opts:{label:'The old block',npcs:[{look:TRE(),mode:'talk'}]},music:'calm',lines:s=>['Same stoop. Same corner store. No cameras this time.','Tre: "You really walked away from all of it?"','"I got everything I wanted out of it. You were here before any of it."','Tre: "Day one."']});

// ---------- new events ----------
const EV=[];
EV.push(
{id:'v95_radio',w:5,cd:12,c:s=>s.fans>=3000&&!s.jail,cine:'v95_radio',t:'Live radio freestyle',
 x:()=>'The biggest morning show in the city wants you live in the booth. Ten minutes, any beat the host picks.',
 ch:[['Off the top of the dome',s=>{const g=Math.round(800+s.fans*.05);add('fans',g);add('clout',6);add('rep',4);return `Ten minutes without a stumble. The clip is everywhere by lunch. +${fmt(g)} fans.`},R.skill(55)],
     ['Let the host pick a beat you\'ve never heard',s=>{const g=Math.round(2000+s.fans*.09);add('fans',g);add('clout',10);add('rep',6);add('hype',10);return `He played a jazz loop from 1962 to trip you up. You rapped on it like you made it. +${fmt(g)} fans.`},R.skill(72)],
     ['Read bars off your phone',s=>{add('clout',1);add('rep',-2);return 'Everyone could see you scrolling. The comments noticed.'}]]},
{id:'v95_sample',w:4,cd:14,c:s=>released().length>=2,cine:'v95_sample',pre:s=>({p:Math.round(6000+s.fans*.02),g:pk(released())}),t:'Uncleared sample',
 x:(s,c)=>`The loop in <b>"${esc(c.g.t)}"</b> was never cleared. The owners want <b>${usd(c.p)}</b> or the song comes down.`,
 ch:[['Pay to clear it',(s,c)=>{s.money-=c.p;add('rep',2);return 'Cleared. The song stays up and now it\'s legally yours.'},{ok:(s,c)=>s.money>=c.p,t:'enough money to pay'}],
     ['Rebuild the beat from scratch',(s,c)=>{c.g.boost+=1;add('prod',2);return 'You replayed every part yourself. Some people like the new version more.'},R.prod(45)],
     ['Take the song down',(s,c)=>{c.g.boost=.4;add('hype',-4);return `"${c.g.t}" is gone from streaming. Fans are reuploading it anyway.`}]]},
{id:'v95_fan',w:3,cd:18,c:s=>s.fans>=10000&&!s.jail,cine:'v95_fan',t:'A fan in the hospital',
 x:()=>'A young fan has been in the hospital for a month. Her mom says your music is the only thing she asks for.',
 ch:[['Go see her in person',s=>{s.energy=Math.max(0,s.energy-2);add('mood',10);add('rep',8);if(window.cancelAdd)cancelAdd(-15);return 'You stayed three hours. She made you sign her cast and her IV pole. Somebody filmed it from the hallway.'},R.energy(2)],
     ['FaceTime her',s=>{add('mood',5);add('rep',3);return 'Twenty minutes on FaceTime. She didn\'t stop smiling.'}],
     ['Send a signed box of merch',s=>{s.money-=500;add('rep',2);return 'A box with every shirt you\'ve ever made, all signed.'},R.money(500)]]},
{id:'v95_promoter',w:4,cd:12,c:s=>s.fans>=2000&&!s.jail,cine:'v95_promo',pre:s=>({p:Math.round(1500+s.fans*.01)}),t:'The promoter won\'t pay',
 x:(s,c)=>`The show sold out. The promoter is trying to pay you half: <b>${usd(Math.round(c.p/2))}</b> instead of <b>${usd(c.p)}</b>.`,
 ch:[['Let Tre handle it',(s,c)=>{s.money+=c.p;relAdd('tre',6);return 'Tre walked in the back. Two minutes later he walked out with the full amount and a free bottle.'},R.rel('tre',60,'Tre')],
     ['Post the receipts',(s,c)=>{s.money+=Math.round(c.p/2);add('clout',5);add('rep',-1);return 'You posted the ticket count. Three other artists said he did them the same way. He paid the rest by morning.'}],
     ['Take the half',(s,c)=>{s.money+=Math.round(c.p/2);add('mood',-6);return 'You took it. You\'re not playing his venue again.'}]]},
{id:'v95_dms',w:3,cd:16,c:s=>s.fans>=20000&&!s.jail,cine:'v95_dms',t:'Your DMs leaked',
 x:()=>'Somebody posted screenshots of your private DMs. Some of it is out of context. Some of it isn\'t.',
 ch:[['Own it and apologize',s=>{add('rep',-2);if(window.cancelAdd)cancelAdd(8);return 'You said what was wrong and didn\'t make excuses. Most people moved on.'},R.rep(35)],
     ['Get a lawyer to take them down',s=>{s.money-=20000;if(window.cancelAdd)cancelAdd(5);return 'The posts came down in a day. The screenshots of the screenshots didn\'t.'},R.money(20000)],
     ['Say they\'re fake',s=>{if(s.rep>=55&&chance(.6)){add('clout',2);return 'Your fans believed you. For now.'}add('rep',-8);if(window.cancelAdd)cancelAdd(30);return 'Somebody posted the screen recording. It\'s worse now.'}],
     ['Go quiet',s=>{add('hype',-6);if(window.cancelAdd)cancelAdd(15);return 'Silence looks like guilt to the internet.'}]]},
{id:'v95_tweets',w:3,cd:18,c:s=>s.fans>=50000&&!s.jail,cine:'v95_tweets',t:'Old posts resurfaced',
 x:()=>'Posts you made at fifteen are trending. They\'re bad. You were fifteen. The internet doesn\'t care.',
 ch:[['Explain how you\'ve changed',s=>{if(window.cancelAdd)cancelAdd(6);add('rep',1);return 'A real answer, on camera, no notes. It landed.'},R.rep(45)],
     ['Hire a PR team',s=>{s.money-=Math.round(15000+s.fans*.01);if(window.cancelAdd)cancelAdd(4);return 'A statement went out that sounded like nobody. It worked anyway.'},{ok:s=>s.money>=15000+s.fans*.01,t:'money for a PR team'}],
     ['Delete everything',s=>{if(window.cancelAdd)cancelAdd(20);add('rep',-4);return 'Deleting it made it look like you had more to hide.'}],
     ['Double down',s=>{add('clout',8);add('rep',-10);if(window.cancelAdd)cancelAdd(35);return 'Your fans split in half. The half that stayed is loud.'}]]},
{id:'v95_late',w:4,cd:14,c:s=>s.fans>=300000&&!s.jail,cine:'v95_late',t:'Late-night TV debut',
 x:()=>'A network late-night show wants you as the musical guest. Live to tape, one take.',
 ch:[['Perform your biggest song',s=>{const best=released().slice().sort((a,b)=>b.q-a.q)[0];const g=Math.round(s.fans*.06);add('fans',g);add('clout',8);if(best)best.boost+=1.5;ach('v95_late');return `"${best?best.t:'your song'}" on network TV. Your parents' friends know who you are now. +${fmt(g)} fans.`},R.hit(78)],
     ['Do it with a full live band',s=>{const g=Math.round(s.fans*.09);add('fans',g);add('rep',10);add('clout',10);ach('v95_late');return `Strings, drums, a choir. People who hate rap called it the best performance of the season. +${fmt(g)} fans.`},R.skill(75)],
     ['Do the couch interview only',s=>{add('clout',4);add('hype',5);return 'You told the story about your mom\'s basement. The host loved you.'}]]},
{id:'v95_fashion',w:4,cd:14,c:s=>s.fans>=150000&&!s.jail,cine:'v95_fashion',t:'Fashion week',
 x:()=>'A designer from the archive scene wants you in the show this season.',
 ch:[['Walk the show',s=>{add('clout',12);add('hype',8);const g=Math.round(s.fans*.03);add('fans',g);return `You walked like you'd done it a hundred times. The photos are everywhere. +${fmt(g)} fans.`},{ok:s=>drip()>=60,t:'60 drip'}],
     ['Sit front row',s=>{add('clout',5);return 'Front row, sunglasses on, arms crossed. The perfect photo.'}],
     ['Skip it',s=>{add('rep',2);return '"Fashion week is for fashion people." The underground respected it.'}]]},
{id:'v95_mural',w:3,once:1,c:s=>s.fans>=500000&&!s.jail,cine:'v95_mural',t:'A mural on the old block',
 x:()=>'Your hometown painted your face three stories tall on the corner you grew up on. The unveiling is Saturday.',
 ch:[['Fund a free youth studio next to it',s=>{s.money-=100000;add('rep',15);if(window.cancelAdd)cancelAdd(-40);relAdd('mom',15);return 'A free studio with your name on the door. Kids are lined up around the block the first day.'},R.money(100000)],
     ['Show up for the unveiling',s=>{add('rep',6);add('mood',12);relAdd('mom',10);return 'You signed autographs for four hours on your old corner.'}],
     ['Just post a photo of it',s=>{add('clout',2);add('rep',-2);return 'People noticed you didn\'t come.'}]]},
{id:'v95_royalty',w:3,cd:18,c:s=>released().length>=5&&s.rel.nyx&&!s.jail,cine:'v95_royalty',pre:s=>({p:Math.round(4000+s.streamsTotal*.0003)}),t:'nyxbeats wants his cut',
 x:(s,c)=>`nyxbeats made your early beats on a handshake. Now he wants back royalties: <b>${usd(c.p)}</b>.`,
 ch:[['Pay him what he\'s owed',(s,c)=>{s.money-=c.p;relAdd('nyx',25);add('rep',5);return 'You paid in full and signed a real split sheet. He sent you ten new beats the same night.'},{ok:(s,c)=>s.money>=c.p,t:'enough money to pay'}],
     ['Renegotiate face to face',(s,c)=>{s.money-=Math.round(c.p*.4);relAdd('nyx',10);return 'Forty percent now, a real contract going forward. He shook on it.'},R.rep(50)],
     ['Tell him a handshake isn\'t a contract',(s,c)=>{relAdd('nyx',-40);add('rep',-6);if(window.cancelAdd)cancelAdd(10);return 'He posted the whole story. Producers are taking his side.'}]]},
{id:'v95_dance',w:4,cd:12,c:s=>released().length>=1&&s.fans>=8000&&!s.jail,cine:'v95_dance',t:'Your song has a dance',
 x:()=>'Somebody made a dance to your second verse. It has forty million views.',
 ch:[['Learn it and post it',s=>{const g=Math.round(1500+s.fans*.06);add('fans',g);add('hype',10);add('health',-2);return `You nailed it on the third take. +${fmt(g)} fans.`},R.health(45)],
     ['Pay creators to push it',s=>{s.money-=3000;const g=Math.round(1000+s.fans*.04);add('fans',g);add('hype',6);return `Fifty creators posted it in one weekend. +${fmt(g)} fans.`},R.money(3000)],
     ['Let it happen on its own',s=>{add('hype',3);return 'It kept going without you. Mostly.'}]]},
{id:'v95_benefit',w:4,cd:12,c:s=>s.fans>=30000&&!s.jail,cine:'v95_benefit',t:'Benefit show',
 x:()=>'A youth center in your city lost its funding. They\'re asking if you\'ll headline a benefit show.',
 ch:[['Headline it for free',s=>{add('rep',8);add('mood',6);if(window.cancelAdd)cancelAdd(-25);return 'You played for free and stayed to clean up. The center is open for another year.'}],
     ['Donate and headline',s=>{s.money-=20000;add('rep',12);if(window.cancelAdd)cancelAdd(-35);return 'You covered their rent for two years on stage, live.'},R.money(20000)],
     ['Can\'t make it',s=>{add('rep',-2);return 'They understood. Your fans noticed.'}]]},
{id:'v95_ghost',w:3,cd:16,c:s=>s.skill>=45&&s.fans>=15000&&!s.jail,cine:'v95_ghost',pre:s=>({p:Math.round(25000+s.fans*.05)}),t:'Ghostwriting offer',
 x:(s,c)=>`A pop star wants you to secretly write her next single. <b>${usd(c.p)}</b>, and you can never tell anyone.`,
 ch:[['Write it',(s,c)=>{s.money+=c.p;add('skill',2);return 'It went number one. You can\'t tell anyone. You told Tre.'},R.skill(60)],
     ['Only if you get credit',(s,c)=>{if(s.clout>=50){s.money+=Math.round(c.p*.7);add('clout',10);return 'She agreed. Your name in the credits of a number one song.'}add('clout',-2);return 'She found someone else by the end of the week.'},R.clout(35)],
     ['Turn it down',s=>{add('rep',4);return '"I write for me." The underground loved that.'}]]}
);

// ---------- cancel meter and the cancelled ending ----------
const cx=()=>{if(S.cancel==null)S.cancel=0;return S.cancel};
window.cancelAdd=n=>{if(!S)return;cx();S.cancel=clamp(S.cancel+n,0,100);if(S.cancel>=100)crisisSoon()};
// once you're known, every hit to your rep counts
const oAdd=window.add;window.add=(k,n)=>{oAdd(k,n);if(k==='rep'&&n<0&&S&&S.fans>=20000&&!S.dead)window.cancelAdd(Math.abs(n)*.9)};
const prCost=()=>Math.round(50000+S.fans*.03);
let crisisQ=false;
function crisisSoon(){if(crisisQ||!S||S.dead)return;crisisQ=true;setTimeout(()=>{crisisQ=false;if(S&&!S.dead&&S.cancel>=100&&!S.flags.crisisOpen){S.flags.crisisOpen=1;fireEvent(crisisEv())}},0)}
function crisisEv(){const n=S.flags.cancelN||0,third=n>=2;
  return {id:'v95_crisis',cine:'v95_crisis',t:third?'Third strike online':'You\'re getting cancelled',
   x:()=>third?'<p>This is the third time. Brands, venues and your distributor have all put out statements. Apologies don\'t work the third time.</p>':`<p>Brands are pulling out and venues are canceling. Public opinion: <b>0</b>.</p>`,
   ch:third?[
     ['Hire the most expensive crisis firm alive',s=>{s.money-=prCost()*3;S.cancel=50;S.flags.crisisOpen=0;S.flags.cancelN=n+1;return 'It took three months and more money than you\'ve ever spent. You survived. Barely.'},{ok:s=>s.money>=prCost()*3,t:usd(prCost()*3)}],
     ['Log off for good',s=>{endRun('cancelled');return ''}]]:[
     ['Hire a crisis PR firm',s=>{s.money-=prCost();S.cancel=45;S.flags.crisisOpen=0;S.flags.cancelN=n+1;return 'They wrote the statement, booked the interview and buried it under three new stories. It worked.'},{ok:s=>s.money>=prCost(),t:usd(prCost())}],
     ['Post a real apology',s=>{S.cancel=55;S.flags.crisisOpen=0;S.flags.cancelN=n+1;add('fans',-Math.round(s.fans*.08));return 'No notes app. Just you, on camera. You lost some fans. You kept your career.'},R.rep(25)],
     ['Disappear for a while',s=>{S.cancel=30;S.flags.crisisOpen=0;S.flags.cancelN=n+1;S.fans=Math.round(S.fans*.7);S.hype=0;add('mood',-12);return 'You went dark for months. When you came back, a lot of people had moved on. Some had forgotten.'}],
     ['Double down',s=>{if(chance(.35)){S.cancel=60;S.flags.crisisOpen=0;S.flags.cancelN=n+1;add('clout',15);add('rep',-12);return 'Somehow it worked. You\'re the villain now, and villains sell.'}endRun('cancelled');return ''}]]}}

// ---------- endings ----------
const END={
 death:{t:'Rest in peace'},
 cancelled:{t:'Cancelled',c:'end_cancel',why:s=>`The internet decided. ${s.stage} logged off for good at ${s.age}. The songs are still up. Nobody says the name out loud anymore.`},
 felloff:{t:'Fell off',c:'end_felloff',why:s=>`${s.stage} hung it up at ${s.age}, a long way from the top. There are still a few people who know every word.`},
 legend:{t:'Retired a legend',c:'end_legend',why:s=>`${s.stage} walked off the biggest stage of their life at ${s.age} and never came back. Everyone wanted one more album. That's how you know.`},
 walk:{t:'Walked away',c:'end_walk',why:s=>`${s.stage} walked away from music at ${s.age}. No farewell tour. Just Sunday dinners.`},
 lifer:{t:'Locked up for good',c:'end_lifer',why:s=>`Third strike. ${s.stage} was sentenced to twenty-five years at ${s.age}. The FREE ${String(s.stage).toUpperCase()} shirts are still selling.`},
 actor:{t:'Best actor',c:'end_actor',why:s=>`${s.stage} quit music at ${s.age} and signed a three-picture deal. The whole gangster thing turned out to be the role that got them the job. The awards speech thanked CAP PATROL by name.`},
 home:{t:'Back on the block',c:'end_home',why:s=>`${s.stage} walked away from all of it at ${s.age} and went home with Tre. Same stoop, same corner. Day ones.`}
};
const ORDER=['death','cancelled','felloff','legend','walk','lifer','home','actor'];
window.ENDS={END,ORDER};
const KEY='undaground.endings';
const seen=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}};
window.endingsSeen=kind=>{let l=seen();if(kind&&END[kind]&&!l.includes(kind)){l.push(kind);try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
  return `<div class="endList"><small>Endings found · ${l.length}/${ORDER.length}</small>${ORDER.map(k=>`<span class="${l.includes(k)?'on':''}${k===kind?' now':''}">${l.includes(k)?END[k].t:'???'}</span>`).join('')}</div>`};
window.endRun=(kind,why)=>{if(!S||S.dead)return;if(kind==='retire')kind=S.fans>=1e6?'legend':'walk';const E=END[kind];if(!E)return;
  S.dead=true;S.endKind=kind;save();AU.music(null);if(E.c)cine(E.c,{});enqueue(()=>ending(E.t,why||E.why(S),kind))};
const oDie=window.die;window.die=why=>{if(S)S.endKind='death';return oDie(why)};

// fell off: big once, nobody listening now
function felloffEv(){return {id:'v95_felloff',cine:'v95_felloff_q',t:'Nobody\'s checking for you',
  x:s=>`<p>You had <b>${fmt(S.flags.peak)}</b> fans at your peak. You have <b>${fmt(S.fans)}</b> now. Your last drop was ${sinceRelease()} months ago.</p>`,
  ch:[['One more run',s=>{add('hype',20);add('mood',-4);return 'You booked studio time for tomorrow morning. Back to the beginning.'}],
      ['Hang it up for good',s=>{endRun('felloff');return ''}]]}}
// three arrests: the judge has had enough
function strikesEv(){return {id:'v95_strikes',cine:'v95_strikes',t:'Three strikes',
  x:()=>'<p>Third arrest. The prosecutor is asking for twenty-five years.</p>',
  ch:[['Hire the best defense lawyer in the state',s=>{s.money-=250000;S.jail=Math.max(1,Math.round(S.jail*.5));return `She found three problems with the search before lunch. ${S.jail} months, not twenty-five years.`},R.money(250000)],
      ['Take the plea deal',s=>{S.jail+=18;return `You took the deal: ${S.jail} months. A long time, but you'll be out.`}],
      ['Fight it in court',s=>{if(chance(.5)){S.jail=0;add('hype',25);return 'Not guilty. You walked out the front door into a wall of cameras.'}endRun('lifer');return ''}]]}}
const oCine=window.cine;window.cine=(name,c)=>{oCine(name,c);if(name==='arrest'&&S&&!S.dead){S.flags.stints=(S.flags.stints||0)+1;if(S.flags.stints>=3&&MAT()&&!S.flags.strikes){S.flags.strikes=1;fireEvent(strikesEv())}}};

// ---------- Tre's story ----------
const T=()=>{if(!S.tre)S.tre={ch:0,last:-99};return S.tre};
const nextCh=n=>{const t=T();t.ch=n;t.last=S.months};
const ready=(n,fans,gap)=>s=>!!s.rel.tre&&!s.jail&&T().ch===n-1&&s.fans>=fans&&s.months-T().last>=gap&&!T().gone;
const treSong=(t,q)=>{const g=makeSong({t,feat:'Tre',q:clamp(q,5,99)});releaseSong(g,true);g.boost+=1.5;return g};
C('tre1',{scene:'street',opts:{label:'The stoop · midnight',npcs:[{look:TRE(),mode:'sittalk'}]},music:'calm',lines:s=>['Midnight. The same stoop where you two used to freestyle over a phone speaker.','Tre: "Look what I found in my mom\'s closet."','A composition notebook. Page one: the first song you two ever wrote.','Tre: "It\'s terrible. Read it out loud."']});
C('tre2',{scene:'studio',opts:{label:'Late session',npcs:[{look:TRE(),mode:'perform'}]},music:'rage',lines:s=>['Tre asks for the booth. He has never asked for the booth.','Tre: "Don\'t laugh. Just run it."','He raps sixteen bars he wrote on his lunch breaks.','Tre: "Well? Be honest."']});
C('tre3',{scene:'street',opts:{label:'5:40 AM',npcs:[{look:LK(Object.assign({},NPC.tre,{top:'workjacket',topCol:'#d6a02a'})),mode:'talk'}]},music:'calm',lines:s=>['Tre pulls up to the studio at sunrise, still in his warehouse vest.','Tre: "Double shift. Mom\'s rent went up again."','He hasn\'t slept. He came anyway.','Tre: "I\'m good. Play me what you made."']});
C('tre4',{scene:'street',opts:{label:'The old block · 1 AM',npcs:[{look:TRE(),mode:'talk'}]},music:'nite',lines:s=>[MAT()?'Three cars outside Tre\'s building. Engines running.':'Some guys from the old block are outside Tre\'s building.','Tre (on the phone): "They\'re saying I owe them. I don\'t owe nobody."','You can hear how scared he is.','Tre: "I only called you. Nobody else."']});
C('tre5j',{scene:'cell',opts:{label:'Visiting room',npcs:[{look:LK(Object.assign({},NPC.tre,{top:'tee',topCol:'#d66a1a',bottom:'sweats',botCol:'#d66a1a'})),mode:'sittalk'}]},music:'calm',lines:s=>['Orange jumpsuit. Plexiglass. A phone on a cord.','Tre: "They got everybody in here playing your songs."','Ten months. He keeps saying it\'s nothing.','Tre: "Don\'t look at me like that. I\'m good."']});
C('tre5h',{scene:'street',opts:{label:'The gate · 8 AM',npcs:[{look:TRE(),mode:'hype'}]},music:'rage',lines:s=>['The gate buzzes. Tre walks out with a paper bag.','Tre: "You actually came. At eight in the morning."','He hugs you for a long time.','Tre: "First thing. Food. Then the studio."']});
C('tre5s',{scene:'photo',opts:{label:'Tre\'s first shoot',npcs:[{look:LK(Object.assign({},NPC.tre,{neck:'cuban'})),mode:'pose'}]},music:'rage',lines:s=>['Tre\'s first real photo shoot. He keeps looking at you to check if he\'s doing it right.','Tre: "This is crazy. They know my name."','His thing is starting to work.','Tre: "None of this happens without you."']});
C('tre6',{scene:'stage',opts:s=>({size:'big',screen:esc(String(s.stage||'').toUpperCase()),label:'The biggest show of your life',pm:'perform',npcs:[{look:TRE(),mode:'hype',p:[2.4,1.6,.6]}]}),music:'rage',lines:s=>['Sold out. Forty thousand people. You can\'t see the back of the room.','Tre (side stage): "Look at this. LOOK at this."','You remember the stoop. The phone speaker. The notebook.','Tre: "Day one. Till the end."']});
C('tre6b',{scene:'studio',opts:{label:'A podcast',npcs:[{look:TRE(),mode:'sittalk'}]},music:null,lines:s=>['Tre is on a podcast. Your name is in the title.','Tre: "We used to be brothers. Then the money came."','The clip has two million views.','Tre: "I don\'t hate them. I just don\'t know them anymore."']});
EV.push(
{id:'tre1',w:14,once:1,c:ready(1,300,0),cine:'tre1',t:'Tre · Day one',
 x:()=>'<p>Tre shows up at midnight with a notebook you haven\'t seen since you were fourteen.</p><p class="desc">Tre\'s story · chapter 1</p>',
 ch:[['Re-record it together tonight',s=>{nextCh(1);T().loyal=1;relAdd('tre',10);const g=treSong('STOOP SESSIONS',s.skill*.6+18);return `You recorded it on your phone, the same way you did at fourteen. "${g.t}" is out, and it's terrible, and people love it.`}],
     ['Promise him: when you make it, he makes it',s=>{nextCh(1);T().promise=1;relAdd('tre',15);return 'He didn\'t say anything. He just nodded and looked at the street for a while.'}],
     ['Laugh it off and go to bed',s=>{nextCh(1);relAdd('tre',-8);return 'He laughed too. He took the notebook home.'}]]},
{id:'tre2',w:14,once:1,c:ready(2,5000,3),cine:'tre2',t:'Tre · The verse',
 x:()=>'<p>Tre has been writing on his lunch breaks. He wants to rap on one of your songs.</p><p class="desc">Tre\'s story · chapter 2</p>',
 ch:[['Put his verse on your next single',s=>{nextCh(2);T().verse=1;relAdd('tre',12);const g=treSong('DAY ONE',s.skill*.55+rel('tre')*.25+10);const f=Math.round(400+s.fans*.03);add('fans',f);return `"${g.t}" is out with his verse on it. His mom called you crying. +${fmt(f)} fans.`},R.rel('tre',50,'Tre')],
     ['Write his verse for him',s=>{nextCh(2);T().ghost=1;relAdd('tre',8);const g=treSong('BROTHERS',s.skill*.7+8);return `"${g.t}" is out. It sounds a lot like you. People can tell. Tre doesn't care. He's on a song.`},R.skill(50)],
     ['Tell him the truth: it\'s not ready yet',s=>{nextCh(2);T().honest=1;relAdd('tre',-6);return 'He didn\'t talk to you for a week. Then he sent you a voice memo of himself practicing. It was better.'}]]},
{id:'tre3',w:14,once:1,c:ready(3,25000,3),cine:'tre3',t:'Tre · The night shift',
 x:()=>'<p>Tre is working overnights at a warehouse to cover his mom\'s rent. He still shows up to every session.</p><p class="desc">Tre\'s story · chapter 3</p>',
 ch:[['Make him your road manager ($2,500 a month)',s=>{nextCh(3);T().job=1;relAdd('tre',20);return 'He quit the warehouse the same day. He still wakes up at five out of habit. Your shows have never run smoother.'},R.money(20000)],
     ['Cover his mom\'s rent for a year',s=>{nextCh(3);s.money-=15000;T().rent=1;relAdd('tre',25);relAdd('mom',5);return 'His mom found out and called your mom. They both cried.'},R.money(15000)],
     ['Tell him to grind like you did',s=>{nextCh(3);relAdd('tre',-10);return '"Yeah. You\'re right." He didn\'t come to the next session.'}]]},
{id:'tre4',w:14,once:1,c:ready(4,80000,4),cine:'tre4',t:'Tre · Trouble on the block',
 x:()=>`<p>${MAT()?'Somebody from the old block says Tre owes him, and they\'re outside his building right now.':'Some guys from the old block say Tre owes them, and they\'re outside his building right now.'} He\'s only answering you.</p><p class="desc">Tre\'s story · chapter 4</p>`,
 get ch(){return [['Get him out of town tonight',s=>{nextCh(4);T().safe=1;if(!(s.cars&&s.cars.length))s.money-=25000;relAdd('tre',15);return 'You drove him four hours to your aunt\'s place. He slept the whole way. By the time he came back, it had blown over.'},R.any(R.money(25000),{ok:s=>s.cars&&s.cars.length>0,t:'a car'})],
     ['Talk him down on the phone',s=>{nextCh(4);T().safe=1;relAdd('tre',10);return 'Forty minutes on the phone. He stayed inside. Nobody went anywhere.'},R.rel('tre',70,'Tre')],
     ...(MAT()?[['Pull up with him',s=>{nextCh(4);relAdd('tre',20);add('heat',25);if(chance(.45)){T().locked=1;T().jail=s.months+10;return 'The police got there first. Tre took the charge so you wouldn\'t. Ten months.'}T().safe=1;return 'You pulled up. Everybody looked at you, then at your following. Nobody wanted that smoke. It was over in five minutes.'}]]:[]),
     ['Stay out of it',s=>{nextCh(4);T().locked=1;T().jail=s.months+10;relAdd('tre',-25);return 'You stayed out of it. Tre got picked up that night. Ten months.'}]]}},
{id:'tre5j',w:16,once:1,c:s=>!!s.rel.tre&&!s.jail&&T().ch===4&&T().locked&&s.months-T().last>=3&&!T().gone,cine:'tre5j',t:'Tre · Letters from inside',
 x:()=>'<p>Tre has been inside for three months. His letters are getting shorter.</p><p class="desc">Tre\'s story · chapter 5</p>',
 ch:[['Put money on his books every month ($500)',s=>{nextCh(5);T().books=1;relAdd('tre',20);return 'Commissary, phone time, books. He wrote back four pages.'},R.money(3000)],
     ['Make a FREE TRE song',s=>{nextCh(5);const g=treSong('FREE TRE',s.skill*.8+10);g.feat=null;relAdd('tre',15);add('heat',3);ach('free_tre');const f=Math.round(1000+s.fans*.04);add('fans',f);return `"${g.t}" is everywhere. The whole facility heard it on the radio. +${fmt(f)} fans.`}],
     ['Stop writing back',s=>{nextCh(5);T().gone=1;relAdd('tre',-35);return 'The letters stopped. Then his stopped too.'}]]},
{id:'tre5h',w:16,once:1,c:s=>!!s.rel.tre&&!s.jail&&T().ch===5&&T().locked&&s.months>=T().jail&&!T().gone,cine:'tre5h',t:'Tre · Home',
 x:()=>'<p>Tre gets out this week.</p><p class="desc">Tre\'s story · chapter 6</p>',
 ch:[['Throw him a welcome-home party',s=>{nextCh(6);T().locked=0;s.money-=10000;relAdd('tre',20);return 'Everybody from the old block came. He gave a speech. He thanked you twice.'},R.money(10000)],
     ['Put him on your team',s=>{nextCh(6);T().locked=0;T().job=1;relAdd('tre',20);return 'He started the next morning. He was the first one there.'},R.money(20000)],
     ['Just pick him up from the gate',s=>{nextCh(6);T().locked=0;relAdd('tre',10);return 'You picked him up at eight. You went straight to breakfast.'}]]},
{id:'tre5s',w:14,once:1,c:s=>!!s.rel.tre&&!s.jail&&T().ch===4&&!T().locked&&s.fans>=150000&&s.months-T().last>=4&&!T().gone,cine:'tre5s',t:'Tre · His own thing',
 x:()=>`<p>${T().verse||T().ghost||T().honest?'Tre put out his first solo song. It\'s doing real numbers.':'Tre started shooting videos for artists in the city. People are asking for him by name.'}</p><p class="desc">Tre\'s story · chapter 5</p>`,
 ch:[['Sign him to your label',s=>{nextCh(6);if(!S.flags.treSigned&&S.artists){S.flags.treSigned=1;S.artists.push({n:'Tre',fans:ri(5000,20000),g:s.genre})}relAdd('tre',15);return 'He signed on your kitchen table with your mom watching.'},R.label()],
     ['Hop on his remix',s=>{nextCh(6);relAdd('tre',12);const f=Math.round(s.fans*.03);add('fans',f);return `Your verse on his song. His numbers tripled overnight. +${fmt(f)} fans.`}],
     ['Let him do it on his own',s=>{nextCh(6);T().own=1;relAdd('tre',6);return '"I want to do this one myself." You were proud of him.'}]]},
{id:'tre6',w:16,once:1,c:s=>!!s.rel.tre&&!s.jail&&T().ch===6&&s.fans>=300000&&s.months-T().last>=4&&!T().gone&&rel('tre')>=55,cine:'tre6',t:'Tre · Day ones',
 x:()=>'<p>The biggest show of your life. Tre is side stage, the same place he\'s been the whole time.</p><p class="desc">Tre\'s story · final chapter</p>',
 ch:[['Give him the last song',s=>{nextCh(7);T().done='brothers';relAdd('tre',20);ach('day_ones');return 'You handed him the mic for the last song. Forty thousand people rapped his verse back to him. He couldn\'t finish it.'}],
     ['Hand him a plaque with both your names on it',s=>{nextCh(7);T().done='brothers';S.flags.treplaque=1;relAdd('tre',25);ach('day_ones');return 'A plaque with both your names on it. It\'s in your trophy case now. He has the other one.'},R.plaque()],
     ['Walk off stage with him and go home for good',s=>{nextCh(7);T().done='home';endRun('home');return ''}]]},
{id:'tre6b',w:16,once:1,c:s=>!!s.rel.tre&&!s.jail&&T().ch>=4&&s.fans>=200000&&s.months-T().last>=4&&(T().gone||rel('tre')<30)&&!T().done,cine:'tre6b',t:'Tre · The podcast',
 x:()=>'<p>Tre went on a podcast and talked about you for an hour.</p><p class="desc">Tre\'s story · final chapter</p>',
 ch:[['Call him',s=>{nextCh(7);T().done='mended';T().gone=0;relAdd('tre',40);return 'Three hours on the phone. Mostly about the stoop. You\'re going to get food next week.'},R.rep(30)],
     ['Answer with a diss track',s=>{nextCh(7);T().done='beef';relAdd('tre',-40);add('heat',6);add('clout',6);return 'It did numbers. It felt terrible.'}],
     ['Let it go',s=>{nextCh(7);T().done='apart';return 'You didn\'t say anything. Some friendships just end.'}]]}
);
EV.forEach(e=>EVENTS.push(e));
// Tre on your team: smoother shows. Brothers at the end: even more.
const oPerf=window.perfBonus;window.perfBonus=()=>(oPerf?oPerf():0)+(S&&S.tre?(S.tre.job?4:0)+(S.tre.done==='brothers'?4:0):0);

// ---------- every month: Tre's costs and perks, cancel decay, fell-off check ----------
const oH=window.HOOK_month;
window.HOOK_month=()=>{oH&&oH();if(!S||S.dead)return;cx();
  S.cancel=Math.max(0,S.cancel-(S.rep>=60?6:4));
  S.flags.peak=Math.max(S.flags.peak||0,S.fans);
  if(S.tre){const t=S.tre;if(t.job&&!t.locked)S.money-=2500;if(t.books&&t.locked)S.money-=500;if(t.done==='brothers')add('rep',2)}
  if(S.flags.peak>=50000&&S.fans<S.flags.peak*.12&&sinceRelease()>=8&&S.months-(S.flags.felloffAsk||-99)>=12){S.flags.felloffAsk=S.months;fireEvent(felloffEv())}
  if(S.cancel>=100)crisisSoon()};

// ---------- the trophy case ----------
const plaques=()=>released().filter(g=>g.plaque).sort((a,b)=>b.st-a.st);
const lootIds=()=>window.BOSSLOOT?Object.keys(BOSSLOOT.LOOT).filter(k=>BOSSLOOT.has(k)):[];
window.trophyRow=()=>{if(!S)return '';const a=(S.trophies||[]).length,p=plaques().length,l=lootIds().length;
  const c=S.cancel||0;
  return `<button class="rw" data-a="trophies"><span><b>Trophy case</b><small>${a} award${a===1?'':'s'} · ${p} plaque${p===1?'':'s'} · ${l} boss reward${l===1?'':'s'}</small></span><span class="cost">›</span></button>`+
   (c>0?`<div class="bossHP pubOp"><div class="bhRow boss"><span>Public heat</span><i><u style="width:${clamp(c,0,100)}%"></u></i><b>${Math.round(c)}</b></div></div><p class="desc">At 100 you get cancelled. Scandals and rep hits push it up. Good deeds and time bring it down.</p>`:'')};
let tcIv=0,tcObs=null;
function tcRestore(){clearInterval(tcIv);tcIv=0;if(tcObs){tcObs.disconnect();tcObs=null}
  if(typeof G3==='undefined'||!G3.ok)return;G3.camReset();const g=document.querySelector('#gHost');if(g&&document.querySelector('#game').classList.contains('on')&&S&&!S.dead){G3.mount(g);const [sc,o]=homeScene();G3.setScene(sc,Object.assign({carCol:carCol()},o),S.look)}}
window.openTrophies=()=>{if(!S)return;closeSheet();
  const aw=S.trophies||[],pq=plaques(),lo=lootIds(),plat=pq.filter(g=>g.st>=5e7).length;
  const sec=(t,items,empty)=>`<div class="shSec">${t}</div>`+(items.length?`<div class="tcList">${items.join('')}</div>`:`<p class="desc">${empty}</p>`);
  const html=`<div class="tcView" id="tcHost"></div>`+
   sec(`Awards · ${aw.length}`,aw.slice().reverse().map(t=>`<div class="tcItem"><i>🏆</i><span><b>${esc(t.c)}</b><small>${esc(t.show||'')} · ${t.y}</small></span></div>`),'No awards yet. Nominations come every year once people know your name.')+
   sec(`Plaques · ${pq.length}`,pq.map(g=>`<div class="tcItem"><i>${g.st>=5e7?'💿':'📀'}</i><span><b>"${esc(g.t)}"</b><small>${g.st>=5e7?'Platinum':'Gold'} · ${fmt(Math.round(g.st))} streams</small></span></div>`),'A song past 10M streams earns a gold plaque. Past 50M, platinum.')+
   sec(`Boss rewards · ${lo.length}`,lo.map(k=>`<div class="tcItem"><i>✶</i><span><b>${BOSSLOOT.LOOT[k].name}</b><small>Level ${(window.BOSSLV||{})[k]||''} boss</small></span></div>`),'Beat a boss to put what they give you in the case.')+
   ((S.lineage||[]).length?sec(`Family · generation ${S.gen||2}`,S.lineage.map((l,i)=>`<div class="tcItem"><i>${i===S.lineage.length-1?'👪':'🕯️'}</i><span><b>${esc(l.stage)}</b><small>${esc(l.n)} · ${fmt(l.fans||0)} fans · ${({death:'passed away',cancelled:'cancelled',felloff:'fell off',legend:'retired a legend',walk:'walked away',lifer:'locked up',home:'went home',actor:'became an actor',retire:'retired'})[l.end]||'retired'}</small></span></div>`),''):'')+
   (S.flags.treplaque?sec('Special',[`<div class="tcItem"><i>🤝</i><span><b>Day One plaque</b><small>Both your names on it. Tre has the other one.</small></span></div>`],''):'');
  openSheet('Trophy case',html);
  if(aw.length+pq.length+lo.length>=12)ach('case_full');
  if(typeof G3==='undefined'||!G3.ok)return;const host=document.querySelector('#tcHost');if(!host)return;
  try{G3.mount(host);G3.setScene('trophycase',{awards:aw.length,loot:lo,plaques:pq.length,plat},S.look);
    let k=0;const sw=()=>{k^=1;G3.shot(k?[-1.6,1.95,3.3]:[1.6,1.8,3.3],k?[1.6,1.8,3.3]:[-1.6,1.95,3.3],[k?-.5:.5,1.7,-1],[k?.5:-.5,1.7,-1],9)};sw();tcIv=setInterval(sw,9000);
    const sh=document.querySelector('#sheet'),ti=document.querySelector('#shTitle');
    tcObs=new MutationObserver(()=>{if(!sh.classList.contains('on')||ti.textContent!=='Trophy case')tcRestore()});tcObs.observe(sh,{attributes:true,attributeFilter:['class']});tcObs.observe(ti,{childList:true,characterData:true,subtree:true})}
  catch(e){console.error(e);tcRestore()}};
})();
