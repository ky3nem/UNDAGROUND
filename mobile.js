// UNDAGROUND v11.8 · iPhone polish: keyboard, zoom, sound after a call or a locked screen, and a full-screen hint
(()=>{
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const APP=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
const root=document.documentElement;if(IOS)root.classList.add('ios');if(APP)root.classList.add('app');
const typing=e=>e&&(e.tagName==='TEXTAREA'||(e.tagName==='INPUT'&&!/^(range|checkbox|radio|button|submit)$/.test(e.type)));

// iOS ignores user-scalable=no: stop pinch zoom here (double-tap zoom is off in the CSS)
for(const t of ['gesturestart','gesturechange'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});

// typing: no autocorrect on made-up rap names, Done closes the keyboard, and open menus stay in the space above it
const prep=e=>{const el=e.target;if(!typing(el)||el._mp)return;el._mp=1;for(const a of ['autocomplete','autocorrect'])el.setAttribute(a,'off');el.spellcheck=false;if(el.tagName==='INPUT')el.enterKeyHint='done'};
document.addEventListener('touchstart',prep,{capture:true,passive:true});document.addEventListener('focusin',prep,true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&typing(e.target))e.target.blur()});
const vv=window.visualViewport;let kbOn=false;
if(vv&&matchMedia('(pointer:coarse)').matches){
  const fit=()=>{const on=typing(document.activeElement)&&vv.scale<1.05&&root.clientHeight-vv.height>120;
    if(on){root.style.setProperty('--vvh',Math.round(vv.height)+'px');root.style.setProperty('--vvt',Math.round(vv.offsetTop)+'px')}
    if(on!==kbOn){kbOn=on;root.classList.toggle('kb',on);const el=document.activeElement;if(on&&typing(el))requestAnimationFrame(()=>el.scrollIntoView({block:'nearest'}));if(!on)scrollTo(0,0)}};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);document.addEventListener('focusout',()=>setTimeout(()=>{fit();if(!typing(document.activeElement))scrollTo(0,0)},60))}

// iOS parks the sound after a call, Siri or a locked screen: pick it back up on the next tap
const wake=()=>{if(typeof AU!=='undefined'&&AU.wake)AU.wake()};
for(const t of ['touchend','click'])document.addEventListener(t,wake,{capture:true,passive:true});
// put the game away: the music stops. Come back: it carries on (boss battles pause themselves)
let mine=false;document.addEventListener('visibilitychange',()=>{if(typeof AU==='undefined'||window.BT_ON){mine=false;return}
  if(document.hidden){if(!AU.held){mine=true;AU.hold(true)}}else if(mine){mine=false;AU.hold(false)}});

// Safari on iPhone: how to play full screen (only on the version that can be installed)
if(IOS&&!APP&&document.querySelector('link[rel=manifest]')){const m=document.querySelector('#title .menu');if(m){
  const b=document.createElement('button');b.id='mFull';b.className='mBtn small';b.textContent='Play full screen';m.appendChild(b);
  const d=document.createElement('div');d.className='fsHow';d.innerHTML='<div role="dialog" aria-label="Play full screen"><h3 class="bl">Play full screen</h3><ol><li>Tap <b>Share</b> <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg> in Safari.</li><li>Pick <b>Add to Home Screen</b>.</li><li>Open UNDAGROUND from your Home Screen.</li></ol><p>That version keeps its own save, so a life you started here stays here.</p><button type="button" class="cta">Got it</button></div>';
  document.getElementById('app').appendChild(d);
  b.onclick=()=>{AU.play('click');d.classList.add('on')};d.onclick=e=>{if(e.target===d||e.target.closest('.cta'))d.classList.remove('on')}}}
if(APP&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});

// the 4.5 MB of theme music comes in after the game is ready to play
const s=document.createElement('script');s.src='themes.js';s.async=true;s.onload=s.onerror=()=>window.BGMGO&&BGMGO();
if(window.BGMS)window.BGMGO&&BGMGO();else document.body.appendChild(s);
})();
