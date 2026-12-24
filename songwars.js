// UNDAGROUND v9.1 · SONG WARS, hosted by Recordboymax on his stream.
// Three rounds: he randomizes a beat, you make a song in the studio game, chat votes against your opponent.
// Opponents come from the special characters (only the ones you're allowed to know about) and the scene's rivals.
// Win it all: fans, a big jump in beats and flow, the song goes in your vault. Embarrass yourself: fans leave and the internet talks.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const RN=['Round 1','Semifinal','Final'];
const fmet=id=>!!(S.friends&&S.friends[id]&&S.friends[id].met&&S.rel[id]);
const bmet=id=>!!(S.bosses&&S.bosses[id]&&S.bosses[id].met);
const LINES=['I been in the lab all week for this.','No offense, but this one\'s mine.','Chat already knows who\'s winning.','Random beat or not, I\'m cooking.','I don\'t lose on stream.','Let\'s get it. Good luck. You\'ll need it.'];
// who can be booked: special friends (secret ones only once you've met them), secret bosses you've met, and the scene's rivals
function pool(){const FR=window.FRIENDS||{},sp=[],rv=[];
  Object.keys(FR).forEach(id=>{if(id==='rbmax'||id==='smudgo')return;const C=FR[id];if(C.secret&&!fmet(id))return;
    sp.push({id,n:C.n,sk:C.sk,g:C.g,look:Object.assign({},DEFLOOK,C.look),sp:1,line:id==='solo'?'Grab your mama. Then watch me win.':id==='infant'?'Don\'t cry when you lose. Okay, you can cry a little.':id==='beam'?'Molly told me I\'m winning this.':id==='webb'?'Show me something I haven\'t heard.':pk(C.quotes)})});
  RIVALS.filter(r=>r.secret&&bmet(r.id)).forEach(r=>sp.push({id:r.id,n:r.n,sk:r.sk,g:r.g,look:Object.assign({},DEFLOOK,r.look),sp:1,line:r.id==='sofanta'?'This my year. This my bracket. Watch.':pk(LINES)}));
  (S.rivals||[]).forEach(r=>rv.push({id:r.id,n:r.n,sk:r.sk,g:r.g,look:Object.assign({},DEFLOOK,r.look||{}),line:pk(LINES)}));
  return {sp,rv}}
function bracket(){const {sp,rv}=pool(),S2=sp.sort(()=>Math.random()-.5),R2=rv.sort(()=>Math.random()-.5),o=[];
  o.push(R2.length&&Math.random()<.6?R2.shift():S2.shift()||R2.shift());o.push(S2.shift()||R2.shift());o.push(S2.shift()||R2.shift());
  return o.filter(Boolean)}
CINE.songwars=mkScene({scene:'studio',opts:(s,c)=>({label:'● LIVE · SONG WARS',npcs:[{look:Object.assign({},DEFLOOK,FRIENDS.rbmax.look),mode:'talk',p:[.75,0,1.15]},{look:c.opp.look,mode:'idle',p:[-.75,0,1.1]}]}),music:'rbmax',sfx:'crowd',
  lines:(s,c)=>['Recordboymax\'s stream. Eighty thousand watching. The bracket is up on screen.',`Recordboymax: "Chat, it's Song Wars. ${S.stage} versus ${c.opp.n}. Randomize the beat."`,'The beat drops. One hour on the clock.']});
window.songWarsLock=()=>S&&S.cd&&S.cd.songwars>S.months?`Next bracket in ${S.cd.songwars-S.months} month${S.cd.songwars-S.months>1?'s':''}`:0;

// the stream overlay around the votes
const card=(r,opp,beat)=>`<div class="swCard"><div class="swTop"><span class="swLive">● LIVE</span><span>SONG WARS · ${RN[r].toUpperCase()}</span></div>
  <div class="swVs"><b>${esc(S.stage)}</b><i>VS</i><b>${esc(opp.n)}</b></div><div class="swBeat">Beat: <b>${GN(beat)}</b> · one hour on the clock</div></div>`;
const voteBar=(me,opp,pc)=>`<div class="swVote"><div class="swBar"><i style="width:${pc}%"></i></div><div class="swNums"><span>${esc(S.stage)} <b>${pc}%</b></span><span><b>${100-pc}%</b> ${esc(opp.n)}</span></div></div>`;
const chat=(good)=>`<div class="swChat">${(good?['W','THAT\'S A HIT 🔥','run it back','BRO COOKED','chat we got a winner','the flow on the second part 😭']:['L','nah 💀','who let bro in','2222222','he froze 😭','clip that']).sort(()=>Math.random()-.5).slice(0,4).map(t=>`<span><b>${pk(['dripnoodle','kayy.lows','808wizard','nightbus','sadboyjuice','plugwalk2k'])}</b> ${t}</span>`).join('')}</div>`;

window.songWars=(first)=>{if(!S)return;S.cd=S.cd||{};S.cd.songwars=S.months+2;const opps=bracket();if(!opps.length)return;
  enqueue(async()=>{
    const tb=window.friendTier?friendTier('rbmax'):0;let wins=0,worst=1,emb=false,last=null,lastQ=0;
    await runCine('songwars',{opp:opps[0]});
    for(let r=0;r<opps.length;r++){const opp=opps[r],beat=pk(GENRES)[0];
      await popup({tag:'Song Wars',title:`${RN[r]} · vs ${opp.n}`,text:card(r,opp,beat)+`<p class="desc">${esc(opp.n)}: "${esc(opp.line)}"</p><p class="desc">Recordboymax: "${pk(['Beat is randomized. No excuses.','One hour. Chat is the judge. Let\'s go.','Y\'all ready? Clock starts now.'])}"</p>`,choices:['Lock in'],sfx:'riser'});
      const sc=window.studioSession?await studioSession(`Song Wars · ${RN[r]} vs ${opp.n}`,{bars:3,mode:'song',g:beat,by:'Recordboymax'}):.5;worst=Math.min(worst,sc);
      const me=sc*64+S.skill*.24+S.prod*.08+(beat===S.genre?5:0)+(first&&r===0?6:0)+rnd(-4,4),them=opp.sk*.8+rnd(-8,9)+(beat===opp.g?5:0)+r*2,
        pc=Math.round(clamp(50+(me-them)*2.2,6,94)),won=pc>50;
      if(sc<.3||pc<22)emb=true;
      const verdict=won?pk(['Chat going crazy right now. That\'s a W.','That\'s a hit. I\'m not even playing.','Okay. OKAY. You cooked.']):emb?pk(['…chat, be nice. Chat. CHAT.','I\'m not gonna lie to you, that was rough.','We gonna act like that didn\'t happen.']):pk(['Close. Real close. Chat went the other way.','You had it till the hook.','Respect. Not tonight though.']);
      await popup({tag:'Song Wars · chat votes',title:won?`${S.stage} takes it`:`${opp.n} takes it`,text:voteBar(S.stage,opp,pc)+chat(won)+`<p class="desc">Recordboymax: "${verdict}"</p>`,choices:['Continue'],sfx:won?'good':'bad'});
      lastQ=clamp(sc*60+S.skill*.3+S.prod*.1+rnd(-3,5),5,99);if(!won){last=opp;break}wins++;if(window.friendTier&&S.rel[opp.id]&&opp.sp)relAdd(opp.id,2)}
    const mult=tb===2?2:1,champ=wins===opps.length;let t='',head='',fx='good';
    if(champ){const tk=window.TAKES&&TAKES.last,g=makeSong({q:lastQ,g:tk?tk.g:pk(['jerk','rage','pluggnb','plugg'])}),fg=Math.round((2000+S.fans*.08)*mult);
      add('fans',fg);add('prod',6);add('skill',6);add('clout',6);add('hype',10);add('rep',3);S.money+=Math.round(1500*mult);ach('sw_champ');if(S.rel.rbmax)relAdd('rbmax',10);
      if(S.soc){S.soc.f.glow+=Math.round(fg*.6);S.soc.f.loopz+=Math.round(fg*.5);S.soc.posts.unshift({pl:'loopz',t:'Song Wars champion',m:S.months,l:Math.round(fg*3),c:Math.round(fg*.2),v:1,r:0})}
      if(window.TAKES)TAKES.keep(g);S.flags.swWin=S.months;head='Song Wars champion';fx='impact';
      t=`<p>Three rounds, three wins. Recordboymax stood up out of his chair. Chat crashed twice.</p><p><b>+${fmt(fg)} fans</b>, beats <b>+6</b>, flow <b>+6</b>, ${usd(Math.round(1500*mult))} prize. "${esc(g.t)}", your final-round song, is in your vault (grade ${grade(g.q)}).</p>`}
    else if(emb){const fl=Math.min(S.fans,Math.round(150+S.fans*.05));add('fans',-fl);add('clout',-5);add('rep',-3);add('mood',-10);ach('sw_clip');S.flags.swEmb=S.months;if(S.rel.rbmax)relAdd('rbmax',-2);
      if(S.soc){S.soc.f.loopz=Math.max(50,S.soc.f.loopz-Math.round(fl*.4))}
      head='That did not go well';fx='bad';t=`<p>You lost to <b>${esc(last?last.n:'the bracket')}</b> and it wasn't close. Somebody clipped the worst ten seconds before the stream even ended.</p><p><b>-${fmt(fl)} fans</b>. The internet has opinions.</p>`;
      setTimeout(()=>{const ev=EVENTS.find(e=>e.id==='sw_meme');if(ev)fireEvent(ev,{opp:last})},0)}
    else{const fg=Math.round((300+S.fans*.02)*Math.max(1,wins)*mult);add('fans',fg);add('prod',1+wins*2);add('skill',1+wins*2);add('clout',wins);
      head=wins?`Out in the ${RN[wins].toLowerCase()}`:'Out in round 1';t=`<p>${esc(last?last.n:'They')} got you${wins?` after ${wins} win${wins>1?'s':''}`:''}. Chat respected it.</p><p><b>+${fmt(fg)} fans</b>, beats <b>+${1+wins*2}</b>, flow <b>+${1+wins*2}</b>.</p>`}
    await popup({tag:'Song Wars',title:head,text:t,choices:['Continue'],sfx:fx});render();save()})};

// the internet talking about your worst ten seconds
EVENTS.push({id:'sw_meme',w:0,c:()=>false,t:'The clip is everywhere',
 x:(s,c)=>`<p>Your Song Wars moment is a meme now. People are putting it over sad violin music. A meme page captioned it <i>"when the beat is random but your talent is too"</i>.</p>${c&&c.opp?`<p>${esc(c.opp.n)} reposted it with a crying-laughing emoji.</p>`:''}`,
 ch:[['Laugh it off',s=>{add('rep',2);add('clout',2);add('mood',3);return 'You posted it yourself with "my worst performance, and I\'d do it again." People respected that a lot.'}],
     ['Ask for a rematch on stream',s=>{if(S.cd)S.cd.songwars=S.months;add('hype',6);return 'Recordboymax: "Say less. You\'re in the next one." Chat is already making predictions.'}],
     ['Delete everything and go quiet',s=>{add('hype',4);add('mood',-4);add('clout',-2);return 'You went dark for a week. The meme kept going without you.'}]]});
})();
