// UNDAGROUND · v9.6 — love and family. Dating with real choices (three matches, each with something they
// bring to your life), relationship milestones and romance events, starting a family (pregnancy, adoption
// or a surrogate), kids who grow up with their own talent, and when a run ends you can carry on as one of
// your kids. Every name, place and line here is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const LK=o=>Object.assign({},DEFLOOK,o||{});
const R=window.REQ;
const C=(id,o)=>{CINE[id]=mkScene(o)};
Object.assign(ACH,{v96_love:'Found someone',v96_family:'Full house',v96_grad:'Proud parent',gen2:'Second generation',gen3:'Dynasty'});

// ---------- state ----------
const F=()=>{if(!S.fam)S.fam={trying:0,due:0,kind:null,never:0,leaving:0};return S.fam};
const PT=()=>S.rel.partner;
const pn=()=>PT()?PT().n.split(' ')[0]:'';
const pLook=()=>PT()&&window.lookOf?lookOf('partner'):LK({});
const kAge=k=>Math.max(0,Math.floor((S.months-k.born)/12)+(k.age0||0));
const kSc=a=>a<2?.4:a<6?.5:a<11?.62:a<14?.76:a<17?.9:1;
const kidsIn=(a,b,f)=>(S.kids||[]).filter(k=>{const x=kAge(k);return x>=a&&x<=b&&(!f||f(k))});
const kNpc=(k,mode,p)=>Object.assign({look:window.lookOf?lookOf(k.id):LK(k.look),mode:mode||'idle',s:kSc(kAge(k))},p?{p}:{});
const kOf=c=>c&&c.k;
const NURSE=LK({body:'f',skin:'#a87c5a',hair:'bob',hairCol:'#1a1210',top:'hoodie',topCol:'#3a7a6a',bottom:'sweats',botCol:'#3a7a6a',shoes:'runner',shoeCol:'#eee'});
const SOCIAL=LK({skin:'#d8b08c',hair:'short',hairCol:'#5a4030',top:'blazer',topCol:'#5a4a3a',bottom:'slim',botCol:'#333',shoes:'boots',shoeCol:'#222',eyes:'rimless'});
const PRINC=LK({skin:'#c49a78',hair:'short',hairCol:'#888',top:'blazer',topCol:'#2a3448',bottom:'slim',botCol:'#2a3448',shoes:'boots',shoeCol:'#111'});
const PHOTOG=LK({skin:'#e0b28c',hair:'buzz',top:'hoodie',topCol:'#333',bottom:'cargo',botCol:'#222',hat:'beanie',hatCol:'#111',shoes:'runner'});
const STREAMER=LK({skin:'#e0b28c',hair:'curtain',hairCol:'#e46aa8',top:'hoodie',topCol:'#6a2be0',bottom:'sweats',botCol:'#222',shoes:'runner',shoeCol:'#fff'});

// ---------- who you date ----------
// [label, what they bring, look tweaks]
const TR={
 muse:['Painter','Your songs come out a little better while you\'re together.',{topCol:'#46566e',hairCol:'#b0001a'}],
 nurse:['ER nurse','Health +2 every month.',{topCol:'#3a7a6a'}],
 model:['Model','Clout +1 every month.',{neck:'choker',topCol:'#0b0b0c'}],
 prod:['Producer','Your beat skill grows while you\'re together.',{hat:'beanie',hatCol:'#111'}],
 infl:['Influencer','More fans every month. Drama finds you faster.',{topCol:'#e46aa8'}],
 home:['From the block','Mood +3 every month. Never drifts away.',{topCol:'#e8e6e0'}],
 law:['Law student','Rep +1 and heat down every month.',{eyes:'rimless',topCol:'#1a1d26'}],
 rap:['Rapper','Your flow grows. Clout +1 every month.',{neck:'silver'}]
};
const LOVEN=['Nia','Sky','Jade','Rio','Mila','Ava','Raven','Luna','Kenji','Andre','Dani','Remy','Imani','Sol','Marisol','Theo','Zara','Malik','Noor','Cass','Iris','Jules','Selena','Omar','Kira','Dom'];
function mkCand(used){
  const f=Math.random()<.55;let n;do{n=pk(LOVEN)}while(used.includes(n));used.push(n);
  let tr;do{tr=pk(Object.keys(TR))}while(used.includes('t:'+tr));used.push('t:'+tr);
  const look={body:f?'f':'m',skin:pk(SKINS),hair:pk(f?['long','bob','braids','pigtails']:['twists','curtain','buzz','dreads']),hairCol:pk(['#0d0b0a','#2b1a10','#e8e1c9','#b0001a','#e46aa8']),
    top:pk(f?['crop','corset','leather']:['leather','hoodie','longtee']),topCol:pk(['#0b0b0c','#e8e6e0','#5d0a12']),bottom:pk(f?['skirt','flare','stack']:['flare','stack','cargo']),botCol:'#0b0b0c',
    shoes:pk(['platform','boots']),shoeCol:'#0b0b0c',neck:pk(['silver','choker','none']),face:'none'};
  Object.assign(look,TR[tr][2]);
  return {n,tr,look,age:S.age<18?S.age:clamp(S.age+ri(-3,4),18,99)}}
function datePick(src){enqueue(async()=>{
  if(PT()){toast('You\'re in a relationship.');return}
  const used=[],cs=[0,1,2].map(()=>mkCand(used));
  const head={app:['Three new matches','They all swiped right on you. Pick one to meet.'],friend:['Tre knows somebody','"Trust me on this one." He sent three names.'],dm:['Your DMs','Three people you actually want to answer.']}[src]||['Someone new',''];
  const i=await popup({tag:'Love',title:head[0],text:head[1],choices:cs.map(c=>[`${c.n}, ${c.age} · ${TR[c.tr][0]}`,TR[c.tr][1]]).concat(['Nobody right now'])});
  if(i>=cs.length)return;const c=cs[i];
  await runCine('v96_date',c);
  const ok=chance(clamp(.45+S.mood/400+drip()/400+S.clout/600+(src==='friend'?.12:0),.3,.9));
  if(ok){S.rel.partner={n:c.n,role:'Partner · '+TR[c.tr][0],r:50,look:c.look,tr:c.tr,since:S.months,st:'dating'};ach('v96_love');add('mood',10);
    log(`You and <b>${esc(c.n)}</b> are seeing each other.`,'good');
    await popup({tag:'Love',title:`You and ${c.n}`,text:`Dinner turned into a walk. The walk turned into 4 AM. You're seeing each other now.<br><small>${TR[c.tr][1]}</small>`,choices:['Continue'],sfx:'good'})}
  else{add('mood',-4);await popup({tag:'Love',title:'No spark',text:`${esc(c.n)} was nice. ${pk(['They checked their phone eleven times.','They asked if you could get them on a song.','You talked about yourself for an hour. You know you did.','They said you seem "busy". You are.'])}`,choices:['Continue'],sfx:'bad'})}
  render();save()})}

window.LOVE={mkCand,TR,start(c){S.rel.partner={n:c.n,role:'Partner · '+TR[c.tr][0],r:50,look:c.look,tr:c.tr,since:S.months,st:'dating'};ach('v96_love');add('mood',10);log(`You and <b>${esc(c.n)}</b> are seeing each other.`,'good')}};
function breakUp(msg){const p=PT();if(!p)return msg;const f=F();let extra='';
  S.flags.exN=p.n;f.exLook=p.look;f.exTr=p.tr;f.lastP=null;
  if(S.married){const loss=Math.round(Math.max(0,S.money)*(S.married.prenup?.1:.5));S.money-=loss;S.married=null;extra=` The divorce cost you ${usd(loss)}.`}
  delete S.rel.partner;S.flags.together=0;f.trying=0;f.leaving=0;add('mood',-12);return msg+extra}
function proposeNow(){const rows=[];try{window.personExtra('partner',PT(),rows)}catch(e){}const r=rows.find(x=>x&&x.t==='Propose');if(r)r.fn()}
function startFamily(){const f=F(),p=PT();if(!p)return;const me=S.look.body,them=pLook().body||'f';
  if(me!==them){f.trying=1;log(`You and ${esc(pn())} are trying for a baby.`,'good');toast('Trying for a baby','Family');return}
  enqueue(async()=>{
    const i=await popup({tag:'Family',title:'Growing the family',text:`You and ${esc(pn())} want a kid. There's more than one way to get there.`,
      choices:[{t:'Adopt',sub:S.money>=20000?'$20,000 · a few months':'Needs $20,000',lock:S.money<20000?1:0},{t:'Work with a surrogate',sub:S.money>=60000?'$60,000 · about ten months':'Needs $60,000',lock:S.money<60000?1:0},'Not yet']});
    if(i===0){S.money-=20000;f.due=S.months+5;f.kind='adopt';f.par=p.n;f.parF=them==='f';log('You started the adoption process.','good')}
    else if(i===1){S.money-=60000;f.due=S.months+10;f.kind='surro';f.par=p.n;f.parF=them==='f';log('You found a surrogate. Ten months to go.','good')}
    render();save()})}

// ---------- kids ----------
const KN=['Nova','Zion','Saint','Legend','Kai','Ivy','Onyx','Rain','Jett','Lux','Amara','Sage','Indigo','Rome','Blue','Ezra','Noa','Cairo','Juno','Wren','Milan','Ares','Sol','Echo'];
const pk3=()=>{const have=(S.kids||[]).map(k=>k.n),out=[];while(out.length<3){const n=pk(KN);if(!have.includes(n)&&!out.includes(n))out.push(n)}return out};
function normKid(k){if(k.tal==null)k.tal=ri(5,30);if(k.smart==null)k.smart=ri(25,55);if(!k.look&&window.lookOf)lookOf(k.id)}
function newKid(name,age0,par,parF){
  let i=S.kids.length;while(S.rel['kid'+i]||S.kids.some(k=>k.id==='kid'+i))i++;const id='kid'+i;
  const p=PT(),pl=p?pLook():null,me=S.look;
  const look={body:pk(['m','f']),skin:age0?pk(SKINS):pk([me.skin,pl?pl.skin:me.skin]),hair:pk(['twists','pigtails','buzz','bob','sponge']),hairCol:pk([me.hairCol||'#0d0b0a',pl&&pl.hairCol||'#0d0b0a']),
    top:'hoodie',topCol:pk(['#b0001a','#e8e6e0','#1d2a44']),bottom:'sweats',botCol:'#3a3a3d',shoes:'runner',shoeCol:'#e8e6e0'};
  const k={id,n:name,born:S.months,age0:age0||0,look,tal:ri(10,35)+(S.skill>60?8:0),smart:ri(30,60),par:par||(p?p.n:null),parF:parF!=null?parF:(pl?pl.body==='f':null)};
  S.kids.push(k);S.rel[id]={n:`${name} (your kid)`,role:`Child · ${age0||0}`,r:75};ach('parent');if(S.kids.length>=3)ach('v96_family');return k}

// ---------- cinematics: love ----------
const pN=m=>({look:pLook(),mode:m||'talk'});
C('v96_date',{scene:'dinner',opts:(s,c)=>({label:'First date',npcs:[{look:LK(c.look),mode:'sittalk'}]}),music:'calm',
  lines:(s,c)=>['A corner table. You got there early. You never get anywhere early.',`${c.n}: "${pk(['So do I call you by your rap name or your real name?','I googled you. Don\'t worry, I only watched four videos.','My friends dared me to swipe on you. I\'m glad they did.'])}"`,'You stop checking your phone.',`${c.n}: "${pk(['Okay. You\'re funnier than your songs.','Order the dessert. I\'ll steal half.','Same time next week?'])}"`]});
C('v96_anniv',{scene:'dinner',opts:s=>({label:'Anniversary',npcs:[pN('sittalk')]}),music:'calm',lines:s=>['Same table as the first date. They remembered. You remembered too, barely.',`${pn()}: "Another year of putting up with you."`,'You catch yourself staring.',`${pn()}: "What? Eat."`]});
C('v96_jealous',{scene:'bedroom',opts:s=>({label:'2 AM',npcs:[pN('talk')]}),music:null,lines:s=>['A fan posted a video of you two at a party. Somebody zoomed in on your hand.',`${pn()}: "Who is that? And why are they touching your arm?"`,'"That\'s a fan. I don\'t even know their name."',`${pn()}: "Then why are you smiling like that?"`]});
C('v96_family',{scene:'dinner',opts:s=>({label:`${esc(pn())}'s family dinner`,npcs:[pN('sittalk'),{look:LK({skin:pLook().skin,hair:'short',hairCol:'#888',top:'blazer',topCol:'#3a3f4a',bottom:'slim',botCol:'#222',eyes:'rimless'}),mode:'sittalk'}]}),music:'calm',
  lines:s=>['A long table. Six relatives. Every one of them has looked you up.',`${pn()}'s dad: "So. Rapping. Is that a full-time job?"`,`${pn()} squeezes your hand under the table.`,`${pn()}'s dad: "Go on. Tell us about it."`]});
C('v96_ex',{scene:'street',opts:s=>({label:'Outside the venue',npcs:[{look:LK(F().exLook||{skin:pk(SKINS)}),mode:'talk'}]}),music:'calm',lines:s=>['You know that walk before you see the face.',`${esc(s.flags.exN||'Your ex')}: "Hey. I didn\'t think you\'d actually stop."`,'You stopped.',`${esc(s.flags.exN||'Your ex')}: "Can we talk? Five minutes."`]});
C('v96_paps',{scene:'street',opts:s=>({label:'Leaving dinner',npcs:[pN('walk'),{look:PHOTOG,mode:'pose'}]}),music:'nite',lines:s=>['Flashes from behind a parked car. Then from across the street.','Photographer: "Over here! Over here! Is it serious?"',`${pn()} grabs your hand.`,'Photographer: "Give us one smile!"']});
C('v96_tour',{scene:'street',opts:s=>({label:'Tour bus · 6 AM',npcs:[pN('talk')]}),music:'calm',lines:s=>['The bus leaves in an hour. Thirty-one cities.',`${pn()}: "Three months? We\'ve never done three days."`,'You don\'t have a good answer.',`${pn()}: "So what are we doing?"`]});
C('v96_caught',{scene:'bedroom',opts:s=>({label:'Your phone is on the bed',npcs:[pN('thumbsdown')]}),music:null,lines:s=>['Your phone is face up on the bed. You didn\'t leave it that way.',`${pn()}: "Don\'t. Don\'t say anything yet."`,'The screen is still lit.',`${pn()}: "How long?"`]});
C('v96_hint',{scene:'dinner',opts:s=>({label:'Your favorite spot',npcs:[pN('sittalk')]}),music:'calm',lines:s=>['Dessert. A candle. A couple at the next table just got engaged.',`${pn()}: "That\'s cute. Isn\'t that cute?"`,'They are looking at you very, very directly.',`${pn()}: "Just saying. It\'s cute."`]});
C('v96_kidtalk',{scene:'bedroom',opts:s=>({label:'Lights off, nobody sleeping',npcs:[pN('talk')]}),music:'calm',lines:s=>['You\'re both staring at the ceiling.',`${pn()}: "Do you ever think about kids? Like, ours?"`,'You think about your own childhood. All of it.',`${pn()}: "You don\'t have to answer tonight."`]});
C('v96_leave',{scene:'street',opts:s=>({label:'A bag by the door',npcs:[pN('walk')]}),music:null,lines:s=>['One bag packed. Their keys on the counter.',`${pn()}: "I can\'t keep waiting for you to show up."`,'You never saw it coming. You should have.',`${pn()}: "Say something. Or don\'t."`]});
C('v96_getaway',{scene:'yacht',opts:s=>({label:'No phones this weekend',npcs:[pN('pose')]}),music:'calm',lines:s=>['Two days. No studio, no phone, no comments.',`${pn()}: "I forgot what you look like when you\'re not working."`,'You leave your phone in the hotel safe. You never do that.',`${pn()}: "Stay like this."`]});
C('v96_couples',{scene:'therapy',opts:s=>({label:'Couples therapy',npcs:[pN('sittalk')]}),music:'calm',lines:s=>['The therapist asks who wants to go first. Neither of you does.',`${pn()}: "I just want to feel like I matter more than the music."`,'That one lands.',`${pn()}: "That\'s all."`]});
C('v96_preg',{scene:'bedroom',opts:s=>({label:'Big news',npcs:[pN('hype')]}),music:'calm',lines:s=>[F().who==='me'?'Three tests on the counter. All three say the same thing.':'An envelope on your pillow. Inside, a tiny black-and-white picture.',`${pn()}: "So... we\'re really doing this?"`,'Your whole life just rearranged itself in a second.',`${pn()}: "Say something!"`]});
C('v96_birth',{scene:'hospital',opts:(s,c)=>({label:'Room 4 · 4:12 AM',npcs:[PT()?pN(c.who==='them'?'lie':'talk'):{look:NURSE,mode:'talk'}]}),music:'calm',
  lines:(s,c)=>['The hallway lights hum. Then the room goes quiet. Then a cry.',`${PT()?pn():'Nurse'}: "${pk(['Come here. Look at them.','They have your nose. Sorry.','Hold them. Support the head!'])}"`,'You have never held anything this carefully in your life.',`${PT()?pn():'Nurse'}: "Hi, baby."`]});
C('v96_adopt',{scene:'office',opts:(s,c)=>({label:'The agency',npcs:[{look:SOCIAL,mode:'talk'},{look:LK({skin:pk(SKINS),hair:pk(['sponge','pigtails','buzz']),top:'hoodie',topCol:'#b0001a',bottom:'sweats',botCol:'#333',shoes:'runner',shoeCol:'#eee'}),mode:'idle',s:kSc(c.age0||2)}]}),music:'calm',
  lines:(s,c)=>['A small room with a box of toys nobody plays with.','Caseworker: "Everything is signed. They\'re yours. Officially."','A small hand slides into yours and holds on tight.','Caseworker: "Take them home."']});

// ---------- cinematics: kids ----------
const homeOf=()=>window.homeScene?homeScene():['bedroom',{}];
C('v96_kidstudio',{scene:'studio',opts:(s,c)=>{const k=(S.kids||[]).find(x=>x.id===c.id);return {label:'Take your kid to work day',npcs:k?[kNpc(k,'hype')]:[]}},music:'rage',lines:(s,c)=>{const k=(S.kids||[]).find(x=>x.id===c.id)||{n:'Your kid'};return ['You let them sit in the big chair.',`${k.n}: "${pk(['Can I press the red button?','Make it go BOOM again!','I wrote a song. It\'s about snacks.'])}"`,'The engineer lets them turn every knob.',`${k.n}: "Again! Again!"`]}});
C('v96_k_word',{scene:()=>homeOf()[0],opts:(s,c)=>Object.assign({},homeOf()[1],{label:'First word',npcs:[kNpc(kOf(c),'idle')]}),music:'calm',lines:(s,c)=>['You were on the phone. Then you weren\'t.',`${kOf(c).n}: "${esc(String(s.stage||'').split(' ')[0])}!"`,'They said your stage name. Not "mama". Not "dada". Your stage name.',`${kOf(c).n}: "Again!"`]});
C('v96_k_school',{scene:'street',opts:(s,c)=>({label:'First day of school',npcs:[kNpc(kOf(c),'walk')]}),music:'calm',lines:(s,c)=>['A backpack bigger than they are.',`${kOf(c).n}: "What if nobody likes me?"`,'You think about your first day. You were terrified too.',`${kOf(c).n}: "Okay. Okay. I\'m going."`]});
C('v96_k_lyrics',{scene:'office',opts:(s,c)=>({label:'The principal\'s office',npcs:[{look:PRINC,mode:'talk'},kNpc(kOf(c),'sit')]}),music:null,lines:(s,c)=>['Your kid is in the chair you used to sit in. Different school, same chair.','Principal: "They performed one of your songs at recess. Word for word. The second verse."','You know exactly which verse.','Principal: "All of the words."']});
C('v96_k_talent',{scene:'stage',opts:(s,c)=>({size:'club',screen:'TALENT SHOW',label:'School talent show',npcs:[kNpc(kOf(c),'perform',[0,1.6,.6])]}),music:'rage',lines:(s,c)=>['A gym full of folding chairs and parents filming vertically.',`${kOf(c).n}: "This one\'s for my ${s.look&&s.look.body==='f'?'mom':'dad'}."`,'Your heart is going faster than the beat.',`${kOf(c).n}: "Let\'s go!"`]});
C('v96_k_diss',{scene:'bedroom',opts:(s,c)=>({label:'Uploaded 11 minutes ago',npcs:[kNpc(kOf(c),'thumbsdown')]}),music:'rage',lines:(s,c)=>['Your kid made a diss track. About you. It has 400,000 plays.',`${kOf(c).n}: "You\'re never here. Everybody knows it. Now everybody REALLY knows it."`,'The second verse is better than half your catalog.',`${kOf(c).n}: "What? You gonna diss me back?"`]});
C('v96_k_viral',{scene:'streamroom',opts:(s,c)=>({label:'Their phone won\'t stop',npcs:[kNpc(kOf(c),'sittalk')]}),music:'rage',lines:(s,c)=>[`${kOf(c).n}'s song has two million plays. They made it on a laptop at the kitchen table.`,`${kOf(c).n}: "Labels are DMing me. Real labels. What do I do?"`,'You remember when it was you.',`${kOf(c).n}: "Don\'t be weird about it."`]});
C('v96_k_tour',{scene:'stage',opts:(s,c)=>({size:'big',screen:esc(String(s.stage||'').toUpperCase()),label:'Side stage',pm:'perform',npcs:[kNpc(kOf(c),'hype',[2.6,1.6,.8])]}),music:'rage',lines:(s,c)=>['Forty thousand people. Your kid is side stage in ear protectors.',`${kOf(c).n}: "Can I come out for the last song?"`,'You look at the crowd. You look at your kid.',`${kOf(c).n}: "Please?"`]});
C('v96_k_grad',{scene:'stage',opts:(s,c)=>({size:'big',screen:'GRADUATION',label:'Graduation day',npcs:[kNpc(kOf(c),'pose',[0,1.6,.6])]}),music:'calm',lines:(s,c)=>['Caps, gowns and a principal reading names too fast.',`${kOf(c).n}: "Did you see? Did you see me?"`,'You saw. You were the loudest one there.',`${kOf(c).n}: "I can\'t believe you came."`]});

// ---------- the next generation ----------
const H=()=>S&&S.heir;
C('heir_intro',{scene:'studio',opts:s=>{const h=s.heir||{};return {label:h.alive?`${esc(h.parent)}'s old studio`:`${esc(h.parent)}'s studio · left to you`,npcs:h.alive&&h.look?[{look:LK(h.look),mode:'sittalk'}]:[]}},music:'calm',
  lines:s=>{const h=s.heir||{};return [h.skip?`${h.skip} years later.`:'The next chapter.',h.alive?`${esc(h.parent)}: "${pk(['Make it yours. Not mine.','Everybody is going to compare you to me. Let them.','I left the good mic for you. Don\'t tell anyone.'])}"`:'',
    h.alive?'"I\'m not trying to be you."':`${esc(h.parent)}'s plaques are still on the wall. Their chain is around your neck now.`,h.alive?`${esc(h.parent)}: "Good. Be better."`:'']}});
C('v96_h_shadow',{scene:'studio',opts:{label:'Everybody has an opinion',npcs:[{look:STREAMER,mode:'talk'}]},music:null,lines:s=>[`Every comment under your song mentions ${esc((s.heir||{}).parent)}.`,'Producer: "They\'re going to compare you no matter what. Use it."','Your parent\'s biggest song is still on every playlist.','Producer: "Or bury it. Your call."']});
C('v96_h_vault',{scene:'bedroom',opts:{label:'A box in the closet'},music:null,lines:s=>['A hard drive with masking tape on it. Their handwriting: DON\'T LOSE THIS.','','Unreleased songs. Their voice, talking to the engineer between takes.','']});
C('v96_h_cosign',{scene:'stage',opts:s=>({size:'big',screen:esc(String((s.heir||{}).parent||'').toUpperCase()),label:'The reunion show',npcs:(s.heir&&s.heir.look)?[{look:LK(s.heir.look),mode:'perform',p:[0,1.6,.4]}]:[]}),music:'rage',lines:s=>['Your parent\'s reunion show. Sold out. Half the crowd is your age.',`${esc((s.heir||{}).parent)}: "I got somebody special for y\'all tonight."`,'Side stage, you can hear the crowd breathing.',`${esc((s.heir||{}).parent)}: "Come on out."`]});
C('v96_h_nepo',{scene:'streamroom',opts:{label:'Trending: your last name',npcs:[{look:STREAMER,mode:'sittalk'}]},music:null,lines:s=>['Somebody made a chart of every famous kid in music. You\'re at the top.','Streamer: "Chat, let\'s be real. Would anyone listen if their last name was different?"','Thirty thousand people typed the same answer.','Streamer: "...exactly."']});
C('v96_h_rival',{scene:'club',opts:{label:'An old feud',npcs:[{look:LK({skin:'#6e432a',hair:'bald',top:'leather',topCol:'#111',bottom:'slim',botCol:'#111',neck:'cuban',eyes:'rimless'}),mode:'talk'}]},music:'nite',lines:s=>[`He beefed with ${esc((s.heir||{}).parent)} for ten years. Now he\'s at your table.`,'OG rival: "Your parent never finished what they started with me."','He\'s twice your age and still dresses like he\'s twenty.','OG rival: "So. You want to finish it?"']});
C('v96_h_talk',{scene:'dinner',opts:s=>({label:'Sunday dinner',npcs:(s.heir&&s.heir.look)?[{look:LK(s.heir.look),mode:'sittalk'}]:[]}),music:'calm',lines:(s,c)=>['Same table they used to sit you at when you were small.',`${esc((s.heir||{}).parent)}: "${(c&&c.line)||'What do you need?'}"`,'You listen. Actually listen.','']});

// ---------- events ----------
const FAM=[
// love
{id:'v96_anniv',w:4,cd:12,c:s=>!!PT()&&PT().since!=null&&s.months-PT().since>=11,cine:'v96_anniv',t:'Anniversary',
 x:s=>`It's been ${Math.max(1,Math.floor((s.months-PT().since)/12))} year${Math.floor((s.months-PT().since)/12)>1?'s':''} with ${esc(pn())}.`,
 ch:[['Book the best table in the city ($5K)',s=>{s.money-=5000;relAdd('partner',15);add('mood',8);return 'They wore the thing you like. You ordered everything.'},R.money(5000)],
     ['Cook for them yourself',s=>{s.energy=Math.max(0,s.energy-1);relAdd('partner',12);add('mood',5);return 'You burned the rice. They said it was the best meal of their life.'},R.energy(1)],
     ['You forgot it was today',s=>{relAdd('partner',-15);add('mood',-5);return 'They didn\'t say anything. That was worse.'}]]},
{id:'v96_jealous',w:4,cd:14,c:s=>!!PT()&&s.fans>=5000,cine:'v96_jealous',t:'"Who is that?"',
 x:()=>`A fan video from a party is making ${esc(pn())} jealous.`,
 ch:[['Post them right now',s=>{relAdd('partner',10);add('clout',2);if(PT().tr==='infl')add('fans',Math.round(200+s.fans*.01));return 'Hard launch. The comments are split between "goals" and "who is that".'}],
     ['Hand them your phone',s=>{if(s.cheat){s.cheat=false;relAdd('partner',-40);return 'They found the messages. You knew they would.'}relAdd('partner',8);return 'Nothing to find. They felt silly. You felt trusted.'}],
     ['Get defensive',s=>{relAdd('partner',-10);return 'You won the argument. That\'s not the same thing as winning.'}]]},
{id:'v96_family',w:4,cd:12,c:s=>!!PT()&&!s.flags.v96fam&&s.months-(PT().since||0)>=3,cine:'v96_family',t:'Meet the family',
 x:()=>`${esc(pn())}'s family wants you at dinner. All of them.`,
 ch:[['Win them over with stories',s=>{s.flags.v96fam=1;relAdd('partner',12);return 'By dessert the uncle was asking you to rap at his birthday.'},R.any(R.rep(35),R.clout(35))],
     ['Bring a serious gift ($1,000)',s=>{s.money-=1000;s.flags.v96fam=1;relAdd('partner',10);return 'Expensive wine for the parents. They opened it immediately.'},R.money(1000)],
     ['Wing it',s=>{s.flags.v96fam=1;if(chance(.5)){relAdd('partner',6);return 'You made the grandma laugh. You\'re in.'}relAdd('partner',-6);return 'You said one wrong thing about religion. Long silence.'}]]},
{id:'v96_ex',w:3,cd:18,c:s=>!!s.flags.exN&&s.fans>=1000,cine:'v96_ex',t:'Your ex wants to talk',
 x:s=>`<b>${esc(s.flags.exN)}</b> is waiting outside the venue.`,
 ch:[['Hear them out',s=>{const f=F();if(PT()){relAdd('partner',-8);s.flags.exN=0;return `${esc(pn())} found out you met up. It didn't go well.`}if(chance(.4)){S.rel.partner={n:s.flags.exN,role:'Partner · back together',r:45,look:f.exLook,tr:f.exTr||pk(Object.keys(TR)),since:s.months,st:'dating'};s.flags.exN=0;return 'Back together. Your friends are going to have a lot to say.'}s.flags.exN=0;add('mood',4);return 'Closure. Finally.'}],
     ['Turn it into a song',s=>{const g=makeSong({t:pk(['EX FILES','READ RECEIPTS','LEFT ON DELIVERED']),g:'pluggnb'});g.q=clamp(g.q+6,5,99);s.flags.exN=0;return `"${g.t}" · grade ${grade(g.q)}. They're going to know it's about them.`}],
     ['Block them',s=>{s.flags.exN=0;add('mood',2);return 'Blocked. Everywhere. Even the old email.'}]]},
{id:'v96_paps',w:3,cd:16,c:s=>!!PT()&&s.fans>=30000,cine:'v96_paps',t:'Paparazzi',
 x:()=>`Photographers caught you and ${esc(pn())} leaving dinner.`,
 ch:[['Pose for them together',s=>{add('clout',9);relAdd('partner',4);return 'The photos are everywhere. You both look incredible.'},{ok:()=>drip()>=40,t:'40 drip'}],
     ['Hold hands and keep walking',s=>{relAdd('partner',8);add('clout',4);return 'Blurry, candid and somehow perfect.'}],
     ['Hide your faces',s=>{relAdd('partner',-3);return 'The photos look like a crime scene. They noticed you hid.'}]]},
{id:'v96_tour',w:3,cd:18,c:s=>!!PT()&&s.fans>=15000,cine:'v96_tour',t:'Three months on the road',
 x:()=>`You're leaving for a long tour. ${esc(pn())} wants to know what that means for you two.`,
 ch:[['Bring them on tour ($3K)',s=>{s.money-=3000;relAdd('partner',15);add('mood',6);return 'Thirty-one cities. They learned every ad-lib.'},R.money(3000)],
     ['FaceTime every night',s=>{relAdd('partner',2);return 'You fell asleep on FaceTime eleven nights in a row.'}],
     ['"I need space to focus"',s=>{relAdd('partner',-8);return 'They gave you space. A lot of it.'}]]},
{id:'v96_caught',w:6,cd:8,c:s=>MAT()&&!!PT()&&s.cheat,cine:'v96_caught',t:'Caught',
 x:()=>`${esc(pn())} saw your messages.`,
 ch:[['Grand gesture ($20K)',s=>{s.money-=20000;s.cheat=false;if(PT())PT().r=30;return 'A watch, a trip and a long letter. They\'re staying. For now.'},R.money(20000)],
     ['Tell the whole truth',s=>{s.cheat=false;if(chance(.5)&&PT()){PT().r=25;return 'They didn\'t leave. They didn\'t forgive you either. Not yet.'}return breakUp('They packed one bag and left the rest.')}],
     ['Deny everything',s=>{if(chance(.35)){add('mood',-4);return 'They believed you. You feel worse than if they hadn\'t.'}s.cheat=false;add('rep',-4);return breakUp('They had screenshots. A lot of screenshots.')}]]},
{id:'v96_hint',w:4,cd:18,c:s=>!!PT()&&!s.married&&PT().r>=70&&s.months-(PT().since||0)>=18&&s.age>=20,cine:'v96_hint',t:'They\'re dropping hints',
 x:()=>`${esc(pn())} keeps bringing up weddings.`,
 ch:[['Propose. Right now.',s=>{setTimeout(proposeNow,0);return 'You reach into your pocket.'}],
     ['Change the subject',s=>{relAdd('partner',-5);return 'You asked about dessert. They noticed.'}]]},
{id:'v96_kids',w:4,cd:24,c:s=>!!PT()&&!F().trying&&!F().due&&!F().never&&PT().r>=65&&s.age>=21&&(s.flags.together||s.married)&&(s.kids||[]).length<4,cine:'v96_kidtalk',t:'"Do you want kids?"',
 x:()=>`${esc(pn())} wants to talk about starting a family.`,
 ch:[['"Let\'s do it."',s=>{relAdd('partner',10);setTimeout(startFamily,0);return 'You both lay there smiling at the ceiling.'}],
     ['"Not yet."',s=>{relAdd('partner',-3);return 'They said okay. They meant it, mostly.'}],
     ['"I don\'t want kids."',s=>{relAdd('partner',-12);F().never=1;return 'A long quiet. Then: "Okay. I needed to know."'}]]},
// kids
{id:'v96_k_word',w:6,c:s=>kidsIn(1,2,k=>!k.fWord).length>0,pre:s=>{const k=pk(kidsIn(1,2,k=>!k.fWord));k.fWord=1;return {k}},cine:'v96_k_word',t:'First word',
 x:(s,c)=>`${esc(c.k.n)} said their first word. It was your stage name.`,
 ch:[['Post the video',(s,c)=>{add('clout',3);add('fans',Math.round(100+s.fans*.005));relAdd(c.k.id,4);return 'Six million views. A cereal brand asked about an ad.'}],
     ['Keep it just for you',(s,c)=>{relAdd(c.k.id,8);add('mood',8);return 'You saved it in four places.'}]]},
{id:'v96_k_school',w:6,c:s=>kidsIn(5,6,k=>!k.fSchool).length>0,pre:s=>{const k=pk(kidsIn(5,6,k=>!k.fSchool));k.fSchool=1;return {k}},cine:'v96_k_school',t:'First day of school',
 x:(s,c)=>`${esc(c.k.n)} starts school this week.`,
 ch:[['Walk them in yourself',(s,c)=>{s.energy=Math.max(0,s.energy-1);relAdd(c.k.id,12);return 'Other parents filmed you. You didn\'t care.'},R.energy(1)],
     ['Send the driver',(s,c)=>{relAdd(c.k.id,-3);return 'They waved at the car the whole way.'}],
     ['You\'re on tour that week',(s,c)=>{relAdd(c.k.id,-10);s.money+=Math.round(2000+s.fans*.01);return 'You watched the photos on your phone in a hotel room.'}]]},
{id:'v96_k_lyrics',w:4,cd:18,c:s=>kidsIn(7,12).length>0&&s.fans>=1000,pre:s=>({k:pk(kidsIn(7,12))}),cine:'v96_k_lyrics',t:'The school called',
 x:(s,c)=>`${esc(c.k.n)} got sent to the office for rapping one of your songs at recess.`,
 ch:[['Sit them down and talk',(s,c)=>{c.k.smart=clamp(c.k.smart+5,0,100);relAdd(c.k.id,5);return 'You talked about grown-up words and grown-up songs. They asked good questions.'}],
     ['Make clean versions of your songs',(s,c)=>{add('rep',-2);relAdd(c.k.id,6);return 'Your fans are roasting the radio edits. Your kid loves them.'}],
     ['Laugh about it',(s,c)=>{relAdd(c.k.id,3);c.k.smart=clamp(c.k.smart-4,0,100);return 'The principal did not laugh.'}]]},
{id:'v96_k_talent',w:5,cd:14,c:s=>kidsIn(8,15,k=>k.tal>=25).length>0,pre:s=>({k:pk(kidsIn(8,15,k=>k.tal>=25))}),cine:'v96_k_talent',t:'Talent show',
 x:(s,c)=>`${esc(c.k.n)} signed up for the school talent show. They're performing something they wrote.`,
 ch:[['Coach them the night before',(s,c)=>{c.k.tal=clamp(c.k.tal+10,0,100);relAdd(c.k.id,10);return 'You taught them breath control. They won.'},R.skill(50)],
     ['Be in the front row',(s,c)=>{s.energy=Math.max(0,s.energy-1);c.k.tal=clamp(c.k.tal+4,0,100);relAdd(c.k.id,15);return 'They pointed at you in the middle of the song.'},R.energy(1)],
     ['Miss it for a paid show',(s,c)=>{s.money+=Math.round(3000+s.fans*.02);relAdd(c.k.id,-15);return 'Somebody sent you the video. They looked for you in the crowd.'}]]},
{id:'v96_k_diss',w:6,cd:24,c:s=>kidsIn(13,17,k=>rel(k.id)<40).length>0,pre:s=>({k:pk(kidsIn(13,17,k=>rel(k.id)<40))}),cine:'v96_k_diss',t:'Your kid dissed you',
 x:(s,c)=>`${esc(c.k.n)} put out a diss track about you. It's good. That's the problem.`,
 ch:[['Respond with love',(s,c)=>{relAdd(c.k.id,20);add('rep',3);return 'You posted: "They\'re right. I\'m coming home." Then you actually did.'}],
     ['Diss them back',(s,c)=>{add('clout',8);add('rep',-5);relAdd(c.k.id,-25);if(window.cancelAdd)cancelAdd(10);return 'The internet ate it up. Your kid isn\'t talking to you.'}],
     ['Ignore it',(s,c)=>{relAdd(c.k.id,-5);return 'It\'s at a million plays now.'}]]},
{id:'v96_k_viral',w:6,c:s=>kidsIn(13,17,k=>k.tal>=55&&!k.fViral).length>0,pre:s=>{const k=pk(kidsIn(13,17,k=>k.tal>=55&&!k.fViral));k.fViral=1;return {k}},cine:'v96_k_viral',t:'Your kid went viral',
 x:(s,c)=>`${esc(c.k.n)} made a song on a laptop at the kitchen table. It has two million plays.`,
 ch:[['Co-sign them',(s,c)=>{add('fans',Math.round(500+s.fans*.02));add('clout',4);relAdd(c.k.id,10);c.k.tal=clamp(c.k.tal+8,0,100);return 'You posted it with one word: "mine". Both of you blew up.'}],
     ['Let them do it on their own',(s,c)=>{relAdd(c.k.id,6);c.k.tal=clamp(c.k.tal+5,0,100);return 'They\'ll never be able to say you handed it to them.'}],
     ['Tell them school comes first',(s,c)=>{c.k.smart=clamp(c.k.smart+10,0,100);relAdd(c.k.id,-10);return 'They said you sound like grandma. They\'re not wrong.'}]]},
{id:'v96_k_tour',w:4,cd:24,c:s=>kidsIn(10,17).length>0&&s.fans>=10000&&!s.jail,pre:s=>({k:pk(kidsIn(10,17))}),cine:'v96_k_tour',t:'Can I come on tour?',
 x:(s,c)=>`${esc(c.k.n)} wants to come on the road with you this summer.`,
 ch:[['Bring them on the road',(s,c)=>{relAdd(c.k.id,12);c.k.tal=clamp(c.k.tal+6,0,100);c.k.smart=clamp(c.k.smart-6,0,100);return 'They came out for the last song every night. The crowd chanted their name.'}],
     ['Not during school',(s,c)=>{c.k.smart=clamp(c.k.smart+4,0,100);relAdd(c.k.id,-4);return 'They understood. They didn\'t like it.'}]]},
{id:'v96_k_grad',w:8,c:s=>kidsIn(17,19,k=>!k.fGrad).length>0,pre:s=>{const k=pk(kidsIn(17,19,k=>!k.fGrad));k.fGrad=1;return {k}},cine:'v96_k_grad',t:'Graduation',
 x:(s,c)=>`${esc(c.k.n)} is graduating.`,
 ch:[['Give the speech',(s,c)=>{relAdd(c.k.id,25);add('rep',5);ach('v96_grad');return 'You made the whole gym cry. Your kid too.'},R.rep(40)],
     ['Be there, front row',(s,c)=>{relAdd(c.k.id,20);ach('v96_grad');return 'You were the loudest one there.'}],
     ['Send a gift ($5K)',(s,c)=>{s.money-=5000;relAdd(c.k.id,5);return 'A car with a bow on it. They wanted you, not the car.'},R.money(5000)]]},
// the next generation
{id:'v96_h_shadow',w:5,once:1,c:s=>!!H()&&s.fans>=1000,cine:'v96_h_shadow',t:'In their shadow',
 x:s=>`Everybody keeps comparing you to ${esc(s.heir.parent)}.`,
 ch:[['Flip their biggest song',s=>{const g=makeSong({t:s.heir.big?`${String(s.heir.big).slice(0,14)} (MY VERSION)`:'MY VERSION'});g.q=clamp(g.q+8,5,99);add('fans',Math.round(500+s.fans*.05));return `"${g.t}" is in the vault. The old fans are already crying. Grade ${grade(g.q)}.`}],
     ['Find your own sound',s=>{add('skill',3);add('rep',4);return 'You threw out everything that sounded like them. What\'s left is yours.'}],
     ['Ignore the comments',s=>{add('mood',2);return 'Easier said than done.'}]]},
{id:'v96_h_vault',w:6,once:1,c:s=>!!H()&&!s.heir.alive&&(s.heir.vault||[]).length>0&&s.months>=3,cine:'v96_h_vault',t:'Their last songs',
 x:s=>`You found ${s.heir.vault.length} unreleased song${s.heir.vault.length>1?'s':''} by ${esc(s.heir.parent)} on an old hard drive.`,
 ch:[['Finish them and put them out',s=>{s.heir.vault.forEach(v=>{const g=makeSong({t:v.t,q:clamp(v.q+4,5,99),feat:s.heir.parent});releaseSong(g)});add('fans',Math.round(2000+(s.heir.pFans||0)*.01));add('rep',6);return 'Your verses next to theirs. The comments are a memorial.'},R.skill(35)],
     ['Keep them for yourself',s=>{add('mood',10);return 'Some things are just for family.'}],
     ['Sell them to a label',s=>{const m=50000*s.heir.vault.length;s.money+=m;add('rep',-6);return `${usd(m)}. The old fans will never forgive you.`}]]},
{id:'v96_h_cosign',w:6,once:1,c:s=>!!H()&&s.heir.alive&&s.fans>=3000,cine:'v96_h_cosign',t:'The reunion show',
 x:s=>`${esc(s.heir.parent)} wants to bring you out at their reunion show.`,
 ch:[['Walk out on their stage',s=>{add('fans',Math.round(1500+(s.heir.pFans||0)*.01));add('clout',8);if(s.heir.pid)relAdd(s.heir.pid,10);return 'Two generations on one stage. The crowd lost it.'}],
     ['"I\'ll make it on my own"',s=>{add('rep',6);if(s.heir.pid)relAdd(s.heir.pid,-4);return 'They respected it. They also told everyone you were stubborn like them.'}]]},
{id:'v96_h_nepo',w:4,cd:30,c:s=>!!H()&&s.fans>=8000,cine:'v96_h_nepo',t:'"Nepo baby"',
 x:()=>'The internet decided you only made it because of your last name.',
 ch:[['Answer with a freestyle',s=>{add('rep',8);add('clout',5);return 'Ten minutes, no hook, your own name in every bar. Nobody says it anymore.'},R.skill(45)],
     ['Laugh it off',s=>{add('rep',2);return '"Yeah, and?" Somehow that worked.'}],
     ['Log off for a week',s=>{add('mood',-3);return 'It was still trending when you got back.'}]]},
{id:'v96_h_rival',w:4,once:1,c:s=>!!H()&&s.fans>=15000,cine:'v96_h_rival',t:'An old feud',
 x:s=>`${esc(s.heir.parent)}'s oldest rival wants to pick the beef back up with you.`,
 ch:[['Finish what they started',s=>{add('clout',10);add('rep',4);return 'One diss track. He retired the next week.'},R.skill(55)],
     ['Squash it for good',s=>{add('rep',6);return 'You shook his hand on camera. It ended a fifteen-year war.'}],
     ['Stay out of it',()=>'Not your fight.']]}
];
// arrivals and big news fire on their own, not from the random pool
let NM=[];
const PREG={id:'v96_preg',cine:'v96_preg',t:'Big news',
 x:s=>F().who==='me'?`Three tests. All positive. ${esc(pn()||'You')} can't stop smiling.`:`${esc(pn())} handed you an envelope. Inside: a tiny black-and-white picture.`,
 ch:[['Announce it to the world',s=>{add('clout',5);add('fans',Math.round(100+s.fans*.01));relAdd('partner',6);return 'The post broke your record for likes. Your mom commented eleven times.'}],
     ['Keep it private for now',s=>{relAdd('partner',10);add('mood',8);return 'Just the two of you, for a little while.'}]]};
const ARRIVE={id:'v96_arrive',cine:(s,c)=>c.kind==='adopt'?'v96_adopt':'v96_birth',
 pre:s=>{const f=F(),c={kind:f.kind||'birth',who:f.who,age0:f.kind==='adopt'?ri(1,5):0,par:f.par,parF:f.parF};f.due=0;f.kind=null;f.who=null;NM=pk3();return c},
 t:'A new name in the family',
 x:(s,c)=>(c.kind==='adopt'?`The agency called. A ${c.age0}-year-old is coming home with you${PT()?' and '+esc(pn()):''}.`:c.kind==='surro'?`The call came at 3 AM. You made it to the hospital in eleven minutes.`:`Fourteen hours. Then the first cry.`)+' What name goes on the door?',
 get ch(){return NM.map(n=>[n,(s,c)=>{newKid(n,c.age0,c.par,c.parF);add('mood',15);log(`<b>${n}</b> joined the family.`,'big');return `Welcome home, ${n}.`}]).concat([[PT()?`Let ${pn()} pick`:'Let the nurse pick',(s,c)=>{const n=pk(KN.filter(x=>!NM.includes(x)&&!(s.kids||[]).some(k=>k.n===x)));newKid(n,c.age0,c.par,c.parF);add('mood',15);log(`<b>${n}</b> joined the family.`,'big');return `${PT()?esc(pn()):'The nurse'} picked ${n}. It's perfect.`}]])}};
window.FAMEV=FAM;
const LEAVE={id:'v96_leave',cine:'v96_leave',t:'They\'re leaving',
 x:()=>`${esc(pn())} has a bag packed. Things have been bad for a while.`,
 ch:[['Write the song that says sorry',s=>{if(!PT())return 'Too late.';const g=makeSong({t:pk(['STAY','ONE MORE NIGHT','I WAS WRONG']),g:'pluggnb'});g.q=clamp(g.q+8,5,99);PT().r=30;F().leaving=0;return `You played them "${g.t}" in the kitchen. The bag got unpacked.`},R.skill(55)],
     ['Grand gesture ($10K)',s=>{if(!PT())return 'Too late.';s.money-=10000;PT().r=35;F().leaving=0;return 'A weekend away and a long talk. They\'re staying.'},R.money(10000)],
     ['Let them go',s=>breakUp('You helped carry the boxes. Neither of you said much.')]]};

// ---------- People tab rows ----------
const oPX=window.personExtra;
window.personExtra=(id,p,rows)=>{
  if(oPX)oPX(id,p,rows);
  const put=(...xs)=>xs.forEach(x=>{if(x)rows.push(x)});
  // family members aren't rivals: drop the competition rows other modules add for unknown people
  if(id==='pops'||id.startsWith('sib')){const i=rows.findIndex(r=>r.sec==='Competition');if(i>=0){let j=i+1;while(j<rows.length&&!rows[j].sec)j++;rows.splice(i,j-i)}}
  if(id==='partner'&&S.rel.partner){const t=TR[p.tr],mo=S.months-(p.since==null?S.months:p.since),f=F();
    const stage=S.married?'Married':S.flags.together?'Living together':p.st==='official'?'Official':'Dating';
    put({sec:'Your relationship'},
      {t:`${stage} · ${mo} month${mo===1?'':'s'}`,d:t?`${t[0]} · ${t[1]}`:'Together.',keep:1,fn:()=>toast(t?t[1]:'Together.',pn())},
      {t:p.st==='official'?'You\'re official':'Make it official',d:'Post them. Clout +3.',lock:p.st==='official'||S.married?'Done':p.r<55?'Not yet (55+)':0,fn:()=>{p.st='official';relAdd('partner',10);add('clout',3);if(p.tr==='infl')add('fans',Math.round(200+S.fans*.02));cine('photo');log(`You and ${esc(p.n)} are official.`,'good')}},
      {t:'Cook them dinner',e:1,fn:()=>{relAdd('partner',6);add('mood',4);log(`Cooked dinner for ${esc(pn())}.`)}},
      {t:'Surprise weekend away',e:1,cost:6000,fn:()=>{relAdd('partner',16);add('mood',10);cine('v96_getaway');log(`Took ${esc(pn())} away for the weekend.`,'good')}},
      {t:'Couples therapy',d:'For when things are rough.',cost:1500,lock:p.r>=50?'You\'re doing fine (under 50 only)':0,fn:()=>{relAdd('partner',20);F().leaving=0;cine('v96_couples');log('Couples therapy. It helped.','good')}},
      {t:f.due?'A baby is on the way':f.trying?'Trying for a baby':'Start a family',d:'Live together or get married first. 60+ with them, age 21+.',
        lock:f.due?'On the way':f.trying?'Already trying':(!S.flags.together&&!S.married)?'Move in or get married first':p.r<60?'Not ready (60+)':S.age<21?'21+':0,fn:startFamily},
      f.trying?{t:'Stop trying for now',fn:()=>{F().trying=0;log('You decided to wait.')}}:null)}
  if(id.startsWith('kid')){const k=(S.kids||[]).find(x=>x.id===id);if(k){normKid(k);const a=kAge(k);
    put({sec:`Raising ${esc(k.n)} · age ${a}`},
      {t:'How they\'re doing',d:`Music talent ${Math.round(k.tal)} · school ${Math.round(k.smart)} · with you ${Math.round(p.r)}`,keep:1,fn:()=>toast(a>=17?`${k.n} can carry on the family name if your run ends.`:`${k.n} is ${a}. When your run ends, you can keep playing as them.`,'Family')},
      a>=5&&a<18?{t:'Help with homework',e:1,fn:()=>{k.smart=clamp(k.smart+6,0,100);relAdd(id,5);log(`Homework with ${esc(k.n)}.`)}}:null,
      a>=4?{t:'Bring them to the studio',e:1,fn:()=>{k.tal=clamp(k.tal+6,0,100);relAdd(id,6);cine('v96_kidstudio',{id});log(`${esc(k.n)} came to the studio.`,'good')}}:null,
      a>=6&&a<18?{t:'Show up to their game',e:1,fn:()=>{relAdd(id,10);add('mood',5);log(`Front row at ${esc(k.n)}'s game.`,'good')}}:null,
      {t:'Music lessons',d:'Talent +15.',cost:8000,lock:k.lessons?'Done':a<5?'Too young (5+)':0,fn:()=>{k.lessons=1;k.tal=clamp(k.tal+15,0,100);log(`${esc(k.n)} started music lessons.`)}},
      {t:'Private school',d:'School +20.',cost:30000,lock:k.school2?'Done':(a<5||a>=18)?'Ages 5 to 17':0,fn:()=>{k.school2=1;k.smart=clamp(k.smart+20,0,100);log(`${esc(k.n)} started private school.`)}},
      a>=12?{t:'Put them on a song',e:2,lock:k.tal<40?'Their talent needs to be 40+':0,fn:()=>{const g=makeSong({feat:k.n});g.q=clamp(Math.round(g.q+k.tal/10),5,99);relAdd(id,12);k.tal=clamp(k.tal+5,0,100);result('Family feature',`"${esc(g.t)}" feat. ${esc(k.n)}. Grade ${grade(g.q)}.`,'New song','bass')}}:null)}}
  if(H()&&id===S.heir.pid){const h=S.heir;
    put({sec:'Your parent'},
      {t:'Ask for advice',e:1,fn:()=>{add('skill',2);relAdd(id,5);cine('v96_h_talk',{line:pk(['Write it like nobody is ever going to hear it.','Don\'t sign anything on a Friday.','The fans can tell when you\'re faking. Always.','Rest. I never did. Look at me.'])})}},
      {t:'Ask for a co-sign',d:'A shout-out to their fans.',lock:S.flags.hCo!=null&&S.months-S.flags.hCo<12?'Once a year':0,fn:()=>{S.flags.hCo=S.months;const g=Math.round(300+(h.pFans||0)*.005);add('fans',g);if(h.ending==='cancelled'){add('rep',-4);log(`${esc(h.parent)} posted you. +${fmt(g)} fans, and some old drama came with it.`)}else log(`${esc(h.parent)} posted you. +${fmt(g)} fans.`,'good')}},
      {t:'Put them on a song',e:2,fn:()=>{const g=makeSong({feat:h.parent});g.q=clamp(g.q+6,5,99);relAdd(id,10);result('Two generations',`"${esc(g.t)}" feat. ${esc(h.parent)}. Grade ${grade(g.q)}.`,'New song','bass')}})}
  if(id.startsWith('sib'))put({sec:'Family'},{t:'Hang out',e:1,fn:()=>{relAdd(id,8);add('mood',4);log(`Hung out with ${esc(p.n.split(' ')[0])}.`)}},{t:'Put them on a song',e:2,fn:()=>{const g=makeSong({feat:p.n.split(' ')[0]});relAdd(id,10);result('Family feature',`"${esc(g.t)}" feat. ${esc(p.n.split(' ')[0])}. Grade ${grade(g.q)}.`,'New song','bass')}});
};
// heirs see their parent's real look
const oLook=window.lookOf;
if(oLook)window.lookOf=id=>{if(S&&S.heir&&S.heir.looks&&S.heir.looks[id])return LK(S.heir.looks[id]);return oLook(id)};

// ---------- Life tab: three ways to meet someone ----------
const oL=EXTRA.Life;
EXTRA.Life=()=>{const r=oL?oL():[];if(!S||S.jail)return r;
  const single=!S.rel.partner,taken=single?0:'You\'re in a relationship';
  const rows=[{t:'Swipe on dating apps',d:single?'Three matches. Pick one for a first date.':'You\'re taken.',e:1,lock:taken,fn:()=>datePick('app')},
    {t:'Get set up by Tre',d:'Friends know you best.',e:1,lock:taken||(rel('tre')<40?'Tre needs to be 40+ with you':0),fn:()=>datePick('friend')},
    {t:'Answer your DMs',d:'Fans, models and one very persistent DJ.',e:1,lock:taken||(S.fans<5000?'Needs 5K fans':0),fn:()=>datePick('dm')}];
  const i=r.findIndex(x=>x&&x.t==='Swipe on dating apps');
  if(i>=0)r.splice(i,1,...rows);else r.push({sec:'Love'},...rows);
  return r};

// ---------- monthly ----------
const oQ=window.qBonus;window.qBonus=()=>{let q=oQ?oQ():0;if(S&&S.rel.partner&&S.rel.partner.tr==='muse')q+=3;return q};
function famMonth(){
  const f=F(),p=PT();
  if(p){
    if(!p.tr)p.tr=/rapper/i.test(p.role||'')?'rap':pk(Object.keys(TR));
    if(p.since==null)p.since=S.months;
    if(!/·/.test(p.role||'')&&TR[p.tr])p.role=(p.role||'Partner')+' · '+TR[p.tr][0];
    const t=p.tr;
    if(t==='nurse')add('health',2);if(t==='model'||t==='rap')add('clout',1);if(t==='prod')add('prod',.5);if(t==='rap')add('skill',.3);
    if(t==='infl'){add('fans',Math.round(40+S.fans*.004));if(chance(.06)&&window.cancelAdd)cancelAdd(8)}
    if(t==='home')add('mood',3);if(t==='law'){add('rep',1);add('heat',-2)}
    if(t!=='home'&&p.r>40&&chance(.5))p.r=Math.max(0,p.r-1);
    if(p.r>20)f.leaving=0;
    f.lastP=p.n;f.lastLook=p.look;f.lastTr=p.tr;
    if(p.r<=5&&!f.leaving){f.leaving=1;fireEvent(LEAVE)}
    if(f.trying&&!f.due&&S.age<50&&chance(.3)){const pl=pLook();f.due=S.months+9;f.kind='birth';f.who=S.look.body==='f'?'me':'them';f.par=p.n;f.parF=pl.body==='f';f.trying=0;fireEvent(PREG)}
  }else if(f.lastP){S.flags.exN=f.lastP;f.exLook=f.lastLook;f.exTr=f.lastTr;f.lastP=null}
  if(f.due&&S.months>=f.due)fireEvent(ARRIVE);
  (S.kids||[]).forEach(k=>{normKid(k);const a=kAge(k),r=S.rel[k.id];if(r)r.role=a>=18?`Grown · ${a}`:`Child · ${a}`});
  if((S.kids||[]).length>=3)ach('v96_family');
  if(chance(.24)){const e=pickEvent(FAM);if(e)fireEvent(e)}
}
const oH=window.HOOK_month;
window.HOOK_month=()=>{if(oH)oH();if(!S||S.dead)return;try{famMonth()}catch(e){console.error(e)}};

// ---------- end of a run: carry on as your kid ----------
const ageAt=(par,k)=>Math.max(0,Math.floor((par.months-k.born)/12)+(k.age0||0));
window.heirChoices=()=>{if(!S||!(S.kids||[]).length)return[];
  return S.kids.map(k=>({id:k.id,n:k.n,age:ageAt(S,k)})).sort((a,b)=>b.age-a.age).slice(0,3)
    .map(h=>Object.assign(h,{label:[`Play as ${h.n}`,h.age<17?`Age ${h.age} now. Skip ahead to when they turn 17.`:`Age ${h.age}. Carry on the name.`]}))};
window.heirNote=hs=>`<p class="heirNote"><b>Keep the family going.</b> ${hs.length>1?'Your kids':'Your kid'} can pick up where you left off, with your name, some of your money and a head start.</p>`;
function heirStage(ps,n){ps=String(ps||'').trim();const o=[`${ps} Jr.`,`Young ${ps}`,`${ps} II`];if(!/^lil /i.test(ps))o.push(`Lil ${ps}`);const ok=o.filter(x=>x.length<=20);return ok.length?pk(ok):String(n).toUpperCase()}
window.playAsHeir=(par,h)=>{
  const k=(par.kids||[]).find(x=>x.id===h.id);if(!k)throw new Error('no kid');
  const age=ageAt(par,k),skip=Math.max(0,17-age),end=par.endKind||'retire',alive=!['death','lifer'].includes(end);
  const n=par.kids.length,base=Math.max(0,par.money||0);
  let cash=alive?Math.min(500000,base*.08/n):Math.min(2500000,base*(par.married&&!par.married.prenup?.5:1)*.6/n);
  if(par.flags&&par.flags['fund'+k.id])cash+=100000;cash=Math.round(cash);
  const pl=par.rel&&par.rel.partner,pLk=JSON.parse(JSON.stringify(par.look||DEFLOOK));
  const big=(par.songs||[]).filter(g=>g.rel!=null).sort((a,b)=>(b.st||0)-(a.st||0))[0];
  const vlt=(par.songs||[]).filter(g=>g.rel==null).sort((a,b)=>b.q-a.q).slice(0,3).map(g=>({t:g.t,q:g.q}));
  const heir={age:Math.min(40,Math.max(17,age)),year:par.year+skip,month:par.month,skip,gen:(par.gen||1)+1,
    lineage:(par.lineage||[]).concat([{n:par.name,stage:par.stage,end,fans:par.fans,leg:par.legacy||0,y:par.year}]),
    pStage:par.stage,pName:par.name,ending:end,alive,pF:pLk.body==='f',pLook:pLk,other:k.par||null,otherF:k.parF,otherLook:pl&&pl.n===k.par&&pl.look?JSON.parse(JSON.stringify(pl.look)):null,
    cash,pFans:par.fans||0,tal:k.tal||20,bond:par.rel&&par.rel[k.id]?par.rel[k.id].r:60,sibs:par.kids.filter(x=>x.id!==k.id).map(x=>x.n),vault:alive?[]:vlt,big:big?big.t:null};
  const kl=k.look||{};
  const look=Object.assign(JSON.parse(JSON.stringify(DEFLOOK)),PRESETS[0][1],{body:kl.body||'m',skin:kl.skin||pLk.skin,hair:pLk.hair||DEFLOOK.hair,hairCol:kl.hairCol||pLk.hairCol||'#0d0b0a',neck:pLk.neck||'none'});
  openCreator({name:k.n,stage:heirStage(par.stage,k.n),city:par.city,genre:par.genre,origin:'bedroom',look,heir});
};
window.applyHeir=(s,h)=>{
  s.age=h.age;s.year=h.year;s.month=h.month;s.gen=h.gen;s.lineage=h.lineage;
  s.heir={parent:h.pStage,pName:h.pName,ending:h.ending,alive:h.alive,look:h.pLook,pid:null,vault:h.vault,big:h.big,pFans:h.pFans,bond:h.bond,skip:h.skip,looks:{}};
  s.money+=h.cash;
  s.fans+=Math.round(h.pFans*.004);
  s.clout=clamp(s.clout+Math.min(18,Math.round(Math.log10(h.pFans+10)*3)),0,100);s.hype=clamp(s.hype+8,0,100);
  s.skill=clamp(s.skill+Math.round(h.tal*.25),0,100);s.prod=clamp(s.prod+Math.round(h.tal*.12),0,100);
  s.rep=clamp(s.rep+({legend:10,death:5,retire:6,walk:4,home:4,cancelled:-8,lifer:-5,felloff:-2}[h.ending]||0),0,100);
  s.mood=h.bond>=70?82:h.bond<30?55:70;
  if(h.pF){
    if(h.alive){s.rel.mom={n:`Mom (${h.pStage})`,role:'Parent',r:h.bond};s.heir.pid='mom';s.heir.looks.mom=h.pLook}
    else s.rel.mom={n:'Grandma',role:'Family · raised you',r:80};
    if(h.other&&h.otherF===false){s.rel.pops={n:`Dad (${h.other})`,role:'Parent',r:65};if(h.otherLook)s.heir.looks.pops=h.otherLook}
  }else{
    if(h.other&&h.otherF){s.rel.mom={n:`Mom (${h.other})`,role:'Parent',r:72};if(h.otherLook)s.heir.looks.mom=h.otherLook}
    else s.rel.mom={n:'Grandma',role:'Family',r:78};
    if(h.alive){s.rel.pops={n:`Dad (${h.pStage})`,role:'Parent',r:h.bond};s.heir.pid='pops';s.heir.looks.pops=h.pLook}
  }
  h.sibs.forEach((n,i)=>{s.rel['sib'+i]={n:`${n} (sibling)`,role:'Sibling',r:60}});
  s.rel.tre={n:'Uncle Tre',role:'Family friend · your parent\'s day one',r:62};s.tre={ch:99,last:0,done:'heir'};
  s.flags.heir=1;
  setTimeout(()=>{if(!S)return;ach('gen2');if(S.gen>=3)ach('gen3');
    log(`Generation ${S.gen}. Your ${h.pF?'mom':'dad'} was <b>${esc(h.pStage)}</b>. ${h.alive?'They\'re still around.':'They\'re gone now.'}`,'big');
    if(h.cash>0)log(`You inherited ${usd(h.cash)}.`,'good');
    render();save()},0);
};
})();
