// UNDAGROUND · SHORTFUZE — the nemesis. He keeps showing up all game, and every run-in makes him madder.
// The fight itself (MELTDOWN, set up in ladder.js) only opens once you have 5M fans.
// Fictional character: his name, crew and every line here are made up. His live-stream scene recreates a clip the
// player supplied; its audio ('fuzevox' in themes.js) is that clip, kept for private use.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LD=window.LADDER||{};
const st=()=>S&&S.bosses&&S.bosses.fuze;
const met=()=>{const b=st();return !!(b&&b.met)};
const live=()=>{const b=st();return !!(b&&b.met&&!b.beat)};
const ang=()=>{const b=st();return b?Math.round(b.anger||0):0};
const LOOK=o=>Object.assign({},DEFLOOK,(RIVALS.find(r=>r.id==='fuze')||{}).look,o||{});
const LIVELOOK=()=>LOOK({hat:'durag',hatCol:'#7fa3c9',top:'tee',topCol:'#17171a',belt:0});
const ME=()=>'@'+String((S&&S.stage)||'you').toLowerCase().replace(/[^a-z0-9_.]/g,'');
const fans=()=>{const r=(S.rivals||[]).find(x=>x.id==='fuze');return r?r.fans:1200000};

// ---------- the anger meter ----------
const TIERS=[[0,'Side-eye'],[15,'Annoyed'],[30,'Heated'],[50,'Furious'],[70,'Crashing out'],[88,'Nuclear']];
const tierOf=a=>{let t=0;TIERS.forEach((x,i)=>{if(a>=x[0])t=i});return t};
const tName=()=>TIERS[tierOf(ang())][1];
// pick a line by how mad he is: [calm-ish, mad, crashing out]
const byT=arr=>{const t=tierOf(ang());return pk(arr[t<2?0:t<4?1:2])};
// every run-in adds a little: it takes the whole game to go from side-eye to nuclear
function rage(n){const b=st();if(!b||b.beat)return;const t0=tierOf(b.anger||0);b.anger=clamp(Math.round(((b.anger||0)+n*.45)*10)/10,0,100);b.enc=(b.enc||0)+1;
  const t1=tierOf(b.anger);if(t1>t0&&typeof toast==='function')toast(`shortfuze: <b>${TIERS[t1][1]}</b>`,'Anger went up');
  if(b.anger>=100)ach('fz_nuke');const r=(S.rivals||[]).find(x=>x.id==='fuze');if(r)r.fans=Math.min(9000000,Math.round(r.fans*(1+n/700)))}
const meter=()=>{const a=ang();return `<div class="bossHP fzAnger"><div class="bhRow boss"><span>Anger</span><i><u style="width:${a}%"></u></i><b>${a}</b></div></div>`};
const gateLine=()=>S.fans>=5000000?'You have 5M fans. He can\'t hide behind that anymore.':`The fight only opens at <b>5M fans</b>. You have ${fmt(S.fans)}.`;

// ---------- the live-stream clip (recreation of the player's clip): close, handheld, pink and purple light ----------
const VIEW=[882,884,890,902];
const CHAT=()=>[['meechzz','He\'s a FAN OF YOU BRO'],['kj2ugly_sucks','😭😭😭😭😭😭😭'],['lovekilss_','LOL he think he knows more than yall abt yalls situation'],['swapanxiety','Paperwork online'],['nvrgaaf','😭😭😭😭😭😭'],['dripnoodle','bro relax its 4am'],['sadboyjuice',`who is ${ME()} and why is he crashing about them`],['kayy.lows','clip this'],['plugwalk2k','he\'s addicted to this']];
const UC=['#ffd36e','#7fe0ff','#ff9ad1','#b9ff8a','#ffffff'];
const liveCard=(n,v)=>`<div class="bkLive fzLive"><div class="fzCap">i swear shortfuze is literally addicted to crashing out 😭🙏</div><div class="bkTop"><i>LIVE</i><span>👁 ${v}</span></div><div class="bkName">shortfuze · NO CHILL</div><div class="bkChat">${CHAT().slice(0,8).sort(()=>Math.random()-.5).slice(0,n).map(([u,m],i)=>`<p><b style="color:${UC[i%UC.length]}">${esc(u)}</b> ${esc(m)}</p>`).join('')}</div></div>`;
const vox=()=>{if(typeof AU!=='undefined'&&AU.vox)AU.vox('fuzevox')};
CINE.fuze_live=(s,c)=>({scene:'crashlive',opts:{label:'',npcs:[{look:LIVELOOK(),mode:'talk',p:[0,0,0],ry:0}]},music:null,shots:m=>{const X=0,Y=1.7;return [
  {a:[.04,Y-.1,.86],b:[-.02,Y-.08,.78],la:[0,Y-.04,0],d:2.5,on:vox,card:liveCard(0,VIEW[0])},
  {a:[-.07,Y-.12,.8],b:[.03,Y-.13,.72],la:[0,Y-.05,0],d:2.3,card:liveCard(2,VIEW[1])},
  {a:[.03,Y-.08,.66],b:[0,Y-.09,.58],la:[0,Y-.05,0],d:2.2,card:liveCard(3,VIEW[2])},
  {a:[.06,Y-.04,.98],b:[-.03,Y-.07,.84],la:[0,Y-.08,0],d:2.3,card:liveCard(3,VIEW[3])}]}});
// sometimes (not every time) an interaction plays the clip
let lastRant=-9;
function rantNow(p){const b=st();const k=b?(b.enc||0):0;if(k-lastRant<2||!chance(p))return false;lastRant=k;return true}
async function playRant(){if(S&&S.opts&&S.opts.cine===false){vox();return}await runCine('fuze_live',{})}
window.fuzeRant=playRant;

// a run-in scene: wherever he showed up, him talking, then you
CINE.fuze_run=mkScene({scene:(s,c)=>c.sc||'street',opts:(s,c)=>({label:c.lb||'NO CHILL',npcs:[{look:LOOK(),mode:c.md||'talk'}]}),music:'fuze',
  lines:(s,c)=>[c.l0||'',c.l1?`shortfuze: "${c.l1}"`:'',c.l2||'']});
const runIn=(sc,lb,l0,l1s,l2)=>s=>{const c={sc,lb,l0,l1:byT(l1s),l2};c.rant=rantNow(c.sc==='streamroom'?.6:.35);return c};
const pickCine=(s,c)=>c.rant?'fuze_live':'fuze_run';
const ranted=c=>c&&c.rant?'<p class="desc">He went live about it. Again. Nine hundred people watched him crash out in real time.</p>':'';

// ---------- the run-ins ----------
const FZ_EVENTS=[
{id:'fuze_intro',w:9,once:1,c:s=>{const b=st();return b&&!b.met&&(s.fans>=300||s.months>=2)},cine:'fuze_intro',t:'SHORTFUZE',
 x:()=>`<p><b>shortfuze</b>: ${fmt(fans())} fans, a white cap on backwards, a grey zip hoodie, and a live stream where he crashes out about somebody new every night. Tonight he picked you.</p><p>He didn't say why. He didn't need a reason. He's going to keep showing up, and he's going to be madder every time.</p><p class="desc">${gateLine()}</p>`,
 ch:[['Ask what his problem is',s=>{LD.met('fuze');rage(9);return '"MY problem? You walked in here like you\'re somebody." You walked in like a normal person. He wrote that down.'}],
     ['Ignore him',s=>{LD.met('fuze');rage(12);add('clout',3);return 'You walked right past him. He filmed you walking past him and posted it with "see how they move." Nemesis unlocked.'}],
     ['Wave at his camera',s=>{LD.met('fuze');rage(14);add('fans',Math.round(150+s.fans*.02));return 'You waved. His chat loved it. He did not. He ended the stream and started a new one about the wave. Nemesis unlocked.'}]]},
{id:'fuze_comments',w:5,cd:4,c:s=>live(),pre:runIn('street','YOUR COMMENTS','Your phone buzzes. Then it buzzes forty more times.',
   [['ratio','who is this','mid. next.'],['why do yall keep putting this person in my face','I\'m not mad I\'m just saying it\'s mid','REAL ones know'],['I WILL NOT STOP. I WILL NOT LOG OFF. MID.','reply to me. REPLY TO ME.','chat they think I\'m mad']],'Your notifications are just his name now.'),cine:pickCine,t:'He\'s in your comments',
 x:(s,c)=>`<p>shortfuze is in the comments of your last post. ${byT([['One comment: <i>"mid."</i> It has twelve thousand likes.'],['Eleven comments in a row. He replied to your fans. He replied to himself.'],['Ninety comments. Some are paragraphs. One of them is just your name in caps, forty times.']])}</p>${ranted(c)}`,
 ch:[['Reply "who?"',s=>{rage(8);add('clout',4);return byT([['He replied "who?" back. Then deleted it. Then posted it again.'],['"WHO?? WHO??? chat this person said WHO." Your follower count went up during his rant.'],['He went live with the word "who" written on his hand. Six hours.']])}],
     ['Pin his comment',s=>{rage(11);add('fans',Math.round(200+s.fans*.015));return 'You pinned it to the top. Your fans did the rest. He blocked you, unblocked you, and blocked you again.'}],
     ['Ignore it',s=>{rage(6);add('mood',2);return byT([['You didn\'t answer. He took that personally.'],['Silence made it worse. He\'s posting screenshots of you being online and not answering.'],['"THEY SAW IT. THEY\'RE ONLINE. THEY SAW IT." Nobody asked.']])}]]},
{id:'fuze_show',w:5,cd:5,c:s=>live()&&s.flags&&s.flags.lastShow>=s.months-1,pre:runIn('club','YOUR SHOW','Your show. Third song in. In the front row, under the lights: a white cap on backwards.',
   [['I paid for a ticket. That\'s how serious I am.','Don\'t look at me. Do your little show.'],['I\'m just here to watch you fall off live.','That\'s the song? THAT\'S the song?'],['I BOUGHT THE WHOLE FRONT ROW. I\'M NOT LEAVING.','Security can\'t stop me, I have a ticket. I have NINE tickets.']],'He doesn\'t move the whole night. Arms crossed. Phone up.'),cine:pickCine,t:'He came to your show',
 x:(s,c)=>`<p>shortfuze is in the front row of your show with his arms crossed and his phone up. ${byT([['He isn\'t singing along. He\'s barely blinking.'],['He brought two friends. They\'re also arms-crossed. It\'s a whole formation.'],['He bought out the front row. Nine seats. Just him, sitting in the middle, glaring.']])}</p>${ranted(c)}`,
 ch:[['Dedicate a song to him',s=>{rage(12);add('hype',6);add('fans',Math.round(300+s.fans*.02));return 'You pointed right at him. The whole venue turned around. He stood there and took it, then posted "they\'re OBSESSED with me" from the parking lot.'}],
     ['Pull him on stage',s=>{rage(9);if(LD.clash&&LD.clash('fuze',s.hype*.12)){add('clout',6);return 'He got on stage, grabbed the mic, said "this person is mid," and the crowd booed him off. Great night.'}add('rep',-2);return 'He took the mic and did eight minutes about you. The crowd kind of loved it. You did not.'}],
     ['Have security walk him out',s=>{rage(14);add('heat',1);return 'They walked him out. He went live from the sidewalk: "they\'re SCARED of me." Two thousand people watched him stand outside your venue.'}]]},
{id:'fuze_live',w:4,cd:5,c:s=>live()&&ang()>=10,pre:s=>{const c={rant:rantNow(.7),sc:'streamroom',lb:'shortfuze · LIVE',l0:'Your friend sends you a link at 4 AM: "bro. he\'s live. it\'s about you."',l1:byT([['Nah, I\'m not mad. I\'m explaining.','I just think they\'re overrated, that\'s all.'],['Chat, I\'m being calm right now. This is me being calm.','They think they know more than me about MY situation.'],['Paperwork. PAPERWORK. Show me the paperwork.','I\'M NOT CRASHING OUT. I\'M INFORMING.']]),l2:'He\'s been live for three hours. The title is your name.'};return c},cine:pickCine,t:'He\'s live. About you.',
 x:(s,c)=>`<p>shortfuze is live, and the stream is about you. ${byT([['It\'s twenty minutes long. He calls you "overrated" six times.'],['It\'s three hours long. The title is your name with a skull emoji.'],['It\'s been on for nine hours. He\'s holding up printed screenshots of your posts.']])}</p>${c.rant?'':'<p class="desc">You didn\'t even open it. You just know.</p>'}`,
 ch:[['Join his live',s=>{rage(15);if(LD.clash&&LD.clash('fuze',s.clout*.15)){add('fans',Math.round(500+s.fans*.03));add('clout',6);return 'You joined. He froze. Chat went insane. You said three calm sentences and left. That clip is the funniest thing on the internet this month.'}add('rep',-3);return 'You joined and he talked over you for forty minutes straight. You never got a word in. The clip is still funny, just not for you.'}],
     ['Post a reaction',s=>{rage(10);add('clout',4);return 'You posted a screenshot of his stream with a single popcorn emoji. He saw it in two minutes. He read it out loud.'}],
     ['Go to sleep',s=>{rage(5);add('health',3);return 'You slept. When you woke up, he was still live. He\'d started a countdown to "when they finally answer."'}]]},
{id:'fuze_studio',w:4,cd:6,c:s=>live()&&s.months>=2,pre:runIn('studio','STUDIO LOBBY','You walk out of your session. He\'s on the lobby couch, booked right after you.',
   [['Oh, you was in there? That explains why it smells like mid.','I heard it through the wall. Wasn\'t impressed.'],['Every studio in this city and you pick MINE?','I asked them to clean the mic after you.'],['THEY GAVE YOU MY ROOM. MY ROOM. I\'M CALLING THE OWNER.','I\'m not recording till they repaint the booth.']],'The engineer looks at you like "please just leave."'),cine:pickCine,t:'Same studio, same night',
 x:(s,c)=>`<p>shortfuze booked the session right after yours. ${byT([['He\'s sitting on the couch in the lobby, not looking at you on purpose.'],['He\'s standing in the hallway with his arms crossed. He has been standing there a while.'],['He\'s arguing with the receptionist about you. You can hear it through two doors.']])}</p>${ranted(c)}`,
 ch:[['Play him what you just made',s=>{rage(10);add('skill',1);if(LD.clash&&LD.clash('fuze',s.skill*.15)){add('rep',4);return 'He listened to the whole thing without blinking. Then he said "it\'s fine" in a voice that meant it\'s not fine. You won that.'}return 'He put his headphones on halfway through. Loudly. You didn\'t know headphones could be loud.'}],
     ['Wish him a good session',s=>{rage(8);add('rep',2);return byT([['"Don\'t talk to me before I record." He recorded badly. He blames you.'],['He took "good session" as an insult. He\'s still thinking about what you meant.'],['"WHAT DOES THAT MEAN." He followed you to the parking lot asking.']])}],
     ['Leave without a word',s=>{rage(6);return 'You walked past him. His session went three hours over because he spent the first hour talking about you.'}]]},
{id:'fuze_review',w:4,cd:5,c:s=>live()&&released().length>0,pre:s=>{const g=released().slice().sort((a,b)=>b.rel-a.rel)[0];const c=runIn('streamroom','shortfuze · LIVE','He\'s reacting to your new song on stream. He hasn\'t pressed play yet. He\'s already shaking his head.',
   [['I\'m giving it a fair listen. It\'s mid.','The beat is cool. The rest of it, nah.'],['Chat, I\'m being objective. Objectively? Mid.','I paused it four times. That\'s my review.'],['I CAN\'T. I CAN\'T LISTEN TO THIS. TURN IT OFF.','You guys are streaming this?? On purpose??']],'He played it twice. He said it was trash both times.')(s);c.g=g;return c},cine:pickCine,t:'He reviewed your song',
 x:(s,c)=>`<p>shortfuze reviewed <b>"${esc(c.g?c.g.t:'your song')}"</b> on stream. ${byT([['Verdict: "mid." He gave it a 4.'],['Verdict: "mid," with a 20-minute explanation and a whiteboard.'],['He gave it a negative score. That isn\'t a real score. He played it three more times to make sure.']])}</p>${ranted(c)}`,
 ch:[['Thank him for the streams',(s,c)=>{rage(12);if(c.g)c.g.boost=(c.g.boost||0)+.8;add('fans',Math.round(300+s.fans*.02));return 'Every time he plays it, it streams. You sent him a thank-you note. He played it again just to hate it. Thank you.'}],
     ['Review one of his songs back',s=>{rage(14);if(LD.clash&&LD.clash('fuze',s.skill*.14)){add('clout',6);return 'Your review was calm, fair and devastating. He tried to answer it and lost his place mid-sentence.'}add('rep',-2);return 'His fans made your review into a meme. The meme is you.'}],
     ['Say nothing',s=>{rage(6);return 'He noticed you said nothing. He made a whole stream about you saying nothing.'}]]},
{id:'fuze_spot',w:4,cd:5,c:s=>live()&&s.months>=3,pre:runIn('street','A GAS STATION AT 2 AM','A gas station at 2 AM. You\'re buying chips. So is he. Same aisle.',
   [['Oh word? You shop here?','Put the chips down. Those are my chips.'],['Are you FOLLOWING me?','I been coming here for years. YEARS.'],['THIS IS MY GAS STATION. GET YOUR OWN GAS STATION.','I\'m filming this. Say hi to chat. Say hi.']],'The cashier has seen a lot. Not this.'),cine:pickCine,t:'Wrong place, wrong time',
 x:(s,c)=>`<p>You ran into shortfuze at a gas station at 2 AM. ${byT([['He looked at you, looked at your chips, and put the same chips back.'],['He started filming before you even noticed him.'],['He\'s live. He\'s been live the whole time. He narrates you paying for your chips.']])}</p>${ranted(c)}`,
 ch:[['Pay for his chips',s=>{rage(12);add('rep',2);return '"I DON\'T NEED YOU TO BUY MY CHIPS." He kept the chips.'}],
     ['Dap him up',s=>{const t=tierOf(ang()),k=t<2?0:t<4?1:2;cine('fuze_dap',{k});rage(9);return ['He left you hanging. Then he looked at his hand like it betrayed him.','He dapped you back by accident and hasn\'t recovered.','He flinched, then claimed you tried to fight him. Chat saw the whole thing. Chat is on your side.'][k]}],
     ['Leave your chips and go',s=>{rage(7);add('mood',-2);return 'You left the chips. He bought them. He posted them with "W."'}]]},
{id:'fuze_award',w:4,cd:8,c:s=>live()&&s.fans>=200000,pre:runIn('stage','AWARD SHOW','An award show. You\'re seated two rows ahead of him. You can feel it on the back of your neck.',
   [['Who even nominated them?','I\'m clapping. Look. I\'m clapping.'],['This whole show is rigged, I\'m saying it.','I\'m not clapping. I\'m sitting on my hands.'],['RIGGED. I SAID IT. RIGGED.','I\'m walking out. I\'m— nah, I\'m staying. I want to see this.']],'When your name gets called, the camera cuts to him. He knew it would.'),cine:pickCine,t:'He\'s two rows behind you',
 x:(s,c)=>`<p>At the award show, shortfuze is seated two rows behind you. ${byT([['He clapped for everyone else.'],['Every time your name comes up on the screen, he sighs into his mic. He\'s not supposed to have a mic.'],['He got escorted out during the commercial break and came back in through a different door.']])}</p>${ranted(c)}`,
 ch:[['Thank him in your speech',s=>{rage(16);add('clout',8);add('fans',Math.round(500+s.fans*.02));return '"And shortfuze, for watching." The whole room laughed. He did not. He made a 40-minute video called "THE SPEECH."'}],
     ['Turn around and wave',s=>{rage(11);add('hype',5);return 'You waved. The broadcast caught it. The clip of his face is everywhere.'}],
     ['Don\'t turn around',s=>{rage(5);add('rep',2);return 'You never turned around. He spent the whole night waiting for you to.'}]]},
{id:'fuze_friend',w:3,cd:8,c:s=>live()&&s.friends&&Object.keys(s.friends).some(k=>s.friends[k]&&s.friends[k].met),pre:s=>{const ids=Object.keys(s.friends).filter(k=>s.friends[k]&&s.friends[k].met);const id=pk(ids),F=(window.FRIENDS||{})[id];const c=runIn('street','NO CHILL','He found out who your friends are.',[['So that\'s your friend? Okay.'],['Your little friend is mid too.'],['I\'M BEEFING WITH ALL OF YOU NOW. ALL OF YOU.']],'')(s);c.fid=id;c.fn=F?F.n:'your friend';return c},cine:pickCine,t:'Now he\'s beefing with your friend',
 x:(s,c)=>`<p>shortfuze started beefing with <b>${esc(c.fn)}</b>, purely because they\'re your friend. ${byT([['One subtweet. Very vague. Not vague at all.'],['A whole stream. He pulled up their old posts.'],['He made a tier list of your friends. Everyone is at the bottom.']])}</p>${ranted(c)}`,
 ch:[['Have their back',(s,c)=>{rage(12);if(c.fid&&S.rel[c.fid])relAdd(c.fid,8);add('rep',3);return `You stood up for ${esc(c.fn)} in public. They texted you a long message. He texted nobody, because nobody texts him.`}],
     ['Tell your friend to ignore him',(s,c)=>{rage(7);if(c.fid&&S.rel[c.fid])relAdd(c.fid,2);return 'You both ignored him. He took it as a group project.'}]]},
{id:'fuze_soon',w:8,once:1,c:s=>live()&&s.fans>=2500000&&s.fans<5000000,pre:runIn('streamroom','shortfuze · LIVE','He posts one line and pins it.',[['When they hit five million, I\'m pulling up.'],['Five million. Then it\'s me and you. Count it.'],['FIVE. MILLION. I\'M COUNTING EVERY SINGLE ONE.']],`You have ${'{F}'} fans. Half way there.`),cine:pickCine,t:'He\'s counting',
 x:(s,c)=>`<p>shortfuze pinned a post: <b>"5 MILLION. then it's me and you."</b> He's tracking your follower count in his stream overlay.</p>${ranted(c)}<p class="desc">You have ${fmt(s.fans)} fans. At 5M, he'll call you out for MELTDOWN.</p>`,
 ch:[['Repost it with "bet"',s=>{rage(12);add('hype',8);return '"bet." He replied "BET??" eleven times.'}],
     ['Ignore it',s=>{rage(6);return 'He refreshes your page every hour now. Somebody made a bot that tells him your count.'}]]},
LD.callout?LD.callout('fuze','SHORTFUZE called you out',()=>`<p>He went live with your face on a poster and one word under it: <b>"MELTDOWN."</b> Then he booked an arena. You have 5 million fans now. He can't hide behind that anymore.</p><p>Nemesis fight, three rounds. Anger: <b>${ang()}</b> (${tName()}).</p>`):null,
LD.after?LD.after('fuze','A text from shortfuze','"ok. you good. I\'m not mad. I was never mad. studio? don\'t tell chat."','shortfuze'):null
].filter(Boolean);
FZ_EVENTS.forEach(e=>EVENTS.push(e));
// the fuze_soon line has a live number in it
{const e=FZ_EVENTS.find(x=>x.id==='fuze_soon');const p0=e.pre;e.pre=s=>{const c=p0(s);c.l2=`You have ${fmt(s.fans)} fans. Halfway there.`;return c}}

// ---------- state + monthly ----------
const oEns=window.ensureState;window.ensureState=()=>{oEns&&oEns();const b=st();if(b){if(b.anger==null)b.anger=0;if(b.enc==null)b.enc=0}};
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();const b=st();if(!b||!b.met)return;
  // he never cools off; while he's live, his own following grows off the drama
  const r=(S.rivals||[]).find(x=>x.id==='fuze');if(r&&!b.beat)r.fans=Math.min(9000000,Math.round(r.fans*(1+.006+ang()/9000)));
  if(b.beat&&!b.calm){b.calm=1;b.anger=0}};

// ---------- his profile: the anger meter, talk to him, watch his live ----------
const oPE=window.personExtra;window.personExtra=(id,p,rows)=>{oPE&&oPE(id,p,rows);if(id!=='fuze')return;const b=st();if(!b||!b.met)return;
  const i=rows.findIndex(r=>r.sec==='Nemesis');const at=i<0?0:i+1;
  if(b.beat){rows.splice(at,0,{t:'He\'s quiet now',d:'For the first time since you met him.',lock:'Done'});return}
  rows.splice(at,0,
    {t:`Anger · ${tName()} (${ang()}/100)`,d:`${'▮'.repeat(Math.round(ang()/10))}${'▯'.repeat(10-Math.round(ang()/10))} · ${b.enc||0} run-ins. Every one makes it worse.`,lock:'Meter'},
    {t:'Talk to him',d:'It won\'t help. It never helps.',fn:()=>talk()},
    {t:'Watch his live',d:'He\'s on. He\'s always on.',fn:()=>watch()});
  // opening his page sometimes plays the clip
  if(rantNow(.3))enqueue(()=>playRant())};
function talk(){const rant=rantNow(.4);rage(ri(5,9));
  const msg=byT([['"Why are you talking to me." He answered his own question for ten minutes.','"I don\'t know you like that." You\'ve known each other for a long time.'],['He started recording before you finished saying hi.','"Say that again. Louder. For chat."'],['He didn\'t answer. He just went live and pointed the camera at you.','"I\'M NOT MAD. WHY WOULD I BE MAD." He was mad.']]);
  enqueue(async()=>{if(rant)await playRant();else await runCine('fuze_face',{l0:'You walk up to him. He sees you coming from a block away.',l1:byT([['What.','Make it quick.'],['Oh, NOW you want to talk?','I\'m not doing this right now. Okay, I\'m doing this.'],['GET OUT OF MY FACE. Actually stay. Chat, look.','I\'M SO CALM RIGHT NOW. SO CALM.']]),l2:''});
    await popup({tag:'Nemesis',title:'shortfuze',text:`<p>${msg}</p>${meter()}<p class="desc">${gateLine()}</p>`,choices:['Walk away'],sfx:'notify'});render();save()})}
function watch(){rage(ri(2,4));const g=chance(.5);if(g)add('mood',3);
  enqueue(async()=>{await playRant();await popup({tag:'Nemesis',title:'You watched his live',text:`<p>${byT([['He noticed your name in the viewer list. He pretended not to. He failed.'],['He read your username out loud and ended the stream. Then started a new one.'],['He saw you in chat and screamed. Just screamed. The clip has two million views.']])}</p>${meter()}`,choices:['Close the app'],sfx:'notify'});render();save()})}

// ---------- the Me tab card gets his anger bar ----------
if(window.BOSSES&&BOSSES.fuze)BOSSES.fuze.extra=b=>b.met&&!b.beat?`${meter()}<p class="desc">Anger: <b>${tName()}</b> · ${b.enc||0} run-ins.</p>`:'';

// ---------- the feed and DMs (social.js asks for these) ----------
CINE.fuze_dap=(s,c)=>({scene:'street',opts:{label:'A GAS STATION AT 2 AM',sign:'GAS 24H',npcs:[{look:LOOK(),mode:'talk',p:[1,0,.5]}]},music:'fuze',shots:m=>[{a:[-.6,1.5,3.2],b:[-.3,1.5,2.6],la:[.5,1.25,.25],d:3.6,line:'',on:()=>{G3.later(.3,()=>G3.duo('p',0,'dap',{re:c.k===0?'refuse':c.k===2?'flinch':null}));if(c.k===1)G3.later(2.1,()=>G3.act(0,'shock'))}}]});
window.FUZE={live,met,anger:ang,tier:tName,rage,
  post:()=>byT([[`some of y'all really think ${ME()} is good 💀`,'mid. next.',`not saying names but ${ME()}`],[`${ME()} fans are the loudest people I've ever seen with the least reason to be`,`I'm calm. I'm saying it calm. ${ME()} is overrated`,'live in 10. yall know what it\'s about'],[`${ME().toUpperCase()} I KNOW YOU SEE THIS`,'LIVE NOW. THE PAPERWORK IS ON THE SCREEN.',`I WILL NOT STOP TALKING ABOUT ${ME().toUpperCase()}. EVER.`]]),
  dm:()=>({from:'@shortfuze',pv:byT([['…'],['why did u like that'],['ANSWER ME']]),x:`<p>${byT([['A DM from shortfuze. It\'s just "…". He started typing for six more minutes, then stopped.'],['"why did u like that post. what did u mean by it." You liked a dog photo.'],['A voice memo. Four minutes. It\'s just him breathing and then "you KNOW what you did."']])}</p>`,
    ch:[['"???"',()=>{rage(6);return 'He screenshotted your "???" and posted it. Two hundred thousand likes. He thinks he won.'}],['Leave him on read',()=>{rage(8);return 'Read 2:14 AM. He has the screenshot. He has a folder of them.'}],['Send a heart',()=>{rage(11);add('clout',2);return '"DON\'T SEND ME A HEART." He went live about the heart.'}]]})};
})();
