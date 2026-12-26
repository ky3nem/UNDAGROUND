// UNDAGROUND · THE PHONE (v10.0) — a phone you can actually use. Texts you answer, video calls with the people
// in your life, a camera, a map, a bank, a notes app that helps your next song, a game, and a battery that dies.
// Texts wait for you: a question somebody sends is saved as its kind plus its details, and rebuilt when you open it.
// Every app, business, number and person in here is made up.
'use strict';
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LK=o=>Object.assign({},DEFLOOK,o||{});
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const MONS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const C=(id,o)=>{CINE[id]=mkScene(Object.assign({greet:false},o))};
Object.assign(ACH,{ph_carl:'Not Carl',ph_zero:'Nobody left on read',ph_goose:'Faster than the goose',ph_dead:'Died at 1%',ph_pics:'Camera roll',ph_mom:'Called your mom',ph_bars:'Notes app poet',ph_duo:'Say cheese',ph_squad:'Everybody get in',ph_wall:'Wall of friends'});

// ---------- state ----------
const MODELS=[{n:'Brick 4',d:'Your cousin had it first. The battery is a rumor.',cost:0,k:1.35,cam:0},{n:'Slab 9',d:'Normal battery. A camera that can see.',cost:900,k:1,cam:10},{n:'Slab 12 Ultra',d:'Lasts all month. Makes everybody look rested.',cost:2600,k:.6,cam:22}];
const ens=()=>{if(!S)return null;if(!S.phone)S.phone={pid:Math.random().toString(36).slice(2,9),bat:100,model:0,crack:0,cs:0,wall:0,ring:0,dnd:0,th:{},notes:[],bars:0,calls:[],hs:0,used:{},seen:{},tx:[],lm:S.money,call:null,leak:null,carl:0};return S.phone};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();ens()};
const P=()=>ens();
const once=k=>P().used[k]===S.months;            // already did this one this month
const mark=k=>{P().used[k]=S.months};
const use=n=>{const p=P();p.bat=Math.max(0,p.bat-n*MODELS[p.model].k);if(p.bat<=0){p.bat=0;ach('ph_dead')}};
const clock=()=>{const m=Math.round(600+(100-P().bat)*10.2)%1440,h=Math.floor(m/60);return `${h%12||12}:${String(m%60).padStart(2,'0')}`};
const N=id=>S.rel[id]?S.rel[id].n.replace(/\s*\(your kid\)/,''):id==='wrong'?'Denise (?)':id==='grp'?'the basement':id==='homie'&&S.set?S.set.homie:(P().th[id]&&P().th[id].n)||'Unknown';
const FRI=()=>window.FRIENDS||{};
const isF=id=>!!(FRI()[id]&&S.friends&&S.friends[id]&&S.friends[id].met&&S.rel[id]);
const kidAge=id=>{const k=(S.kids||[]).find(x=>x.id===id);return k?Math.floor((S.months-k.born)/12)+(k.age0||0):0};
const role=id=>['mom','tre','partner','dez'].includes(id)?id:String(id).startsWith('kid')?'kid':isF(id)?'friend':PRODUCERS.some(p=>p.id===id)?'producer':(S.rivals||[]).some(r=>r.id===id)?'rival':S.rel[id]?'other':'unk';
const inTouch=()=>Object.keys(S.rel).filter(id=>{const r=role(id);return r==='kid'?kidAge(id)>=7:r==='rival'?S.rel[id].r>=15||P().th[id]:r!=='other'});
const lookFor=id=>{const t=P().th[id];return id==='wrong'?DEN:t&&t.look?LK(t.look):window.lookOf?lookOf(id):LK({})};

// ---------- messages ----------
// w: 0 them, 1 you, 2 what it did to you · s: who said it, in the group
const th=(id,n)=>{const p=P();if(!p.th[id])p.th[id]={m:[],q:null,u:0,mo:S.months};if(n)p.th[id].n=n;return p.th[id]};
const put=(id,w,t,s)=>{const h=th(id);[].concat(t).forEach(x=>{const o={w,t:x,m:S.months};if(s)o.s=s;h.m.push(o)});if(h.m.length>40)h.m.splice(0,h.m.length-40);h.mo=S.months+Math.random()/2};
const unread=()=>S&&S.phone?Object.values(S.phone.th).reduce((a,h)=>a+(h.u?1:0),0)+(S.soc&&S.soc.dm?S.soc.dm.length:0):0;
// what a choice changed, worked out by comparing before and after
const SK={money:'$',fans:'fans',rep:'rep',clout:'clout',mood:'mood',health:'health',hype:'hype',heat:'heat',skill:'flow',prod:'beats'};
function delta(f,id){const a={};for(const k in SK)a[k]=S[k];const r=id&&S.rel[id]?S.rel[id].r:null,b0=P().bars,out=f(),d=[];
  for(const k in SK){const v=Math.round(S[k]-a[k]);if(v)d.push(k==='money'?(v>0?'+':'−')+usd(Math.abs(v)):`${v>0?'+':'−'}${fmt(Math.abs(v))} ${SK[k]}`)}
  if(r!=null&&S.rel[id]){const v=S.rel[id].r-r;if(v)d.unshift(`${N(id).split(' ')[0]} ${v>0?'+':'−'}${Math.abs(v)}`)}
  if(P().bars>b0)d.push(`+${P().bars-b0} bar${P().bars-b0>1?'s':''} saved`);
  return {out,d:d.join(' · ')}}

const T=[];// every text somebody can send you: r who, c when, m what, ch [button, what you send, what happens → their reply]
const tx=(k,r,m,ch,o)=>T.push(Object.assign({k,r,m,ch,w:3,cd:11},o||{}));
const R=(id,n)=>relAdd(id,n);
tx('mom_eat','mom',()=>['did you eat','real food','not gas station food'],[
  ['Yes ma\'am','yes ma\'am',()=>{R('mom',3);return 'good. send a picture of the plate'}],
  ['Define real','define real',()=>{R('mom',1);add('mood',2);return ['do not play with me','i am leaving a plate in the oven']}],
  ['I\'ll cook tonight','i\'ll cook tonight',()=>{R('mom',4);add('health',3);return 'ok chef. call me when the smoke alarm goes off'}]]);
tx('mom_church','mom',()=>['i played your song for the ladies at church',`the one called "${esc((released().slice(-1)[0]||{}).t)}"`,'which one is the clean version'],[
  ['Send the clean one','that one doesn\'t have a clean version. i\'ll make you one',()=>{R('mom',8);add('rep',1);return 'sister Paulette has already requested it at her birthday'}],
  ['There isn\'t one','mom. there isn\'t one',()=>{R('mom',-2);add('mood',3);return ['oh','OH','they know all the words now']}],
  ['Which part did they like','what part did they like',()=>{R('mom',4);add('mood',5);return 'the part where you stop'}]],{c:()=>released().length>0,cd:30});
tx('mom_pic','mom',()=>['i posted your baby picture','the bathtub one','it has 340 likes. is that good'],[
  ['Take it DOWN','mom take it DOWN',()=>{R('mom',-3);add('clout',1);return 'but your little fans are being so nice'}],
  ['That\'s really good','that\'s really good actually',()=>{R('mom',5);add('fans',Math.round(30+S.fans*.004));return 'i am a influencer'}],
  ['Tag me','tag me',()=>{R('mom',4);add('clout',3);add('fans',Math.round(50+S.fans*.006));return 'how'}]],{cd:30});
tx('mom_fridge','mom',()=>['the fridge is making the noise again','dont worry about it','just telling you'],[
  ['Buy her a new one ($700)','a new one is coming thursday',()=>{S.money-=700;R('mom',14);add('mood',4);return ['you did not have to do that','it has a SCREEN on it','why does it have a screen on it']},{ok:s=>s.money>=700,t:'$700'}],
  ['Tell her to hit it','hit it on the left side',()=>{R('mom',2);return 'it worked. your father used to do that'}],
  ['Leave her on read','👍',()=>{R('mom',-5);return 'ok'}]]);
tx('mom_mask','mom',()=>['why are you wearing a ski mask on the computer','is it cold in there'],[
  ['It\'s a look','it\'s a look mom',()=>{R('mom',1);return 'it is a rash is what it is'}],
  ['Take it off for her','ok i took it off',()=>{R('mom',5);if(S.thug)S.thug.img=Math.max(0,S.thug.img-3);return 'there\'s my baby'}],
  ['It\'s for the streets','it\'s for the streets',()=>{add('mood',2);return ['which street','we live on a cul de sac']}]],{c:()=>S.thug&&S.thug.img>=30,w:6,cd:24});
tx('mom_proud','mom',()=>['i know you\'re busy','i just wanted to say i\'m proud of you','that\'s all. go to bed'],[
  ['I love you','i love you',()=>{R('mom',8);add('mood',10);return 'i love you more. go to BED'}],
  ['Who is this','who is this',()=>{R('mom',2);add('mood',6);return 'i will come over there'}]],{cd:26});
tx('tre_pull','tre',()=>['yo','you up','pull up i got wings'],[
  ['On my way','otw save me the flats',()=>{R('tre',5);add('mood',6);add('health',-1);return ['too late','there\'s four drums and a celery']}],
  ['In the booth','in the booth rn',()=>{R('tre',-1);add('skill',1);return 'say less. bring me the verse tomorrow'}],
  ['Bring them here','bring em to the studio',()=>{R('tre',4);add('mood',4);return 'i\'m outside. i been outside'}]]);
tx('tre_fifty','tre',()=>['aye you got 50 til friday'],[
  ['Send it','sent. don\'t say friday if you don\'t mean friday',()=>{S.money-=Math.min(S.money,50);R('tre',5);P().used.tre50=S.months+1;return 'friday like THIS friday or friday friday'}],
  ['Which Friday','which friday',()=>{R('tre',1);add('mood',3);return 'don\'t worry bout which one'}],
  ['No','you still got my hoodie',()=>{R('tre',-2);return 'that\'s OUR hoodie'}]]);
tx('tre_paid','tre',()=>['sent u that 50 back','plus 10 for the wait. don\'t say i never did nothing'],[
  ['Who is this','who is this and what did you do with tre',()=>{S.money+=60;R('tre',4);add('mood',4);return 'growth'}],
  ['Keep it','keep it bro',()=>{R('tre',8);return 'bet. i already spent it'}]],{c:()=>P().used.tre50&&P().used.tre50<=S.months,w:40,cd:12,a:()=>{delete P().used.tre50}});
tx('tre_lyric','tre',()=>['am i the "clown in the passenger seat"','on the new song','be honest'],[
  ['It\'s a metaphor','it\'s a metaphor',()=>{R('tre',-2);return 'for what. a clown in a passenger seat?'}],
  ['Yes','yes',()=>{R('tre',3);add('mood',4);return ['lmaoooo','ok that\'s fire tho. where my percentage']}],
  ['Give him a credit','you got a writing credit on it',()=>{R('tre',10);return 'mama i made it'}]],{c:()=>released().length>0,cd:20});
tx('tre_fake','tre',()=>['bro why you telling people we outside like that','we was in the drama club'],[
  ['Delete this','delete this',()=>{R('tre',1);return 'deleted. it\'s in my heart tho'}],
  ['Let me have it','let me have this one',()=>{R('tre',-2);if(S.thug)S.thug.sus=Math.min(100,S.thug.sus+4);return 'i\'m just saying somebody got the yearbook'}],
  ['You\'re right','you right. i\'ll chill',()=>{R('tre',6);if(S.thug){S.thug.img=Math.max(0,S.thug.img-8);S.thug.sus=Math.max(0,S.thug.sus-8)}return 'love u bro. you was a great tree in the fall play'}]],{c:()=>window.THUG&&THUG.gap()>25,w:7,cd:20});
tx('par_morning','partner',()=>['good morning','you talk in your sleep','you said "run the beat back" and then you apologized'],[
  ['Who did I apologize to','who did i apologize to',()=>{R('partner',4);add('mood',4);return 'the beat'}],
  ['Breakfast?','breakfast. my treat',()=>{S.money-=Math.min(S.money,40);R('partner',7);add('mood',5);return 'already dressed 🖤'}],
  ['Seen','k',()=>{R('partner',-6);return 'k?'}]]);
tx('par_comment','partner',()=>['who is "ur gf doesnt know me 😘"','in your comments','twelve times'],[
  ['Just a fan','a fan with a lot of time',()=>{if(S.cheat){R('partner',-10);return 'funny. they knew the name of your dog'}R('partner',-1);return 'mhm'}],
  ['Block them and send proof','blocked. here\'s the screenshot',()=>{R('partner',7);return 'ok the screenshot was a nice touch'}],
  ['You\'re the only one','you\'re the only one i answer',()=>{R('partner',5);add('mood',3);return 'you answered me four hours late'}]],{c:()=>S.fans>2000});
tx('par_song','partner',()=>['is the new one about me','be careful how you answer'],[
  ['Every one of them','every one of them is about you',()=>{R('partner',6);return 'the one called "'+esc(pk(released()).t)+'"??'}],
  ['It\'s about an ex','it\'s an old song',()=>{R('partner',-7);return 'it came out this year'}],
  ['It\'s about Tre','it\'s about tre honestly',()=>{R('partner',4);add('mood',4);return 'he does sound toxic'}]],{c:()=>released().length>0});
tx('dez_offer','dez',(c)=>[`club in the next city. ${usd(c.p)}. tonight`,'their headliner has food poisoning','yes or no i have them on the other line'],[
  ['Yes','yes. send the address',c=>{S.money+=c.p;add('health',-5);add('rep',2);add('fans',Math.round(80+S.fans*.004));return 'you killed it. the promoter cried. i got it in cash'}],
  ['Ask for double','tell them double',c=>{if(chance(.45)){S.money+=c.p*2;add('health',-5);add('rep',2);return 'they said yes before i finished the sentence. we\'re undercharging'}return 'they went with a magician'}],
  ['I need sleep','i need to sleep dez',()=>{add('health',4);add('mood',3);R('dez',-1);return 'respect. sleep is a business expense'}]],{pre:()=>({p:Math.round(400+S.fans*.012)}),cd:8});
tx('dez_tweet','dez',()=>['stop posting','whatever you\'re about to post. don\'t'],[
  ['Post it','too late',()=>{add('hype',8);add('clout',2);add('rep',-2);R('dez',-2);return 'i just felt it leave the building'}],
  ['Don\'t post it','ok',()=>{R('dez',4);return 'thank you. i can hear my kids again'}]]);
tx('prod_file','producer',c=>['new one','its called final_FINAL_7_real_USE THIS ONE','dont ask about 1 through 6'],[
  ['What happened to 1–6','what happened to 1 through 6',c=>{R(c.id,3);add('prod',1);return 'i said dont ask'}],
  ['It\'s hard. I\'m using it','this is crazy. im using it',c=>{R(c.id,5);S.inv.pack=(S.inv.pack||0)+1;return 'say less. tag me or ill cry'}],
  ['Send the drums','send just the drums',c=>{R(c.id,1);add('prod',2);return 'the drums ARE the beat'}]]);
tx('prod_owe','producer',c=>[`so about that beat money`,`${usd(c.p)} remember`,'no pressure. some pressure'],[
  ['Pay it','sent. my bad',c=>{S.money-=c.p;R(c.id,9);return 'real one. everybody else said "exposure"'},{ok:(s,c)=>s.money>=c.p,t:'the money'}],
  ['Next month','i got you next month',c=>{R(c.id,-5);return 'thats what the calendar said last month too'}],
  ['Give points instead','lets do points on the song',c=>{R(c.id,3);return 'points on what. ...ok actually yeah'}]],{pre:()=>({p:Math.round(clamp(80+S.fans*.004,80,4000))}),c:()=>released().length>0});
tx('riv_wrong','rival',c=>[`${esc(S.stage)} is SO mid bro i cant`,'like who is buying this','wait'],[
  ['I am right here','i\'m right here',c=>{R(c.id,-4);add('clout',2);return ['wrong chat','i meant a different '+esc(S.stage)]}],
  ['Screenshot it','thank you for the content',c=>{R(c.id,-14);add('hype',9);add('clout',3);return 'delete that. DELETE THAT'}],
  ['Agree with them','honestly the second verse needed work',c=>{R(c.id,9);add('mood',3);return ['...it wasnt that bad','second verse was actually kinda hard']}]],{w:3,cd:12});
tx('riv_flow','rival',()=>['so you just gon use my flow like that'],[
  ['You don\'t own triplets','you don\'t own that flow',c=>{R(c.id,-7);add('clout',2);P().leak={n:N(c.id),m:S.months};return 'ok. remember you said that'}],
  ['Truce','no smoke. i respect what you do',c=>{R(c.id,11);return '...damn. ok. same'}],
  ['Send the invoice','send me the invoice',c=>{R(c.id,-3);add('mood',4);return 'im actually looking up how to make one'}]],{c:()=>released().length>0});
tx('kid_phone','kid',()=>['can i get a phone','i\'m texting u from a phone but its not mine'],[
  ['Whose phone is that','whose phone is that',c=>{R(c.id,3);return 'the teachers'}],
  ['Buy them one ($500)','ok. a small one',c=>{S.money-=500;R(c.id,14);return 'ALREADY PICKED IT OUT'},{ok:s=>s.money>=500,t:'$500'}],
  ['When you\'re older','when you\'re 13',c=>{R(c.id,-3);return 'thats what you said when i was '+Math.max(4,kidAge(c.id)-3)}]],{cd:30});
tx('kid_song','kid',()=>['my friend said your song is cringe','i hit him with a dodgeball'],[
  ['Good','...good',c=>{R(c.id,7);add('mood',4);return 'thats what i thought youd say'}],
  ['Say sorry to him','you gotta say sorry',c=>{R(c.id,2);add('rep',1);return 'i said sorry for the dodgeball. not for the reason'}]],{cd:20});
// friends, each in their own voice
const fx=(id,k,m,ch,o)=>tx('f_'+id+'_'+k,'f:'+id,m,ch,o);
fx('infant','curb',()=>['corner store. five minutes','bring a pen'],[
  ['Bring the pen','bringing two. you lose yours',()=>{R('infant',6);P().bars++;return ['we wrote on receipts','yours was almost good']}],
  ['It\'s raining','it\'s raining',()=>{R('infant',-2);return 'sad songs dont write themselves inside bro'}]]);
fx('infant','cry',()=>['if u tell anyone i cried at the bridge of ur song','ur dead'],[
  ['You cried?','you CRIED?',()=>{R('infant',2);add('mood',5);return 'i had something in both my eyes'}],
  ['Never heard of you','who is this',()=>{R('infant',7);return 'good.'}]],{c:()=>released().length>1,cd:24});
fx('beam','boom',()=>['boom','boom boom','you know what i mean'],[
  ['Boom','boom',()=>{R('beam',7);add('mood',6);return 'FINALLY somebody get it'}],
  ['I don\'t','i don\'t',()=>{R('beam',2);add('mood',3);return 'its cool. it aint for the brain'}]]);
fx('beam','sign',()=>['yo i just passed a stop sign','it told me to stop','i said make me'],[
  ['Are you driving','are you DRIVING right now',()=>{R('beam',3);return 'nah im walking. i did stop tho'}],
  ['Put that in a song','that\'s a hook',()=>{R('beam',5);P().bars++;return 'STOP SIGN. MAKE ME. boom'}]],{cd:16});
fx('webb','one',()=>['listened again.','track two. third line. that\'s you. the rest is somebody else.'],[
  ['What do I do','so what do i do',()=>{R('webb',4);add('skill',2);return 'more third lines.'}],
  ['The rest is me too','the rest is me too',()=>{R('webb',2);add('rep',1);return 'then prove it.'}]],{c:()=>released().length>0});
fx('smudgo','live',()=>['CHAT WANTS YOU','ANSWER THE PHONE','im live. they can see this text'],[
  ['Hi chat','hi chat',()=>{R('smudgo',6);add('fans',Math.round(60+S.fans*.006));add('hype',5);return 'THEY SAID HI BACK. ALL OF THEM. AT ONCE'}],
  ['Send something embarrassing','tell chat you still sleep with the light on',()=>{R('smudgo',3);add('clout',3);add('mood',4);return 'thumbs down. way down. (they clipped it)'}]],{cd:8});
fx('solo','mama',()=>['aye','where ya mama at'],[
  ['Home. Why','she home. why',()=>{R('solo',4);return 'good. grab her'}],
  ['Right here','she right here she said hi',()=>{R('solo',9);add('mood',4);return ['tell her i said hey','then grab her']}],
  ['Leave my mama alone','leave my mama out of this',()=>{R('solo',2);return 'respect. thats how u supposed to be bout ya mama'}]],{cd:7});
fx('rbmax','kick',()=>['chat picked your next beat','its just me hitting a desk','its crazy tho'],[
  ['Send the desk','send the desk',()=>{R('rbmax',6);S.inv.pack=(S.inv.pack||0)+1;return 'desk.wav sent. use the second hit'}],
  ['Chat is wrong','chat is wrong',()=>{R('rbmax',3);add('clout',2);return 'im telling them you said that. type 1 if thats rude'}]],{cd:10});
fx('scare','twice',()=>['made 9 beats today','counted em twice','one of em only got one sound in it'],[
  ['Send the one-sound one','send the one with one sound',()=>{R('scare',6);add('prod',2);return 'nobody ever ask for that one. thats how i know u hear it'}],
  ['Rookie numbers','rookie numbers',()=>{R('scare',4);add('mood',3);return 'rookie of the YEAR numbers'}]],{cd:10});
// people whose number you don't have
tx('unk_pack','unk',()=>['ParcelDash: your package is held at our facility.','Pay $1.99 to release: parcel-dash.totally-real'],[
  ['Pay the $1.99','ok paid',()=>{const k=Math.max(2,Math.round(S.money*.06));S.money=Math.max(0,S.money-k);return `You were charged ${usd(k)}. There was no package.`}],
  ['What package','what package',()=>{add('mood',2);return 'the package'}],
  ['Report it','STOP',()=>'You have been unsubscribed from ParcelDash. Welcome to ParcelDash VIP.']],{cd:9,n:'ParcelDash',w:4});
tx('unk_fan',"unk",()=>['is this really you','i got this number from a guy at a gas station','i told him i would only use it once'],[
  ['Yeah it\'s me','it\'s me. don\'t post it',()=>{add('rep',2);add('fans',Math.round(20+S.fans*.002));add('mood',4);return ['i wont','im shaking','ok bye. thats all i wanted']}],
  ['Wrong number','wrong number',()=>{add('mood',-1);return 'you type exactly like the captions'}],
  ['Which gas station','which gas station',()=>{add('mood',3);return 'the one with the good chicken'}]],{c:()=>S.fans>3000,cd:12,n:'(555) 0147'});
tx('unk_ar','unk',c=>['hey superstar. kira from a label you\'ve heard of','love what you\'re doing. LOVE it','what are you doing thursday'],[
  ['Which label','which label',()=>{add('clout',2);return 'let\'s not get stuck on names'}],
  ['Send an offer in writing','send it in writing',()=>{add('rep',4);return 'wow ok. nobody has ever said that to me'}],
  ['Lunch. You\'re paying','lunch. you pay',()=>{add('health',2);add('mood',4);add('clout',1);return 'see you thursday superstar!! (she forgot your name twice. the pasta was great)'}]],{c:()=>S.fans>6000&&!S.label,cd:14,n:'Kira?? (label)'});
tx('unk_survey','unk',()=>['On a scale of 1 to 10, how likely are you to recommend SLAB MOBILE to a friend?'],[
  ['10','10',()=>'Thank you! A representative will call you every day.'],
  ['0','0',()=>{add('mood',2);return 'We\'re sorry to hear that! A representative will call you every day.'}],
  ['I have no friends','i have no friends',()=>{add('mood',-2);return 'We have recorded your answer as "7".'}]],{cd:20,n:'SLAB MOBILE',w:2});
tx('homie_hush','homie',()=>['dont text nothing you wouldnt say to a judge','just a reminder. for everybody'],[
  ['Understood','understood',()=>{if(S.set)S.set.loyal=clamp(S.set.loyal+5,0,100);add('heat',-4);return '👍'}],
  ['About what','about what',()=>{if(S.set)S.set.loyal=clamp(S.set.loyal-4,0,100);return 'see. thats exactly the kind of question'}]],{c:()=>MAT()&&S.gang&&S.set,cd:14});
tx('homie_cook','homie',()=>['cookout sunday. whole block','you on ice. last year you was on ice and there was no ice'],[
  ['Bring ice','six bags',()=>{S.money-=Math.min(S.money,30);if(S.set)S.set.loyal=clamp(S.set.loyal+8,0,100);add('mood',7);return 'you brought 6 bags of ice and 0 cups. progress'}],
  ['Bring $300 of meat','i got the meat',()=>{S.money-=300;if(S.set){S.set.loyal=clamp(S.set.loyal+14,0,100);S.set.cred+=3}add('mood',8);return 'somebody grandma just asked who raised you. in a good way'},{ok:s=>s.money>=300,t:'$300'}]],{c:()=>MAT()&&S.gang&&S.set,cd:14});
// the group chat: [who, what]
const GP=()=>['tre','nyx'].concat(Object.keys(FRI()).filter(isF)).filter(id=>S.rel[id]);
tx('grp_name','grp',()=>[['tre','we changing the group name'],['nyx','to what'],['tre','thats why im texting yall']],[
  ['"Tre\'s Problems"','tre\'s problems',()=>{R('tre',-1);R('nyx',4);add('mood',5);return [['nyx','approved'],['tre','i hate it here']]}],
  ['"The Basement 2"','the basement 2',()=>{R('tre',3);R('nyx',1);return [['tre','why 2'],['nyx','what happened to the first one'],['tre','DONT ask about the first one']]}],
  ['Leave the group','You left the group',()=>{R('tre',-3);R('nyx',-3);add('mood',2);return [['tre','gone'],['nyx','undo that'],['tre','undone']]}]],{cd:20});
tx('grp_beat','grp',()=>[['nyx','be honest'],['nyx','is this beat good [voice memo 0:14]'],['tre','thats your washing machine']],[
  ['Rap over it','i\'m rapping over it',()=>{R('nyx',6);P().bars++;return [['nyx','SEE'],['tre','the spin cycle kinda go crazy ngl']]}],
  ['It\'s the washing machine','that is a washing machine',()=>{R('nyx',2);R('tre',4);add('mood',5);return [['nyx','its layered'],['tre','with a SOCK']]}]],{cd:14});
tx('grp_mov','grp',()=>[['tre','who took my charger'],['tre','i\'m at 4%'],['tre','3 now. from typing this']],[
  ['It was me','me. my bad',()=>{R('tre',-2);P().bat=Math.min(100,P().bat+25);return [['tre','i KNEW it'],['tre','2%']]}],
  ['Blame nyx','nyx had it last',()=>{R('nyx',-4);R('tre',3);add('mood',4);return [['nyx','i will remember this'],['tre','1']]}],
  ['Say nothing','👀',()=>{add('mood',3);return [['nyx','and somebody\'s sitting on 100% saying nothing']]}]],{cd:14});
tx('grp_song','grp',()=>[['tre',`"${esc((released().slice(-1)[0]||{}).t)}" came on at the gas station`],['tre','i told the cashier i know you'],['nyx','what he say'],['tre','he said that\'s $14']],[
  ['Did he like it','did he like it',()=>{add('mood',6);R('tre',3);return [['tre','he turned it up'],['tre','then he turned it down because the phone rang. but UP first']]}],
  ['Tre pay the man','tre pay the man',()=>{R('tre',2);add('mood',4);return [['tre','working on it'],['nyx','he just requested 14 from me']]}]],{c:()=>released().length>0,cd:16});

// ---------- the wrong number: Denise thinks you're Carl ----------
const DEN=LK({body:'f',skin:'#6e432a',hair:'bob',hairCol:'#777',eyes:'specs',top:'polo',topCol:'#8a2a5a',bottom:'flare',botCol:'#333',shoes:'runner'});
const CARL=LK({skin:'#c48b62',hair:'bald',beard:'full',eyes:'specs',top:'polo',topCol:'#3a6a8a',bottom:'shorts',botCol:'#c9b79a',shoes:'runner',shoeCol:'#eee'});
const DN=[
 {m:['Hey Carl it\'s Denise from the block committee','You still bringing the potato salad Sunday?'],ch:[
   ['Wrong number','you have the wrong number',()=>{add('mood',2);return ['Very funny Carl','No raisins this time']}],
   ['Yes','yes',()=>{add('mood',3);return ['Thank you Carl. LARGE please','No raisins this time']}],
   ['Who is Carl','who is carl',()=>{add('mood',3);return ['Carl.','No raisins.']}]]},
 {m:['Carl I need a head count for Sunday','It keeps getting moved because of the rain','Are you bringing Linda'],ch:[
   ['Linda and I are done','me and linda are taking some space',()=>{add('mood',4);return ['OH CARL','I never liked her. I\'m telling the ladies']}],
   ['Linda is coming','yes linda will be there',()=>{add('mood',2);return 'She owes me a casserole dish. Tell her I KNOW'}],
   ['I\'m really not Carl','ma\'am i am a rapper',()=>{add('mood',4);return ['Carl we have talked about this','You work at the water department']}]]},
 {m:['Carl WHY is Linda calling me crying','What did you do'],ch:[
   ['Tell her I\'m sorry','tell her i\'m sorry. for everything',()=>{add('mood',4);add('rep',1);return ['She said she forgives you','She said you never talk like this','She is making the casserole']}],
   ['I found music','i found music denise',()=>{add('mood',5);return ['Is this about the banjo']}],
   ['This has gone too far','this has gone too far',()=>{add('mood',3);return 'That\'s what LINDA said'}]]},
 {m:['This is Carl','The real one','Why does everyone think I\'m bringing potato salad','And why is my wife being so nice to me'],ch:[
   ['You\'re welcome, Carl','you\'re welcome carl',()=>{add('mood',6);return ['I haven\'t felt this alive in twenty years','Denise says it\'s this Sunday for sure. I think you should come']}],
   ['No raisins','no raisins',()=>{add('mood',5);return ['...','You too, huh','Sunday. You should come. I mean it']}]]}];
C('ph_cookout',{scene:'street',opts:{label:'Block party · Sunday night',dry:1,sign:'POTLUCK',npcs:[{look:DEN,mode:'talk'},{look:CARL,mode:'laugh'},{look:LK({body:'f',skin:'#e0b28c',hair:'long',hairCol:'#8a5a3a',top:'polo',topCol:'#e8e6e0',bottom:'skirt',botCol:'#3a5a7a',shoes:'runner'}),mode:'idle'}]},music:'calm',lines:()=>['Folding tables. Forty strangers. One extremely large potato salad.','Denise: "So YOU\'RE Carl."','Carl is standing right next to you. He\'s holding a banjo.','Denise: "Both of you sit down. You\'re too skinny."']});

// ---------- what people say back ----------
const WG={mom:['i\'m good baby. did you eat','watching my show. call me after','who is this. just kidding. hi baby'],tre:['chillin. you?','at the crib. nothing. everything','bored. come outside'],partner:['thinking about you. and tacos','hi 🖤','come home'],dez:['working. are YOU working','three emails, two fires, one of them literal'],kid:['nothing','HI','can i have money'],
 producer:['making something ugly. you\'d like it','80 bpm and a dream','render bar at 94%. dont breathe'],rival:['...hey','working. you should try it','what you want'],other:['good. you?','can\'t complain. i do though']};
const PIC={mom:['so good looking. fix your collar','i\'m making this the lock screen','is that a new tattoo'],tre:['who took this. it goes','bro said 🧍','crop me in'],partner:['saved it','oh so you look like THAT today','send the other ones'],dez:['do not post that. post that. wait. yes'],kid:['LOL','why is your face like that'],producer:['album cover. im serious','the lighting is mixed well'],rival:['ok and','...where you get the jacket'],other:['nice','🔥']};
const lineOf=(tab,id)=>isF(id)&&tab===WG&&FRI()[id].quotes?pk(FRI()[id].quotes):pk(tab[role(id)]||tab.other);

// ---------- calls ----------
const vq=()=>vault().filter(g=>!g.fb);
const play4=id=>['Play them something new',()=>{const g=pk(vq()),k=grade(g.q);g.fb=1;R(id,4);const up=ri(1,3);g.q=clamp(g.q+up,1,99);return [`[You hold the phone up to the speaker. "${esc(g.t)}" plays.]`,g.q>=80?'"Stop. Drop that tomorrow. I\'m not even joking."':g.q>=55?`"Okay. OKAY. Turn the second hook up a little." (${k}, now a bit better)`:'"...The beginning is good. The part before it starts."']},{ok:()=>vq().length>0,t:'a new vault song'}];
const CV={
 mom:[{o:()=>['"Well look who found the phone."','"Hold it up. I can only see your forehead."'],ch:[
   ['Tell her the truth',()=>{R('mom',7);add('mood',11);return ['You talk for an hour. She mostly listens.','"You don\'t have to be anybody else with me. You know that."']}],
   ['Say everything\'s great',()=>{R('mom',2);add('mood',2);return ['"Mhm."','"Your voice does that thing when you lie. Eat something."']}],
   ['Ask for the recipe',()=>{R('mom',5);add('health',5);return ['"Which one? The good one? Write this down."','"No measurements. You\'ll feel it."']}]]}],
 tre:[{o:()=>['"Yo! Wait, don\'t look at my room."','"Aight what\'s good. Talk to me."'],ch:[
   ['Talk about nothing',()=>{R('tre',6);add('mood',7);return ['Forty minutes. A ranking of every gas station in the city.','"This is why you\'re my best friend. You take this seriously."']}],
   ['Ask what people are saying',()=>{R('tre',2);const g=window.THUG&&THUG.gap()>20;return [g?'"Honestly? They asking if you really like that. I said yeah. I said it fast."':'"They saying you\'re really doing it. My barber brought YOU up."',g?'"Maybe chill on the mask for a week."':'"I acted like it was normal. I almost cried."']}],
   play4('tre')]}],
 partner:[{o:()=>['"Hey, you."','"You look tired. Good tired or bad tired?"'],ch:[
   ['Stay on until you fall asleep',()=>{R('partner',9);add('mood',8);add('health',2);return ['Neither of you hangs up.','"You snore on beat, by the way."']}],
   ['Tell them about the song',()=>{R('partner',5);P().bars++;return ['"Say that line again. The one about the porch light."','"Keep that one."']}],
   ['Say you\'re busy',()=>{R('partner',-7);return ['"You called me."','"...Okay. Call me when you\'re not."']}]]}],
 dez:[{o:()=>['"If this is about money, yes. If this is about feelings, call your mother."'],ch:[
   ['Ask for a better show',()=>{R('dez',2);add('hype',5);add('rep',1);return ['"I\'ll make three calls. One of them will hate me."','"You\'re on a real flyer next month. Your name\'s spelled right and everything."']}],
   ['Ask how he\'s doing',()=>{R('dez',9);add('mood',4);return ['Nobody says anything for a second.','"...Nobody ever asks me that. My knee\'s bad. Thank you."']}],
   play4('dez')]}],
 kid:[{o:()=>['"HI. Look. LOOK. It\'s a worm."'],ch:[
   ['Look at the worm',c=>{R(c.id,9);add('mood',8);return ['You look at the worm for eleven minutes.','"His name is also '+esc(S.stage)+'."']}],
   ['Help with homework',c=>{R(c.id,6);const k=(S.kids||[]).find(x=>x.id===c.id);if(k)k.smart=(k.smart||30)+3;return ['Fractions. You are both learning.','"My teacher said a grown-up can\'t do it for me. I said don\'t worry, you can\'t."']}],
   ['Sing them something',c=>{R(c.id,7);const k=(S.kids||[]).find(x=>x.id===c.id);if(k)k.tal=(k.tal||10)+2;return ['You do the hook. The clean one.','"Do the other one. The one Grandma said not to."']}]]}],
 friend:[{o:c=>['"'+esc(pk(FRI()[c.id].quotes))+'"'],ch:[
   ['Catch up',c=>{R(c.id,6);add('mood',5);return ['You were only going to talk for five minutes.','"'+esc(pk(FRI()[c.id].quotes))+'"']}],
   ['Ask for advice',c=>{R(c.id,3);if(chance(.5))add('skill',2);else add('prod',2);return ['It isn\'t exactly advice. It works anyway.','"'+esc(pk(FRI()[c.id].quotes))+'"']}],
   null]}],
 producer:[{o:()=>['"Can you hear this? Wait. Can you hear it NOW?"'],ch:[
   ['Hum them a melody',c=>{R(c.id,4);add('prod',2);S.inv.pack=(S.inv.pack||0)+1;return ['You hum it four different ways.','"The third one. I\'m building it right now. Don\'t hang up."']}],
   ['Ask what\'s hot',c=>{R(c.id,2);add('prod',1);return [`"${esc(GN(S.trend))}. Everybody wants it till about spring."`,'"Then they\'ll want whatever I made last year."']}],
   null]}],
 rival:[{o:()=>['"...Why are you calling me? Who calls?"'],ch:[
   ['Say you respect them',c=>{R(c.id,10);add('rep',1);return ['"Is somebody recording this?"','"...Same. Don\'t tell anybody."']}],
   ['Offer a song',c=>{R(c.id,6);add('hype',4);return ['"Us two? They\'d lose their minds."','"Send me something. If it\'s trash I\'m posting it."']}],
   ['Breathe and hang up',c=>{R(c.id,-6);add('mood',5);add('clout',1);return ['You breathe. They breathe.','They posted about it within the hour.']}]]}],
 unk:[{o:()=>['"Hi! We\'ve been trying to reach you about your tour bus warranty."'],ch:[
   ['Keep them talking',()=>{add('mood',7);return ['Fifty minutes. He tells you about his divorce.','"You know what? Your bus is covered. On me."']}],
   ['I don\'t own a bus',()=>{add('mood',2);return ['"That\'s exactly why this offer is so good."']}],
   ['Offer him a job',()=>{add('clout',1);add('mood',4);return ['"...Is there dental?"','He says he\'ll think about it. He sounded serious.']}]]}]};
const PLACE={mom:['therapy',{},'sittalk'],tre:['street',{},'talk'],partner:['bedroom',{},'talk'],dez:['office',{},'talk'],kid:['bedroom',{},'talk',[1.12,1.92,1.44,.18]],friend:['bedroom',{},'talk'],producer:['studio',{},'talk',[.78,1.66,1.5,.98]],rival:['studio',{},'talk',[.78,1.66,1.5,.98]],unk:['office',{},'talk']};

// ---------- finish the bar ----------
const BARS=[
 ['They said I wouldn\'t make it past the front porch light',['now the whole block hums the hook on a Saturday night',3],['now I have a much larger porch, and it\'s quite bright',1],['I like porches',0]],
 ['Mama kept the receipts for every dream I couldn\'t buy',['so I pay it back in full every time I touch the sky',3],['and the return window is ninety days, I don\'t know why',1],['she has a drawer for them',0]],
 ['Three hours sleep, two missed calls, one shot',['I don\'t need a crowd to know what I\'ve got',3],['four chicken wings, and they were hot',2],['five golden rings',0]],
 ['I used to rap to a sock on a microphone stand',['now the same dumb song\'s got a line for the band',3],['it was a clean sock, please understand',2],['the left one',0]],
 ['You can keep the chain, I was cold with a string',['it was never the gold, it was how the voice ring',3],['string is a very affordable thing',1],['brr',1]],
 ['City got a way of making quiet kids loud',['I was talking to myself till myself was a crowd',3],['there is also a lot of construction around',1],['WHAT',2]],
 ['Every friend I ever lost is in the ad-libs somewhere',['so when I say "ayy" that\'s me checking they\'re there',3],['listen close at two minutes, I think that\'s Pierre',1],['ayy',2]],
 ['They want the pain but they don\'t want the rent',['I sold them the song and forgot what it meant',3],['it\'s due on the first and I\'m short nine percent',2],['utilities are separate',0]],
 ['I got a notes app full of things I should\'ve said',['so I put them on a beat and sent the beat instead',3],['also groceries: eggs, milk, bread',2],['and my passwords',0]],
 ['If you knew me back then you\'d have crossed the street',['now you\'re crossing the country for a front-row seat',3],['which is dangerous, always look for cars and concrete',1],['beep beep',1]],
 ['I don\'t need a mansion, I just need a door',['that nobody\'s knocking for money no more',3],['and walls, and a roof, and I guess a floor',2],['with a knob',0]],
 ['The mic doesn\'t care who your father was',['it just turns every "why" to a "because"',3],['it runs on electricity, that\'s what it does',1],['mine was named Greg',1]],
 ['Tell the ones who left that the light\'s still on',['I\'ll be up writing verses till the hurt is gone',3],['the electric bill is a phenomenon',2],['please turn it off',0]],
 ['Half of what I wrote I can\'t say out loud',['the other half\'s why I\'m good in a crowd',3],['the first half was mostly about a cloud',1],['shh',1]]];

// ---------- places on the map ----------
C('ph_store',{scene:'street',opts:{label:'Corner store · 1:14 AM',sign:'EVERYTHING',npcs:[{look:LK({skin:'#a87c5a',hair:'short',hairCol:'#888',beard:'stache',top:'polo',topCol:'#2e5e2e',bottom:'slim',botCol:'#333',shoes:'runner'}),mode:'talk'}]},music:'calm',lines:(s,c)=>['The cat is asleep on the bread again.',c.l||'Owner: "The usual?"','You didn\'t know you had a usual.']});
C('ph_barber',{scene:'dress',opts:{label:'Fade Theory · barbershop',npcs:[{look:LK({skin:'#45291a',hair:'buzz',beard:'full',top:'tee',topCol:'#0b0b0c',bottom:'slim',botCol:'#222',shoes:'lowtop',tats:'sleeves'}),mode:'talk',p:[.75,0,-.35],ry:-.9}]},music:'nite',lines:(s,c)=>['He spins the chair before you\'re done sitting down.',c.l||'Barber: "Who did this to you."','You look at yourself for a long time after.']});
C('ph_roof',{scene:'street',opts:{label:'The dead end · 2 AM',dry:1},music:'calm',lines:()=>['Nobody parks here. Nobody walks here. That\'s the point.','','You write until your hands get cold.']});
C('ph_skate',{scene:'street',opts:{label:'The spot under the bridge',dry:1,npcs:[{look:LK({skin:'#e0b28c',hair:'shag',hat:'beanie',hatCol:'#b0001a',top:'longtee',topCol:'#e8e6e0',bottom:'cargo',botCol:'#333',shoes:'skate'}),mode:'hype'},{look:LK({body:'f',skin:'#6e432a',hair:'braids',top:'hoodie',topCol:'#2a2a2e',bottom:'cargo',botCol:'#555',shoes:'skate'}),mode:'laugh'}]},music:'rage',lines:(s,c)=>['Nobody here cares who you are. It\'s the best part.','"You film. Then you go."',c.f?'You go. The board doesn\'t.':'You land it. By accident. You act like it was on purpose.']});
const PLACES=[
 {id:'mom',n:'Mom\'s house',x:62,y:70,d:'There\'s a plate for you. There\'s always a plate.',e:1,ok:()=>S.rel.mom,go:()=>{act('mom');R('mom',8);add('mood',6);add('health',3);return 'She made you take leftovers. Then more leftovers.'}},
 {id:'store',n:'Corner store',x:150,y:122,d:'Open all night. The cat works there.',cost:12,go:()=>{const r=Math.random();if(r<.3){const k=pk([20,40,75,200]);S.money+=k;cine('ph_store',{l:'Owner: "Scratch it here. I want to see your face."'});return `The scratch ticket paid ${usd(k)}. The owner was happier than you were.`}if(r<.6){add('health',2);add('mood',5);cine('ph_store',{});return 'Chopped sandwich, a drink the color of a highlighter and eleven minutes of advice from the owner. He said raise your prices.'}add('fans',Math.round(10+S.fans*.002));add('mood',3);cine('ph_store',{l:'Kid in line: "Yo, are you somebody?"'});return 'You said "kind of." He took a picture just in case.'}},
 {id:'barber',n:'Fade Theory',x:252,y:92,d:'A cut, and everything everybody\'s been saying.',e:1,cost:60,go:()=>{add('clout',2);add('mood',5);const r=S.rivals&&S.rivals.length?pk(S.rivals):null,k=r&&window.THUG?THUG.capOf(r):50;cine('ph_barber',{});return `Fresh. ${r?`He also told you about <b>${esc(r.n)}</b>: ${k>64?'"I cut their cousin. None of that story is true. <b>None</b> of it."':k>34?'"Some of it\'s real. I wouldn\'t bet the shop on it."':'"Don\'t play with that one. That one\'s real."'}`:'He told you everybody\'s business but yours. Which means he tells everybody yours.'}`}},
 {id:'studio',n:'The studio',x:98,y:196,d:'Your second home. Sometimes your first.',open:()=>TABS.studio()},
 {id:'gym',n:'Iron Saints Gym',x:216,y:172,d:'Nobody there knows your songs.',e:1,go:()=>{act('gym');add('health',ri(5,8));return 'Sore everywhere, including places you didn\'t use.'}},
 {id:'skate',n:'Under the bridge',x:44,y:262,d:'Skaters, a camera and concrete.',e:1,go:()=>{const f=chance(.35);cine('ph_skate',{f});if(f){add('health',-7);add('fans',Math.round(60+S.fans*.008));add('clout',3);return 'You fell so hard the clip has a slow-motion version. People love it. Your elbow doesn\'t.'}add('mood',9);add('fans',Math.round(30+S.fans*.004));return 'Best night all month. They sent you the clip and didn\'t ask for anything.'}},
 {id:'club',n:'NOX',x:176,y:256,d:'The bass is a medical event.',e:1,ok:()=>S.age>=18,no:'18 and up. They check now.',go:()=>{party();return ''}},
 {id:'roof',n:'The dead end',x:264,y:268,d:'Nobody goes there. Good place to think.',e:1,go:()=>{cine('ph_roof',{});add('mood',8);const p=P();p.bars=Math.min(5,p.bars+2);return 'Two good bars and a cold. The city was quiet for once. The bars are in your notes.'}}];

// ---------- food ----------
const FOOD=[['Wing Department','20 piece, all flats. You asked for all flats.',24,{mood:6,health:-2},['They sent all drums.','All flats. You almost framed the box.']],['Bowl Situation','Rice, greens and something the menu calls "protein."',19,{health:5,mood:1},['It was fine. It was healthy and it was fine.','You felt so good you cleaned one (1) shelf.']],['Midnight Pancake','It\'s 2 AM. It\'s always 2 AM.',15,{mood:7,health:-1},['The syrup leaked. Everything you own is syrup.','They drew a face on it. It looked like you.']],['Auntie\'s','Greens, mac, cornbread. No website. Somehow on the app.',28,{mood:6,health:3},['There was a note in the bag: "eat slow."','She put in an extra cornbread. You didn\'t order an extra cornbread. You cried a little.']],['Raw Deal Juice','Green. Cold. Eighteen dollars.',18,{health:6,mood:-2},['It tasted like a lawn.','You told four people you had a juice.']]];

// ---------- icons: drawn here, one line weight ----------
const I=(p,o)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={texts:I('<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'),calls:I('<path d="M6 3h4l1.5 5L9 10c1 2.300 2.700 4 5 5l2-2.500 5 1.500v4c0 1.500-1.500 3-3 3C10 21 3 14 3 6c0-1.500 1.500-3 3-3z"/>'),cam:I('<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>'),wavr:I('<path d="M3 12h2M7 7v10M11 4v16M15 8v8M19 10v4M21 12h0"/>'),pics:I('<rect x="3" y="4" width="18" height="16"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="8.500" r="1.500"/>'),
 soc:I('<path d="M12 3l2.600 6 6.400.500-4.900 4.200 1.500 6.300L12 16.700 6.400 20l1.500-6.300L3 9.500 9.400 9z"/>'),bank:I('<path d="M3 9l9-5 9 5H3zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18"/>'),map:I('<path d="M12 21s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>'),notes:I('<path d="M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 14h8M8 17h5"/>'),food:I('<path d="M5 11h14l-1.500 9h-11zM4 11h16M8 11V6M12 11V4M16 11V6"/>'),
 love:I('<path d="M12 20S4 15 4 9a4 4 0 018-1.500A4 4 0 0120 9c0 6-8 11-8 11z"/>'),seek:I('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>'),goose:I('<path d="M4 18c0-4 4-5 8-5V7a2.500 2.500 0 015 0l3 1-3 1v6c0 3-3 5-6 5H7"/><path d="M15 7h0"/>'),dates:I('<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6"/>'),set:I('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'),
 back:I('<path d="M15 5l-7 7 7 7"/>'),send:I('<path d="M4 12l16-8-6 16-3-6z"/>'),end:I('<path d="M3 14c5-5 13-5 18 0l-2 3-4-2v-2.500c-2-.600-4-.600-6 0V15l-4 2z"/>'),phone:I('<rect x="6" y="2" width="12" height="20" rx="2.500"/><path d="M10.500 18.500h3"/>')};
const APPS=[['soc','Socials'],['pics','Photos'],['map','Pull Up'],['bank','Stash'],['notes','Notes'],['food','Munchy'],['love','Sparks'],['seek','Seek'],['goose','Goose Run'],['dates','Dates'],['set','Settings']];
const DOCK=[['calls','Calls'],['texts','Texts'],['cam','Camera'],['wavr','WAVR']];
const WALLS=['Xerox','Chrome','Blood moon','Dot matrix','Void'],CASES=['Black','Bone','Red','Chrome','Clear pink'],RINGS=[['Buzz',()=>AU.play('type')],['Old bell',()=>AU.play('notify')],['808',()=>AU.play('bass')],['Your own ad-lib',()=>AU.play('adlib')]];
const FILT=[['Clean',''],['B&W','grayscale(1) contrast(1.25)'],['Xerox','grayscale(1) contrast(3) brightness(1.25)'],['Red room','grayscale(1) sepia(1) hue-rotate(-50deg) saturate(5) contrast(1.15)'],['Camcorder','saturate(.6) contrast(1.2) sepia(.3)'],['Flash','brightness(1.35) contrast(1.35) saturate(.85)']];
const PZN={pzlaser:'Laser',pzstairs:'On the steps',pzcash:'Cash fan',pzback:'Back seat'};
const POSES=[['pose','Pose'],['idle','Nothing'],['laugh','Laugh'],['guard','Hands up'],['thumbsdown','Cold'],['hype','Lit'],['peace1','Peace sign'],['around','Arms around',{f:1}],['bunny','Bunny ears',{f:1}]].concat(Object.keys(typeof SHOTS!=='undefined'?SHOTS:{}).map(k=>[k,PZN[k],{shot:SHOTS[k]}])),ZOOM=[['Face',.98,1.665],['Half',1.75,1.36],['Fit',3.05,.98]],BACK=[['home','Home'],['street','Outside'],['studio','Studio',{pp:[-2.1,0,-.35,0]}],['photo','White wall']];

// ---------- pictures with special friends ----------
const GZOOM=[[1.42,1.95,2.9],[1.95,2.5,3.4],[2.5,3.05,3.9]],GTY=[1.5,1.32,.98],SLOT=[[[.56,.02,-.1]],[[.56,0,-.12],[-.56,0,.12]],[[.78,.06,-.16],[-.55,.04,.12],[.38,-.32,-.04]]];
const FPOSE={infant:['pose','guard','laugh','peace1'],beam:['hype','dance','laugh','peace0'],webb:['idle','pose','peace1'],smudgo:['thumbsdown','laugh','hype'],solo:['guard','pose','laugh'],rbmax:['hype','laugh','peace0','pose'],scare:['pose','idle','peace1']};
const SHOT={infant:['You blinked. Keep it.','Don\'t post that one. …Okay, post it.','I look good. You look there.'],soft:['Send me that one. For… evidence.','You look cute. I said nothing.','One more. My eyes were closed. They weren\'t, but one more.'],
 beam:['How old u is in this picture?','Who took this? We did? That\'s crazy.','Run it back, my hand was still talking.'],webb:['No filter. Leave it.','That\'s a flyer.','Good. One is enough.'],
 smudgo:['Chat, look at this. LOOK AT THIS.','That\'s the thumbnail. That\'s literally the thumbnail.','Bro is not smiling. Perfect.'],solo:['Send that to your mama.','I look like a wanted poster. Keep it.','Take another one. My good side is both of them.'],
 rbmax:['That\'s the album cover. I\'m not even playing.','Chat is gonna lose it.','W picture. W lighting.'],scare:['Nobody had that angle before us.','Save that. It\'s worth something next year.','Okay. Okay.']};
const metF=()=>Object.keys(FRI()).filter(isF),withF=()=>cs.w.filter(isF),first=id=>N(id).split(' ')[0],names=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1],fw=()=>P().fw||(P().fw={}),MAXP=24;
const vox=id=>{if(id==='beam'&&AU.vox)AU.vox('beamvox');if(id==='smudgo'&&AU.vox)AU.vox('smudgovox')};
// the voice, the theme and the friend all come with the friend
function addF(id){if(cs.w.includes(id))cs.w=cs.w.filter(x=>x!==id);else{if(withF().length>=3){AU.play('bad');toast('Three friends is all that fits in the frame.','Camera');return false}cs.w.push(id);vox(id);window.PHONE_CAMF=1;window.holdTheme&&holdTheme(id)}if(!okPose(cs.p))cs.p=0;return true}
// friend poses need a friend, sit-down shots are just you, and anything with a gun in it is for grown characters with mature content on
const shotOf=()=>{const x=POSES[cs.p][2];return x&&x.shot||null},adult=()=>S.age>=18&&S.opts&&S.opts.mature!==false,showPose=i=>{const x=POSES[i][2],n=withF().length;return !x||(x.f?n>0:x.shot.any||!n)},lockPose=i=>{const x=POSES[i][2];return !!(x&&x.shot&&x.shot.gun&&!adult())},okPose=i=>showPose(i)&&!lockPose(i);

// ---------- photos live beside the save, so saving stays light ----------
const PK='undaground.phone.pics';let PX=null;
const pics=()=>{const id=P().pid;if(PX&&PX.pid===id)return PX.l;try{PX=JSON.parse(localStorage.getItem(PK)||'null')}catch(e){PX=null}if(!PX||PX.pid!==id)PX={pid:id,l:[]};return PX.l};
const savePics=()=>{while(PX.l.length>MAXP){let i=PX.l.length-1;for(let j=i;j>2;j--)if(!PX.l[j].w&&P().wimg!==PX.l[j].id){i=j;break}PX.l.splice(i,1)}for(let i=0;i<6;i++){try{localStorage.setItem(PK,JSON.stringify(PX));return}catch(e){if(!PX.l.length)return;PX.l.pop()}}};

// ---------- shell ----------
const el=document.getElementById('phone'),btn=document.getElementById('phBtn'),ban=document.getElementById('phBan');
let on=false,view='home',arg=null,hosting=null,cam3=0,hide=0,hT=0,callS=null,cs={p:0,z:1,f:0,b:0,w:[],k:0},gm=null,deck=null,tmr=0;
btn.innerHTML=IC.phone+'<i></i>';
el.innerHTML=`<div class="phDev" role="dialog" aria-label="Your phone"><div class="phScr"><div class="phBar"><span class="phClk"></span><i class="phHole"></i><span class="phSig"><em></em><u><b></b></u></span></div><button type="button" class="phOut" data-a="close" aria-label="Close the phone"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></i></button><div class="phV2" id="phV"></div><button class="phHomeBar" type="button" data-a="homebar" aria-label="Home"></button></div><div class="phCrack"></div></div>`;
const dev=el.firstElementChild,V=document.getElementById('phV');
const busy=()=>document.getElementById('pop').classList.contains('on')||document.getElementById('cine').classList.contains('on')||!!document.querySelector('.rbx');
function chrome_(){const p=P(),b=Math.round(p.bat);el.querySelector('.phClk').textContent=clock();el.querySelector('.phSig em').textContent=b+'%';const q=el.querySelector('.phSig b');q.style.width=b+'%';el.querySelector('.phSig').classList.toggle('low',b<=20);
  dev.dataset.wall=p.wall;dev.dataset.cs=p.cs;dev.classList.toggle('cracked',!!p.crack);const w=p.wimg&&pics().find(x=>x.id===p.wimg);dev.style.setProperty('--wimg',w?`url(${w.src})`:'none');dev.classList.toggle('photoWall',!!w)}
function badge(){if(!S)return;const n=S.jail>0?0:unread(),i=btn.lastElementChild;i.textContent=n>9?'9+':n||'';i.style.display=n?'':'none'}
function open(v,a){if(!S||S.dead||on)return;if(S.jail>0){AU.play('bad');toast('They took your phone at intake.');return}if(busy())return;
  P();seed();on=true;window.PHONE_ON=1;ban.classList.remove('on');el.classList.add('on');el.setAttribute('aria-hidden','false');AU.play('open');
  go(v||(P().bat<=0?'dead':unread()?'lock':'home'),a)}
function close(){if(!on)return;leave();on=false;cs.w=[];window.PHONE_ON=0;hosting=null;el.classList.remove('on');el.setAttribute('aria-hidden','true');AU.play('close');V.innerHTML='';if(S)render(),save();badge()}
function leave(){clearTimeout(hT);clearInterval(tmr);hide=0;if(gm){gm.stop=1;gm=null}window.PHONE_CAMF=0;MO.lens&&MO.lens(0);if(cam3){cam3=0;refreshHome()}callS=null}
function go(v,a,keep){if(!on)return;if(P().bat<=0&&!['dead','home','set'].includes(v)&&!hosting)v='dead';leave();hosting=null;view=v;arg=a==null?null:a;draw(keep)}
function draw(keep){if(!on||!S)return;chrome_();const y=keep&&V.firstElementChild&&V.querySelector('.phBody')?V.querySelector('.phBody').scrollTop:0;V.className='phV2 v-'+view+(keep?'':' in');V.innerHTML=(VW[view]||VW.home)(arg);const b=V.querySelector('.phBody');if(b)b.scrollTop=y;AFT[view]&&AFT[view](arg)}
const head=(t,s,back)=>`<header class="phHd"><button type="button" data-a="go:${back||'home'}" aria-label="Back">${IC.back}</button><div><b>${t}</b>${s?`<small>${s}</small>`:''}</div></header>`;
const row=(a,t,d,r,x)=>`<button type="button" class="phRow ${x||''}" data-a="${a}"><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span>${r?`<em>${r}</em>`:''}</button>`;
const ava=(id,n)=>{const l=lookFor(id);return `<i class="phAva" style="background:${id==='grp'?'#fff':esc(l.topCol||'#333')};color:${id==='grp'?'#000':'#fff'}">${esc((n||N(id)).replace(/[^A-Za-z0-9]/g,'')[0]||'?').toUpperCase()}</i>`};
function note(id,t,n){if(P().dnd||on)return;ban.innerHTML=`${ava(id,n)}<span><b>${esc(n||N(id))}</b><small>${t}</small></span>`;ban.dataset.id=id;ban.dataset.k='text';ban.className='phBan on';AU.play('notify');clearTimeout(note.t);note.t=setTimeout(()=>ban.classList.remove('on'),4600)}

// ---------- screens ----------
const plan=()=>{const o=[];const mn=(k)=>k<=0?'this month':k===1?'next month':`in ${k} months`;
  if(S.caseQ)o.push([S.caseQ.m-S.months,'Court date',esc(S.caseQ.c)]);if(S.promise)o.push([S.promise.m-S.months,'You promised a drop','Miss it and fans turn.']);if(S.tour>0)o.push([S.tour,'Tour ends',`${S.tour} month${S.tour>1?'s':''} left on the road`]);
  if(S.fam&&S.fam.due>S.months)o.push([S.fam.due-S.months,'The baby','Paint the room.']);if(S.thug&&S.thug.fraud>0)o.push([S.thug.fraud,'The internet moves on','Estimated.']);if(S.soc&&S.soc.deal)o.push([Math.max(0,4-(S.months-S.soc.deal.m)),`${esc(S.soc.deal.b)} posts due`,`${S.soc.deal.left} left`]);if(P().carl===4)o.push([0,'Potluck','Denise says bring a chair.']);
  o.push([12-S.months%12,`You turn ${S.age+1}`,'Mom will call.']);return o.sort((a,b)=>a[0]-b[0]).map(x=>[mn(x[0]),x[1],x[2]])};
const icon=([a,n])=>{const k=a==='texts'?Object.values(P().th).filter(h=>h.u).length:a==='soc'&&S.soc&&S.soc.dm?S.soc.dm.length:0;return `<button type="button" class="phApp i-${a}" data-a="go:${a}"><i>${IC[a]}${k?`<u>${k}</u>`:''}</i><span>${n}</span></button>`};
const threads=()=>Object.keys(P().th).filter(id=>P().th[id].m.length).sort((a,b)=>P().th[b].mo-P().th[a].mo);
const last=h=>{const m=h.m.filter(x=>x.w!==2).slice(-1)[0];return m?(m.w?'You: ':'')+m.t:''};
const VW={
 lock:()=>`<div class="phLock" data-a="go:home"><h2>${clock()}</h2><p>${MONS[S.month]} ${S.year}</p><div class="phNots">${threads().filter(id=>P().th[id].u).slice(0,5).map(id=>`<button type="button" class="phNot" data-a="go:thread:${id}">${ava(id)}<span><b>${esc(N(id))}</b><small>${last(P().th[id])}</small></span></button>`).join('')}${S.soc&&S.soc.dm&&S.soc.dm.length?`<button type="button" class="phNot" data-a="go:soc"><i class="phAva sq">${IC.soc}</i><span><b>Socials</b><small>${S.soc.dm.length} DM${S.soc.dm.length>1?'s':''} waiting</small></span></button>`:''}</div><small class="phTap">Tap to unlock</small></div>`,
 home:()=>{const n=plan()[0];return `<div class="phHomeS"><button type="button" class="phWid" data-a="go:dates"><small>${n[0]}</small><b>${n[1]}</b><span>${n[2]}</span></button><div class="phGrid">${APPS.map(icon).join('')}</div><div class="phDock">${DOCK.map(icon).join('')}</div></div>`},
 dead:()=>`<div class="phDead"><i>${IC.phone}</i><b>0%</b><p>Dead. It'll be charged by next month.</p>${once('charge')?'<small>You already used the gas station outlet this month.</small>':`<button type="button" class="phCta" data-a="charge">Gas station outlet · $15</button>`}<button type="button" class="phGhost" data-a="close">Put it away</button></div>`,
 texts:()=>`${head('Texts',`${threads().filter(id=>P().th[id].u).length} unread`)}<div class="phBody">${threads().map(id=>{const h=P().th[id];return `<button type="button" class="phTh${h.u?' un':''}" data-a="go:thread:${id}">${ava(id)}<span><b>${esc(N(id))}</b><small>${last(h)}</small></span>${h.u?'<u></u>':''}</button>`}).join('')}<button type="button" class="phCta" data-a="go:newt">New message</button></div>`,
 newt:()=>`${head('New message','','texts')}<div class="phBody">${inTouch().map(id=>`<button type="button" class="phTh" data-a="go:thread:${id}">${ava(id)}<span><b>${esc(N(id))}</b><small>${esc(S.rel[id].role)}</small></span></button>`).join('')}</div>`,
 thread:id=>{const h=th(id),m=h.m.slice(0,h.m.length-hide),q=!hide&&qOf(id),rel_=S.rel[id];let mo=null;
  return `${head(esc(N(id)),rel_?`Closeness ${rel_.r}`:id==='grp'?GP().map(x=>N(x).split(' ')[0]).slice(0,4).join(', '):'','texts')}<div class="phBody phMsgs">${m.map(x=>{const d=x.m!==mo?`<time>${x.m===S.months?'This month':MONS[((S.month-(S.months-x.m))%12+12)%12]}</time>`:'';mo=x.m;return d+(x.w===2?`<p class="fx">${x.t}</p>`:x.p?`<p class="me pic"><img src="${(pics().find(y=>y.id===x.p)||{}).src||''}" alt="A photo you sent"></p>`:`<p class="${x.w?'me':'em'}">${x.s?`<small>${esc(N(x.s))}</small>`:''}${x.t}</p>`)}).join('')}${hide?'<p class="em dots"><i></i><i></i><i></i></p>':''}</div>
   <div class="phRep">${q?q.ch.map((c,i)=>{const r=c[3],ok=!r||r.ok(S,q.c);return `<button type="button" data-a="ans:${id}:${i}"${ok?'':' disabled'}>${c[0]}${ok?'':`<small>Needs ${r.t}</small>`}</button>`}).join(''):hide?'':rel_?`<div class="phAct"><button type="button" data-a="wg:${id}"${once('wg'+id)?' disabled':''}>What's good</button><button type="button" data-a="sendpic:${id}"${once('pic'+id)||!pics().length?' disabled':''}>Send a pic</button><button type="button" data-a="call:${id}">Call</button><button type="button" data-a="more:${id}">More</button></div>`:''}</div>`},
 sendpic:id=>`${head('Send which one?','','thread:'+id)}<div class="phBody"><div class="phGal">${pics().map(x=>`<button type="button" data-a="dopic:${id}:${x.id}"><img src="${x.src}" alt="Photo"></button>`).join('')}</div></div>`,
 calls:()=>{const L=P().calls;return `${head('Calls','')}<div class="phBody">${L.length?`<h4>Recent</h4>${L.slice(0,4).map(c=>row('call:'+c.id,esc(c.n),`${c.k==='miss'?'Missed':c.k==='out'?'You called':'They called'} · ${c.m===S.months?'this month':`${S.months-c.m} mo ago`}`,'',c.k==='miss'?'miss':'')).join('')}`:''}<h4>Contacts</h4>${inTouch().map(id=>row('call:'+id,esc(N(id)),esc(S.rel[id].role),once('call'+id)?'Talked':'Call')).join('')}</div>`},
 call:()=>{const c=callS;if(!c)return VW.calls();return `<div class="phCall ${c.st}"><div class="phCam" id="phCam"></div><div class="phWho"><b>${esc(c.n)}</b><small>${c.st==='ring'?'Calling…':c.st==='no'?'No answer':'Video · live'}</small></div>${c.st==='ring'||c.st==='no'?`<div class="phBig">${ava(c.id,c.n)}</div>`:''}<div class="phCap">${c.cap||''}</div><div class="phCh">${c.st==='pick'?c.ch.map((x,i)=>{const r=x[2],ok=!r||r.ok(S);return `<button type="button" data-a="say:${i}"${ok?'':' disabled'}>${x[0]}${ok?'':`<small>Needs ${r.t}</small>`}</button>`}).join(''):c.st==='no'?`<button type="button" data-a="vm">Leave a voicemail</button>`:''}</div>${c.fx?`<p class="phFx">${c.fx}</p>`:''}<button type="button" class="phEnd" data-a="hang" aria-label="Hang up">${IC.end}</button></div>`},
 cam:()=>`<div class="phCamV"><div class="phCam" id="phCam" style="--f:${FILT[cs.f][1]||'none'}"></div><button type="button" class="phX" data-a="go:home" aria-label="Close camera">${IC.back}</button><div class="phCtl"><div class="phStrip phW"><small>With</small>${metF().length?metF().map(id=>`<button type="button" class="${cs.w.includes(id)?'on':''}" data-a="cw:${id}" aria-pressed="${cs.w.includes(id)}">${esc(N(id))}</button>`).join(''):'<span>Special friends you meet can get in the picture.</span>'}</div><div class="phStrip">${POSES.map((p,i)=>!showPose(i)?'':`<button type="button" class="${cs.p===i?'on':''}${lockPose(i)?' lk':''}" data-a="cp:${i}">${p[1]}${lockPose(i)?' · 18+':''}</button>`).join('')}</div><div class="phStrip phF">${FILT.map((p,i)=>`<button type="button" class="${cs.f===i?'on':''}" data-a="cf:${i}">${p[0]}</button>`).join('')}</div><div class="phShut"><button type="button" data-a="cb"${shotOf()&&!shotOf().any?' disabled':''}>${shotOf()&&!withF().length&&cs.own?shotOf().n:BACK[cs.b][1]}</button><button type="button" class="phS" data-a="snap" aria-label="Take the picture"></button><button type="button" data-a="cz">${ZOOM[cs.z][0]}</button></div></div><div class="phFlash" id="phFlash"></div></div>`,
 pics:()=>`${head('Photos',`${pics().length} of ${MAXP}`)}<div class="phBody">${pics().length?`<div class="phGal">${pics().map(x=>`<button type="button" data-a="go:pic:${x.id}"><img src="${x.src}" alt="Photo, ${MONS[x.mo]}">${x.w?`<em>${esc(x.w.length>1?`${first(x.w[0])} +${x.w.length-1}`:first(x.w[0]))}</em>`:''}</button>`).join('')}</div>`:`<p class="phEmpty">Nothing here yet. Take a picture of yourself. Nobody has to see it.</p><button type="button" class="phCta" data-a="go:cam">Open the camera</button>`}</div>`,
 pic:id=>{const x=pics().find(y=>y.id===id);if(!x)return VW.pics();return `${head(x.w?`You and ${esc(names(x.w.map(first)))}`:rate(x.q),`${x.w?rate(x.q)+' · ':''}${MONS[x.mo]} ${x.yr}`,'pics')}<div class="phBody"><img class="phOne" src="${x.src}" alt="Your photo"><div class="phBtns2">${x.up?'<button type="button" disabled>Posted</button>':`<button type="button" data-a="post:${id}">Post to FRAME · 1 energy</button>`}${(x.w||[]).filter(f=>isF(f)&&!once('pic'+f)).map(f=>`<button type="button" data-a="dopic:${f}:${id}">Send it to ${esc(first(f))}</button>`).join('')}<button type="button" data-a="wallp:${id}">${P().wimg===id?'On your home screen':'Use as wallpaper'}</button><button type="button" data-a="delp:${id}">Delete</button></div></div>`},
 soc:()=>{const s=S.soc;return `${head('Socials',`${fmt(['loopz','frame','yap','glow'].reduce((a,k)=>a+s.f[k],0))} followers`)}<div class="phBody"><div class="phSoc">${[['loopz','LOOPZ'],['frame','FRAME'],['yap','YAP'],['glow','GLOW']].map(([k,n])=>`<div><small>${n}</small><b>${fmt(s.f[k])}</b></div>`).join('')}</div><p class="phTr"><small>Trending</small><b>${esc(s.trend.n)}</b> ${esc(s.trend.d)}</p>${row('sp:composer','Post something','Pick an app, pick a vibe','1 energy')}${window.LIVE?row('lv','Argue on live',LIVE.locked()||'Split screen. Win the chat.','1 energy'):''}${row('sp:feed','Feed','People you know, and people who know you')}${row('sp:inbox','DMs',s.dm.length?'They don\'t stay forever':'Nothing new',s.dm.length||'')}${row('sp:mine','Your posts',`${s.posts.length} up`)}</div>`},
 wavr:()=>{const r=released().slice().sort((a,b)=>b.mst-a.mst),mx=Math.max(1,...r.map(g=>g.mst));return `${head('WAVR for artists',`${fmt(S.listeners)} monthly listeners`)}<div class="phBody"><div class="phNow"><i><u></u><u></u><u></u></i><span><small>Playing at your place</small><b>${esc(AU.track||'Radio')}</b></span><button type="button" data-a="bgm">Change</button></div><h4>Your songs this month</h4>${r.length?r.slice(0,8).map(g=>`<div class="phSong"><span><b>${esc(g.t)}</b><small>${fmt(g.st)} all time${g.plaque?' · gold':''}</small></span><em>${fmt(g.mst)}</em><i style="width:${Math.max(2,g.mst/mx*100)}%"></i></div>`).join(''):'<p class="phEmpty">Nothing out yet. The app is very polite about it.</p>'}${r.length?row('go:share','Send a song to somebody','They might post it. Once a month.',once('share')?'Sent':'','lite'):''}</div>`},
 share:()=>`${head('Send it to who?','','wavr')}<div class="phBody">${inTouch().filter(id=>role(id)!=='kid').map(id=>row('doshare:'+id,esc(N(id)),`Closeness ${S.rel[id].r}`)).join('')}</div>`,
 bank:()=>{const p=P(),v=S.crypto*S.cryptoPx;return `${head('Stash','')}<div class="phBody"><div class="phBal"><small>Balance</small><b>${usd(S.money)}</b><span>Bills every month: ${usd((window.monthlyCost?monthlyCost():0)+HOMES.find(h=>h[0]===S.home)[2]+S.cars.length*150)}</span></div><div class="phBtns2"><button type="button" data-a="go:pay">Send money</button><button type="button" data-a="crypto">Crypto · ${usd(v)}</button><button type="button" data-a="money">Everything else</button></div><h4>Activity</h4>${p.tx.length?p.tx.slice(0,10).map(t=>`<div class="phTx"><span>${esc(t.t)}<small>${MONS[t.mo]}</small></span><em class="${t.a<0?'neg':''}">${t.a<0?'−':'+'}${usd(Math.abs(t.a))}</em></div>`).join(''):'<p class="phEmpty">Your first statement comes next month.</p>'}</div>`},
 pay:()=>`${head('Send money to','','bank')}<div class="phBody">${inTouch().map(id=>row('payto:'+id,esc(N(id)),`Closeness ${S.rel[id].r}`,once('pay'+id)?'Sent':'')).join('')}</div>`,
 payto:id=>`${head(`Send ${esc(N(id).split(' ')[0])}`,`You have ${usd(S.money)}`,'pay')}<div class="phBody">${[50,500,5000,50000].map(a=>row(`dopay:${id}:${a}`,usd(a),{50:'Lunch',500:'A nice surprise',5000:'They\'ll call you about it',50000:'Life-changing'}[a],'',S.money<a?'off':'')).join('')}</div>`,
 map:id=>{const L=id&&PLACES.find(x=>x.id===id);return `${head('Pull Up',esc(S.city))}<div class="phBody"><div class="phMap"><svg viewBox="0 0 320 320" role="group" aria-label="City map"><g class="blk">${MAP()}</g><path class="riv" d="M-5 232C60 214 96 236 140 226S240 196 325 224"/><g class="rd"><path d="M0 96H320M0 158H320M0 292H320M118 0V320M198 0V320M20 0L62 320M300 0L236 320"/></g></svg>${PLACES.map(q=>`<button type="button" class="phPin${id===q.id?' on':''}${once('pl'+q.id)?' done':''}" style="left:${q.x/3.2}%;top:${q.y/3.2}%" data-a="go:map:${q.id}" aria-label="${esc(q.n)}"><i></i><span>${q.n}</span></button>`).join('')}</div>${L?`<div class="phPl"><b>${L.n}</b><p>${L.d}</p>${L.ok&&!L.ok()?`<button type="button" class="phCta" disabled>${L.no||'Not right now'}</button>`:once('pl'+L.id)?'<button type="button" class="phCta" disabled>You were just there</button>':`<button type="button" class="phCta" data-a="pull:${L.id}">Pull up${L.e?' · 1 energy':''}${L.cost?` · ${usd(L.cost)}`:''}</button>`}</div>`:'<p class="phEmpty">Tap a pin. You\'ve got '+Math.max(0,S.energy)+' energy left this month.</p>'}</div>`},
 notes:()=>{const p=P();return `${head('Notes',p.bars?`${p.bars} bar${p.bars>1?'s':''} saved for your next song`:'No bars saved')}<div class="phBody"><button type="button" class="phCta" data-a="bar"${p.bars>=5||(p.used.bar===S.months&&(p.barN||0)>=3)?' disabled':''}>${p.bars>=5?'Your notes are full. Go record':p.used.bar===S.months&&(p.barN||0)>=3?'You\'re out of ideas this month':'Finish a bar'}</button><p class="phSm">Every good bar you save makes your next song better.</p><h4>Your notes</h4>${p.notes.map((n,i)=>row('go:note:'+i,esc(n.t.split('\n')[0].slice(0,40)||'Empty note'),MONS[n.mo])).join('')}${row('go:note:new','Write a note','Anything. It\'s your phone.')}</div>`},
 note:i=>{const n=P().notes[+i];return `${head('Note','','notes')}<div class="phBody"><textarea id="phTa" maxlength="1200" placeholder="Start typing">${n?esc(n.t):''}</textarea><div class="phBtns2"><button type="button" data-a="saven:${i}">Save</button>${n?`<button type="button" data-a="deln:${i}">Delete</button>`:''}</div></div>`},
 bar:b=>`${head('Finish the bar','','notes')}<div class="phBody"><blockquote>${b.l}</blockquote><div class="phRep in">${b.o.map((x,i)=>`<button type="button" data-a="barans:${i}">${x[0]}</button>`).join('')}</div></div>`,
 bardone:r=>`${head('Finish the bar','','notes')}<div class="phBody"><blockquote>${r.l}<br>${r.a}</blockquote><p class="phVer"><b>${['Delete this.','It rhymes, technically.','That\'s got something.','Oh, that\'s the one.'][r.s]}</b>${r.s>=2?`Saved. Your next song gets better.`:'Not saved.'}</p><button type="button" class="phCta" data-a="go:notes">Back to notes</button></div>`,
 food:o=>{if(o&&o.w)return `${head('Munchy','','home')}<div class="phBody phOrd"><b>${o.f[0]}</b><div class="phPg"><i></i></div><p>${o.done?o.txt:'Your driver is 2 minutes away. Your driver is 9 minutes away. Your driver is 2 minutes away.'}</p>${o.fx?`<p class="fx">${o.fx}</p>`:''}${o.done?(o.tip?'<p class="phSm">You tipped. The driver said "keep doing music."</p>':'<button type="button" class="phCta" data-a="tip">Tip the driver $20</button>'):''}</div>`;return `${head('Munchy',once('food')?'You ate this month. Kind of.':'Delivering to '+(S.home==='mom'?'your mom\'s house':'you'))}<div class="phBody">${FOOD.map((f,i)=>row('eat:'+i,f[0],f[1],usd(f[2]),once('food')||S.money<f[2]?'off':'')).join('')}</div>`},
 love:()=>{if(S.age<18)return `${head('Sparks','')}<div class="phBody"><p class="phEmpty">You have to be 18. The app checked. The app is strict.</p></div>`;if(S.rel.partner)return `${head('Sparks','')}<div class="phBody"><p class="phEmpty">You and ${esc(N('partner'))} are together. Why is this still on your phone?</p><button type="button" class="phCta" data-a="unspark"${once('unspark')?' disabled':''}>${once('unspark')?'Notifications off':'Turn off the notifications'}</button></div>`;
  if(once('spark'))return `${head('Sparks','')}<div class="phBody"><p class="phEmpty">That's everybody near you. New people next month.</p></div>`;if(!deck||deck.m!==S.months){const u=[];deck={m:S.months,i:0,l:[0,1,2,3,4,5].map(()=>LOVE.mkCand(u))}}const c=deck.l[deck.i];
  if(deck.hit){const h=deck.hit;return `${head('It\'s a spark','')}<div class="phBody phMat"><b>${esc(h.n)} liked you back</b><p>Say something. Anything but "hey."</p><div class="phRep in"><button type="button" data-a="opn:0">hey</button><button type="button" data-a="opn:1">what song would you skip even if your best friend made it</button><button type="button" data-a="opn:2">i know a place with bad fries and good music</button></div></div>`}
  if(!c){mark('spark');return VW.love()}
  return `${head('Sparks',`${deck.l.length-deck.i} near you`)}<div class="phBody"><div class="phCard" id="phCard"><div class="phCam" id="phCam"></div><div class="phBio"><b>${esc(c.n)}, ${c.age}</b><small>${LOVE.TR[c.tr][0]}</small><p>${bio(c)}</p></div></div><div class="phSw"><button type="button" data-a="sw:0">Pass</button><button type="button" class="y" data-a="sw:1">Like</button></div></div>`},
 seek:q=>q&&q.a?`${head('Seek','','seek')}<div class="phBody"><p class="phQ">${esc(q.q)}</p><p class="phAns">${q.a}</p>${q.fx?`<p class="fx">${q.fx}</p>`:''}<button type="button" class="phCta" data-a="go:seek">Search something else</button></div>`:`${head('Seek','The Basement · news')}<div class="phBody">${news().map(n=>`<article class="phNews"><small>${n[0]}</small><b>${n[1]}</b></article>`).join('')}<h4>People also search</h4>${ASK().map((a,i)=>row('ask:'+i,esc(a[0]),'','')).join('')}</div>`,
 goose:()=>`<div class="phGame"><canvas id="phG" width="320" height="560" aria-label="Goose Run. Tap to jump, tap again in the air to jump higher."></canvas><button type="button" class="phX" data-a="go:home" aria-label="Quit">${IC.back}</button></div>`,
 dates:()=>`${head('Dates',`${MONS[S.month]} ${S.year}`)}<div class="phBody">${plan().map(x=>`<div class="phDate"><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>`,
 set:()=>{const p=P(),m=MODELS[p.model],nx=MODELS[p.model+1];return `${head('Settings',m.n)}<div class="phBody"><h4>Phone</h4>${p.crack?row('fix','Fix the screen','It\'s cutting your thumb.',usd(150)):''}${nx?row('up',`Upgrade to the ${nx.n}`,nx.d,usd(nx.cost)):row('none','You have the good one','Nothing better exists until next year.')}<h4>Look</h4>${pickr('wall',WALLS,p.wimg?-1:p.wall)}${pickr('case',CASES,p.cs)}<h4>Sound</h4>${pickr('ring',RINGS.map(r=>r[0]),p.ring)}${row('dnd','Do not disturb',p.dnd?'Nobody can reach you. Bliss.':'Texts and calls pop up on screen.',p.dnd?'On':'Off')}<h4>Battery</h4><p class="phSm">${Math.round(p.bat)}% left. It charges when the month ends. ${m.k>1?'This phone drains fast.':m.k<1?'This one lasts.':''}</p></div>`},
 host:()=>`${head(hosting?hosting.t:'','',hosting&&hosting.back||'home')}<div class="phBody shBody" id="phH"></div>`
};
const pickr=(k,l,i)=>`<div class="phPick" role="group" aria-label="${k}">${l.map((n,j)=>`<button type="button" class="${i===j?'on':''}" data-a="pick:${k}:${j}">${n}</button>`).join('')}</div>`;
const rate=q=>q>=80?'Album cover material':q>=60?'That one\'s good':q>=38?'It\'s a picture':'Blurry, but honest';
const MAP=()=>{let s='',k=7;const r=()=>(k=(k*73+41)%997)/997;for(let y=0;y<10;y++)for(let x=0;x<10;x++){if(r()<.16)continue;s+=`<rect x="${x*32+3+r()*4}" y="${y*32+3+r()*4}" width="${14+r()*12}" height="${14+r()*12}"/>`}return s};
const BIO={muse:['will paint you. you will not like it. you\'ll keep it','three jobs, one of them is art'],nurse:['on nights. text me things at 4am','i\'ve seen everything. impress me'],model:['5\'10 and tired','not my real cheekbones (they are)'],prod:['i can hear your phone\'s sample rate','looking for someone to disagree with about snares'],infl:['yes this is for content. no it\'s not. maybe','my dog has a manager'],home:['i know your cousin','from here. staying here'],law:['i will win the argument. dinner?','allergic to "it\'s complicated"'],rap:['better than you. prove me wrong','my mixtape is in the glovebox']};
const bio=c=>'"'+(BIO[c.tr]?BIO[c.tr][(c.n.length+c.age)%2]:'just ask')+'"';
function news(){const o=[],r=S.rivals.slice().sort((a,b)=>b.fans-a.fans),t=S.thug;const g=released().slice().sort((a,b)=>b.mst-a.mst)[0];
  if(t&&t.fraud>0)o.push(['Trending',`The ${esc(S.stage)} clip, explained for people who go outside`]);
  if(g&&g.mst>1000)o.push(['Charts',`"${esc(g.t)}" pulls ${fmt(g.mst)} streams this month. We asked three teenagers why. They said "vibes."`]);
  if(r[0])o.push(['Scene',`${esc(r[0].n)} still on top with ${fmt(r[0].fans)} fans, still "not reading comments"`]);
  if(S.jail>0||S.caseQ)o.push(['Courts',`${esc(S.stage)} due in court. The sketch artist is excited`]);
  o.push(['Opinion',pk(['Is the mosh pit too organized now?','Every ad-lib ranked, and why "huh" is number one','We wore a leather coat in July so you don\'t have to','The snare is too loud. The snare should be louder.'])]);
  o.push(['Local',pk([`${esc(S.city)} man returns shopping cart, declines interview`,'Goose still at large',`Corner store cat enters fourth year of service`,'Potluck rescheduled again due to rain'])]);return o.slice(0,4)}
const ASK=()=>{const n=S.stage.toLowerCase(),t=window.THUG?THUG.rank()[0]:'';return [
 [`is ${n} actually tough`,()=>t==='Certified'?'"Yes." (4,100 answers, and none of them are joking.)':t==='Studio gangster'||t==='Exposed'?'Top answer: "Once apologized to an automatic door."':'Top answer: "Seems nice."'],
 [`${n} net worth`,()=>{add('mood',2);return `$41 million, a horse and "part of a lake." Your bank app says ${usd(S.money)}.`}],
 [`${n} height`,()=>{add('mood',-1);return 'Five foot four. You\'re not five foot four. There\'s no way to report it.'}],
 [`${n} type beat`,()=>{if(once('seekb'))return 'You already listened to all of them.';mark('seekb');add('prod',1);return `${fmt(Math.max(3,Math.round(S.fans/400)))} results. Two of them are better than your actual beats. You took notes.`}],
 [`${n} mom`,()=>{if(S.rel.mom&&!once('seekm')){mark('seekm');R('mom',2)}return 'Her page has a review of a slow cooker, your baby pictures and more engagement than yours.'}]]};

// ---------- 3D inside the phone ----------
const front=(m,d,y,sx)=>{const r=m.ry||0,f=[Math.sin(r),Math.cos(r)],s=[f[1],-f[0]];return [m.P[0]+f[0]*d+s[0]*(sx||0),m.P[1]+y,m.P[2]+f[1]*d+s[1]*(sx||0)]};
function stage(place,o,look,mode,d,y,ty,sx){const h=document.getElementById('phCam');if(!h||!G3.ok)return null;cam3=1;G3.mount(h);const m=G3.setScene(place,Object.assign({pm:mode},o),look),sit=mode==='sittalk'?-.42:0;const a=front(m,d,y+sit,sx);G3.shot(a,front(m,d*.96,y+sit,(sx||0)*.6),[m.P[0],m.P[1]+ty+sit,m.P[2]],null,26);return m}
// you in the middle or on one side, friends in their own spots, everybody looking at the lens
function groupScene(place,o,l){const h=document.getElementById('phCam');if(!h||!G3.ok)return;cam3=1;const n=l.length,pk_=POSES[cs.p][0],ar=pk_==='around',bn=pk_==='bunny',c=n>2?(ar?.92:1):ar?.8:bn?.76:1,sl=SLOT[n-1];
  const mode=(id,i)=>ar?(i===2?'peace1':i?'around1':'around0'):bn&&i===1?'bunny1':(q=>q[(cs.k+i)%q.length])(FPOSE[id]||['pose']);G3.mount(h);
  const m=G3.setScene(place,Object.assign({pm:ar?(n>1?'around2':'around1'):bn?'bunny1':pk_,npcs:l.map((id,i)=>({look:lookFor(id),mode:mode(id,i),rel:[sl[i][0]*c,sl[i][1],sl[i][2]]}))},o),S.look),mid=n===1?.28*c:n>2?.115*c:0,d=GZOOM[n-1][cs.z],ty=GTY[cs.z],y=ty+.06+(n>2?.24:0);
  G3.shot(front(m,d,y,mid+.16),front(m,d*.97,y,mid+.05),front(m,0,ty,mid),null,26)}
function camScene(){MO.lens&&MO.lens(1);const l=withF();if(l.length){window.PHONE_CAMF=1;const b=BACK[cs.b][0],[hs,ho]=homeScene();return groupScene(b==='home'?hs:b,b==='home'?ho:BACK[cs.b][2]||{},l)}window.PHONE_CAMF=0;const sh=shotOf();if(sh&&cs.own){const h=document.getElementById('phCam');if(!h||!G3.ok)return;cam3=1;G3.mount(h);G3.setScene(sh.s,{pm:POSES[cs.p][0]},S.look);const c=sh.z[cs.z];G3.shot(c[0],c[0],c[1],c[1],26);return}const b=BACK[cs.b][0],[hs,ho]=homeScene(),z=ZOOM[cs.z];stage(b==='home'?hs:b,b==='home'?ho:BACK[cs.b][2]||{},S.look,POSES[cs.p][0],z[1],z[2]+.03,z[2],.22)}
function snap(){if(P().bat<=0)return go('dead');if(!okPose(cs.p)){cs.p=0;return draw()}const gun=!!(shotOf()&&shotOf().gun);const c=G3.canvas;G3.render();const W=288,H=384,l=withF(),x=document.createElement('canvas');x.width=W;x.height=H;const g=x.getContext('2d',{willReadFrequently:true}),k=Math.max(W/c.width,H/c.height),w=W/k,h=H/k;g.drawImage(c,(c.width-w)/2,Math.max(0,(c.height-h)*.32),w,h,0,0,W,H);
  const f=cs.f,D=g.getImageData(0,0,W,H),p=D.data;if(f)for(let i=0;i<p.length;i+=4){let r=p[i],e=p[i+1],b=p[i+2];const l=r*.3+e*.59+b*.11,n=Math.random()*18-9;if(f===1){r=e=b=(l-20)*1.25+n}else if(f===2){r=e=b=(l-60)*3+n*2}else if(f===3){r=l*1.5+n;e=l*.16;b=l*.2}else if(f===4){r=l*.4+r*.65+14+n;e=l*.4+e*.6+6+n;b=l*.4+b*.5+n}else{r=(r-24)*1.7;e=(e-24)*1.65;b=(b-24)*1.6}p[i]=r;p[i+1]=e;p[i+2]=b}
  g.putImageData(D,0,0);if(f===4){g.fillStyle='#ff9a3a';g.font='bold 17px monospace';g.fillText(`${MONS[S.month].toUpperCase()} ${S.year}`,15,H-18)}
  const L=pics(),same=L.slice(0,3).some(q=>q.p===cs.p&&q.f===cs.f&&q.b===cs.b&&(q.w||[]).join()===l.join()),q=Math.round(clamp(drip()*.42+MODELS[P().model].cam+(f?8:0)+(same?-14:8)+rnd(-8,22)-(P().crack?8:0)+(shotOf()?6:0)+(S.mood-50)*.12+l.length*7,3,99));
  const id='p'+Date.now().toString(36);L.unshift({id,src:x.toDataURL('image/jpeg',.72),q,p:cs.p,f,b:cs.b,mo:S.month,yr:S.year,w:l.length?l.slice():undefined,gn:gun?1:undefined});savePics();if(L.length>=10)ach('ph_pics');use(3);AU.play('flash');
  const fl=document.getElementById('phFlash');const who=l.length?pk(l):null;fl.innerHTML=`<img src="${L[0].src}" alt=""><span>${rate(q)}</span>${who?`<em>${esc(first(who))}: "${pk(SHOT[who==='infant'&&window.infantSoft&&infantSoft()?'soft':who]||['Send me that.'])}"</em>`:''}`;fl.className='phFlash'+(who?' w':'');void fl.offsetWidth;fl.classList.add('go');if(l.length)bond(l);chrome_();save();if(P().bat<=0)setTimeout(()=>on&&view==='cam'&&go('dead'),1500)}

// a picture together counts once a month per friend, and the first one ever counts extra
function bond(l){const w=fw(),up=[],nw=[];l.forEach(id=>{const f1=!w[id];w[id]=(w[id]||0)+1;if(once('sf'+id))return;mark('sf'+id);R(id,f1?6:3);(f1?nw:up).push(first(id))});if(nw.length||up.length)add('mood',3);
  if(nw.length)toast(`First picture with ${names(nw)}. Closer already.`,'Camera');else if(up.length)toast(`Closer with ${names(up)}.`,'Camera');ach('ph_duo');if(l.length>2)ach('ph_squad');if(Object.keys(FRI()).every(id=>w[id]))ach('ph_wall');
  cs.k++;const s=l.slice();setTimeout(()=>{if(on&&view==='cam'&&s.join()===withF().join())s.forEach((id,i)=>{const p=POSES[cs.p][0];if(p!=='around'&&!(p==='bunny'&&i===1)){const q=FPOSE[id]||['pose'];G3.setMode(i,q[(cs.k+i)%q.length])}})},700)}

// ---------- answering a text ----------
const steps=id=>id==='wrong'?DN[P().carl-1]:null;
function qOf(id){const h=P().th[id];if(!h||!h.q)return null;if(h.q.k==='denise'){const d=DN[h.q.c.i];return d?{ch:d.ch.map(c=>[c[0],c[1],c[2]]),c:h.q.c}:null}const t=T.find(x=>x.k===h.q.k);return t?{ch:t.ch,c:h.q.c,t}:null}
function reveal(id,n){hide=n;draw();const b=()=>{const e=V.querySelector('.phMsgs');if(e)e.scrollTop=1e6};b();const step=()=>{if(!on||view!=='thread'||arg!==id){hide=0;return}hide--;AU.play('tap');draw(1);b();if(hide>0)hT=setTimeout(step,ri(480,820))};hT=setTimeout(step,ri(620,980))}
function answer(id,i){const q=qOf(id),h=P().th[id];if(!q)return;const c=q.ch[i];if(c[3]&&!c[3].ok(S,q.c))return;h.q=null;h.u=0;put(id,1,c[1]);const r=delta(()=>c[2](q.c||{id}),S.rel[id]?id:null),rs=[].concat(r.out||[]);
  let n=0;if(id==='grp')r.out.forEach(x=>{put(id,0,x[1],x[0]);n++});else rs.forEach(x=>{put(id,0,x);n++});if(r.d){put(id,2,r.d);n++}if(!S.rel[id]||id!=='x')use(2);
  if(!Object.values(P().th).some(x=>x.u||x.q))ach('ph_zero');AU.play('whoosh');save();badge();reveal(id,n)}
function sendTo(id,txt,reply,f){put(id,1,txt);const r=f?delta(f,id):{d:''};[].concat(reply).forEach(x=>put(id,0,x));if(r.d)put(id,2,r.d);P().th[id].u=0;AU.play('whoosh');save();view='thread';arg=id;reveal(id,[].concat(reply).length+(r.d?1:0))}

// ---------- calls ----------
function ringOut(id,inc){if(P().bat<=0)return go('dead');const n=inc&&inc.n||N(id);use(inc?6:8);view='call';leave();if(!inc&&once('call'+id)){AU.play('bad');toast(`You already talked to ${n.split(' ')[0]} this month.`,'Calls');return go('calls')}
  callS={id,n,st:'ring',cap:'',in:inc};draw();AU.play('riser');const ans=inc||id==='mom'||chance(clamp(.62+(S.rel[id]?S.rel[id].r:0)/220,.12,.97)),me=callS;
  P().calls=P().calls.filter(c=>c.id!==id);P().calls.unshift({id,n,m:S.months,k:inc?'in':'out'});P().calls.length=Math.min(12,P().calls.length);
  hT=setTimeout(()=>{if(callS!==me||!on)return;if(!ans){callS.st='no';callS.cap='It rang and rang.';mark('call'+id);AU.play('bad');draw();return}pickUp(me)},inc?350:ri(1300,2100))}
function pickUp(me){const id=me.id,r=me.in&&me.in.unk?'unk':role(id),kind=CV[r]?r:'rival',c=pk(CV[kind]),x={id};me.x=x;mark('call'+id);if(id==='mom')ach('ph_mom');me.ch=c.ch.map(q=>q||play4(id));me.lines=c.o(x).slice();me.st='talk';draw();
  const pl=PLACE[kind]||PLACE.friend,v=pl[3]||[1.28,1.66,1.47,.12];
  stage(id==='solo'||id==='infant'?'street':pl[0],pl[1],me.in&&me.in.look?LK(me.in.look):lookFor(id),pl[2],...v);
  const next=()=>{if(callS!==me||!on)return;const l=me.lines.shift();if(l==null){if(me.done){me.st='over';draw2()}else{me.st='pick';draw2()}return}const d=clamp(l.length*.055+1,1.9,4.6);me.cap=l;draw2();G3.say&&G3.say(l,d);hT=setTimeout(next,d*1000)};me.next=next;hT=setTimeout(next,500)}
// the call screen updates around the live picture instead of being redrawn
function draw2(){const c=callS;if(!c||view!=='call')return;const t=document.createElement('div');t.innerHTML=VW.call();const q=s=>[V.querySelector(s),t.querySelector(s)];['.phCap','.phCh'].forEach(s=>{const [a,b]=q(s);if(a&&b)a.innerHTML=b.innerHTML});let f=V.querySelector('.phFx');if(c.fx&&!f){f=document.createElement('p');f.className='phFx';V.querySelector('.phCall').insertBefore(f,V.querySelector('.phEnd'))}if(f)f.textContent=c.fx||'';chrome_()}
function sayC(i){const c=callS;if(!c||c.st!=='pick')return;const x=c.ch[i];if(x[2]&&!x[2].ok(S))return;const r=delta(()=>x[1](c.x),S.rel[c.id]?c.id:null);c.lines=[].concat(r.out||[]);c.fx=r.d;c.st='talk';c.done=1;save();c.next()}
const VMS=['You said "hey, it\'s me" and then nothing for nine seconds.','You left a whole verse by accident. It was good.','You said "call me back" and then your own phone number, wrong.','You sang the beep back to them.'];

// ---------- goose run ----------
function goose(){const c=document.getElementById('phG');if(!c)return;const W=320,H=Math.round(clamp(320*c.clientHeight/Math.max(1,c.clientWidth),420,760));c.height=H;const x=c.getContext('2d'),G=H-150,me={stop:0};gm=me;let st='ready',y=G,vy=0,j=0,t=0,sp=200,sc=0,ob=[],co=[],nx=1.2,near=0,hit=0,last=0,stars=Array.from({length:26},()=>[Math.random()*W,Math.random()*250,Math.random()*1.4+.4]),sky=Array.from({length:9},(_,i)=>[i*44,40+Math.random()*110]);
  const tap=e=>{e&&e.preventDefault();if(st==='ready'){st='go';AU.play('whoosh')}else if(st==='over'){if(t>.7){if(P().bat<=0)return go('dead');use(4);st='go';y=G;vy=0;sc=0;sp=200;ob=[];co=[];nx=1.2;near=0;hit=0;t=0;chrome_()}}else if(j<2){vy=j?-430:-520;j++;AU.play('tap')}};
  c.onpointerdown=tap;me.key=e=>{if(e.code==='Space'){tap(e)}};document.addEventListener('keydown',me.key);
  const over=()=>{st='over';t=0;AU.play('bad');const p=P(),s=Math.floor(sc);if(!once('goose')){mark('goose');add('mood',3)}if(s>p.hs){p.hs=s;const b=hsOf('tre');if(s>b&&!p.used.gtre&&S.rel.tre){p.used.gtre=1;const h=th('tre');put('tre',0,['bro how you beat my goose run score','i been playing that since march']);h.u=1}}if(s>=600)ach('ph_goose');save();badge()};
  const bird=(gx,gy,f,big)=>{x.save();x.translate(gx,gy);x.scale(big||1,big||1);x.fillStyle='#fff';x.beginPath();x.ellipse(0,-22,19,12,-.12,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(13,-28);x.quadraticCurveTo(20,-42,24,-50);x.stroke();x.beginPath();x.arc(26,-52,6,0,7);x.fill();x.fillStyle='#ff2a3c';x.beginPath();x.moveTo(30,-55);x.lineTo(42,-51+Math.sin(f*20)*2);x.lineTo(30,-48);x.fill();x.fillStyle='#000';x.fillRect(27,-55,2.500,2.500);x.strokeStyle='#ddd';x.lineWidth=4;x.beginPath();x.moveTo(-4,-26);x.lineTo(-18,-26-Math.sin(f*22)*20);x.stroke();x.strokeStyle='#ff2a3c';x.lineWidth=3;for(const q of[0,3.14]){x.beginPath();x.moveTo(-2,-11);x.lineTo(-2+Math.sin(f*16+q)*8,0);x.stroke()}x.restore()};
  const run=(gx,gy,f,air)=>{x.strokeStyle='#fff';x.lineWidth=6;x.lineCap='round';const s=air?1.1:Math.sin(f*15);x.beginPath();x.moveTo(gx,gy-50);x.lineTo(gx-3,gy-26);x.stroke();for(const q of[1,-1]){x.beginPath();x.moveTo(gx-3,gy-26);x.lineTo(gx-3+q*s*8,gy-13);x.lineTo(gx-6+q*s*15,gy-(q*s<0?6:0));x.stroke();x.beginPath();x.moveTo(gx-1,gy-46);x.lineTo(gx-1-q*s*11,gy-34);x.stroke()}x.fillStyle='#fff';x.beginPath();x.arc(gx+2,gy-60,9,0,7);x.fill()};
  const loop=n=>{if(me.stop||!c.isConnected){document.removeEventListener('keydown',me.key);return}requestAnimationFrame(loop);const dt=Math.min(.034,(n-last)/1000||.016);last=n;t+=dt;
    if(st==='go'){sp=Math.min(470,sp+dt*7);sc+=dt*sp/14;vy+=1500*dt;y+=vy*dt;if(y>=G){y=G;vy=0;j=0}nx-=dt;if(nx<=0){const k=Math.random(),w=k<.45?[24,30]:k<.75?[46,30]:k<.9?[26,58]:[60,8];ob.push({x:W+20,w:w[0],h:w[1]});nx=rnd(.85,1.65)*(230/sp+.42);if(Math.random()<.6)co.push({x:W+20+rnd(70,150),y:G-rnd(50,130)})}
      ob.forEach(o=>o.x-=sp*dt);co.forEach(o=>o.x-=sp*dt);ob=ob.filter(o=>o.x>-70);hit=Math.max(0,hit-dt);near=Math.max(0,near-dt/9);
      for(const o of ob)if(!hit&&o.x<112&&o.x+o.w>92&&y>G-o.h+5){hit=1.1;if(near>.05){over();break}near=1;AU.play('hit')}
      co=co.filter(o=>{if(Math.abs(o.x-102)<20&&Math.abs(o.y-(y-34))<34){sc+=25;AU.play('coin');return false}return o.x>-20})}
    x.fillStyle='#050505';x.fillRect(0,0,W,H);x.fillStyle='#777';stars.forEach(s=>x.fillRect(s[0],s[1],s[2],s[2]));x.fillStyle='#141414';sky.forEach(b=>{const q=((b[0]-sc*3.2)%(396)+396)%396-44;x.fillRect(q,G-b[1],38,b[1])});x.fillStyle='#fff';x.fillRect(0,G,W,2);x.fillStyle='#2a2a2a';for(let i=0;i<7;i++)x.fillRect(((i*60-sc*14)%420+420)%420-60,G+16+i%3*14,26,2);
    ob.forEach(o=>{if(o.h<10){x.fillStyle='#444';x.beginPath();x.ellipse(o.x+o.w/2,G+2,o.w/2,5,0,0,7);x.fill();return}x.fillStyle='#0c0c0c';x.strokeStyle='#fff';x.lineWidth=2;for(let q=0;q<o.w;q+=24){const w=Math.min(24,o.w-q);x.fillRect(o.x+q,G-o.h,w,o.h);x.strokeRect(o.x+q,G-o.h,w,o.h);x.beginPath();x.arc(o.x+q+w/2,G-o.h/2,Math.min(8,w/3),0,7);x.stroke()}});
    co.forEach(o=>{x.strokeStyle='#ff2a3c';x.lineWidth=2.500;x.beginPath();x.arc(o.x,o.y+Math.sin(t*5)*3,8,0,7);x.stroke();x.fillStyle='#ff2a3c';x.fillRect(o.x-1.500,o.y-1.500+Math.sin(t*5)*3,3,3)});
    if(!(hit&&Math.floor(t*16)%2))run(102,y,t,y<G);bird(st==='over'?74:8+near*38,G-Math.abs(Math.sin(t*8))*4,t,1);
    x.textAlign='center';x.fillStyle='#fff';x.font='900 44px Archivo, sans-serif';x.fillText(Math.floor(sc),W/2,96);x.font='700 11px "Space Mono", monospace';x.fillStyle='#999';x.fillText(`BEST ${P().hs}`,W/2,116);
    if(st!=='go'){x.fillStyle='rgba(0,0,0,.72)';x.fillRect(0,150,W,200);x.fillStyle='#fff';x.font='900 30px Archivo, sans-serif';x.fillText(st==='ready'?'GOOSE RUN':'IT GOT YOU',W/2,190);x.font='700 12px "Space Mono", monospace';x.fillText(st==='ready'?'tap to jump, twice to go higher':'tap to go again',W/2,212);
      const L=[['You',Math.max(P().hs,Math.floor(sc))]].concat(['tre','nyx','mom'].concat(Object.keys(FRI()).filter(isF).slice(0,2)).filter(i=>S.rel[i]).map(i=>[N(i),hsOf(i)])).sort((a,b)=>b[1]-a[1]).slice(0,5);x.font='700 13px "Space Mono", monospace';L.forEach((l,i)=>{x.fillStyle=l[0]==='You'?'#ff2a3c':'#ccc';x.textAlign='left';x.fillText(`${i+1} ${l[0]}`,58,242+i*20);x.textAlign='right';x.fillText(l[1],262,242+i*20)})}};requestAnimationFrame(loop)}
const hsOf=id=>{let h=5;for(const c of String(id))h=(h*37+c.charCodeAt(0))%811;return id==='mom'?1240:id==='tre'?286:120+h%420};

// ---------- after a screen is drawn ----------
const AFT={
 thread:id=>{const h=P().th[id];if(h&&h.u){h.u=0;badge();use(1);chrome_()}const e=V.querySelector('.phMsgs');if(e)e.scrollTop=1e6},
 cam:()=>camScene(),
 love:()=>{const c=deck&&!deck.hit&&!S.rel.partner&&!once('spark')&&S.age>=18?deck.l[deck.i]:null;if(c&&document.getElementById('phCam'))stage('photo',{},LK(c.look),'pose',1.5,1.5,1.44,.2)},
 goose:()=>goose(),
 note:()=>{const t=document.getElementById('phTa');if(t&&!t.value)t.focus()},
 host:()=>{if(hosting){const b=document.getElementById('phH');b.innerHTML=hosting.h;hosting.b&&hosting.b(b)}}};

// ---------- buttons ----------
const need=(e,cost)=>{if(e&&S.energy<e){AU.play('bad');toast('Out of energy this month. Hit Next month.');return false}if(cost&&S.money<cost){AU.play('bad');toast('Not enough money.');return false}return true};
const spend=(t,a)=>{S.money-=a;P().tx.unshift({t,a:-a,mo:S.month});P().tx.length=Math.min(24,P().tx.length)};
let hback='home';const hostIn=(b,f)=>{hback=b;hosting={wait:1};f();if(hosting&&hosting.wait)hosting=null};
const DO={
 close,homebar(){if(view==='home'||view==='lock'||view==='dead')close();else go('home')},
 go(v,a){if(v==='goose')use(5);if(v==='cam')use(2);go(v,a)},
 charge(){if(!need(0,15))return;spend('Gas station outlet',15);mark('charge');P().bat=55;AU.play('good');go('home')},
 ans:(id,i)=>answer(id,+i),
 wg(id){if(once('wg'+id))return;mark('wg'+id);use(3);sendTo(id,pk(['what\'s good','you up?','thinking about you. how you been','yo']),lineOf(WG,id),()=>{R(id,S.rel[id].r<-20?1:3)})},
 sendpic:id=>go('sendpic',id),
 dopic(id,p){mark('pic'+id);use(3);const h=th(id);h.m.push({w:1,t:'[photo]',p,m:S.months});const r=delta(()=>{const x=pics().find(y=>y.id===p);R(id,x&&x.w&&x.w.includes(id)?5:3)},id),a=lineOf(PIC,id);put(id,0,a);put(id,2,r.d);h.u=0;AU.play('whoosh');save();view='thread';arg=id;reveal(id,2)},
 more(id){hostIn('thread:'+id,()=>person(id))},
 call:id=>S.rel[id]?ringOut(id):toast('The number doesn\'t work anymore.','Calls'),
 hang(){AU.play('close');const c=callS;if(c&&c.st==='pick'&&S.rel[c.id]){R(c.id,-2);toast(`You hung up on ${c.n.split(' ')[0]}.`,'Calls')}go('calls');render()},
 say:i=>sayC(+i),
 vm(){const c=callS;if(!c)return;c.st='over';c.cap=pk(VMS);if(S.rel[c.id]){R(c.id,1);if(chance(.6)){const h=th(c.id);put(c.id,0,pk(['got your voicemail. what WAS that','call you back later. or don\'t text me. i mean text me','i listened to it twice']));h.u=1}}save();draw()},
 cp(i){i=+i;if(lockPose(i)){AU.play('bad');toast(S.age<18?'You can take this one when you turn 18.':'Turn on mature content in settings for this one.','Camera');return}const st=V.querySelectorAll('.phStrip')[1],x=st?st.scrollLeft:0,was=!!shotOf();cs.p=i;if(shotOf()){cs.own=1;if(!was)cs.z=2}draw();const s2=V.querySelectorAll('.phStrip')[1];if(s2)s2.scrollLeft=x},cw(id){if(addF(id)){const x=V.querySelector('.phW').scrollLeft;draw();V.querySelector('.phW').scrollLeft=x}},cf(i){cs.f=+i;V.querySelector('.phCam').style.setProperty('--f',FILT[cs.f][1]||'none');const s=V.querySelector('.phF');[...s.children].forEach((b,j)=>b.classList.toggle('on',j===cs.f))},cz(){cs.z=(cs.z+1)%ZOOM.length;draw()},cb(){const h=shotOf();if(h&&!withF().length){if(!h.any)return;if(cs.own){cs.own=0;cs.b=0}else if(cs.b===BACK.length-1){cs.own=1}else cs.b++}else cs.b=(cs.b+1)%BACK.length;draw()},snap,
 post(id){const x=pics().find(y=>y.id===id);if(!x||x.up||!need(1))return;S.energy--;x.up=1;savePics();use(4);if(x.gn){add('heat',S.gun?6:3);add('clout',2);if(window.THUG){const t=THUG.ens();t.img=clamp(t.img+6,0,100);if(!S.gun&&!t.rc.includes('gun'))t.rc.push('gun')}log(S.gun?'You posted it with the strap out. A detective liked it, then unliked it.':'You posted it with a prop gun. The comments are zooming in on it.',S.gun?'bad':'')}const wf=(x.w||[]).filter(isF),r=socialPhone.post('frame',{t:'photo',q:.55+x.q/65+wf.length*.15,v:(x.q>=75?.07:0)+wf.length*.05});add('clout',x.q/28+wf.length);
  if(wf.length){const id=pk(wf),g=Math.round(60+S.fans*.006*wf.length+(FRI()[id].sk||50)*2);add('fans',g);wf.forEach(f=>R(f,1));toast(`${first(id)} shared it. +${fmt(g)} fans`,'FRAME')}AU.play(r.viral?'impact':'good');toast(`${fmt(r.likes)} likes · +${fmt(r.gain)} followers`,r.viral?'It went viral':'FRAME');save();draw(1)},
 wallp(id){P().wimg=P().wimg===id?null:id;AU.play('good');save();draw(1)},
 delp(id){const l=pics(),i=l.findIndex(y=>y.id===id);if(i>=0)l.splice(i,1);savePics();if(P().wimg===id)P().wimg=null;save();go('pics')},
 lv(){const lk=LIVE.locked();if(lk){AU.play('bad');return toast(lk)}close();LIVE.open()},
 sp(k){if(k==='feed'||k==='composer')use(3);hostIn('soc',()=>socialPhone[k]())},
 bgm(){if(window.bgmPick)hostIn('wavr',()=>bgmPick())},
 doshare(id){if(once('share')||!released().length)return go('wavr');mark('share');use(4);const g=pk(released().slice().sort((a,b)=>b.rel-a.rel).slice(0,3)),y=chance(clamp(.35+S.rel[id].r/160,.05,.9));sendTo(id,`listen to this. "${esc(g.t)}"`,y?pk(['ok this is crazy. posting it','why didn\'t you send me this sooner','ran it back 4 times. on my story now']):pk(['the beat is cool','i\'ll listen later','is this the finished one']),()=>{if(y){g.boost=Math.max(1,g.boost)*1.2;add('hype',4);R(id,2)}})},
 crypto(){hostIn('bank',()=>window.openCrypto&&openCrypto())},money(){hostIn('bank',()=>TABS.money())},
 payto(id){if(once('pay'+id)){toast('One transfer a month. Bank rules.','Stash');return}go('payto',id)},
 dopay(id,a){a=+a;if(once('pay'+id)||!need(0,a))return;mark('pay'+id);spend(`To ${N(id)}`,a);use(2);const w=a/Math.max(200,S.money+a),n=Math.round(clamp(2+Math.log10(a)*1.7+w*9,2,18));sendTo(id,`sent you ${usd(a)}`,{mom:['baby this is too much','...how much is left'],tre:['BRO','what do i have to do. i\'ll do it'],partner:['what is this for','i love it. but what is it for'],dez:['is this a bonus or a bribe. either way thank you'],kid:['can i get it in coins'],rival:['is this a trick','it cleared. ok. respect'],producer:['wait you\'re EARLY?']}[role(id)]||['you didn\'t have to do that. thank you'],()=>{R(id,n);if(id==='mom'&&a>=5000)add('mood',5)})},
 pull(id){const L=PLACES.find(x=>x.id===id);if(!L||once('pl'+id)||L.ok&&!L.ok())return;if(L.open){close();L.open();return}if(!need(L.e||0,L.cost||0))return;S.energy-=L.e||0;if(L.cost)spend(L.n,L.cost);mark('pl'+id);use(3);close();const m=L.go();if(m){log(`${L.n}: ${m}`);result(L.n,m,'Pull Up','good')}render();save()},
 bar(){const p=P();if(p.used.bar!==S.months){p.used.bar=S.months;p.barN=0}if(p.bars>=5||p.barN>=3)return;p.barN++;use(5);const b=pk(BARS.filter(x=>x[0]!==p.lb));p.lb=b[0];go('bar',{l:b[0],o:b.slice(1).sort(()=>Math.random()-.5)})},
 barans(i){const b=arg,x=b.o[+i],s=x[1],p=P();if(s>=2){p.bars=Math.min(5,p.bars+(s===3?1:.5));p.bars=Math.round(p.bars*2)/2;add('skill',1);p.nb=(p.nb||0)+1;if(p.nb>=8)ach('ph_bars')}add('mood',s===0?2:1);AU.play(s>=2?'good':'bad');save();go('bardone',{l:b.l,a:x[0],s})},
 saven(i){const t=document.getElementById('phTa').value.trim(),n=P().notes;if(t){if(i==='new')n.unshift({t,mo:S.month});else n[+i].t=t;n.length=Math.min(20,n.length)}AU.play('good');save();go('notes')},deln(i){P().notes.splice(+i,1);save();go('notes')},
 eat(i){const f=FOOD[+i];if(once('food')||!need(0,f[2]))return;mark('food');spend(f[0],f[2]);use(2);const o={w:1,f};go('food',o);hT=setTimeout(()=>{if(!on||view!=='food')return;},10);const r=delta(()=>{for(const k in f[3])add(k,f[3][k]);return pk(f[4])});o.txt=r.out;o.fx='';save();setTimeout(()=>{o.done=1;o.fx=r.d;if(on&&view==='food'&&arg===o){AU.play('good');draw(1)}},2300)},
 tip(){if(!need(0,20))return;spend('Tip',20);add('rep',1);arg.tip=1;AU.play('coin');save();draw(1)},
 sw(y){const c=deck.l[deck.i++];if(+y&&!deck.done&&(chance(clamp(.28+drip()/260+S.clout/300+S.mood/700,.1,.8)))){deck.hit=c;AU.play('good')}else AU.play(+y?'tap':'whoosh');use(1.5);draw()},
 opn(i){const c=deck.hit;deck.hit=null;mark('spark');if(!need(1)){draw();return}S.energy--;close();enqueue(async()=>{await runCine('v96_date',c);const ok=chance(clamp([.35,.62,.6][+i]+S.mood/500+drip()/500,.2,.92));if(ok)LOVE.start(c);else add('mood',-4);await popup({tag:'Sparks',title:ok?`You and ${esc(c.n)}`:'No spark',text:ok?`The first date ran six hours. You're seeing each other now.<br><small>${LOVE.TR[c.tr][1]}</small>`:`${esc(c.n)} was nice. ${+i===0?'You opened with "hey." It went about like that.':'You both said "we should do this again" at the same time, and neither of you meant it.'}`,choices:['Continue'],sfx:ok?'good':'bad'});render();save()})},
 unspark(){mark('unspark');R('partner',4);AU.play('good');save();draw()},
 ask(i){const a=ASK()[+i],r=delta(()=>a[1]());use(1);save();go('seek',{q:a[0],a:r.out,fx:r.d})},
 fix(){if(!need(0,150))return;spend('Screen repair',150);P().crack=0;AU.play('good');save();draw(1)},
 up(){const p=P(),n=MODELS[p.model+1];if(!n||!need(0,n.cost))return;spend(n.n,n.cost);p.model++;p.crack=0;p.bat=100;add('clout',2);AU.play('impact');save();draw()},
 pick(k,j){const p=P();j=+j;if(k==='wall'){p.wall=j;p.wimg=null}else if(k==='case')p.cs=j;else{p.ring=j;RINGS[j][1]()}save();draw(1)},
 dnd(){P().dnd=P().dnd?0:1;save();draw(1)},none(){}};
el.addEventListener('click',e=>{if(e.target===el){close();return}const b=e.target.closest('[data-a]');if(!b||b.disabled||!on)return;const [k,...a]=b.dataset.a.split(':');if(!['snap','homebar','ans','wg','hang'].includes(k))AU.play('click');
  if(b.classList.contains('off')){AU.play('bad');toast(once('food')&&k==='eat'?'You already ordered this month.':'Not enough money.');return}
  if(k==='go'&&a[0]==='thread')return DO.go('thread',a[1]);if(k==='go')return DO.go(a[0],a.slice(1).join(':')||null);DO[k]&&DO[k](...a)});
btn.onclick=e=>{e.stopPropagation();open()};
ban.onclick=()=>{const id=ban.dataset.id,k=ban.dataset.k;ban.classList.remove('on');if(k==='text')open('thread',id)};
document.addEventListener('keydown',e=>{if(on&&e.key==='Escape'&&!busy()){e.preventDefault();e.stopPropagation();view==='home'||view==='lock'?close():go('home')}},true);

// somebody calling you: a banner you can take or leave
let ringT=0;
function incoming(){const p=P(),c=p.call;if(!c||on||busy()||S.jail>0||S.dead)return;p.call=null;if(p.dnd||p.bat<=0){miss(c);return}
  ban.innerHTML=`${ava(c.id,c.n)}<span><b>${esc(c.n)}</b><small>is calling</small></span><button type="button" data-r="0">Decline</button><button type="button" class="y" data-r="1">Answer</button>`;ban.dataset.k='call';ban.className='phBan on call';let n=0;const rg=()=>{RINGS[P().ring][1]()};rg();ringT=setInterval(()=>{if(!S||++n>5){stop();if(S)miss(c)}else rg()},1500);
  const stop=()=>{clearInterval(ringT);ban.classList.remove('on','call');ban.onclick=tapB};ban.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;e.stopPropagation();stop();if(+b.dataset.r){open('home');if(on)ringOut(c.id,c)}else{if(S.rel[c.id])R(c.id,-1);miss(c)}}}
const tapB=ban.onclick;
function miss(c){const p=P();p.calls.unshift({id:c.id,n:c.n,m:S.months,k:'miss'});p.calls.length=Math.min(12,p.calls.length);if(S.rel[c.id]&&chance(.5)){const h=th(c.id);put(c.id,0,pk(['called you','call me back when you can. nothing bad','you\'re busy huh']));h.u=1}save();badge()}

// ---------- the months go by ----------
function seed(){const p=P();if(p.sd)return;p.sd=1;
  if(S.rel.mom){put('mom',0,'this is your mother');put('mom',1,'i have your number saved mom');put('mom',0,'ok good. this is your mother')}
  if(S.rel.tre){put('tre',0,'new phone who dis');put('tre',1,'you texted me');put('tre',0,'ok but who dis')}
  if(S.rel.nyx){put('nyx',0,'beat pack in ur email');put('nyx',1,'which email');put('nyx',0,'the embarrassing one')}}
const who=t=>{const r=t.r;if(r.startsWith('f:')){const id=r.slice(2);return isF(id)?[id]:[]}if(r==='grp')return GP().length>=2?['grp']:[];if(r==='homie')return S.set?['homie']:[];if(r==='unk')return ['u_'+t.k];return Object.keys(S.rel).filter(id=>role(id)===r&&(r!=='kid'||kidAge(id)>=7)&&(r!=='rival'||S.rel[id].r>-60))};
function deliver(id,t,c){const h=th(id,t.n);const m=t.m(c);m.forEach(x=>Array.isArray(x)?put(id,0,x[1],x[0]):put(id,0,x));h.q={k:t.k,c};h.u=1;h.qm=S.months;P().seen[t.k]=S.months;t.a&&t.a();return m}
function month(){const p=P();p.bat=100;seed();
  const net=Math.round(S.money-(p.lm==null?S.money:p.lm));if(net)p.tx.unshift({t:net>0?'Streams, shows and the rest':'Bills and the rest',a:net,mo:S.month});p.tx.length=Math.min(24,p.tx.length);
  // left on read
  for(const id in p.th){const h=p.th[id];if(h.q&&h.q.k!=='denise'&&S.months-(h.qm||0)>=3){h.q=null;h.u=0;if(S.rel[id]){R(id,-3);put(id,0,pk({mom:['i know you\'re busy. love you'],partner:['ok then'],kid:['hello???'],dez:['never mind. handled it']}[role(id)]||['nvm','all good. forget it']))}}}
  let n=1+(chance(.5)?1:0)+(chance(.2)?1:0),lastN=null;const got=new Set();
  while(n-->0){const pool=[];T.forEach(t=>{if(p.seen[t.k]!=null&&S.months-p.seen[t.k]<t.cd)return;try{if(t.c&&!t.c())return}catch(e){return}who(t).filter(id=>!got.has(id)&&!(p.th[id]&&p.th[id].q)).forEach(id=>pool.push([t,id]))});if(!pool.length)break;
    // pick the text first, then who sends it, so a big contact list doesn't drown out everybody else
    const ks=[...new Set(pool.map(x=>x[0]))];let w=ks.reduce((a,t)=>a+t.w,0)*Math.random(),t=ks[0];for(const k of ks){w-=k.w;if(w<=0){t=k;break}}
    const id=pk(pool.filter(x=>x[0]===t))[1],c=Object.assign({id},t.pre?t.pre():{});try{const m=deliver(id,t,c);got.add(id);const z=m[m.length-1];lastN=[id,Array.isArray(z)?z[1]:z]}catch(e){console.error(e)}}
  // Denise
  if(S.months>=3&&p.carl<4&&(p.carlM==null||S.months-p.carlM>=2)&&!(p.th.wrong&&p.th.wrong.q)&&chance(p.carl?.5:.16)){const d=DN[p.carl];const h=th('wrong');h.n='Denise (?)';put('wrong',0,d.m);h.q={k:'denise',c:{i:p.carl}};h.u=1;p.carl++;p.carlM=S.months;lastN=['wrong',d.m[0]]}
  else if(p.carl===4&&!(p.th.wrong&&p.th.wrong.q)&&S.months-p.carlM>=1&&!p.pot){p.pot=1;fireEvent(POT)}
  if(p.leak&&S.months>p.leak.m){const L=p.leak;p.leak=null;if(chance(.5))fireEvent(LEAK,L)}
  p.call=null;if(chance(.24)){const l=inTouch().filter(id=>['mom','tre','partner','dez','friend','kid'].includes(role(id))&&S.rel[id].r>10);if(l.length&&!chance(.14)){const id=pk(l);p.call={id,n:N(id)}}else p.call={id:'spam',n:'Potential spam',unk:1,look:{skin:pk(SKINS),hair:'short',top:'polo',topCol:'#3a6a8a',eyes:'specs'}}}
  p.note=lastN;p.lm=S.money}
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S||S.dead||S.jail>0)return;try{month()}catch(e){console.error(e)}};

const POT={id:'ph_pot',cine:'ph_cookout',t:'The potluck',x:()=>'<p>It finally stopped raining. Forty people from a block you\'ve never lived on, and every one of them has heard of Carl. Both Carls.</p>',ch:[
  ['Play a song on Carl\'s banjo',()=>{ach('ph_carl');add('fans',Math.round(150+S.fans*.02));add('mood',12);add('rep',4);const g=makeSong({t:'NO RAISINS',feat:'Carl'});g.q=clamp(g.q+10,1,99);P().carl=5;return 'Somebody filmed it. "NO RAISINS" (feat. Carl) is in your vault. Linda is a backup singer now.'}],
  ['Bring an actual potato salad',()=>{ach('ph_carl');add('mood',14);add('health',5);add('rep',2);P().carl=5;return 'You made it yourself. Denise took one bite, closed her eyes and said, "There\'s raisins in this." There were no raisins. She\'ll never believe you.'}],
  ['Tell them who you really are',()=>{ach('ph_carl');add('mood',10);add('fans',Math.round(60+S.fans*.005));P().carl=5;return 'Denise looked you up on the spot. She read one lyric out loud to the whole table. Nobody spoke. Then she said, "Well. You\'ve been through a lot."'}]]};
const LEAK={id:'ph_leak',t:'Screenshots',x:(s,c)=>`<p><b>${esc(c.n)}</b> posted your texts. All of them. Including the typo.</p>`,ch:[
  ['Post the rest of the thread',()=>{add('hype',9);add('rep',2);add('clout',3);return 'Context helped. You come off fine. They come off like somebody who keeps screenshots.'}],
  ['Say your phone was stolen',()=>{add('rep',-4);add('clout',2);return 'You posted that from your phone.'}],
  ['Own the typo',()=>{add('mood',4);add('fans',Math.round(40+S.fans*.005));return 'You put the typo on a shirt. It outsold your last three shirts.'}]]};
C('ph_lost',{scene:'street',opts:()=>({label:'The back seat of a cab, 3 AM',carCol:'#d6a02a',npcs:[{look:LK({skin:'#a87c5a',hair:'short',beard:'full',top:'polo',topCol:'#3a3a3d',bottom:'slim',botCol:'#222',shoes:'runner'}),mode:'talk'}]}),music:'dark',lines:()=>['Left pocket. Right pocket. Other left pocket.','Driver: "You left this. It kept buzzing. I read some of it."','He looks at you differently now.','Driver: "Call your mother."']});
EVENTS.push({id:'ph_lost',w:3,cd:18,c:s=>!s.jail&&s.months>4&&s.phone&&Object.keys(s.phone.th).length>2,cine:'ph_lost',t:'You left your phone in a cab',
 x:()=>'<p>The driver brought it back. He also read your notes app. He has <b>thoughts</b>.</p>',ch:[
  ['Ask what he thinks',s=>{add('skill',2);P().bars=Math.min(5,P().bars+1);return 'He\'s been driving rappers around for twenty years. He crossed out one word and moved another. It\'s better. You hate that it\'s better.'}],
  ['Tip him $100',s=>{s.money-=Math.min(s.money,100);add('rep',3);return 'He said he\'d never tell anyone what he read. Then he said, "Especially the one about the porch."'}],
  ['Wipe it and start over',s=>{const p=P();p.notes=[];p.bars=0;add('mood',5);return 'Clean phone, clean head. You immediately miss one of the notes and will never remember which.'}]]});
// losing a fight is hard on a screen
const oC=window.cine;window.cine=(n,c)=>{oC(n,c);if(S&&n==='scrap'&&c&&(c.k==='lose'||c.k==='jumped')&&!P().crack&&chance(.45)){P().crack=1;log('Your phone screen cracked in the fight.','bad')}};
// bars saved in your notes go into the next song you make
const oM=window.makeSong;window.makeSong=o=>{const g=oM(o),p=P();if(p&&p.bars>=1){const n=Math.floor(p.bars);p.bars-=n;const u=n*2;g.q=clamp(g.q+u,1,99);g.bars=n;log(`You used ${n} bar${n>1?'s':''} from your notes on "${esc(g.t)}". It came out better.`,'good')}return g};

// ---------- once a second: badge, banners, calls ----------
setInterval(()=>{const g=document.getElementById('game').classList.contains('on');if(!S||!g){if(on){on=false;window.PHONE_ON=0;el.classList.remove('on');V.innerHTML=''}ban.classList.remove('on');return}
  ens();if(!S.phone.sd&&!busy()){seed();const h=S.phone.th.tre;if(h&&!S.months){h.u=1;S.phone.note=['tre','ok but who dis']}}
  badge();if(on||busy()||S.jail>0||S.dead)return;const p=S.phone;if(p.note){const n=p.note;p.note=null;note(n[0],n[1])}else if(p.call&&!ban.classList.contains('on'))incoming()},1000);
// from a friend's profile, or right after you meet them
const camW=id=>{cs.w=[];cs.p=0;if(on)go('cam');else open('cam');if(!on||view!=='cam')return false;addF(id);use(2);draw();return true};
const meetPic=id=>{enqueue(async()=>{if(!S||S.dead||S.jail>0||!isF(id)||P().bat<=4||fw()[id])return;const i=await popup({tag:'Camera',title:`Get a picture with ${first(id)}?`,text:`<p>You just met. ${esc(N(id))} is standing right there.</p>`,choices:['Take a picture','Not today']});if(i!==0)return;for(let k=0;k<20&&busy();k++)await new Promise(r=>setTimeout(r,80));if(!camW(id))return;await new Promise(r=>{const t=setInterval(()=>{if(!on){clearInterval(t);r()}},150)})})};
window.PHONE={open,close,go,month,cam:camW,meetPic,shots:id=>S&&S.phone&&S.phone.fw&&S.phone.fw[id]||0,T,DN,CV,PLACES,get on(){return on},get view(){return view},
 host(t,h,b){if(!on||!hosting)return false;const back=hosting.wait?hback:hosting.back;hosting={t,h,b,back};leaveSoft();view='host';draw();return true},
 unhost(){if(on&&hosting&&!hosting.wait){const b=hosting.back.split(':');hosting=null;setTimeout(()=>{if(on&&!hosting&&view==='host')go(b[0],b.slice(1).join(':')||null)},0)}}};
function leaveSoft(){if(cam3){cam3=0;refreshHome()}}
})();
