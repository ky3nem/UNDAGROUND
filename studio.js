// UNDAGROUND v9.0 · the studio, rebuilt for phones. Three short steps instead of the old playhead game:
//  1. WRITE: finish each bar with the word that rhymes (a timer, three big buttons)
//  2. RECORD: hold the pad to push your voice up, let go to pull it back, keep it in the moving band
//  3. MIX: drag four faders; each one glows hotter as you get close to the sweet spot
// Beat sessions (mode 'beat') swap step 1 for a drum pattern you copy from memory.
// Same contract as before: studioSession(title,{words,bars,bpm,mode}) resolves to a score from 0 to 1.
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// [first bar, second bar with a blank, the rhyme, the near miss, the word that doesn't rhyme]
const CPL=[
 ['Mama said be patient, I was moving too fast','Now I\'m in the booth tryna make this one ___','last','lap','early'],
 ['Pulled up to the function, ice dripping like rain','Everybody looking at the glow on my ___','chain','name','jacket'],
 ['Late nights in the studio, ain\'t seen the sun','Ran it back a hundred times until the verse was ___','done','gone','finished'],
 ['Started with a laptop and a cracked mic','Now they play it at the party every single ___','night','life','Tuesday'],
 ['Opps in my comments, they be typing all day','Never see \'em outside, they don\'t know the ___','way','place','address'],
 ['Diamonds on my neck and they colder than snow','Sold out every city so they adding a ___','show','road','concert'],
 ['Everybody switching when the money get tight','Only real ones left when I look to my ___','right','side','phone'],
 ['Hit the stage running and the crowd went wild','Mama in the front row like I\'m still her ___','child','smile','baby'],
 ['Grew up with nothing but a pen and a pad','Now I\'m buying everything I never ___','had','have','owned'],
 ['Ride through the city with the windows down','Every block I pass, they know I run the ___','town','ground','city'],
 ['Haters keep talking but I don\'t hear a thing','Hook so catchy that the whole room ___','sing','scream','dance'],
 ['Started off broke, now I\'m counting it up','Pour it to the top, they can\'t fill up my ___','cup','mug','glass'],
 ['Underground legend, they been sleeping on me','Now I wake up every morning to a brand new ___','fee','feed','payment'],
 ['Told \'em I was coming, they ain\'t take it for real','Now they hit my phone every day for a ___','deal','feel','contract'],
 ['Basement full of smoke and a beat on loop','Me and all my day ones, it\'s the same old ___','group','crew','people'],
 ['Out of town show and the van broke down','Still made it to the stage, still the talk of the ___','town','sound','venue']];
const ROWS=[['KICK','k'],['SNARE','s'],['HAT','h'],['808','b']];
const PATS=[['10000010','00001000','10101010','10000001'],['10010000','00001001','11101110','10010000'],['10000100','00001000','10111011','10000110'],['10100000','00001010','10101011','10000010'],['10000010','00001000','11111111','10000000']];

window.studioSession=(title,opt)=>new Promise(res=>{
  opt=opt||{};const beat=opt.mode==='beat',sk=clamp((S&&S.skill)||30,0,100),N=opt.bars&&opt.bars<=3?2:3,bpm=clamp(opt.bpm||(beat?140:132),110,150),B=60/bpm;
  const hook=(opt.words||'').trim();
  const el=document.createElement('div');el.className='rbx stx';
  el.innerHTML=`<div class="rbHd"><b>${esc(title||'Studio session')}</b></div>
   <div class="stSteps" id="stSteps">${(beat?['PATTERN','RIDE','MIX']:['WRITE','RECORD','MIX']).map((s,i)=>`<span data-i="${i}">${i+1} · ${s}</span>`).join('')}</div>
   <div class="rbRd" id="stRd"></div><div class="rbLine" id="stLine"></div>
   <div class="stTime"><i id="stTimeI"></i></div>
   <div class="rbArea" id="stArea"></div>
   <div class="rbFoot"><span id="stHint"></span><button type="button" class="rbQuit" id="stQuit">Scrap it</button></div>`;
  document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));
  const Q=s=>el.querySelector(s),rd=Q('#stRd'),line=Q('#stLine'),area=Q('#stArea'),hint=Q('#stHint'),timeI=Q('#stTimeI');
  const prev=AU.mode;AU.music(null);
  let done=false,keyH=null,upH=null;const sc={a:0,b:0,c:0},bars=[];
  const key=e=>{if(keyH)keyH(e)},keyUp=e=>{if(upH)upH(e)};document.addEventListener('keydown',key);document.addEventListener('keyup',keyUp);
  const step=i=>el.querySelectorAll('#stSteps span').forEach((s,j)=>s.className=j<i?'ok':j===i?'on':'');
  const timer=(sec,onEnd)=>{const t0=performance.now();let raf=0,stop=false;const f=()=>{if(stop||done)return;const u=(performance.now()-t0)/1000/sec;timeI.style.width=Math.max(0,100-u*100)+'%';timeI.className=u>.75?'hot':'';if(u>=1){onEnd();return}raf=requestAnimationFrame(f)};f();return{stop:()=>{stop=true;cancelAnimationFrame(raf)},left:()=>Math.max(0,1-(performance.now()-t0)/1000/sec)}};
  const close=v=>{if(done)return;done=true;document.removeEventListener('keydown',key);document.removeEventListener('keyup',keyUp);el.classList.remove('on');setTimeout(()=>el.remove(),250);if(prev)AU.music(prev);else AU.home();res(clamp(v,0,1))};
  Q('#stQuit').onclick=()=>{AU.play('bad');close(.1)};

  // ---- 1a. WRITE: pick the word that lands the bar
  const write=async()=>{step(0);let tot=0;const pool=shuf(CPL).slice(0,N);
    for(let i=0;i<N&&!done;i++){const [a,b,p,s,x]=pool[i];rd.textContent=`BAR ${i+1} / ${N} · FINISH IT`;
      line.className='rbLine stW';line.innerHTML=`<small>${esc(a)}</small>${esc(b).replace('___','<u>____</u>')}`;hint.textContent='Pick the word that rhymes. Faster is better.';
      const opts=shuf([[p,1],[s,.55],[x,.12]]);area.innerHTML=`<div class="rbCards stOpts" style="display:grid">${opts.map((o,j)=>`<button type="button" data-j="${j}"><small>${j+1}</small>${esc(o[0])}</button>`).join('')}</div>`;
      const got=await new Promise(r=>{const T=timer(7.5-Math.min(2,sk/60),()=>r({v:0,w:'…',late:1}));
        const pick=j=>{const o=opts[j];if(!o)return;T.stop();r({v:o[1]*(o[1]===1?.85+.15*T.left()*1.4:1),w:o[0],j})};
        area.querySelector('.stOpts').onclick=e=>{const bt=e.target.closest('button');if(bt)pick(+bt.dataset.j)};keyH=e=>{if(/^[123]$/.test(e.key))pick(+e.key-1)}});
      keyH=null;if(done)return;const v=Math.min(1,got.v);tot+=v;bars.push(a,b.replace('___',got.w));
      const bt=got.j!=null&&area.querySelectorAll('.stOpts button')[got.j];if(bt)bt.classList.add(v>.8?'good':v>.4?'meh':'bad');
      line.innerHTML=`<small>${esc(a)}</small>${esc(b.replace('___',got.w))}`;
      AU.play(v>.8?'good':v>.4?'click':'bad');if(v>.8&&AU.ad)AU.ad(pk(['yeah','what','ayy']));await sleep(650)}
    sc.a=tot/N};

  // ---- 1b. PATTERN: copy the drum pattern from memory
  const pattern=async()=>{step(0);const P=pk(PATS),want=P.map(r=>r.split('').map(Number)),cnt=want.flat().filter(Boolean).length,mine=ROWS.map(()=>Array(8).fill(0));let peeks=2,show=true;
    rd.textContent='COPY THE PATTERN';line.className='rbLine';line.innerHTML='<small>Memorize it</small>3';hint.textContent='Tap the squares to rebuild it. Peek if you blank (costs a little).';
    area.innerHTML=`<div class="stGrid" id="stGrid">${ROWS.map((r,i)=>`<b>${r[0]}</b>`+want[i].map((w,j)=>`<button type="button" data-r="${i}" data-c="${j}" class="${j%4===0?'bt':''}"></button>`).join('')).join('')}</div>
      <div class="stRow"><button type="button" class="ghost" id="stPeek">Peek (${peeks})</button><button type="button" class="cta" id="stDone">Done</button></div>`;
    const cells=[...area.querySelectorAll('#stGrid button')],paint=()=>cells.forEach(c=>{const r=+c.dataset.r,k=+c.dataset.c;c.classList.toggle('on',!!mine[r][k]);c.classList.toggle('ghost',show&&!!want[r][k])});
    const play=(m,reps)=>{for(let rep=0;rep<reps;rep++)for(let k=0;k<8;k++)ROWS.forEach(([_,d],r)=>{if(m[r][k])AU.drumAt&&AU.drumAt(d,.1+(rep*8+k)*B/2,d==='b'?30:undefined)})};
    paint();play(want,2);for(let n=3;n>0&&!done;n--){line.innerHTML=`<small>Memorize it</small>${n}`;await sleep(900)}if(done)return;show=false;paint();line.innerHTML='<small>Your turn</small>Rebuild it';
    let peekPen=0;
    await new Promise(r=>{const T=timer(16,r);
      area.querySelector('#stGrid').onclick=e=>{const c=e.target.closest('button');if(!c)return;const i=+c.dataset.r,k=+c.dataset.c;mine[i][k]^=1;if(mine[i][k]&&AU.drumAt)AU.drumAt(ROWS[i][1],0,ROWS[i][1]==='b'?30:undefined);else AU.play('click');paint()};
      Q('#stPeek').onclick=()=>{if(!peeks)return;peeks--;peekPen+=.06;Q('#stPeek').textContent=`Peek (${peeks})`;show=true;paint();setTimeout(()=>{show=false;paint()},900)};
      Q('#stDone').onclick=()=>{T.stop();r()};keyH=e=>{if(e.key==='Enter'){T.stop();r()}}});
    keyH=null;if(done)return;let hit=0,extra=0;want.forEach((row,i)=>row.forEach((w,k)=>{if(w&&mine[i][k])hit++;if(!w&&mine[i][k])extra++}));
    sc.a=clamp((hit-extra*.5)/cnt-peekPen,0,1);show=true;paint();play(mine,1);line.innerHTML=`<small>${hit}/${cnt} hits${extra?` · ${extra} extra`:''}</small>${sc.a>.8?'Locked in':sc.a>.5?'Close enough':'That\'s a different beat'}`;
    AU.play(sc.a>.6?'good':'bad');await sleep(1300)};

  // ---- 2. RECORD (or RIDE the filter): hold to push the level up, let go to pull it down, stay in the band
  const ride=async()=>{step(1);const dur=8,wid=.2+sk/900;let lv=.3,hold=false,acc=0,n=0,raf=0;
    rd.textContent=beat?'RIDE THE FILTER':'RECORD THE TAKE';hint.textContent=beat?'Keep the sweep inside the band.':'Hold to push your voice up, let go to bring it down. Stay in the band.';
    const lyr=beat?['the sample breathes','open it up','close it down','let it ride']:[...bars,...(hook?[hook.toUpperCase()]:[])];
    line.className='rbLine stK';line.innerHTML=`<small>${beat?'Filter':'Verse'}</small><span id="stLyr">${esc(lyr[0]||'')}</span>`;
    area.innerHTML=`<div class="stRec" id="stRec"><div class="stMeter"><i class="band" id="stBand"></i><i class="lv" id="stLv"></i></div><div class="stPad"><b id="stRecL">HOLD</b><small id="stRecP">0%</small></div></div>`;
    const pad=Q('#stRec'),band=Q('#stBand'),lvI=Q('#stLv'),pct=Q('#stRecP'),lab=Q('#stRecL'),lyrEl=Q('#stLyr');
    const dn=e=>{e.preventDefault();hold=true;pad.classList.add('hold')},up=()=>{hold=false;pad.classList.remove('hold')};
    pad.addEventListener('pointerdown',dn);pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);pad.addEventListener('pointerleave',up);
    keyH=e=>{if(e.code==='Space'||e.key==='Enter'){e.preventDefault();hold=true;pad.classList.add('hold')}};upH=e=>{if(e.code==='Space'||e.key==='Enter')up()};
    // the beat under the take
    const bb=Math.ceil(dur/(4*B))+1;for(let b=0;b<bb;b++){const t=.15+b*4*B;AU.drumAt('k',t);AU.drumAt('k',t+2.5*B);AU.drumAt('s',t+B);AU.drumAt('s',t+3*B);for(let k=0;k<8;k++)AU.drumAt('h',t+k*B/2);AU.drumAt('b',t,b%2?27:30);if(AU.drumAt&&b%2===0)AU.drumAt('p',t,[54,57,61])}
    lab.textContent='3';await sleep(500);lab.textContent='2';await sleep(500);lab.textContent='1';await sleep(500);if(done)return;lab.textContent=beat?'RIDE':'REC';pad.classList.add('live');
    const t0=performance.now();let last=t0;
    await new Promise(r=>{const T=timer(dur,()=>{cancelAnimationFrame(raf);r()});
      const f=now=>{if(done){T.stop();return r()}const dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;
        lv=clamp(lv+(hold?.78:-.62)*dt+Math.sin(t*7.3)*.09*dt+Math.sin(t*2.1+1)*.12*dt,0,1);
        const c=clamp(.5+.24*Math.sin(t*.85)+.1*Math.sin(t*2.2+.5),wid/2+.03,1-wid/2-.03),d=Math.max(0,Math.abs(lv-c)-wid/2),v=d===0?1:Math.max(0,1-d/.12);
        acc+=v*dt;n+=dt;band.style.bottom=((c-wid/2)*100)+'%';band.style.height=(wid*100)+'%';lvI.style.height=(lv*100)+'%';lvI.className='lv '+(v>.95?'in':v>.4?'near':'out');
        pct.textContent=Math.round(acc/Math.max(n,.01)*100)+'%';const li=Math.min(lyr.length-1,Math.floor(t/dur*lyr.length));if(lyrEl&&lyr[li]&&lyrEl.textContent!==lyr[li])lyrEl.textContent=lyr[li];
        raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)});
    keyH=upH=null;pad.classList.remove('live','hold');if(done)return;sc.b=clamp(acc/Math.max(n,.01)*1.05,0,1);
    line.innerHTML=`<small>${beat?'Filter ride':'Take'} · ${Math.round(sc.b*100)}% in the pocket</small>${sc.b>.8?'One take':sc.b>.55?'Usable':'Rough take'}`;AU.play(sc.b>.6?'good':'bad');await sleep(1100)};

  // ---- 3. MIX: drag each fader, it glows hotter as you get close
  const mix=async()=>{step(2);const F=beat?['KICK','808','HATS','SWING']:['VOCAL','808','HATS','REVERB'],tg=F.map(()=>.15+Math.random()*.7),v=F.map(()=>.5);
    rd.textContent='MIX IT DOWN';hint.textContent='Drag each fader. The light gets brighter as you get close.';line.className='rbLine';line.innerHTML='<small>Vibe</small><span id="stVibe">0%</span>';
    area.innerHTML=`<div class="stMix">${F.map((f,i)=>`<div class="stF" data-i="${i}"><b>${f}</b><div class="stTr"><i class="glow"></i><i class="knob"></i></div><s></s></div>`).join('')}</div><div class="stRow"><button type="button" class="cta" id="stBounce">Bounce it</button></div>`;
    const fs=[...area.querySelectorAll('.stF')],cl=i=>Math.max(0,1-Math.abs(v[i]-tg[i])/.32),vibeEl=Q('#stVibe');
    const paint=()=>{fs.forEach((f,i)=>{const c=cl(i);f.querySelector('.knob').style.left=(v[i]*100)+'%';f.querySelector('.glow').style.opacity=(.08+c*c*.92).toFixed(2);f.querySelector('s').textContent=c>.9?'✓':'';f.classList.toggle('ok',c>.9)});vibeEl.textContent=Math.round(F.reduce((a,_,i)=>a+cl(i),0)/F.length*100)+'%'};
    fs.forEach((f,i)=>{const tr=f.querySelector('.stTr');const set=e=>{const R=tr.getBoundingClientRect();v[i]=clamp((e.clientX-R.left)/R.width,0,1);paint()};
      tr.addEventListener('pointerdown',e=>{e.preventDefault();tr.setPointerCapture&&tr.setPointerCapture(e.pointerId);tr._d=1;set(e);AU.play('click')});
      tr.addEventListener('pointermove',e=>{if(tr._d)set(e)});const st=()=>{tr._d=0};tr.addEventListener('pointerup',st);tr.addEventListener('pointercancel',st)});
    paint();
    await new Promise(r=>{const T=timer(14,r);Q('#stBounce').onclick=()=>{T.stop();r()};keyH=e=>{if(e.key==='Enter'){T.stop();r()}}});
    keyH=null;if(done)return;sc.c=F.reduce((a,_,i)=>a+cl(i),0)/F.length;fs.forEach((f,i)=>{const m=document.createElement('i');m.className='tgt';m.style.left=(tg[i]*100)+'%';f.querySelector('.stTr').appendChild(m)});AU.play('riser');await sleep(900)};

  // ---- the result
  const result=async()=>{step(3);const acc=clamp(sc.a*.42+sc.b*.34+sc.c*.24,0,1),g=acc>.88?'S':acc>.74?'A':acc>.58?'B':acc>.4?'C':'D';
    rd.textContent=g==='S'||g==='A'?'TAKE LOCKED':'TAKE DONE';hint.textContent='';timeI.style.width='0';
    const best=bars.length?bars[bars.length-1]:'';line.className='rbLine fin';line.innerHTML=`<small>${beat?'Beat':'Song'} grade</small>${g}`;
    area.innerHTML=`<div class="stRes"><p><span>${beat?'Pattern':'Bars'}</span><b>${Math.round(sc.a*100)}%</b></p><p><span>${beat?'Ride':'Take'}</span><b>${Math.round(sc.b*100)}%</b></p><p><span>Mix</span><b>${Math.round(sc.c*100)}%</b></p>${best?`<blockquote>"${esc(best)}"</blockquote>`:''}</div><div class="stRow"><button type="button" class="cta" id="stCont">Continue</button></div>`;
    AU.play(acc>.62?'good':'bad');if(acc>.78&&AU.ad)AU.ad('yeah');
    await new Promise(r=>{Q('#stCont').onclick=r;keyH=e=>{if(e.key==='Enter'||e.code==='Space'){e.preventDefault();r()}}});close(acc)};

  (async()=>{AU.play('riser');if(beat)await pattern();else await write();if(done)return;await ride();if(done)return;await mix();if(done)return;await result()})();
});
})();
