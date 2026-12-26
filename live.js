// UNDAGROUND · v12.1 — ARGUE ON LIVE. Split screen, one chat, somebody who thinks they know you.
// They talk. You can cut in when they breathe, or mute yourself and cool down. Then you pick how to answer, and
// the right answer depends on what they actually said: a lie, bait, a joke, the truth, or nothing at all.
// Everybody who calls in, every page and every handle in the chat is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const F_=()=>!!(S&&S.look&&S.look.body==='f'),gx=t=>String(t).replace(/\{(he|his|He|HE|HIS)\}/g,(q,k)=>F_()?{he:'she',his:'her',He:'She',HE:'SHE',HIS:'HER'}[k]:k);
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LK=o=>Object.assign({},DEFLOOK,o||{});
Object.assign(ACH,{lv_first:'Took the call',lv_five:'Nobody wants to go live with you',lv_clean:'Didn\'t raise your voice',lv_crash:'Crashed out',lv_them:'They hung up first',lv_mom:'She was right'});
const L0=()=>({w:0,l:0,st:0,rc:0,cd:{},ban:0,n:0,m:-9,mn:0,last:null,q:null});
const lv=()=>{if(!S)return L0();if(!S.onlive)S.onlive=L0();return S.onlive};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();if(!S)return;const l=lv(),d=L0();for(const k in d)if(l[k]===undefined)l[k]=d[k]};

// =====================================================================
// THE SPLIT SCREEN: two rooms, one wall between them
// =====================================================================
const KT=typeof G3!=='undefined'&&G3.ok&&G3.kit;
if(KT){const {SCENES,mk,amb,pl,add,BX,CY,CN,SPH,M,E,tex}=KT,T=THREE,PI=Math.PI,A=(p,g,m,x,y,z,rx,ry,rz)=>{const o=add(p,g,m,x,y,z);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);return o},gl={shininess:50,specular:0x2a2a2a};
 const plq=(s,x,y,c)=>{A(s,BX(.4,.5,.03),M('#0c0c0d',gl),x,y,-1.03);A(s,CY(.13,.13,.012,22),M(c,{shininess:120,specular:0x888888}),x,y+.06,-1.005,PI/2);A(s,BX(.2,.05,.012),M('#c9b070'),x,y-.17,-1.01)};
 const bok=n=>tex(128,64,x=>{const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#0a0d18');g.addColorStop(1,'#1c1a22');x.fillStyle=g;x.fillRect(0,0,128,64);for(let i=0;i<n;i++){x.fillStyle=pk(['rgba(255,200,120,.5)','rgba(255,70,60,.45)','rgba(240,240,255,.4)','rgba(120,170,255,.3)']);x.beginPath();x.arc(Math.random()*128,20+Math.random()*40,1.5+Math.random()*4,0,7);x.fill()}});
 const ROOM={
  bed(s,q,c){A(s,BX(2.6,4,.1),M('#231c26'),q*1.32,2,-1.1);A(s,BX(2.5,.035,.035),E(c),q*1.3,2.42,-1.03);A(s,BX(.6,.82,.02),M('#0c0b0d'),q*1.02,1.86,-1.03);A(s,BX(.52,.74,.022),E('#ffffff',{map:tex(48,68,x=>{x.fillStyle='#120608';x.fillRect(0,0,48,68);x.fillStyle='#d8d4cb';x.fillRect(5,6,38,30);x.fillStyle='#120608';x.beginPath();x.arc(24,24,10,0,7);x.fill();x.fillStyle='#d8d4cb';x.font='900 11px sans-serif';x.fillText('TOUR',9,54)})}),q*1.02,1.86,-1.025);
   A(s,BX(1.3,.5,.5),M('#3a2f3a'),q*1.5,.45,-.8);A(s,BX(.5,.16,.34),M('#d8d2c8'),q*1.75,.76,-.85);A(s,CY(.012,.012,1.5,5),M('#1a1a1a'),q*.24,.75,-.9);A(s,CN(.14,.2,10),E('#ffe0b0'),q*.24,1.56,-.9)},
  studio(s,q,c){A(s,BX(2.6,4,.1),M('#17151a'),q*1.32,2,-1.1);for(let i=0;i<7;i++)for(let j=0;j<5;j++)A(s,BX(.29,.29,.07),M((i+j)%2?'#221e27':'#18151c'),q*(.2+i*.33),1.02+j*.33,-1.0);A(s,BX(2.5,.03,.03),E(c),q*1.3,2.66,-.98);
   for(const e of[.42,1.5]){A(s,BX(.3,.46,.3),M('#0d0d0f',gl),q*e,1.03,-.72);A(s,CY(.1,.1,.02,18),M('#2c2c30',gl),q*e,.98,-.565,PI/2);A(s,CY(.035,.035,.02,14),M('#c8c4bc'),q*e,1.17,-.565,PI/2)}A(s,BX(2.2,.05,.5),M('#2a1d16',gl),q*1.1,.77,-.75)},
  gold(s,q,c){A(s,BX(2.6,4,.1),M('#cfc8bb'),q*1.32,2,-1.1);plq(s,q*.38,1.95,'#d9b24a');plq(s,q*.92,1.95,'#cfd2d6');plq(s,q*1.46,1.95,'#d9b24a');A(s,BX(2.4,.5,.4),M('#3a2a20',gl),q*1.2,.62,-.82);A(s,CY(.1,.07,.24,12),M('#efeae0'),q*1.35,.99,-.8);for(let i=0;i<7;i++)A(s,CN(.035,.4,5),M('#3f5a3a'),q*1.35+Math.sin(i)*.06,1.26,-.8+Math.cos(i)*.05,Math.cos(i)*.3,0,-Math.sin(i)*.4)},
  car(s,q,c){const b=M('#17171a',gl),lt=M('#2b2622',{shininess:70});A(s,BX(2.5,1.3,.03),E('#ffffff',{map:bok(34)}),q*1.27,1.75,-1.05);A(s,BX(2.6,.9,.2),b,q*1.32,.75,-.95);A(s,BX(2.6,.16,.7),b,q*1.32,2.18,-.7);A(s,BX(.09,1.2,.12),b,q*1.62,1.7,-.8,0,0,q*.16);
   A(s,BX(.62,.95,.2),lt,q*.56,1.0,-.38,-.1);A(s,BX(.34,.24,.13),lt,q*.56,1.66,-.44,-.1);for(const e of[-.07,.07])A(s,CY(.01,.01,.14,6),M('#999'),q*.56+e,1.52,-.43);A(s,BX(.6,.9,.2),lt,q*1.6,1.0,-.5,-.1);A(s,BX(.03,.95,.012),M('#0a0a0b'),q*.78,1.32,-.24,0,0,q*.42)},
  stream(s,q,c){A(s,BX(2.6,4,.1),M('#15151d'),q*1.32,2,-1.1);for(let i=0;i<9;i++){const g=A(s,CY(.15,.15,.03,6),E(i%3?'#2a2a3c':c),q*(.3+(i%5)*.27+(i>4?.135:0)),2.15-(i>4?.24:0),-1.03,PI/2)}A(s,BX(.52,.9,.13),M('#101013',gl),q*.55,1.12,-.36,-.08);for(const e of[-1,1])A(s,BX(.09,.88,.15),M('#b3121c',gl),q*.55+e*.26,1.12,-.35,-.08);
   A(s,BX(.8,.48,.03),M('#0a0a0c'),q*1.5,1.3,-.85);A(s,BX(.74,.42,.01),E('#7d8cff'),q*1.5,1.3,-.83)},
  kitchen(s,q,c){A(s,BX(2.6,4,.1),M('#b8a78c'),q*1.32,2,-1.1);for(let i=0;i<3;i++){A(s,BX(.6,.7,.3),M('#7a5a3c',gl),q*(.4+i*.64),2.2,-.95);A(s,CY(.012,.012,.12,6),M('#d8d4cb'),q*(.6+i*.64),1.95,-.78)}A(s,BX(2.4,.07,.55),M('#e0dace',gl),q*1.2,.92,-.82);A(s,BX(2.4,.85,.5),M('#7a5a3c'),q*1.2,.46,-.84);
   A(s,BX(.72,1.75,.6),M('#e6e4de',gl),q*1.75,.88,-.7);A(s,BX(.1,.13,.01),M('#b0001a'),q*1.6,1.45,-.395);A(s,BX(.14,.1,.01),M('#f2d36a'),q*1.85,1.3,-.395);A(s,CY(.09,.1,.22,12),M('#c9ccd0',gl),q*.7,1.07,-.8);A(s,BX(.26,.2,.18),M('#2a2a2c',gl),q*.28,1.06,-.8)},
  books(s,q,c){A(s,BX(2.6,4,.1),M('#5a4636'),q*1.32,2,-1.1);const bc=['#7a1f1f','#1f3a5a','#d8cfb8','#2c4a36','#111','#b98a3a','#5a4a6a'];for(let r=0;r<4;r++){A(s,BX(2.3,.04,.24),M('#3a2a1e'),q*1.2,.92+r*.42,-.95);let x=.12;while(x<2.2){const w=.03+Math.random()*.04,h=.22+Math.random()*.13;A(s,BX(w,h,.16),M(pk(bc)),q*x,.94+r*.42+h/2,-.94);x+=w+.004+(Math.random()<.08?.12:0)}}}};
 SCENES.duolive=o=>{o=o||{};const s=mk('#050506',4,14);amb(s,'#a09aa4',.62);A(s,BX(8,.1,6),M('#1b181b'),0,-.05,0);
  const put=(q,k,c)=>{(ROOM[k]||ROOM.bed)(s,q,c);pl(s,new T.Color(c).getHex(),k==='gold'||k==='kitchen'||k==='books'?.35:1.1,4,q*1.5,1.9,-.3);pl(s,0xfff2e2,k==='car'?.7:1,3.4,q*.75,1.85,1.15);A(s,BX(.1,4,5),M('#1c181c'),q*2.6,2,1)};
  put(-1,o.l||'bed',o.lc||'#ff2a4a');put(1,o.r||'bed',o.rc||'#8a8cff');
  A(s,BX(.02,5,1.75),M('#000000'),0,2,-.2);
  return {s,P:[-.56,0,0],ry:.24,mode:'idle',spots:[[.56,0,0,-.24]],cam:{p:[0,1.52,1.9],t:[0,1.43,0]},label:o.label||'LIVE',key:{c:0xfff0e4,i:.9,o:[.1,2.7,2]},rim:{c:0xff3050,i:.7},post:{vig:.34}}}}
const myRoom=()=>({mom:'bed',apt:'studio',loft:'studio',mansion:'gold'})[S.home]||'bed';

// =====================================================================
// WHO CALLS IN
// =====================================================================
// a line is [what it is, "first half|second half", your best answer]. The bar is where they breathe.
// lie: it isn't true · bait: they want you mad · roast: it's a joke · truth: it's true · ramble: they've lost the plot
const X=[
 {id:'troll',n:'user7719302',who:'No profile picture. No posts. Lots to say.',pw:20,fu:1.25,room:'bed',rc:'#6a6f86',look:LK({skin:'#c9a07a',hair:'curtain',hat:'beanie',hatCol:'#26262a',eyes:'specs',top:'hoodie',topCol:'#3c4048',bottom:'sweats',botCol:'#444',shoes:'runner'}),
  hi:'"yo is my mic on"',L:[
  ['bait','You mad? You look mad.|Chat, look at the face. That is a mad face.','This is my happy face. You should see me at the dentist.'],
  ['bait','Say something then. Say something.|You won\'t say nothing. {He} won\'t say nothing.','I was letting you have the floor. You dropped it.'],
  ['bait','I could rap better than you right now.|I just don\'t feel like it. My throat hurts.','Get well soon.'],
  ['roast','You look like you smell|like the inside of a rental car.','And you look like the reason they check IDs at the library.'],
  ['roast','Your haircut look like|it got a two-star review.','Your profile picture is a grey circle and it\'s your best angle.'],
  ['roast','Your whole outfit look like|it came with a free backpack.','You\'re wearing a hoodie from a bank.'],
  ['lie','You don\'t even write your own songs,|everybody know that, my cousin wrote two.','Here\'s the notebook. Here\'s the page. Here\'s my bad handwriting. What\'s your cousin\'s name?'],
  ['lie','You blocked me last year|because I was winning.','I pulled up the block list. It\'s one furniture store.'],
  ['ramble','And another thing. Another thing. My other phone, right,|my other phone is the one with the proof, but it\'s at my aunt\'s, and she moved.'],
  ['ramble','It\'s like, water. You feel me? You\'re not water.|You\'re more like, what\'s the thing. The thing you put water in.']]},
 {id:'unc',n:'BIG UNC DEE',who:'Says rap died in 1998. Calls from a parked car.',pw:36,fu:1,room:'car',rc:'#e0a050',look:LK({skin:'#6e432a',hair:'bald',beard:'full',eyes:'rimless',hat:'fitted',hatCol:'#1a1a1d',top:'jersey',topCol:'#1d2a44',bottom:'cargo',botCol:'#2a2a2e',shoes:'boots',neck:'cuban'}),
  hi:'"Hold on. Let me turn the car off. No, I\'ll leave it on."',L:[
  ['bait','See, that\'s the problem with your generation.|You get emotional. You\'re getting emotional right now.','I\'m eating cereal, Unc.'],
  ['bait','Go ahead and cry about it.|Y\'all love to cry on the beat.','I do. It pays great.'],
  ['roast','In my day we had bars.|You got a ringtone with feelings.','In your day the van had one seat belt and it was a rumor.'],
  ['roast','Them pants got more holes|than your story.','Your car has been running this whole time. That\'s four dollars of gas to be wrong.'],
  ['lie','None of y\'all can rap without the machine.|Take the tuning off, there\'s nobody in there.','Here\'s the raw vocal. No tuning. Turn your radio down and listen.'],
  ['lie','You never been in a cypher in your life.|You wouldn\'t know what to do with your hands.','That\'s me, that\'s the park, that\'s the date. Those are my hands.'],
  ['truth','You couldn\'t name five albums|from before you were born.','Three, maybe. Send me the list. I\'ll do the homework.'],
  ['truth','You put out songs like you\'re paid by the pound.|Nobody can remember the last one.','Fair. The next one\'s taking longer on purpose.'],
  ['ramble','I was outside when it was OUTSIDE. I\'m talking about|the store had a different name. The street had a different name. I had a different name.'],
  ['ramble','And you know who else said that? You know who?|I can\'t think of it. He had a hat. Everybody loved him. He had a hat.']]},
 {id:'kid',n:'mason_vs_everybody',who:'He\'s ten. He has a headset and nothing to lose.',pw:58,fu:.5,room:'stream',rc:'#2ad0ff',s:.8,look:LK({skin:'#e0b28c',hair:'curlcrop',hairCol:'#5a3a20',top:'tee',topCol:'#2f6fd0',bottom:'sweats',botCol:'#333',shoes:'runner',shoeCol:'#eee'}),
  hi:'"Mom said I have until eight."',mx:{of:-26,ro:-3,la:11,ow:8},L:[
  ['bait','Are you gonna cry?|My little sister cries. She\'s four. She\'s better at it.','I like your sister. Put her on.'],
  ['bait','Do something. Do a backflip.|You can\'t do a backflip.','You\'re right to be disappointed.'],
  ['bait','Why are you arguing with a kid?|I\'m ten. You\'re like forty.','Honestly, my calendar was open.'],
  ['roast','My dad likes your music.|My DAD.','Tell your dad I said thank you, and I\'m sorry.'],
  ['roast','You dress like the guy|who runs the go-karts.','That guy gets free go-karts. Think about that.'],
  ['truth','You have like, one good song.|And it\'s the short one.','It is the short one. Good ear.'],
  ['truth','You don\'t even know what grade I\'m in.|You didn\'t ask.','That was rude of me. What grade are you in?'],
  ['lie','I have more followers than you.|I have like a billion.','I just looked. You have eleven, and one is a dentist.'],
  ['ramble','Okay so there\'s this guy in my game and he has the, he has the gold one,|and you\'re not even as good as him, and he\'s a frog.'],
  ['ramble','One time I ate a whole lemon.|That\'s not about you. I just did.']]},
 {id:'class',n:'TERRELL FROM 9TH GRADE',who:'Says he wrote your first song. Has a binder.',pw:42,fu:1.1,room:'kitchen',rc:'#ffcf8a',look:LK({skin:'#8a5a3a',hair:'buzz',top:'polo',topCol:'#6a8a5a',bottom:'slim',botCol:'#c9b79a',shoes:'runner',eyes:'specs'}),
  hi:'"You remember me? You remember me."',L:[
  ['lie','I wrote your first song. The whole thing.|I was humming it in biology.','First demo, timestamped, my voice, my typo in the title. You were home sick that week.'],
  ['lie','You owe me money since the ninth grade.|I got interest on that.','It was four dollars. Here\'s the picture of me paying you in the yearbook.'],
  ['bait','You forgot where you came from.|You too big for us now. Say you too big.','I came from the bus stop, Terrell. You were late for it.'],
  ['bait','Everybody at the reunion was talking about you.|Everybody. You don\'t wanna know.','I do love a mystery.'],
  ['truth','You told everybody you were moving to Atlanta|and you moved two streets over.','I did say that. Two streets felt like a lot.'],
  ['truth','You never came to my graduation.|I looked for you.','I should\'ve been there. That one\'s on me.'],
  ['roast','You had a rolling backpack.|A rolling. Backpack.','And good posture. You carried your books in a pillowcase.'],
  ['roast','You ran track|like somebody was filming you underwater.','You were behind me. How\'d you see?'],
  ['ramble','I got a binder. Page one is the lyrics. Page two is|also the lyrics. Page three is my resume, that got in there by accident.'],
  ['ramble','Ask Ms. Pruitt. Ask her. She\'ll tell you.|She doesn\'t work there anymore. I think she sells boats.']]},
 {id:'intern',n:'@OFFICIAL_LABEL',who:'Your label\'s account. It\'s the intern.',pw:40,fu:1.4,room:'gold',rc:'#ffffff',c:s=>!!s.label,look:LK({body:'f',skin:'#e6c2a0',hair:'bob',hairCol:'#7a3a1a',eyes:'specs',top:'blazer',topCol:'#d8d4cb',bottom:'slim',botCol:'#111',shoes:'boots'}),
  hi:'"Hiii! Speaking on behalf of the brand!"',L:[
  ['bait','We\'re just a little confused by your tone?|Like as a family? We\'re a family.','Families don\'t have a marketing fee.'],
  ['bait','No worries if not!!|Just circling back on you being difficult.','Circle back again. I liked it.'],
  ['lie','We\'ve supported every single thing you\'ve made.|Every one. From day one.','Here\'s the email. "Can it be shorter and about summer." It was a song about my grandmother.'],
  ['lie','Artists get the majority of the money!|That\'s, um, that\'s a stat.','Here\'s the statement. Those zeros are after the decimal.'],
  ['truth','You did sign it, though.|Like, with a pen. There\'s a photo.','I did. I smiled, too. Read what you sign, kids.'],
  ['truth','You missed four meetings.|There was a cake at one.','I missed the cake. I think about it.'],
  ['roast','Your engagement is giving|library after hours.','Your office has a slide in it and nobody\'s laughed since March.'],
  ['ramble','Okay so I\'m actually not supposed to be on this account, I\'m just|covering for Bex, and Bex is on a cleanse, and I have a master\'s degree.'],
  ['ramble','From a brand perspective, you\'re a yellow?|And we need you to be more of an orange. But not orange orange.']]},
 {id:'needle',n:'NOLAN PRYCE',who:'Critic. Gave you a 3.1. Would do it again.',pw:64,fu:.75,room:'books',rc:'#ffb070',c:s=>s.fans>=6000,look:LK({skin:'#e0b896',hair:'short',hairCol:'#6a5a4a',beard:'stache',eyes:'specs',top:'longtee',topCol:'#26262a',bottom:'slim',botCol:'#3a3a3a',shoes:'boots',shoeCol:'#3a2a1a'}),
  hi:'"I\'ll allow it. Four minutes."',L:[
  ['truth','The second half of every project you make|is the first half with the lights off.','That\'s true, and I hate that you said it well.'],
  ['truth','You\'ve rhymed "pain" with "pain."|More than once. I counted.','Eleven times. It hurt every time.'],
  ['lie','You\'ve never taken a risk in your career.|Every song is somebody else\'s idea.','Track six. No drums, no hook, four minutes. You called it "unlistenable." So which is it?'],
  ['lie','I reviewed it fairly, and I listened to all of it.|Twice.','The review went up eleven minutes after the album. It\'s forty minutes long.'],
  ['bait','I understand why you\'re upset.|It must be hard to be almost good.','I put the 3.1 on a shirt. It outsold your magazine.'],
  ['bait','Do you want me to explain it more slowly?|I\'m happy to explain it more slowly.','Please. I\'m charging by the hour.'],
  ['roast','Your ad-libs sound like|a man locked out of his own house.','You write like you got a word for your birthday.'],
  ['roast','It\'s less an album|than a very long voicemail.','And you called back. In fourteen paragraphs.'],
  ['ramble','What you have to understand is that the form itself, as a form,|is in dialogue with, well, with form. With the idea of a dialogue.'],
  ['ramble','I used to play, you know. Bass. We had a following in the, it was a|small town. There was a barn. I don\'t discuss the barn.']]},
 {id:'cap',n:'CAP PATROL',who:'Exposes fake tough guys for a living. Has your file.',pw:70,fu:.7,room:'stream',rc:'#ff2a4a',c:s=>!!s.thug&&(s.thug.exp>0||s.thug.img>30),lk:()=>window.CAPLOOK,
  hi:'"Good evening, detectives. We have a guest."',L:[
  ['truth','You said "I was outside." I checked.|There\'s no parking there. You\'ve never been.','Okay. I was in the car.'],
  ['truth','That scar on your eyebrow.|That\'s a trampoline.','It was a very serious trampoline.'],
  ['truth','You said you never call the police.|You called about a raccoon.','He had a look about him.'],
  ['lie','I have a source who says you paid for every one of those goons.|Hourly.','Here\'s the group chat. They\'re my cousins. They pay ME, in chips.'],
  ['lie','You filed the serial number off a water gun.|I have photos.','Zoom in. That\'s a glue gun. I was making a card.'],
  ['bait','Go ahead. Threaten me.|I have the caption ready.','I was going to ask where you got the corkboard.'],
  ['bait','You\'re sweating. Chat, {he}\'s sweating.|Is that sweat or is that cap?','It\'s lotion. I moisturize. You should look into it.'],
  ['roast','You\'re about as street|as a crossing guard.','Crossing guards stop traffic. When\'s the last time you did?'],
  ['roast','You hold a gun sign|like you\'re asking for the check.','You own string and thumbtacks and you\'re calling me strange.'],
  ['ramble','If you connect this pin to this pin, you get|the raccoon again. It keeps coming back to the raccoon. Give me a second.']]},
 {id:'ex',n:'YOUR EX',who:'Knows everything. Kept the hoodie.',pw:60,fu:.9,room:'bed',rc:'#ff7ac0',c:s=>!!(s.flags&&s.flags.exN)&&s.age>=18,nm:s=>String(s.flags.exN).toUpperCase(),lk:()=>LK((S.fam&&S.fam.exLook)||{body:'f',hair:'braids',top:'crop',topCol:'#111'}),
  hi:'"Oh, now you answer."',L:[
  ['truth','You wrote a whole song about me|and spelled my name wrong in the notes.','I saw that after. I fixed it. That doesn\'t fix it.'],
  ['truth','You said you\'d call when you landed.|You landed in March.','I did. I\'m sorry. That\'s the whole answer.'],
  ['truth','You practice your "natural laugh."|I\'ve heard you through the door.','It\'s gotten better, though.'],
  ['lie','You never once asked how my day was.|Not one time.','I scrolled up. "How was your day." Forty-one times. You sent a thumbs up.'],
  ['lie','You took my blender.|I know you took my blender.','That\'s the blender. That\'s your kitchen. That\'s you, holding it, last Tuesday.'],
  ['bait','No, go ahead, yell.|Show them who I used to live with.','I\'m good. How\'s your mom?'],
  ['bait','I\'m so over it that I made a slideshow|about how over it I am.','Send it. I\'ll add music.'],
  ['roast','You own four hundred shoes|and one towel.','And you still took the towel.'],
  ['roast','You were romantic like a parking ticket.|On time, and somehow my fault.','You texted like a hostage. "K." Period.'],
  ['ramble','I\'m not even mad, I\'m literally at peace, ask anybody, ask my|therapist, ask my other therapist, I have never been this calm, WHO MOVED MY CHARGER.']]},
 {id:'mom',n:'MOM',who:'Joined by accident. She\'s staying.',pw:88,fu:.2,room:'kitchen',rc:'#ffd9a0',c:s=>!!s.rel.mom&&s.fans>=300,lk:()=>LK(NPC.mom),hi:'"Is this the doctor?"',mx:{ro:-22,of:-34,rc:-12,ow:14,la:-4,si:3},L:[
  ['truth','You have not eaten a vegetable|since you moved that microphone into your room.','Yes ma\'am. You\'re right.'],
  ['truth','Who are all these people? Do they know|you still can\'t fold a fitted sheet?','They do now. Nobody can, Mom.'],
  ['truth','Your cousin called me on my birthday.|He doesn\'t even like me.','I should have called. I\'m sorry. I love you.'],
  ['truth','I heard the new song. At the store.|I had to put my groceries down.','Which part, Mom?'],
  ['truth','You said "five more minutes."|That was in 2016.','I know. I\'ll be right there. For real this time.'],
  ['roast','That jacket cost how much?|Did it come with the other half?','It did not, Mom. I looked.'],
  ['bait','No, no. I\'ll just sit here.|In the dark. Don\'t mind me.','I\'ll come sit with you after this.'],
  ['lie','I never said you couldn\'t rap.|I said not at the table.','You said both, Mom. But it was your table.'],
  ['ramble','How do I turn this off? It says forty thousand. Forty thousand what?|Is that dollars? Hello? I\'m looking at my own forehead.']]}
];
// rivals: the same people you've been beefing with, in their own words
const RV={
 hex:{room:'studio',rc:'#ff1030',hi:'"Turn the lights off. I don\'t do lights."',L:[
  ['bait','You scared of the dark?|You sound scared of the dark.','I pay for lights, Hex. It\'s a great feature.'],
  ['roast','You rap like|you\'re reading me the terms and conditions.','You scream like you stepped on a plug. Every song. Same plug.'],
  ['lie','You stole that flow off my second tape.|Everybody heard it.','My song: March. Your tape: June. It says so on your page.'],
  ['ramble','I don\'t sleep, I don\'t eat, I just, I be seeing the, there\'s a tall man|in the hallway and he likes my music.']]},
 morgue:{room:'bed',rc:'#8a1f3a',hi:'(Eleven seconds of breathing.)',L:[
  ['bait','You\'ll be forgotten.|All of us will. You first.','I\'ll save you a seat.'],
  ['roast','Your music is for people|who own a beach towel.','You sat in a coffin for a cover and asked for a pillow.'],
  ['truth','You wanted to sound like me|when you started.','I did. For about a month. Then I went outside.'],
  ['ramble','There\'s a crow. He comes every day. He knows|my pin number. I\'m not worried about you. I\'m worried about the crow.']]},
 six:{room:'car',rc:'#3a8aff',hi:'"I got two minutes, I\'m outside, I\'m always outside."',L:[
  ['bait','Come outside then.|Say you\'re coming outside.','I\'m on live with you, Six. We\'re both sitting down.'],
  ['roast','You dance like|you\'re looking for your keys.','You made nine songs about the same car and it isn\'t yours.'],
  ['lie','I outsold you every month this year.|Check the numbers.','I checked. It\'s on the screen. That\'s you. No, lower.'],
  ['ramble','It\'s levels to this. It\'s like a building. I\'m the roof, and you\'re the|elevator. No. You\'re the lobby. What goes up? What goes UP?']]},
 glo:{room:'bed',rc:'#ff8ac8',hi:'"Hiiii. I\'m not mad. I made a list, though."',L:[
  ['bait','I\'m not even upset, I just feel bad for you.|I lit a candle.','What scent? Is it at least a good one?'],
  ['roast','Your songs sound like|a voicemail from the dentist.','Your songs sound like a lullaby that wants money.'],
  ['truth','I wrote you a letter when you were starting out,|and you never answered it.','I\'ve still got it. It\'s got the bear on it. I should\'ve written back.'],
  ['ramble','So I had a dream, and you were in it, but you were a boat, and I was|the ocean, and my manager was also there, and he was a smaller boat.']]},
 cherry:{room:'studio',rc:'#ff5fb0',hi:'"Let me fix my light. Okay. You\'re wrong. Go."',L:[
  ['bait','Aw. {He} practiced this in the mirror.|Do the part with your hands.','You noticed the hands. Thank you.'],
  ['roast','Your last cover looked like|a missing person flyer.','Your last hook was the word "yeah" with a budget.'],
  ['truth','You asked me for my engineer\'s number|and never said thank you.','That\'s real. Thank you. The snare is his.'],
  ['ramble','I was going to be nice, I told my team I\'d be nice, I had a whole|smoothie, and then I saw that haircut and the smoothie left my body.']]}};
const RG=[
  ['bait','You only big because of the internet.|Turn the wifi off, who are you?','Somebody who knows where the router is.'],
  ['bait','Everybody told me not to answer you.|You\'re not worth it. And yet.','And yet. That\'s my favorite part.'],
  ['roast','You perform like|you left the stove on.','You soundcheck longer than you\'re famous.'],
  ['roast','Your fans clap|like they\'re trying to leave.','Yours clap on one and three.'],
  ['lie','You asked me for a feature last year|and I left you on read.','Here\'s the message. Here\'s who sent it. Read the name out loud for me.'],
  ['lie','You said my name in an interview|because you needed the views.','Here\'s the interview. They asked who fell off. I said "pass."'],
  ['ramble','Numbers don\'t lie, people lie, and the numbers are people, so when you|think about it the people are the numbers and I\'m number one.']];
// things only your own life can make true, or not true
function facts(){const T=[],F=[],rs=released(),best=rs.slice().sort((a,b)=>b.q-a.q)[0],bad=rs.slice().sort((a,b)=>a.q-b.q)[0],n=k=>S.cu&&S.cu.n[k]||0;
  if(S.job)T.push(['truth','You\'re on the fryer Monday morning.|I\'ve seen the hat.','Six to two. Come say hi. I\'ll do your fries right.']);
  if(S.home==='mom'&&S.age>=19)T.push(['truth','You still live at your mom\'s house.|I can see the border on the wallpaper.','It\'s ducks. The ducks are staying. So am I.']);
  if(S.home!=='mom')F.push(['lie','You still sleep in your mom\'s house.|In the same little bed.','That\'s my lease. That\'s my name. That\'s my bed. It\'s medium.']);
  if(S.money<400)T.push(['truth','You checked your balance before you logged on.|I could tell.','Twice. It said the same thing.']);
  if(S.money>20000)F.push(['lie','You\'re broke. You\'re behind on your phone.|We\'re watching this on borrowed minutes.','That\'s today\'s balance. I\'ll wait while you count the commas.']);
  if(bad&&bad.q<42)T.push(['truth',`You put out "${bad.t}."|On purpose. With your name on it.`,`"${bad.t}" is bad. I know it\'s bad. I was in the room.`]);
  if(best&&best.q>=70)F.push(['lie','You have never made one good song.|Name one. You can\'t.',`"${best.t}." Here\'s the comments. That\'s your cousin, crying.`]);
  if(S.fans<2500)T.push(['truth',`You have ${fmt(S.fans)} fans.|My barber has more than that.`,'Every one of them can name a song, though. How\'s your barber\'s hook?']);
  if(S.fans>=20000)F.push(['lie','You got nine hundred fans|and half of them are your email addresses.',`${fmt(S.fans)}. Refresh it. Refresh it again.`]);
  if(S.soc&&S.soc.fake>0)T.push(['truth','Twenty thousand of your followers were born|on the same day, in the same building.','I bought them. It was a bad week. They\'re very quiet.']);
  if(n('soldout')>0)F.push(['lie','You never sold out a room in your life.|Not even a bathroom.','That\'s the door count. That\'s the line. That\'s your friend, in the line.']);
  if(n('show')===0)T.push(['truth','You\'ve never played a show.|Not one. Not a birthday.','Not yet. You just heard about the first one.']);
  if(S.flags.lastShow!=null&&S.months-S.flags.lastShow>8)T.push(['truth','You haven\'t been on a stage in months.|You forgot which way to hold the mic.','It\'s been a minute. I miss it, honestly.']);
  if(S.married||S.rel.partner)F.push(['lie','You\'re lonely. That\'s what this is.|You go home to nobody.','They\'re right there. Wave. They said you\'re loud.']);
  if(S.thug&&S.thug.exp>0)T.push(['truth','They found your yearbook.|Recorder Ensemble. In a vest.','Second chair. It was a nice vest.']);
  return T.concat(F)}

const oppList=()=>X.filter(o=>!o.c||o.c(S)).map(mkOpp).concat((S.rivals||[]).filter(r=>!r.boss&&RV[r.id]&&S.fans>=150).map(r=>mkOpp(Object.assign({id:r.id,n:r.n,who:`${GN(r.g)} · ${fmt(r.fans)} fans · respect ${rel(r.id)}`,pw:r.sk+6,fu:1,rv:r,look:LK(r.look)},RV[r.id],{L:RV[r.id].L.concat(RG)}))));
function mkOpp(o){const q=Object.assign({},o);if(q.nm)q.n=q.nm(S);if(q.lk)q.look=q.lk()||LK({});return q}
const getOpp=id=>oppList().find(o=>o.id===id)||mkOpp(X[0]);

// =====================================================================
// HOW YOU ANSWER
// =====================================================================
const MX={lie:{rc:16,la:3,ro:5,ow:-14,si:-6,of:-5},bait:{la:14,si:6,ro:0,ow:-1,rc:-6,of:-13},roast:{ro:15,la:7,ow:3,rc:-8,si:-6,of:-7},truth:{ow:14,la:0,ro:1,rc:-15,si:-8,of:-10},ramble:{si:15,la:6,ro:4,rc:0,ow:-6,of:-8}};
const BEST={lie:'rc',bait:'la',roast:'ro',truth:'ow',ramble:'si'};
const TAC={rc:['Show proof',['Hold on. I have the screenshot.','Pulling it up. Zoom in on the date.','I saved the email. I save all the emails.','That\'s the contract. That\'s page two.','Look at the name on it. Read it to me.']],
 la:['Laugh it off',['Okay. That was cute.','I needed that. Long day.','You rehearsed that. I respect it.','Ha. Write that down.','That\'s going on a mug.']],
 ro:['Roast back',['You look like you clap when the plane lands.','You argue like you\'re buffering.','Your chain leaves a green ring on the conversation.','You\'ve got the confidence of somebody nobody corrected.','I\'ve had parking spots with more personality.']],
 ow:['Own it',['Yeah. That one\'s true.','You got me. I did that.','I won\'t argue with that part.','Fair. I\'ve been working on it.','That was me. I was wrong.']],
 si:['Say nothing',['(You take a slow sip of water.)','(You look at the camera. You look at them. You look at the camera.)','(You let it hang there.)','(You eat one single chip.)','(You mouth "keep going.")']],
 of:['Go off',['SHUT UP. SHUT UP. SHUT. UP.','YOU WANT TO TALK CRAZY? LET\'S TALK CRAZY.','I\'LL SAY IT. I DON\'T CARE. I\'LL SAY IT.','NO. NO. LET ME FINISH. LET ME FINISH!','YOU DON\'T KNOW ME. YOU DON\'T KNOW MY LIFE.']]};
const WHY={lie:'That was a lie. You could have shown proof.',bait:'They were fishing. You bit.',roast:'That was a joke. It needed a better one.',truth:'That one was true, and chat knows it. Own it.',ramble:'They were burying themselves. You handed them a ladder.'};
const YES={lie:['Receipts on the screen','It has a date on it'],bait:['They wanted mad. They got nothing','You didn\'t even blink'],roast:['Chat is on the floor','That one had a shadow'],truth:['Nobody can use it now','They had nothing after that'],ramble:['They kept going. That was the mistake','Silence. Lethal']};
const CLOSE=['GO DRINK SOME WATER AND CALL YOUR SISTER','YOU NEEDED A CROWD AND I BROUGHT ONE','I WAS FINE BEFORE YOU AND AFTER LUNCH','MY WORST SONG HAS A BRIDGE YOU DON\'T','YOU CAME FOR SMOKE AND LEFT WITH HOMEWORK','PUT YOUR PHONE DOWN AND GO SEE THE SUN','THE NEXT ALBUM IS CALLED YOU SHOULD\'VE LEFT','I WOULD SAY GOODNIGHT BUT YOU\'RE ALREADY ASLEEP','TELL YOUR CAMERA I SAID SORRY FOR THIS','YOU TALKED ALL NIGHT AND SAID ONE THING','THANK YOU FOR STREAMING MY SONGS ON THE WAY'];
const CLMOM='I LOVE YOU MOM AND I\'M COMING HOME SUNDAY';
const WHO=['kaylaa.png','realdeshawn4','notarealdoctor','bread_mp3','xX_liv_Xx','unclefester99','tapeworld','ghostpepper.wav','mikeytwophones','ur_moms_wifi','lil_printer','nina_no_sleep','8track.andy','dollarmenu','staticjay','hoodiegod','wetsocks','front.row.fia','okaybrandon','two.percent','boogieboard','therealjanet','sleepy.gonz','caught_in_4p'];
const CH={mid:['W stream','who is that','just got here what happened','turn it up','why is this better than tv','my phone is at 3% i can\'t leave','{his} lamp is ugly','hi from Ohio','somebody clip this','is this scripted','i\'m at work','POV you forgot to eat','{op} got a point tho','{me} let them cook','the lag is personal','👀','mods asleep','play {song}','who\'s cutting onions','i have a test tomorrow'],
 up:['OHHHHHH','{me} ATE','nah that was crazy','CLIP IT CLIP IT','{he} had that LOADED','{op} your chair is empty','put it on a shirt','i felt that and i\'m not even in it','💀💀💀','W {me}','somebody check on {op}','SCREAMING','that\'s a wrap','goodnight {op}'],
 dn:['oof','{me} why would you say that','L','{me} folded','{op} cooked him','it got quiet','{he}\'s reading the chat rn','turn the camera off','my toes curled','💀','you had time to think and THAT came out','{he}\'s so mad','unfollowing (i\'m not)'],
 off:['{HE}\'S CRASHING OUT','somebody call {his} mom','THE VEIN','record record record','not the voice crack','{his} neighbors are awake now','WHO TOOK {HIS} PHONE CHARGER'],
 cut:['{HE} SAID ENOUGH','clean','cut them off like a coupon','oh that was timed'],ovr:['let them talk','both mics at once pls no','one at a time','my ears'],si:['the SILENCE','{he}\'s just looking at them','say less literally'],join:['OH NO','oh it\'s them','grab snacks','here we go','front row']};

// =====================================================================
// ON AIR
// =====================================================================
function argue(id,o){o=o||{};return new Promise(res=>{
  const P=getOpp(id),N=6,l=lv(),song=(released().slice(-1)[0]||{}).t||'the short one';AU.init();const mode0=AU.mode;AU.music(null);
  let m=o.m||50,my=cl(42-S.mood*.35,6,40),th=8,V=Math.round((60+S.fans*.045+(P.rv?P.rv.fans*.03:0))*rnd(.85,1.2)*(o.big||1)),shV=V;
  let st='',tmr=0,brk=null,raf=0,t0=0,lim=1,ended=false,used=false,last='',same=0,flaw=true,cutN=0,how='',skipF=null,line=null,pressF=null,sp=0,nextC=0,ampT=0,best=0;
  const A=PAGE('<i class="lvR"></i>Live',{cls:'lvP',quit:'Hang up',leave:()=>{if(!ended){if(!A.sure){A.sure=1;A.el.querySelector('.rbQuit').textContent='Really?';setTimeout(()=>{if(!A.over){A.sure=0;A.el.querySelector('.rbQuit').textContent='Hang up'}},2600);return false}end('left')}return false},key:e=>{const n='12345'.indexOf(e.key);if(n>=0){const b=O.querySelectorAll('button')[n];if(b&&!b.disabled)b.click()}else if(e.code==='Space'&&pressF){e.preventDefault();pressF()}},done:()=>{cancelAnimationFrame(raf);clearTimeout(tmr);MO.lens&&MO.lens(0);if(G3.ok){G3.free(null);refreshHome()}if(mode0)AU.music(mode0);else AU.home()}});
  A.B.innerHTML=`<div class="lvS" id="lvS"><div class="lvG" id="lvG"></div><div class="lvN a"><b>${esc(S.stage)}</b><i class="lvW"></i><span class="lvTp"><u id="lvA"></u></span></div><div class="lvN b"><b>${esc(P.n)}</b><i class="lvW" id="lvWv"></i><span class="lvTp"><u id="lvB"></u></span></div><div class="lvC" id="lvC" aria-hidden="true"></div><div class="lvK" id="lvK" role="status"></div></div>
   <div class="lvU"><span id="lvUa">50%</span><i><b id="lvUb"></b></i><span>chat with you</span></div><div class="lvL" id="lvL" aria-live="polite"></div><div class="lvQ"><i id="lvQ"></i></div><div class="lvO" id="lvO"></div>`;
  const Q=A.Q,O=Q('#lvO'),LN=Q('#lvL'),C=Q('#lvC'),K=Q('#lvK'),R=A.el.querySelector('.cuR'),alive=()=>!A.over&&!ended;
  const wait=ms=>new Promise(r=>{clearTimeout(tmr);const go=()=>{clearTimeout(tmr);skipF=brk=null;if(!A.over)r()};tmr=setTimeout(go,ms);brk=go;skipF=ms>500?go:null});
  LN.onclick=()=>{if(skipF&&st!=='talk'&&st!=='ring')skipF()};
  const sub=t=>gx(t).replace('{me}',S.stage).replace('{op}',P.id==='mom'?'mom':P.n.toLowerCase()).replace('{song}',song);
  const say1=k=>{const d=document.createElement('p');d.innerHTML=`<b>${esc(pk(WHO))}</b> ${esc(sub(pk(CH[k])))}`;C.appendChild(d);while(C.children.length>7)C.firstChild.remove()},burst=(k,n)=>{for(let i=0;i<n;i++)setTimeout(()=>{if(!A.over){say1(k);if(k==='up'||k==='cut')heart()}},i*170+Math.random()*120)};
  const heart=()=>{const h=document.createElement('i');h.className='lvHt';h.textContent=Math.random()<.5?'♥':'✱';h.style.right=6+Math.random()*30+'px';h.style.setProperty('--x',(Math.random()*40-20).toFixed(0)+'px');Q('#lvS').appendChild(h);setTimeout(()=>h.remove(),1500)};
  const bars=()=>{Q('#lvUb').style.width=m+'%';Q('#lvUa').textContent=Math.round(m)+'%';Q('#lvA').style.height=my+'%';Q('#lvB').style.height=th+'%';A.el.classList.toggle('hot',my>=65);Q('.lvN.a').classList.toggle('hot',my>=65);Q('.lvN.b').classList.toggle('hot',th>=65)};
  const chip=(t,s,k)=>{K.innerHTML=`<b>${t}</b>${s?`<span>${s}</span>`:''}`;K.className='lvK on '+(k||'');clearTimeout(chip.t);chip.t=setTimeout(()=>K.classList.remove('on'),1900)};
  const mv=(d,k)=>{m=cl(m+d,2,98);V=Math.round(V*(1+Math.min(.3,.03+Math.abs(d)*.009+(k||0))));bars()};
  const hush=(a,b)=>{my=cl(my+a,0,100);th=cl(th+b*(P.fu||1),0,100);bars()};
  // --- 3D ---
  const host=Q('#lvG'),fit=()=>{const a=Math.max(.6,host.clientWidth/Math.max(1,host.clientHeight)),d=cl(.98/(.466*a),1.16,2.5);G3.fov(50);G3.free([0+cx*.1,1.5,d+.14],[cx*.16,1.5-(d>1.7?.1:.04),0])};let cx=0;const look=x=>{cx=x;if(G3.ok)fit()};
  if(G3.ok){G3.mount(host);G3.setScene('duolive',{l:myRoom(),lc:'#ff2a4a',r:P.room,rc:P.rc,npcs:[{look:P.look,mode:'talk',p:[.56,0,0],ry:-.24,s:P.s}]},S.look);MO.lens&&MO.lens(1);fit()}const ro=window.ResizeObserver&&G3.ok?new ResizeObserver(()=>{if(!A.over)fit()}):null;ro&&ro.observe(host);addEventListener('resize',fit);const cz=A.close;A.close=q=>{ro&&ro.disconnect();removeEventListener('resize',fit);cz(q)};
  const spk=(who,t,d,g)=>{if(!G3.ok)return;const q=t.replace(/^"|"$/g,'').replace(/["()]/g,'');try{if(t[0]==='('){G3.say('',.1)}else G3.say(who?`${P.n}: "${q}"`:`"${q}"`,d);if(g)G3.act(who?0:'p',g)}catch(e){}look(who?1:-1)};
  const react=(good)=>{if(!G3.ok)return;try{G3.act(good?0:'p',pk(good?['facepalm','shock','refuse','back']:['facepalm','shock','scratch']));if(!good)G3.act(0,pk(['laugh','clap','dust']));G3.mood('p',good?'cocky':'angry');G3.mood(0,good?'angry':'cocky')}catch(e){}AU.play(good?'crowd':'bad');G3.punch&&G3.punch(good?2.4:1);if(good)G3.shake&&G3.shake(.12)};
  // --- the loop that keeps the chat, the timer and the wave alive ---
  const wv=Q('#lvWv'),mw=Q('.lvN.a .lvW');[wv,mw].forEach(w=>w.innerHTML='<s></s>'.repeat(9));
  const tick=()=>{if(A.over)return;raf=requestAnimationFrame(tick);const now=performance.now();if(now>nextC){nextC=now+rnd(520,1500)/(1+Math.min(1.4,V/4e4));say1(m>62&&Math.random()<.4?'up':m<38&&Math.random()<.4?'dn':'mid')}
    shV+=(V-shV)*.06;const v=fmt(Math.round(shV));if(R.textContent!==v+' watching')R.textContent=v+' watching';if(st==='ask'){const k=cl(1-(now-t0)/lim,0,1);Q('#lvQ').style.width=k*100+'%';if(k<=0&&pressF)pressF()}else Q('#lvQ').style.width='0%';
    if(now>ampT){ampT=now+70;const a=st==='talk'?sp:0,b=st==='mine'?1:0;[...wv.children].forEach(s=>s.style.height=(a>0?a*(20+Math.random()*80):4)+'%');[...mw.children].forEach(s=>s.style.height=(b?20+Math.random()*80:4)+'%')}};raf=requestAnimationFrame(tick);
  const bub=(who,t)=>{LN.innerHTML=`<small>${who?esc(P.n):esc(S.stage)}</small><p>${t}</p>`;LN.className='lvL '+(who?'':'me')+(t.length>84?' lg':'')};

  // --- picking a line: never three of the same kind, your own facts first ---
  const own=shuf(facts()).slice(0,2),dk=shuf(P.L);let deck=[];(()=>{const cnt={},put=q=>{if((cnt[q[0]]||0)>=(P.id==='mom'?5:2)||deck.includes(q))return;cnt[q[0]]=(cnt[q[0]]||0)+1;deck.push(q)};if(P.id!=='mom'&&P.id!=='kid')own.forEach(put);dk.forEach(q=>{if(deck.length<N)put(q)});dk.forEach(q=>{if(deck.length<N&&!deck.includes(q))deck.push(q)});deck=shuf(deck);const i=deck.findIndex(q=>q[0]==='bait'||q[0]==='roast');if(i>0)[deck[0],deck[i]]=[deck[i],deck[0]]})();

  async function turn(r){
    line=deck[r%deck.length];const [k,raw,ans]=line,pt=gx(raw).split('|'),W=[pt[0].trim().split(/\s+/),pt[1].trim().split(/\s+/)],pace=cl(262-r*6-P.pw*.7,175,262),win=cl(700-P.pw*2.6+S.skill*2,430,900);
    let act=0,mute=0;st='talk';sp=1;bub(1,'');if(raw.length>84)LN.classList.add('lg');O.className='lvO two';O.innerHTML=`<button type="button" data-c="mute"><b>Mute yourself</b><small>Breathe. Cool down.</small></button><button type="button" data-c="cut" class="cut"><b>Cut in</b><small>Only when they breathe</small></button>`;const bM=O.children[0],bC=O.children[1],p=LN.querySelector('p');let stop=0;
    pressF=()=>{if(act||mute||st!=='talk')return;act=1;bC.disabled=bM.disabled=true;if(sp===0){stop=1;bC.classList.add('ok');brk&&brk()}else{bC.classList.add('no');flaw=false;chip('Talked over them','Wait for the breath','bad');AU.play('bad');mv(-4);hush(5,4);burst('ovr',3)}};
    O.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.c==='cut')pressF();else{mute=1;bM.disabled=bC.disabled=true;bM.classList.add('ok');AU.play('tick');hush(-16,0);burst('si',1)}};
    const full=(W[0].join(' ')+' '+W[1].join(' ')),say=async(ws)=>{const fk=P.pw>50&&ws.length>5&&Math.random()<.5?Math.floor(ws.length*.55):-1;for(let i=0;i<ws.length;i++){if(!alive()||stop)return;p.append((p.textContent?' ':'')+ws[i]);if(i%2===0)AU.play('type');if(i===fk){sp=.35;await wait(230);sp=1}await wait(pace*(.7+ws[i].length*.06))}};
    spk(1,full,(W[0].length+W[1].length)*pace/1000+win/1000,pk(['argue','point','lean','talk','shrug']));
    await say(W[0]);if(!alive())return;if(!act){sp=0;bC.classList.add('go');A.el.classList.add('br')}else sp=.5;p.textContent=p.textContent.replace(/[.,!?]?$/,'…');await wait(win);bC.classList.remove('go');A.el.classList.remove('br');if(!alive())return;
    if(!stop){sp=1;p.textContent=W[0].join(' ');await say(W[1])}if(!alive())return;pressF=null;
    let bonus=0;if(stop){cutN++;p.textContent=W[0].join(' ').replace(/[.,!?]?$/,' —');G3.ok&&G3.say('',.1);if(k==='truth'){mv(-3);chip('Cut them off','Chat wanted to hear that one','bad');burst('ovr',2);AU.play('bad')}else{bonus=1500;mv(3);hush(-2,9);chip('Clean cut','More time to answer','good');burst('cut',3);AU.play('slap')}G3.punch&&G3.punch(1.5)}
    mv(-(2.2+P.pw/32));
    // --- your answer ---
    const b=P.id==='mom'?'ow':BEST[k],hot=my>=65,pool=shuf(['rc','la','ro','ow','si'].filter(x=>x!==b));let op=[b].concat(pool.slice(0,3));if(hot||Math.random()<.22)op[3]='of';op=shuf(op);const tx={};op.forEach(x=>tx[x]=x===b&&ans?ans:pk(TAC[x][1].filter(t=>t!==last)));
    const rc=l.rc>0&&!used;O.className='lvO four';O.innerHTML=op.map(x=>`<button type="button" data-t="${x}" class="${x==='of'?'off':''}"><b>${TAC[x][0]}</b><small>${esc(tx[x])}</small></button>`).join('')+(rc?`<button type="button" data-t="pull" class="pull"><b>Pull a receipt</b><small>You have ${l.rc}. One per live.</small></button>`:'');
    lim=(10200-r*480+S.skill*12+bonus-(mute?900:0))*(hot?.82:1);t0=performance.now();st='ask';
    const pick=await new Promise(rs=>{pressF=()=>rs('time');O.onclick=e=>{const q=e.target.closest('[data-t]');if(q&&!q.disabled&&performance.now()-t0>180)rs(q.dataset.t)}});pressF=null;if(!alive())return;
    [...O.children].forEach(q=>{q.disabled=true;q.classList.add(q.dataset.t===pick?'on':'dim')});st='mine';
    const mx=Object.assign({},MX[k],P.mx&&P.id==='mom'?P.mx:{});if(P.mx&&P.id!=='mom')for(const q in P.mx)if(BEST[k]!==q)mx[q]=P.mx[q];
    const bst=b,T=pick==='time'?'si':pick,txt=pick==='pull'?pk(['I was going to be nice. Here. That\'s your message. Read it out loud.','I kept this one for a rainy day. It\'s raining. Look at the screen.','That\'s you. That\'s the date. That\'s you, asking me for money.']):pick==='time'?'(You opened your mouth. The timer won.)':tx[T];
    last=txt;bub(0,esc(txt));const d=cl(txt.length*46,1100,2600);spk(0,txt,d/1000,T==='of'?'argue':T==='la'?'laugh':T==='ow'?'nod':T==='si'?'look':T==='ro'?'point':'phone');AU.play(T==='of'?'impact':'pop');await wait(d);if(!alive())return;
    if(pick==='pull'){used=true;l.rc--;mv(20,.12);hush(-6,24);chip('Receipt','It was real. It was dated.','good');burst('up',6);react(1);await wait(1500);return}
    same=T===turn.l?same+1:0;turn.l=T;let g=mx[T];if(pick==='time')g=Math.min(g,-7);if(g>0){g*=(.82+S.skill/240)*(same?.62:1)*(1+Math.min(.16,best*.05))}else g*=.8+P.pw/190;if(o.easy&&g<0)g*=.6;
    if(T===bst&&pick!=='time'){best++;hush(-4,k==='bait'||k==='ramble'?17:11);mv(g);const y=pk(YES[P.id==='mom'?'truth':k]);chip(`+${Math.round(g)}`,same?`${y}. Same move twice, though`:y,'good');burst(T==='si'?'si':'up',5);react(1)}
    else if(T==='of'){flaw=false;hush(26,15);mv(g,.16);chip(`${Math.round(g)}`,P.id==='kid'?'You yelled at a ten-year-old':P.id==='mom'?'You raised your voice at your mother':'You lost it for a second','bad');burst('off',6);react(0);G3.shake&&G3.shake(.4)}
    else{const ok=g>=0;if(!ok)flaw=false;hush(ok?4:11,ok?4:0);mv(g);chip(`${ok?'+':''}${Math.round(g)}`,pick==='time'?'You froze. That counts as an answer':P.id==='mom'?'She\'s your mother. She\'s right':ok&&g>5?'It worked. Barely':WHY[k],ok?'':'bad');burst(ok?'mid':'dn',ok?2:4);if(!ok)react(0)}
    await wait(1750)}

  // --- something happens in the middle ---
  const ask=async(who,t,ops,sec,cls)=>{st='ask';lim=sec*1000;t0=performance.now();{const sh=/lvSh/.test(t);LN.className='lvL mo'+(sh?' sh':'');A.el.classList.toggle('shot',sh)}LN.innerHTML=`<small>${who}</small>${t}`;O.className='lvO '+(cls||'four');O.innerHTML=ops.map((q,i)=>`<button type="button" data-n="${i}"><b>${q[0]}</b>${q[1]?`<small>${q[1]}</small>`:''}</button>`).join('');const i=await new Promise(rs=>{pressF=()=>rs(-1);O.onclick=e=>{const q=e.target.closest('[data-n]');if(q&&performance.now()-t0>250)rs(+q.dataset.n)}});pressF=null;st='mine';A.el.classList.remove('shot');if(alive())[...O.children].forEach((q,n)=>{q.disabled=true;q.classList.add(n===i?'on':'dim')});return i};
  const out=async(d,t,s,k)=>{mv(d,.05);chip(`${d>0?'+':''}${d}`,s||'',d>=0?'good':'bad');bub(0,t);if(d<0)flaw=false;burst(d>=0?'up':'dn',4);react(d>=0);await wait(2100)};
  const mis=n=>{const a=[...n];let i=1+Math.floor(Math.random()*Math.max(1,a.length-2));for(let t=0;t<a.length&&(a[i]===a[i+1]||!a[i+1]||a[i]===' '||a[i+1]===' ');t++)i=(i+1)%a.length;if(a[i+1]){[a[i],a[i+1]]=[a[i+1],a[i]];return a.join('')}return n+n.slice(-1)};
  const MO_=[
   {c:()=>true,async f(){const fl=pk(['time','bat','name','date','','']),hr=fl==='time'?`${pk([2,3,11])}:${pk([64,71,87])} AM`:`${pk([2,3,11])}:${pk(['04','17','48'])} AM`,bt=fl==='bat'?pk(['104%','113%']):pk(['9%','41%','88%']),nm=fl==='name'&&S.stage.length>3?mis(S.stage):S.stage,real=!fl||(fl==='name'&&nm===S.stage),dt=fl==='date'?pk(['Feb 30','Sep 31','Jun 31']):pk(['Feb 21','Sep 9','Jun 14']);
     const h=`<p>${P.id==='mom'?'Mom':esc(P.n)} is holding a screenshot up to the camera. Real or fake?</p><div class="lvSh"><header><span>${hr}</span><span>${bt}</span></header><b>${esc(nm)}</b><em>${dt}</em><div>${pk(['pls can i open for u. i\'ll carry stuff','is it ok if i use ur flow. asking for me','do u think people can tell it\'s a rental','i cried at the car commercial again'])}</div><div class="r">${pk(['who is this','no','seek help','...'])}</div></div>`;
     const ops=[['Fake. Check the time.'],['Fake. Check the battery.'],['Fake. That\'s not my name.'],['Fake. That date isn\'t real.'],['It\'s real. So what.']],i=await ask('The screenshot',h,ops,13,'five');if(!alive())return;const right=real?4:['time','bat','name','date'].indexOf(fl);
     if(i===right)await out(real?13:17,real?'"Yeah, I sent that. I was going through it."':`"${['Read me the time on that. Slowly.','What kind of phone is that? The battery gives extra?','You spelled my name wrong, on the fake.','What month is that? Say it with your whole chest.'][right]}"`,real?'You owned it. It\'s dead now':'Caught it');
     else await out(-13,i===4?'"Okay, I sent it."':'"That\'s fake! Look at it!"',real?'It was real. Chat found it in nine seconds':`It was fake. ${['The time','The battery','The name','The date'][right]} was wrong`)}},
   {c:()=>S.rel.mom&&S.home==='mom'&&P.id!=='mom',async f(){burst('join',3);const i=await ask('Your door opens',`<p>Your mom is in the doorway with a laundry basket. <b>"Who are you yelling at?"</b></p>`,[['Introduce her','Give her the phone'],['Mom, not now','Whisper it'],['Keep going','Pretend she isn\'t there']],9,'three');if(!alive())return;if(i===0){relAdd('mom',4);await out(14,`Your mom, to ${esc(P.n)}: <b>"Does your mother know you talk like that? Give me her number."</b>`,'Unbeatable')}else if(i===1){relAdd('mom',-3);await out(-6,'"Mom. Mom. Please." She puts the basket down. She\'s staying.','They heard "Mom, please"')}else await out(-3,'She folds four towels in the background. She\'s in every clip.','She\'s in frame')}},
   {c:()=>S.rel.tre&&S.rel.tre.r>=30,async f(){const i=await ask('Tre wants to join',`<p>Tre is requesting to join. His message says <b>"LET ME AT EM."</b></p>`,[['Let him in','He means well'],['Decline','You\'ve got this']],8,'two');if(!alive())return;if(i===0){relAdd('tre',4);if(Math.random()<.42+S.rel.tre.r/260){hush(-8,14);await out(13,`Tre: <b>"I've known him since the closet studio. What have YOU ever carried up a flight of stairs?"</b>`,'Backup arrived')}else await out(-8,`Tre: <b>"And ANOTHER thing. The cops never even found the..."</b> You remove Tre from the live.`,'Tre said too much')}else await out(3,'You hit decline. He sends eleven question marks.','Handling it yourself')}},
   {c:()=>true,async f(){const g=Math.round(20+V*.02),i=await ask('Somebody sent a gift',`<p><b>${esc(pk(WHO))}</b> sent <b>${usd(g)}</b>. The message says: "say something nice about them."</p>`,[['Say something nice','And mean it'],['Say something "nice"','And don\'t'],['Keep the money, move on']],9,'three');if(!alive())return;if(i>=0){S.money+=g;l.gift=(l.gift||0)+g}if(i===0){hush(-14,12);await out(9,pk(['"Honestly? Good lighting. You take care of your plants. I noticed that."','"You showed up. Most people just comment. I respect that."']),'They didn\'t know what to do with that')}else if(i===1){const w=Math.random()<.4+S.skill/200;await out(w?11:-5,w?'"You have a great face for audio."':'"You have... a face." You had more. It left.',w?'Backhand. Clean':'You lost the end of it')}else await out(-4,'You took the money and changed the subject. Chat typed "$$$" for a minute straight.','Noted by everyone')}},
   {c:()=>true,async f(){const i=await ask('Your stream froze',`<p>You're frozen. One eye is closed, mouth open, forehead shining. It's already somebody's profile picture.</p>`,[['Hold the face','Unfreeze and don\'t move'],['Restart the app','Eleven seconds of nothing'],['Blame them']],8,'three');if(!alive())return;if(i===0)await out(12,'The stream came back and you hadn\'t moved. Nobody could tell. It went on for forty seconds.','They\'re crying');else if(i===1){hush(-12,-4);await out(-3,'You came back. They\'d been talking the whole time.','You lost the floor')}else await out(-7,'"They hacked my wifi." You said that. To people.','No they didn\'t')}},
   {c:()=>m>30,async f(){const p=m,i=await ask('The poll',`<p>You could ask chat, right now, live, who's winning. No take-backs.</p>`,[['Put the poll up',p>58?'It feels good':p<45?'It feels bad':'Could go either way'],['Don\'t ask','Never ask']],8,'two');if(!alive())return;if(i===0){const y=cl(Math.round(p+rnd(-7,7)),3,97);if(y>=50){hush(-6,12);await out(10,`Poll: <b>${y}%</b> you, ${100-y}% ${esc(P.n)}. You read it out loud twice.`,'It\'s official')}else{await out(-10,`Poll: ${y}% you, <b>${100-y}%</b> ${esc(P.n)}. You can't take a poll down.`,'You asked')}}else await out(2,'You looked at the button for a while. You left it alone.','Growth')}}];

  // --- the last word: put the sentence together before they hang up ---
  async function lastWord(){st='ask';const s=P.id==='mom'?CLMOM:pk(CLOSE),W=s.split(' ');let i=0,bad=0;LN.className='lvL lw';LN.innerHTML=`<small>Last word · tap it in order</small><p id="lvLw"></p>`;const pr=()=>Q('#lvLw').innerHTML=W.map((w,n)=>n<i?`<span>${esc(w)}</span>`:`<u>${n===0&&i===0?esc(w):'&nbsp;'.repeat(Math.max(2,w.length))}</u>`).join(' ');pr();
    O.className='lvO words';let ord=shuf(W.map((w,n)=>n));O.innerHTML=ord.map(n=>`<button type="button" data-w="${n}">${esc(W[n])}</button>`).join('');lim=(9500+W.length*550+S.skill*20);t0=performance.now();burst('join',2);AU.play('riser');look(0);
    const ok=await new Promise(rs=>{pressF=()=>rs(false);O.onclick=null;O.onpointerdown=e=>{const b=e.target.closest('[data-w]');if(!b||b.disabled)return;e.preventDefault();const w=W[+b.dataset.w];if(w===W[i]){b.disabled=true;b.classList.add('ok');i++;AU.play('tap');pr();if(i>=W.length)rs(true)}else{bad++;t0-=900;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');AU.play('bad')}};O.onclick=e=>{if(e.detail===0)O.onpointerdown(e)}});
    pressF=null;O.onpointerdown=null;if(!alive())return;st='mine';const fr=cl(1-(performance.now()-t0)/lim,0,1);if(ok){const g=Math.max(5,Math.round(9+fr*9-bad*3));spk(0,s.toLowerCase(),2.2,'point');LN.className='lvL me';mv(g,.1);chip(`+${g}`,bad?'You stumbled, but you got there':'Not one stutter','good');burst('up',7);react(1)}else{flaw=false;mv(-9);chip('-9',`You had it. "${esc(s.toLowerCase())}." You had it.`,'bad');burst('dn',5);react(0)}await wait(2300)}

  async function end(h){if(ended)return;ended=true;how=h;st='';clearTimeout(tmr);skipF=null;pressF=null;const w=h==='them'||(h==='done'&&m>50);O.innerHTML='';O.className='lvO';
    const T={them:['THEY HUNG UP','Their side went black mid-sentence.'],crash:['YOU CRASHED OUT','The phone is face down. It\'s still live.'],left:['YOU HUNG UP','Chat stayed and talked about you.']}[h]||(P.id==='mom'?(w?['SHE\'S PROUD OF YOU','She still can\'t find the button.']:['SHE SAID WHAT SHE SAID','And she was right.']):w?[flaw?'NOT ONE SLIP':'YOU TOOK THAT','']:['THEY TOOK THAT','']);
    LN.className='lvL fin';LN.innerHTML=`<p>${T[0]}</p><small>${T[1]||`${Math.round(m)}% of chat was with you`}</small>`;AU.play(w?'crowd':h==='crash'?'glitch':'bad');if(G3.ok){look(w?-1:1);try{G3.say('',.1);G3.act(w?'p':0,w?'celebrate':'laugh');if(h==='crash')G3.shake(.6)}catch(e){}}burst(w?'up':h==='crash'?'off':'dn',7);
    await new Promise(r=>setTimeout(r,2400));if(!A.over)A.close(1);res({id:P.id,P,win:w,how:h,m:Math.round(m),v:V,flaw:flaw&&w,cut:cutN,best})}
  const over=()=>{if(ended)return true;if(my>=100){end('crash');return true}if(th>=100){end('them');return true}return false};

  (async()=>{st='ring';look(0);bars();LN.className='lvL ring';LN.innerHTML=`<p>${esc(P.n)}</p><small>wants to go live with you</small>`;AU.play('notify');burst('join',4);await wait(o.fast?700:1700);if(!alive())return;bub(1,esc(P.hi));spk(1,P.hi,1.5,'wave');
    if(!l.n){O.className='lvO how';O.innerHTML=`<div><b>Read what they said.</b><p>A lie needs <b>proof</b>. Bait needs a <b>laugh</b>. A joke needs a <b>better one</b>. If it's true, <b>own it</b>. If they're rambling, <b>let them</b>.</p><p>The bars by the names are tempers. Whoever hits the top loses it, on camera.</p></div><button type="button" class="cta" data-g="1">Got it</button>`;await new Promise(r=>{O.onclick=e=>{if(e.target.closest('[data-g]'))r()}})}else await wait(1500);l.n++;
    const mo=shuf(MO_.filter(q=>{try{return q.c()}catch(e){return false}}));for(let r=0;r<N;r++){if(!alive())return;if(r===2||r===4){const q=mo.shift();if(q&&(r===2||Math.random()<.6)){await q.f();if(over()||!alive())return}}await turn(r);if(over()||!alive())return}
    await lastWord();if(over()||!alive())return;end('done')})();
})}

// =====================================================================
// AFTER THE CALL
// =====================================================================
async function go(id,o){o=o||{};if(!S||S.dead||S.jail>0)return null;const l=lv(),r=await argue(id,o);if(!S)return r;const P=r.P,again=l.m===S.months?++l.mn:(l.mn=1),k=again>2?.35:again>1?.6:1;l.m=S.months;l.cd[id]=S.months+(id==='troll'?0:2);l.last={id,win:r.win,n:P.n,m:S.months};ach('lv_first');
  const gift=Math.round(r.v*(r.win?.05:.018)*k);let f=0,t='',tag='Live';S.money+=gift;
  if(r.how==='crash'){l.l++;l.st=0;l.ban=S.months+1;f=-Math.round(S.fans*.015);add('fans',f);add('rep',-7);add('clout',8);add('hype',14);add('heat',6);add('mood',-14);window.cancelAdd&&cancelAdd(P.id==='kid'||P.id==='mom'?18:11);ach('lv_crash');if(S.rel.mom&&P.id==='mom')relAdd('mom',-14)}
  else if(r.win){l.w++;l.st++;f=Math.round((25+r.v*(r.flaw?.17:.13))*k);if(P.id!=='kid')add('rep',Math.max(1,Math.round((P.pw>55?4:2)*k)));add('fans',f);add('clout',Math.round((4+P.pw/25)*k));add('hype',Math.round(9*k));add('mood',8);if(P.rv){relAdd(P.id,-9);P.rv.fans=Math.max(500,Math.round(P.rv.fans*.975))}if(r.how==='them')ach('lv_them');if(r.flaw)ach('lv_clean');if(l.w>=5)ach('lv_five');if(P.id==='mom'){relAdd('mom',12);ach('lv_mom')}if(P.id==='cap'&&S.thug){S.thug.sus=Math.max(0,S.thug.sus-25);S.thug.fraud=Math.max(0,S.thug.fraud-2)}}
  else{l.l++;l.st=0;f=Math.round((8+r.v*.04)*k);add('fans',f);if(P.id==='mom'){relAdd('mom',6);add('mood',2)}else{add('rep',-(r.how==='left'?4:3));add('mood',-6)}add('clout',Math.round(3*k));add('hype',5);if(P.rv)relAdd(P.id,-4)}
  if(window.DID)DID('argue',{win:r.win,id,m:r.m});render();save();
  const c={P,r,lk:P.look};await runCine(r.how==='crash'?'lv_crash':r.win?'lv_win':'lv_lose',c);
  const stat=`<p>${fmt(r.v)} watching at the peak. ${f<0?`<b>${fmt(-f)}</b> people unfollowed.`:`<b>+${fmt(f)}</b> fans`}${f<0?'':gift>0?` and <b>${usd(gift)}</b> in gifts.`:'.'}</p>`,nm=esc(P.n);
  let ch,fn;const back=[];
  if(r.how==='crash'){t=pk([`<p>You called ${nm} something that isn't a word. It's a word now.</p>`,'<p>You threw a slipper at the camera. It was a good throw.</p>','<p>For eleven seconds it was just the ceiling fan and your voice.</p>'])+stat+'<p>The app took live away from you for a month.</p>';
    ch=[['Post the apology','Grey hoodie, no music'],['Put the quote on a shirt','Money now, looks later'],['Say nothing. Go outside','It passes']];
    fn=[()=>{window.cancelAdd&&cancelAdd(-12);add('rep',2);return ['lv_sorry','You said "I take accountability" and you nearly said it like a person. It helped.']},()=>{const q=Math.round(900+S.fans*.05);S.money+=q;add('clout',5);add('rep',-3);return [null,`Sold out in a weekend. ${usd(q)}. Your mom asked what it means.`]},()=>{add('mood',9);add('heat',-6);return [null,'You left the phone in a drawer for four days. It was still going when you got back, but it was quieter.']}]}
  else if(r.win){t=P.id==='kid'?'<p>You beat a ten-year-old. There\'s a trophy for that somewhere, and nobody wants it.</p>'+stat:P.id==='mom'?'<p>You did the only thing that works. You listened.</p>'+stat:`<p>${r.how==='them'?`${nm} threw the headset and left. The empty chair got its own fan page.`:r.flaw?'You never raised your voice. People are studying it.':'You walked away with the room.'}</p>`+stat;
    ch=[['Post the clip','More fans. They\'ll see it'],P.rv?['Text them "good talk"','Respect goes up']:['Log off like nothing happened','Rep up'],['Turn it into a hook','Straight to the studio']];
    fn=[()=>{const q=Math.round(20+r.v*.06*k);add('fans',q);add('hype',6);if(P.rv)relAdd(P.id,-8);return [null,`The clip did more than the live. +${fmt(q)} fans.`]},()=>{if(P.rv){relAdd(P.id,20);add('rep',3);return [null,`${nm} answered "lol. next time." It's the closest thing to a compliment they've got.`]}add('rep',3);add('mood',5);return [null,'No caption, no lap around the block. People noticed.']},()=>{const g=makeSong({t:pk(['HANG UP','LAST WORD','CLEAN CUT','WHO ASKED','MIC ON'])});g.q=clamp(g.q+(r.flaw?9:5),5,99);return [null,`You were still talking when you hit record. "${g.t}" is in the vault. Grade ${grade(g.q)}.`]}]}
  else{t=(P.id==='mom'?'<p>You tried to win an argument against the person who taught you how to talk.</p>':r.how==='left'?'<p>You hung up. The live kept going without you, and it did better.</p>':`<p>${nm} got the last word. It's a sound now. People are dancing to it.</p>`)+stat;
    ch=[['Take the L, publicly','Rep comes back'],['Say your phone died','Somebody might believe you'],['Dig up something for next time','+1 receipt. Costs you sleep']];
    fn=[()=>{add('rep',4);add('clout',2);return [null,'"I lost that. I had a whole thing about their chair and I forgot it." Honestly? It helped.']},()=>{if(chance(.4)){add('rep',2);return [null,'Half of them bought it. Your phone was at 80% in the reflection.']}add('rep',-2);add('clout',3);return [null,'Somebody zoomed in on your lamp. The phone was plugged in.']},()=>{l.rc=Math.min(5,l.rc+1);add('mood',-3);return [null,'You were up till four in somebody\'s tagged photos. You found one. You\'re not proud of it.']}]}
  const i=await popup({tag,title:r.how==='crash'?'You crashed out':r.win?`You vs. ${nm}`:`${nm} vs. you`,text:t,choices:ch,sfx:r.win?'level':'bad'}),[cn,msg]=fn[i]();log(`Argued with <b>${nm}</b> on live and ${r.how==='crash'?'crashed out':r.win?'won':'lost'}. ${f>=0?`+${fmt(f)} fans.`:''}`,r.win?'good':'bad');render();
  if(cn)await runCine(cn,c);await popup({tag,title:'After the live',text:msg,choices:['Continue'],sfx:'tab'});l.q=null;render();save();return r}

// ---------- short scenes that follow ----------
const wd=()=>{const h=document.getElementById('cnHost'),q=h&&h.clientHeight?h.clientWidth/h.clientHeight:innerWidth/innerHeight;return Math.max(1.9,Math.min(3.7,.79/(.466*q)))};
if(G3.ok){
 CINE.lv_win=(s,c)=>{const P=c.P||getOpp('troll');return {scene:'duolive',opts:{l:myRoom(),r:P.room,rc:P.rc,label:'LIVE · replay',npcs:[{look:P.look,mode:'talk',p:[.56,0,0],ry:-.24,s:P.s}]},music:'nite',fx:'vhs',shots:()=>[
  {a:[0,1.5,wd()*1.15],b:[0,1.5,wd()],la:[0,1.42-(wd()>2.6?.12:0),0],d:2.5,line:'By midnight the clip has nine different titles.',sfx:'whoosh'},
  {a:[.8,1.56,1.3],b:[.62,1.58,.95],la:[.56,1.52,0],d:2.3,line:P.id==='mom'?'Mom: "Did we win? What did we win?"':`${P.n}: "I\'m not even mad. Turn it off. TURN IT OFF."`,on:()=>{G3.mood(0,'angry');G3.act(0,'refuse')}},
  {a:[-.8,1.56,1.3],b:[-.6,1.6,.9],la:[-.56,1.55,0],d:2.5,line:'You put the phone down and finish your cereal.',sfx:'level',on:()=>{G3.mood('p','cocky');G3.act('p','dust')}}]}};
 CINE.lv_lose=(s,c)=>{const P=c.P||getOpp('troll');return {scene:'duolive',opts:{l:myRoom(),r:P.room,rc:P.rc,label:'LIVE · replay',npcs:[{look:P.look,mode:'talk',p:[.56,0,0],ry:-.24,s:P.s}]},music:null,fx:'mono',shots:()=>[
  {a:[.9,1.5,1.5],b:[.6,1.56,1],la:[.56,1.5,0],d:2.4,line:P.id==='mom'?'Mom: "And put a coat on."':`${P.n}: "Anyway. Link in my bio."`,sfx:'crowd',on:()=>{G3.act(0,'laugh')}},
  {a:[-.4,1.58,1.2],b:[-.52,1.6,.8],la:[-.56,1.55,0],d:2.6,line:'You think of the perfect thing to say. The live ended four minutes ago.',on:()=>{G3.mood('p','sad');G3.act('p','facepalm')}},
  {a:[-.5,1.9,1.9],b:[-.4,2.05,2.5],la:[-.5,1.2,0],d:2.2,line:'You say it anyway. To the lamp.',sfx:'flat'}]}};
 CINE.lv_crash=()=>{const [sc,o]=homeScene();return {scene:sc,opts:Object.assign({},o,{label:'Still live',pm:'idle'}),music:null,fx:'red',shots:m=>{const P=m.P;return [
  {a:[P[0]+.5,P[1]+1.6,P[2]+1.4],b:[P[0]+.1,P[1]+1.62,P[2]+.8],la:[P[0],P[1]+1.55,P[2]],d:2.4,line:'"TURN IT OFF? NO. NO. YOU TURN IT OFF!"',sfx:'impact',on:()=>{G3.mood('p','angry');G3.act('p','argue');G3.shake(.5)}},
  {a:[P[0]-.9,P[1]+.3,P[2]+1.6],b:[P[0]-.7,P[1]+.25,P[2]+1.3],la:[P[0],P[1]+1.4,P[2]],d:2.5,line:'The phone is on the floor. Forty thousand people are looking up at your chin.',sfx:'glitch',flash:1},
  {a:[P[0]+1.2,P[1]+1.7,P[2]+2.4],b:[P[0]+1.4,P[1]+1.9,P[2]+3],la:[P[0],P[1]+1,P[2]],d:2.8,line:'Then it\'s quiet. Then the phone laughs. It\'s still on.',sfx:'flat',on:()=>{G3.mood('p','tired');G3.act('p','facepalm')}}]}}};
 CINE.lv_sorry=()=>{const [sc,o]=homeScene();return {scene:sc,opts:Object.assign({},o,{label:'Take 14',pm:'talk',fit:{top:'hoodie',topCol:'#8a8a88',hat:'none',eyes:'none'}}),music:'calm',fx:'mono',shots:m=>{const P=m.P,ry=m.ry||0,sd=sc==='studio'?.95:0,f=(d,x,y)=>[P[0]+Math.sin(ry)*d+Math.cos(ry)*x,P[1]+y,P[2]+Math.cos(ry)*d-Math.sin(ry)*x];return [
  {a:f(1.4,sd,1.5),b:f(1.15,sd,1.5),la:f(0,0,1.45),d:2.8,line:'"So. I\'ve been doing a lot of listening."',sfx:'click',on:()=>G3.act('p','nod')},
  {a:f(1.0,sd+.2,1.55),b:f(.85,sd+.05,1.58),la:f(0,0,1.55),d:2.6,line:'You do the sigh. You practiced the sigh.',on:()=>{G3.mood('p','sad');G3.act('p','scratch')}},
  {a:f(1.9,-.6,1.6),b:f(2.2,-.8,1.7),la:f(0,0,1.2),d:2.4,line:'"Was that good? Is it off? Did you get the sigh?"',sfx:'tab'}]}}};
}

// =====================================================================
// WHERE YOU START ONE
// =====================================================================
const locked=()=>S.jail>0?'No phone in here.':lv().ban>0&&S.months<=lv().ban?`The app took live away from you until next month`:0;
function open(){if(!S||S.dead)return;const lk=locked();if(lk)return toast(lk);const l=lv(),L=oppList(),e=1;
  const rows=[{sec:'Whoever\'s up'},{t:'Let anybody in',d:'First person to press the button. Bigger crowd, no warning.',e,fn:()=>{const id=pk(L.filter(o=>(l.cd[o.id]||0)<=S.months&&o.id!=='mom')||L).id;enqueue(()=>go(id,{big:1.25}))}},{sec:'Pick somebody'}];
  L.forEach(o=>{const cd=(l.cd[o.id]||0)-S.months;rows.push({t:esc(o.n),d:`${esc(o.who)}<br>${['Easy','Tricky','Sharp','Dangerous'][o.id==='mom'?3:o.pw<34?0:o.pw<52?1:o.pw<66?2:3]}`,e,lock:cd>0?`Not talking to you for ${cd} month${cd>1?'s':''}`:0,fn:()=>{enqueue(()=>go(o.id))}})});
  rows.push({sec:'Get ready'},{t:'Dig for receipts',d:l.rc>=5?'You have five. That\'s a folder.':`Old posts, tagged photos, a cousin who talks. You have ${l.rc}. A receipt is a sure thing, once per live.`,e,lock:l.rc>=5?'Your folder is full':0,fn:dig});
  list('Argue live',rows,`<p class="desc">Split screen, six rounds, one chat to win. ${l.w||l.l?`You\'re <b>${l.w} and ${l.l}</b>${l.st>1?`, ${l.st} in a row`:''}.`:'You\'ve never done this. It shows. It\'s fine.'}</p>`)}
function dig(){const l=lv();if(chance(.78)){l.rc=Math.min(5,l.rc+1);add('mood',-1);result('Receipts',pk(['Page 41 of somebody\'s old account. There it is.','A cousin sent it for a shoutout. He wants it in writing.','It was public the whole time. Nobody ever scrolls that far.','You found a video. There\'s a karaoke machine. There\'s crying.'])+` You have <b>${l.rc}</b> now.`,'Live','good')}else{add('mood',-4);add('clout',1);result('Receipts','Five hours of looking and the worst thing you found was one of your own. You untagged yourself.','Live','bad')}}
window.LIVE={look:id=>{const o=X.find(q=>q.id===id);return o&&(o.look||LK({}))},open,go,argue,st:lv,opps:oppList,start(id,o){enqueue(()=>go(id,o))},locked,row:()=>{const lk=locked();return {t:'Argue on live',d:S.onlive&&(S.onlive.w||S.onlive.l)?`Split screen, one chat to win. You\'re ${S.onlive.w} and ${S.onlive.l}.`:'Split screen with somebody who can\'t stand you. Win the chat.',e:1,defer:1,keep:1,lock:lk,fn:open}}};
})();
