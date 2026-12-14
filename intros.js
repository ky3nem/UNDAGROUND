// UNDAGROUND · INTROS — replay any character's intro cinematic from the Menu, any time during a run.
// Everyone you can run into is on the list. Secret characters stay "???" until you've met them once
// (in this run or any earlier one: the game remembers which intros you've seen on this device).
(()=>{
const KEY='undaground.introsSeen';
const seen=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}};
const mark=id=>{const s=seen();if(s[id])return;s[id]=1;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BS=()=>window.BOSSES||{},FR=()=>window.FRIENDS||{};
const bMet=id=>!!(S&&S.bosses&&S.bosses[id]&&S.bosses[id].met);
const fMet=id=>!!(S&&S.friends&&S.friends[id]&&S.friends[id].met);

// the list: {k: key, n: name, d: line under it, c: cinematic, sec: hidden until met, met: met in this run}
function list(){const B=BS(),F=FR(),out=[],ids=Object.keys(B);
  const boss=id=>({k:id,n:B[id].n,d:`${B[id].tier} · ${B[id].crew}`,c:id+'_intro',sec:!!B[id].secret,met:()=>bMet(id)});
  out.push({g:'Boss ladder'});ids.filter(i=>!B[i].secret&&!B[i].nem).forEach(i=>out.push(boss(i)));
  out.push({k:'ben',n:'Ben Boatson',d:'Final boss · BLACK POPPY',c:'ben_intro',met:()=>!!(S&&S.boss&&S.boss.met)});
  const nem=ids.filter(i=>B[i].nem);if(nem.length){out.push({g:'Nemesis'});nem.forEach(i=>out.push(boss(i)));if(CINE.fuze_live&&B.fuze)out.push({k:'fuzelive',n:'shortfuze · live',d:'One of his live rants about you',c:'fuze_live',met:()=>bMet('fuze')})}
  out.push({g:'Special friends'});
  Object.keys(F).forEach(id=>{const C=F[id];if(id==='smudgo'&&CINE.smudgo_intro)out.push({k:'smudgo_intro',n:'Smudgo · his intro',d:'The sound, the thumbs down, the whole thing',c:'smudgo_intro',met:()=>fMet('smudgo')});
    if(CINE[id+'_meet'])out.push({k:id,n:C.n,d:C.tag||C.role||'Special friend',c:id+'_meet',sec:!!C.secret,met:()=>fMet(id)})});
  out.push({g:'People'});
  out.push({k:'tre',n:'Tre',d:'Your day one',c:'tre',met:()=>true});
  if(CINE.cherry)out.push({k:'cherry',n:'Cherry Vendetta',d:'Pink pigtails in the strobe light',c:'cherry',met:()=>!!(S&&S.rel&&S.rel.cherry)});
  if(CINE.bruck_live)out.push({k:'bruck',n:'bruckpickemup',d:'The streamer who raids your live',c:'bruck_live',sec:true,met:()=>!!(S&&S.bruck&&S.bruck.met)});
  const sb=ids.filter(i=>B[i].secret);if(sb.length){out.push({g:'Secret bosses'});sb.forEach(i=>out.push(boss(i)))}
  return out.filter(x=>x.g||CINE[x.c])}

const open=x=>!x.sec||seen()[x.k]||x.met();
// remember an intro whenever it plays for real, so secret ones stay open in later runs
setTimeout(()=>{list().forEach(x=>{if(!x.c||!CINE[x.c]||CINE[x.c].__intro)return;const f=CINE[x.c],w=(s,c)=>{mark(x.k);return f(s,c)};w.__intro=1;CINE[x.c]=w})},0);

function openIntros(){const L=list();L.forEach(x=>{if(!x.g&&x.sec&&x.met())mark(x.k)});
  const n=L.filter(x=>!x.g&&open(x)).length,tot=L.filter(x=>!x.g).length;
  openSheet('Intros',`<p class="desc" style="margin:10px 18px">Watch anyone's intro again, any time. ${n} of ${tot} open. Secret characters open up once you've met them.</p>`+
    L.map((x,i)=>x.g?`<div class="shSec">${x.g}</div>`:open(x)?`<button class="rw" data-intro="${i}"><span><b>${esc(x.n)}</b><small>${esc(x.d)}</small></span><span class="cost">▶</span></button>`:`<div class="rw" style="cursor:default;opacity:.55"><span><b>???</b><small>Secret · meet them first</small></span><span class="cost">🔒</span></div>`).join(''),
    b=>{b.onclick=e=>{const el=e.target.closest('[data-intro]');if(!el)return;const x=L[+el.dataset.intro];if(!x||!open(x))return;AU.play('click');closeSheet();
      enqueue(async()=>{const o=S.opts.cine;S.opts.cine=true;try{await runCine(x.c,{})}catch(er){console.error(er)}finally{S.opts.cine=o}openIntros()})}})}
window.openIntros=openIntros;
// the Menu row
window.introRow=()=>`<button class="rw" data-a="intros"><span><b>Intros</b><small>Replay any character's intro</small></span><span class="cost">▶</span></button>`;
})();
