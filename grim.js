// UNDAGROUND · 2GRIMEYY — a secret boss who only shows up after you name a song "trash".
// A made-up character: everyone knows he can't rap except him. Style reference only: the loud, distorted,
// polarizing internet sound of 2slimey. His name, crew (GRIME TIME), lines and garage are invented.
// His theme is a clip supplied by the player (private use only). The fight is meant to be comically easy (bossloot.js: Level 0).
(()=>{
if(!window.LADDER||!window.BOSSES||!BOSSES.grim)return;
const LD=window.LADDER,pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=()=>S&&S.bosses&&S.bosses.grim;
const live=()=>LD.live('grim');
const meet=()=>{LD.met('grim');const b=st();if(b&&b.aura>35)b.aura=35};
const face=(l0,l1,l2)=>()=>({l0,l1:pk(l1),l2});
const EV=[
{id:'grim_intro',w:0,once:1,c:s=>false,cine:'grim_intro',t:'2GRIMEYY',
 x:(s,c)=>`<p>You named a song <b>"${esc(c&&c.t||'trash')}"</b>. Ten minutes later, a DM: <i>"yo. trash is MY word. everybody's been calling my songs that for years. I took it back. you can't just use it."</i></p><p>It's from <b>2grimeyy</b>. 1,400 fans, a green tote bag, a snakeskin shirt and an unshakeable belief that he is the greatest rapper alive. Nobody agrees. He has never noticed.</p>`,
 ch:[['"Your word?"',s=>{meet();return 'He sends a screenshot of every comment that ever called his music trash. There are hundreds. "Garage. Saturday. TRIAL VERSION. Bring your worst." Secret boss unlocked.'}],
     ['"It\'s just a word"',s=>{meet();relAdd('grim',-3);return '"It\'s MY word." He has been called trash more than anyone alive. He is weirdly proud of it. He challenges you to a battle. Secret boss unlocked.'}],
     ['Ask to hear his music',s=>{meet();add('mood',-3);return 'He sent nine songs. One of them is just the beat with him breathing on it. Your ears are ringing. Secret boss unlocked.'}]]},
{id:'grim_post',w:4,cd:6,c:s=>live(),cine:'grim_face',pre:face('His story, posted at 4 AM: a ranking of the top five rappers alive.',['Number one: me. Two: me. Three: me. Four: me. Five: whoever beats me. So, me.','I\'m not cocky. I\'m accurate.','The list is final. I made it.'],'Your name isn\'t on it. Neither is anyone\'s. It\'s just him, four times, and a question mark.'),t:'Top five',
 x:()=>'<p>2grimeyy posted his "top 5 rappers alive." It\'s him four times and a question mark. 31 people liked it. 30 of them were laughing.</p>',
 ch:[['Quote it: "who?"',s=>{LD.skWin('grim',12);add('clout',3);add('fans',Math.round(60+s.fans*.01));return `Your "who?" got more likes than his whole account. He replied "you know who." Nobody does.${LD.auraTxt('grim')}`}],
     ['Like it',s=>{relAdd('grim',6);add('mood',2);return 'He screenshotted your like and made it his profile picture. "INDUSTRY CO-SIGN."'}]]},
{id:'grim_review',w:3,cd:10,c:s=>live()&&released().length>0,cine:'grim_face',pre:face('He\'s live. Three viewers. One of them is his mom\'s account.',['This song? Muddy mix. Honestly unlistenable. Two out of ten.','I could hear the vocals. That\'s a mixing problem.','Where are the other 46 layers?'],'Behind him, his own speaker is visibly clipping.'),t:'Review',
 x:()=>`<p>2grimeyy reviewed <b>"${esc((released().slice().sort((a,b)=>b.rel-a.rel)[0]||{}).t||'your song')}"</b> on stream. Verdict: "muddy mix, unlistenable, 2/10." His own beat was clipping the entire time he said it.</p>`,
 ch:[['Send him a mixing tutorial',s=>{LD.skWin('grim',12);add('rep',2);return `He watched it. On stream. He learned what a limiter is. He's furious about it.${LD.auraTxt('grim')}`}],
     ['Let it go',s=>{add('mood',2);return 'Two out of ten from 2grimeyy is basically a Grammy. You framed it in your head.'}]]},
{id:'grim_open',w:3,cd:12,c:s=>live()&&s.fans>1500,cine:'grim_face',pre:face('He\'s waiting outside your show with a speaker on his shoulder.',['Let me open. I\'ll warm them up. Nobody warms up a crowd like me.','I\'ll do five minutes. Fifteen max. Forty if they\'re feeling it.','Your fans need to hear real music before they hear yours.'],'The speaker is already on. It\'s already clipping.'),t:'Opening act',
 x:()=>'<p>2grimeyy wants to open your show. "Five minutes. Maybe forty." He brought his own speaker. It\'s already on.</p>',
 ch:[['Let him open',s=>{relAdd('grim',10);add('fans',Math.round(40+s.fans*.004));add('hype',2);return 'He played for 38 minutes. The crowd started a chant. It was your name. It was "bring them out." He thinks it was for him.'}],
     ['"Absolutely not"',s=>{LD.skWin('grim',10);add('clout',2);return `He played outside on the sidewalk instead. Somebody called noise control. On him. Not your show.${LD.auraTxt('grim')}`}]]},
LD.callout('grim','2GRIMEYY called you out',()=>'<p>A flyer under your door, hand-drawn in marker: <b>"TRIAL VERSION. ME VS YOU. MY GARAGE. SATURDAY. BRING SNACKS."</b> There\'s a map. The map is wrong.</p><p>Secret boss: 2grimeyy wants the fight.</p>'),
LD.after('grim','A text from 2grimeyy','"rematch? no? ok. feature then. my fans would love it. all 1,400 of them. (it\'s 1,380 now.)"','2grimeyy')
];
EV.forEach(e=>{if(e)EVENTS.push(e)});
})();
