// UNDAGROUND v9.0 · SOCIAL, expanded. Your phone sits on top of the Social tab:
// four made-up apps with their own followers (LOOPZ short videos, FRAME photos, YAP text posts, GLOW livestreams),
// a post composer, a feed of people you know, DMs that need answers, monthly trends, brand deals, verification,
// fake followers that come back to bite you, and old posts that resurface. Every app, brand and account here is fictional.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const PL={loopz:{n:'LOOPZ',d:'short videos',sh:.55},frame:{n:'FRAME',d:'photos',sh:.42},yap:{n:'YAP',d:'text posts',sh:.26},glow:{n:'GLOW',d:'livestreams',sh:.12}};
const PK=Object.keys(PL);
const TRENDS=[
 {n:'the elbow drop',d:'a dance, everybody\'s doing it wrong on purpose',g:'jerk'},{n:'#saywithyourchest',d:'say one honest thing to the camera',g:null},
 {n:'slowed + reverb edits',d:'everything sounds like 3 AM now',g:'pluggnb'},{n:'POV: the opp at the function',d:'skits, mostly bad',g:null},
 {n:'silent fit checks',d:'no music, just the fit and a stare',g:null},{n:'the mosh countdown',d:'jump on the drop, film the floor',g:'rage'},
 {n:'#bedroomtapes',d:'show where you record, mess included',g:'plugg'},{n:'the glove dance',d:'started in Charlotte, nobody knows who',g:null},
 {n:'#ratemyrider',d:'show your backstage rider',g:null},{n:'"guess the sample"',d:'play a chop, make them guess',g:null}];
const BRANDS=[['VOLT RUSH','energy drink'],['Kickrun','sneakers'],['Wavecan','headphones'],['Tower Tycoon','a mobile game'],['Wing Hut','a chicken spot'],['GLINT','a jewelry app'],['NightOwl','a VPN, somehow'],['Puff Co-op','vape pens'],['DripCart','a resale app']];
const HAND=()=>'@'+String((S&&S.stage)||'you').toLowerCase().replace(/[^a-z0-9_.]/g,'');

// ---------- state ----------
const ens=()=>{if(!S)return;if(!S.soc){const b=Math.max(40,S.fans);S.soc={f:{loopz:Math.round(b*.55),frame:Math.round(b*.42),yap:Math.round(b*.26),glow:Math.round(b*.12)},lf:S.fans,posts:[],dm:[],trend:{...pk(TRENDS),m:S.months},deal:null,ver:0,verCD:0,fake:0,mgr:0,streak:0,pm:-1,fi:0,did:0,dmN:0}}
  const s=S.soc;s.posts=s.posts||[];s.dm=s.dm||[];if(!s.trend)s.trend={...pk(TRENDS),m:S.months}};
const oEns=window.ensureState;window.ensureState=()=>{oEns&&oEns();ens()};
const tot=()=>PK.reduce((a,k)=>a+S.soc.f[k],0);
const engR=pl=>{const s=S.soc,F=Math.max(1,s.f[pl]),fk=s.fake?clamp(1-s.fake/(F*1.6),.35,1):1;return (.03+S.clout/2600+(s.streak>=3?.012:0)+(s.ver?.006:0))*fk};
Object.assign(ACH,{soc_viral:'For you page',soc_ver:'Blue check',soc_deal:'Sponsored',soc_mil:'Million club',soc_ratio:'Ratioed'});

// the core of every post: likes, followers, maybe the algorithm picks it up
function post(pl,o){ens();const s=S.soc,F=Math.max(60,s.f[pl]);
  let likes=Math.round(F*engR(pl)*(o.q||1)*rnd(.6,1.45)+ri(2,12));const viral=chance(clamp(.03+(o.v||0)+S.clout/700,0,.45));
  if(viral)likes=Math.round(likes*rnd(6,14)+1500);
  const gain=Math.round(likes*(viral?.55:.16)+ri(2,15));s.f[pl]+=gain;add('fans',Math.round(gain*.55));
  s.posts.unshift({pl,t:o.t,m:S.months,l:likes,c:Math.round(likes*rnd(.02,.07)),v:viral?1:0,r:o.r||0,sp:o.sp||0});if(s.posts.length>40)s.posts.length=40;
  if(s.pm!==S.months){s.pm=S.months}s.did=1;
  if(viral){ach('soc_viral');add('clout',5);add('hype',8);cine('viral',{t:o.t.length>34?o.t.slice(0,32)+'…':o.t})}
  if(PK.some(k=>s.f[k]>=1e6))ach('soc_mil');
  return {likes,gain,viral}}
const say=(head,r,extra)=>result(head,`${extra||''}<p class="desc">${fmt(r.likes)} likes · +${fmt(r.gain)} followers${r.viral?' · <b>it went viral</b>':''}</p>`,'Social',r.viral?'impact':'good');

// ---------- what you can post ----------
const KINDS={
 loopz:[
  {t:()=>`Do the trend: ${S.soc.trend.n}`,d:()=>`${S.soc.trend.d}. Fresh trends travel further.`,fn:()=>{const tr=S.soc.trend,age=S.months-tr.m,q=age<1?1.7:age<2?1.3:.9,gm=tr.g&&tr.g===S.genre?.06:0;const r=post('loopz',{t:`${tr.n} (${S.stage} version)`,q,v:.05+gm+(age<1?.04:0)});
    say('LOOPZ',r,r.viral?`<p>Your take on <b>${tr.n}</b> is the one everybody is copying now.</p>`:`<p>You did <b>${tr.n}</b>. ${age>=2?'A little late. The comments noticed.':'Right on time.'}</p>`)}},
  {t:()=>'Post a studio clip',d:()=>vault().length?'Fifteen seconds of something unreleased. Hype up. Leakers are watching.':'Fifteen seconds of you in the booth.',fn:()=>{const v=vault(),g=v.length?pk(v):null;if(g){g.snip=true;S.leakRisk=(S.leakRisk||0)+.03}add('hype',g?7:3);const r=post('loopz',{t:g?`"${g.t}" snippet`:'booth clip',q:g?1+g.q/200:.9,v:g?g.q/1500:0});
    say('LOOPZ',r,g?`<p>Fifteen seconds of "${esc(g.t)}". The comments want the full song.</p>`:'<p>Just you, a mic and a ring light.</p>')}},
  {t:()=>'Film a skit',d:()=>'Could be hilarious. Could be the cringiest thing you ever posted.',fn:()=>{const hit=chance(.45+S.clout/300);const r=post('loopz',{t:'skit',q:hit?1.5:.5,v:hit?.06:0});if(!hit)add('clout',-2);
    say('LOOPZ',r,hit?'<p>You played every character. The comments are quoting it back to you.</p>':'<p>Nobody laughed. Somebody stitched it with "this is why i log off."</p>')}},
  {t:()=>'Get ready with me',d:()=>`Your drip is ${drip()}. Better fits, better numbers.`,fn:()=>{const d=drip();const r=post('loopz',{t:'GRWM for the show',q:.7+d/120});add('clout',d/30);say('LOOPZ',r,`<p>Twelve minutes of you getting dressed. ${d>60?'Fashion accounts took notes.':'People mainly watched for the music in the background.'}</p>`)}}],
 frame:[
  {t:()=>'Post a fit pic',d:()=>`Drip ${drip()}. Clout up, fans up.`,fn:()=>{const d=drip();add('clout',d/20);const r=post('frame',{t:'fit pic',q:.6+d/90,v:d>70?.05:0});say('FRAME',r,`<p>${d>70?'Clean. Three fashion pages reposted it.':d>40?'Solid fit. Your cousin commented a fire emoji.':'People were nice about it. Mostly.'}</p>`)}},
  {t:()=>'Photo dump',d:()=>'Ten pictures, no caption. Low risk, steady love.',fn:()=>{add('mood',3);const r=post('frame',{t:'photo dump',q:1});say('FRAME',r,'<p>Blurry studio shots, a sunset, a plate of food and one picture of a dog that isn\'t yours.</p>')}},
  {t:()=>'Behind the scenes',d:()=>'You and your producer in the studio. They\'ll appreciate the shout.',fn:()=>{const pr=['nyx'].concat(Object.keys(S.rel).filter(k=>S.rel[k].role==='Producer')).find(k=>S.rel[k]);if(pr)relAdd(pr,4);add('rep',1);const r=post('frame',{t:'studio BTS',q:1.1});say('FRAME',r,`<p>${pr?`You tagged ${esc(S.rel[pr].n)}. They reposted it with three exclamation marks.`:'Studio lights, a messy desk, a notebook full of bars.'}</p>`)}}],
 yap:[
  {t:()=>'Drop a hot take',d:()=>'Clout up. Some people will be mad. Some posts age badly.',fn:()=>{const tk=pk(['the underground is better than the radio and it\'s not close','nobody under 25 should be allowed to make a skit','your favorite rapper\'s ghostwriter is better than him','samples are just stealing with extra steps','pluggnb is the last real genre','every album should be 9 songs. no exceptions']);const r=post('yap',{t:tk,q:1.3,v:.04,r:1});add('clout',4);
    if(chance(.35)){add('rep',-3);ach('soc_ratio');say('YAP',r,`<p>"${tk}"</p><p>Ratioed. The quote posts are brutal.</p>`)}else{add('rep',1);say('YAP',r,`<p>"${tk}"</p><p>The timeline split in half. You won.</p>`)}}},
  {t:()=>'Subpost a rival',d:()=>'No names. Everybody knows anyway.',fn:()=>{const rv=S.rivals&&S.rivals.length?pk(S.rivals):null;if(!rv){add('clout',1);return result('YAP','You subposted nobody. The internet was confused.','Social')}
    if(S.rel[rv.id])relAdd(rv.id,-8);add('hype',5);add('clout',3);const r=post('yap',{t:'some of y\'all music sound like a ringtone',q:1.2,r:1});
    if(chance(.4)){add('rep',-2);say('YAP',r,`<p>${esc(rv.n)} answered in twelve minutes: <i>"at least people play mine."</i> It's a whole thing now.</p>`)}else say('YAP',r,`<p>Everybody figured out it was about ${esc(rv.n)}. They didn't answer. That's worse.</p>`)}},
  {t:()=>'Thank the fans',d:()=>'Rep up, mood up. They remember this stuff.',fn:()=>{add('rep',2);add('mood',4);const r=post('yap',{t:'none of this without y\'all. for real.',q:.9});say('YAP',r,'<p>Three hundred people replied with when they first heard you.</p>')}},
  {t:()=>'Promote your latest song',d:()=>released().length?'Streams up on your newest release.':'Release something first.',lock:()=>released().length?0:'Release a song first',fn:()=>{const L=released().sort((a,b)=>b.rel-a.rel)[0];L.boost=Math.max(L.boost||1,1)*1.25;const r=post('yap',{t:`"${L.t}" out now`,q:.8});say('YAP',r,`<p>Link in bio. "${esc(L.t)}" got a bump.</p>`)}}],
 glow:[
  {t:()=>'Cook up a beat live',d:()=>'Beats up. Producers in the chat.',fn:()=>{add('prod',ri(2,3));const r=post('glow',{t:'cook-up stream',q:1});say('GLOW',r,'<p>Two hours, one beat, four hundred people arguing about the 808.</p>')}},
  {t:()=>'Play games with chat',d:()=>'Gifts turn into real money.',fn:()=>{const m=Math.round(30+S.soc.f.glow*rnd(.004,.012));S.money+=m;add('mood',3);const r=post('glow',{t:'game stream',q:.8});say('GLOW',r,`<p>You lost every match. Chat sent ${usd(m)} in gifts anyway.</p>`)}},
  {t:()=>'Q&A in your car',d:()=>'Real talk. Rep up.',fn:()=>{add('rep',2);const r=post('glow',{t:'parking lot Q&A',q:1});say('GLOW',r,`<p>Somebody asked who your favorite artist is. You said ${S.rivals&&S.rivals.length?esc(pk(S.rivals).n):'yourself'}. That clip is everywhere.</p>`)}}]};

function composer(){ens();const s=S.soc;
  const rows=[];PK.forEach(pl=>{rows.push({sec:`${PL[pl].n} · ${fmt(s.f[pl])} followers`});KINDS[pl].forEach(k=>{const lk=k.lock?k.lock():0;rows.push({t:k.t(),d:k.d(),e:1,lock:lk,fn:k.fn})})});
  if(window.LIVE)rows.push(LIVE.row());
  if(s.deal)rows.unshift({sec:'Sponsored'},{t:`Post for ${s.deal.b}`,d:`${s.deal.left} post${s.deal.left>1?'s':''} left · ${usd(s.deal.pay)} each`,e:1,fn:sponsor});
  list('Post',rows,`<p class="desc">Each app has its own crowd. Posting every month keeps a streak going${s.streak>=3?` (<b>${s.streak} months</b>, engagement up)`:''}.</p>`)}
function sponsor(){const s=S.soc,d=s.deal;if(!d)return;S.money+=d.pay;d.left--;add('clout',-1);ach('soc_deal');const r=post(d.pl,{t:`${d.b} ad`,q:.6,sp:1});
  if(d.left<=0){S.money+=d.pay;s.deal=null;say('Sponsored',r,`<p>Last post for <b>${esc(d.b)}</b> is up. They paid you ${usd(d.pay*2)} for the final one, bonus included. Somebody commented "how much they pay u."</p>`)}
  else say('Sponsored',r,`<p>${pk(['You held the can like it was a trophy.','You said the brand name wrong twice.','The ad read like a hostage video. It still did fine.'])} ${usd(d.pay)} in.</p>`)}

// ---------- the feed: people you actually know ----------
const LINES={rival:['studio till 6. new one soon','nobody working harder than me rn','they sleep on the underground till it\'s on their tv','new merch friday. don\'t ask me for free stuff','ain\'t never switched, never will','bought my mama a car today 🙏🏾'],
 fan:[`${HAND()} carried my whole summer`,`me and my friends screaming ${HAND()} songs in a parking lot at 2am`,`who else been rocking with ${HAND()} since day one`,`${HAND()} please come to my city`],
 hater:[`${HAND()} fell off and never got on`,`${HAND()} music sound like a phone charger`],
 sofanta:['THIS MY YEAR','album done. dropping when it\'s time. been time.','up next. been up next. stay up next','2019 was crazy. this year crazier. trust'],
 solo:['grab ya mama','everybody in this city a opp','free all my dogs. grab ya mama','ion got beef wit nobody. (I got beef wit everybody)']};
function feedItems(){const it=[];const R=(S.rivals||[]).slice();
  for(let i=0;i<3&&R.length;i++){const r=R.splice(ri(0,R.length-1),1)[0];it.push({id:r.id,n:r.n,h:'@'+r.n.toLowerCase().replace(/[^a-z0-9_]/g,''),t:pk(LINES.rival),k:'rival'})}
  const FR=window.FRIENDS||{};Object.keys(FR).forEach(id=>{if(S.friends&&S.friends[id]&&S.friends[id].met&&S.rel[id]){const C=FR[id];it.push({id,n:C.n,h:'@'+id,t:id==='solo'?pk(LINES.solo):pk(C.quotes),k:'friend'})}});
  if(window.FUZE&&FUZE.live()){it.push({id:'fuze',n:'shortfuze',h:'@shortfuze',t:FUZE.post(),k:'boss'});if(FUZE.anger()>=50)it.push({id:'fuze',n:'shortfuze',h:'@shortfuze',t:FUZE.post(),k:'boss'})}
  if(S.bosses&&S.bosses.sofanta&&S.bosses.sofanta.met)it.push({id:'sofanta',n:'SOFANTA',h:'@sofanta',t:pk(LINES.sofanta),k:'boss'});
  (S.artists||[]).slice(0,2).forEach(a=>it.push({id:null,art:a,n:a.n,h:'@'+String(a.n).toLowerCase().replace(/[^a-z0-9_]/g,''),t:pk(['new single out now, my label goated','studio with the boss today','they ain\'t ready']),k:'artist'}));
  it.push({id:null,n:'a fan',h:'@'+pk(['kayy.lows','dripnoodle','sadboyjuice','rae.rae.x','plugwalk2k']),t:pk(LINES.fan),k:'fan'});
  const ago=k=>S.flags&&S.flags[k]!=null&&S.months-S.flags[k]<=3;
  if(ago('swEmb'))it.push({id:null,n:'a meme page',h:'@'+pk(['clipsdaily','rapfails.tv','undergroundmemes']),t:pk([`${HAND()} at song wars is the funniest thing on the internet right now 💀`,`random beat, random talent. ${HAND()} at song wars`,`we need to talk about what ${HAND()} did on recordboymax's stream`]),k:'hater'});
  if(ago('swWin'))it.push({id:null,n:'a fan',h:'@'+pk(['songwarsfan','rbmaxclips','kayy.lows']),t:pk([`${HAND()} winning song wars on a random beat is insane`,`chat knew ${HAND()} had it from round 1`,`${HAND()} song wars final round on repeat`]),k:'fan'});
  if(chance(.6))it.push({id:null,n:'a hater',h:'@'+pk(['notyourfan','takebreak','realmusiconly']),t:pk(LINES.hater),k:'hater'});
  return it.sort(()=>Math.random()-.5).slice(0,7)}
function feed(){ens();const s=S.soc,items=feedItems(),left=Math.max(0,6-s.fi);
  list('Feed',items.map(p=>({t:`${esc(p.n)} <span class="muted">${esc(p.h)}</span>`,d:`"${esc(p.t)}"`,lock:left?0:'You\'ve been on your phone enough this month',fn:()=>react(p)})),`<p class="desc">People you know, people who know you. You can react to ${left} more post${left===1?'':'s'} this month.</p>`)}
function react(p){const s=S.soc;
  const ch=p.k==='hater'?[['Reply','Clout up, mood down'],['Block','Peace'],['Quote it with your stream count','Rep up if you\'re winning']]:p.k==='fan'?[['Reply ❤️','Rep up, they\'ll never forget it'],['Repost it','Fans up'],['Scroll','']]:[['Comment 🔥','They like that'],['Repost','They really like that'],['Clown them','Clout up, they won\'t forget it'],['Scroll','']];
  enqueue(async()=>{const i=await popup({tag:'Feed',title:`${p.n} ${p.h}`,text:`<p class="feedPost">"${esc(p.t)}"</p>`,choices:ch});const c=ch[i][0];let msg='';s.fi++;
    if(p.k==='hater'){if(i===0){add('clout',2);add('mood',-3);msg='You replied. They replied. It went on for an hour. Somebody made a meme of it.'}else if(i===1){add('mood',2);msg='Blocked. Silence.'}else{const big=S.fans>50000;add('rep',big?2:-2);msg=big?'You posted your numbers. They deleted the post.':'Your numbers were not that much bigger. Everybody saw.'}}
    else if(p.k==='fan'){if(i===0){add('rep',1);add('mood',3);msg='They screenshot your reply and made it their banner.'}else if(i===1){add('fans',Math.round(40+S.fans*.004));msg='Your repost sent a few hundred people to their page. They\'re crying.'}else{s.fi--;msg=''}}
    else if(c==='Scroll'){s.fi--;msg=''}
    else{const id=p.id,pos=i<2,amt=i===0?3:i===1?5:-7;if(id&&S.rel[id])relAdd(id,amt);if(p.art)p.art.loy=clamp((p.art.loy||50)+(pos?3:-6),0,100);
      if(!pos){add('clout',2);if(p.k==='boss'&&id==='sofanta'){msg='You quoted "THIS MY YEAR" with a calendar emoji. He blocked you, then unblocked you to post "watch."'}else if(id==='solo'){add('heat',2);msg='Solo called you. Not mad. Just said "grab your mama" and hung up. You are not sure what that means here.'}else msg=`${esc(p.n)} saw it. Things are colder now.`}
      else msg=id==='solo'?'Solo replied: "grab ya mama."':id==='sofanta'?(i===1?'He reposted your repost with "SEE. EVEN THEY KNOW."':'He liked it in four seconds.'):pk([`${esc(p.n)} liked your comment.`,`${esc(p.n)} followed you back.`,`${esc(p.n)} replied with your song lyric.`])}
    render();save();if(msg)await popup({tag:'Feed',title:p.n,text:msg,choices:['Continue'],sfx:'tab'})})}

// ---------- DMs ----------
const DMK={
 fan:()=>({from:pk(['@kayy.lows','@lilmoth','@nightbus.jay','@sadboyjuice']),pv:'your song got me through the worst month of my life',x:'<p>"your song got me through the worst month of my life. thank you for real."</p>',ch:[['Reply',()=>{add('rep',1);add('mood',4);return 'You sent a voice memo. They posted it. Forty thousand people heard you be nice.'}],['Leave it on read',()=>'You read it. You thought about it all day.']]}),
 prod:()=>({from:pk(['@prod.ghostlung','@808wizard','@twelvepm.beats']),pv:'sent you a beat pack, free',x:'<p>A producer sent you a folder: twelve beats, no strings, "just use one."</p>',ch:[['Download it',()=>{S.inv.pack=(S.inv.pack||0)+2;add('prod',1);return 'Two of them are actually crazy. Your next two songs get a boost.'}],['Ask what they want',()=>{add('rep',1);return '"nothing. just tag me." Respect.'}],['Delete it',()=>'Could have been a virus. Could have been a hit.']]}),
 brand:P=>{P=P||(()=>{const [b,w]=pk(BRANDS);return {b,w,pay:Math.round(600+S.soc.f.frame*rnd(.02,.04)),pl:pk(['frame','loopz'])}})();const {b,w,pay,pl}=P;return {p:P,from:'@'+b.toLowerCase().replace(/[^a-z0-9]/g,'')+'.partners',pv:`paid partnership · ${usd(pay)} a post`,x:`<p><b>${b}</b> (${w}) wants three ${PL[pl].n} posts. ${usd(pay)} each, plus a bonus at the end.</p>`,
   ch:[['Take the deal',()=>{if(S.soc.deal)return 'You already have a deal running. They\'ll ask again later.';S.soc.deal={b,pay,left:3,pl,m:S.months};return `Deal signed. Post for ${b} from the Post button. Don't ghost them.`}],['Ask for double',()=>{if(chance(.35+S.clout/300)&&!S.soc.deal){S.soc.deal={b,pay:pay*2,left:3,pl,m:S.months};return `They said yes. ${usd(pay*2)} a post.`}return 'They went with somebody else.'}],['Pass',()=>{add('rep',1);return 'Not every check is worth it.'}]]}},
 scam:()=>({from:'@'+pk(['support.verify','loopz.safety.team','frame_helpdesk_']),pv:'your account will be deleted in 24h',x:'<p>"Your account broke community rules and will be deleted in 24 hours. Verify here to keep it." There\'s a link.</p>',
   ch:[['Click the link',()=>{const k=pk(PK),l=Math.round(S.soc.f[k]*.08);S.soc.f[k]-=l;add('clout',-3);S.money=Math.max(0,S.money-Math.round(S.money*.03));return `Hacked. They posted crypto ads from your ${PL[k].n} for six hours. -${fmt(l)} followers. You will never click a link again.`}],['Report it',()=>'Reported. It was obviously fake. The account was called "support.verify."']]}),
 collab:P=>{P=P||{rid:S.rivals&&S.rivals.length?pk(S.rivals).id:null,pay:Math.round(500+S.fans*.03)};const rv=(S.rivals||[]).find(r=>r.id===P.rid)||null,pay=P.pay;return {p:P,from:rv?'@'+rv.n.toLowerCase().replace(/[^a-z0-9_]/g,''):'@risingsoon',pv:'need a verse, I\'ll pay',x:`<p>${rv?esc(rv.n):'Somebody new'} wants a verse. ${usd(pay)}.</p>`,ch:[['Send a verse',()=>{S.money+=pay;add('skill',1);if(rv&&S.rel[rv.id])relAdd(rv.id,8);return `Sent in a day. ${usd(pay)} in.`}],['Not right now',()=>'They said "bet" and unfollowed you.']]}},
 hate:()=>({from:pk(['@realmusiconly','@notyourfan','@takebreak']),pv:'paragraph. a whole paragraph.',x:'<p>A stranger sent you four paragraphs about why your music is ruining music.</p>',ch:[['Reply with one emoji',()=>{add('clout',1);return 'They wrote four more paragraphs. You won.'}],['Block',()=>{add('mood',2);return 'Gone.'}]]}),
 press:()=>({from:pk(['@undergroundmonthly','@thebasementblog','@plug.report']),pv:'interview request',x:'<p>A music blog wants to interview you. Twenty questions, one photo shoot.</p>',ch:[['Do it',()=>{add('rep',3);add('hype',5);return 'The headline calls you "the most important name nobody\'s heard." You\'ll take it.'}],['Too busy',()=>'They interviewed your rival instead.']]}),
 thirst:()=>({from:pk(['@nightshift.vee','@moonlit.k','@x.saint.x']),pv:'u up?',x:'<p>"u up?" Sent at 2:47 AM. Their page is mostly mirror pictures.</p>',ch:[['Flirt back',()=>{add('mood',4);if(S.rel.partner){S.cheat=true;relAdd('partner',-2);return 'Harmless. Probably. You deleted the thread after.'}return 'It went on until sunrise. Harmless fun.'}],['Leave it',()=>'Not tonight.']]}),
 solo:()=>({from:'@solo',pv:'grab ya mama',x:pk(['<p>"grab ya mama"</p>','<p>A picture of a barbecue grill. "for ya mama"</p>','<p>"u grabbed ya mama yet. be honest"</p>']),ch:[['"Why?"',()=>{if(S.rel.solo)relAdd('solo',2);return '"respect." That is all he will say.'}],['"Working on it"',()=>{if(S.rel.solo)relAdd('solo',4);return '"good. good."'}]]}),
 swclip:()=>({from:'@'+pk(['clipsdaily','rapfails.tv']),pv:'can we post your song wars clip?',x:'<p>"yo can we post your song wars clip? it\'s already everywhere, just asking to be nice"</p>',ch:[['Let them',()=>{add('clout',3);add('rep',-1);return 'Two million views. Most of them laughing. Some of them streaming your songs after.'}],['Say no',()=>{add('mood',-2);return 'They posted it anyway with "creator said no lol".'}]]}),
 fuze:()=>window.FUZE?FUZE.dm():DMK.hate(),
 sofanta:()=>({from:'@sofanta',pv:'u see the countdown?',x:'<p>"u see the countdown? album dropping. this time for real. repost it"</p><p>The countdown has been up since 2021.</p>',ch:[['Repost it',()=>{if(S.rel.sofanta)relAdd('sofanta',6);return '"REAL ONE." He sent you a hundred fire emojis. The countdown reset again the next day.'}],['Ask when',()=>{if(S.rel.sofanta)relAdd('sofanta',-2);return '"when it\'s time." It has been time for a while.'}]]})};
function genDM(){const s=S.soc,K=['fan','fan','prod','hate','press','scam','collab'];if(s.f.frame>15000&&!s.deal)K.push('brand','brand');if(MAT())K.push('thirst');
  if(S.friends&&S.friends.solo&&S.friends.solo.met)K.push('solo','solo');if(S.bosses&&S.bosses.sofanta&&S.bosses.sofanta.met)K.push('sofanta');if(window.FUZE&&FUZE.live())K.push('fuze','fuze');if(S.flags&&S.flags.swEmb!=null&&S.months-S.flags.swEmb<=2)K.push('swclip','swclip','swclip');
  const k=pk(K),d=DMK[k]();s.dm.unshift({k,id:++s.dmN,m:S.months,from:d.from,pv:d.pv,x:d.x,p:d.p||null});if(s.dm.length>8)s.dm.length=8}
function inbox(){ens();const s=S.soc;
  if(!s.dm.length)return list('DMs',[{t:'Nothing new',d:'Check back next month.',fn:()=>{}}]);
  list('DMs',s.dm.map(d=>({t:`${esc(d.from)}${d.k==='brand'?' · <b>Paid partnership</b>':''}`,d:esc(d.pv),fn:()=>openDM(d.id)})),`<p class="desc">${s.dm.length} unread. They don't stay forever.</p>`)}
function openDM(id){const s=S.soc,d=s.dm.find(x=>x.id===id);if(!d)return;
  // the choices are rebuilt from the kind and its saved details (functions don't survive a save)
  const live=DMK[d.k](d.p||undefined);
  enqueue(async()=>{const i=await popup({tag:'DM',title:d.from,text:d.x,choices:live.ch.map(c=>c[0])});const msg=live.ch[i][1]();s.dm=s.dm.filter(x=>x.id!==id);render();save();if(msg)await popup({tag:'DM',title:d.from,text:msg,choices:['Continue'],sfx:'tab'})})}

// ---------- your posts ----------
function mine(){ens();const s=S.soc;if(!s.posts.length)return list('Your posts',[{t:'No posts yet',d:'Hit Post.',fn:()=>{}}]);
  list('Your posts',s.posts.slice(0,15).map((p,i)=>({t:`${PL[p.pl].n} · ${esc(p.t)}`,d:`${fmt(p.l)} likes · ${fmt(p.c)} comments · ${S.months-p.m?`${S.months-p.m} mo ago`:'this month'}${p.v?' · viral':''}${p.sp?' · ad':''}`,right:p.r?'<span class="grade">!</span>':'',
    fn:()=>enqueue(async()=>{const j=await popup({tag:PL[p.pl].n,title:p.t,text:`<p>${fmt(p.l)} likes, ${fmt(p.c)} comments.${p.r?' This one could come back on you someday.':''}</p>`,choices:['Delete it','Keep it']});if(j===0){s.posts.splice(s.posts.indexOf(p),1);if(p.v)add('clout',-2);render();save();toast('Deleted.','Social')}})})),
    `<p class="desc">Posts marked <b>!</b> can resurface later. Deleting a viral post costs a little clout.</p>`)}

// ---------- the phone card on top of the Social tab ----------
function phone(){const s=S.soc,tr=s.trend,nd=s.dm.length;
  return `<div class="phn"><div class="phTop"><b>${esc(HAND())}${s.ver?' <span class="phV">✓</span>':''}</b><small>${fmt(tot())} followers across 4 apps</small></div>
   <div class="phStats">${PK.map(k=>`<div><small>${PL[k].n}</small><b>${fmt(s.f[k])}</b></div>`).join('')}</div>
   <div class="phTrend"><small>Trending</small><b>${esc(tr.n)}</b><span>${esc(tr.d)}</span></div>
   <div class="phBtns"><button type="button" data-ph="post">＋ Post</button><button type="button" data-ph="feed">Feed</button><button type="button" data-ph="dm">DMs${nd?` <i>${nd}</i>`:''}</button><button type="button" data-ph="mine">My posts</button></div></div>`}
const oSoc=TABS.social;
TABS.social=function(){oSoc.apply(this,arguments);if(!S||S.jail>0)return;ens();const b=document.getElementById('shBody');if(!b||document.getElementById('shTitle').textContent!=='Social')return;
  b.insertAdjacentHTML('afterbegin',phone());const ph=b.querySelector('.phn');ph.addEventListener('click',e=>{const t=e.target.closest('[data-ph]');if(!t)return;e.stopPropagation();AU.play('click');({post:composer,feed,dm:inbox,mine})[t.dataset.ph]()})};
window.socialPhone={composer,feed,inbox,mine,post,ens};

// ---------- extra rows ----------
const oX=EXTRA.Social;EXTRA.Social=()=>{const r=oX?oX():[];if(!S||S.jail>0)return r;ens();const s=S.soc,mx=Math.max(...PK.map(k=>s.f[k]));
  return r.concat([{sec:'Grow'},
   {t:s.ver?'Verified ✓':'Apply for verification',d:s.ver?'The check is yours. Engagement up a little.':'Needs 25K followers on one app. Not everybody gets it.',e:1,lock:s.ver?'Already verified':mx<25000?'Needs 25K on one app':s.verCD>S.months?`Try again in ${s.verCD-S.months} month${s.verCD-S.months>1?'s':''}`:0,
    fn:()=>{if(chance(.3+S.clout/180+S.rep/400)){s.ver=1;add('clout',5);ach('soc_ver');result('Verified','The check came through. Your mom asked what it means.','Social','impact')}else{s.verCD=S.months+3;result('Verification','Denied. "Not notable enough at this time." Try again in 3 months.','Social','bad')}}},
   {t:'Buy followers',d:'20K followers on one app for $1,500. The engagement won\'t match. People notice.',cost:1500,fn:()=>{const k=pk(['loopz','frame']);s.f[k]+=20000;s.fake+=20000;add('clout',2);result('Bought followers',`+20K on ${PL[k].n}. Your likes per post stayed exactly the same.`,'Social')}},
   {t:s.mgr?'Fire your social media manager':'Hire a social media manager',d:s.mgr?'Posting twice a month for you. $2,500 a month.':'$2,500 a month. They keep your streak alive and post twice a month.',lock:!s.mgr&&S.fans<20000?'Needs 20K fans':0,fn:()=>{s.mgr=s.mgr?0:1;log(s.mgr?'You hired a social media manager. They already hate your font.':'You let your social media manager go.')}}])};

// ---------- monthly ----------
const oH=window.HOOK_month;window.HOOK_month=()=>{oH&&oH();if(!S)return;ens();const s=S.soc;
  const dF=S.fans-(s.lf||S.fans);s.lf=S.fans;if(dF>0)PK.forEach(k=>s.f[k]+=Math.round(dF*PL[k].sh*rnd(.8,1.2)));
  if(s.mgr){if(S.money>=2500){S.money-=2500;s.did=1;PK.forEach(k=>s.f[k]+=Math.round(s.f[k]*.01+ri(5,40)))}else{s.mgr=0;log('You couldn\'t pay your social media manager. They quit and changed your password on the way out.','bad')}}
  s.streak=s.did?s.streak+1:0;if(!s.did&&S.months>3)PK.forEach(k=>s.f[k]=Math.round(s.f[k]*.995));s.did=0;s.fi=0;
  if(S.months-s.trend.m>=ri(2,3)){const n=pk(TRENDS.filter(t=>t.n!==s.trend.n));s.trend={...n,m:S.months};}
  const n=chance(.55)?1:chance(.4)?2:0;for(let i=0;i<n;i++)genDM();
  if(s.dm.length)s.dm=s.dm.filter(d=>S.months-d.m<4);
  if(s.deal&&S.months-s.deal.m>=4){add('rep',-3);log(`${s.deal.b} dropped you for ghosting the posts. Their lawyer sent a very polite email.`,'bad');s.deal=null}};

// ---------- events ----------
EVENTS.push(
{id:'soc_old',w:3,cd:14,c:s=>s.soc&&s.soc.posts.some(p=>p.r&&S.months-p.m>=8),pre:s=>({p:s.soc.posts.filter(p=>p.r&&S.months-p.m>=8)[0]}),t:'Somebody dug up an old post',
 x:(s,c)=>`<p>A screenshot is going around: <i>"${esc(c.p.t)}"</i>, posted by you ${S.months-c.p.m} months ago. The quote posts are not kind.</p>`,
 ch:[['Apologize',(s,c)=>{c.p.r=0;add('rep',1);add('clout',-3);return 'You posted the notes-app apology. Half accepted it. Half screenshotted that too.'}],
     ['Double down',(s,c)=>{c.p.r=0;add('clout',5);add('rep',-5);return '"I meant it then, I mean it now." Your mentions are a war zone. Your streams went up.'}],
     ['Say you got hacked',(s,c)=>{c.p.r=0;add('rep',-2);return 'Nobody believed you. Somebody found you saying the same thing on a podcast.'}]]},
{id:'soc_fake',w:4,cd:10,c:s=>s.soc&&s.soc.fake>0,t:'Exposed: fake followers',
 x:s=>`<p>A follower-audit account posted your numbers: <b>${fmt(s.soc.fake)}</b> followers with no profile pictures, all from the same week.</p>`,
 ch:[['Own it',s=>{const k=s.soc.fake;PK.forEach(p=>s.soc.f[p]=Math.max(50,s.soc.f[p]-Math.round(k/2)));s.soc.fake=0;add('clout',-4);add('rep',2);return 'You admitted it on live. Weirdly, people respected it. The bots got purged.'}],
     ['Deny everything',s=>{const k=s.soc.fake;PK.forEach(p=>s.soc.f[p]=Math.max(50,s.soc.f[p]-Math.round(k/2)));s.soc.fake=0;add('clout',-8);add('rep',-5);return 'The app purged them the next morning. Your count dropped live, on camera, during a stream.'}]]},
{id:'soc_stan',w:3,cd:12,c:s=>s.soc&&s.fans>8000,t:'A stan account',
 x:()=>`<p>Somebody made a fan page for you: <b>${esc(HAND())}updates</b>. Every outfit, every lyric, every time you blinked on live. Forty thousand followers.</p>`,
 ch:[['Follow it back',s=>{add('rep',2);add('fans',Math.round(200+s.fans*.01));return 'They posted the screenshot with "I CAN DIE NOW." Please don\'t.'}],
     ['Ask them to chill',s=>{add('mood',2);return 'They posted "noted 🫡" and kept going exactly the same.'}]]},
{id:'soc_ratio',w:3,cd:9,c:s=>s.soc&&s.rivals&&s.rivals.length&&s.fans>3000,pre:s=>({r:pk(s.rivals)}),t:'You got ratioed',
 x:(s,c)=>`<p>You posted a harmless picture of your breakfast. <b>${esc(c.r.n)}</b> replied "this why ur album flopped" and got ten times your likes.</p>`,
 ch:[['Clap back',(s,c)=>{if(chance(.5+s.skill/300)){add('clout',5);if(s.rel[c.r.id])relAdd(c.r.id,-6);return 'Your reply got twenty times theirs. They deleted their whole account for a day.'}add('clout',-3);ach('soc_ratio');return 'You lost. Badly. The breakfast is a meme now.'}],
     ['Post your streams',(s,c)=>{add('rep',s.fans>40000?3:-2);return s.fans>40000?'The numbers spoke. They went quiet.':'The numbers did not speak loudly enough.'}],
     ['Ignore it',(s,c)=>{add('mood',-2);return 'You ate the breakfast. It was good.'}]]},
{id:'soc_trendset',w:2,cd:14,c:s=>s.soc&&s.soc.posts.some(p=>p.v&&S.months-p.m<=1),t:'You started a trend',
 x:()=>'<p>Your viral post turned into a format. Ten thousand people are copying it. Brands are copying it. Your aunt copied it.</p>',
 ch:[['Name it',s=>{const nm=`the ${String(S.stage).toLowerCase()} walk`;S.soc.trend={n:nm,d:'you started this one',g:S.genre,m:S.months};add('clout',6);add('fans',Math.round(500+s.fans*.03));return `It's called "${esc(nm)}" now. It's trending this month.`}],
     ['Let it be',s=>{add('rep',2);return 'You let it live without you. Everybody still knows where it came from.'}]]});
})();
