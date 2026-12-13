// UNDAGROUND — music depth: music video styles, award season, studio & career activities, and deeper relationships.
'use strict';
{
const $=s=>document.querySelector(s);
const MAT=()=>S&&S.opts&&S.opts.mature!==false&&S.age>=18;
const pk=a=>a[Math.floor(Math.random()*a.length)];
const LK=o=>Object.assign({},DEFLOOK,o||{});
const nm=id=>S.rel[id]?S.rel[id].n.replace(/ \(your kid\)/,''):'They';
const first=id=>nm(id).split(' ')[0];
const ensure=()=>{if(!S.trophies)S.trophies=[];if(!S.noms)S.noms=0;if(!S.flags)S.flags={};if(!S.inv)S.inv={}};
const oldEnsure=window.ensureState;window.ensureState=()=>{oldEnsure&&oldEnsure();if(S)ensure()};
const pickSong=(title,songs,fn,e,cost)=>{if(!songs.length)return toast('No songs yet.');list(title,songs.map(g=>({t:g.t,e:e||0,cost:cost||0,d:`${GN(g.g)} · grade ${grade(g.q)}${g.rel!=null?' · '+fmt(g.st)+' streams':''}${g.vid?' · has a video':''}`,right:`<span class="grade">${grade(g.q)}</span>`,fn:()=>fn(g)})))};

// ---------- music video styles ----------
const VSTY=[
  {id:'lyric',n:'Lyric video',d:'Words on a black screen. Cheap and quick.',k:.15,b:1.3,fx:'',scene:'dress',opts:{},line:'Black screen. White Gothic letters. One take.',fx2:'flat'},
  {id:'fisheye',n:'DIY fisheye',d:'Crew, smoke machine, a borrowed fisheye. Underground classic.',k:.3,b:1.7,rep:2,fx:'vhs',scene:'street',opts:o=>({fov:105,carCol:carCol(),npcs:S.rel.tre?[{look:LK(NPC.tre),mode:'hype'}]:[]}),pm:'hype',line:'Fisheye lens, two inches from your face.'},
  {id:'vhs',n:'Found-footage VHS',d:'Grainy camcorder, no context. Fans make theories.',k:.5,b:2,hype:10,fx:'vhs',scene:()=>homeScene()[0],opts:()=>homeScene()[1],line:'Tape hiss. A timestamp from 1999. Nobody knows where it was shot.'},
  {id:'hood',n:'Block video',d:'Your whole crew outside your old building.',k:.6,b:2.1,rep:4,heat:4,fx:'',scene:'street',opts:o=>({label:'The block',npcs:[{look:LK(NPC.tre),mode:'hype'},{look:LK({skin:pk(SKINS),hat:'durag',top:'puffer'}),mode:'hype'},{look:LK({skin:pk(SKINS),hat:'balaclava',top:'hoodie'}),mode:'dance'}]}),pm:'hype',line:'Thirty people, one car hood, zero permits.'},
  {id:'mosh',n:'Live mosh-pit performance',d:'Shot at a real show. Pure energy.',k:.8,b:2.2,fans:.03,fx:'red',scene:'stage',opts:{size:'basement',label:'Video shoot'},pm:'perform',line:'Shot at a sold-out basement show. Three cameras, one of them broke.'},
  {id:'anime',n:'Anime visualizer',d:'Hand-drawn loop by a Tokyo animator. Hype magnet.',k:1.5,b:2.6,hype:14,fx:'anime',scene:'tokyo',opts:{},pm:'walk',line:'Hand-drawn neon. Your character turns into a demon on the drop.'},
  {id:'fashion',n:'Fashion editorial',d:'Shot like a campaign. Drip matters.',k:1.8,b:2.3,clout:6,fx:'mono',scene:'photo',opts:{},pm:'pose',line:'Black-and-white, all archive pieces, no smiling.'},
  {id:'cinema',n:'Cinematic short film',d:'Twelve minutes, a real director, a plot twist.',k:2.6,b:3.2,clout:9,fx:'mono',scene:'mansion',opts:o=>({npcs:S.rel.partner?[{look:lookOf('partner'),mode:'talk'}]:[]}),line:'A twelve-minute film. Somebody dies in act two.'},
  {id:'cgi',n:'CGI horror epic',d:'Huge budget. Demons, blood rain, a cathedral.',k:4,b:3.8,clout:12,fx:'red',scene:'club',opts:{empty:1,label:'Blood cathedral',rain$:0},pm:'hype',line:'Blood rain on a CGI cathedral. Your face melts on the final hook.'}
];
VSTY.forEach(v=>{CINE['vid_'+v.id]=mkScene({scene:v.scene,opts:(s,c)=>Object.assign({},typeof v.opts==='function'?v.opts():v.opts,{pm:v.pm||'perform'}),music:'rage',fx:v.fx,sfx2:'flash',
  lines:(s,c)=>[v.line,'',v.id==='lyric'?`"${c.t}"`:'Cut. That\'s the one.'],end:(s,c)=>`<div><h2>${c.t}</h2><p>${v.n.toLowerCase()} · out now</p></div>`})});
window.videoFlow=base=>{list('Video style',VSTY.map(v=>{const cost=Math.round(base*v.k);return {t:v.n,d:`${v.d} Boost ×${v.b}.`,cost,e:2,defer:1,fn:()=>pickSong(`${v.n} for which song?`,S.songs.filter(g=>g.rel!=null),g=>shootVideo(v,g),2,cost)}}))};
function shootVideo(v,g){ensure();g.boost+=v.b;g.vid=v.id;g.vidY=S.year;g.vidQ=Math.round(g.q*.6+v.k*12+(v.id==='fashion'?drip()/4:0)+rnd(-8,10));
  add('clout',3+(v.clout||0));if(v.rep)add('rep',v.rep);if(v.hype)add('hype',v.hype);if(v.heat&&MAT())add('heat',v.heat);if(v.fans)add('fans',Math.round(S.fans*v.fans));ach('video');
  cine('vid_'+v.id,{t:g.t});
  const views=Math.round((S.fans*rnd(.4,1.6)+500)*v.b*(1+S.hype/80));let msg=`"${g.t}" · ${v.n.toLowerCase()}.<br>${fmt(views)} views in the first week.`;
  if(chance(.08+v.b*.03)){g.boost+=1.5;add('fans',Math.round(S.fans*.06+800));msg+='<br><b>It went viral.</b> Reaction channels are breaking it down frame by frame.'}
  log(`Shot a ${v.n.toLowerCase()} for "${g.t}".`,'good');result('Video out',msg,'Music video','impact');render();save()}

// ---------- award season ----------
const CATS=[
  ['newart','Best New Artist',s=>s.months<48&&s.fans>4000?s.fans/2000+s.hype/4+s.clout/2:0],
  ['song','Song of the Year',s=>{const g=bestSong();return g&&g.rel>=s.months-14?Math.pow(g.st,.35)/4+g.q/3:0}],
  ['album','Album of the Year',s=>{const p=s.projects.filter(p=>p.m!=null&&p.m>=s.months-12).sort((a,b)=>b.q-a.q)[0];return p?p.q/1.6+(p.chart?20-Math.min(19,p.chart):0)+s.fans/40000:0}],
  ['video','Video of the Year',s=>{const g=s.songs.filter(g=>g.vid&&g.vidY===s.year).sort((a,b)=>b.vidQ-a.vidQ)[0];return g?g.vidQ/1.4:0}],
  ['collab','Best Collaboration',s=>{const g=released().filter(g=>g.feat&&g.rel>=s.months-12).sort((a,b)=>b.st-a.st)[0];return g?g.q/2+Math.pow(g.st,.3)/5:0}],
  ['live','Live Act of the Year',s=>s.flags.lastShow>=s.months-6?s.skill/2+s.rep/4+(s.tour?10:0):0],
  ['fashion','Fashion Icon',s=>drip()>55?drip()/1.6+s.clout/3:0],
  ['producer','Producer of the Year',s=>s.prod>40?s.prod/1.3:0]
];
const showName=()=>S.fans>=400000?'GOLDEN MIC AWARDS':'VOID AWARDS';
CINE.carpet=mkScene({scene:'runway',opts:s=>({label:'Red carpet',pm:'pose',npcs:S.flags.awardDate&&S.rel.partner?[{look:lookOf('partner'),mode:'pose',p:[.7,.4,-7.6]}]:[]}),music:'vamp',sfx:'flash',lines:s=>[
  `The ${showName()}. Four hundred photographers screaming your name.`,'',pk(['Turn left. Chin down. Flash.','A reporter asks who you\'re wearing. You say "myself".'])]});
CINE.awards=(s,c)=>({scene:'stage',opts:{size:'big',screen:showName(),label:showName()},music:c.won?'rage':null,shots:m=>{const H=m.H;return [
  {a:[0,H+6,22],b:[0,H+3,13],la:[0,H+2,0],d:2.6,line:`And the award for ${c.cat} goes to…`,sfx:'riser'},
  {a:[.9,H+1.7,1.6],b:[.5,H+1.7,1.1],la:[0,H+1.7,0],d:2.6,line:c.won?`${s.stage}.`:`${c.winner}.`,sfx:c.won?'impact':'flat',flash:c.won?1:0,card:c.won?`<div><h2>Winner</h2><p>${c.cat} · ${showName()}</p></div>`:''}]}});
function awardSeason(){ensure();if(S.flags.awardsY===S.year)return;S.flags.awardsY=S.year;
  const noms=CATS.map(([id,n,f])=>({id,n,sc:f(S)})).filter(c=>c.sc>=22).sort((a,b)=>b.sc-a.sc).slice(0,4);
  if(!noms.length)return;S.noms+=noms.length;
  fireEvent({id:'awards',t:`${noms.length} nomination${noms.length>1?'s':''} at the ${showName()}`,x:()=>`You're nominated for <b>${noms.map(c=>c.n).join('</b>, <b>')}</b>. The ceremony is this month.`,ch:[
    ['Walk the carpet and attend',s=>{ceremony(noms,0);return ''}],
    ...(S.fans>20000?[['Attend and perform on the show',s=>{ceremony(noms,1);return ''}]]:[]),
    ['Skip it. "Too underground for award shows."',s=>{add('rep',5);add('clout',-3);return 'Half the internet called it a power move. The other half called you scared.'}]]});
}
function ceremony(noms,perf){
  enqueue(async()=>{
    await runCine('carpet');
    let boost=0;
    if(perf){await popup({tag:showName(),title:'You\'re up next',text:'Three minutes. Live TV. Your whole family is watching.',choices:['Hit the stage'],sfx:'crowd'});
      const acc=await rhythmGame('Live on the '+showName(),{bars:4});boost=acc*14;add('fans',Math.round(S.fans*acc*.06));add('clout',Math.round(acc*8));
      await runCine('show',{v:{size:'big',n:showName()},line1:'Live, coast to coast.',line2:acc>.7?'Standing ovation.':'The mic cut out on the second verse.',line3:acc>.7?'Every rapper in the front row is filming you.':'You played it off.'})}
    for(const c of noms){
      const rv=pk(S.rivals);const won=chance(clamp((c.sc+boost-22)/70,.12,.78));
      await runCine('awards',{cat:c.n,won,winner:rv.n});
      if(won){S.trophies.push({c:c.n,y:S.year,show:showName()});if(c.id==='newart'&&window.onBNA)setTimeout(onBNA,0);add('clout',8);add('rep',5);add('fans',Math.round(S.fans*.04+2000));ach('award');if(S.trophies.length>=5)ach('trophies');
        const sp=await popup({tag:showName(),title:`You won ${c.n}`,text:'The spotlight is on you. Speech?',choices:[['Thank your mom and Tre','Wholesome'],['Shout out the underground','Rep up'],...(MAT()?[['Say something unhinged','Clout up, heat up']]:[]),['Just hold up the trophy','Iconic']],sfx:'good'});
        if(sp===0){relAdd('mom',15);if(S.rel.tre)relAdd('tre',15)}else if(sp===1)add('rep',6);else if(sp===2&&MAT()){add('clout',10);add('heat',6);add('rep',-3)}else add('clout',4);
        log(`Won ${c.n} at the ${showName()}.`,'big')}
      else{const r=await popup({tag:showName(),title:`${rv.n} won ${c.n}`,text:'The camera cuts to your face for a reaction shot.',choices:[['Clap like you mean it','Rep up'],['Stone face','Meme material'],...(MAT()?[['Storm the stage','Chaos']]:[])],sfx:'flat'});
        if(r===0){add('rep',3);relAdd(rv.id,6)}else if(r===1){add('clout',3);add('hype',4)}else{add('clout',12);add('heat',8);add('rep',-6);relAdd(rv.id,-30);await runCine('beef',{r:rv});}
        log(`Lost ${c.n} to ${rv.n}.`)}
    }
    render();save();
  });
}

// ---------- studio, career & social music activities ----------
const MSG=t=>result(t[0],t[1],t[2]||'Music',t[3]||'bass');
function beatLab(){enqueue(async()=>{const acc=await (window.studioSession||rhythmGame)('Beat lab · chop the sample',{bars:5,bpm:144,mode:'beat'});add('prod',Math.round(1+acc*4));const m=Math.round(S.prod*acc*rnd(10,40));
  if(acc>.6){S.inv.pack=(S.inv.pack||0)+1;S.money+=m}log(`Cooked a beat (${Math.round(acc*100)}%).`);
  await popup({tag:'Beat lab',title:acc>.8?'That\'s a hit beat':acc>.55?'Solid beat':'Scrap it',text:acc>.6?`Saved to your beat folder. Your next song gets a bump, and you sold a lease for ${usd(m)}.`:'Sounds like a ringtone. Beats skill still went up.',choices:['Continue'],sfx:acc>.6?'good':'bad'});render();save()})}
const ERAS=[['vamp','Vamp era','All black, blood red, no interviews.'],['angel','Angel era','White fits, choir samples, halos.'],['cyber','Cyber era','Chrome, glitch, futuristic.'],['grunge','Grunge era','Thrifted flannel, guitars, bad sleep.']];
window.EXTRA=window.EXTRA||{};
const wrap=(k,fn)=>{const old=EXTRA[k];EXTRA[k]=()=>(old?old():[]).concat(fn())};
wrap('Studio',()=>[{sec:'Music'},
  {t:'Beat lab',d:'Studio-session minigame: chop a sample, then mix it. Beats skill, a song boost and lease money.',e:1,fn:beatLab},
  {t:'Write in your notes app',d:'Flow up. Sometimes you catch a hook that lifts your next song.',e:1,fn:()=>{add('skill',2);add('mood',2);if(chance(.4)){S.inv.hook=1;MSG(['Caught a hook','You wrote a hook at 4 AM that you can\'t stop humming. Your next song gets +6.'])}else log('Wrote 40 bars. Kept 4.')}},
  {t:'Remix one of your songs',d:'New version, a new producer, a second life.',e:2,lock:released().length?0:'Release a song first',defer:1,fn:()=>pickSong('Remix which song?',released(),g=>{const r=makeSong({t:g.t+' (REMIX)',g:pk(GENRES)[0],q:clamp(g.q+rnd(-6,10),5,99)});releaseSong(r);r.boost+=.8;MSG(['Remix out',`"${r.t}" is live. Grade ${grade(r.q)}. ${GN(r.g)} flip.`,'Music','good'])},2)},
  {t:'Record a producer tag',d:'Your own "you\'re cooking" ad-lib. Beats sell better.',e:1,lock:S.flags.tag?'You have one':S.prod<20?'Beats 20+ needed':0,fn:()=>{S.flags.tag=1;add('prod',3);add('clout',2);AU.ad('yeah');MSG(['Producer tag','Now every beat starts with your voice. Very official.'])}},
  {t:'Black box session',d:'One mic, one camera, stripped-down live set. Rep and fans.',e:2,lock:S.fans<15000?'Needs 15K fans':S.flags.bbox===S.year?'Once a year':0,fn:()=>{S.flags.bbox=S.year;add('rep',6);add('skill',2);add('fans',Math.round(S.fans*.03+500));cine('listening');MSG(['Black box session','No autotune, no ad-libs. The comments say you can actually rap.','Music','good'])}},
  {t:'Start a new era',d:S.flags.era?`Current: ${ERAS.find(e=>e[0]===S.flags.era)[1]}`:'New look, new sound, new rollout. Big hype.',e:2,lock:S.flags.eraM>S.months-6?'One era every 6 months':0,defer:1,fn:()=>list('Pick your era',ERAS.map(e=>({t:e[1],d:e[2],e:2,fn:()=>{S.flags.era=e[0];S.flags.eraM=S.months;add('hype',18);add('clout',5);cine('tier',{});MSG(['New era',`${e[1]}: ${e[2]} Everyone is changing their profile picture.`,'Era','impact'])}})))}
]);
wrap('Career',()=>[{sec:'Music business'},
  {t:'Underground charts',d:'This month\'s top 10.',keep:1,fn:charts},
  {t:'License a song',d:'Video game, TV show or sneaker ad. Money and new fans.',e:1,lock:released().length&&S.fans>8000?0:'Needs a release and 8K fans',defer:1,fn:()=>pickSong('License which song?',released(),g=>{const w=pk(['a racing video game','a crime drama','a sneaker ad','a horror movie trailer','a fashion show']),m=Math.round(4000+S.fans*.08*(g.q/60));S.money+=m;g.boost+=1;add('fans',Math.round(S.fans*.02+300));AU.play('cash');MSG(['Sync deal',`"${g.t}" is in ${w}. ${usd(m)}.`,'Business','cash'])},1)},
  {t:'Press vinyl',d:'Limited pressing of your latest project. Collectors go crazy.',e:1,cost:6000,lock:S.projects.length?0:'Release a project first',fn:()=>{const p=S.projects[S.projects.length-1],m=Math.round(S.fans*.05*rnd(30,45));S.money+=m;add('clout',3);AU.play('cash');MSG(['Vinyl sold out',`${fmt(Math.round(m/38))} copies of ${p.t} on blood-red vinyl. ${usd(m)}.`,'Business','cash'])}},
  {t:'Deluxe edition',d:'Re-release your latest project with vault songs.',e:2,lock:S.projects.length&&vault().length>=3?0:'Need a project and 3 vault songs',fn:()=>{const p=S.projects[S.projects.length-1],v=vault().sort((a,b)=>b.q-a.q).slice(0,4);v.forEach(g=>{releaseSong(g,true);g.boost+=.5});p.deluxe=1;add('hype',8);MSG(['Deluxe out',`${p.t} (Deluxe): ${v.length} new songs.`,'Release','good'])}},
  {t:'Radio freestyle',d:'Rhythm minigame on a live radio show.',e:2,lock:S.fans<3000?'Needs 3K fans':0,fn:()=>enqueue(async()=>{const acc=await rhythmGame('Radio freestyle',{bars:4,bpm:140});add('rep',Math.round(acc*8-2));add('fans',Math.round((S.fans*.03+300)*acc));add('skill',2);await popup({tag:'Radio',title:acc>.7?'You snapped':'You fumbled',text:acc>.7?'The host stood up mid-verse. Clip is everywhere.':'You ran out of bars and started saying your own name.',choices:['Continue'],sfx:acc>.7?'good':'bad'});render();save()})},
  {t:'Interview on a big podcast',d:'Three hours. Anything can come out of your mouth.',e:1,lock:S.fans<10000?'Needs 10K fans':0,fn:()=>{const r=Math.random();if(r<.4){add('rep',5);add('fans',Math.round(S.fans*.02));MSG(['Podcast','You talked about your mom and your process. People respect you more now.','Press','good'])}else if(r<.75){add('clout',8);add('rep',-3);const rv=pk(S.rivals);relAdd(rv.id,-15);MSG(['Podcast',`You said ${rv.n} is "mid" on camera. It\'s the only clip anyone is posting.`,'Press','impact'])}else{add('hype',10);MSG(['Podcast','You played an unreleased song from your phone. Chat crashed.','Press'])}}},
  {t:'Apply to festival lineups',d:'Booking agents decide your summer.',e:1,lock:S.fans<20000?'Needs 20K fans':S.flags.festY===S.year?'Done this year':0,fn:()=>{S.flags.festY=S.year;if(chance(.35+S.fans/400000)){S.money+=Math.round(15000+S.fans*.05);add('fans',Math.round(S.fans*.05));add('clout',6);cine('festival');log('Booked a festival slot.','good')}else MSG(['Lineups dropped','Your name isn\'t on any of them. Next year.','Career','bad'])}}
]);
function charts(){const mine=released().filter(g=>g.mst>0).sort((a,b)=>b.mst-a.mst).slice(0,4).map(g=>({t:g.t,a:S.stage,v:g.mst,me:1}));
  const them=S.rivals.map(r=>({t:pk(SONGW),a:r.n,v:Math.round(r.fans*rnd(4,14))}));
  const all=mine.concat(them).sort((a,b)=>b.v-a.v).slice(0,10);
  openSheet('Underground Top 10',`<div class="shSec">${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][S.month]} ${S.year} · monthly streams</div>${all.map((e,i)=>`<div class="rw" style="cursor:default${e.me?';background:rgba(255,255,255,.1)':''}"><span><b>#${i+1} · ${e.t}</b><small>${e.a}</small></span><span class="cost">${fmt(e.v)}</span></div>`).join('')}${S.trophies&&S.trophies.length?`<div class="shSec">Trophy case · ${S.trophies.length}</div>${S.trophies.map(t=>`<div class="rw" style="cursor:default"><span><b>🏆 ${t.c}</b><small>${t.show} · ${t.y}</small></span></div>`).join('')}`:''}`)}

// ---------- deeper relationships ----------
const TALK={
  mom:['"You calling me back this time or what?"','"Your little cousin got your face tattoo. Fake, thank God."','"I\'m proud of you. Now pick up your clothes."','"Are you eating vegetables? Answer honestly."'],
  tre:['"Bro, remember when we got kicked out of the mall for recording in the bathroom?"','"I don\'t care how big you get. Don\'t switch up."','"Let me open for you one time. One."','"Somebody offered me money for your unreleased tracks. I said no."'],
  partner:['"Do you love me or the version of me in your songs?"','"I saw the comments about me. I\'m fine. I\'m fine."','"Let\'s go somewhere nobody knows your name."','"You were so loud in your sleep. You were rapping."'],
  dez:['"Two more shows and we\'re talking real money."','"Stop tweeting. I\'m begging you."','"A label called. I told them to call back with a better number."'],
  producer:['"I made forty beats this week. Thirty-nine are trash. One will change your life."','"Stop saying \'make it sound like that other guy\'."','"Your flow on the last one was insane. Do that again."'],
  rival:['"We should be working, not fighting."','"I don\'t hate you. I hate that you\'re good."','"See you at the top. Or not."'],
  kid:['"Can I come on tour? I\'ll be quiet. Mostly."','"My teacher played your song in class. The clean version."','"Why do you wear black every day?"'],
  cherry:['"The scene is boring without us arguing."','"Don\'t steal my flows. I\'m watching."','"Let\'s make something so loud they ban it."']
};
const roleOf=id=>id==='mom'||id==='tre'||id==='partner'||id==='dez'||id==='cherry'?id:id.startsWith('kid')?'kid':PRODUCERS.find(p=>p.id===id)?'producer':S.rivals.find(r=>r.id===id)?'rival':'rival';
CINE.talk=mkScene({scene:(s,c)=>c.where||homeScene()[0],opts:(s,c)=>Object.assign({},c.where?{}:homeScene()[1],{npcs:[{look:lookOf(c.id),mode:'talk',s:c.id.startsWith('kid')?.62:1}]}),music:'calm',lines:(s,c)=>[c.l0||'',`${first(c.id)}: ${c.line}`,c.l2||'']});
CINE.withshow=mkScene({scene:'stage',opts:(s,c)=>({size:'club',screen:s.stage,label:'Side stage',pm:'perform',npcs:[{look:lookOf(c.id),mode:'hype',p:[2.6,1,1.2]}]}),music:'rage',sfx:'crowd',lines:(s,c)=>['Side stage, VIP wristband, earplugs they will not use.',`${first(c.id)}: "${pk(['THAT\'S MY BABY!','Y\'all don\'t even know!','They know every word?!'])}"`,'You point at them mid-verse.']});
const talk=(id,extra)=>cine('talk',Object.assign({id,line:pk(TALK[roleOf(id)])},extra||{}));
const oldPE=window.personExtra;
window.personExtra=(id,p,rows)=>{oldPE&&oldPE(id,p,rows);ensure();const role=roleOf(id),F=first(id);
  rows.push({sec:'Together'});
  rows.push({t:'Talk',d:'Catch up. See what\'s on their mind.',e:0,fn:()=>{talk(id);relAdd(id,ri(2,6));add('mood',2);log(`Talked with ${F}.`)}});
  rows.push({t:'Give a gift',d:'Something thoughtful. Or expensive.',cost:Math.max(150,Math.min(25000,Math.round(S.money*.02))),fn:()=>{relAdd(id,ri(8,14));AU.play('cash');log(`Bought ${F} a gift.`,'good')}});
  if(!['mom'].includes(id)||true)rows.push({t:'Bring them to a show',d:'VIP wristband, side stage.',e:1,lock:S.fans<500?'Play some shows first':0,fn:()=>{cine('withshow',{id});relAdd(id,10);add('mood',5);log(`Brought ${F} to your show.`,'good')}});
  rows.push({t:'Post them on your story',d:'Fans love lore.',e:0,fn:()=>{add('clout',1);add('fans',Math.round(S.fans*.004+10));relAdd(id,role==='rival'?8:4);if(role==='rival'||role==='cherry')add('hype',4);log(`Posted ${F} on your story.`)}});
  rows.push({t:'Ask for advice',e:1,fn:()=>{const st={mom:['health',6,'"Sleep. Water. Stop the lean." She\'s right.'],tre:['rep',4,'"Stay real and the scene protects you."'],partner:['mood',10,'"You\'re allowed to rest."'],dez:['money',Math.round(2000+S.fans*.02),'Dez found you a paid walk-through.'],producer:['prod',3,'"Less hi-hats. More space."'],rival:['skill',3,'"Stop rapping on the beat all the time."'],kid:['mood',14,'"Just be happy."'],cherry:['clout',4,'"Wear the boots. Always the boots."']}[role]||['mood',3,'They had thoughts.'];
    if(st[0]==='money')S.money+=st[1];else add(st[0],st[1]);relAdd(id,4);talk(id,{line:st[2]});result('Advice',`${F}: ${st[2]}`,'People','tab')}});
  rows.push({t:'Get into an argument',d:'Clear the air. Or burn the bridge.',e:0,fn:()=>{const r=ri(-18,4);relAdd(id,r);add('mood',r<0?-6:2);talk(id,{line:pk(['"You\'ve changed."','"Don\'t raise your voice at me."','"Everything is about you now."','"Say that again. I dare you."']),l2:r<0?'Door slams.':'It ends in a laugh, somehow.'});log(r<0?`Fought with ${F}.`:`Argued with ${F}, then made up.`,r<0?'bad':'')}});
  // role-specific
  if(id==='mom'){rows.push({sec:'Mom'},
    {t:'Take her on vacation',cost:9000,e:1,fn:()=>{relAdd(id,20);add('mood',10);cine('yacht',{});log('Took Mom on vacation. She posted 400 photos.','good')}},
    {t:'Put her on an intro skit',d:'A voicemail from Mom opens your next song.',e:1,fn:()=>{const g=makeSong({t:pk(['MOM VOICEMAIL','CALL ME BACK','HOME COOKED'])});g.q=clamp(g.q+6,5,99);relAdd(id,12);result('In the vault',`"${g.t}" opens with Mom telling you to call her back. Grade ${grade(g.q)}. Fans will cry.`,'New song','bass')}});
    if(S.rel.partner)rows.push({t:'Introduce her to your partner',e:1,fn:()=>{const ok=chance(.6);relAdd('partner',ok?10:-6);relAdd(id,ok?6:-4);talk(id,{line:ok?'"Okay. I like this one."':'"Hm. We\'ll see."'})}})}
  if(id==='tre'){rows.push({sec:'Tre'},
    {t:S.flags.hypeman?'Tre is your hypeman':'Make Tre your hypeman',d:'Shows hit harder. +6 performance.',lock:S.flags.hypeman?'Done':0,fn:()=>{S.flags.hypeman=1;relAdd(id,15);talk(id,{line:'"I\'ve been practicing ad-libs in the mirror for six years."'})}},
    {t:'Buy Tre a car',cost:40000,lock:S.flags.treCar?'Already did':0,fn:()=>{S.flags.treCar=1;relAdd(id,40);cine('car',{n:'a car for Tre',col:'#b0001a'});log('You bought Tre a car. He cried in the parking lot.','good')}},
    {t:'Sign Tre to your label',lock:!(S.biz&&S.biz.label)?'Start your own label first':S.flags.treSigned?'Signed':0,fn:()=>{S.flags.treSigned=1;S.artists.push({n:'Tre',fans:ri(800,3000),pot:1.06});relAdd(id,25);result('Signed','Tre is officially on your label. First artist you ever believed in.','Label','good')}})}
  if(id==='partner'){rows.push({sec:'Love'},
    {t:'Couples photo shoot',e:1,cost:2000,fn:()=>{cine('photo');add('clout',4);relAdd(id,8);log(`Couples shoot with ${F}.`,'good')}},
    {t:'Write a love song about them',e:2,fn:()=>{const g=makeSong({t:pk(['ONLY YOU','BLOOD VALENTINE','HEARTBREAK HOTEL','FOREVER EVER','2 OF US']),g:'pluggnb'});g.q=Math.round(clamp(g.q+5+p.r/12,5,99));relAdd(id,15);result('Love song',`"${g.t}" — grade ${grade(g.q)}. ${F} listened to it 40 times.`,'New song','bass')}},
    {t:S.flags.together?'You live together':'Move in together',lock:S.flags.together?'Done':p.r<60?'Not ready (60+)':0,fn:()=>{S.flags.together=1;relAdd(id,15);add('mood',8);log(`You and ${F} moved in together.`,'good')}},
    {t:S.flags.awardDate?`${F} is your award show date`:'Bring them to award season',lock:S.flags.awardDate?'Done':0,fn:()=>{S.flags.awardDate=1;relAdd(id,8);toast(`${F} will walk the red carpet with you.`,'Awards')}})}
  if(role==='rival'||id==='cherry'){rows.push({sec:'Competition'},
    {t:'Challenge them to a battle',e:2,fn:()=>enqueue(async()=>{await runCine('battle',{opp:nm(id)});const sc=window.battleGame?await battleGame(nm(id),{lvl:.55,speed:1.25}):await timingGame(`vs ${nm(id)}`,'Land your bars inside the zone.',3,1.25);const win=sc>.55;add('rep',win?8:-4);add('clout',5);relAdd(id,win?-8:4);add('fans',Math.round(S.fans*(win?.04:.01)));await popup({tag:'Battle',title:win?'You won':'They won',text:win?`You ate ${nm(id)} alive. The crowd chanted your name.`:`${nm(id)} had bars ready for you. Respect.`,choices:['Continue'],sfx:win?'good':'bad'});render();save()})},
    {t:'Co-headline tour',d:'Split the bill, double the crowd.',lock:p.r<60?'Need 60+ respect':S.tour?'Already touring':0,fn:()=>{S.tour=2;relAdd(id,10);add('fans',Math.round(S.fans*.07+1500));S.money+=Math.round(10000+S.fans*.08);cine('tour');log(`Co-headline tour with ${nm(id)}.`,'big')}},
    {t:'Co-sign them publicly',d:'Lift them up. Look generous.',fn:()=>{relAdd(id,15);add('rep',3);const r=S.rivals.find(x=>x.id===id);if(r)r.fans=Math.round(r.fans*1.06);log(`You co-signed ${nm(id)}.`)}});
    if(MAT())rows.push({t:'Fight them at the club',d:'Heat way up. Clout too.',e:1,fn:()=>{add('heat',12);add('clout',8);relAdd(id,-30);add('health',-8);cine('beef',{r:S.rivals.find(x=>x.id===id)||{n:nm(id),look:{}}});if(chance(.2))S.caseQ={c:'Assault',sev:1,m:S.months+2};log(`Fought ${nm(id)} at the club.`,'bad')}})}
  if(role==='producer'){rows.push({sec:'Production'},
    {t:'Buy an exclusive beat',d:'Your next song gets +10.',cost:Math.round(2000+S.fans*.02),fn:()=>{S.inv.exclusive=1;relAdd(id,6);log(`Bought an exclusive from ${F}.`,'good')}},
    {t:'Have them executive produce your next project',d:'Project quality +6.',lock:p.r<55?'Need 55+':S.inv.ep?'Already lined up':0,cost:15000,fn:()=>{S.inv.ep=id;relAdd(id,10);log(`${F} will executive produce your next project.`,'good')}},
    {t:'Fight over credits',d:'Publishing splits get ugly.',fn:()=>{relAdd(id,-20);S.money+=Math.round(S.money*.02);log(`You and ${F} fought over credits.`,'bad')}})}
  if(id==='dez')rows.push({sec:'Business'},{t:'Renegotiate his cut',fn:()=>{const ok=chance(p.r/120);relAdd(id,ok?-5:-15);if(ok){S.flags.dezCut=1;result('New deal','Dez agreed to 9%. Grudgingly.','Business','good')}else result('Nope','"Twelve percent or find someone else."','Business','bad')}},{t:'Ask him to book something big',e:1,fn:()=>{if(chance(.5)){S.money+=Math.round(5000+S.fans*.05);add('fans',Math.round(S.fans*.02));result('Booked','Dez landed you a paid college show.','Business','cash')}else result('Nothing yet','"Give me two weeks."','Business')}});
  if(role==='kid')rows.push({sec:'Family'},{t:'Put them in a music video',e:1,fn:()=>{add('rep',4);relAdd(id,10);cine('talk',{id,line:'"Did I do good?!"',where:'street'});log(`${F} cameoed in your video.`,'good')}},{t:'Teach them to make beats',e:1,fn:()=>{add('prod',1);relAdd(id,12);talk(id,{line:'"I made it go BOOM!"'})}});
};
// quality hooks
const oldQ=window.qBonus;window.qBonus=()=>{let q=oldQ?oldQ():0;if(S.inv.exclusive){S.inv.exclusive=0;q+=10}if(S.inv.hook){S.inv.hook=0;q+=6}if(S.flags.era)q+=1;return q};
const oldP=window.perfBonus;window.perfBonus=()=>(oldP?oldP():0)+(S.flags.hypeman?6:0);
const oldMP=window.makeProject;window.makeProject=(t,songs,type)=>{const p=oldMP(t,songs,type);if(S.inv.ep){p.q=clamp(p.q+6,1,99);p.ep=S.inv.ep;S.inv.ep=0}return p};
// december award season
const oldHook=window.HOOK_month;window.HOOK_month=()=>{oldHook&&oldHook();if(S&&!S.dead&&!S.jail&&S.month===11)awardSeason()};
Object.assign(ACH,{trophies:'Trophy case'});
}
