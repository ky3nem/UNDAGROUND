// UNDAGROUND · THE BOSS LADDER — Sunny (boss 1) and Jolly Santuna (boss 2) stand between you and Ben Boatson (boss 3, in boss.js).
// Fictional characters: their names, crews (PURPLE HOLLOW, DOLLHOUSE), venues and every line here are made up.
// Sunny is a slowed-down lean-sipper plugg act; Jolly is an emo rapper. Each has a sampled theme song (themes.js).
(()=>{
const pk=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAT=()=>!!(S&&S.opts&&S.opts.mature!==false&&S.age>=18);
const LOOK=id=>Object.assign({},DEFLOOK,RIVALS.find(r=>r.id===id).look);
const riv=id=>S.rivals.find(r=>r.id===id);
const st=id=>S&&S.bosses&&S.bosses[id];
const power=()=>clamp((S.skill+S.rep*.5+S.clout*.4+Math.min(30,Math.log10(Math.max(10,S.fans))*5))/170,.35,1.15);
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const fk=n=>n>=1000?Math.round(n/1000)+'K':String(n);

// ---------- the two lieutenants ----------
const BOSS={
 sunny:{n:'Sunny',N:'SUNNY',s:'he',o:'him',p:'his',tier:'Boss 1 of 4',role:'Sips slow, runs the Hollow',crew:'PURPLE HOLLOW',fight:'SLOWED DOWN',venue:'a purple-lit house party in the Hollow',size:'house',music:'sunny',theme:'sunny',scale:1,eye:1.74,
  base:29,k:.52,dm:1.34,hm:.8,bpm:142,spd:1.18,fans:25000,fansLo:8000,cap:600000,
  trophy:'neck:crosses',slot:'neck',val:'crosses',trophyName:'silver cross chain',ach:{met:'sunny_met',beat:'sundown'},
  purse:s=>Math.round(8000+s.fans*.1),
  tagline:'sips slow, runs the Hollow',
  intro:['A house party in the Hollow. Purple bulbs in every socket, smoke hanging still, the beat slowed way down.','Sunny. First boss of the underground.','You came all the way out here to see me? Slow down. You\'re moving too fast for the Hollow.','Half the room turns around to look at you. Nobody hurries.','We move slow. We still win.'],
  taunts:['Slow down. You\'ve been rushing your whole life.','Everything I make is slowed and throwed.','I sip, I float, I win. You just sweat.','Purple cup, gold heart, camo everything.'],
  fightWide:'SLOWED DOWN. The whole house is glowing purple. Every speaker in the Hollow on one aux.',
  pitch:'SLOWED DOWN in the Hollow: a house glowing purple, styrofoam cups stacked on every table and a sound system that plays everything a little slower than it should. You against Sunny. Three rounds.',
  r1:'Sunny goes first: a lazy, syrupy plugg flow that drags just behind the beat and never falls off it. Your turn. Hit every note.',
  r1r:['You rode his beat better than he did. Somebody spilled their cup cheering.','Decent. The room is split.','You rushed it. Sunny laughed into his mic, half a beat late on purpose.'],
  r2:'Sunny cuts the beat, sinks into the couch and starts trading bars at half speed. Land your punchlines inside the zone.',
  r2r:['Your line about his cup running dry had the whole house sliding off the couches.','He had a slow, smooth comeback for everything. The room swayed for him.'],
  r3:'Sunny closes with the slowed-down song the whole Hollow grew up on. Phones up, cups up. What do you close with?',
  winCine:['The bass rattles the purple bulbs in their sockets. Sunny is laughing, slow.','Sunny unhooks his cross chain and hangs it around your neck.'],
  win:'The Hollow has a new favorite. Sunny shook your hand, then pulled you into a long, slow hug in front of everyone.',
  loseCine:'Sunny: "Told you. Slow down."',
  lose:'Sunny keeps the Hollow. "Come back when you learn to slow down," he said, nicely, which somehow hurt more.',
  diss:['EMPTY CUP','DRY SPELL','SPILLED','LAST POUR','FAST FORWARD','STYROFOAM','CAMO COUCH'],answer:['IN A RUSH','DOUBLE TIME','SOBER UP','DAY TRIP'],
  face:['Corner store off the highway at 2 AM. His car is parked across two spots, purple light leaking out the windows.',['You still moving fast? Slow down, you\'re gonna miss it.','Nice fit. Too loud. Everything about you is too loud.','I don\'t beef. I just sip and win.'],'His whole crew is leaning on the car, cups in hand, watching.']},
 jolly:{n:'Jolly Santuna',N:'JOLLY SANTUNA',s:'she',o:'her',p:'her',tier:'Boss 2 of 4',role:'Runs DOLLHOUSE',crew:'DOLLHOUSE',fight:'TEARDROP',venue:'the Velvet Chapel',size:'club',music:'jolly',theme:'jolly',scale:1,eye:1.66,
  base:47,k:.58,dm:1.06,hm:1.04,bpm:154,spd:1.3,fans:80000,fansLo:30000,cap:1500000,
  trophy:'top:denimprint',slot:'top',val:'denimprint',trophyName:'denim-print top',ach:{met:'jolly_met',beat:'ice_out'},
  purse:s=>Math.round(20000+s.fans*.15),
  tagline:'sad girl, loud pit',
  intro:['The Velvet Chapel: an old church turned all-ages punk club. Stained glass, a broken organ and a mosh pit where the pews used to be.','Jolly Santuna. Second boss of the underground.','Oh, you\'re the one everyone keeps comparing to me. I wrote a song about you. It\'s sad.','Every phone in the room swings toward you.','Cry about it.'],
  taunts:['I put my whole heart on every track. You just talk.','Cute fit. Did you cry in it yet?','Half this pit has my lyrics written on their arms.','I\'m not mad. I\'m just sad, louder than you.'],
  fightWide:'TEARDROP. The Velvet Chapel is packed past the fire code and the pit is already open.',
  pitch:'TEARDROP at the Velvet Chapel: stained glass, fog, a pop-punk guitar screaming over rage drums and a front row that knows every page of her diary. You against Jolly Santuna. Three rounds.',
  r1:'Jolly goes first: half screamed, half sung, all heartbreak, so raw the pit stops moving just to listen. Your turn. Hit every note.',
  r1r:['You matched her energy. She pushed her hair out of her face to actually look at you.','Close. Half the room is crying, but not for you.','You tripped over the switch-up. She mouthed "cute" at you through the eyeliner.'],
  r2:'The beat drops out and Jolly starts reading your lyrics back to you like a diary entry. Land your punchlines inside the zone.',
  r2r:['Your bar about her only real fan being her ex got a gasp, then a scream, then a mosh pit.','She had a comeback for every line and cried through two of them. The room loved it.'],
  r3:'Jolly closes with her saddest song. The whole Chapel screams it back at her. What do you close with?',
  winCine:['The pit explodes. The whole Chapel is screaming your name.','Jolly wipes her eyeliner and nods once. From her, that\'s a standing ovation.'],
  win:'The Velvet Chapel is chanting your name. Later, her signature denim-print top shows up in your dressing room with a note in black marker: "one of one. don\'t make me sad."',
  loseCine:'Jolly Santuna: "Write that one down. It\'s sad."',
  lose:'Jolly keeps the Chapel. "Put it in your diary," she said into the mic.',
  diss:['CRYBABY','DEAR DIARY','MASCARA RUN','SAD GIRL SALE','BROKEN DOLL','EYELINER','PITY PARTY'],answer:['COPYCAT','POSER','FAN GIRL','NO FEELINGS'],
  face:['Merch table after a show. She\'s signing arms in black marker.',['Oh. You again.','I\'d say nice fit, but I only lie in songs.','You\'re getting closer. Still not sad enough.'],'Three kids in the line are filming you two and crying for no reason.']},
 brick:{n:'brickseason',N:'BRICKSEASON',s:'he',o:'him',p:'his',tier:'Boss 3 of 4',role:'Blown-out rage, blonde twists, no interviews',crew:'STATIC HOUSE',fight:'BLOWN OUT',venue:'a warehouse rave lit by one strobe',size:'club',music:'brick',theme:'brick',scale:1,eye:1.74,home:'the warehouse',
  base:52,k:.6,dm:1.04,hm:1.08,bpm:156,spd:1.33,fans:160000,fansLo:60000,cap:2500000,
  trophy:'neck:tennis',slot:'neck',val:'tennis',trophyName:'double tennis chain',ach:{met:'brick_met',beat:'brick_beat'},
  purse:s=>Math.round(45000+s.fans*.2),
  tagline:'blonde twists, blown-out 808s',
  intro:['A warehouse with no sign. One strobe light, a sound system so loud the bass hits you in the chest before you hear it.','brickseason. The loudest act in the underground, and he has never done an interview.','I don\'t talk to press. I don\'t talk to anybody. I talk on the beat.','Blonde twists, leather jacket, two tennis chains catching the strobe.','The speakers are already blown. I like them like that. Let\'s go.'],
  taunts:['My 808s are louder than your whole career.','I blew three speakers on the way in. You\'re next.','Distortion is a feeling. You wouldn\'t know.','No interviews. No mercy. No breaks.'],
  fightWide:'BLOWN OUT. The warehouse is shaking. Somebody is crowd surfing on a sofa.',
  pitch:'BLOWN OUT in a warehouse lit by one strobe: blown speakers, a sofa in the pit, and a crowd that has never heard a quiet song. You against brickseason. Three rounds.',
  r1:'brickseason goes first: auto-tuned yelps over 808s so distorted the beat sounds like it\'s breaking. The pit opens up on its own. Your turn. Hit every note.',
  r1r:['You matched his energy. The strobe caught him nodding.','Close. The pit is still screaming his ad-libs.','You got lost in the distortion. He didn\'t even look at you.'],
  r2:'He kills the beat and yells bars over raw bass with no melody at all. Land your punchlines inside the zone.',
  r2r:['Your line about him never doing interviews got the biggest scream of the night.','He didn\'t answer with words. He answered with bass. It worked.'],
  r3:'brickseason closes with the song that blew out every car speaker in the city. What do you close with?',
  winCine:['The last speaker in the warehouse finally gives out. Nobody notices. They\'re all chanting your name.','brickseason takes off one of his tennis chains and puts it around your neck without a word.'],
  win:'The warehouse is yours. brickseason left without talking to anybody, as usual. Then he texted you one word: "loud."',
  loseCine:'brickseason: "Turn it up. Then come back."',
  lose:'brickseason keeps the warehouse. He didn\'t even take his jacket off.',
  diss:['NO INTERVIEW','BLOWN SPEAKER','QUIET SEASON','BLEACH DAMAGE','LOW VOLUME','MUTED'],answer:['STATIC','DECIBEL','CLIPPING','FEEDBACK'],
  face:['A parking garage after a show. He\'s sitting on the hood of a car, headphones on, not talking.',['…','You\'re loud. Not loud enough.','No questions. I don\'t do questions.','Nice chain. Mine\'s two.'],'He didn\'t take his headphones off once.']},
 eightd:{n:'eightdangerous',N:'EIGHTDANGEROUS',s:'he',o:'him',p:'his',tier:'Secret boss',role:'Studio rat, red locs, no brakes',crew:'SLICE CITY',fight:'EXTRA HOT',venue:'the basement under a 24-hour pizza spot',size:'club',music:'eightd',theme:'eightd',scale:1,eye:1.74,secret:1,home:'the basement',
  base:56,k:.6,dm:1.0,hm:1.12,bpm:158,spd:1.36,fans:70000,fansLo:20000,cap:2000000,
  trophy:'grill:ruby',slot:'grill',val:'ruby',trophyName:'ruby grill',ach:{met:'e8_met',beat:'e8_beat'},
  purse:s=>Math.round(35000+s.fans*.18),
  tagline:'red locs, no brakes',
  intro:['A pizza spot that never closes. Behind the walk-in fridge there\'s a door, and behind the door, stairs. At the bottom: red light and a beat so loud the ovens shake.','eightdangerous. The secret boss nobody tells you about.','You named a song "pizza"? That\'s MY word. You know how many songs I made in this basement?','He sticks his tongue out at you. Ruby grill. The whole basement screams.','I don\'t sleep. I record. Let\'s see if you can keep up.'],
  taunts:['I made four songs while you were walking down those stairs.','My voice cracks on purpose. Yours cracks because you\'re scared.','Red locs, red grill, red light. You\'re in my basement now.','Extra hot. No refunds.'],
  fightWide:'EXTRA HOT. The basement under the pizza spot is packed wall to wall. Red light, sweat dripping off the pipes.',
  pitch:'EXTRA HOT in the basement under the 24-hour pizza spot: red bulbs, a broken arcade machine, a sound system bolted to the ceiling and a crowd that only finds this place by word of mouth. You against eightdangerous. Three rounds.',
  r1:'eightdangerous goes first: smooth and melodic for four bars, then his voice cracks into a scream right on the drop and the whole basement loses it. Your turn. Hit every note.',
  r1r:['You matched his switch-ups. He stuck his tongue out at you, which down here means respect.','Close. Half the basement is still screaming his last line.','You flinched on the drop. He laughed straight into the mic.'],
  r2:'He cuts the beat and trades bars an inch from your face, screaming every other word. Land your punchlines inside the zone.',
  r2r:['Your line about him living in a basement got the loudest scream of the night.','He had a comeback for everything and screamed every one. The basement went with him.'],
  r3:'eightdangerous closes with the song that made this basement famous. Every phone is up. What do you close with?',
  winCine:['The ovens upstairs rattle. The whole basement is chanting your name.','eightdangerous pops out his ruby grill and drops it in your hand. "Earned it."'],
  win:'The basement is yours tonight. eightdangerous laughed, hugged you and said "come record with me," and somehow you know he means at 4 AM.',
  loseCine:'eightdangerous: "Back upstairs. Order a slice. Try again."',
  lose:'eightdangerous keeps the basement. "That was cute," he screamed, voice cracking, and the whole room screamed it back.',
  diss:['COLD SLICE','DELIVERY BOY','BASEMENT RAT','NO TOPPINGS','DAY OLD','PINEAPPLE'],answer:['UPSTAIRS','TAKEOUT','PLAIN CHEESE','TOURIST'],
  face:['The pizza spot at 4 AM. He\'s in the back booth with a laptop and headphones, recording into a mic taped to a napkin holder.',['You again? I made three songs since the last time I saw you.','Nice fit. Mine\'s ripped on purpose.','Name another song pizza. I dare you.'],'The cashier is filming. She knows exactly who he is.']},
 dstroy:{n:'dstroyerr',N:'DSTROYERR',s:'he',o:'him',p:'his',tier:'Secret boss',role:'Rage act with an army of nerds he can\'t explain',crew:'THE GUILD',fight:'GAME OVER',venue:'the main stage of a gaming convention, packed with cosplayers',size:'club',music:'dstroy',theme:'dstroy',scale:1,eye:1.74,secret:1,home:'the convention',
  base:58,k:.6,dm:.98,hm:1.15,bpm:153,spd:1.38,fans:80000,fansLo:25000,cap:2200000,
  trophy:'hat:redbrim',slot:'hat',val:'redbrim',trophyName:'two-tone trucker',ach:{met:'ds_met',beat:'ds_beat'},
  purse:s=>Math.round(38000+s.fans*.18),
  tagline:'rage on the outside, nerds in the front row',
  intro:['A gaming convention. Cosplayers, foam swords, a line for a card tournament that wraps around the building. And on the main stage, the hardest rage act you\'ve ever heard.','dstroyerr. Nobody knows why every nerd in the city worships him. Including him.','You named a song "burger"? Bro. That\'s my thing. Also, why are there so many wizards here?','A kid in full armor asks him to sign a calculator. He signs it. He looks confused.','I make songs about crashing out. They make fan art of me as an anime character. Let\'s just fight.'],
  taunts:['Somebody in the front row is holding a sword. I didn\'t ask for that.','My fans speedrun my album. I don\'t know what that means.','I rap about violence and they send me crochet frogs.','Game over. That\'s what they keep chanting. I didn\'t teach them that.'],
  fightWide:'GAME OVER. The convention hall is packed. Half the crowd is in cosplay. Someone is waving a foam hammer.',
  pitch:'GAME OVER on the main stage of a gaming convention: cosplayers, a card tournament in the next room, and a crowd that chants in a language from a video game. You against dstroyerr. Three rounds.',
  r1:'dstroyerr goes first: a full-speed rage verse about crashing out. The crowd answers by holding up glowing foam swords in perfect unison. He looks at them like they\'re aliens. Your turn.',
  r1r:['You matched him. Someone in the crowd yelled "critical hit."','Close. A guy in a wizard robe is still chanting his name.','You missed. The crowd made a sad trombone noise. All of them. At once.'],
  r2:'He cuts the beat and trades bars. Every time he lands one, the crowd yells a combo number. He still doesn\'t know why. Land your punchlines inside the zone.',
  r2r:['Your line about his fans living in their group chat got a standing ovation from the cosplay section.','He had a comeback for everything. His fans clipped it and made it a meme before the round ended.'],
  r3:'dstroyerr closes with the song his fans made a rhythm game out of. Everybody knows every note. What do you close with?',
  winCine:['The convention hall is chanting your name. Somebody is already drawing fan art of you.','dstroyerr takes off his trucker hat and hands it to you. "Here. You deal with them now."'],
  win:'The convention is yours. Three different fans asked you to sign their dice. dstroyerr texted you: "do you know why they like us. genuinely asking."',
  loseCine:'dstroyerr: "Respawn and try again. Wait, why did I say that."',
  lose:'dstroyerr keeps the convention. His fans gave him a trophy shaped like a sword. He doesn\'t know where to put it.',
  diss:['SIDE QUEST','NPC ENERGY','LOW LEVEL','LAG','PAY TO WIN','TUTORIAL'],answer:['GAME OVER','RAGE QUIT','SPEEDRUN','PATCH NOTES'],
  face:['A burger spot at midnight. He\'s in a booth with three fans in full cosplay who followed him in.',['They followed me from the convention. I don\'t know them.','Do you know what "lore" is? They keep asking about my lore.','You want some fries? They bought me fries. They always buy me fries.'],'One of the fans is quietly drawing both of you.']},
 grim:{n:'2grimeyy',N:'2GRIMEYY',s:'he',o:'him',p:'his',tier:'Secret boss',role:'Thinks he\'s the greatest rapper alive. Everyone else has heard him.',crew:'GRIME TIME',fight:'TRIAL VERSION',venue:'his mom\'s garage, which he calls "the arena"',size:'house',music:'grim',theme:'grim',scale:1,eye:1.74,secret:1,home:'the garage',
  gate:s=>true,gateTxt:'',
  base:5,k:.1,dm:3,hm:.15,bpm:118,spd:.6,fans:0,fansLo:0,cap:9000,
  trophy:'bag:tote',slot:'bag',val:'tote',trophyName:'green tote bag',ach:{met:'gr_met',beat:'gr_beat'},
  purse:s=>40,
  tagline:'self-proclaimed greatest of all time (sources: him)',
  intro:['A garage in the suburbs. A folding table, one speaker, a ring light pointed at the ceiling, a sign in marker: "THE ARENA."','2grimeyy. Everyone in the city knows he can\'t rap. Everyone except him.','You named a song "trash"? That\'s MY word. People have been calling my music that for years. I took it back.','His mom yells from the kitchen that dinner is in ten minutes. He pretends he didn\'t hear it.','Nobody understands my sound yet. That\'s how you know it\'s ahead of its time.'],
  taunts:['I mixed this in the free trial. The save button is for people who make mistakes.','My beat has 47 layers. You can hear all of them. At once. Always.','Critics call me "unlistenable." That\'s a compliment if you think about it wrong.','I\'m not off beat. The beat is off me.'],
  fightWide:'TRIAL VERSION. A two-car garage, eleven people, one speaker that is already clipping. A cousin is filming on a cracked phone.',
  pitch:'TRIAL VERSION in 2grimeyy\'s garage: a folding table, one speaker turned all the way up, eleven people (four of them are his cousins), and a hand-drawn banner that says "GOAT." You against 2grimeyy. Three rounds. Nobody is worried.',
  r1:'2grimeyy goes first. He starts two bars late, raps over his own hook, and finishes before the beat does. He bows. Your turn.',
  r1r:['You won that round so hard his cousin started clapping for you.','You won that round. He thinks he won it. He\'s doing a victory lap around the car.','You somehow lost that round. He is just as shocked as you are.'],
  r2:'2grimeyy plays his newest beat. It\'s loud. It\'s distorted. It is somehow in three keys at once. Land your punchlines inside the zone.',
  r2r:['The garage turned on him. Even his mom, from the kitchen, said "that one was good" about your verse.','He played the beat louder. That was his whole comeback. It almost worked.'],
  r3:'2grimeyy closes with "the song that\'s gonna change everything." He has been saying that about this song for two years. What do you close with?',
  winCine:['The garage erupts. Eleven people. It feels like forty. His cousin is crying laughing.','2grimeyy hands you his green tote bag like it\'s a championship belt. "Keep it safe. I\'ll want it back when I win."'],
  win:'You beat 2grimeyy in his own garage. He posted about it: "let them have this one. the real ones know." The post has four likes. Two are bots.',
  loseCine:'2grimeyy: "See? SEE?! I told everybody!" He is texting everyone he knows. Most of them are at dinner.',
  lose:'You lost to 2grimeyy. Somehow. He\'s printing shirts. This will come up at every family function he attends for the rest of his life.',
  diss:['FREE TRIAL','NO SAVE','CLIPPING','GARAGE BAND','MOM\'S CAR','UNLISTENABLE','BUFFERING'],answer:['STILL THE GOAT','AHEAD OF MY TIME','YOU DON\'T GET IT','47 LAYERS'],
  face:['A gas station at noon. He\'s showing the cashier a song on his phone. The cashier is not into it.',['You heard my new one? It\'s the hardest thing ever made. I made it last night in 20 minutes.','Real ones know. You don\'t know yet, but you will.','I don\'t need features. Features need me. Nobody\'s asked, but they need me.'],'The cashier gives you a look that says "please take him somewhere else."']},
 fuze:{n:'shortfuze',N:'SHORTFUZE',s:'he',o:'him',p:'his',tier:'Nemesis',role:'Mad at you. Only you.',crew:'NO CHILL',fight:'MELTDOWN',venue:'a sold-out arena he booked just to fight you',size:'club',music:'fuze',theme:'fuze',scale:1,eye:1.74,nem:1,home:'his ring light',
  base:70,k:.62,dm:.92,hm:1.22,bpm:150,spd:1.4,fans:5000000,fansLo:5000000,cap:9000000,
  gate:s=>s.fans>=5000000,gateTxt:'Need 5M fans. He says he doesn\'t fight anybody smaller',
  trophy:'hat:backcap',slot:'hat',val:'backcap',trophyName:'white backwards cap',ach:{met:'fz_met',beat:'fz_beat'},
  purse:s=>Math.round(250000+s.fans*.02),
  tagline:'mad at you since the day you met, and getting madder',
  intro:['A showcase in a basement venue. Ten acts, five minutes each. The guy on before you has a white cap on backwards, a grey zip hoodie and the most unimpressed face in the building.','shortfuze. Big online, bigger on live, famous for one thing: crashing out. He finishes his set, sees you walk up, and does not leave the stage.','Who booked this? Nah, for real. Who booked this?','He stands in the front row for your whole set with his arms crossed. He doesn\'t clap. He films all of it.','Remember my name. You\'re gonna hear it a lot.'],
  taunts:['I been waiting for this since the first time I saw you. You don\'t even know how long.','Every time I see your face my day gets worse. Today is the worst day.','Chat been asking me about you for years. YEARS. Today I answer.','I\'m calm. I\'m so calm. Look at me being calm.'],
  fightWide:'MELTDOWN. A sold-out arena. Half the crowd came to see you. The other half came to see him lose it. His phone is on a tripod at the edge of the stage. He\'s live.',
  pitch:'MELTDOWN in a sold-out arena, streamed live on his page: every side-eye, rant and subtweet since the day you met, settled in three rounds. You against shortfuze.',
  r1:'shortfuze goes first: a melodic verse that\'s honestly really good, until he stops halfway to argue with somebody in the front row. Your turn.',
  r1r:['You matched him bar for bar. He took his cap off, put it back on, took it off again.','Close. He\'s yelling "THAT WAS MID" into his phone before you even finish.','You missed. He did a lap of the stage with his arms out like it was already over.'],
  r2:'He starts trading bars, but every bar is about something you did years ago that you don\'t remember doing. The crowd is lost. Land your punchlines inside the zone.',
  r2r:['Your line about his live streams got the whole arena chanting "CRASH OUT" at him. He crashed out.','He out-yelled you. Not out-rapped. Out-yelled. It counted.'],
  r3:'shortfuze closes with the song everybody knows him for, then grabs the mic back to say one more thing. Then one more. What do you close with?',
  winCine:['The arena is chanting your name. On the big screen his live chat is moving so fast it\'s just a blur of skull emojis.','shortfuze pulls off the white cap, stares at it, and throws it at you. "Take it. I don\'t even want it. I\'m logging off." He does not log off.'],
  win:'MELTDOWN is over. shortfuze went live from the parking lot for three hours. The clip of him throwing his cap is the most watched thing on the internet this week. For the first time since you met him, he\'s quiet.',
  loseCine:'shortfuze: "SEE?! I SAID THIS! I SAID THIS THE FIRST DAY! Chat, clip that. CLIP THAT."',
  lose:'shortfuze keeps the arena and goes live for six hours about it. Somehow he\'s madder after winning.',
  diss:['FUSE LIT','LOG OFF','CRASH COURSE','RING LIGHT','STAY MAD','ADDICTED'],answer:['NOT MAD','I\'M CALM','PAPERWORK','YOU NEXT'],
  face:['A parking lot outside a show. He\'s leaning on a car, arms crossed, cap backwards. He saw you before you saw him.',['I\'m not even mad. Why would I be mad. I\'m asking why you\'re HERE.','Everybody keeps saying your name to me. Stop. Saying. Your name. To me.','I don\'t even think about you. I just got a whole notes app about you.'],'He gets in his car. He doesn\'t drive off. He\'s watching you in the mirror.']},
 sofanta:{n:'sofanta',N:'SOFANTA',s:'he',o:'him',p:'his',tier:'Secret boss',role:'Up next since forever',crew:'UP NEXT',fight:'MY YEAR',venue:'the award show afterparty',size:'club',music:'sofanta',theme:'sofanta',scale:1,eye:1.74,secret:1,home:'the afterparty',
  base:55,k:.6,dm:1,hm:1.1,bpm:125,spd:1.3,fans:70000,fansLo:30000,cap:2000000,
  trophy:'top:bomber',slot:'top',val:'bomber',trophyName:'nylon bomber',ach:{met:'sf_met',beat:'sf_beat'},
  purse:s=>Math.round(36000+s.fans*.17),
  tagline:'up next since 2019, and still sure it\'s his year',
  intro:['The award show afterparty. Everybody is holding a drink and a phone. In the corner, under a ring light he brought from home, a guy with coral locs is telling a blogger this is his year.','sofanta. Up next since 2019: one viral song, five "artists to watch" lists, zero albums. He has no idea how long it\'s been.','Congrats on Best New Artist. For real. I was nominated for that four times. It\'s cool. Next year is mine.','He shows you a countdown on his phone. It\'s counting down to his album. It has been counting down since 2021.','I\'m finna blow any day now. Let\'s run it so the people see it.'],
  taunts:['This verse is going on the album. The album is coming. Soon.','I got a song with a superstar in the vault. Can\'t drop it yet. Politics.','Every year is my year. This year more than ever.','The label said I\'m the priority. They said it in 2020 too. And 2022. Still true.'],
  fightWide:'MY YEAR. The afterparty floor got cleared for a showcase. His manager is filming on a tablet, very proud.',
  pitch:'MY YEAR at the award show afterparty: industry people, a velvet rope and the ring light sofanta brought from home. You against sofanta. Three rounds.',
  r1:'sofanta goes first: a bouncy, melodic verse about how he\'s about to blow. It\'s honestly catchy. It also sounds exactly like his one song from 2019. Your turn.',
  r1r:['You matched him. A blogger typed "sofanta… still up next?" into her notes app.','Close. His manager is clapping very loudly.','You missed. sofanta pointed at the crowd: "See? The people want ME."'],
  r2:'He trades bars, every one about his album dropping soon. The crowd starts counting down with him. Sarcastically. He doesn\'t notice. Land your punchlines inside the zone.',
  r2r:['Your line about his countdown got the whole room to yell "SINCE 2021" at the same time.','He had one answer for everything: "It\'s coming." Half the room believes him.'],
  r3:'sofanta closes with his one viral song. Everybody knows it. Everybody knew it four years ago, too. What do you close with?',
  winCine:['The afterparty is chanting your name. Your trophy is on the table next to his ring light.','sofanta takes off his bomber and hands it to you. "Hold this for me. I\'ll get it back when the album drops."'],
  win:'You won the room. sofanta posted a story five minutes later: "big things coming. my year." It got eleven views. He thinks the app is broken.',
  loseCine:'sofanta: "SEE? Up next. I told y\'all. Album soon."',
  lose:'sofanta keeps the afterparty. He announced his album again. Same date as last time.',
  diss:['STILL UP NEXT','COUNTDOWN','DELAYED','2019','TO BE ANNOUNCED','ARTIST TO WATCH'],answer:['MY YEAR','UP NEXT','ANY DAY NOW','COMING SOON'],
  face:['A studio lobby at 3 PM. He\'s been waiting for a session since noon. The engineer forgot.',['You here for a session too? They said they\'d fit me in. Priority artist.','My album? Dropping soon. Like really soon. Pick a month.','Nah I\'m not worried. Up next is a lifestyle.'],'The receptionist calls him by the wrong name. He corrects her, very politely.']}};
const IDS=Object.keys(BOSS);
window.BOSSES=BOSS;

Object.assign(ACH,{sunny_met:'Into the Hollow',sundown:'Slowed down',jolly_met:'Dear diary',ice_out:'Teardrop',boss_rush:'Boss rush',e8_met:'Secret menu',e8_beat:'Extra hot',brick_met:'No interviews',brick_beat:'Blown out',ds_met:'Side quest',ds_beat:'Game over',gr_met:'Free trial',gr_beat:'Mercy rule',sf_met:'Up next',sf_beat:'Not his year',fz_met:'Short fuse',fz_beat:'Meltdown',fz_nuke:'Nuclear'});

// ---------- state ----------
const oldEnsure=window.ensureState;
window.ensureState=()=>{oldEnsure&&oldEnsure();if(!S)return;
  if(!S.bosses)S.bosses={};
  IDS.forEach(id=>{const C=BOSS[id];
    if(C.secret&&!(S.bosses[id]&&S.bosses[id].met)){if(!S.bosses[id])S.bosses[id]={met:0,aura:100,wins:0,losses:0,beat:0,fights:0,last:-99};return}
    if(!S.rivals.find(r=>r.id===id)){const bi=S.rivals.findIndex(r=>r.id==='ben');S.rivals.splice(bi<0?0:bi,0,Object.assign({},RIVALS.find(r=>r.id===id)))}
    if(!S.bosses[id])S.bosses[id]={met:0,aura:100,wins:0,losses:0,beat:0,fights:0,last:-99};
    const rv=riv(id),R0=RIVALS.find(r=>r.id===id);if(rv&&R0)rv.g=R0.g;
    if(!S.rel[id])S.rel[id]={n:C.n,role:'',r:id==='sunny'?ri(-5,10):ri(-10,5)};
    S.rel[id].n=C.n;S.rel[id].role=S.bosses[id].beat?`Beaten boss · ${C.crew}`:`${C.tier} · ${C.role}`})};

// a clash (skirmish): wins wear their aura down before the fight
const clash=(id,bonus)=>{const C=BOSS[id];return power()*100+rnd(-18,18)+(bonus||0)>C.base+(st(id).aura-60)*C.k+rnd(-15,15)};
function skWin(id,n){const b=st(id);b.wins++;b.aura=Math.max(50,b.aura-(n||10));const r=riv(id);if(r)r.fans=Math.round(r.fans*.97)}
function skLose(id){const b=st(id);b.losses++;b.aura=Math.min(100,b.aura+4);const r=riv(id);if(r)r.fans=Math.round(r.fans*1.02)}
const auraTxt=id=>` ${cap(BOSS[id].p)} aura is at <b>${Math.round(st(id).aura)}</b>.`;

// what stands between you and the fight ('' = you can challenge)
const need=(id,s,b)=>{const C=BOSS[id];if(C.gate)return C.gate(s);return s.fans>=C.fans||(s.fans>=C.fansLo&&b.wins>=1)};
function why(id){const C=BOSS[id],b=st(id);if(!b)return 'Not yet';
  if(S.jail>0)return 'Locked up';
  if(!b.met)return 'You haven\'t crossed paths yet';
  if(b.beat)return `You already beat ${C.o}`;
  if(S.months-b.last<3){const n=3-(S.months-b.last);return `Rematch in ${n} month${n>1?'s':''}`}
  if(!need(id,S,b))return C.gateTxt||`Need ${fk(C.fansLo)} fans + 1 win against ${C.o}, or ${fk(C.fans)} fans`;
  return ''}
const live=id=>{const b=st(id);return !!(b&&b.met&&!b.beat)};

function diss(id){const C=BOSS[id],r=riv(id);if(!r)return '';
  const g=makeSong({t:pk(C.diss),q:clamp(S.skill*.9+rnd(-5,15),5,99)});g.diss=r.n;releaseSong(g,true);g.boost+=2.5;
  relAdd(id,-18);add('heat',3);cine('beef',{r});
  if(clash(id,g.q*.12)){skWin(id,10);add('fans',Math.round(1200+S.fans*.06));add('rep',6);add('clout',9);return `"${g.t}" is the song everyone's quoting. ${C.n}'s comments are full of your fans.${auraTxt(id)}`}
  skLose(id);add('rep',-4);add('mood',-8);add('fans',Math.round(S.fans*.02));return `${C.n} answered by morning with "${pk(C.answer)}". It's better than yours. Exposure is exposure, at least.`}

// ---------- cinematics ----------
const vsCard=(top,big,sub)=>`<div class="bossCard"><small>${top}</small><h2>${big}</h2><p>${sub}</p></div>`;
const faceCam=(bp,P,dist,side,lo,hi,eye)=>{const dx=P[0]-bp[0],dz=P[2]-bp[2],l=Math.hypot(dx,dz)||1,fx=dx/l,fz=dz/l;return {a:[bp[0]+fx*dist+fz*side,bp[1]+lo,bp[2]+fz*dist-fx*side],b:[bp[0]+fx*dist*.7+fz*side*.6,bp[1]+hi,bp[2]+fz*dist*.7-fx*side*.6],la:[bp[0],bp[1]+(eye||1.74),bp[2]]}};
// per stage size: stage height, where the boss stands in a fight, where you stand in the crowd, wide and closing camera distances
const SZ={house:{H:.25,nx:1.2,pp:[1,0,3.4,Math.PI],wide:[-3.2,2.35,5.2,-1.6,2.05,3.9],end:[5,4],ey:1.75,pc:.62},club:{H:1,nx:2,pp:[1.3,0,4.4,Math.PI],wide:[-4.5,3.2,11,-1.6,2.2,7.5],end:[6.2,4.6],ey:1.1,pc:1}};
IDS.forEach(id=>{const C=BOSS[id],Z=SZ[C.size],E=C.eye,lk=()=>LOOK(id);
  CINE[id+'_intro']=(s,c)=>({scene:'stage',opts:{size:C.size,screen:C.N,label:C.crew,pp:Z.pp,pm:'idle',npcs:[{look:lk(),mode:'perform',p:[0,Z.H,0],ry:0,s:C.scale}]},music:C.music,shots:m=>{const H=Z.H,P=m.P,w=Z.wide;return [
    {a:[w[0],H+w[1],w[2]],b:[w[3],H+w[4],w[5]],la:[0,H+1.4,0],d:3.2,line:C.intro[0],sfx:'crowd'},
    {a:[.9,Math.max(.35,H-.55),2.7],b:[.45,H+.15,2],la:[0,H+E-.1,0],d:3.1,line:C.intro[1],sfx:'bass'},
    {a:[.4,H+1,2.2],b:[.22,H+E-.52,1.65],la:[0,H+E-.08,0],d:2.9,line:`${C.n}: "${C.intro[2]}"`,on:()=>G3.setMode(0,'talk')},
    {a:[P[0]+.3*Z.pc,P[1]+1.76,P[2]-1.25*Z.pc],b:[P[0]+.14*Z.pc,P[1]+1.72,P[2]-.92*Z.pc],la:[P[0],P[1]+1.63,P[2]],d:2.4,line:C.intro[3]},
    {a:[0,H+Z.ey,Z.end[0]],b:[0,H+Z.ey+.2,Z.end[1]],la:[0,H+1.4,0],d:3.2,line:`${C.n}: "${C.intro[4]}"`,card:vsCard(`✶ ${C.tier} ✶`,C.N,C.tagline),sfx:'impact',flash:1,on:()=>G3.setMode(0,'perform')}]}});
  CINE[id+'_fight']=(s,c)=>({scene:'stage',opts:{size:C.size,screen:C.fight,label:`${C.fight} · ${C.venue}`,pm:'idle',npcs:[{look:lk(),mode:'hype',p:[Z.nx,Z.H,.5],s:C.scale}]},music:C.theme,shots:m=>{const H=m.H!=null?m.H:Z.H,P=m.P,bp=m.N&&m.N[0]?m.N[0].p:[Z.nx,H,.5],w=Z.wide;return [
    {a:[w[0],H+w[1],w[2]],b:[w[3],H+w[4],w[5]],la:[0,H+1.4,0],d:3.2,line:C.fightWide,sfx:'crowd'},
    Object.assign(faceCam(bp,P,1.7,.35,.55,.9,E),{d:3.1,line:`${C.n}: "${pk(C.taunts)}"`,sfx:'bass',on:()=>G3.setMode(0,'talk')}),
    {a:[P[0]-.35,P[1]+1.72,P[2]+1.45],b:[P[0]-.15,P[1]+1.7,P[2]+1.05],la:[P[0],P[1]+1.62,P[2]],d:2.4,line:'Your turn.',on:()=>G3.setMode(0,'hype')},
    {a:[0,H+Z.ey,Z.end[0]],b:[0,H+Z.ey+.3,Z.end[1]],la:[0,H+1.4,0],d:3.2,line:'',card:vsCard(`✶ ${C.tier} ✶`,`${esc(s.stage)}<em>vs</em>${C.N}`,C.fight.toLowerCase()),sfx:'impact',flash:1}]}});
  CINE[id+'_win']=(s,c)=>({scene:'stage',opts:{size:C.size,screen:esc(s.stage),label:C.fight,pm:'hype',npcs:[{look:lk(),mode:'idle',p:[Z.nx+.2,Z.H,.2],s:C.scale}]},music:'rage',shots:m=>{const H=m.H!=null?m.H:Z.H,P=m.P;return [
    {a:[0,H+2,-1],b:[.6,H+2.4,-.6],la:[0,.8,8],d:2.8,line:C.winCine[0],sfx:'crowd',flash:1},
    {a:[P[0]+.5,P[1]+1.6,P[2]+1.4],b:[P[0]+.2,P[1]+1.68,P[2]+1],la:[P[0],P[1]+1.62,P[2]],d:2.6,line:C.winCine[1],sfx:'cash'},
    {a:[0,H+Z.ey+.1,Z.end[0]],b:[0,H+Z.ey+.4,Z.end[1]],la:[0,H+1.45,0],d:3.2,card:vsCard('✶ Boss defeated ✶',esc(s.stage),`${C.tier} · ${C.fight.toLowerCase()}`),sfx:'level'}]}});
  CINE[id+'_lose']=(s,c)=>({scene:'stage',opts:{size:C.size,screen:C.N,label:C.fight,pm:'idle',npcs:[{look:lk(),mode:'hype',p:[Z.nx,Z.H,.5],s:C.scale}]},music:C.theme,shots:m=>{const H=m.H!=null?m.H:Z.H,bp=m.N&&m.N[0]?m.N[0].p:[Z.nx,H,.5];return [
    Object.assign(faceCam(bp,m.P,1.8,.4,.6,.9,E),{d:3,line:C.loseCine,sfx:'bass'}),
    {a:[0,H+Z.ey+.1,Z.end[0]],b:[0,H+Z.ey+.3,Z.end[1]],la:[0,H+1.4,0],d:3,card:vsCard('✶ Not yet ✶',C.N,`keeps ${C.home||(C.p==='his'?'the Hollow':'the Chapel')}`),sfx:'impact'}]}});
  CINE[id+'_face']=mkScene({scene:'street',opts:{label:C.crew,npcs:[{look:lk(),mode:'talk',s:C.scale}]},music:C.music,lines:(s,c)=>[
    c.l0||C.face[0],`${C.n}: "${c.l1||pk(C.face[1])}"`,c.l2!=null?c.l2:C.face[2]]});
});

// ---------- the fight: three rounds, two health bars ----------
let fighting=false;
async function fightL(id){
  if(fighting||!S||S.dead)return;const C=BOSS[id],b=st(id),r=riv(id);if(!b||!r)return;fighting=true;
  const bars=(me,him)=>`<div class="bossHP"><div class="bhRow"><span>${esc(S.stage)}</span><i><u style="width:${clamp(me,0,100)}%"></u></i><b>${Math.max(0,Math.round(me))}</b></div><div class="bhRow boss"><span>${C.n}</span><i><u style="width:${clamp(him,0,100)}%"></u></i><b>${Math.max(0,Math.round(him))}</b></div></div>`;
  const tag=`✶ ${C.tier}${C.lvl!=null?' · Level '+C.lvl:''} ✶`;
  try{
  b.fights++;let me=100,him=b.aura;
  await popup({boss:1,tag,title:C.fight,text:`<p>${C.pitch}</p><p>${b.aura<100?`You've worn ${C.o} down. ${cap(C.p)} aura starts at <b>${Math.round(b.aura)}</b>.`:`You haven't landed a clash on ${C.o} yet. ${cap(C.s)} walks in at full strength.`}</p>${bars(me,him)}`,choices:['Walk out'],sfx:'impact'});
  await runCine(id+'_fight',{});AU.music(C.theme);
  await popup({boss:1,tag:'Round 1 of 3',title:'Trade verses',text:`<p>${C.r1}</p>${bars(me,him)}`,choices:['Grab the mic'],sfx:'crowd'});
  const a1=await rhythmGame(`Round 1 · vs ${C.n}`,{bars:8,bpm:C.bpm});
  const d1=Math.round((16+a1*36)*power()*C.dm),t1=Math.round((12+(1-a1)*24+him*.06)*C.hm);him-=d1;me-=t1;
  await popup({boss:1,tag:'Round 1',title:a1>.75?'Bar for bar':a1>.5?'Close round':`${cap(C.s)} took that round`,text:`<p>${C.r1r[a1>.75?0:a1>.5?1:2]}</p><p>You hit ${C.o} for <b>${d1}</b>. ${cap(C.s)} hit you for <b>${t1}</b>.</p>${bars(me,him)}`,choices:['Next round'],sfx:a1>.5?'good':'bad'});
  if(him>0&&me>0){
    // round 2 is the boss's own signature round (bossfx.js): their special move, then their minigame
    const SG=window.BOSSSIG&&BOSSSIG[id];
    await popup({boss:1,tag:'Round 2 of 3',title:SG?SG.round:'Crowd control',text:`<p>${SG?SG.pre:C.r2}</p>${bars(me,him)}`,choices:[SG?SG.go:'Go a cappella'],sfx:'crowd'});
    if(SG){await runCine(id+'_sig',{});window.BFX&&BFX.stop();AU.music(C.theme)}
    const a2=SG&&window.bossGame?await bossGame(id,C.spd):await timingGame('Round 2 · Crowd control','Land your punchlines inside the zone.',3,C.spd);
    const d2=Math.round((14+a2*34)*power()*C.dm),t2=Math.round((10+(1-a2)*24+him*.05)*C.hm);him-=d2;me-=t2;
    await popup({boss:1,tag:'Round 2',title:a2>.6?'The crowd flipped':`The crowd stayed with ${C.o}`,text:`<p>${C.r2r[a2>.6?0:1]}</p><p>You hit ${C.o} for <b>${d2}</b>. ${cap(C.s)} hit you for <b>${t2}</b>.</p>${bars(me,him)}`,choices:['Final round'],sfx:a2>.6?'good':'bad'})}
  if(him>0&&me>0){
    const best=released().slice().sort((x,y)=>y.q-x.q)[0],vb=vault().slice().sort((x,y)=>y.q-x.q)[0];
    const sb=S.bosses.sunny,fg=window.friendGuest?friendGuest():null,guest=fg?fg.n:id==='jolly'&&sb&&sb.beat&&rel('sunny')>=20?'Sunny':S.rel.cherry&&S.rel.cherry.r>=40?'Cherry Vendetta':S.rel.tre&&S.rel.tre.r>=50?'Tre':null;
    const ch=[['Run your biggest song',best?`"${best.t}" · grade ${grade(best.q)}`:'You haven\'t released anything'],['Debut a song from the vault',vb?`"${vb.t}" · grade ${grade(vb.q)} · risky`:'Your vault is empty'],guest?[`Bring out ${guest}`,'A surprise guest. Big swing.']:['Freestyle the closer','No beat. Just your skill.']];
    const i=await popup({boss:1,tag:'Round 3 of 3',title:'The closer',text:`<p>${C.r3}</p>${bars(me,him)}`,choices:ch,sfx:'crowd'});
    let d3,t3,line;
    if(i===0){const reach=clamp(.6+S.fans/Math.max(1,r.fans),.6,1.3);d3=best?Math.round(best.q*.45*reach*Math.sqrt(C.dm)):6;t3=best?Math.round(Math.max(4,30-best.q*.24)*C.hm):Math.round(30*C.hm);line=best?`Everybody knew "${best.t}". Even ${C.p} fans.`:'You had nothing to run. Silence.'}
    else if(i===1){const q=vb?vb.q:15,hit=chance(clamp(q/100,.15,.95));d3=hit?Math.round(q*.62):Math.round(q*.15);t3=Math.round((hit?6:28)*C.hm);if(vb){releaseSong(vb,true);vb.boost+=2}line=hit?`Nobody had heard "${vb.t}" before tonight. It's all anyone will talk about tomorrow.`:`New songs are a gamble. The crowd didn't know the words, and ${C.p} fans did.`}
    else if(guest){d3=fg?fg.d:30;t3=Math.round(8*C.hm);relAdd(fg?fg.id:guest==='Tre'?'tre':guest==='Sunny'?'sunny':'cherry',8);line=fg?fg.line:`${guest} ran out from backstage. The roof nearly came off.`;if(fg&&fg.on)fg.on()}
    else{d3=Math.round((S.skill*.36+rnd(-6,10))*Math.sqrt(C.dm));t3=Math.round(Math.max(4,26-S.skill*.16)*C.hm);line=S.skill>65?`Off the dome, about ${C.o}, ${C.p} crew and ${C.p} whole look. Surgical.`:`You ran out of words halfway. ${cap(C.s)} finished your rhyme for you.`}
    him-=d3;me-=t3;
    await popup({boss:1,tag:'Round 3',title:'The closer',text:`<p>${line}</p><p>You hit ${C.o} for <b>${d3}</b>. ${cap(C.s)} hit you for <b>${t3}</b>.</p>${bars(me,him)}`,choices:['The judges decide'],sfx:d3>t3?'good':'bad'})}
  const win=him<=0&&me>0?true:me<=0&&him>0?false:me>=him;
  b.last=S.months;
  if(win){
    b.beat=1;b.aura=50;S.owned[C.trophy]=1;
    // payouts scale with the boss's level, and every boss hands over something of theirs (bossloot.js)
    const RW=window.BOSSLOOT?BOSSLOOT.reward(id,r.fans):{fans:Math.round(r.fans*.2+S.fans*.08),rep:12,clout:14,hype:12,skill:0,mult:1};
    add('fans',RW.fans);r.fans=Math.round(r.fans*.75);add('rep',RW.rep);add('clout',RW.clout);add('hype',RW.hype);add('mood',15);if(RW.skill)add('skill',RW.skill);
    const purse=Math.round(C.purse(S)*RW.mult);S.money+=purse;relAdd(id,15);ach(C.ach.beat);
    const loot=window.BOSSLOOT?BOSSLOOT.grant(id):'';
    let benTxt='';if(S.boss&&!S.boss.crowned){S.boss.aura=Math.max(55,S.boss.aura-8);benTxt=` Word travels. Somewhere in the dark, Ben Boatson just lost a little aura (<b>${Math.round(S.boss.aura)}</b>).`}
    log(`You beat ${C.n} at ${C.fight}.`,'big');
    if(window.bossKO)await bossKO(id,true);
    await runCine(id+'_win',{});
    const w=await popup({boss:1,tag:'✶ Boss defeated ✶',title:`${C.N} DOWN`,text:`<p>${C.win}</p>${loot}<p>${usd(purse)} purse · +${fmt(RW.fans)} fans · +${RW.rep} rep · +${RW.clout} clout${RW.skill?` · +${RW.skill} skill`:''}.${benTxt}</p><p>Bonus: ${C.p} <b>${C.trophyName}</b> is in your wardrobe.</p>`,choices:[`Wear the ${C.trophyName}`,'Keep it in the closet'],sfx:'level'});
    if(w===0){S.look[C.slot]=C.val;refreshHome()}
    rush()}
  else{
    b.losses++;b.aura=Math.min(100,b.aura+6);add('rep',-5);add('mood',-10);add('hype',-6);add('fans',Math.round(S.fans*.015));r.fans=Math.round(r.fans*1.04);relAdd(id,-4);
    log(`${C.n} beat you at ${C.fight}.`,'bad');
    if(window.bossKO)await bossKO(id,false);
    await runCine(id+'_lose',{});
    await popup({boss:1,tag:C.tier,title:`${C.n} wins this one`,text:`<p>${C.lose}</p><p>Wear ${C.o} down in clashes (diss tracks, call-outs, face-offs) and come back stronger. Rematch in 3 months.</p>`,choices:['Run it back later'],sfx:'bad'})}
  }finally{fighting=false;render();save()}
}
window.fightBoss=fightL;
window.onBNA=()=>{const d=st('sofanta');if(d&&!d.met){const ev=EVENTS.find(e=>e.id==='sofanta_intro');if(ev)fireEvent(ev)}};
window.pizzaCheck=(t,g)=>{if(/^\s*trash\s*$/i.test(String(t||''))){const d=st('grim');if(d&&!d.met){const ev=EVENTS.find(e=>e.id==='grim_intro');if(ev)fireEvent(ev,{t:String(t).trim()})}}if(/^\s*burger\s*$/i.test(String(t||''))){const d=st('dstroy');if(d&&!d.met){const ev=EVENTS.find(e=>e.id==='dstroy_intro');if(ev)fireEvent(ev)}return}const b=st('eightd');if(!b||b.met||!/^\s*pizza\s*$/i.test(String(t||'')))return;const ev=EVENTS.find(e=>e.id==='eightd_intro');if(ev)fireEvent(ev)};
function rush(){if(IDS.filter(i=>!BOSS[i].secret&&!BOSS[i].nem).every(i=>st(i)&&st(i).beat)&&S.boss&&S.boss.crowned)ach('boss_rush')}

const oldDiss=window.dissTrack;window.dissTrack=rid=>BOSS[rid]?diss(rid):oldDiss(rid);

// ---------- the storylines ----------
const met=id=>{const b=st(id);if(!b.met){b.met=1;ach(BOSS[id].ach.met);if(BOSS[id].secret)ensureState()}};
const callout=(id,t,x)=>({id:id+'_callout',w:14,cd:6,c:s=>{const b=st(id);return b&&b.met&&!b.beat&&!why(id)&&!fighting},t,x,
  ch:[['Pull up. Tonight.',()=>{enqueue(()=>fightL(id));return id==='sunny'?'Every car in the Hollow is headed for that house. Nobody is in a hurry.':id==='eightd'?'Somebody wrote the date on every pizza box in the city. The basement filled up in an hour.':id==='brick'?'No flyers, no posts. Just an address passed around by text. The warehouse filled up anyway.':id==='dstroy'?'The convention sold out its main stage in four minutes. Half the tickets went to people in costume.':'The Velvet Chapel sold out in nine minutes.'}],
      ['Not yet',()=>`You left ${BOSS[id].o} on read. Challenge ${BOSS[id].o} from ${BOSS[id].p} profile or the Me tab when you're ready.`]]});
const after=(id,t,x,feat)=>({id:id+'_after',w:4,once:1,c:s=>{const b=st(id);return b&&b.beat&&s.months-b.last>=2&&rel(id)>=0},t,x,
  ch:[['Make the song',s=>{const r=riv(id);const g=makeSong({feat,q:clamp(s.skill*.6+r.sk*.45+rnd(-2,8),5,99)});relAdd(id,25);act('collab',{id});return `"${g.t}" feat. ${feat}, grade ${grade(g.q)}. It's in your vault.`}],
      ['Maybe later',s=>{add('rep',2);return '"Whenever. You know where to find me."'}]]});

const LADDER_EVENTS=[
//
// ---- brickseason: boss 3 of 4 (sometimes he does his thing: see brick_cap in life.js)
{id:'brick_intro',w:9,once:1,c:s=>st('brick')&&!st('brick').met&&st('jolly')&&st('jolly').met&&(s.fans>=15000||s.months>=16),cine:'brick_intro',t:'BRICKSEASON',
 x:()=>`<p><b>brickseason</b> is the loudest act in the underground: ${fmt((riv('brick')||{}).fans||420000)} fans, blonde rope twists, a leather jacket, two tennis chains and 808s so distorted they sound like they're breaking. He has never done an interview. He's the third boss on the way to Ben.</p>`,
 ch:[['Tell him his music is loud',s=>{met('brick');relAdd('brick',4);return 'He nodded once. That was the whole conversation.'}],
     ['Ask him for an interview',s=>{met('brick');relAdd('brick',-6);add('clout',3);return 'He put his headphones back on while you were still talking.'}],
     ['Turn your speaker all the way up',s=>{met('brick');add('hype',4);if(clash('brick',s.hype*.12)){skWin('brick',6);return `You blew out your own speaker. He almost smiled.${auraTxt('brick')}`}skLose('brick');return 'Your speaker crackled. His didn\'t. He walked off.'}]]},
{id:'brick_strobe',w:3,cd:8,c:s=>live('brick')&&s.flags.lastShow>=s.months-1,t:'He showed up to your show',
 x:()=>'brickseason walked into your show halfway through and stood in the back with his hood up. The whole crowd turned around.',
 ch:[['Bring him on stage',s=>{if(clash('brick',s.hype*.15)){skWin('brick',8);add('fans',Math.round(800+s.fans*.03));return `He got on stage and the speakers blew on cue. Your crowd will never forget it.${auraTxt('brick')}`}skLose('brick');add('rep',-2);return 'He got on stage and the crowd forgot you were there.'}],
     ['Play louder',s=>{add('hype',6);if(clash('brick',s.skill*.14)){skWin('brick',7);return `You turned it up until the walls shook. He left before the last song, but he stayed for most of it.${auraTxt('brick')}`}skLose('brick');return 'You turned it up. He turned around and left. Somehow that was worse.'}],
     ['Ignore him',s=>{relAdd('brick',-3);return 'You played your set. When you looked up, he was gone.'}]]},
{id:'brick_podcast',w:3,cd:10,c:s=>live('brick')&&s.fans>15000,t:'Ask about brickseason',
 x:()=>'A big podcast spent forty minutes asking you about brickseason, because he won\'t talk to them.',
 ch:[['Hype him up',s=>{relAdd('brick',8);add('rep',2);return 'He sent you a thumbs up. That\'s the most he has ever said to anybody.'}],
     ['Talk your talk',s=>{relAdd('brick',-5);add('clout',6);if(clash('brick',s.clout*.15)){skWin('brick',9);return `The clip went everywhere. He didn't answer, because he doesn't do interviews. That made it worse for him.${auraTxt('brick')}`}skLose('brick');return 'He answered with a song. No words about you. Just louder.'}],
     ['"I don\'t talk about him"',s=>{relAdd('brick',3);add('rep',3);return 'Cold. He respected it.'}]]},
callout('brick','BRICKSEASON called you out',()=>`<p>No text, no post. Just an address on a piece of tape on your door, and under it: <b>"BLOWN OUT."</b></p><p>Boss fight, three rounds.${st('brick').aura<100?auraTxt('brick'):' You haven\'t weakened him at all yet.'}</p>`),
after('brick','A text from brickseason','"studio. no talking. bring your loudest beat."','brickseason'),
// ---- dstroyerr: the secret boss with an army of nerds (only shows up if you name a song "burger")
{id:'dstroy_intro',w:0,once:1,c:s=>false,cine:'dstroy_intro',t:'DSTROYERR',
 x:()=>`<p>You named a song <b>"burger"</b>. An hour later, two people in full wizard cosplay knock on your door with a convention badge that has your name on it. The main stage has a guest: <b>dstroyerr</b>, the hardest rage act you've never heard of, with a fanbase made entirely of nerds. He has no idea why.</p><p>He's a <b>secret boss</b>.</p>`,
 ch:[['"Burger is my word now"',s=>{met('dstroy');relAdd('dstroy',-5);add('clout',5);return 'He stared at you. Behind him, three fans gasped in sync. "Okay. GAME OVER. You and me." Secret boss unlocked.'}],
     ['Ask why his fans are all nerds',s=>{met('dstroy');relAdd('dstroy',6);return '"I DON\'T KNOW. I make songs about crashing out. They bring me hand-knitted frogs." Secret boss unlocked.'}],
     ['Challenge his fans to a card game',s=>{met('dstroy');add('mood',4);if(clash('dstroy',s.skill*.1)){skWin('dstroy',6);return `You won. The fans are crying. He's confused. That counts as a win against him somehow.${auraTxt('dstroy')} Secret boss unlocked.`}skLose('dstroy');return 'You lost to a twelve-year-old in a cape. He laughed so hard he had to sit down. Secret boss unlocked.'}]]},
{id:'dstroy_fans',w:3,cd:8,c:s=>live('dstroy'),t:'Lore',
 x:()=>'dstroyerr\'s fans wrote a 40-page document about the "lore" of his feud with you. It has a timeline, a map and a glossary. He sent it to you with one message: <i>"what is this"</i>',
 ch:[['Read all 40 pages',s=>{add('skill',1);relAdd('dstroy',5);if(clash('dstroy',s.skill*.12)){skWin('dstroy',7);return `You found a plot hole and posted it. His fans are now arguing with each other. He's still confused.${auraTxt('dstroy')}`}skLose('dstroy');return 'You got to page 12 and fell asleep. His fans noticed. They notice everything.'}],
     ['Add to the lore',s=>{add('fans',Math.round(600+s.fans*.03));add('clout',3);return 'You posted one cryptic sentence. His fans made 14 theories. Some of them are about you. You are now in the lore.'}],
     ['Tell him "I don\'t know either"',s=>{relAdd('dstroy',8);return '"Thank you. Finally someone gets it."'}]]},
{id:'dstroy_meet',w:3,cd:10,c:s=>live('dstroy')&&s.fans>8000,t:'Meet and greet',
 x:()=>'dstroyerr\'s meet and greet at a comic shop: two hundred fans, foam swords, a guy with a chess set. He asked you to come because he "needs backup."',
 ch:[['Go as his backup',s=>{relAdd('dstroy',8);add('fans',Math.round(500+s.fans*.03));return 'You signed a D20, a keyboard and somebody\'s forehead. He whispered "see? see?" every five minutes.'}],
     ['Run your own meet next door',s=>{if(clash('dstroy',s.clout*.16)){skWin('dstroy',9);add('fans',Math.round(800+s.fans*.04));return `Half his line walked over to yours. One of them gave you a hand-knitted frog. You get it now.${auraTxt('dstroy')}`}skLose('dstroy');return 'Nobody walked over. They were very polite about it.'}],
     ['Stay home',s=>{relAdd('dstroy',-3);return 'He texted you a photo of a fan dressed as you. It\'s a very good costume.'}]]},
{id:'dstroy_speedrun',w:3,cd:12,c:s=>live('dstroy')&&released().length>0,t:'Speedrun',
 x:()=>'dstroyerr\'s fans started speedrunning your album: who can recite it fastest. The record is 4 minutes 12 seconds. He sent you the video with no comment.',
 ch:[['Try to beat the record',s=>{if(clash('dstroy',s.skill*.15)){skWin('dstroy',8);add('fans',Math.round(700+s.fans*.03));return `3:58. New world record. His fans respect you now. He doesn't know what's happening.${auraTxt('dstroy')}`}skLose('dstroy');return '6:40. His fans were very supportive. It was humiliating.'}],
     ['Release a deluxe so they have more to run',s=>{const g=released().slice().sort((a,b)=>b.rel-a.rel)[0];if(g)g.boost+=1;add('hype',6);return 'New category: "any% deluxe." Your streams went up for no reason anyone outside the community understands.'}]]},
callout('dstroy','DSTROYERR called you out',()=>`<p>A convention badge in your mailbox with "SPECIAL GUEST" on it and a burger stamp. On the back: <b>"GAME OVER. Main stage. Bring backup, they're intense."</b></p><p>Secret boss fight, three rounds.${st('dstroy').aura<100?auraTxt('dstroy'):' You haven\'t weakened him at all yet.'}</p>`),
after('dstroy','A text from dstroyerr','"collab? my fans said we\'re a duo now. i don\'t know what that means but okay."','dstroyerr'),
// ---- sofanta: the secret boss who has been "up next" forever (only shows up for a Best New Artist)
{id:'sofanta_intro',w:0,once:1,c:s=>false,cine:'sofanta_intro',t:'SOFANTA',
 x:()=>`<p>You just won <b>Best New Artist</b>. At the afterparty, a guy with coral locs and a black bomber cuts the line to shake your hand. <b>sofanta</b>: one viral song years ago, on every "artists to watch" list since, still waiting on his album.</p><p>"That award was supposed to be mine. Four times. It's cool though. This is my year." He means it. He has meant it every year.</p>`,
 ch:[['"Congrats on… being up next"',s=>{met('sofanta');relAdd('sofanta',-4);add('clout',5);return 'He took it as a compliment. "Thank you. Finally somebody sees it." Secret boss unlocked.'}],
     ['Ask when the album drops',s=>{met('sofanta');relAdd('sofanta',6);return '"Soon. For real this time. Pick a month." You picked one. He nodded like it was settled. Secret boss unlocked.'}],
     ['Hand him your trophy for a photo',s=>{met('sofanta');relAdd('sofanta',9);add('rep',3);return 'He held it like it was his. He posted the photo with no caption. Secret boss unlocked.'}]]},
{id:'sofanta_list',w:3,cd:8,c:s=>live('sofanta'),t:'Artist to watch (again)',
 x:()=>'A music site put sofanta on its "artists to watch" list. It is the sixth year in a row. He reposted it with "told y\'all."',
 ch:[['Congratulate him',s=>{relAdd('sofanta',6);add('rep',2);return '"Appreciate you. Next year they gotta make a new list just for me."'}],
     ['Point out it\'s the sixth time',s=>{if(clash('sofanta',s.clout*.16)){skWin('sofanta',8);add('clout',4);return `The quote-tweets were brutal. He replied "and?" which made it worse.${auraTxt('sofanta')}`}skLose('sofanta');return 'His fans came for you. All nine hundred of them. Loudly.'}],
     ['Ask to be on the list next year',s=>{add('hype',4);return 'The editor said you\'re "past that list." sofanta heard. He laughed. Then he stopped laughing.'}]]},
{id:'sofanta_album',w:3,cd:9,c:s=>live('sofanta'),t:'The album is coming',
 x:()=>'sofanta announced his album date. Again. Same cover art, new date, the countdown restarted.',
 ch:[['Repost it',s=>{relAdd('sofanta',7);return 'He sent you a voice memo: "THIS is why you\'re my dog." The date moved again two weeks later.'}],
     ['Bet him it won\'t drop',s=>{if(clash('sofanta',s.rep*.15)){skWin('sofanta',8);s.money+=5000;return `It didn\'t drop. He paid you $5K and called it "a marketing expense."${auraTxt('sofanta')}`}skLose('sofanta');s.money-=Math.min(s.money,5000);return 'A two-song EP came out at 11:59 PM, just to make you pay. You paid. It\'s actually good.'}],
     ['Drop yours the same day',s=>{if(clash('sofanta',s.hype*.18)){skWin('sofanta',9);add('hype',8);return `You announced first. His date moved before you finished the post.${auraTxt('sofanta')}`}skLose('sofanta');add('hype',3);return 'He moved his date again "out of respect." Somehow that got more press than your announcement.'}]]},
{id:'sofanta_feat',w:3,cd:10,c:s=>live('sofanta')&&s.fans>8000,t:'He wants a feature',
 x:()=>'sofanta wants you on his next single. "This the one that takes me over. I can feel it."',
 ch:[['Hop on it',s=>{const g=makeSong({feat:'sofanta',q:clamp(s.skill*.6+78*.42+rnd(-3,8),5,99),g:'pluggnb'});relAdd('sofanta',10);add('fans',Math.round(300+s.fans*.02));return `"${g.t}" feat. sofanta is in your vault. Your verse is the part everybody clips. He hasn\'t noticed.`}],
     ['Charge him $20K',s=>{s.money+=20000;relAdd('sofanta',-6);return 'He paid. His label paid, technically. They asked who you were.'}],
     ['Pass',s=>{relAdd('sofanta',-3);return '"Your loss. This the one." It was not the one.'}]]},
callout('sofanta','SOFANTA called you out',()=>`<p>A post from sofanta: your face, his face, and <b>"MY YEAR. Afterparty. Bring the trophy."</b></p><p>Secret boss fight, three rounds.${st('sofanta').aura<100?auraTxt('sofanta'):' You haven\'t weakened him at all yet.'}</p>`),
after('sofanta','A text from sofanta','"this my year fr. album soon. want a feature? first come first serve."','sofanta'),
// ---- eightdangerous: the secret boss (only shows up if you name a song "pizza")
{id:'eightd_intro',w:0,once:1,c:s=>false,cine:'eightd_intro',t:'EIGHTDANGEROUS',
 x:()=>`<p>You named a song <b>"pizza"</b>. Two hours later a delivery guy knocks with a box you didn't order. Inside, one slice and an address written in red marker.</p><p>The address is a 24-hour pizza spot. Behind the walk-in fridge: <b>eightdangerous</b>, red curly locs, a ruby grill, arms covered in ink and a basement full of people who found it by word of mouth. He's the boss nobody tells you about.</p>`,
 ch:[['"It\'s my word now"',s=>{met('eightd');relAdd('eightd',-6);add('clout',5);return 'He screamed so loud his voice cracked. Then he smiled. "Okay. EXTRA HOT. You and me." Secret boss unlocked.'}],
     ['Offer to share the word',s=>{met('eightd');relAdd('eightd',6);return '"Share? Nobody shares pizza." He laughed anyway and saved your number as a pizza emoji. Secret boss unlocked.'}],
     ['Ask him to play you something',s=>{met('eightd');add('skill',1);if(clash('eightd',s.skill*.12)){skWin('eightd',6);return `He played you twelve unreleased songs. You told him which one was best and he agreed, which never happens.${auraTxt('eightd')} Secret boss unlocked.`}skLose('eightd');return 'He played you twelve unreleased songs and quizzed you on all of them. You failed. Secret boss unlocked.'}]]},
{id:'eightd_session',w:3,cd:8,c:s=>live('eightd'),t:'4 AM session',
 x:()=>'A text from a pizza emoji at 4 AM: <i>"studio. now. whoever makes the most songs by sunrise wins."</i>',
 ch:[['Pull up and out-work him',s=>{add('health',-5);add('skill',2);if(clash('eightd',s.skill*.16)){skWin('eightd',9);const g=makeSong({q:clamp(s.skill*.8+rnd(-4,12),5,99)});return `You made five songs. He made four. "${g.t}" is in your vault.${auraTxt('eightd')}`}skLose('eightd');return 'He made nine songs. You made two and fell asleep on the couch. He posted a photo of you sleeping.'}],
     ['Sleep',s=>{add('health',4);relAdd('eightd',-3);return 'You slept. He posted "scared" with a pizza emoji. Eight thousand likes.'}]]},
{id:'eightd_leak',w:3,cd:10,c:s=>live('eightd')&&released().length>0,t:'"Pizza remix"',
 x:()=>'eightdangerous dropped a remix of your song with his voice cracking all over the hook. It\'s called "PIZZA (EXTRA HOT)". The basement kids love it.',
 ch:[['Answer with a diss track',()=>diss('eightd')],
     ['Hop on the remix',s=>{relAdd('eightd',8);if(clash('eightd',s.hype*.14)){skWin('eightd',8);add('fans',Math.round(1500+s.fans*.05));return `Your verse on his remix is the part everyone quotes.${auraTxt('eightd')}`}skLose('eightd');return 'He screamed over your verse in the live version. Nobody heard you.'}]]},
callout('eightd','EIGHTDANGEROUS called you out',()=>`<p>A pizza box on your doorstep. Written inside the lid in red marker: <b>"EXTRA HOT. The basement. Come hungry."</b></p><p>Secret boss fight, three rounds.${st('eightd').aura<100?auraTxt('eightd'):' You haven\'t landed a clash on him yet.'}</p>`),
after('eightd','A text from a pizza emoji','"Okay. You\'re dangerous too. Basement, 4 AM. Bring a beat."','eightdangerous'),
// ---- Sunny: boss 1
{id:'sunny_intro',w:9,once:1,c:s=>st('sunny')&&!st('sunny').met&&(s.fans>=800||s.months>=3),cine:'sunny_intro',t:'SUNNY',
 x:()=>`<p><b>Sunny</b> runs the Hollow: ${fmt((riv('sunny')||{}).fans||36000)} fans, a camo wrap he never takes off, a chain so loaded with crosses it rattles when he walks, a styrofoam cup that never leaves his hand, and a slowed-down sound the whole plugg scene keeps borrowing. He's the first boss between you and the top.</p>`,
 ch:[['Dap him up',s=>{met('sunny');relAdd('sunny',4);add('rep',1);return '"You got something. Not enough yet. Take your time, then come find me when you\'re ready to lose in front of people." Weirdly encouraging.'}],
     ['Ask to hop on his set',s=>{met('sunny');if(clash('sunny',5)){skWin('sunny',6);add('fans',Math.round(400+s.fans*.03));return `He let you do sixteen bars. The Hollow went crazy, and he noticed.${auraTxt('sunny')}`}skLose('sunny');add('clout',-1);return 'He cut your mic after four bars. "Too fast. Not on my stage."'}],
     ['Call his music sleepy',s=>{met('sunny');relAdd('sunny',-10);add('clout',4);add('heat',1);return '"Sleepy?" He laughed so slow it took a full minute. Now his whole crew knows your name, for the wrong reason.'}]]},
{id:'sunny_cabin',w:3,cd:8,c:s=>live('sunny')&&s.fans>2000,pre:s=>({p:PRODUCERS.find(p=>s.rel[p.id]&&s.rel[p.id].r>15)}),t:'The purple room',
 x:()=>'Sunny invites you to his studio: a back room in the Hollow, blackout curtains, one purple bulb and a couch you sink into and never get up from. "Come record. Take your time. I always do."',
 ch:[['Go record',s=>{add('skill',2);add('health',-2);if(clash('sunny',s.skill*.15)){skWin('sunny',8);return `You out-wrote him in his own studio. He played your verse three times, slower each time, and said nothing, which is a lot from him.${auraTxt('sunny')}`}skLose('sunny');return 'He finished three songs without ever getting off the couch. You finished one. He made sure everybody knew.'}],
     ['Bring your producer',(s,c)=>{if(!c.p){add('mood',-2);return 'Nobody would come out to the Hollow with you. You went alone and it showed.'}relAdd(c.p.id,5);if(clash('sunny',14)){skWin('sunny',9);return `${c.p.n} cooked something in that purple room nobody's heard before. Sunny asked for the beat. You said no.${auraTxt('sunny')}`}skLose('sunny');return `${c.p.n} and Sunny got along a little too well. You recorded alone in the car.`}],
     ['Pass',s=>{relAdd('sunny',-3);add('mood',2);return 'You stayed home. He posted the purple room with the caption "scared money."'}]]},
{id:'sunny_pour',w:2,cd:12,c:s=>live('sunny')&&MAT()&&s.fans>3000,t:'Double cup',
 x:()=>'After the show Sunny is sunk into the couch in the purple room, holding out a second styrofoam cup. "Slow down with me for once."',
 ch:[['Pour one with him',s=>{add('mood',8);add('health',-6);S.addict=clamp((S.addict||0)+9,0,100);S.usedM=S.months;S.inv.high=1;relAdd('sunny',8);return `Everything went slow and warm. You lost the whole next day.${S.addict>40?' <b>You\'re starting to need it.</b>':''}`}],
     ['Keep your cup clear',s=>{add('rep',1);relAdd('sunny',-2);add('health',1);return 'You held a cup of soda all night. He clocked it and respected it more than he let on.'}],
     ['Leave early',s=>{add('mood',-2);return 'You left before the second song. He texted you a single turtle emoji.'}]]},
{id:'sunny_sound',w:3,cd:9,c:s=>live('sunny')&&released().length>0,t:'"The Hollow taught you that"',
 x:()=>'Sunny posted a side-by-side: your newest song and one of his from two years ago, slowed down so they match. Caption: <i>"the Hollow taught you that."</i>',
 ch:[['Answer with a diss track',()=>diss('sunny')],
     ['Post your session files',s=>{if(clash('sunny',s.rep*.18)){skWin('sunny',9);add('rep',4);return `Timestamps, voice memos, the project file. You made the song first.${auraTxt('sunny')}`}skLose('sunny');add('rep',-2);return 'Turns out his song really did come out first. Oops.'}],
     ['Shout him out instead',s=>{relAdd('sunny',12);add('rep',2);return 'You credited the Hollow. He reposted it with a purple heart. Weird truce.'}]]},
{id:'sunny_bonfire',w:3,cd:10,c:s=>live('sunny')&&s.fans>5000,t:'Slowed cypher',
 x:()=>'The parking lot behind the corner store, 3 AM. Car doors open, one speaker playing everything slowed down, Sunny on the aux. The cypher is going around and it\'s almost your turn.',
 ch:[['Freestyle',s=>{if(clash('sunny',s.skill*.15)){skWin('sunny',10);add('fans',Math.round(800+s.fans*.04));return `Someone filmed it on a cracked phone. The audio is terrible. It has two million views.${auraTxt('sunny')}`}skLose('sunny');add('clout',-2);return 'You blanked. Sunny finished your bar for you, slowly, and the whole lot howled.'}],
     ['Take the aux',s=>{const v=vault()[0];if(!v){add('rep',-1);return 'You had nothing new to play. Sunny took the aux back.'}v.snip=true;add('hype',5);if(clash('sunny',s.hype*.12)){skWin('sunny',8);return `"${v.t}" off your phone, through one speaker, in a parking lot. Everybody asked what it was.${auraTxt('sunny')}`}skLose('sunny');return 'The song was fine. His next one, slowed down, was better.'}],
     ['Just vibe',s=>{add('mood',6);relAdd('sunny',4);return 'Purple light, slow music, nobody checking the time. Best night in months.'}]]},
callout('sunny','SUNNY called you out',()=>`<p>A blurry purple photo of a house, a date, one line: <b>"SLOWED DOWN. Come see me in the Hollow. Take your time."</b></p><p>Boss fight, three rounds.${st('sunny').aura<100?auraTxt('sunny'):' You haven\'t weakened him at all yet.'}</p>`),
after('sunny','A text from Sunny','"Good fight. Come through the purple room. We\'ll make one for real this time. Slow."','Sunny'),
// ---- Jolly Santuna: boss 2
{id:'jolly_intro',w:9,once:1,c:s=>st('jolly')&&!st('jolly').met&&(s.fans>=5000||s.months>=8),cine:'jolly_intro',t:'JOLLY SANTUNA',
 x:()=>`<p><b>Jolly Santuna</b> is the saddest, loudest name in the underground: ${fmt((riv('jolly')||{}).fans||170000)} fans, platinum hair, spider lashes, a septum ring, a denim-print top half the scene is copying, and lyrics that read like a diary she forgot to lock. She runs the DOLLHOUSE collective and decides who's next. She's the second boss on the way to Ben.</p>`,
 ch:[['Tell her you like her music',s=>{met('jolly');relAdd('jolly',5);return '"Which song made you cry?" She actually waited for an answer.'}],
     ['Compliment the fit',s=>{met('jolly');relAdd('jolly',2);add('clout',2);return '"It\'s a one of one. Don\'t even try." Every girl in the pit is wearing a knockoff of it.'}],
     ['Ignore her completely',s=>{met('jolly');relAdd('jolly',-8);add('clout',5);return 'Nobody ignores Jolly Santuna. She wrote a song about it before the night was over.'}]]},
{id:'jolly_fit',w:3,cd:8,c:s=>live('jolly')&&s.fans>8000,t:'She rated your fit',
 x:()=>'Jolly posted your red-carpet photo with a rating: <b>"3/10. No feelings in this fit at all."</b> Your mentions are on fire.',
 ch:[['Post a better fit',s=>{const m=Math.round(1500+s.fans*.01);if(s.money<m){add('mood',-3);return 'You couldn\'t afford a better fit. You posted an old one. She rated that one too.'}s.money-=m;if(clash('jolly',s.clout*.15)){skWin('jolly',9);add('clout',5);return `${usd(m)} on a new look. The internet gave it a 10. She went quiet.${auraTxt('jolly')}`}skLose('jolly');return `${usd(m)} on a new look. She rated it a 4. "Progress."`}],
     ['Rate hers back',s=>{add('heat',1);if(clash('jolly',s.rep*.14)){skWin('jolly',8);return `"Septum ring: 9. Everything else: borrowed." Her fans couldn't argue.${auraTxt('jolly')}`}skLose('jolly');add('rep',-2);return 'You tried. Her fans dug up your middle school photos.'}],
     ['Agree and log off',s=>{add('mood',-4);add('rep',1);return 'You replied "fair." Somehow that made it worse.'}]]},
{id:'jolly_remix',w:3,cd:10,c:s=>live('jolly')&&released().length>0,pre:s=>({g:released().slice().sort((a,b)=>b.q-a.q)[0]}),t:'Unauthorized remix',
 x:(s,c)=>`Jolly dropped an emo remix of <b>"${esc(c.g.t)}"</b> without asking: a screamed new hook about her ex over your beat. It's already bigger than your original.`,
 ch:[['Claim it and split the money',(s,c)=>{relAdd('jolly',6);c.g.boost+=1;add('fans',Math.round(1000+s.fans*.04));return 'Half the plays are yours now. She sent a broken heart. Just one.'}],
     ['Make her take it down',(s,c)=>{if(clash('jolly',s.rep*.15)){skWin('jolly',9);c.g.boost+=.8;return `Down in an hour. Her fans flooded to your original.${auraTxt('jolly')}`}skLose('jolly');return 'She took it down and reposted it as a "leak". Bigger than ever.'}],
     ['Remix her remix',(s,c)=>{if(clash('jolly',s.skill*.13)){skWin('jolly',10);add('fans',Math.round(1500+s.fans*.05));return `Your remix of her remix of your song is on every sad playlist in the underground.${auraTxt('jolly')}`}skLose('jolly');return 'Nobody could tell which version was which. She got the credit anyway.'}]]},
{id:'jolly_diary',w:3,cd:11,c:s=>live('jolly')&&s.fans>9000,t:'She wrote a song about you',
 x:()=>'Jolly dropped a song called <b>"YOUR NAME IN MY DIARY"</b>. It\'s about you. It\'s devastating, and it\'s a hit.',
 ch:[['Write one back',s=>{if(clash('jolly',s.skill*.14)){skWin('jolly',9);add('fans',Math.round(1200+s.fans*.04));return `Your answer is sadder than hers. The comments are just crying emojis.${auraTxt('jolly')}`}skLose('jolly');add('rep',-2);return 'You tried to out-sad her. Nobody out-sads Jolly Santuna.'}],
     ['Show up and scream every word',s=>{relAdd('jolly',8);if(clash('jolly',s.clout*.12)){skWin('jolly',6);add('clout',5);return `You stood front row and screamed your own name back at her. The clip went everywhere.${auraTxt('jolly')}`}skLose('jolly');return 'She spotted you in the pit and dedicated the next song to you. It was worse.'}],
     ['Stay quiet',s=>{add('mood',-4);add('rep',1);return 'You said nothing. She called that "the saddest part."'}]]},
{id:'jolly_list',w:3,cd:9,c:s=>live('jolly')&&MAT()&&s.fans>10000,t:'Not on the list',
 x:()=>'The DOLLHOUSE after-show. Velvet rope, two-hour line, and your name is not on Jolly\'s list.',
 ch:[['Talk your way in',s=>{if(clash('jolly',s.clout*.15)){skWin('jolly',8);add('clout',6);return `You got in. She saw. The whole party saw her see.${auraTxt('jolly')}`}skLose('jolly');add('clout',-3);return 'Security knew exactly who you were. Someone filmed it.'}],
     ['Throw a party across the street',s=>{const m=Math.round(3000+s.fans*.01);if(s.money<m)return 'Your card got declined in front of her whole line. Brutal.';s.money-=m;add('clout',5);if(clash('jolly',10)){skWin('jolly',7);return `${usd(m)} later, half her line walked across the street.${auraTxt('jolly')}`}return `${usd(m)} later, your party was fun. Hers was still the one people posted.`}],
     ['Go home',s=>{add('mood',-3);add('rep',1);return 'You went home. She posted the guest list. You were not on it, in writing.'}]]},
{id:'jolly_stylist',w:2,cd:12,c:s=>live('jolly')&&s.fans>12000,t:'She took your stylist',
 x:()=>'Your stylist just posted a fitting with Jolly Santuna. Caption: <i>"new era"</i>. Nobody told you.',
 ch:[['Style yourself from now on',s=>{add('skill',1);if(clash('jolly',s.clout*.12)){skWin('jolly',7);add('clout',4);return `Your self-styled look went viral. "Who's your stylist?" "Me."${auraTxt('jolly')}`}skLose('jolly');return 'It was a rough month for your fits. She noticed.'}],
     ['Pay double to get them back',s=>{const m=Math.round(2500+s.fans*.015);if(s.money<m){add('mood',-3);return 'You couldn\'t match her. Your stylist is DOLLHOUSE now.'}s.money-=m;relAdd('jolly',-6);return `${usd(m)}. They're back. Jolly unfollowed both of you.`}],
     ['Let it go',s=>{add('mood',-3);return 'You let it go. Your next fit was a hoodie.'}]]},
callout('jolly','JOLLY SANTUNA called you out',()=>`<p>A torn diary page, your name scratched out in black marker, one line: <b>"TEARDROP. The Velvet Chapel. Bring tissues."</b></p><p>Boss fight, three rounds.${st('jolly').aura<100?auraTxt('jolly'):' You haven\'t weakened her at all yet.'}</p>`),
after('jolly','A text from Jolly','"Okay. You\'re real. Studio Thursday. Bring your saddest beat, and don\'t wear that."','Jolly Santuna')
];
LADDER_EVENTS.forEach(e=>EVENTS.push(e));

// ---------- monthly upkeep ----------
const oldHook=window.HOOK_month;
window.HOOK_month=()=>{oldHook&&oldHook();if(!S||!S.bosses)return;
  IDS.forEach(id=>{const b=st(id),r=riv(id);if(!b)return;if(!b.beat&&b.aura<100&&S.months%2===0)b.aura=Math.min(100,b.aura+1);if(r&&r.fans>BOSS[id].cap)r.fans=BOSS[id].cap});
  rush()};

// ---------- their profiles: the boss section replaces the generic rival rows ----------
const oldPE=window.personExtra;
window.personExtra=(id,p,rows)=>{oldPE&&oldPE(id,p,rows);const C=BOSS[id];if(!C)return;const b=st(id);if(!b)return;
  for(let i=rows.length-1;i>=0;i--){const t=rows[i].t||'';
    if(t==='Challenge them to a battle'||(t==='Co-headline tour'&&!b.beat)||t==='Co-sign them publicly')rows.splice(i,1);
    else if(t==='Diss track')rows[i].fn=()=>result('Diss track',diss(id),'Beef','impact');
    else if(t==='Collab'&&!b.beat)rows[i].lock=`${cap(C.s)} doesn't feature people ${C.s} hasn't lost to`}
  rows.unshift({sec:C.tier},
    {t:b.beat?`You beat ${C.o} at ${C.fight}`:`Challenge: ${C.fight}`,d:b.beat?`You got ${window.BOSSLOOT?BOSSLOOT.name(id):`${C.p} ${C.trophyName}`}.`:`Level ${C.lvl!=null?C.lvl:1} boss fight. Three rounds at ${C.venue}.${window.BOSSLOOT?` Win ${BOSSLOOT.name(id)}.`:''}`,lock:b.beat?'Done':why(id)||0,fn:()=>enqueue(()=>fightL(id))},
    {t:`Size ${C.o} up`,d:`Check ${C.p} aura and your record.`,e:0,fn:()=>{cine(id+'_face',{});result(C.n,`<p>${fmt((riv(id)||{}).fans||0)} fans · aura <b>${Math.round(b.aura)}</b> · your record vs ${C.o}: ${b.wins}–${b.losses}</p><p>${b.beat?`${cap(C.s)} respects you now. Mostly.`:why(id)||'Ready. Go get it.'}</p>`,C.tier,'tab')}},{sec:'Rivalry'})};

// ---------- Me tab: the whole ladder ----------
const card=id=>{const C=BOSS[id],b=st(id),r=riv(id);if(!b||!r)return '';const w=why(id);
  const req=C.gate?[[C.gate(S),`${fmt(Math.min(S.fans,C.fans))} / ${fk(C.fans)} fans`]]:[[S.fans>=C.fansLo,`${fmt(Math.min(S.fans,C.fansLo))} / ${fk(C.fansLo)} fans`],[b.wins>=1,`${Math.min(b.wins,1)} / 1 win against ${C.o}`],[S.fans>=C.fans,`or ${fk(C.fans)} fans on your own`]];
  return `<div class="bossBox${b.beat?' down':''}"><div class="bbTop"><b>${C.N}</b><small>${C.tier} · ${b.beat?`Beaten · you got ${window.BOSSLOOT?BOSSLOOT.name(id):`${C.p} ${C.trophyName}`}`:`${C.role} · ${fmt(r.fans)} fans`}</small></div>
   <div class="bossHP"><div class="bhRow boss"><span>Aura</span><i><u style="width:${clamp(b.aura,0,100)}%"></u></i><b>${Math.round(b.aura)}</b></div></div>
   ${C.extra?C.extra(b):''}${window.BOSSLOOT?BOSSLOOT.cardLine(id,b.beat):''}<p class="desc">${b.beat?`${cap(C.s)} still talks about ${C.fight}.`:b.met?`Record vs ${C.o}: ${b.wins}–${b.losses}. ${C.nem?`Every run-in makes ${C.o} madder. The fight only opens at ${fk(C.fans)} fans.`:`Win clashes to wear ${C.p} aura down before the fight.`}`:'You haven\'t crossed paths yet. Keep climbing.'}</p>
   ${b.beat?'':`<ul class="bossReq">${req.map(([ok,t])=>`<li class="${ok?'ok':''}">${t}</li>`).join('')}</ul>`}
   <button class="rw" data-a="boss" data-id="${id}"><span><b>${b.beat?`Open ${C.p} profile`:`Challenge: ${C.fight}`}</b><small>${b.beat?`${C.n} · ${C.crew}`:w||'Ready. Go get it.'}</small></span><span class="cost">›</span></button></div>`};
const oldSec=window.bossSec;
window.bossSec=()=>{if(!S||!S.bosses)return oldSec?oldSec():'';const ben=oldSec?oldSec():'';
  const sec=IDS.filter(i=>BOSS[i].secret).map(card).join('');
  const nem=IDS.filter(i=>BOSS[i].nem).map(card).join('');
  return `<div class="shSec">Boss ladder</div>`+IDS.filter(i=>!BOSS[i].secret&&!BOSS[i].nem).map(card).join('')+(nem?`<div class="shSec">Nemesis</div>`+nem:'')+(sec?`<div class="shSec">Secret boss</div>`+sec:'')+ben.replace(/<div class="shSec">[^<]*<\/div>/,'').replace('<div class="bbTop"><b>BEN BOATSON</b><small>','<div class="bbTop"><b>BEN BOATSON</b><small>Boss 3 of 3 · ')};
const oldOpen=window.bossOpen;
window.bossOpen=id=>{if(id&&BOSS[id]){if(window.person)person(id);return}oldOpen&&oldOpen()};
window.bossTag=id=>{if(BOSS[id]){const b=st(id);return b&&b.beat?'beaten':BOSS[id].tier.replace(/ of \d+/,'').toLowerCase()}if(id==='ben')return S.boss&&S.boss.crowned?'dethroned':'final boss';return ''};
window.bossWhyL=why;
window.LADDER={clash,skWin,skLose,met,live,st,why,auraTxt,diss,fight:fightL,callout,after};
})();
