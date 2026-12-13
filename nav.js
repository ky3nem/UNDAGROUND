// UNDAGROUND v9.1 · easier menus. Works on every menu without touching how they're built:
//  - jump chips at the top of any menu with 3+ sections (tap to scroll there)
//  - a search box on long menus that filters rows as you type
//  - a back button to the tab you came from when you're in a sub-menu
//  - the open tab is marked in the dock, Escape closes a menu
(()=>{
const TT={studio:'Studio',career:'Career',social:'Social',people:'People',life:'Life',money:'Money'};
const body=document.getElementById('shBody'),sheet=document.getElementById('sheet'),title=document.getElementById('shTitle'),hd=title.parentElement;
let tab=null,busy=false;
const mark=()=>document.querySelectorAll('.dock [data-tab]').forEach(b=>b.classList.toggle('cur',!!tab&&b.dataset.tab===tab&&sheet.classList.contains('on')));
document.querySelectorAll('.dock [data-tab]').forEach(b=>b.addEventListener('click',()=>{if(window.S)tab=b.dataset.tab},true));
new MutationObserver(()=>{if(!sheet.classList.contains('on'))tab=null;mark()}).observe(sheet,{attributes:true,attributeFilter:['class']});
const back=document.createElement('button');back.id='shBack';back.type='button';back.className='ghost shBack';back.style.display='none';hd.insertBefore(back,title);
back.onclick=()=>{if(tab&&window.TABS&&TABS[tab]){AU.play&&AU.play('tab');TABS[tab]()}};
const clean=t=>t.replace(/^✱\s*/,'').trim();
function decorate(){if(busy)return;busy=true;try{
  const t=title.textContent,root=tab&&TT[tab]===t;back.style.display=tab&&!root?'':'none';if(tab)back.textContent='‹ '+TT[tab];
  const rows=[...body.querySelectorAll('.rw')];rows.forEach((r,i)=>r.style.setProperty('--i',Math.min(i,16)));
  if(body.querySelector('.shJump'))return;
  const secs=[...body.querySelectorAll('.shSec')],long=rows.length>=12;if(secs.length<3&&!long)return;
  const bar=document.createElement('div');bar.className='shJump';
  bar.innerHTML=(long?`<input type="search" class="shFind" placeholder="Search ${t.toLowerCase()}…" aria-label="Search this menu">`:'')+(secs.length>=3?`<div class="shChips">${secs.map((s,i)=>`<button type="button" data-j="${i}">${clean(s.textContent)}</button>`).join('')}</div>`:'');
  body.insertBefore(bar,body.firstChild);
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;e.stopPropagation();const s=secs[+b.dataset.j];if(!s)return;AU.play&&AU.play('click');
    bar.querySelectorAll('[data-j]').forEach(x=>x.classList.toggle('on',x===b));body.scrollTo({top:s.offsetTop-bar.offsetHeight-4,behavior:'smooth'})});
  const f=bar.querySelector('.shFind');if(f)f.addEventListener('input',()=>{const q=f.value.trim().toLowerCase();
    rows.forEach(r=>{r.style.display=!q||r.textContent.toLowerCase().includes(q)?'':'none'});
    // hide section headers with nothing left under them
    secs.forEach(s=>{let n=s.nextElementSibling,any=false;while(n&&!n.classList.contains('shSec')){if(n.classList.contains('rw')&&n.style.display!=='none'){any=true;break}n=n.nextElementSibling}s.style.display=!q||any?'':'none'})});
 }finally{busy=false}}
new MutationObserver(()=>decorate()).observe(body,{childList:true});
new MutationObserver(()=>decorate()).observe(title,{childList:true,characterData:true,subtree:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('on')&&!document.getElementById('pop').classList.contains('on')&&!document.querySelector('.rbx')){e.preventDefault();AU.play&&AU.play('close');sheet.classList.remove('on')}});
})();
