// UNDAGROUND — game logic
'use strict';
{
const $=s=>document.querySelector(s);
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const SAVE='undaground.save.v1';
const cleanTxt=(v,n)=>String(v||'').replace(/[<>&"'`\\]/g,'').trim().slice(0,n||26);
let CR=null,crTab='identity',wardrobe=false,collect=null;

// ---------- globals used by data.js ----------
Object.assign(window,{
  rnd:(a,b)=>a+Math.random()*(b-a),
  ri:(a,b)=>Math.floor(a+Math.random()*(b-a+1)),
  pick:a=>a[Math.floor(Math.random()*a.length)],
  chance:p=>Math.random()<p,
  clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  fmt:n=>{n=Math.round(n||0);const a=Math.abs(n);return (n<0?'-':'')+(a>=1e6?(a/1e6).toFixed(a>=1e7?0:1)+'M':a>=1e3?(a/1e3).toFixed(a>=1e4?0:1)+'K':''+a)},
});
window.usd=n=>(n<0?'-$':'$')+fmt(Math.abs(n));
window.S=null;
const STATK=['health','mood','skill','prod','rep','clout','hype','heat'];
window.add=(k,n)=>{n=Math.round(n);if(STATK.includes(k))S[k]=clamp(S[k]+n,0,100);else S[k]=Math.max(0,(S[k]||0)+n)};
window.rel=id=>S.rel[id]?S.rel[id].r:0;
window.relAdd=(id,n)=>{if(S.rel[id])S.rel[id].r=clamp(S.rel[id].r+n,-100,100)};
window.vault=()=>S.songs.filter(g=>g.rel==null&&!g.gone);
window.released=()=>S.songs.filter(g=>g.rel!=null&&!g.gone);
window.bestSong=()=>released().slice().sort((a,b)=>b.st-a.st)[0];
window.sinceRelease=()=>{const r=S.songs.filter(g=>g.rel!=null);return r.length?S.months-Math.max(...r.map(g=>g.rel)):99};
window.GN=id=>(GENRES.find(g=>g[0]===id)||GENRES[0])[1];
window.unlockedProducers=()=>PRODUCERS.filter(p=>p.need===-1?S.rel.vanta&&S.label&&S.label.type==='collective':S.fans>=p.need);
window.drip=(L)=>{L=L||S.look;let d=12;for(const k in STY)d+=(STY[k][L[k]]||0);d+=Object.keys(L.des||{}).length*6;if(L.hairTip&&L.hairTip!=='none')d+=2;if(S&&S.cars)d+=S.cars.length*2;if(S&&S.jewels)d+=S.jewels.length*2;if(S&&S.staff&&S.staff.stylist)d+=10;return clamp(Math.round(d),0,100)};
window.ach=id=>{if(!S||S.ach.includes(id))return;S.ach.push(id);toast(ACH[id],'Achievement unlocked','ach');AU.play('good')};
window.cine=(name,c)=>{if(collect)collect.push([name,c]);else enqueue(()=>runCine(name,c))};
window.makeSong=(o)=>{o=o||{};const g={id:S.sid++,t:o.t||songName(),g:o.g||S.genre,q:Math.round(o.q!=null?o.q:songQ(o.pq||S.prod)),p:o.p||'self',feat:o.feat||null,rel:null,st:0,mst:0,boost:1,snip:false,leaked:false,made:S.months};S.songs.push(g);return g};
window.releaseSong=(g,silent)=>{g.rel=S.months;g.boost=Math.max(g.boost,1)+1+S.hype/45+(g.snip?1:0)-(g.leaked?.4:0);S.hype=S.hype*.7;ach('first_drop');if(!silent){log(`Dropped "${g.t}".`,'good')}};
window.leakIt=(n,msg)=>{const v=vault().filter(g=>!g.leaked).slice(0,n);v.forEach(g=>{g.leaked=true});if(v.length){add('hype',8);add('mood',-8);ach('leak');cine('leak',{n:v.length})}return msg||`${v.length} songs leaked.`};
window.makeProject=(t,songs,type)=>{const p={t:cleanTxt(t,30)||pick(PROJW),songs:songs.map(g=>g.id),type:type||(songs.length>=8?'album':'tape'),m:null,cover:null,q:Math.round(songs.reduce((a,g)=>a+g.q,0)/Math.max(1,songs.length))};return p};
window.releaseProject=(p,fromEvent)=>{
  const songs=S.songs.filter(g=>p.songs.includes(g.id));const kept=p.promise=S.promise&&S.months<=S.promise.m;
  const mult=(p.type==='album'?3:2.2)+S.hype/22+(kept?1:0);
  songs.forEach(g=>{g.rel=S.months;g.boost=Math.max(g.boost,1)+mult*(.6+g.q/150)});
  p.m=S.months;S.projects.push(p);S.promise=null;
  const first=Math.round((S.fans*3+800)*songs.length*Math.pow(p.q/60,2)*mult*.5);
  p.chart=first>6e6?ri(1,3):first>2e6?ri(3,10):first>5e5?ri(10,40):first>1e5?ri(40,120):null;
  add('fans',Math.round(first*.02));add('hype',-S.hype*.8);add('rep',p.q>60?4:0);ach('first_drop');if(p.type==='album')ach('album');
  log(`Released ${p.type==='album'?'the album':'the tape'} <b>${p.t}</b> (${songs.length} songs).${p.chart?` Debuted at #${p.chart}.`:''}`,'big');
  cine('album',{p});
};
window.signMajor=(a,cut)=>{S.money+=a;S.label={n:'Sinner Music Group',type:'major'};S.cut=cut;add('rep',-10);add('clout',10);add('fans',Math.round(S.fans*.3));ach('signed');AU.play('cash');cine('signing',{who:'Sinner Music Group'});return `Signed to a major. ${usd(a)} hit your account. You'll see ${Math.round((1-cut)*100)}% of streams.`};
window.dissTrack=(rid)=>{
  const r=S.rivals.find(x=>x.id===rid);if(!r)return '';
  const g=makeSong({t:pick(['SMOKE','WHO?',`${r.n} FREESTYLE`,'OPEN LETTER','NO SMOKE','RIP',`DEAR ${r.n}`]),q:clamp(S.skill*.9+rnd(-5,15),5,99)});g.diss=r.n;releaseSong(g,true);g.boost+=2.5;
  const me=S.skill*.6+S.rep*.2+S.clout*.2+rnd(-15,15),them=r.sk+rnd(-15,15);
  relAdd(rid,-35);add('heat',6);cine('beef',{r});
  if(me>them){add('fans',Math.max(500,Math.round(r.fans*.08)));add('rep',8);add('clout',10);r.fans=Math.round(r.fans*.9);ach('beef_won');return `"${g.t}" is the talk of the scene. ${r.n}'s comments are full of your fans. You won this one.`}
  add('rep',-6);add('mood',-10);add('fans',Math.round(S.fans*.02));r.fans=Math.round(r.fans*1.1);return `${r.n} answered with something worse. The internet decided you lost.`;
};
window.doMerch=(silent)=>{const g=Math.round(S.fans*rnd(.015,.04)*28*(1+drip()/120)-500);S.money+=g;add('clout',3);ach('merch');AU.play('cash');if(!silent)log(`Merch drop made ${usd(g)}.`,'good');return g};
window.hospital=(msg)=>{S.health=35;const b=Math.min(S.money,3000);S.money-=b;S.flags.hosp=S.months;log(msg||'You ended up in the hospital.','bad');cine('hospital')};

// ---------- helpers ----------
function songName(){let t=pick(SONGW)+pick(SONGSUF);if(Math.random()<.3)t=t.toLowerCase();return t}
function songQ(pq){const stud=(STUDIO.find(x=>x[0]===S.studio)||[0,0,0,0])[3];let q=S.skill*.45+pq*.38+S.mood*.08+stud+rnd(-8,12);if(S.inv.pack>0){q+=8;S.inv.pack--}if(S.inv.phoneRec>0){q-=10;S.inv.phoneRec--}if(window.qBonus)q+=qBonus();return clamp(q,3,99)}
function grade(q){return q>=88?'S':q>=75?'A':q>=60?'B':q>=45?'C':q>=30?'D':'F'}
function tierOf(f){let t=0;TIERS.forEach((x,i)=>{if(f>=x[0])t=i});return t}
function stageName(){return (pick(NAMEP)+pick(NAMEW)+pick(['','','','4ever','666','x','2x','.exe'])).trim()}
function homeScene(){if(S.jail>0)return ['cell',{}];const h=HOMES.find(x=>x[0]===S.home);return [h[3],window.cribKey?{v:S.home,cr:cribKey()}:{v:S.home}]}
function carCol(){const c=S.cars.length?CARS.find(x=>x[0]===S.cars[S.cars.length-1]):null;return c?c[4]:'#0b0b0c'}
function toast(t,sub,cls){const d=document.createElement('div');d.className='toast '+(cls||'');d.innerHTML=(sub?`<small>${sub}</small>`:'')+t;$('#toasts').appendChild(d);setTimeout(()=>d.remove(),3200)}

// ---------- queue: popups & cinematics ----------
const Q=[];let qBusy=false;
function enqueue(fn){Q.push(fn);if(!qBusy)runQ()}
async function runQ(){qBusy=true;while(Q.length){const f=Q.shift();try{await f()}catch(e){console.error(e)}}qBusy=false;if(S&&$('#game').classList.contains('on')){render();save()}}
function popup(o){return new Promise(res=>{
  $('#pop').classList.toggle('rare',!!o.rare);$('#pop').classList.toggle('boss',!!o.boss);$('#popTag').textContent=o.tag||'';$('#popTitle').textContent=o.title||'';$('#popText').innerHTML=o.text||'';
  // a choice is a label, [label, subtitle], or {t, sub, lock}: locked choices show what they need and can't be picked
  const ch=$('#popCh');ch.innerHTML=o.choices.map((c,i)=>c&&c.lock?`<button data-i="${i}" class="lockC" disabled aria-disabled="true">${c.t}<small>${c.sub||'Locked'}</small></button>`:`<button data-i="${i}"${c&&c.ok?' class="reqOk"':''}>${c&&c.t?c.t+(c.sub?`<small>${c.sub}</small>`:''):Array.isArray(c)?c[0]+`<small>${c[1]}</small>`:c}</button>`).join('');
  $('#pop').classList.add('on');AU.play(o.sfx||'notify');
  ch.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;AU.play('click');$('#pop').classList.remove('on');ch.onclick=null;res(+b.dataset.i)};
  setTimeout(()=>{const b=ch.querySelector('button:not([disabled])');b&&b.focus()},50);
})}
function result(title,text,tag,sfx){enqueue(()=>popup({tag:tag||'Result',title,text,choices:['Continue'],sfx:sfx||'notify'}))}
function fireEvent(ev,ctxOverride){
  enqueue(async()=>{
    if(window.onEvent)try{onEvent(ev)}catch(e){}
    const c=ctxOverride||(ev.pre?ev.pre(S):{});
    if(ev.cine)await runCine(typeof ev.cine==='function'?ev.cine(S,c):ev.cine,c);
    const i=await popup({rare:ev.rare,tag:ev.rare?'✶ Rare event ✶':'Event',title:ev.t,text:typeof ev.x==='function'?ev.x(S,c):ev.x,choices:reqChoices(ev.ch,c),sfx:'notify'});
    collect=[];let msg='';try{msg=ev.ch[i][1](S,c)}catch(e){console.error(e)}
    const cs=collect;collect=null;
    render();
    for(const [n,cc] of cs)await runCine(n,cc);
    if(msg){log(`${ev.t}: ${msg}`,ev.rare?'good':'');await popup({rare:ev.rare,tag:ev.rare?'✶ Rare outcome':'Outcome',title:ev.t,text:msg,choices:['Continue'],sfx:'tab'})}
    render();save();
  });
}
// choices can carry a requirement as a third item: {ok:(s,c)=>bool, t:'60 skill'}
function reqChoices(chs,c){
  const out=chs.map(x=>{const r=x[2],lab=Array.isArray(x[0])?x[0][0]:x[0];if(!r||!r.t)return x[0];let ok=true;try{ok=!!r.ok(S,c)}catch(e){}
    return ok?{t:lab,sub:'✓ '+r.t,ok:1}:{t:lab,sub:'Needs '+r.t,lock:1}});
  if(out.every(o=>o&&o.lock))out.forEach(o=>{o.lock=0;o.sub=''});
  return out}
function pickEvent(list){
  const el=list.filter(e=>(!e.once||!S.flags['ev_'+e.id])&&!(S.cd[e.id]>S.months)&&(!e.c||e.c(S)));
  if(!el.length)return null;let tot=el.reduce((a,e)=>a+(e.w||1),0),r=Math.random()*tot;
  for(const e of el){r-=(e.w||1);if(r<=0){S.flags['ev_'+e.id]=1;S.cd[e.id]=S.months+(e.cd||9);return e}}return null;
}

// ---------- cinematics ----------
let skipAll=false,skipShot=null;
function wait(ms){return new Promise(r=>{const t=setTimeout(()=>{skipShot=null;r()},ms);skipShot=()=>{clearTimeout(t);skipShot=null;r()}})}
function typeLine(t){const el=$('#cnSub');clearTimeout(el._t);el.textContent='';if(!t)return;let i=0;const go=()=>{if(i>t.length)return;el.textContent=t.slice(0,i);if(i%3===0)AU.play('type');i++;el._t=setTimeout(go,22)};clearTimeout(el._t);go()}
function card(h){const c=$('#cnCard');if(h){c.innerHTML=h;c.classList.add('on')}else c.classList.remove('on')}
function flash(){const f=$('#cnFlash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
const rp=(P,d)=>[P[0]+d[0],P[1]+d[1],P[2]+d[2]];
const CINE={
  intro:(s)=>({scene:'bedroom',music:'dark',shots:m=>[
    {a:[3,2.6,2.6],b:[1.4,1.7,1.4],la:[0,1.3,-1.5],lb:[0,1.4,-.6],d:4.5,line:`${s.city}. Winter, 2025.`,sfx:'whoosh'},
    {a:[2,1.25,-1.5],b:[1.75,1.15,-1.85],la:[1.35,.95,-2.6],d:3.6,line:'A cracked laptop. A forty-dollar mic. A dream nobody takes seriously.'},
    {a:[0,1.72,.55],b:[0,1.72,.2],la:[0,1.68,-.6],d:3.6,line:'Nobody knows your name. Yet.',sfx:'heart'},
    {a:[0,1.3,3.2],b:[0,1.5,2.2],la:[0,1.3,-.6],d:4.6,card:`<div><h2>${s.stage}</h2><p>chapter one · the underground</p></div>`,sfx:'impact'}]}),
  record:(s,c)=>{const [sc,o]=homeScene();return {scene:sc,opts:o,music:'dark',shots:m=>[
    {a:rp(m.P,[1.4,1.9,1.8]),b:rp(m.P,[.7,1.75,1.1]),la:rp(m.P,[0,1.5,0]),d:3.2,line:'First take. Red light on.',sfx:'whoosh'},
    {a:rp(m.P,[.35,1.7,.55]),b:rp(m.P,[-.2,1.7,.5]),la:rp(m.P,[0,1.68,0]),d:3,line:`"${c.t}" — recorded.`,sfx:'bass'}]}},
  show:(s,c)=>({scene:'stage',opts:{size:c.v.size,screen:s.stage,label:c.v.n},music:'rage',shots:m=>{const H=m.H,k=m.small?.45:m.big?1.5:1;return [
    {a:[0,H+3*k,15*k],b:[0,H+2*k,9*k],la:[0,H+1.4,0],d:3.2,line:c.line1,sfx:'crowd'},
    {a:[2.6*k,H+.3,2.6*k],b:[-2.6*k,H+.3,2.6*k],la:[0,H+1.4,0],d:2.8,line:c.line2,sfx:'bass'},
    {a:[0,H+2.2,-1.6*k],b:[.6,H+2.6,-1],la:[0,1,7*k],d:2.6,line:'',sfx:'crowd',flash:1},
    {a:[.8,H+1.75,1.5],b:[.3,H+1.7,1.05],la:[0,H+1.65,0],d:2.6,line:c.line3}]}}),
  signing:(s,c)=>({scene:'office',opts:{exec:(s.label&&s.label.type==='collective')||/NOCTVRN/.test(c.who||'')?Object.assign({},DEFLOOK,NPC.vanta):undefined},music:'dark',shots:m=>[
    {a:[3.5,2.4,2.5],b:[2.5,1.9,1.4],la:[0,1.2,-1.5],d:3,line:'Corner office. Gold plaques. Cold air conditioning.',sfx:'whoosh'},
    {a:[.5,1.4,-.9],b:[.3,1.15,-1.1],la:[.2,.9,-1.4],d:2.8,line:'One signature.',sfx:'scratch'},
    {a:[1.2,1.7,.8],b:[.9,1.7,.5],la:[.4,1.6,-.3],d:3.4,card:`<div><h2>Signed</h2><p>${c.who}</p></div>`,sfx:'impact'}]}),
  leak:(s,c)=>{const [sc,o]=homeScene();return {scene:sc,opts:o,fx:'glitch',music:null,shots:m=>[
    {a:rp(m.P,[0,1.8,1.6]),b:rp(m.P,[0,1.72,.7]),la:rp(m.P,[0,1.6,0]),d:2.6,line:'Your phone won\'t stop buzzing.',sfx:'glitch'},
    {a:rp(m.P,[-1,2.4,2]),b:rp(m.P,[1,2.4,2]),la:rp(m.P,[0,1.2,0]),d:3,card:`<div><h2>Leaked</h2><p>${c&&c.n>1?c.n+' songs':'your vault'} · on the forums</p></div>`,sfx:'glitch'}]}},
  arrest:(s)=>({scene:'street',opts:{police:true,label:'Traffic stop'},music:null,shots:m=>[
    {a:[5,2.2,7],b:[3,1.7,4.5],la:[0,1.2,0],d:3.2,line:'Red and blue.',sfx:'siren'},
    {a:[.5,1.7,1.1],b:[.25,1.7,.8],la:[0,1.65,0],d:2.8,line:'"Step out of the vehicle."'}]}),
  jail:(s)=>({scene:'cell',music:'dark',shots:m=>[
    {a:[0,2.4,4],b:[0,1.6,2.6],la:[0,1.3,-1.2],d:3.4,card:`<div><h2>Free ${s.stage}</h2><p>${s.jail} months</p></div>`,sfx:'impact'}]}),
  release:(s)=>({scene:'street',opts:{label:'Home'},music:'rage',shots:m=>[
    {a:[0,1.2,8],b:[0,1.5,3.6],la:[0,1.4,0],d:3.6,card:`<div><h2>${s.stage} is home</h2><p>welcome back</p></div>`,sfx:'impact'}]}),
  album:(s,c)=>({scene:'street',opts:{carCol:carCol(),sign:c.p.t,label:'Release night'},music:'dark',shots:m=>[
    {a:[6,5,12],b:[2,2.5,6],la:[0,1.3,0],d:3.6,line:`Midnight. ${c.p.songs.length} songs. No more snippets.`,sfx:'riser'},
    {a:[.9,1.8,1.6],b:[.5,1.7,1.1],la:[0,1.62,0],d:2.6,line:'',sfx:'heart',snap:1},
    {a:[0,1.6,3.4],b:[0,1.6,3],la:[0,1.4,0],d:4.6,cover:1,sfx:'impact'}]}),
  video:(s,c)=>({scene:'street',opts:{carCol:carCol(),sign:c.t,label:'Video shoot'},fx:'red',music:'rage',shots:m=>[
    {a:[-3,.4,5],b:[3,.6,4],la:[0,1.4,0],d:3,line:'Rented smoke machine. Borrowed car. Fisheye lens.',sfx:'whoosh'},
    {a:[0,3.5,2],b:[0,1.6,1.2],la:[0,1.5,0],d:2.8,line:'',sfx:'bass',flash:1},
    {a:[.6,1.7,1],b:[.2,1.7,.8],la:[0,1.65,0],d:3,card:`<div><h2>${c.t}</h2><p>official video</p></div>`,sfx:'impact'}]}),
  fashion:(s)=>({scene:'runway',music:'dark',shots:m=>[
    {a:[0,1.4,11],b:[0,1.7,8],la:[0,1.4,-2],d:3.4,line:'Paris. Fashion week. Every camera turns.',sfx:'flash'},
    {a:[3.5,.8,0],b:[3.5,.8,4],la:[0,1.2,0],lb:[0,1.2,3],d:3,line:'',sfx:'flash',flash:1},
    {a:[0,1.8,10],b:[0,1.8,9],la:[0,1.5,4],d:3.2,card:'<div><h2>Maison Nuit</h2><p>front of the show</p></div>',sfx:'impact'}]}),
  festival:(s)=>({scene:'stage',opts:{size:'big',screen:'RAGEFEST',label:'RAGEFEST main stage'},music:'rage',shots:m=>{const H=m.H;return [
    {a:[-10,H+8,26],b:[0,H+5,18],la:[0,H+2,0],d:3.6,line:'Eighty thousand people. Your name on the screen.',sfx:'crowd'},
    {a:[3,H+.3,3],b:[-3,H+.3,3],la:[0,H+1.4,0],d:2.6,line:'',sfx:'bass',flash:1},
    {a:[0,H+2.5,-2],b:[1,H+3,-1],la:[0,1,12],d:2.6,line:'The pit opens up like the sea.',sfx:'crowd'},
    {a:[0,H+1.8,6],b:[0,H+1.6,3],la:[0,H+1.5,0],d:3,card:'<div><h2>RAGEFEST</h2><p>main stage</p></div>',sfx:'impact'}]}}),
  hospital:(s)=>({scene:'hospital',music:null,shots:m=>[
    {a:[2.5,3,2.5],b:[1.4,2,1],la:[0,.8,-1.2],d:3.4,line:'Fluorescent lights. A beeping machine. Your mom on the phone.',sfx:'heart'},
    {a:[.4,1.6,-1.4],b:[.25,1.3,-1.6],la:[0,.75,-1.9],d:3,line:'Slow down. Your body is telling you something.'}]}),
  death:(s)=>({scene:'hospital',music:null,shots:m=>[
    {a:[2,2.6,2],b:[1,2.2,.8],la:[0,.8,-1.2],d:3.6,line:'',sfx:'flat'},
    {a:[0,4,1],b:[0,5,1],la:[0,.6,-1.2],d:4,card:`<div><h2>RIP ${s.stage}</h2><p>${s.year-s.age+17} – ${s.year}</p></div>`}]}),
  beef:(s,c)=>({scene:'street',opts:{npc:Object.assign({},DEFLOOK,c.r.look),npcZ:1.35,label:'Beef'},music:'dark',shots:m=>[
    {a:[3,1.4,1.4],b:[3,1.4,-.2],la:[0,1.5,1.4],d:3,line:`${c.r.n} wanted smoke.`,sfx:'whoosh',on:()=>G3.pair('p',0,3)},
    {a:[-.5,1.7,-1],b:[-.4,1.7,-.7],la:[0,1.6,2.8],d:2.4,line:'',sfx:'bass',on:()=>{G3.setMode(0,'argue')}},
    {a:[4,1.5,1.4],b:[3,1.5,1.4],la:[0,1.5,1.4],d:3,card:`<div><h2>${s.stage}</h2><p>vs ${c.r.n}</p></div>`,sfx:'impact',on:()=>{G3.over('p','guard');G3.over(0,'guard');G3.pair('p',0,3)}}]}),
  viral:(s,c)=>({scene:'dress',music:'rage',fx:'red',shots:m=>[
    {a:[0,1.5,4],b:[0,1.6,2.3],la:[0,1.3,0],d:2.6,line:`"${c.t}" is everywhere.`,sfx:'riser'},
    {a:[1.5,1,2],b:[-1.5,1,2],la:[0,1.4,0],d:2.6,card:`<div><h2>${fmt(ri(1,9)*1e6)} views</h2><p>and counting</p></div>`,sfx:'impact',flash:1}]}),
  move:(s,c)=>{const [sc,o]=homeScene();return {scene:sc,opts:o,music:'dark',shots:m=>[
    {a:rp(m.P,[3,2.8,4]),b:rp(m.P,[1,1.9,2.4]),la:rp(m.P,[0,1.2,0]),d:3.6,card:`<div><h2>${c.n}</h2><p>new keys</p></div>`,sfx:'impact'}]}},
  tier:(s,c)=>({scene:'dress',music:'rage',shots:m=>[
    {a:[0,.6,3.4],b:[0,1.3,2.4],la:[0,1.4,0],d:3.6,card:`<div><h2>${c.n}</h2><p>${fmt(s.fans)} fans</p></div>`,sfx:'level',flash:1}]}),
  tour:(s)=>({scene:'stage',opts:{size:'venue',screen:s.stage+' TOUR',label:'On tour'},music:'rage',shots:m=>{const H=m.H;return [
    {a:[0,H+5,20],b:[0,H+3,12],la:[0,H+1.5,0],d:3.2,line:'City after city. Same chants, different accents.',sfx:'crowd'},
    {a:[0,H+1.8,5],b:[0,H+1.6,3],la:[0,H+1.5,0],d:3,card:`<div><h2>On tour</h2><p>${s.stage} · live</p></div>`,sfx:'impact',flash:1}]}})
};
async function runCine(name,c){
  if(!CINE[name])return;
  if(S&&S.opts&&S.opts.cine===false&&!['intro','death','smudgo_intro'].includes(name))return;
  const def=CINE[name](S,c||{});const el=$('#cine');skipAll=false;
  el.className='cine on'+(def.fx?' '+def.fx:'');
  G3.mount($('#cnHost'));const fit=def.opts&&def.opts.fit,m=G3.setScene(def.scene,def.opts||{},fit?Object.assign({},S.look,fit):S.look);// fit: what you wear for this one scene
  const prevMusic=AU.mode;if(def.music!==undefined)AU.music(def.music);
  let shotImg=null;
  for(const sh of def.shots(m)){
    if(skipAll)break;
    G3.shot(sh.a,sh.b,sh.la,sh.lb,sh.d);if(sh.on)try{sh.on(m)}catch(e){}[].concat(sh.sfx||[]).forEach(k=>{AU.play(k);G3.cue(k)});if(sh.flash){flash();G3.cue('flash')}
    if(sh.cover&&c.p&&c.p.t){c.p.cover=makeCover(shotImg,c.p.t);card(`<div><img src="${c.p.cover}" alt="Cover of ${c.p.t}"><h2 style="font-size:clamp(36px,6vw,70px)">${c.p.t}</h2><p>out now${c.p.chart?' · #'+c.p.chart:''}</p></div>`)}
    else card(sh.card||'');
    typeLine(sh.line||'');G3.say(sh.line||'',sh.d);
    await wait(sh.d*1000);
    if(sh.snap){G3.render();shotImg=document.createElement('canvas');shotImg.width=G3.canvas.width;shotImg.height=G3.canvas.height;shotImg.getContext('2d').drawImage(G3.canvas,0,0)}
  }
  if(c&&c.p&&c.p.t&&!c.p.cover)c.p.cover=makeCover(shotImg,c.p.t);
  card('');typeLine('');el.className='cine';
  G3.camReset();
  if(window.BT_ON)return;// in the middle of a boss battle: battle.js puts its own stage back up
  if($('#game').classList.contains('on')){G3.mount($('#gHost'));const [sc,o]=homeScene();G3.setScene(sc,Object.assign({carCol:carCol()},o),S.look);AU.home()}
  else if(prevMusic)AU.music(prevMusic);
}
function makeCover(img,title){
  const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.fillStyle='#050405';x.fillRect(0,0,160,160);
  if(img){const s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,160,160)}
  const style=ri(0,3),d=x.getImageData(0,0,160,160),p=d.data;
  for(let i=0;i<p.length;i+=4){let l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11);l=clamp((l-30)*1.6+(Math.random()*30-15),0,255);
    if(style===0){p[i]=l;p[i+1]=l*.15;p[i+2]=l*.2}else if(style===1){p[i]=p[i+1]=p[i+2]=l>110?235:12}else if(style===2){p[i]=p[i+1]=p[i+2]=255-l}else{p[i]=l;p[i+1]=l;p[i+2]=l}}
  x.putImageData(d,0,0);
  x.fillStyle=style===2?'#111':'#fff';x.textAlign='center';
  if(Math.random()<.5){x.font='22px UnifrakturMaguntia, serif';x.fillText(title,80,148,150)}else{x.font='bold 11px Barlow Condensed, sans-serif';x.fillText(title.toLowerCase(),80,16,150)}
  x.fillStyle='#000';x.fillRect(128,136,26,14);x.fillStyle='#fff';x.font='bold 6px sans-serif';x.fillText('EXPLICIT',141,145);
  return c.toDataURL('image/jpeg',.8);
}
$('#cnSkip').onclick=e=>{e.stopPropagation();skipAll=true;skipShot&&skipShot()};
$('#cine').onclick=()=>{skipShot&&skipShot()};

// ---------- state ----------
function newState(f){
  const s={v:1,name:f.name,stage:f.stage,city:f.city,genre:f.genre,origin:f.origin,look:JSON.parse(JSON.stringify(f.look)),
    age:17,month:0,year:2025,months:0,money:150,health:85,mood:70,skill:12,prod:8,rep:10,clout:2,hype:0,heat:5,
    fans:40,streamsTotal:0,lastStreams:0,listeners:0,energy:6,songs:[],projects:[],sid:1,
    rel:{mom:{n:'Mom',role:'Family',r:75},tre:{n:'Tre',role:'Day-one friend',r:60},nyx:{n:'nyxbeats',role:'Producer',r:40}},
    label:null,cut:0,manager:false,job:false,home:'mom',studio:0,cars:[],owned:{},inv:{},cd:{},flags:{},ach:[],log:[],
    trend:pick(GENRES)[0],trendT:ri(6,9),promise:null,darkCD:0,tour:0,jail:0,leakRisk:0,discord:false,tier:0,dead:false,opts:{cine:true,mature:true},
    rivals:RIVALS.filter(r=>!r.secret).map(r=>Object.assign({},r))};
  s.rivals.forEach(r=>{s.rel[r.id]={n:r.n,role:'Rival · '+GN(r.g),r:ri(-5,20)}});
  const o=ORIGINS.find(x=>x[0]===f.origin);if(o)o[3](s);
  ['health','mood','skill','prod','rep','clout','hype','heat'].forEach(k=>s[k]=clamp(s[k],0,100));
  return s;
}
// saving writes the whole life to storage, so back-to-back saves are folded into one; leaving the page saves right away
let saveQ=0,saveS=null;
function saveNow(){clearTimeout(saveQ);saveQ=0;const s=saveS;saveS=null;if(!s)return;try{localStorage.setItem(SAVE,JSON.stringify(s))}catch(e){try{s.projects.forEach(p=>p.cover=null);localStorage.setItem(SAVE,JSON.stringify(s))}catch(e2){}}}
function save(){if(!S)return;if(saveS&&saveS!==S)saveNow();saveS=S;if(S.dead){saveNow();return}if(!saveQ)saveQ=setTimeout(saveNow,350)}
addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
function load(){saveNow();try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');return s&&s.v===1&&!s.dead?s:null}catch(e){return null}}

// ---------- log ----------
function group(){S.log.push({h:`Age ${S.age} · ${MON[S.month]} ${S.year}`,e:[]});if(S.log.length>70)S.log.shift()}
window.log=(t,cls)=>{if(!S)return;if(!S.log.length)group();S.log[S.log.length-1].e.push([t,cls||'']);logSoon()};
// a month can add a dozen lines: draw the log once per frame, not once per line
let logQ=0;const logSoon=()=>{if(logQ)return;logQ=1;setTimeout(()=>{logQ=0;renderLog()},0)};
function renderLog(){const el=$('#log');if(!el||!S)return;el.innerHTML=S.log.map(g=>`<div class="lg"><h4>${g.h}</h4>${g.e.map(e=>`<p class="${e[1]}">${e[0]}</p>`).join('')}</div>`).join('');el.scrollTop=el.scrollHeight}

// ---------- render ----------
function render(){
  if(!S)return;
  $('#hStage').textContent=S.stage;$('#hReal').textContent=`${S.name} · ${S.city}`;
  $('#hAge').textContent=`Age ${S.age}`;$('#hDate').textContent=`${MON[S.month]} ${S.year}`;
  $('#hMoney').textContent=usd(S.money);
  $('#vpTier').textContent=TIERS[tierOf(S.fans)][1];
  $('#nums').innerHTML=`<div><b>${fmt(S.fans)}</b><span>Fans</span></div><div><b>${fmt(S.listeners)}</b><span><i>Monthly </i>listeners</span></div><div><b>${S.label?S.label.n:'Indie'}</b><span>${S.label?Math.round((1-S.cut)*100)+'% yours':'100% yours'}</span></div>`;
  const rows=[['Health',S.health,'good'],['Mood',S.mood,'good'],['Flow',S.skill],['Beats',S.prod],['Rep',S.rep],['Clout',S.clout],['Hype',S.hype],['Drip',drip()],['Heat',S.heat,'heat']];
  $('#stats').innerHTML=rows.map(r=>`<div class="st ${r[2]||''}"><span>${r[0]}</span><i><b style="width:${Math.round(r[1])}%"></b></i><em>${Math.round(r[1])}</em></div>`).join('');
  $('#pips').textContent=S.jail>0?`locked up · ${S.jail}mo`:'✱'.repeat(Math.max(0,S.energy))+'·'.repeat(Math.max(0,maxEnergy()-S.energy));
  const sc=G3.scene;$('#vpTag').textContent=sc?sc.label:'';
  if(window.HOOK_render)HOOK_render();
}
function maxEnergy(){return 6+(S.manager?1:0)-(S.job?2:0)+(window.energyBonus?energyBonus():0)}

// ---------- month tick ----------
function nextMonth(){
  if(qBusy||!S||S.dead)return;
  if(window.ensureState)ensureState();
  AU.play('tab');
  S.months++;S.month=(S.month+1)%12;if(S.month===0)S.year++;
  let bday=false;if(S.months%12===0){S.age++;bday=true}
  group();
  if(bday)log(`You turned ${S.age}.`,'good');
  if(S.jail>0){jailMonth();finishTick();return}
  // streams
  const live=released();let W=0;
  const ws=live.map(g=>{const age=S.months-g.rel,dec=1/(1+age*.38)+.05,w=Math.pow(g.q/60,2)*dec*(g.g===S.trend?1.35:1)*g.boost*(g.feat?1.25+.15*Math.min(3,g.fn||1):1)*rnd(.85,1.15);g.boost=Math.max(1,g.boost*.72);W+=w;return w});
  const aud=(S.fans*2.2+250*(1+S.clout/15))*(W/(1+W/5));let total=0;
  live.forEach((g,i)=>{const st=W?aud*ws[i]/W:0;g.st+=st;g.mst=st;total+=st;
    if(g.st>=1e7&&!g.plaque){g.plaque=1;ach('plaque');log(`"${g.t}" passed 10M streams. Gold plaque.`,'big')}});
  total=Math.round(total);
  let gain=total*.025/(1+S.fans/2e6)+S.hype*S.fans*.0004+(S.discord?S.fans*.005:0);
  const churn=S.fans*(sinceRelease()>8?.03:.01);const dF=Math.round(gain-churn);S.fans=Math.max(0,S.fans+dF);
  let inc=total*.0035*(1-S.cut)*(window.streamMod?streamMod():1);if(S.manager)inc*=.88;if(S.job)inc+=1300;
  const home=HOMES.find(h=>h[0]===S.home),cost=home[2]+S.cars.length*150+(window.monthlyCost?monthlyCost():0);
  const net=Math.round(inc-cost);S.money+=net;
  S.lastStreams=total;S.streamsTotal+=total;S.listeners=Math.round(total*.45+S.fans*.25);
  // drift
  const target=clamp(Math.log10(S.fans+1)*14-12,0,100);S.clout=clamp(S.clout+(target-S.clout)*.12,0,100);
  S.hype=Math.max(0,S.hype*.82-1);S.heat=Math.max(0,S.heat-3);S.mood=clamp(S.mood+(55-S.mood)*.08-(S.money<0?4:0),0,100);
  S.health=clamp(S.health+(S.health<70?.8:-.2)-(S.age>40?.6:0),0,100);
  S.rivals.forEach(r=>r.fans=Math.round(r.fans*rnd(1.01,1.06)));
  if(S.darkCD>0)S.darkCD--;
  log(`${fmt(total)} streams · ${dF>=0?'+':''}${fmt(dF)} fans · ${net>=0?'+':''}${usd(net)}`,'sum');
  // producers unlocking
  PRODUCERS.forEach(p=>{if(p.need>0&&S.fans>=p.need&&!S.rel[p.id]){S.rel[p.id]={n:p.n,role:'Producer',r:30};log(`<b>${p.n}</b> followed you and sent beats. New producer unlocked.`,'good');AU.play('notify')}});
  // rent
  if(S.money<0&&S.home!=='mom'){S.home='mom';S.money=0;log('You couldn\'t make rent. Back to Mom\'s house.','bad');result('Evicted','You couldn\'t cover rent. You\'re back in your childhood room, under the red LEDs.','Bad news','bad')}
  // tour
  if(S.tour>0)tourMonth();
  // trend shift
  if(--S.trendT<=0){const ng=pick(GENRES.filter(g=>g[0]!==S.trend));S.trend=ng[0];S.trendT=ri(6,10);
    fireEvent({t:'The sound is shifting',x:`${ng[1]} is everywhere right now. ${ng[2]} Your sound is ${GN(S.genre)}.`,ch:[['Switch it up',s=>{s.genre=ng[0];add('skill',-3);add('hype',6);return `You're making ${ng[1]} now. Some fans followed, some didn't.`}],['Stay true to your sound',s=>{add('rep',5);return 'Trends come and go. Your sound is your sound.'}]]})}
  // promise
  if(S.promise&&S.months>S.promise.m){S.promise=null;
    fireEvent({t:'The date came and went',x:'You promised a drop. Nothing dropped. The comments are a war zone.',ch:[['Apologize and push it back',s=>{add('rep',-5);add('hype',-10);s.promise={m:s.months+2};return 'New date, two months out. Don\'t miss this one.'}],[S.label?'Blame the label':'Blame "sample clearance"',s=>{if(s.label){add('rep',2);add('clout',3);return 'The fans turned on the label instead.'}add('rep',-8);return 'Nobody believed you.'}],['Say nothing',s=>{add('hype',4);add('fans',-Math.round(s.fans*.04));return 'The silent treatment. Some fans left.'}]]})}
  // leaks from risk
  if(S.leakRisk>0&&vault().length&&chance(S.leakRisk*.5)){S.leakRisk*=.5;leakIt(ri(1,3));log('Some of your unreleased songs leaked.','bad')}
  S.leakRisk=Math.max(0,S.leakRisk-.02);
  // health
  if(S.health<=0||(S.age>70&&chance(.02))){
    if(S.health<=0&&!(S.flags.hosp>S.months-12)&&!chance(.15)){hospital('Your body gave out. You collapsed backstage.')}
    else{die(S.health<=0?'Your body gave out after years of no sleep and too much partying.':'You passed away peacefully.');finishTick();return}
  }else if(S.health<15&&!(S.flags.hosp>S.months-6)){hospital('Exhaustion. You collapsed in the studio.')}
  // heat
  if(S.heat>=100){arrest();finishTick();return}
  if(window.HOOK_month){HOOK_month();if(S.dead||S.jail>0){finishTick();return}}
  // events
  if(chance(.82)){const e=pickEvent(EVENTS);if(e)fireEvent(e)}
  if(chance(.22)){const e=pickEvent(EVENTS);if(e)fireEvent(e)}
  checkMilestones();
  finishTick();
}
function finishTick(){S.energy=S.jail>0?2:maxEnergy();render();save()}
function checkMilestones(){
  [[1e3,'fans1k'],[1e4,'fans10k'],[1e5,'fans100k'],[1e6,'fans1m'],[5e6,'legend']].forEach(([n,a])=>{if(S.fans>=n)ach(a)});
  const t=tierOf(S.fans);if(t>S.tier){S.tier=t;log(`You're now: <b>${TIERS[t][1]}</b>.`,'big');if(t>=2)cine('tier',{n:TIERS[t][1]})}
}
function tourMonth(){
  S.tour--;const per=Math.round(5000+S.fans*.06);const m=Math.round(per*(S.label&&S.label.type==='major'?.5:1)*(S.manager?.88:1));
  S.money+=m;add('fans',Math.round(S.fans*rnd(.05,.1)));add('health',-8*(window.perk&&perk('lungs')?.5:1));add('mood',rnd(-6,8));add('skill',2);add('heat',2);if(window.DID)DID('tour');
  log(`Tour month: ${ri(6,14)} cities, ${usd(m)}.`,'good');
  if(chance(.35)){fireEvent({t:'Tour van broke down',x:'Somewhere in the desert, the van made a sound vans should not make.',ch:[['Rent a car and keep going',s=>{s.money-=Math.min(s.money,1500);return 'Expensive, but you made every show.'}],['Cancel two shows',s=>{add('rep',-4);add('fans',-Math.round(s.fans*.02));return 'Fans in two cities are furious.'}]]})}
  if(S.tour===0){log('Tour wrapped.','big');add('clout',6)}
}
function arrest(){
  S.jail=ri(3,9);S.heat=20;ach('jail');log(`Arrested. Sentenced to ${S.jail} months.`,'bad');
  cine('arrest');cine('jail');
  result('Locked up',`The heat finally caught up with you. ${S.jail} months. Fans are already printing FREE ${S.stage.toUpperCase()} shirts.`,'Bad news','bad');
}
function jailMonth(){
  S.jail--;add('hype',6);add('mood',-4);add('skill',1);S.fans=Math.round(S.fans*1.01);
  log(`Another month inside. "Free ${S.stage}" is trending.`);
  if(S.jail>0&&window.HOOK_jail)HOOK_jail();
  if(S.jail<=0){S.jail=0;add('hype',30);log(`${S.stage} is home.`,'big');cine('release')}
}
function die(why){
  S.dead=true;save();AU.music(null);
  cine('death');
  enqueue(()=>ending('Rest in peace',why));
}
async function ending(title,why,kind){
  const leg=Math.round(S.fans/1000+S.streamsTotal/1e5+S.ach.length*10+S.rep);
  const endH=window.endingsSeen?endingsSeen(kind||(title==='Rest in peace'?'death':'retire')):'';
  if(!S.endKind)S.endKind=kind||(title==='Rest in peace'?'death':'retire');S.legacy=leg;const bankH=window.bankLife?bankLife(S,leg,TIERS[tierOf(S.fans)][1]):'';
  const heirs=window.heirChoices?heirChoices():[],heirH=heirs.length&&window.heirNote?heirNote(heirs):'';
  const pick_=await popup({tag:'Legacy',title,text:`<p>${why}</p><p><b>${S.stage}</b> · ${TIERS[tierOf(S.fans)][1]}<br>${fmt(S.fans)} fans · ${fmt(S.streamsTotal)} lifetime streams<br>${released().length} songs out · ${S.projects.length} projects · ${S.ach.length} achievements</p><p>Legacy score: <b>${fmt(leg)}</b></p>${bankH}${endH}${heirH}`,choices:heirs.map(h=>h.label).concat(['Start a new life']),sfx:'impact'});
  clearTimeout(saveQ);saveQ=0;saveS=null;try{localStorage.removeItem(SAVE)}catch(e){}
  const par=S;S=null;window.S=null;
  if(pick_<heirs.length&&window.playAsHeir){try{playAsHeir(par,heirs[pick_]);return}catch(e){console.error(e)}}
  goTitle();
}

// ---------- sheets ----------
let rowsCur=[];
// menus opened from an app on the phone show up on the phone's screen (phone.js)
function openSheet(title,html,bind){if(window.PHONE&&PHONE.host(title,html,bind))return;$('#shTitle').textContent=title;$('#shBody').innerHTML=html;$('#sheet').classList.add('on');$('#shBody').scrollTop=0;AU.play('open');if(bind)bind($('#shBody'))}
function closeSheet(){if(window.PHONE)PHONE.unhost();$('#sheet').classList.remove('on')}
$('#shClose').onclick=()=>{AU.play('close');closeSheet()};
$('#sheet').onclick=e=>{if(e.target.id==='sheet'){AU.play('close');closeSheet()}};
function list(title,rows,intro){
  if(window.EXTRA&&EXTRA[title]&&S)rows=rows.concat(EXTRA[title]());
  rowsCur=rows;
  const html=(intro||'')+rows.map((r,i)=>r.sec?`<div class="shSec">${r.sec}</div>`:`<button class="rw ${r.lock?'lock':''}" data-i="${i}"><span><b>${r.t}</b>${(r.d||typeof r.lock==='string')?`<small>${typeof r.lock==='string'?r.lock:r.d}</small>`:''}${r.bar!=null?`<div class="relbar ${r.bar<0?'neg':''}"><b style="width:${Math.abs(r.bar)}%"></b></div>`:''}</span><span class="cost">${r.cost?usd(r.cost):''}${r.e?`<i>${'✱'.repeat(r.e)}</i>`:''}${r.right||''}</span></button>`).join('');
  openSheet(title,html,b=>{b.onclick=e=>{const el=e.target.closest('.rw');if(!el)return;doRow(rowsCur[+el.dataset.i])}});
}
function doRow(r){
  if(!r||r.sec)return;
  if(r.lock){AU.play('bad');toast(typeof r.lock==='string'?r.lock:'Locked');return}
  if(r.e&&S.energy<r.e){AU.play('bad');toast('Out of energy this month. Hit Next month.');return}
  if(r.cost&&S.money<r.cost){AU.play('bad');toast('Not enough money.');return}
  AU.play('click');
  if(!r.keep)closeSheet();
  if(!r.defer){S.energy-=r.e||0;S.money-=r.cost||0}
  r.fn();render();save();
}
function songPicker(title,songs,fn,e,cost){
  if(!songs.length){toast('No songs');return}
  list(title,songs.map(g=>({t:`${g.t}`,e:e||0,cost:cost||0,d:`${GN(g.g)} · grade ${grade(g.q)}${g.snip?' · snippet out':''}${g.leaked?' · leaked':''}${g.rel!=null?' · '+fmt(g.st)+' streams':''}`,right:`<span class="grade">${grade(g.q)}</span>`,fn:()=>fn(g)})));
}

// ---------- tabs ----------
const TABS={
studio(){
  if(S.jail>0)return list('Studio',[{t:'Write bars in your cell',d:'Flow +3. Notebook only.',e:1,fn:()=>{add('skill',3);log('You filled another notebook.')}}]);
  const v=vault();
  list('Studio',[
    {sec:'Make music'},
    {t:'Record a song',d:'Pick a producer, a sound and a title.',e:2,defer:1,fn:openSongForm,keep:1},
    {t:'Freestyle practice',d:'Flow up. Mood up a little.',e:1,fn:()=>{const n=ri(2,4)*(S.skill<50?1:.6);add('skill',n);add('mood',2);log(`You freestyled for hours. Flow +${Math.round(n)}.`)}},
    {t:'Cook up beats',d:'Get better at producing your own beats.',e:1,fn:()=>{const n=ri(2,4)*(S.prod<50?1:.6);add('prod',n);log(`Beat session. Beats +${Math.round(n)}.`)}},
    {sec:'Release'},
    {t:'Post a snippet',d:'Builds hype. Leakers are watching.',e:1,defer:1,lock:v.length?0:'Record a song first',fn:()=>songPicker('Snippet which song?',vault(),snippet,1)},
    {t:'Drop a single',d:'Put a vault song on streaming.',e:1,defer:1,lock:v.length?0:'Your vault is empty',fn:()=>songPicker('Drop which song?',vault(),g=>{releaseSong(g);AU.play('bass');result('Out now',`"${g.t}" is live everywhere.${g.snip?' The snippet hype carried it.':''}`,'Single','good')},1)},
    {t:'Release a project',d:'A tape (4–7 songs) or an album (8+). Gets a cinematic and a cover.',e:2,defer:1,lock:v.length>=4?0:`Need 4 vault songs (you have ${v.length})`,fn:openProjectForm,keep:1},
    {sec:'Catalog'},
    {t:'Vault & discography',d:`${v.length} in the vault · ${released().length} released · ${S.projects.length} projects`,fn:openCatalog,keep:1}
  ]);
},
career(){
  if(S.jail>0)return toast('You\'re locked up.');
  const canTour=S.manager&&S.fans>=40000&&!S.tour;
  const vcost=Math.round(Math.min(30000,300+S.fans*.02));
  list('Career',[
    {sec:'Perform'},
    {t:'Book a show',d:'From house parties to arenas.',fn:openShows,keep:1},
    {t:S.tour?`On tour · ${S.tour} months left`:'Go on tour',d:'Three months on the road. Big money, big fans, rough on your health.',e:3,lock:S.tour?'Already on tour':canTour?0:'Needs a manager and 40K fans',fn:startTour},
    {sec:'Business'},
    {t:'Shoot a music video',d:'Nine styles, from DIY fisheye to a CGI horror epic.',defer:1,keep:1,lock:released().length?0:'Release a song first',fn:()=>window.videoFlow?videoFlow(vcost):0},
    {t:'Drop merch',d:'Hoodies, tees, a beanie. Drip helps sales.',e:2,cost:500,lock:S.fans>=1000?0:'Needs 1K fans',fn:()=>{const g=doMerch();result('Merch drop',`Sold out ${g>5000?'in minutes':'eventually'}. You made ${usd(g)} (after the $500 run).`,'Merch','cash')}},
    {t:'Pitch to playlists',d:'Might land your latest song on a big playlist.',e:1,cost:100,lock:released().length?0:'Release a song first',fn:pitch},
    {t:'Shop your music to labels',d:S.label?`Signed: ${S.label.n}`:'Send links to A&Rs and hope.',e:1,lock:S.label?'You\'re already signed':0,fn:shopLabels},
    {t:S.manager?'Fire your manager':'Hire a manager',d:S.manager?'Dez takes 12% of streams and tour money, gives +1 energy a month.':'Dez: +1 energy a month, unlocks tours. Takes 12%.',lock:!S.manager&&S.fans<2000?'Needs 2K fans':0,fn:()=>{S.manager=!S.manager;if(S.manager){S.rel.dez={n:'Dez',role:'Manager',r:50};log('You hired Dez as your manager.','good')}else{delete S.rel.dez;log('You fired Dez.','bad')}}},
    {t:S.job?'Quit your day job':'Get a day job',d:S.job?'+$1,300 a month, but -2 energy every month.':'Burger spot. +$1,300 a month, -2 energy.',fn:()=>{S.job=!S.job;log(S.job?'You started working at the burger spot.':'You quit your day job. Music full-time.',S.job?'':'good');S.energy=Math.min(S.energy,maxEnergy())}},
    {sec:'Network'},
    {t:'Pull up to an industry party',d:'Meet producers, rivals, A&Rs. Things happen.',e:1,fn:industryParty}
  ]);
},
social(){
  if(S.jail>0)return toast('No phone in here.');
  list('Social',[
    {sec:'Post'},
    {t:'Post a fit pic',d:`Your drip is ${drip()}. Higher drip, more clout.`,e:1,fn:fitPic},
    {t:'Go live',d:'Anything can happen on a livestream.',e:1,lock:window.LIVE?LIVE.locked():0,fn:goLive},...(window.LIVE?[LIVE.row()]:[]),
    {t:'Post something cryptic',d:'A black square. A date. A single emoji. Hype up.',e:1,fn:()=>{add('hype',ri(6,10));add('clout',1);log('You posted something cryptic. The theories started immediately.')}},
    {t:'Announce a drop date',d:S.promise?`Promised: ${MON[(S.month+S.promise.m-S.months)%12]}`:'Huge hype. Miss the date and fans will turn.',e:1,defer:1,lock:S.promise?'You already promised a date':0,fn:announce},
    {t:'Read the comments',d:'Brave.',fn:readComments},
    {sec:'Moves'},
    {t:'Go dark',d:'Delete every post. Hype skyrockets. You lose a few casual fans.',e:2,lock:S.darkCD?`Cooldown: ${S.darkCD} months`:0,fn:()=>{add('hype',30);add('clout',-6);add('fans',-Math.round(S.fans*.03));S.darkCD=8;ach('dark_era');log('You deleted everything. Profile picture: black. New era loading.','big');result('Gone dark','Zero posts. Black profile picture. The whole underground is guessing what comes next.','Era','impact')}},
    {t:'Start a fan Discord',d:'Loyal fans grow every month. So does leak risk.',e:1,lock:S.discord?'Already running':S.fans<500?'Needs 500 fans':0,fn:()=>{S.discord=true;S.leakRisk+=.08;log('You opened a fan Discord. 300 people joined in an hour.','good')}},
    {t:'Clip-farm with a streamer',d:'Fans and clout up. Rep down.',e:1,lock:S.fans<5000?'Needs 5K fans':0,fn:()=>{add('fans',Math.round(S.fans*.06+200));add('clout',6);add('rep',-4);log('You spent four hours on a streamer\'s couch. The clips did numbers.')}},
    {t:'Diss someone',d:'Pick a rival. Winner takes the scene\'s attention.',e:2,defer:1,fn:()=>list('Diss who?',S.rivals.map(r=>({t:r.n,e:2,d:`${GN(r.g)} · ${fmt(r.fans)} fans · respect ${rel(r.id)}`,fn:()=>result('Diss track',dissTrack(r.id),'Beef','impact')})))}
  ]);
},
people(){
  const ids=Object.keys(S.rel);
  list('People',ids.map(id=>{const p=S.rel[id];return {t:p.n,d:p.role,bar:p.r,right:`<span class="grade">${p.r}</span>`,fn:()=>person(id),keep:1}}),'<p class="desc" style="padding:10px 18px 0">Relationship meters run from -100 (enemies) to 100 (family).</p>');
},
life(){
  const fw=S.flags.fwInvite;
  list('Life',[
    {sec:'Body & mind'},
    {t:'Hit the gym',d:'Health up.',e:1,fn:()=>{act('gym');add('health',ri(5,8));log('You worked out. Felt good.')}},
    {t:'Sleep in',d:'Health and mood up.',e:1,fn:()=>{add('health',3);add('mood',6);log('You slept for 14 hours.')}},
    {t:'Therapy',d:'Mood up a lot.',e:1,cost:150,fn:()=>{act('therapy');add('mood',ri(12,18));log('Therapy session. You talked about your dad for the first time.')}},
    {t:'See a doctor',d:'Health up a lot.',e:1,cost:250,fn:()=>{add('health',15);log('Checkup. Drink water, sleep, the doctor said.')}},
    {t:'Go out partying',d:'Mood up, health down, heat up. Anything can happen.',e:1,lock:S.jail?'Locked up':0,fn:party},
    {sec:'Drip'},
    {t:'Wardrobe & look',d:'Change your fit, hair, tats and jewelry.',fn:openWardrobe},
    {t:'Archive boutique & jeweler',d:'Designer pieces, chains and grills.',fn:openShop,keep:1},
    {sec:'Assets'},
    {t:'Car lot',d:S.cars.length?`You own ${S.cars.length} car${S.cars.length>1?'s':''}.`:'No car yet.',fn:openCars,keep:1},
    {t:'Real estate',d:`Living at: ${HOMES.find(h=>h[0]===S.home)[1]}.`,lock:S.jail?'Locked up':0,fn:openHomes,keep:1},
    {t:'Upgrade your studio',d:S.studio?`Level ${S.studio}: ${STUDIO[S.studio-1][1]}`:'Laptop mic. Song quality goes up with each upgrade.',fn:openStudio,keep:1}
  ]);
},
me(){
  const t=tierOf(S.fans);
  openSheet('Me',`
   <div class="kv"><div><b>${fmt(S.fans)}</b><span>Fans · ${S.title||TIERS[t][1]}</span></div><div><b>${fmt(S.streamsTotal)}</b><span>Lifetime streams</span></div><div><b>${usd(S.money)}</b><span>Bank</span></div><div><b>${drip()}</b><span>Drip</span></div><div><b>${GN(S.genre)}</b><span>Sound · trend: ${GN(S.trend)}</span></div><div><b>${S.label?S.label.n:'Independent'}</b><span>Label</span></div></div>
   <div class="shSec">Rivals</div>
   ${S.rivals.map(r=>`<div class="rw" style="cursor:default"><span><b>${r.n}</b><small>${GN(r.g)} · ${fmt(r.fans)} fans</small></span><span class="cost">${r.boss?(window.bossTag?bossTag(r.id):S.boss&&S.boss.crowned?'dethroned':'final boss'):rel(r.id)<-20?'beef':rel(r.id)>50?'cool':'neutral'}</span></div>`).join('')}
   ${window.trophyRow?trophyRow():''}
   ${window.introRow?introRow():''}
   ${window.bossSec?bossSec():''}
   <div class="shSec">Achievements · ${S.ach.length}/${Object.keys(ACH).length}</div>
   <div class="achs">${Object.entries(ACH).map(([k,v])=>`<div class="ach ${S.ach.includes(k)?'on':''}">${S.ach.includes(k)||!(window.SECRET_ACH&&SECRET_ACH[k])?v:'???'}</div>`).join('')}</div>
   ${window.rareSec?rareSec():''}
   <div class="shSec">Settings</div>
   <button class="rw" data-a="music"><span><b>Music</b><small>Synthesized soundtrack</small></span><span class="cost">${AU.on.music?'on':'off'}</span></button>
   ${window.bgmRow?bgmRow():''}
   <button class="rw" data-a="radio"><span><b>Radio · now: ${AU.track}</b><small>Tap to skip to the next home track</small></span><span class="cost">next ›</span></button>
   <button class="rw" data-a="sfx"><span><b>Sound effects</b></span><span class="cost">${AU.on.sfx?'on':'off'}</span></button>
   <button class="rw" data-a="cine"><span><b>Cinematics</b><small>Turn off to skip story scenes</small></span><span class="cost">${S.opts.cine!==false?'on':'off'}</span></button>
   <button class="rw" data-a="actcine"><span><b>Activity scenes</b><small>Short scenes for the gym, clubs, dates, court and more</small></span><span class="cost">${S.opts.actCine!==false?'on':'off'}</span></button>
   <button class="rw" data-a="gfx"><span><b>Graphics · ${G3.qualityName}</b><small>${G3.quality==='retro'?'Original PS2 look':G3.quality==='medium'?'Phones and older laptops':G3.quality==='high'?'Shadows, reflections, bloom':'Everything maxed, 4x MSAA, full-res shadows'}</small></span><span class="cost">change ›</span></button>
   <button class="rw" data-a="wire"><span><b>Mesh lines</b><small>Show the model's quad wireframe over everything, like a model sheet</small></span><span class="cost">${G3.wire?'on':'off'}</span></button>
   ${G3.quality==='retro'?`<button class="rw" data-a="edges"><span><b>Model edge lines</b><small>Low-poly wireframe outlines on characters</small></span><span class="cost">${G3.edges?'on':'off'}</span></button>`:''}
   <button class="rw" data-a="mature"><span><b>Mature content</b><small>Drugs, sex, violence, crime storylines (18+ in game)</small></span><span class="cost">${S.opts.mature!==false?'on':'off'}</span></button>
   ${window.DARK?DARK.row():''}
   <button class="rw" data-a="cat"><span><b>Vault & discography</b></span></button>
   <button class="rw" data-a="retire"><span><b>Retire</b><small>End this life and see your legacy</small></span></button>
   <button class="rw" data-a="title"><span><b>Save and quit to title</b></span></button>`,b=>{b.onclick=e=>{const el=e.target.closest('[data-a]');if(!el)return;AU.play('click');const a=el.dataset.a;
     if(a==='music'){AU.setOn('music',!AU.on.music);TABS.me()}
     else if(a==='radio'){if(S.bgm){S.bgm=null;AU.setHome(null)}const n=AU.next();toast('Now playing: '+n,'Radio');TABS.me()}
     else if(a==='bgm'){window.bgmPick&&bgmPick()}
     else if(a==='edges'){G3.setEdges(!G3.edges);refreshHome();TABS.me()}
     else if(a==='wire'){G3.setWire(!G3.wire);refreshHome();TABS.me()}
     else if(a==='boss'){window.bossOpen&&bossOpen(el.dataset.id)}
     else if(a==='trophies'){window.openTrophies&&openTrophies()}
     else if(a==='intros'){window.openIntros&&openIntros()}
     else if(a==='gfx'){const n=G3.cycleQuality();toast('Graphics: '+G3.qualityName,'Settings');refreshHome();TABS.me()}
     else if(a==='actcine'){S.opts.actCine=S.opts.actCine===false;save();TABS.me()}
     else if(a==='sfx'){AU.setOn('sfx',!AU.on.sfx);TABS.me()}
     else if(a==='cine'){S.opts.cine=S.opts.cine===false;save();TABS.me()}
     else if(a==='uncut'){window.DARK&&DARK.flip();save();TABS.me()}
     else if(a==='mature'){S.opts.mature=S.opts.mature===false;save();TABS.me()}
     else if(a==='cat')openCatalog();
     else if(a==='retire'){closeSheet();enqueue(async()=>{const i=await popup({tag:'Retire',title:'Hang it up?',text:'This ends your life story for good.',choices:['Retire','Keep going']});if(i===0){if(window.endRun)endRun('retire');else{S.dead=true;await ending('Retired',`${S.stage} walked away at ${S.age}.`)}}})}
     else if(a==='title'){save();closeSheet();goTitle()}}});
}
};
Object.assign(window,{crRef:()=>CR,drawCreator,openShows,openSongForm,openCatalog,GRADE:grade,ending,person,TABS,CINE,list,result,fireEvent,popup,enqueue,toast,closeSheet,openSheet,render,save,pickEvent,grade,openShop,openCars,openHomes,openStudio,openWardrobe,refreshHome,party,maxEnergy,die,openCreator,songName,runCine,homeScene,carCol});
document.querySelectorAll('.dock [data-tab]').forEach(b=>b.onclick=()=>{if(qBusy||!S)return;AU.play('tab');TABS[b.dataset.tab]()});
$('#ageBtn').onclick=nextMonth;
$('#menuBtn').onclick=()=>{if(qBusy||!S)return;AU.play('tab');TABS.me()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sheet').classList.contains('on')){closeSheet()}});

// ---------- studio actions ----------
function openSongForm(){
  const prods=[{id:'self',n:'Self-produced',q:Math.round(S.prod)}].concat(window.labBeats?labBeats():[]).concat(unlockedProducers().filter(p=>S.rel[p.id]||p.id==='nyx').map(p=>({id:p.id,n:p.n,q:p.q})));
  let st={t:songName(),g:S.genre,p:prods[prods.length-1].id,f:[]};if(window.LABPICK){const lp=prods.find(p=>p.id===LABPICK);if(lp){st.p=lp.id;st.g=lp.g}window.LABPICK=null}const fc=window.featCands?featCands():[];
  const draw=()=>`<div class="form">
    <div class="fld"><label for="sT">Title</label><div class="row2"><input id="sT" maxlength="26" value="${st.t}"><button class="ghost" id="sR">Random</button></div></div>
    <div class="fld"><span class="lb">Sound</span><div class="chips">${GENRES.map(g=>`<button class="chip ${st.g===g[0]?'on':''}" data-g="${g[0]}">${g[1]}${g[0]===S.trend?'<small>trending</small>':''}</button>`).join('')}</div></div>
    <div class="fld"><span class="lb">Producer</span><div class="chips">${prods.map(p=>`<button class="chip ${st.p===p.id?'on':''}" data-p="${p.id}">${p.n}<small>${p.q}</small></button>`).join('')}</div></div>
    ${fc.length?`<div class="fld"><span class="lb">Features · up to 3 · ${st.f.length+(S.inv.feat?1:0)} on</span><div class="chips">${fc.map(c=>`<button class="chip ${c.fixed||st.f.includes(c.id)?'on':''} ${c.lock?'lockc':''}" data-f="${c.id}">${c.n}<small>${c.fixed?'paid':c.lock?c.lock:c.cost?usd(c.cost):'free'} · +${c.q}</small></button>`).join('')}</div></div>`:'<p class="desc">No features yet. Make friends, earn respect from rivals, or buy a verse.</p>'}${S.inv.pack?`<p class="desc">Beat pack: ${S.inv.pack} songs boosted.</p>`:''}
    <div class="row2"><button class="cta" id="sGo2">Studio session · make it yourself</button><button class="ghost" id="sGo">Quick record</button></div><p class="desc">Studio session: build the beat by ear, sing the take with your finger, punch in the weak lines, then hear the song you made. Nail it for up to +12 quality, miss and it costs you. Both cost ✝✝.</p></div>`;
  const bind=b=>{b.onclick=e=>{const g=e.target.closest('[data-g]'),p=e.target.closest('[data-p]'),fb=e.target.closest('[data-f]');st.t=$('#sT').value;
    if(fb){const c=fc.find(x=>x.id===fb.dataset.f);if(!c||c.fixed)return;if(c.lock){AU.play('bad');return toast(c.n+': '+c.lock)}const i=st.f.indexOf(c.id);if(i>=0)st.f.splice(i,1);else{if(st.f.length+(S.inv.feat?1:0)>=3){AU.play('bad');return toast('Three features max.')}st.f.push(c.id)}AU.play('click');b.innerHTML=draw()}
    else if(g){st.g=g.dataset.g;AU.play('click');b.innerHTML=draw()}else if(p){st.p=p.dataset.p;{const lb=prods.find(x=>x.id===st.p);if(lb&&lb.g)st.g=lb.g}AU.play('click');b.innerHTML=draw()}
    else if(e.target.id==='sR'){st.t=songName();$('#sT').value=st.t;AU.play('click')}
    else if(e.target.id==='sGo'||e.target.id==='sGo2'){if(S.energy<2){AU.play('bad');return toast('Not enough energy.')}
      const FS=fc.filter(c=>c.fixed||st.f.includes(c.id)),fcost=FS.reduce((a,c)=>a+(c.cost||0),0);if(S.money<fcost){AU.play('bad');return toast(`Those features cost ${usd(fcost)}.`)}
      S.energy-=2;S.money-=fcost;closeSheet();const live=e.target.id==='sGo2';enqueue(async()=>{let bonus=0;const mg=window.studioSession||window.rhythmGame;if(live&&mg){const sc=await mg('Studio session · '+(cleanTxt(st.t)||'untitled'),{words:cleanTxt(st.t),g:st.g,by:st.p==='self'||/^lab:/.test(st.p)?null:prods.find(x=>x.id===st.p).n,keep:1,lab:window.labGet?labGet(st.p):null});bonus=window.perk&&perk('perf')?Math.round(sc*28-9):Math.round(sc*20-8)}else if(window.perk&&perk('quick'))bonus=6
      const pr=prods.find(x=>x.id===st.p);
      let q=bonus+songQ(pr.q)+(st.g===S.genre?3:-4)+(st.g===S.trend?2:0)+rel(st.p)/25+FS.reduce((a,c)=>a+c.q,0)+(FS.length>1?(FS.length-1)*2:0);
      const g=makeSong({t:cleanTxt(st.t)||songName(),g:st.g,p:/^lab:/.test(st.p)?'self':st.p,q:clamp(q,3,99),feat:FS.length?featName(FS.map(c=>c.n)):null});g.fn=FS.length;if(live&&window.TAKES)TAKES.keep(g);
      FS.forEach(c=>{if(c.fixed)delete S.inv.feat;else if(S.rel[c.id])relAdd(c.id,4)});if(FS.length>1)ach('posse_cut');if(window.pizzaCheck)pizzaCheck(g.t,g);
      add('skill',1);if(/^lab:/.test(st.p)){add('prod',1);if(window.labUsed)labUsed(st.p,g)}else if(st.p!=='self')relAdd(st.p,3);else add('prod',1);
      log(`Recorded "${g.t}"${g.feat?' feat. '+g.feat:''} — ${GN(g.g)}, grade <b>${grade(g.q)}</b>.`);
      if(!S.ach.includes('first_song')){ach('first_song');cine('record',{t:g.t})}
      if(window.genreClip)genreClip(g);
      result('In the vault',`"${g.t}"${g.feat?' feat. '+g.feat:''}<br>Grade <b class="grade">${grade(g.q)}</b> · ${GN(g.g)} · prod. ${pr.n}${live?`<br>Live take: ${bonus>=0?'+':''}${bonus} quality`:''}`,'New song','bass');render();save()})}}};
  openSheet('Record a song',draw(),bind);
}
function snippet(g){
  g.snip=true;add('hype',Math.round(g.q/9));add('clout',2);S.leakRisk+=.05;
  log(`Posted a snippet of "${g.t}".`);
  if(chance(g.q/220+S.clout/400)){const ev=EVENTS.find(e=>e.id==='snipviral');fireEvent(ev,{g})}
  else result('Snippet posted',`"${g.t}" — ${fmt(ri(2,40)*Math.max(100,S.fans/20))} views. Comments want the full song.`,'Social','tab');
}
function openProjectForm(){
  const v=vault().sort((a,b)=>b.q-a.q);const sel=new Set(v.slice(0,Math.min(v.length,10)).map(g=>g.id));let title=pick(PROJW);
  const draw=()=>`<div class="form"><div class="fld"><label for="pT">Project title</label><div class="row2"><input id="pT" maxlength="30" value="${title}"><button class="ghost" id="pR">Random</button></div></div>
   <div class="fld"><span class="lb">Tracklist · ${sel.size} songs · ${sel.size>=8?'album':'tape'}</span></div></div>
   ${v.map(g=>`<button class="rw" data-s="${g.id}"><span><b>${sel.has(g.id)?'✱ ':''}${g.t}</b><small>${GN(g.g)}${g.snip?' · snippet out':''}${g.leaked?' · leaked':''}</small></span><span class="cost"><span class="grade">${grade(g.q)}</span></span></button>`).join('')}
   <div class="form"><button class="cta" id="pGo" ${sel.size<4?'disabled':''}>Release it · ✱✱</button></div>`;
  openSheet('Release a project',draw(),b=>{b.onclick=e=>{const s=e.target.closest('[data-s]');const ti=$('#pT');if(ti)title=ti.value;
    if(s){const id=+s.dataset.s;sel.has(id)?sel.delete(id):sel.add(id);AU.play('click');b.innerHTML=draw()}
    else if(e.target.id==='pR'){title=pick(PROJW);$('#pT').value=title}
    else if(e.target.id==='pGo'){if(S.energy<2){AU.play('bad');return toast('Not enough energy.')}S.energy-=2;closeSheet();const songs=v.filter(g=>sel.has(g.id));const p=makeProject(title,songs);releaseProject(p);render();save()}}});
}
function openCatalog(){
  const v=vault(),r=released().sort((a,b)=>b.st-a.st);
  openSheet('Vault & discography',`
   ${S.projects.length?`<div class="shSec">Projects</div><div class="covers">${S.projects.slice().reverse().map(p=>`<figure>${p.cover?`<img src="${p.cover}" alt="Cover of ${p.t}">`:`<div style="aspect-ratio:1;background:#111;border:1px solid var(--ln)"></div>`}<figcaption>${p.t}<small>${p.type} · ${MON[(p.m)%12]} ${2025+Math.floor(p.m/12)}${p.chart?' · #'+p.chart:''}</small></figcaption></figure>`).join('')}</div>`:''}
   <div class="shSec">Vault · ${v.length}</div>${v.length?v.map(g=>`<button class="rw" data-v="${g.id}"><span><b>${g.t}</b><small>${GN(g.g)}${g.feat?' · feat. '+g.feat:''}${g.snip?' · snippet out':''}${g.leaked?' · leaked':''}${g.take?' · your take':''}</small></span><span class="cost"><span class="grade">${grade(g.q)}</span></span></button>`).join(''):'<p class="desc" style="padding:4px 18px">Empty. Go record.</p>'}
   <div class="shSec">Released · ${r.length}</div>${r.map(g=>`<${g.take?`button data-tk="${g.id}"`:'div style="cursor:default"'} class="rw"><span><b>${g.take?'▶ ':''}${g.t}</b><small>${GN(g.g)} · ${fmt(g.mst)} last month${g.plaque?' · gold':''}${g.vid?' · video':''}${g.take?' · your take':''}</small></span><span class="cost">${fmt(g.st)}</span></${g.take?'button':'div'}>`).join('')}`,
   b=>{b.onclick=e=>{const tk=e.target.closest('[data-tk]');if(tk)return TAKES.play(S.songs.find(x=>x.id===+tk.dataset.tk));const el=e.target.closest('[data-v]');if(!el)return;const g=S.songs.find(x=>x.id===+el.dataset.v);
     list(g.t,[...(g.take?[{t:'Play your take',d:'The song exactly how you recorded it.',keep:1,fn:()=>TAKES.play(g)}]:[]),{t:'Drop it as a single',e:1,fn:()=>{releaseSong(g);AU.play('bass');result('Out now',`"${g.t}" is live everywhere.`,'Single','good')}},{t:'Post a snippet',e:1,fn:()=>snippet(g)},{t:'Scrap it',d:'Delete it from the vault forever.',fn:()=>{g.gone=true;log(`Scrapped "${g.t}".`)}}])}});
}

// ---------- career actions ----------
function openShows(){
  list('Book a show',VENUES.map(v=>({t:v.n,d:`${v.d} Cap ${fmt(v.cap)}${v.pay?' · up to '+usd(v.pay):''}`,e:2,lock:S.fans<v.min?`Needs ${fmt(v.min)} fans`:0,keep:window.preShow?1:0,defer:window.preShow?1:0,fn:()=>window.preShow?preShow(v,doShow):doShow(v)})));
}
function doShow(v){
  const SM=window.showMods?showMods(v):{fans:1,pay:1,hp:1};
  const turnout=v.id==='house'?ri(20,40):Math.min(v.cap,Math.round(S.fans*rnd(.015,.05)*(1+S.hype/50)*(v.tm||1)+ri(5,40)));
  const sold=turnout>=v.cap;
  const perf=S.skill*.5+S.rep*.15+S.hype*.15+S.mood*.1+(rel('tre')>60?5:0)+rnd(-10,12)+(window.perfBonus?perfBonus():0);
  const pay=Math.round(v.pay*(turnout/v.cap)*(S.manager?.88:1)*(S.label&&S.label.type==='major'?.6:1)*SM.pay);
  add('fans',Math.round((turnout*(perf/60)*rnd(.3,.8)+(sold?v.cap*.15:0))*SM.fans));add('clout',v.cap/500+(sold?2:0));
  S.money+=pay;add('health',-3*SM.hp);add('mood',perf>45?6:-4);add('heat',S.genre==='rage'?3:1);add('skill',1);add('hype',2);
  S.flags.lastShow=S.months;if(window.DID)DID('show',{v,perf,sold,turnout});ach('first_show');if(sold)ach('sold_out');if(v.id==='arena')ach('arena');
  const L1=v.l1||{house:'A living room. Forty people. One speaker.',basement:'Low ceiling. Sweat on the walls.',club:'A real stage. A real sound guy.',venue:'Your name on the marquee.',arena:'Fifteen thousand phones in the air.'}[v.id];
  cine('show',{v,line1:L1,line2:sold?'Sold out.':`${turnout} people showed up.`,line3:perf>55?'They knew every word.':'Not your best night.'});
  log(`${v.n}: ${turnout}${sold?' (sold out)':''} people${pay?', '+usd(pay):''}. ${perf>55?'Crowd went crazy.':'Rough set.'}`,perf>55?'good':'');
  const evs=SHOW_EVENTS.filter(e=>!e.c||e.c(v));
  if(turnout<15&&v.id!=='house')fireEvent({t:`Only ${turnout} people came`,x:'The room is mostly empty. The bartender is on their phone.',ch:[['Perform like it\'s sold out',s=>{add('skill',2);add('rep',4);return 'Those few people will tell everyone they were there.'}],['Cut the set short',s=>{add('mood',-6);return 'You went home early.'}]]});
  else if(chance(.5))fireEvent(pick(evs));
  else result(v.n,`${turnout} people${sold?' — sold out':''}. ${pay?`You made ${usd(pay)}.`:'You got paid in pizza.'}<br>${perf>55?'They knew every word.':'It was a rough one. You\'ll bounce back.'}`,'Show','crowd');
}
function startTour(){S.tour=3;ach('tour');add('hype',8);cine('tour');log('You went on tour. Three months on the road.','big')}
function pitch(){const g=released().sort((a,b)=>b.rel-a.rel)[0];if(chance(.25+g.q/300)){g.boost+=1.8;add('fans',Math.round(100+S.fans*.03));result('Playlisted',`"${g.t}" landed on a big playlist. Streams are climbing.`,'Career','good')}else result('No luck','The curator left you on read.','Career','bad')}
function shopLabels(){if(S.fans>=40000&&chance(.6))fireEvent(EVENTS.find(e=>e.id==='major'));else if(S.fans>=3000&&chance(.6))fireEvent(EVENTS.find(e=>e.id==='indie'));else result('Nothing yet','You sent 40 emails. Two replies, both "keep us posted."','Career','bad')}
function industryParty(){
  act('club',{industry:1});add('mood',4);const r=Math.random();
  if(r<.35){const rv=pick(S.rivals);relAdd(rv.id,15);result('Industry party',`You ended up talking to ${rv.n} for an hour. Turns out they\'re cool.`,'Network')}
  else if(r<.6){const p=pick(PRODUCERS.filter(p=>p.need>=0));if(!S.rel[p.id]){S.rel[p.id]={n:p.n,role:'Producer',r:35};result('New connect',`You swapped numbers with ${p.n}. You can work with them now.`,'Network','good')}else{relAdd(p.id,10);result('Industry party',`You and ${p.n} talked about a session.`,'Network')}}
  else if(r<.8){fireEvent(pick(PARTY_EVENTS.filter(e=>!e.c||e.c(S))))}
  else{add('clout',3);result('Industry party','You were seen. That counts for something.','Network')}
}

// ---------- social ----------
function fitPic(){act('photo');const d=drip();add('clout',d/15);const f=Math.round(S.fans*d/2500+ri(5,30));add('fans',f);AU.play('flash');
  if(d>70&&chance(.2)){add('fans',Math.round(S.fans*.05));add('clout',5);result('Fit went viral',`Fashion accounts reposted your fit. +${fmt(f+S.fans*.05)} fans.`,'Social','good')}
  else log(`Posted a fit pic. +${fmt(f)} fans.`)}
function goLive(){
  act('live');const r=Math.random();
  if(r<.3){add('fans',Math.round(S.fans*.02+20));add('rep',1);result('Live','Q&A with fans. Somebody asked about your shoes for 20 minutes.','Social')}
  else if(r<.5&&vault().length){const g=pick(vault());g.snip=true;add('hype',12);S.leakRisk+=.08;result('Live',`You played "${g.t}" on live. Screen recordings are everywhere.`,'Social','glitch')}
  else if(r<.7&&window.LIVE&&!LIVE.locked()&&S.fans>=60)enqueue(async()=>{const i=await popup({tag:'Social',title:'Live',text:'<p>A hater keeps requesting to join. Chat is typing "let him in" so fast you can\'t read anything else.</p>',choices:[['Let him in','Argue it out, split screen'],['Block him','Keep it cute']],sfx:'notify'});if(i===0)LIVE.start('troll');else{add('rep',1);add('clout',1);log('Blocked a hater on live. Chat booed. You slept fine.');render()}});
  else if(r<.7){add('clout',5);add('rep',-2);add('heat',3);result('Live','A hater got into it with you. You took the bait. The clip is going around.','Social')}
  else if(r<.85){add('mood',-6);result('Live','4 viewers. One of them was your mom.','Social','bad')}
  else{const rv=pick(S.rivals);relAdd(rv.id,8);add('clout',3);result('Live',`${rv.n} popped into your comments with a fire emoji.`,'Social','good')}
}
function announce(){list('Drop date',[1,2,3].map(n=>({t:`${n} month${n>1?'s':''} from now`,e:1,d:`Hype +${[0,25,18,12][n]}`,fn:()=>{S.promise={m:S.months+n};add('hype',[0,25,18,12][n]);log(`Announced a project for ${MON[(S.month+n)%12]}.`,'good');result('Date announced',`You told the world: ${MON[(S.month+n)%12]}. Release a tape or album by then.`,'Social','impact')}})))}
function readComments(){const good=chance(.4+S.rep/250);add('mood',good?5:-6);
  const lines=good?['"bro is the future of the underground"','"this the type of music you hear before getting jumped in a video game"','"underrated is an understatement"','"the vamp energy is crazy"']:['"mid"','"industry plant fr"','"bro sounds like 6 other people"','"drop the album or log off"'];
  result('The comments',pick(lines),'Social',good?'good':'bad')}

// ---------- people ----------
function person(id){
  const p=S.rel[id];const rows=[];
  if(id==='mom')rows.push({t:'Spend time with her',e:1,fn:()=>{act('mom');relAdd(id,8);add('mood',5);log('Dinner with Mom.')}},{t:'Ask for money',lock:p.r<40?'She\'s not feeling generous':0,fn:()=>{const m=ri(50,300);S.money+=m;relAdd(id,-6);log(`Mom gave you ${usd(m)}. And a look.`)}},{t:'Buy her something nice',cost:Math.max(200,Math.min(20000,Math.round(S.money*.1))),fn:()=>{relAdd(id,15);log('You bought Mom something nice. She cried.','good')}},{t:'Buy her a house',d:'The dream.',cost:250000,lock:S.flags.momHouse?'Already did':0,fn:()=>{S.flags.momHouse=1;relAdd(id,100);add('rep',5);add('mood',20);result('Keys','You handed your mom the keys to a house. Best day of your life.','Family','good')}});
  else if(id==='tre')rows.push({t:'Hang out',e:1,fn:()=>{act('tre');relAdd(id,8);add('mood',6);log('You and Tre drove around all night.')}},{t:'Put him on a song',e:2,fn:()=>{const g=makeSong({feat:'Tre'});relAdd(id,12);result('In the vault',`"${g.t}" feat. Tre. Grade ${grade(g.q)}.`,'New song','bass')}},{t:'Lend him money',cost:300,fn:()=>{relAdd(id,10);log('You lent Tre $300.')}});
  else if(id==='partner')rows.push({t:'Date night',e:1,cost:100,fn:()=>{act('date');relAdd(id,10);add('mood',10);log(`Date night with ${p.n}.`,'good')}},{t:'Break up',fn:()=>{delete S.rel.partner;add('mood',-12);log(`You and ${p.n} broke up.`,'bad')}});
  else if(id==='dez')rows.push({t:'Fire Dez',fn:()=>{S.manager=false;delete S.rel.dez;log('You fired Dez.','bad')}});
  else if(S.rivals.find(r=>r.id===id)){
    rows.push({t:'Diss track',e:2,fn:()=>result('Diss track',dissTrack(id),'Beef','impact')},{t:'Reach out',e:1,fn:()=>{relAdd(id,ri(5,15));log(`You DMed ${p.n}.`)}},{t:'Collab',e:2,lock:p.r<50?'They need to respect you more (50+)':0,fn:()=>{act('collab',{id});const r=S.rivals.find(x=>x.id===id);const g=makeSong({feat:r.n,q:clamp(S.skill*.6+r.sk*.5+rnd(-5,12),5,99)});relAdd(id,10);result('Collab',`"${g.t}" feat. ${r.n} is in the vault. Grade ${grade(g.q)}.`,'New song','bass')}},{t:'Squash the beef',e:1,lock:p.r>=0?'No beef to squash':0,fn:()=>{S.rel[id].r=10;add('rep',2);log(`You and ${p.n} made peace.`)}});
  }else{const pr=PRODUCERS.find(x=>x.id===id);if(pr)rows.push({t:'Cook up a session',d:`Quality ${pr.q}`,e:2,fn:()=>{act('session',{id});const g=makeSong({p:id,q:clamp(songQ(pr.q)+rel(id)/25,3,99)});relAdd(id,4);if(!S.ach.includes('first_song')){ach('first_song');cine('record',{t:g.t})}result('In the vault',`"${g.t}" prod. ${pr.n}. Grade ${grade(g.q)}.`,'New song','bass')}},{t:'Buy a beat pack',d:'Next three songs get a quality bump.',cost:pr.price,lock:id==='vanta'?'Vanta doesn\'t sell beats':0,fn:()=>{S.inv.pack=3;relAdd(id,6);log(`Bought a beat pack from ${pr.n}.`)}},{t:'Hang out',e:1,fn:()=>{relAdd(id,8);add('mood',3);log(`Hung out with ${pr.n}.`)}})}
  if(window.personExtra)personExtra(id,p,rows);
  list(p.n,rows,`<p class="desc" style="padding:10px 18px 0">${p.role} · relationship ${p.r}</p>`);
}

// ---------- life ----------
function party(){act('club');add('mood',12);add('health',-6);add('heat',3);log('You went out. Way out.');if(chance(.5)){const e=pick(PARTY_EVENTS.filter(e=>!e.c||e.c(S)));fireEvent(e)}}
function openShop(){
  const it=[['des:top','Designer top upgrade','Archive-grade version of your top. Drip +6.',2500],['des:bottom','Designer bottoms upgrade','Waxed, zipped, impossible to find. Drip +6.',1800],['des:shoes','Designer shoes upgrade','Red soles. Drip +6.',2200],['neck:cuban','Iced cuban link','Unlocks the iced cuban.',12000],['grill:gold','Gold grill','Unlocks the gold grill.',3000],['grill:ice','Iced grill','Unlocks the iced grill.',15000]];
  list('Archive boutique',it.map(([k,n,d,c])=>{const own=k.startsWith('des:')?S.look.des[k.slice(4)]:S.owned[k];return {t:n,d,cost:own?0:c,lock:own?'Owned':0,fn:()=>{if(k.startsWith('des:'))S.look.des[k.slice(4)]=1;else{S.owned[k]=1;const [sl,v]=k.split(':');S.look[sl]=v}AU.play('cash');log(`Bought: ${n}.`,'good');refreshHome()}}}));
}
function openCars(){list('Car lot',CARS.map(c=>({t:c[1],d:`Clout +${c[3]}`,cost:S.cars.includes(c[0])?0:c[2],lock:S.cars.includes(c[0])?'Owned':0,fn:()=>{S.cars.push(c[0]);act('car',{n:c[1],col:c[4]});add('clout',c[3]);AU.play('cash');result('New whip',`You bought a ${c[1].toLowerCase()}. Upkeep is $150 a month.`,'Assets','cash')}})))}
function openHomes(){list('Real estate',HOMES.map(h=>({t:h[1],d:h[2]?`${usd(h[2])} a month`:'Free. Mom rules apply.',cost:h[0]===S.home||!h[2]?0:h[2],lock:h[0]===S.home?'You live here':0,fn:()=>{S.home=h[0];if(h[0]==='mansion')ach('mansion');cine('move',{n:h[1]});log(`Moved into: ${h[1]}.`,'good')}})))}
function openStudio(){list('Studio upgrades',STUDIO.map(s=>({t:s[1],d:`Song quality +${s[3]}`,cost:S.studio>=s[0]?0:s[2],lock:S.studio>=s[0]?'Owned':S.studio<s[0]-1?'Buy the previous upgrade first':0,fn:()=>{S.studio=s[0];AU.play('cash');log(`Studio upgrade: ${s[1]}.`,'good')}})))}
function refreshHome(){if(!$('#game').classList.contains('on'))return;G3.mount($('#gHost'));const [sc,o]=homeScene();G3.setScene(sc,Object.assign({carCol:carCol()},o),S.look);render()}

// ---------- creator / wardrobe ----------
const CTABS=[['identity','Identity'],['head','Head'],['body','Fit'],['extras','Extras'],['presets','Presets']];
function cyc(label,key,opts,val,locked){const i=opts.findIndex(o=>o[0]===val);const o=opts[Math.max(0,i)];const lk=locked&&locked(key,o[0]);return `<div class="fld"><span class="lb">${label}</span><div class="cyc"><button data-cy="${key}" data-d="-1" aria-label="Previous ${label}">◀</button><span>${o[1]}${lk?`<small>${lk}</small>`:''}</span><button data-cy="${key}" data-d="1" aria-label="Next ${label}">▶</button></div></div>`}
function sw(label,key,cols,val){return `<div class="fld"><span class="lb">${label}</span><div class="sw">${cols.map(c=>`<button data-sw="${key}" data-v="${c}" class="${c===val?'on':''}" style="background:${c}" aria-label="${label} ${c}"></button>`).join('')}</div></div>`}
function lockedFor(key,v){const k=key+':'+v;if(!LOCKED[k])return '';if(S&&S.owned[k])return '';if(window.SECRET_LOCK&&SECRET_LOCK[k])return 'Locked · ???';if(TROPHY[k])return 'Locked · take it from '+TROPHY[k];if(window.FGIFT&&FGIFT[k])return 'Locked · become close friends with '+FGIFT[k];return `Locked · ${usd(LOCKED[k])} at the boutique`}
function drawCreator(){
  const L=CR.look;
  $('#cTabs').innerHTML=CTABS.concat(window.CTABX||[]).filter(t=>!(wardrobe&&(t[0]==='identity'||t[2]))).map(t=>`<button data-t="${t[0]}" class="${crTab===t[0]?'on':''}">${t[1]}</button>`).join('');
  let h='';
  if(crTab==='identity'){
    h=`<div class="fld"><label for="crName">Real name</label><input id="crName" maxlength="20" value="${CR.name}"></div>
      <div class="fld"><label for="crStage">Rap name</label><div class="row2"><input id="crStage" maxlength="20" value="${CR.stage}"><button class="ghost" id="crRnd">Random</button></div></div>
      ${cyc('Hometown','city',CITIES.map(c=>[c,c]),CR.city)}
      ${cyc('Your sound','genre',GENRES.map(g=>[g[0],g[1]]),CR.genre)}<p class="desc">${GENRES.find(g=>g[0]===CR.genre)[2]}</p>
      ${cyc('Origin','origin',ORIGINS.map(o=>[o[0],o[1]]),CR.origin)}<p class="desc">${ORIGINS.find(o=>o[0]===CR.origin)[2]}</p>`;
  }else if(crTab==='head'){
    h=sw('Skin tone','skin',SKINS,L.skin)+cyc('Hair','hair',OPT.hair,L.hair)+sw('Hair colour','hairCol',HAIRC,L.hairCol)+cyc('Tips','hairTip',OPT.hairTip,L.hairTip)+cyc('Headwear','hat',OPT.hat,L.hat,lockedFor)+sw('Headwear colour','hatCol',DROP.sw('hat',L.hat),L.hatCol)+cyc('Eyewear','eyes',OPT.eyes,L.eyes)+cyc('Facial hair','beard',OPT.beard,L.beard||'none')+cyc('Brows','brows',OPT.brows,L.brows||'natural')+cyc('Lashes','lash',OPT.lash,L.lash||'none');
  }else if(crTab==='body'){
    h=cyc('Top','top',OPT.top,L.top,lockedFor)+sw('Top colour','topCol',DROP.sw('top',L.top),L.topCol)+cyc('Bottoms','bottom',OPT.bottom,L.bottom,lockedFor)+sw('Bottoms colour','botCol',DROP.sw('bottom',L.bottom),L.botCol)+cyc('Shoes','shoes',OPT.shoes,L.shoes,lockedFor)+sw('Shoe colour','shoeCol',DROP.sw('shoes',L.shoes),L.shoeCol);
  }else if(crTab==='extras'){
    h=cyc('Neck','neck',OPT.neck,L.neck,lockedFor)+cyc('Face tattoos','face',OPT.face,L.face)+cyc('Piercings','pierce',OPT.pierce,L.pierce)+cyc('Grill','grill',OPT.grill,L.grill,lockedFor)+cyc('Gloves','gloves',OPT.gloves,L.gloves)+cyc('Earrings','ears',OPT.ears,L.ears||'none')+cyc('Wrist','wrist',OPT.wrist,L.wrist||'none')+cyc('Arm tattoos','tats',OPT.tats,L.tats||'none')+cyc('Neck tattoo','ntat',OPT.ntat,L.ntat||'none')+cyc('Bag','bag',OPT.bag,L.bag||'none',lockedFor)+cyc('In hand','hold',OPT.hold,L.hold||'none');
  }else if(window.CTABH&&CTABH[crTab]){h=CTABH[crTab](CR)
  }else{
    h=`<p class="desc">Starting points based on what the 2025–26 underground actually wears. Tweak anything after.</p><div class="chips">${PRESETS.map((p,i)=>`<button class="chip" data-pr="${i}">${p[0]}</button>`).join('')}</div><button class="ghost" id="crShuffle">Randomize everything</button>`;
  }
  $('#cBody').innerHTML=h;
  $('#cDrip').innerHTML=`Drip <b>${drip(L)}</b>`;
  $('#cTitle').textContent=wardrobe?'Wardrobe':'Create your artist';
  $('#cGo').textContent=wardrobe?'Save the fit':CR&&CR.heir?'Carry on the name':'Begin your story';
  $('#cBack').textContent=wardrobe?'Cancel':'Back';
}
function isLocked(key,v){const k=key+':'+v;return LOCKED[k]&&!(S&&S.owned[k])}
function updLook(){G3.swap(CR.look);$('#cDrip').innerHTML=`Drip <b>${drip(CR.look)}</b>`}
$('#cTabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;crTab=b.dataset.t;AU.play('tab');drawCreator()};
$('#cBody').addEventListener('input',e=>{if(e.target.id==='crName')CR.name=e.target.value;if(e.target.id==='crStage')CR.stage=e.target.value});
$('#cBody').onclick=e=>{
  const c=e.target.closest('[data-cy]'),s=e.target.closest('[data-sw]'),p=e.target.closest('[data-pr]');
  if(c){const k=c.dataset.cy,d=+c.dataset.d;
    const src={city:CITIES.map(x=>[x]),genre:GENRES,origin:ORIGINS}[k]||OPT[k];const tgt=['city','genre','origin'].includes(k)?CR:CR.look;
    let i=src.findIndex(o=>o[0]===tgt[k]);for(let n=0;n<src.length;n++){i=(i+d+src.length)%src.length;if(!(tgt===CR.look&&isLocked(k,src[i][0])))break}
    tgt[k]=src[i][0];if(tgt===CR.look)DROP.dress(tgt,k,tgt[k]);AU.play('click');drawCreator();if(tgt===CR.look)updLook()}
  else if(s){CR.look[s.dataset.sw]=s.dataset.v;AU.play('click');drawCreator();updLook()}
  else if(p){Object.assign(CR.look,PRESETS[+p.dataset.pr][1]);AU.play('tab');drawCreator();updLook()}
  else if(e.target.id==='crRnd'){CR.stage=stageName();AU.play('click');drawCreator()}
  else if(e.target.id==='crShuffle'){randomLook(CR.look);AU.play('tab');drawCreator();updLook()}
};
function randomLook(L){for(const k in OPT){const o=OPT[k].filter(x=>!isLocked(k,x[0]));L[k]=pick(o)[0]}L.skin=pick(SKINS);L.hairCol=pick(HAIRC);['topCol','botCol','shoeCol','hatCol'].forEach(k=>L[k]=pick(SWATCH));if(chance(.5))L.topCol='#0b0b0c';if(chance(.5))L.botCol='#0b0b0c';return L}
$('#rotL').onclick=()=>{G3.yaw(-.6);AU.play('click')};$('#rotR').onclick=()=>{G3.yaw(.6);AU.play('click')};
// model-sheet viewer: A-pose, front/side/back, turnaround, clay, mesh lines
const CRV={sheet:false,clay:false,view:null,shoe:false};
function crScene(){G3.setScene('dress',{pm:'apose'},CR.look);if(CRV.sheet)G3.setSheet(true);if(CRV.clay)G3.setClay(true);if(CRV.view!=null&&!CRV.sheet)G3.view(CRV.view);if(CRV.shoe&&!CRV.sheet)shoeCam(1);drawViewBar()}
// close-up on the shoes; the arrows still turn them
function shoeCam(on){if(on){const c=[0,.37,.82],t=[0,.05,.06];G3.view(.75);G3.shot(c,c,t,t,1)}else{G3.camReset();G3.view(CRV.view)}}
function drawViewBar(){const vb=$('#cViewBar');if(!vb)return;const on=(c)=>c?' on':'',sh=CRV.sheet;
  vb.innerHTML=`<div class="vb1">${[['Front',0],['Side',Math.PI/2],['Back',Math.PI]].map(([n,a])=>`<button data-vw="${a}" class="${!sh&&!CRV.shoe&&CRV.view===a?'on':''}" ${sh?'disabled':''}>${n}</button>`).join('')}<button data-vw="shoe" class="${!sh&&CRV.shoe?'on':''}" ${sh?'disabled':''}>Shoes</button></div>
    <div class="vb2"><button data-vt="sheet" class="${on(sh)}" aria-pressed="${sh}">Turnaround</button><button data-vt="clay" class="${on(CRV.clay)}" aria-pressed="${CRV.clay}">Clay</button><button data-vt="wire" class="${on(G3.wire)}" aria-pressed="${G3.wire}">Mesh</button></div>`}
$('#cViewBar').onclick=e=>{const v=e.target.closest('[data-vw]'),t=e.target.closest('[data-vt]');if(!v&&!t)return;AU.play('click');
  if(v&&v.dataset.vw==='shoe'){CRV.shoe=!CRV.shoe;shoeCam(CRV.shoe)}
  else if(v){if(CRV.shoe){CRV.shoe=false;CRV.view=null;G3.camReset()}const a=+v.dataset.vw;CRV.view=CRV.view===a?null:a;G3.view(CRV.view)}
  else{const k=t.dataset.vt;if(k==='sheet'){if(CRV.shoe){CRV.shoe=false;G3.camReset()}CRV.sheet=!CRV.sheet;G3.setSheet(CRV.sheet);if(!CRV.sheet&&CRV.view!=null)G3.view(CRV.view)}else if(k==='clay'){CRV.clay=!CRV.clay;G3.setClay(CRV.clay)}else G3.setWire(!G3.wire)}
  drawViewBar()};
{let dx=null;const h=$('#cHost');h.addEventListener('pointerdown',e=>{dx=e.clientX});window.addEventListener('pointerup',()=>dx=null);h.addEventListener('pointermove',e=>{if(dx==null)return;G3.yaw((e.clientX-dx)*.012);dx=e.clientX})}
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id))}
function openCreator(pre){
  wardrobe=false;crTab='identity';
  CR={name:pick(NAMES),stage:stageName(),city:pick(CITIES),genre:'rage',origin:'bedroom',look:Object.assign(JSON.parse(JSON.stringify(DEFLOOK)),PRESETS[0][1])};
  if(pre)Object.assign(CR,pre);
  show('creator');G3.mount($('#cHost'));crScene();AU.home();drawCreator();
}
function openWardrobe(){
  closeSheet();wardrobe=true;crTab='head';CR={look:JSON.parse(JSON.stringify(S.look))};
  show('creator');G3.mount($('#cHost'));crScene();drawCreator();
}
$('#cBack').onclick=()=>{AU.play('close');if(wardrobe){show('game');refreshHome()}else goTitle()};
$('#cGo').onclick=()=>{
  AU.play('impact');
  if(wardrobe){S.look=CR.look;add('mood',2);log(`New fit. Drip ${drip()}.`);show('game');refreshHome();save();return}
  CR.name=cleanTxt(CR.name,20)||pick(NAMES);CR.stage=cleanTxt(CR.stage,20)||stageName();
  S=window.S=newState(CR);if(CR.heir&&window.applyHeir)applyHeir(S,CR.heir);group();if(window.onNewLife)onNewLife(S,CR);
  log(`You are <b>${S.name}</b>, ${S.age}, from ${S.city}. You go by <b>${S.stage}</b>.`,'big');
  log(`Your sound: ${GN(S.genre)}. The scene right now is obsessed with ${GN(S.trend)}.`);
  log('Tip: Studio → Record a song. Then hit Next month.');
  startGame(CR.heir?'heir':true);
};
function startGame(intro){
  if(window.ensureState)ensureState();
  show('game');G3.mount($('#gHost'));const [sc,o]=homeScene();G3.setScene(sc,Object.assign({carCol:carCol()},o),S.look);
  renderLog();render();save();AU.home();
  if(intro)enqueue(()=>runCine(intro==='heir'&&CINE.heir_intro?'heir_intro':'intro'));
}

// ---------- title / boot ----------
function goTitle(){
  show('title');G3.mount($('#tHost'));G3.setScene('street',{label:''},Object.assign(JSON.parse(JSON.stringify(DEFLOOK)),{skin:pick(SKINS)},pick(PRESETS)[1]));
  if(innerWidth<700)G3.shot([1,1.3,4.4],[.7,1.4,3.8],[-.75,2.05,0],[-.7,2.1,0],40);else G3.shot([1.2,1.15,4.4],[.6,1.4,3.1],[-1.25,1.35,0],[-1.05,1.45,0],40);
  $('#mCont').disabled=!load();$('#mSound').textContent='Music: '+(AU.on.music?'on':'off');AU.home();$('#mGfx').textContent='Graphics: '+G3.qualityName;
}
$('#mNew').onclick=()=>{AU.play('impact');openCreator()};
$('#mCont').onclick=()=>{const s=load();if(!s)return;AU.play('impact');S=window.S=s;S.opts=S.opts||{cine:true};startGame(false)};
$('#mSound').onclick=()=>{AU.setOn('music',!AU.on.music);$('#mSound').textContent='Music: '+(AU.on.music?'on':'off')};
$('#mGfx').onclick=()=>{AU.play('click');G3.cycleQuality();goTitle()};
$('#bootBtn').onclick=()=>{
  AU.init();AU.play('boot');$('#bootBtn').style.visibility='hidden';$('#bootLogo').classList.add('lit');
  setTimeout(()=>{goTitle()},2600);
};
if(G3.ok&&!window.G3_NODYN){const nl=[{look:DEFLOOK,mode:'talk'}];G3.warm([['street',{npcs:nl}],['bedroom',{}],['dress',{}],['stage',{size:'club',npcs:nl}],['studio',{npcs:nl}],['club',{npcs:nl}],['stage',{size:'big'}]],()=>$('#boot').classList.contains('on'))}
if(!G3.ok)toast('3D could not start in this browser. The game still works without graphics.','Notice');
}
