// UNDAGROUND v12.0 · nothing to see here.
(()=>{
const esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
Object.assign(ACH,{mo_one:'Side A',mo_all:'Mothlight'});SECRET_ACH.mo_one=SECRET_ACH.mo_all=1;
const T0=()=>({t:{},end:null}),mo=()=>{if(!S)return T0();if(!S.moth)S.moth=T0();return S.moth},has=n=>!!mo().t[n],six=()=>[1,2,3,4,5,6].every(has);
const TAPES=[null,
 ['Side A','A cheap mic and a kid\'s voice, maybe seventeen. "This is Mothlight. If you\'re hearing this I either made it or I moved out." Then a melody, picked out slow on eight keys.','On the inside of the case, in pencil: <b>1 5 4 7</b>.'],
 ['Side B','You flip the tape over. You never noticed it had a side B. "Okay. So you can play. People ask why there\'s no snare on my stuff. There was never a snare in my chest."','On the label: <b>98 BPM. NO SNARE.</b>'],
 ['The rough','A stranger sent you a file with no name. It\'s your beat, but older. They made the same one, thirty years ago. "I sold the last copies out of a trunk by the lake in <b>Cleveland</b>. Whoever wins the circle gets one. That was the rule."','The file was created on a day that hasn\'t happened yet. Probably a glitch.'],
 ['The trunk copy','The man who gave it to you was whistling the melody before you said anything. "They\'d be about fifty now," he said. On the tape: quarters dropping, buttons, somebody laughing. "Nobody ever beat me on that train."','Somebody wrote on the sleeve: <b>MTH · 1000</b>.'],
 ['The coin door','It was taped inside the cabinet, behind the coin box. "I pressed one record. One. <b>White sleeve, no name on it.</b> If you find it in a crate, don\'t let them charge you more than a dollar."','It smells like quarters.'],
 ['White label','One side is silence. The other side is the whole album, start to finish, and it\'s the best thing you\'ve ever heard. At the end: "I quit \'cause I got everything I wanted out of it. I still go home every <b>October</b>, though. I look up at the windows and see who\'s awake."','Hand-numbered. 1 of 1.'],
 ['The last one','"Hey. You left your light on."','Still warm from somebody\'s pocket.']];
const get=(n,how)=>{const m=mo();if(m.t[n])return;m.t[n]=1;if(n===1)ach('mo_one');log(how||'You found a tape.','good');AU.play('impact');save()};
const card=n=>popup({tag:'A tape',title:TAPES[n][0],text:`<p>${TAPES[n][1]}</p><p>${TAPES[n][2]}</p>`,choices:['Play it','Put it away'],sfx:'scratch'}).then(i=>{if(i===0)spin(n)});
// what it sounds like: eight keys, a kick, and tape hiss
const K8=[60,62,63,65,67,68,70,72],MOT=[0,4,3,6,4,2,3,1];
function spin(n){AU.init();const md=AU.mode;AU.music(null);const slow=1-n*.02;AU.rig.start(98,(i,t,sp)=>{const I=AU.rig.I,w=Math.sin(i*.21)*.0;if(i%2===0)I.h(t,.012);const k=i%32;if(k%4===0){const j=MOT[k/4]+(n>3&&i%64>31?1:0);I.bell(t,K8[j%8]+(n===7?12:0),1.3,.09);if(n>1)I.keys(t+sp*.12,[K8[j%8]-12],1.4,.05)}if(n>1&&i%8===0)I.k(t,.3);if(n>2&&i%16===10)I.k(t,.2);if(n>3&&k%16===0)I.saw(t,[K8[MOT[k/4]]-12,K8[(MOT[k/4]+4)%8]-12],sp*15,.045,{a:.5,cut:900,voices:[-9,9]});if(n>5&&i%4===2)I.sq(t,K8[(MOT[(k/4|0)]+2)%8]+12,.12,.025);if(i===(n>5?191:95))setTimeout(()=>{if(AU.rig.on)AU.rig.stop();if(md)AU.music(md);else AU.home()},400)})}
function deck(){const m=mo(),A=PAGE('Tapes',{done:()=>{if(AU.rig.on){AU.rig.stop();AU.home()}}});A.B.innerHTML=`<p class="cuNote">A shoebox. Nobody else needs to know about this.</p><div class="moT">${[1,2,3,4,5,6,7].map(n=>m.t[n]?`<button type="button" data-t="${n}"><i></i><b>${TAPES[n][0]}</b><small>${TAPES[n][2]}</small></button>`:'<div class="no"><i></i><b>·</b></div>').join('')}</div><p class="cuNote" id="moX"></p>`;A.B.onclick=e=>{const b=e.target.closest('[data-t]');if(b){spin(+b.dataset.t);A.Q('#moX').innerHTML=TAPES[+b.dataset.t][1]}}}

// ---------- where they are ----------
window.HIDLOOK=(id,n)=>{const m=mo();
  if((id==='bed'||id==='couch')&&n===3&&!has(1))return 'There\'s something hard behind it. You can touch it with two fingers. You can\'t get it out.';
  if((id==='bed'||id==='couch')&&n>=4&&!has(1)){get(1,'You found a tape that isn\'t yours.');setTimeout(()=>card(1),300);return 'You finally get it out. It\'s a cassette. It isn\'t yours, and it was here before you.'}
  if((id==='window'||id==='door')&&six()&&!has(7)&&S.month===9){get(7,'Somebody was standing under the streetlight.');setTimeout(()=>meet(),500);return 'Somebody is standing under the streetlight, looking up at the windows one at a time. They get to yours and stop.'}
  if(id==='window'&&has(1)&&n%5===0)return 'A moth keeps throwing itself at the streetlight. It\'s been there all night. It doesn\'t look tired.';
  return null};
window.HIDKEYS=h=>{const q=h.slice(-4).join('');if(q!=='0436')return null;if(!has(1))return 'Where do you know that from?';if(has(2))return 'It still sounds like somebody else\'s room.';get(2,'The tape has a side B.');setTimeout(()=>card(2),900);return 'You stop. You know that one. You go and get the tape.'};
window.HIDBEAT=b=>{const sn=(b.p.A.s+(b.p.B||b.p.A).s).replace(/\./g,'').length;if(!has(2)||has(3)||sn||b.p.bpm!==98)return;get(3,'Somebody sent you a file.');enqueue(()=>card(3))};
window.HIDCYPH=(c,s)=>{if(c!=='Cleveland'||s<.6||!has(3)||has(4))return '';get(4,'A man in Cleveland gave you a tape.');enqueue(()=>card(4));return 'An older man waits until everybody leaves. He\'s whistling something. He hands you a tape and walks off toward the lake.'};
window.HIDTOP=()=>has(4)&&!has(5)?'MTH 1000 · TOP SCORE':'';
window.HIDARC=s=>{if(s<1000||!has(4)||has(5))return;get(5,'The coin door popped open.');setTimeout(()=>card(5),500)};
window.HIDREC={w0:['w0','','','','psych',4]};
window.HIDDIG=c=>has(5)&&!has(6)&&chance(c==='Cleveland'?.8:.5)?{r:HIDREC.w0,p:1,feel:'It\'s all here. The melody, the room, the kid. You forget you\'re in a store.',hid(){S.recs.w0=1;get(6,'You paid a dollar for it.');enqueue(()=>card(6))}}:null;
window.HIDSPOT=(sc,sp,look,act)=>{if(six()&&!has(7)&&S.month===9)sp.push({id:'door',n:'Somebody\'s outside',p:sc==='mansion'?[3.5,1.2,-5.8]:sc==='studio'?[-3.4,1.4,1.6]:[1.62,1.4,-2.9],a:()=>[act('Look','',()=>look('door'),{say:1})]})};
// an old poster under everybody else's
let art=null;window.HIDWALL=c=>{if(has(6)||!chance(c==='Cleveland'?.7:.14))return null;if(!art){art=document.createElement('canvas');art.width=110;art.height=150;const x=art.getContext('2d');x.fillStyle='#b8ad93';x.fillRect(0,0,110,150);x.fillStyle='#2a251c';x.textAlign='center';x.font='900 15px Archivo,Arial,sans-serif';x.fillText('MOTHLIGHT',55,24);for(const s of[-1,1]){x.beginPath();x.moveTo(55,60);x.quadraticCurveTo(55+s*46,30,55+s*42,72);x.quadraticCurveTo(55+s*26,96,55,84);x.fill()}x.fillRect(53,52,4,46);x.font='9px monospace';x.fillText('ONE NIGHT · FREE',55,128);x.fillText('OCT 9',55,141);x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(110,0);x.lineTo(78,0);x.lineTo(96,22);x.lineTo(110,40);x.fill();x.beginPath();x.moveTo(0,150);x.lineTo(0,112);x.lineTo(14,131);x.lineTo(33,150);x.fill()}
  return {at:4+Math.floor(Math.random()*3),draw:(x,a,b,w,h)=>{x.save();x.globalAlpha=.8;x.translate(a,b);x.rotate(.03);x.drawImage(art,-w*.5,-h*.5,w,h);x.restore()}}};

// ---------- the last one ----------
const LOOK=()=>Object.assign(JSON.parse(JSON.stringify(DEFLOOK)),{skin:'#7a4b30',hair:'locsshort',hairCol:'#8f8b84',top:'puffer',topCol:'#3a3f34',bottom:'cargo',botCol:'#2a2825',shoes:'boots',shoeCol:'#3a2a1a',eyes:'rimless',neck:'none',hat:'none'});
if(window.mkScene)CINE.mothlight=mkScene({scene:'street',opts:()=>({label:'October. 3:40 AM',npcs:[{look:LOOK(),mode:'talk'}]}),music:null,lines:s=>['You go down without a coat. They\'re still there.','"You\'re the one with the light on." Same voice. Thirty years lower.','"Everybody thinks something happened to me. Nothing happened to me. I got to be a person."','"So what do you want to do with it?"']});
function meet(){fireEvent({t:'Mothlight',cine:'mothlight',rare:1,x:'They hold out one more tape. It\'s still warm.',ch:[
  ['Put the album out, with their name on it',s=>{mo().end='out';const f=Math.round(4000+s.fans*.18);add('fans',f);add('clout',12);add('rep',6);s.money+=Math.round(2000+s.fans*.05);done();return `By the weekend people are crying about it in languages you don't speak. They ask you who Mothlight is and you say, "Somebody who used to live here." +${fmt(f)} fans. You never see them again. Every October, somebody leaves flowers under the streetlight.`}],
  ['Keep it between the two of you',s=>{mo().end='keep';add('rep',12);add('mood',15);link();done();return 'They laugh for the first time. "Good answer." They write a number on your hand. Now, when you need a beat, there\'s somebody you can call. Don\'t tell anyone who made it.'}],
  ['Ask them for one more song',s=>{mo().end='song';const g=makeSong({t:'OCTOBER',feat:'Mothlight',g:'dark',q:Math.max(93,Math.min(99,s.skill+18))});done();return `You record it before the sun comes up, one take, no snare. "${g.t}" is in your vault. They're gone before you finish listening back.`}]]});}
function done(){ach('mo_all');if(window.giveDecor)giveDecor('reel');XP(200);try{LEGACY().moth=(LEGACY().moth||0)+1}catch(e){}}
const PM={id:'moth',n:'Mothlight',q:91,need:-1,price:0,d:'They don\'t do interviews. They don\'t do anything. They\'ll do this.'};
function link(){if(!PRODUCERS.includes(PM))PRODUCERS.push(PM);if(!S.rel.moth)S.rel.moth={n:'Mothlight',role:'Producer',r:62}}
const oU=window.unlockedProducers;window.unlockedProducers=()=>{const l=oU().filter(p=>p!==PM);return S&&mo().end==='keep'&&S.rel.moth?l.concat(PM):l};
const oE=window.ensureState;window.ensureState=()=>{oE&&oE();if(!S)return;const m=mo();if(!m.t)m.t={};const i=PRODUCERS.indexOf(PM);if(m.end==='keep')link();else if(i>=0)PRODUCERS.splice(i,1)};
const oL=EXTRA.Life;EXTRA.Life=()=>{const r=oL?oL():[];return S&&has(1)&&!(S.jail>0)?r.concat([{sec:'·'},{t:'A shoebox',d:'Under the bed, where you left it.',fn:deck}]):r};
})();
