// UNDAGROUND — content data. Every artist, label, brand and collective here is fictional.
const SKINS=['#f3d6bd','#e0b28c','#c48b62','#9a6440','#6e432a','#45291a'];
const SWATCH=['#0b0b0c','#e8e6e0','#3a3a3d','#7d7d82','#5d0a12','#b0001a','#1d2a44','#2f4f7f','#3f5f8a','#3b4a2a','#5b3d2b','#c9b99a','#d46aa0','#5e2a8a','#d8c030','#1d5c46'];
const HAIRC=['#0d0b0a','#2b1a10','#5a3a20','#e8e1c9','#b3001a','#e46aa8','#3a55ff','#cfcfcf'];
const DEFLOOK={body:'m',skin:'#9a6440',hair:'dreads',hairCol:'#0d0b0a',hairTip:'none',hat:'none',hatCol:'#0b0b0c',eyes:'none',top:'longtee',topCol:'#0b0b0c',bottom:'flare',botCol:'#0b0b0c',shoes:'hitop',shoeCol:'#e8e6e0',neck:'none',face:'none',pierce:'none',gloves:'none',grill:'none',beard:'none',ears:'none',wrist:'none',tats:'none',emb:'none',brows:'natural',lash:'none',ntat:'none',bag:'none',hold:'none',des:{}};
const EXEC_LOOK=Object.assign({},DEFLOOK,{hair:'buzz',hairCol:'#3a2a20',top:'suit',topCol:'#26262b',bottom:'cargo',botCol:'#26262b',shoes:'boots',eyes:'slim',skin:'#e0b28c'});
const OPT={
  body:[['m','Build A · broad'],['f','Build B · slim, lashes']],
  hair:[['short','Tousled crop'],['dreads','Long dreads'],['locsback','Tied-back locs'],['locsshort','Short locs'],['long','Long straight'],['pigtails','Pigtail puffs'],['bob','Sharp bob'],['braids','Knotless braids'],['freeform','Freeform locs'],['spikes','Spiked'],['curtain','Emo fringe'],['twists','Twists'],['mohawk','Mohawk'],['mullet','Mullet'],['buzz','Buzz cut'],['bald','Shaved'],['wigcap','Wig cap'],['sponge','Sponge twists'],['shag','Split-dye shag'],['starburst','Starburst spikes'],['curlylocs','Curly dreads'],['cornrows','Cornrows + plaits'],['blondtwists','Rope twists'],['corallocs','Chunky locs'],['locpuffs','Loc bunches'],['curlcrop','Short curls'],['curlmop','Big curly mop'],['twostrand','Two-strand locs'],['locmop','Loc mop'],['linedcurls','Lined-up curls']],
  hairTip:[['none','No tips'],['#e8e1c9','Bleached tips'],['#b3001a','Red tips'],['#e46aa8','Pink tips'],['#3a55ff','Blue tips']],
  hat:[['none','Nothing'],['balaclava','Ski mask'],['beanie','Beanie'],['trucker','Trucker hat'],['durag','Silk durag'],['bandana','Bandana'],['camo','Camo head wrap'],['hood','Hood up'],['redbrim','Two-tone trucker'],['fitted','Fitted cap'],['backcap','Backwards cap'],['flowerbeanie','Flower-patch beanie'],['snowbeanie','Snow-day beanie'],['xxlcap','Faded XXL cap']],
  eyes:[['none','Nothing'],['shield','Shield shades'],['slim','Slim tints'],['rimless','Red rimless'],['goggles','Goggles'],['specs','Black frames']],
  top:[['longtee','Longline tee'],['denim','Denim jacket'],['tee','Boxy tee'],['leather','Leather jacket'],['hoodie','Distressed hoodie'],['mesh','Mesh long-sleeve'],['bandtee','Band tee'],['fur','Faux fur coat'],['puffer','Puffer'],['jersey','Jersey'],['collage','Collage zip hoodie'],['rhinestone','Rhinestone varsity zip'],['crop','Cropped top'],['corset','Corset'],['polo','Polo shirt'],['camotee','Camo long-sleeve'],['denimprint','Denim-print top'],['vtee','Fitted V-neck tee'],['slogantee','Slogan tee'],['blazer','Blazer + graphic tee'],['workjacket','Hooded canvas work jacket'],['camohoodie','Red camo jaw hoodie'],['skytee','Rhinestone skyline tee'],['desiretee','Halftone face tee'],['tank','Distressed tank'],['redtee','Red-print tee'],['arcadetee','Arcade print tee'],['none','Shirtless'],['bomber','Nylon bomber'],['emblemtee','Emblem tee'],['maxtee','Big-print tee'],['ziphood','Open zip hoodie'],['snakeshirt','Snakeskin overshirt'],['archzip','Arched-letter zip hoodie'],['stripezip','Striped college zip'],['rugby','Striped script rugby'],['trackjkt','Contrast track jacket'],['checkzip','Faded checker zip'],['patchbomber','Patch leather bomber'],['racer','Stripe-sleeve racer jacket'],['blockpuffer','Color-block puffer'],['icejersey','Ice jersey long-sleeve']],
  bottom:[['flare','Leather flares'],['slim','Slim jeans, rolled cuffs'],['shorts','Knee shorts'],['stack','Stacked denim'],['cargo','Cargos'],['jorts','Jorts'],['sweats','Sweats'],['plaid','Plaid punk pants'],['skirt','Mini skirt + tights'],['scriptsweats','Baggy script sweats'],['trackers','Panel track pants'],['carpenter','Double-knee carpenters'],['pinstripe','Wide pinstripe slacks'],['destroyer','Shredded wide denim'],['paintcargo','Paint-splatter cargos'],['armor','Half-plaid denim']],
  shoes:[['lowtop','Clean low-tops'],['hitop','Chunky hi-tops'],['boots','Combat boots'],['platform','Platform boots'],['runner','Retro runners'],['skate','Skate shoes'],['court','Pine court highs'],['redhigh','Red and cement mic highs'],['icehigh','Ice-sole mic highs'],['micmule','Patent mic mules'],['hikers','Rope-lace hikers'],['clogs','Suede clogs']],
  neck:[['none','Nothing'],['silver','Silver chain'],['padlock','Padlock chain'],['choker','Spiked choker'],['rosary','Rosary'],['cuban','Iced cuban'],['anchor','Iced anchor piece'],['crosses','Silver cross chain'],['beads','Bead necklace'],['pearlcross','Pearl cross chain'],['goldcross','Gold bead cross'],['tennis','Double tennis chain'],['glove','Gold glove chain'],['icecross','Iced cross + long chain']],
  face:[['none','No face tats'],['stars','Star tats'],['tear','Teardrop'],['script','Forehead script'],['cross','Cross under eye'],['slit','Brow slits']],
  pierce:[['none','No piercings'],['lip','Lip ring'],['nose','Nose ring'],['brow','Brow bar'],['septum','Septum + snake bites'],['monroe','Monroe stud'],['dermals','Face dermals'],['multi','Full set']],
  gloves:[['none','No gloves'],['fingerless','Fingerless'],['leather','Leather gloves']],
  grill:[['none','No grill'],['braces','Braces'],['gold','Gold grill'],['ice','Iced grill'],['ruby','Ruby grill']],
  beard:[['none','Clean shaven'],['stubble','Stubble'],['stache','Thin mustache'],['goatee','Goatee + mustache'],['full','Full beard']],
  ears:[['none','No earrings'],['studs','Iced studs'],['hoops','Silver hoops']],
  wrist:[['none','Bare wrists'],['beads','White bead bracelets'],['iced','Iced tennis bracelet'],['watch','Iced watch']],
  tats:[['none','No arm tattoos'],['forearms','Forearm ink'],['sleeves','Full sleeves']],
  brows:[['natural','Natural brows'],['bleach','Bleached brows']],
  lash:[['none','Natural lashes'],['mega','Spider lashes'],['smoky','Smoky eyes']],
  ntat:[['none','No neck tattoo'],['piece','Neck piece']],
  bag:[['none','No bag'],['tote','Green tote'],['backpack','Backpack']],
  hold:[['none','Empty hands'],['cash','Stack of cash']]
};
// boss trophies: only ever taken from the boss who wears them
const TROPHY={'bag:tote':'2grimeyy','hat:backcap':'shortfuze','top:bomber':'sofanta','neck:tennis':'brickseason','neck:anchor':'Ben Boatson','neck:crosses':'Sunny','top:denimprint':'Jolly Santuna'};
const LOCKED={'top:patchbomber':2400,'top:racer':1600,'top:blockpuffer':900,'top:checkzip':480,'top:icejersey':350,'bottom:armor':650,'bottom:destroyer':420,'bottom:paintcargo':380,'shoes:hikers':320,'shoes:clogs':200,'hat:snowbeanie':120,'hat:xxlcap':110,'bag:tote':1e9,'hat:flowerbeanie':1e9,'top:snakeshirt':1500,'hat:backcap':1e9,'top:ziphood':900,'hat:fitted':1e9,'neck:icecross':1e9,'top:bomber':1e9,'neck:glove':1e9,'neck:tennis':1e9,'hat:redbrim':1e9,'top:workjacket':8500,'top:camohoodie':12500,'top:skytee':650,'top:desiretee':300,'neck:pearlcross':1e9,'grill:ruby':1e9,'neck:beads':1e9,'top:slogantee':1e9,'neck:anchor':1e9,'neck:crosses':1e9,'top:denimprint':1e9,'neck:cuban':12000,'grill:gold':3000,'grill:ice':15000};
const STY={body:{m:0,f:0},hair:{short:4,locsback:8,locsshort:6,long:7,pigtails:8,bob:6,braids:8,dreads:9,freeform:8,spikes:8,curtain:7,twists:6,mohawk:7,mullet:6,buzz:4,bald:3,wigcap:6,sponge:7,shag:9,starburst:11,curlylocs:10,cornrows:9,blondtwists:9,corallocs:8,locpuffs:8,curlcrop:5,curlmop:7,twostrand:10,locmop:9,linedcurls:8},hat:{none:0,balaclava:8,beanie:4,trucker:3,durag:5,bandana:4,camo:5,hood:4,redbrim:6,fitted:6,backcap:5,snowbeanie:6,xxlcap:5},eyes:{none:0,shield:8,slim:6,rimless:6,goggles:5},top:{denim:6,collage:10,rhinestone:10,longtee:8,tee:5,leather:9,hoodie:6,mesh:8,bandtee:7,fur:9,puffer:6,jersey:5,crop:8,corset:9,polo:6,camotee:6,denimprint:12,vtee:5,slogantee:9,blazer:9,workjacket:12,camohoodie:14,skytee:10,desiretee:8,none:4,suit:2,tank:8,redtee:7,arcadetee:7,bomber:8,emblemtee:7,maxtee:6,ziphood:5,archzip:8,stripezip:8,rugby:8,trackjkt:7,checkzip:10,patchbomber:13,racer:11,blockpuffer:10,icejersey:8},bottom:{slim:5,shorts:2,skirt:8,flare:9,stack:8,cargo:6,jorts:6,sweats:3,plaid:7,scriptsweats:7,trackers:7,carpenter:7,pinstripe:7,destroyer:9,paintcargo:9,armor:10},shoes:{lowtop:4,hitop:9,boots:8,platform:9,runner:5,skate:5,court:10,redhigh:11,icehigh:11,micmule:11,hikers:8,clogs:6},neck:{none:0,silver:4,cuban:12,anchor:16,crosses:12,beads:8,pearlcross:11,choker:6,padlock:6,rosary:5,goldcross:11,tennis:12,glove:9,icecross:8},face:{none:0,stars:4,tear:4,script:5,cross:4,slit:2},pierce:{none:0,lip:3,nose:3,brow:3,septum:4,monroe:3,dermals:5,multi:5},gloves:{none:0,fingerless:3,leather:4},grill:{none:0,braces:2,gold:5,ice:9,ruby:9},beard:{none:0,stubble:1,stache:1,goatee:2,full:3},ears:{none:0,studs:3,hoops:2},wrist:{none:0,beads:2,iced:5,watch:4},tats:{none:0,forearms:3,sleeves:5},brows:{natural:0,bleach:3},lash:{none:0,mega:4,smoky:3},ntat:{none:0,piece:4}};
const PRESETS=[
  ['Day one',{hair:'short',hairCol:'#140e0a',hairTip:'none',hat:'none',top:'tee',topCol:'#d6d3cc',bottom:'shorts',botCol:'#2f2f33',shoes:'lowtop',shoeCol:'#dcd9d2',eyes:'none',neck:'none',face:'none',pierce:'none',gloves:'none'}],
  ['Denim',{body:'f',hair:'long',hairCol:'#0d0b0a',hairTip:'none',hat:'none',top:'denim',topCol:'#3f5f8a',bottom:'slim',botCol:'#2a3d5c',shoes:'lowtop',shoeCol:'#dcd9d2',eyes:'none',neck:'silver',face:'none',pierce:'nose',gloves:'none'}],
  ['Rage kid',{hair:'dreads',hairCol:'#0d0b0a',hairTip:'#e8e1c9',hat:'none',top:'leather',topCol:'#0b0b0c',bottom:'flare',botCol:'#0b0b0c',shoes:'hitop',shoeCol:'#e8e6e0',eyes:'shield',neck:'padlock',face:'stars',pierce:'none',gloves:'none'}],
  ['Vamp',{hair:'dreads',hairCol:'#0d0b0a',hairTip:'#b3001a',hat:'balaclava',hatCol:'#0b0b0c',top:'mesh',topCol:'#0b0b0c',bottom:'flare',botCol:'#0b0b0c',shoes:'platform',shoeCol:'#0b0b0c',eyes:'none',neck:'choker',face:'cross',pierce:'none',gloves:'leather'}],
  ['Jerk',{hair:'twists',hairCol:'#0d0b0a',hairTip:'none',hat:'trucker',hatCol:'#b0001a',top:'jersey',topCol:'#e8e6e0',bottom:'stack',botCol:'#2f4f7f',shoes:'runner',shoeCol:'#e8e6e0',eyes:'slim',neck:'silver',face:'none',pierce:'nose',gloves:'none'}],
  ['Plugg',{hair:'freeform',hairCol:'#2b1a10',hairTip:'none',hat:'none',top:'hoodie',topCol:'#3a3a3d',bottom:'cargo',botCol:'#3b4a2a',shoes:'skate',shoeCol:'#0b0b0c',eyes:'rimless',neck:'rosary',face:'tear',pierce:'lip',gloves:'none'}],
  ['Punk',{hair:'spikes',hairCol:'#b3001a',hairTip:'none',hat:'none',top:'bandtee',topCol:'#0b0b0c',bottom:'plaid',botCol:'#5d0a12',shoes:'boots',shoeCol:'#0b0b0c',eyes:'none',neck:'choker',face:'script',pierce:'multi',gloves:'fingerless'}],
  ['Emo',{hair:'curtain',hairCol:'#0d0b0a',hairTip:'none',hat:'none',top:'longtee',topCol:'#e8e6e0',bottom:'flare',botCol:'#1d2a44',shoes:'hitop',shoeCol:'#0b0b0c',eyes:'none',neck:'silver',face:'slit',pierce:'brow',gloves:'none'}],
  ['Baddie',{body:'f',hair:'pigtails',hairCol:'#e46aa8',hairTip:'none',hat:'none',top:'crop',topCol:'#0b0b0c',bottom:'stack',botCol:'#1d2a44',shoes:'platform',shoeCol:'#0b0b0c',eyes:'none',neck:'padlock',face:'stars',pierce:'multi',gloves:'none'}],
  ['Goth girl',{body:'f',hair:'long',hairCol:'#0d0b0a',hairTip:'#b3001a',hat:'none',top:'corset',topCol:'#0b0b0c',bottom:'skirt',botCol:'#0b0b0c',shoes:'platform',shoeCol:'#0b0b0c',eyes:'none',neck:'choker',face:'cross',pierce:'nose',gloves:'leather'}],
  ['Collage',{hair:'twists',hairCol:'#0d0b0a',hairTip:'none',hat:'none',top:'collage',topCol:'#3a3a3e',bottom:'stack',botCol:'#1d2a44',shoes:'boots',shoeCol:'#0b0b0c',eyes:'slim',neck:'silver',face:'none',pierce:'none',gloves:'none'}],
  ['Rhinestone',{hair:'curtain',hairCol:'#0d0b0a',hairTip:'none',hat:'none',top:'rhinestone',topCol:'#2a2a2e',bottom:'flare',botCol:'#0b0b0c',shoes:'platform',shoeCol:'#0b0b0c',eyes:'none',neck:'cuban',face:'stars',pierce:'multi',gloves:'none'}],
  ['Script zip',{hair:'twists',hairCol:'#0d0b0a',hairTip:'none',hat:'none',top:'archzip',topCol:'#17694a',bottom:'scriptsweats',botCol:'#1d1d23',shoes:'court',shoeCol:'#1d5c46',eyes:'none',neck:'silver',face:'none',pierce:'none',gloves:'none'}],
  ['Track star',{hair:'braids',hairCol:'#0d0b0a',hairTip:'none',hat:'none',top:'trackjkt',topCol:'#1b1b20',bottom:'trackers',botCol:'#1d4a36',shoes:'court',shoeCol:'#1d5c46',eyes:'slim',neck:'silver',face:'none',pierce:'none',gloves:'none'}],
  ['Winter',{hair:'dreads',hairCol:'#0d0b0a',hairTip:'none',hat:'beanie',hatCol:'#5d0a12',top:'fur',topCol:'#0b0b0c',bottom:'stack',botCol:'#0b0b0c',shoes:'boots',shoeCol:'#0b0b0c',eyes:'shield',neck:'silver',face:'none',pierce:'none',gloves:'leather'}]
];
const CITIES=['Atlanta','Charlotte','Phoenix','Houston','Los Angeles','New York','Detroit','Memphis','Chicago','Philadelphia','Dallas','Cleveland','Baltimore'];
const GENRES=[['rage','Rage','Blown-out synths, distorted 808s, mosh pits.'],['jerk','Jerk','Fast, bouncy and chaotic. The internet\'s favourite revival.'],['plugg','Plugg','Floaty bells and cloud melodies.'],['dark','Dark trap','Horror loops, slow menace, vamp energy.'],['pluggnb','Pluggnb','Heartbreak melodies over plugg drums.'],['digi','Digicore','Pitched vocals, glitches, hyperspeed.']];
const ORIGINS=[
  ['bedroom','Bedroom producer','Beats +15, flow +5. You taught yourself on a cracked DAW.',s=>{s.prod+=15;s.skill+=5}],
  ['choir','Church choir kid','Flow +15, mood +5. You can actually sing.',s=>{s.skill+=15;s.mood+=5}],
  ['skater','Skate rat','Rep +10, health +10, starts with a crew.',s=>{s.rep+=10;s.health+=10;s.rel.tre.r+=15}],
  ['street','Trouble kid','Rep +15, heat +15, $300 in a shoebox.',s=>{s.rep+=15;s.heat+=15;s.money+=300}],
  ['online','Terminally online','Fans +400, clout +8, hype +10.',s=>{s.fans+=400;s.clout+=8;s.hype+=10}]
];
const PRODUCERS=[
  {id:'nyx',n:'nyxbeats',q:42,need:0,price:150,d:'Local producer from your high school. Sends 40 beats a day.'},
  {id:'lucid',n:'lucid.wav',q:56,need:1500,price:600,d:'Online plugg producer with a cult following.'},
  {id:'kxdd',n:'KXDD GLO',q:69,need:12000,price:2500,d:'Rage producer whose synths sound like car alarms in hell.'},
  {id:'f8',n:'f8tal',q:78,need:60000,price:9000,d:'Producer behind half the underground\'s biggest songs.'},
  {id:'vanta',n:'Saint Vanta',q:88,need:-1,price:0,d:'Founder of NOCTVRN. Only works with family.'}
];
const RIVALS=[
  {id:'hex',n:'YUNG HEX',g:'rage',fans:9000,sk:52,look:{hair:'dreads',hairTip:'#b3001a',top:'leather',topCol:'#0b0b0c',bottom:'flare',shoes:'platform',shoeCol:'#0b0b0c',eyes:'shield',neck:'cuban',skin:'#6e432a'}},
  {id:'morgue',n:'LIL MORGUE',g:'dark',fans:4000,sk:47,look:{hair:'curtain',hat:'balaclava',hatCol:'#5d0a12',top:'mesh',bottom:'flare',shoes:'boots',neck:'choker',skin:'#e0b28c'}},
  {id:'six',n:'SIXSHOOTA',g:'jerk',fans:15000,sk:58,look:{hair:'twists',hat:'trucker',hatCol:'#1d2a44',top:'jersey',topCol:'#b0001a',bottom:'stack',botCol:'#2f4f7f',shoes:'runner',skin:'#45291a'}},
  {id:'cherry',n:'CHERRY VENDETTA',g:'rage',fans:22000,sk:63,fem:1,look:{body:'f',skin:'#9a6440',hair:'pigtails',hairCol:'#e46aa8',top:'crop',topCol:'#0b0b0c',bottom:'stack',botCol:'#1d2a44',shoes:'platform',shoeCol:'#0b0b0c',neck:'cuban',pierce:'multi',face:'stars'}},
  {id:'sunny',n:'SUNNY',g:'plugg',fans:36000,sk:64,boss:1,look:{body:'m',skin:'#a87150',hair:'locsshort',hairCol:'#120d0a',hairTip:'none',hat:'camo',hatCol:'#7d7550',eyes:'none',top:'camotee',topCol:'#7d7550',bottom:'cargo',botCol:'#3a3a3d',shoes:'boots',shoeCol:'#4b3423',neck:'crosses',beard:'goatee',ntat:'piece',ears:'none',wrist:'none',tats:'forearms',face:'none',pierce:'none',gloves:'none',grill:'none'}},
  {id:'eightd',n:'EIGHTDANGEROUS',g:'rage',fans:140000,sk:86,boss:1,secret:1,look:{body:'m',skin:'#4a2a1c',hair:'curlylocs',hairCol:'#9e0f1a',hairTip:'none',hat:'none',eyes:'none',top:'tank',topCol:'#0c0c0d',bottom:'stack',botCol:'#0b0b0c',shoes:'boots',shoeCol:'#0b0b0c',neck:'none',pierce:'multi',ears:'studs',wrist:'none',tats:'sleeves',face:'none',gloves:'none',grill:'ruby',beard:'none'}},
  {id:'jolly',n:'JOLLY SANTUNA',g:'rage',fans:170000,sk:80,boss:1,fem:1,look:{body:'f',skin:'#d9a988',hair:'long',hairCol:'#d9cfb6',hairTip:'none',hat:'none',eyes:'none',top:'denimprint',topCol:'#7f8fc0',bottom:'stack',botCol:'#3f5f8a',shoes:'platform',shoeCol:'#0b0b0c',neck:'none',brows:'bleach',lash:'mega',pierce:'septum',ears:'none',wrist:'none',tats:'none',face:'none',gloves:'none',grill:'none'}},
  {id:'brick',n:'BRICKSEASON',g:'rage',fans:420000,sk:88,boss:1,look:{body:'m',skin:'#5a3220',hair:'blondtwists',hairCol:'#a8773a',beardCol:'#140c08',hairTip:'none',hat:'none',eyes:'none',top:'leather',topCol:'#0c0c0d',bottom:'stack',botCol:'#0b0b0c',shoes:'boots',shoeCol:'#111111',neck:'tennis',ears:'studs',beard:'goatee'}},
  {id:'fuze',n:'shortfuze',g:'pluggnb',fans:1200000,sk:84,boss:1,look:{body:'m',skin:'#bd8558',hair:'curlcrop',hairCol:'#120d0a',hat:'backcap',hatCol:'#eeeeea',top:'ziphood',topCol:'#86847f',innerCol:'#f0eee9',bottom:'slim',botCol:'#3d4b63',shoes:'lowtop',shoeCol:'#efeee9',beard:'stache',belt:1,lids:'heavy',brows:'flat'}},
  {id:'sofanta',n:'SOFANTA',g:'pluggnb',fans:90000,sk:78,boss:1,secret:1,look:{body:'m',skin:'#6e432a',hair:'corallocs',hairCol:'#7a3326',hairTip:'#e27a70',top:'bomber',topCol:'#0d0d0f',bottom:'slim',botCol:'#0b0b0c',shoes:'boots',shoeCol:'#111',beard:'none'}},
  {id:'dstroy',n:'DSTROYERR',g:'rage',fans:160000,sk:85,boss:1,secret:1,look:{body:'m',skin:'#5a3524',hair:'buzz',hairCol:'#0d0b0a',hairTip:'none',hat:'redbrim',hatCol:'#d4242e',eyes:'none',top:'arcadetee',topCol:'#4a4b30',bottom:'cargo',botCol:'#2a2a2e',shoes:'hitop',shoeCol:'#e8e6e0',beard:'goatee'}},
  {id:'grim',n:'2grimeyy',g:'rage',fans:1400,sk:6,boss:1,secret:1,look:{body:'m',skin:'#c99a78',hair:'curlmop',hairCol:'#17110d',eyes:'specs',top:'snakeshirt',topCol:'#d6d6d3',innerCol:'#0b0b0c',bottom:'stack',botCol:'#8f9cab',shoes:'runner',shoeCol:'#d8d8d8',bag:'tote',bagCol:'#245c40'}},
  {id:'ben',n:'BEN BOATSON',g:'dark',fans:850000,sk:94,boss:1,look:{body:'m',skin:'#5a3726',hair:'locsback',hairCol:'#1a130e',hairTip:'#4a443e',hat:'none',eyes:'none',top:'polo',topCol:'#151b30',emb:'anchor',bottom:'slim',botCol:'#1a1a1d',shoes:'lowtop',shoeCol:'#e8e6e0',neck:'anchor',beard:'goatee',ears:'studs',wrist:'beads',tats:'sleeves',face:'none',pierce:'none',gloves:'none',grill:'none'}},
  {id:'glo',n:'glo4ever',g:'pluggnb',fans:2500,sk:44,look:{hair:'freeform',top:'hoodie',topCol:'#d46aa0',bottom:'cargo',botCol:'#3a3a3d',shoes:'skate',eyes:'rimless',skin:'#9a6440'}}
];
const LEAKERS=['vaultkeeper','cdq.dealer','snippetgod','grailhunter','leakbaby','unreleased.exe'];
const BIGS=['KXNG RAZOR','DYSPHORIA','PRINCE OF NOTHING','JUVIE ANGEL','HOLLOW SAINT'];
const SONGW=['VAMP ANTHEM','NOSEBLEED','DEATHWISH','PHANTOM','SKELETONS','BLOOD MOON','OVERSEAS','CEMETERY','NO LOVE','POP OUT','SHOOTING STAR','X-RAY','CHAINSAW','DEMON TIME','LOCKED IN','SPACESHIP','HEARTLESS','VENOM','NIGHTCRAWLER','ICE AGE','TOXIC','666 MILES','CRASH OUT','BACKSTAGE','DIRTY MONEY','GOTHAM','LIGHTS OUT','MOSH PIT','HELL ON EARTH','SUPERSTAR','BLACKOUT','NEW MONEY','ROCKSTAR','GHOST TOWN','STAB','SAINT','RUN IT UP','FADED','LEATHER','STATIC','HALO','CROSSES','CODE RED','2 FAST','NO SLEEP','DOPAMINE','DUST','MIRRORS','KNIVES OUT','VOID'];
const SONGSUF=['',' (freestyle)','!!',' 2',' (intro)','?','',' pt. 2','','',' (outro)'];
const PROJW=['DIE YOUNG','A GREAT CHAOS','NOCTURNAL','NO SAINTS','VAMPIRE CLUB','BLOOD ON THE LEATHER','HEAVEN WAS FULL','DEMONS IN MY HEAD','SIX FEET UNDA','ETERNAL NIGHT','NEW RELIGION','LOST TAPES','ROCKSTAR MADE','ANTIHERO','CHAOS THEORY','TOO LATE TO PRAY'];
const NAMEP=['Lil ','Yung ','Saint ','Baby ','Kid ','Glo ','Prince ','Phantom ','','','',''];
const NAMEW=['Hex','Void','Nyx','Razor','Ghost','Ash','Sorrow','Crash','Static','Venom','Mercy','Ruin','Lucid','Zero','Grave','Opal','Sxint','Vamp','Sinner','Halo','Kxsh','Wraith','Juvie','Moth'];
const NAMES=['Ty','Jalen','Marcus','Devin','Andre','Zion','Kai','Mason','Nico','Elijah','Jordan','Aaliyah','Maya','Kiara','Jayden','Amir','Leo','Isaiah'];
const PARTNERS=['Nia','Sky','Jade','Rio','Mila','Ava','Raven','Luna','Kenji','Andre','Dani','Remy'];
const VENUES=[
  {id:'house',n:'House party',min:0,cap:40,pay:0,size:'house',d:'Living room. Somebody\'s mom is upstairs.'},
  {id:'basement',n:'DIY basement show',min:250,cap:120,pay:200,size:'basement',d:'Sweaty, low ceiling, legendary.'},
  {id:'club',n:'Club show',min:3000,cap:450,pay:1500,size:'club',d:'A real stage and a real sound guy.'},
  {id:'venue',n:'Headline venue',min:25000,cap:2500,pay:12000,size:'venue',d:'Your name on the marquee.'},
  {id:'arena',n:'Arena headline',min:400000,cap:15000,pay:140000,size:'big',d:'The pit becomes a weather system.'}
];
const CARS=[['beater',"'04 sedan",3500,2,'#5b5b60'],['muscle','Blacked-out muscle car',42000,6,'#0b0b0c'],['suv','Boxy German SUV',165000,10,'#0b0b0c'],['super','Italian supercar',330000,15,'#b0001a']];
const HOMES=[['mom',"Mom's house",0,'bedroom'],['apt','Studio apartment',1100,'studio'],['loft','Downtown loft',5000,'studio'],['mansion','Hills mansion',22000,'mansion']];
const STUDIO=[[1,'Real mic and interface',700,4],[2,'Treated home booth',6000,9],[3,'Pro studio build-out',45000,15]];
const TIERS=[[0,'Nobody'],[500,'Local'],[5000,'Rising'],[25000,'Underground name'],[100000,'Cult icon'],[500000,'Headliner'],[2000000,'Mainstream threat'],[5000000,'Legend']];
const ACH={first_song:'First take',first_drop:'Out now',first_show:'First show',fans1k:'1K fans',fans10k:'10K fans',fans100k:'100K fans',fans1m:'1M fans',viral:'Gone viral',signed:'Signed',collective:'Family',album:'Album out',tour:'On the road',festival:'Festival slot',fashion:'Fashion week',beef_won:'Won the beef',jail:'Free me',mansion:'Hills mansion',video:'Music video',plaque:'Gold plaque',merch:'Merch drop',sold_out:'Sold out',dark_era:'Went dark',arena:'Arena',legend:'Legend',leak:'Leaked'};

// ---------- EVENTS ----------
// c: condition, pre: context, x: text, ch: [label, fx(s,c) => outcome text]
const EVENTS=[
{id:'snipviral',w:4,c:s=>vault().some(g=>g.snip),pre:s=>({g:pick(vault().filter(g=>g.snip))}),t:'Your snippet blew up',
 x:(s,c)=>`The 20-second snippet of "${c.g.t}" just passed 2M views. Every comment says the same thing: <b>DROP THIS RN</b>.`,
 ch:[['Drop it tonight',(s,c)=>{c.g.boost+=4;releaseSong(c.g,true);add('fans',Math.round(500+s.fans*.2));ach('viral');cine('viral',{t:c.g.t});return `You dropped "${c.g.t}" at midnight. It's the most-played song in the underground this week.`}],
     ['Make them wait',(s,c)=>{add('hype',20);s.leakRisk+=.12;return 'You posted a black square. The demand doubled — and so did the leakers\' interest.'}],
     ['Post another snippet',(s,c)=>{add('hype',10);add('clout',5);c.g.boost+=1;return 'A second angle, a second verse. Fans are making edits of the snippet now.'}]]},
{id:'viral',w:3,c:s=>released().length>0,pre:s=>({g:pick(released())}),t:'Something is happening',
 x:(s,c)=>`"${c.g.t}" is soundtracking 40K videos. Kids are jumping off couches to it.`,
 ch:[['Ride the wave',(s,c)=>{c.g.boost+=3;add('fans',Math.round(600+s.fans*.25));add('clout',8);ach('viral');cine('viral',{t:c.g.t});return `"${c.g.t}" took off. A wave of new fans found you.`}],
     ['Stay mysterious',(s,c)=>{c.g.boost+=2;add('hype',12);add('rep',4);return 'You said nothing. Somehow that made it bigger.'}]]},
{id:'leaker',w:3,c:s=>vault().length>=2&&s.fans>800,pre:s=>({n:Math.min(vault().length,ri(2,5)),p:Math.round(400+s.fans*.02),who:pick(LEAKERS)}),t:'A leaker in your DMs',
 x:(s,c)=>`An account called <b>${c.who}</b> says they have ${c.n} of your unreleased songs. They want ${usd(c.p)} or everything goes up on the leak forums.`,
 ch:[['Pay them',(s,c)=>{if(s.money<c.p)return leakIt(c.n,'You couldn\'t cover it. They posted everything anyway.');s.money-=c.p;if(chance(.45))return leakIt(c.n,'You paid. They leaked it anyway. Lesson learned.');return 'You paid. The account went dark. For now.'}],
     ['Ignore it',(s,c)=>chance(.7)?leakIt(c.n,'They weren\'t bluffing. Your songs are on the forums.'):'It was a bluff. Nothing came out.'],
     ['Drop the songs yourself first',(s,c)=>{const v=vault().slice(0,c.n);v.forEach(g=>{g.boost+=1;releaseSong(g,true)});add('rep',6);return `You dropped ${v.length} songs before they could. The leaker got ratioed.`}]]},
{id:'hacked',w:2,c:s=>vault().length>=3&&s.fans>3000,t:'Account compromised',
 x:()=>'Someone phished your email. Your whole vault — demos, reference tracks, voice memos — is sitting on a leak forum.',
 ch:[['Drop an official "leaks" tape',(s)=>{leakIt(99);const v=vault();const p=makeProject('LEAKED & LOADED',v,'tape');releaseProject(p,true);return 'You cleaned up the mixes and dropped them as a tape. Fans respect it.'}],
     ['Scrap it all, start over',(s)=>{leakIt(99);vault().forEach(g=>g.gone=true);add('skill',4);add('mood',-10);return 'You deleted every session file. New era. Better songs.'}],
     ['Go live and rant',(s)=>{leakIt(99);add('clout',7);add('rep',-3);add('hype',8);return 'An hour-long rant in the dark. It got clipped a hundred times.'}]]},
{id:'grail',w:3,c:s=>s.songs.some(g=>g.leaked&&g.rel==null&&!g.gone),pre:s=>({g:pick(s.songs.filter(g=>g.leaked&&g.rel==null&&!g.gone))}),t:'The leak became a grail',
 x:(s,c)=>`Fans are calling leaked "${c.g.t}" your best song ever. A petition to release it has 30K signatures.`,
 ch:[['Officially release it',(s,c)=>{c.g.boost+=3;releaseSong(c.g,true);add('rep',5);return `The CDQ version of "${c.g.t}" is finally out. The forums are celebrating.`}],
     ['Refuse. That\'s the old me.',(s,c)=>{add('rep',3);add('hype',6);return 'You never release it. It becomes legend.'}]]},
{id:'dropit',w:3,c:s=>s.fans>2000&&sinceRelease()>4&&s.hype>15,t:'"DROP THE ALBUM"',
 x:()=>'Every comment under every post — even your mom\'s — says the same three words.',
 ch:[['Post a cryptic black square',(s)=>{add('hype',10);return 'Hype climbs. Nobody knows what it means, including you.'}],
     ['Announce a date',(s)=>{s.promise={m:s.months+2};add('hype',22);return 'You announced a drop date two months out. Now you have to deliver.'}],
     ['Log off for a while',(s)=>{add('mood',8);add('hype',-4);return 'Peace and quiet. Mostly.'}]]},
{id:'collective',w:6,once:1,c:s=>s.fans>=12000&&!s.label,t:'DM from Saint Vanta',
 x:()=>'"u hard fr. pull up to LA. we tryna build." — <b>Saint Vanta</b>, founder of <b>NOCTVRN</b>, the most feared collective in the underground.',
 ch:[['Fly out and join NOCTVRN',(s)=>{s.label={n:'NOCTVRN',type:'collective'};s.cut=.2;add('rep',15);add('clout',15);add('hype',20);add('fans',Math.round(s.fans*.25));s.rel.vanta={n:'Saint Vanta',role:'Collective head',r:60};ach('signed');ach('collective');cine('signing',{who:'NOCTVRN'});return 'You\'re family now. The collective takes 20%, but the whole scene is watching.'}],
     ['Stay independent',(s)=>{add('rep',6);return 'You said thanks but no thanks. People respect that.'}]]},
{id:'indie',w:3,c:s=>s.fans>=3000&&!s.label&&!s.flags.indieNo,pre:s=>({a:Math.round(3000+s.fans*.5)}),t:'Indie label offer',
 x:(s,c)=>`<b>Graveyard Shift Records</b> offers a ${usd(c.a)} advance for a 50/50 split on streams.`,
 ch:[['Sign it',(s,c)=>{s.money+=c.a;s.label={n:'Graveyard Shift',type:'indie'};s.cut=.5;add('fans',Math.round(s.fans*.12));ach('signed');AU.play('cash');cine('signing',{who:'Graveyard Shift Records'});return 'Signed. Playlists open up, half your streams go to them.'}],
     ['Pass',(s)=>{s.flags.indieNo=1;add('rep',3);return 'You bet on yourself.'}]]},
{id:'major',w:5,c:s=>s.fans>=40000&&(!s.label||s.label.type!=='major')&&!(s.flags.majorNo>s.months),pre:s=>({a:Math.round(50000+s.fans*1.2)}),t:'Sinner Music Group',
 x:(s,c)=>`A major-label A&R offers a <b>${usd(c.a)}</b> advance. The catch: it\'s a 360 deal. They take 80% of streams.`,
 ch:[['Sign it',(s,c)=>signMajor(c.a,.8)],
     ['Negotiate',(s,c)=>chance(.5)?signMajor(Math.round(c.a*.7),.6):(s.flags.majorNo=s.months+12,'They walked. "There\'s a hundred of you," the A&R said.')],
     ['Decline',(s)=>{add('rep',8);s.flags.majorNo=s.months+12;return 'You turned down major money. The underground loves you for it.'}]]},
{id:'sub',w:4,c:s=>s.fans>300,pre:s=>({r:pick(s.rivals)}),t:'Shots fired',
 x:(s,c)=>`<b>${c.r.n}</b> posted a story: "some of these lil ${GN(s.genre).toLowerCase()} clones need to stop biting." Everyone is tagging you.`,
 ch:[['Record a diss track',(s,c)=>dissTrack(c.r.id)],
     ['Clap back online',(s,c)=>{add('clout',6);relAdd(c.r.id,-15);add('heat',3);return 'Your reply did numbers. The beef is officially on.'}],
     ['Ignore it',(s)=>{add('rep',2);return 'You stayed above it.'}],
     ['DM them to squash it',(s,c)=>{relAdd(c.r.id,20);return `${c.r.n} replied "u right, love." Crisis avoided.`}]]},
{id:'credit',w:2,c:s=>released().some(g=>g.p&&g.p!=='self'),pre:s=>{const g=pick(released().filter(g=>g.p&&g.p!=='self'));return {g,p:PRODUCERS.find(p=>p.id===g.p)}},t:'Producer beef',
 x:(s,c)=>`<b>${c.p.n}</b> says you never paid for the beat on "${c.g.t}" and is threatening to get it taken down.`,
 ch:[['Pay and give full credit',(s,c)=>{const k=Math.min(s.money,c.p.price*2);s.money-=k;relAdd(c.p.id,15);return `You paid ${usd(k)}. ${c.p.n} reposted the song.`}],
     ['Argue publicly',(s,c)=>{relAdd(c.p.id,-35);add('clout',4);if(chance(.4)){c.g.gone=true;return `${c.p.n} filed a claim. "${c.g.t}" got pulled from streaming.`}return 'Messy, but the song stays up.'}]]},
{id:'plant',w:2,c:s=>s.fans>5000,t:'"Industry plant"',
 x:()=>'A viral thread claims you\'re a label-manufactured industry plant. 40K likes.',
 ch:[['Post old bedroom recordings as receipts',(s)=>{add('rep',8);add('clout',3);return 'Grainy 2021 freestyles. The thread\'s author deleted their account.'}],
     ['Ignore it',(s)=>{add('rep',-4);return 'Silence looked like guilt to some people.'}],
     ['"yeah I\'m planted. watch me grow"',(s)=>{add('clout',8);add('rep',-2);return 'Unhinged and effective. It became a meme.'}]]},
{id:'bots',w:2,c:s=>s.fans>2000&&released().length,pre:s=>({g:pick(released())}),t:'Streams flagged',
 x:(s,c)=>`The platform flagged "${c.g.t}" for artificial streaming. You didn\'t buy streams — probably a hater botting it to get it pulled.`,
 ch:[['Appeal',(s,c)=>{if(chance(.55))return 'Appeal approved. The song is back.';c.g.gone=true;return `Appeal denied. "${c.g.t}" is gone from streaming.`}],
     ['Re-upload it',(s,c)=>{c.g.st=Math.round(c.g.st*.3);c.g.rel=s.months;c.g.boost=1.5;return 'Fresh upload, zero streams. Fans rallied to it.'}]]},
{id:'ai',w:2,c:s=>s.fans>8000,t:'AI you is going viral',
 x:()=>'A song made with a cloned version of your voice is trending. Half the internet thinks it\'s a leak.',
 ch:[['Get it taken down',(s)=>{add('rep',3);s.money-=Math.min(s.money,500);return 'Lawyers cost money. The fake is gone.'}],
     ['Remake it for real',(s)=>{const g=makeSong({t:'NOT AI (REAL)',q:clamp(S.skill+20,20,95)});releaseSong(g,true);g.boost+=2;return 'You made a real version. It\'s better. Everyone\'s talking about it.'}],
     ['Repost it, laughing',(s)=>{add('clout',10);add('rep',-5);return 'Chaotic. Hilarious. Old heads are mad.'}]]},
{id:'designer',w:3,once:1,c:s=>s.clout>30&&drip()>55,t:'A designer slid in',
 x:()=>'An avant-garde Paris designer, <b>Maison Nuit</b>, wants to dress you and fly you out for fashion week.',
 ch:[['Pack your bags',(s)=>{s.look.des.top=1;s.look.des.shoes=1;add('clout',15);add('fans',Math.round(s.fans*.1));ach('fashion');cine('fashion');return 'You walked the show in head-to-toe archive. Fit pics everywhere.'}],
     ['Not my scene',(s)=>{add('rep',2);return 'You stayed home and recorded instead.'}]]},
{id:'bootleg',w:2,c:s=>s.fans>5000,t:'Bootleg merch everywhere',
 x:()=>'Fake tees with your face (badly drawn) are selling outside every show and online.',
 ch:[['Send a cease and desist',(s)=>{s.money-=Math.min(s.money,300);return 'It worked. Mostly.'}],
     ['Collab with the bootlegger',(s)=>{const m=Math.round(s.fans*.02);s.money+=m;add('rep',4);AU.play('cash');return `You made it official. ${usd(m)} and a funny story.`}],
     ['Drop official merch tomorrow',(s)=>{doMerch(true);return 'Speedrun merch drop. It sold.'}]]},
{id:'mom',w:3,c:s=>s.age<21&&s.home==='mom'&&!s.flags.momTalk,t:'Mom wants a talk',
 x:()=>'"Baby, I love the music. But you need a plan B." She slides a community college pamphlet across the table.',
 ch:[['Get a day job to help out',(s)=>{s.flags.momTalk=1;s.job=true;relAdd('mom',12);return 'You took a job at the burger spot. Less time, more money.'}],
     ['"This IS the plan."',(s)=>{s.flags.momTalk=1;relAdd('mom',-10);add('hype',2);return 'She shook her head. She still came to your next show.'}]]},
{id:'tre',w:2,c:s=>s.rel.tre&&s.rel.tre.r>30,pre:s=>({p:1500}),t:'Tre needs help',
 x:(s,c)=>`Your day-one Tre got picked up. Bail is ${usd(c.p)}.`,
 ch:[['Pay it',(s,c)=>{if(s.money<c.p){relAdd('tre',-5);return 'You don\'t have it. You called everyone you know. Not enough.'}s.money-=c.p;relAdd('tre',25);return 'Tre is home. He\'ll never forget that.'}],
     ['Can\'t right now',(s)=>{relAdd('tre',-20);return 'He understood. Kind of.'}]]},
{id:'radio',w:3,c:s=>s.label&&s.label.type==='major',t:'The label wants a radio song',
 x:()=>'Your A&R wants a clean, catchy single with a pop feature. "Something for the gas station speakers."',
 ch:[['Do it',(s)=>{const g=makeSong({t:'SUMMER (feat. a pop star)',q:clamp(S.skill+15,30,90),g:'pluggnb'});g.feat='a pop star';releaseSong(g,true);g.boost+=4;add('rep',-15);add('fans',Math.round(s.fans*.3));return 'It\'s everywhere. Your day-one fans are not happy.'}],
     ['Refuse',(s)=>{add('rep',8);if(chance(.5)){add('hype',-15);return 'The label shelved your next project out of spite.'}return 'They backed down. For now.'}]]},
{id:'fest',w:5,once:1,c:s=>s.fans>=25000,t:'RAGEFEST wants you',
 x:()=>'You\'re on the <b>RAGEFEST</b> lineup. Small font. Third line. But you\'re on it.',
 ch:[['Lock in and rehearse',(s)=>{const m=Math.round(8000+s.fans*.05);s.money+=m;add('fans',Math.round(8000+s.fans*.2));add('clout',12);add('health',-6);ach('festival');cine('festival');return `The pit opened up like the Red Sea. ${usd(m)} and a career-defining set.`}],
     ['Pass this year',(s)=>'Maybe next year.']]},
{id:'tweets',w:2,c:s=>s.fans>10000,t:'Your old posts resurfaced',
 x:()=>'Somebody dug up some deeply embarrassing posts from when you were twelve.',
 ch:[['Apologize',(s)=>{add('clout',-2);add('rep',1);return 'Quick, humble, done.'}],
     ['"I was twelve"',(s)=>{add('clout',3);return 'Fair point, said the internet.'}],
     ['Delete the account',(s)=>{add('hype',6);add('clout',-4);return 'Gone. Mystery era unlocked.'}]]},
{id:'fantat',w:2,c:s=>s.fans>15000,t:'A fan tattooed your face',
 x:()=>'On their forearm. It looks nothing like you. They tagged you anyway.',
 ch:[['Repost it',(s)=>{add('clout',5);add('fans',Math.round(s.fans*.02));return 'Wholesome, weird, viral.'}],
     ['Fly them out to a show',(s)=>{s.money-=Math.min(s.money,400);add('rep',5);add('fans',Math.round(s.fans*.03));return 'They cried on stage. So did you, a little.'}]]},
{id:'feat',w:3,c:s=>s.fans>1500,pre:s=>({b:pick(BIGS),p:Math.round(2000+s.fans*.15)}),t:'Feature opportunity',
 x:(s,c)=>`<b>${c.b}</b> will hop on a song for ${usd(c.p)}.`,
 ch:[['Pay for the verse',(s,c)=>{if(s.money<c.p)return 'You can\'t afford it.';s.money-=c.p;if(chance(.25))return `${c.b} took the money and never sent the verse. Classic.`;s.inv.feat=c.b;return `Verse received. Your next song features ${c.b}.`}],
     ['Ask for a free swap',(s,c)=>{if(s.rep+s.clout>90){s.inv.feat=c.b;return `${c.b} said "say less." Free verse.`}return 'Left on read.'}],
     ['Pass',()=>'Maybe another time.']]},
{id:'pack',w:2,c:s=>true,pre:s=>({p:pick(unlockedProducers())}),t:'Beat pack incoming',
 x:(s,c)=>`<b>${c.p.n}</b> just sent you eleven beats. Three of them are unreasonable.`,
 ch:[['Lock in',(s,c)=>{s.inv.pack=3;s.inv.packQ=c.p.q+6;relAdd(c.p.id,5);return 'Your next three songs get a quality bump.'}],
     ['Not right now',()=>'You left them on read.']]},
{id:'blog',w:2,c:s=>s.fans>500&&s.fans<80000,pre:s=>({n:ri(3,25)}),t:'"Underground artists to watch"',
 x:(s,c)=>`You made a big underground blog\'s list at <b>#${c.n}</b>.`,
 ch:[['Repost it',(s)=>{add('clout',5);add('fans',Math.round(200+s.fans*.05));return 'New ears found you.'}],
     ['Act unbothered',(s)=>{add('rep',3);return 'Cool. Calm. Secretly screenshotted it.'}]]},
{id:'pod',w:2,c:s=>s.fans>8000,t:'Podcast invite',
 x:()=>'A huge podcast wants you on. They are famous for asking extremely weird questions.',
 ch:[['Go on and be yourself',(s)=>{if(chance(.6)){add('fans',Math.round(s.fans*.06));add('clout',6);return 'Charming, funny, a little unhinged. Great episode.'}add('clout',4);add('rep',-4);return 'One clip got taken out of context. It\'s fine. Mostly.'}],
     ['Wear a mask the whole time',(s)=>{add('hype',8);add('clout',4);return 'You answered every question with one word. People loved it.'}]]},
{id:'phone',w:2,c:s=>vault().length>=1,pre:s=>({g:pick(vault())}),t:'You lost your phone',
 x:(s,c)=>`Lyrics, voice memos, the only bounce of "${c.g.t}". Gone.`,
 ch:[['Rewrite it from memory',(s,c)=>{c.g.q=clamp(c.g.q-6,5,99);add('skill',2);return 'Not quite the same. Close.'}],
     ['Let it go',(s,c)=>{c.g.gone=true;add('mood',-8);return 'Some songs aren\'t meant to come out.'}]]},
{id:'gear',w:1,c:s=>s.studio>0,t:'Someone broke into your car',
 x:()=>'Your laptop and interface are gone.',
 ch:[['Replace it',(s)=>{s.money-=Math.min(s.money,900);return 'Back in business.'}],
     ['Record on your phone for now',(s)=>{s.inv.phoneRec=2;add('rep',2);return 'Lo-fi era. Next two songs will sound rough.'}]]},
{id:'remix',w:2,c:s=>released().length>0&&s.fans>1000,pre:s=>({g:pick(released())}),t:'Remix request',
 x:(s,c)=>`A digicore producer with a cult following wants to flip "${c.g.t}" at 1.5x speed.`,
 ch:[['Let them',(s,c)=>{c.g.boost+=1.5;add('fans',Math.round(150+s.fans*.04));return 'The remix found a whole new crowd.'}],['Nah',()=>'Original only.']]},
{id:'coldrama',w:3,c:s=>s.label&&s.label.type==='collective',t:'Drama inside NOCTVRN',
 x:()=>'Rumours say Saint Vanta is sitting on your project, and the collective is quietly shelving everyone else\'s.',
 ch:[['Stay loyal',(s)=>{relAdd('vanta',12);add('hype',-5);return 'Family first. Even when it hurts.'}],
     ['Go public about it',(s)=>{add('clout',10);relAdd('vanta',-35);if(chance(.5)){s.label=null;s.cut=0;return 'You\'re out of NOCTVRN. Your phone won\'t stop ringing.'}return 'Messy. Vanta unfollowed you.'}],
     ['Ask to leave quietly',(s)=>{s.label=null;s.cut=0;add('rep',3);return 'Respectful exit. You keep 100% now.'}]]},
{id:'discordwar',w:2,c:s=>s.discord,t:'Your Discord is at war',
 x:()=>'Two mods are fighting, someone posted a fake tracklist, and a leaker is selling snippets in general chat.',
 ch:[['Shut it down',(s)=>{s.discord=false;s.leakRisk=Math.max(0,s.leakRisk-.1);return 'Server deleted. Peace.'}],['Appoint new mods',(s)=>{add('mood',-3);return 'Order restored. Ish.'}]]},
{id:'collabtape',w:2,c:s=>s.rivals.some(r=>rel(r.id)>60),pre:s=>({r:pick(s.rivals.filter(r=>rel(r.id)>60))}),t:'Joint tape?',
 x:(s,c)=>`<b>${c.r.n}</b> wants to do a full collab tape. Locked in a studio for a week.`,
 ch:[['Lock in',(s,c)=>{const gs=[1,2,3,4,5,6].map(()=>makeSong({q:clamp(S.skill*.7+c.r.sk*.4+rnd(-5,10),10,98),feat:c.r.n}));const p=makeProject(`${s.stage.toUpperCase()} x ${c.r.n}`,gs,'tape');releaseProject(p,true);add('fans',Math.round(c.r.fans*.1));return 'Two fanbases became one. The tape went crazy.'}],
     ['Not now',()=>'Rain check.']]},
{id:'burnout',w:6,c:s=>s.mood<25,t:'Running on empty',
 x:()=>'You haven\'t felt anything in weeks. The music isn\'t fun right now.',
 ch:[['Talk to someone',(s)=>{s.money-=Math.min(s.money,150);add('mood',22);return 'It helped more than you expected.'}],
     ['Take a breather',(s)=>{add('mood',25);add('hype',-8);s.energy=Math.max(0,s.energy-3);return 'You turned your phone off. You slept. You remembered why you started.'}],
     ['Push through',(s)=>{add('skill',3);add('mood',-8);add('health',-5);return 'You made some of your darkest songs. It cost you.'}]]},
{id:'cosign',w:2,c:s=>s.fans>4000&&s.fans<300000&&released().length,pre:s=>({g:bestSong()}),t:'Big cosign',
 x:(s,c)=>`A mainstream star played "${c.g.t}" on a livestream and said "who IS this??"`,
 ch:[['Quote it: "it\'s me"',(s,c)=>{add('fans',Math.round(s.fans*.15));add('clout',10);c.g.boost+=2;return 'Perfect timing. Huge month.'}],
     ['Play it cool',(s,c)=>{add('rep',5);add('fans',Math.round(s.fans*.08));c.g.boost+=1;return 'Unbothered king behaviour.'}]]},
{id:'albumleak',w:4,c:s=>s.promise&&vault().length>=6,t:'The album leaked',
 x:()=>'Two weeks before release, the entire album hit the forums. Unmixed. Wrong tracklist.',
 ch:[['Surprise-drop it tonight',(s)=>{const p=makeProject(pick(PROJW),vault().slice(0,ri(8,14)),'album');releaseProject(p,true);s.promise=null;return 'You beat the leak. The CDQ version is out.'}],
     ['Scrap it and redo it',(s)=>{leakIt(99);add('skill',3);add('hype',-6);return 'Back to the booth. It\'ll be better.'}]]},
{id:'airport',w:2,c:s=>s.fans>30000&&s.heat>40,t:'Pulled aside at the airport',
 x:()=>'Security pulls you into a side room after a viral clip of your last show.',
 ch:[['Stay calm, cooperate',(s)=>{add('heat',-10);return 'Three hours later you were on a flight. Missed your connection.'}],
     ['Livestream the whole thing',(s)=>{add('clout',8);add('heat',12);return 'Great content. Not great judgment.'}]]},
{id:'ex',w:2,c:s=>s.rel.partner&&s.rel.partner.r<40,t:'Your ex is posting screenshots',
 x:()=>'Your DMs are now a public slideshow. The captions are brutal.',
 ch:[['Make a heartbreak song about it',(s)=>{const g=makeSong({t:'SCREENSHOTS',q:clamp(S.skill+10,10,97),g:'pluggnb'});releaseSong(g,true);g.boost+=2;delete s.rel.partner;return 'It\'s your most honest song. Fans are crying.'}],
     ['Ignore it',(s)=>{add('mood',-8);delete s.rel.partner;return 'It blew over in a week.'}]]},
{id:'deluxe',w:3,c:s=>s.projects.length&&s.months-s.projects[s.projects.length-1].m<=3&&vault().length>=2,t:'Deluxe season',
 x:()=>'Your last project is still climbing. Fans want more.',
 ch:[['Drop a deluxe',(s)=>{const p=s.projects[s.projects.length-1];vault().slice(0,4).forEach(g=>{g.boost+=1.5;releaseSong(g,true)});add('fans',Math.round(s.fans*.05));return `${p.t} (Deluxe) is out. Second wind.`}],['Save them',()=>'Next era.']]},
{id:'injury',w:2,c:s=>s.flags.lastShow===s.months-1,t:'Rolled your ankle',
 x:()=>'You came down wrong off a speaker stack during your last set.',
 ch:[['Get it checked',(s)=>{s.money-=Math.min(s.money,300);add('health',-3);return 'Sprain. Two weeks of ice.'}],['Walk it off',(s)=>{add('health',-10);add('rep',3);return 'Limping, but legendary.'}]]}
];

// events that only fire after a show
const SHOW_EVENTS=[
{id:'marshal',t:'Fire marshal pulls the plug',c:v=>v.id!=='house',x:()=>'Way over capacity. The lights come up mid-song.',
 ch:[['Keep going a cappella',(s)=>{add('rep',8);add('heat',10);add('clout',5);return 'The whole room sang your verse back. Shut down, but iconic.'}],['Tell everyone to go home',(s)=>{add('rep',-2);add('heat',-3);return 'Responsible. Kind of a buzzkill.'}]]},
{id:'bottle',t:'Something hit you on stage',x:()=>'A water bottle, mid-verse. Right in the shoulder.',
 ch:[['Stop and call them out',(s)=>{add('clout',5);add('rep',-1);return 'The clip of you stopping the show went everywhere.'}],['Keep rocking',(s)=>{add('rep',5);return 'Didn\'t even flinch. Rockstar.'}],['Jump in after them',(s)=>{add('heat',16);add('clout',10);if(chance(.3)){add('heat',20);return 'Security had to drag you out. The venue banned you.'}return 'Chaos. The crowd loved it.'}]]},
{id:'dive',t:'They want you to dive',x:()=>'The whole front row is chanting your name with their arms up.',
 ch:[['Dive',(s)=>{if(chance(.75)){add('fans',Math.round(80+s.fans*.03));add('clout',4);return 'They carried you to the back of the room and back.'}add('health',-14);return 'They parted like the Red Sea. You hit the floor.'}],['Not tonight',()=>'You stayed on stage.']]},
{id:'mic',t:'Curfew. Mic cut.',c:v=>v.id!=='house',x:()=>'The sound guy kills your mic three songs early.',
 ch:[['Keep going without it',(s)=>{add('rep',6);return 'The crowd became your mic.'}],['Argue with the venue',(s)=>{add('heat',5);return 'You lost the argument and half your pay.'}]]},
{id:'pit',t:'Biggest pit of your life',x:()=>'The floor opens up into a circle the size of a car.',
 ch:[['Open it wider',(s)=>{add('fans',Math.round(60+s.fans*.02));add('heat',3);add('clout',3);return 'Someone filmed it from the balcony. It\'s on every timeline.'}],['Tell them to look out for each other',(s)=>{add('rep',3);add('mood',4);return 'They did. Best crowd ever.'}]]},
{id:'rush',t:'A fan rushes the stage',x:()=>'They\'re past security and running straight at you.',
 ch:[['Hug them',(s)=>{add('clout',4);add('fans',Math.round(40+s.fans*.01));return 'Wholesome. The clip got a million views.'}],['Let security handle it',()=>'Handled.']]},
{id:'cops',t:'Neighbours called the cops',c:v=>v.id==='house'||v.id==='basement',x:()=>'Red and blue through the basement window.',
 ch:[['Grab the aux and run',(s)=>{add('heat',6);add('rep',4);return 'You finished the set in a parking lot.'}],['Talk to them',(s)=>{add('heat',-2);return 'Show over, nobody arrested.'}]]},
{id:'gate',t:'Fans broke the gate',c:v=>v.id==='venue'||v.id==='arena',x:()=>'Hundreds without tickets just pushed through the front gate.',
 ch:[['Keep performing',(s)=>{add('heat',12);add('clout',10);return 'Chaos on the news. Your name in the headline.'}],['Pause the show',(s)=>{add('rep',3);return 'Safety first. The show resumed after 20 minutes.'}]]}
];

// party-only events
const PARTY_EVENTS=[
{id:'pills',t:'At the afterparty',x:()=>'Someone you barely know offers you pills.',
 ch:[['"Nah, I\'m good"',()=> 'You had water. You were fine.'],['Take one',(s)=>{add('mood',10);add('health',-16);add('heat',5);if(s.health<25&&chance(.5)){hospital('You were rushed to the ER.');return 'The night ended in an ambulance.'}return 'You don\'t remember the second half of the night.'}]]},
{id:'meet',t:'You meet someone',c:s=>!s.rel.partner,pre:()=>({n:pick(PARTNERS)}),x:(s,c)=>`<b>${c.n}</b> laughs at your jokes and knows the words to your songs.`,
 ch:[['Get their number',(s,c)=>{s.rel.partner={n:c.n,role:'Partner',r:55};add('mood',10);return `You and ${c.n} are a thing now.`}],['Not looking right now',()=>'Focused.']]},
{id:'fight',t:'Somebody wants smoke',x:()=>'A guy at the party says you stole his flow. His friends are behind him.',
 ch:[['Walk away',(s)=>{add('rep',-2);return 'Smart. Boring, but smart.'}],['Square up',(s)=>{add('heat',15);add('rep',5);add('health',-10);const cops=chance(.25);cine('scrap',{k:cops?'brawl':'draw',n:3,l0:'Phones come out. Somebody is already live.',cops,l1:cops?'Blue lights hit the wall.':'You both decide that counts as a win.'});if(cops){add('heat',30);return 'The cops showed up. This is going to follow you.'}return 'Black eye, good story.'}]]},
{id:'4am',t:'4 AM studio run',pre:()=>({p:pick(unlockedProducers())}),x:(s,c)=>`You end up in a studio at 4 AM with <b>${c.p.n}</b>.`,
 ch:[['Make something',(s,c)=>{const g=makeSong({p:c.p.id,q:clamp(S.skill*.5+c.p.q*.5+rnd(0,15),5,99)});relAdd(c.p.id,8);return `"${g.t}" is in the vault. It might be the best thing you've made.`}],['Go home and sleep',(s)=>{add('health',4);return 'Responsible.'}]]}
];

// ---------- NPC looks (all fictional) ----------
const NPC={
  mom:{body:'f',skin:'#6e432a',hair:'bob',hairCol:'#1a1210',top:'hoodie',topCol:'#5b3d2b',bottom:'sweats',botCol:'#3a3a3d',shoes:'runner',shoeCol:'#e8e6e0'},
  tre:{skin:'#45291a',hair:'twists',top:'hoodie',topCol:'#b0001a',bottom:'cargo',botCol:'#0b0b0c',shoes:'hitop',shoeCol:'#b0001a',neck:'silver'},
  nyx:{skin:'#c48b62',hair:'curtain',top:'bandtee',topCol:'#0b0b0c',bottom:'stack',botCol:'#1d2a44',shoes:'skate',eyes:'slim'},
  lucid:{body:'f',skin:'#e0b28c',hair:'braids',hairCol:'#2b1a10',top:'hoodie',topCol:'#d46aa0',bottom:'cargo',botCol:'#3a3a3d',shoes:'skate',eyes:'rimless'},
  kxdd:{skin:'#45291a',hair:'freeform',top:'leather',topCol:'#0b0b0c',bottom:'flare',shoes:'platform',shoeCol:'#0b0b0c',neck:'padlock',eyes:'shield'},
  f8:{skin:'#9a6440',hair:'buzz',hat:'durag',hatCol:'#0b0b0c',top:'puffer',topCol:'#3a3a3d',bottom:'cargo',shoes:'boots',neck:'cuban'},
  vanta:{skin:'#45291a',hair:'dreads',hairTip:'#e8e1c9',hat:'balaclava',hatCol:'#0b0b0c',top:'leather',bottom:'flare',shoes:'platform',shoeCol:'#0b0b0c',neck:'cuban',gloves:'leather'},
  dez:{skin:'#9a6440',hair:'buzz',top:'puffer',topCol:'#0b0b0c',bottom:'cargo',shoes:'boots',neck:'silver',eyes:'slim'},
  judge:{skin:'#e0b28c',hair:'buzz',hairCol:'#cfcfcf',top:'suit',topCol:'#0b0b0c',bottom:'cargo',botCol:'#0b0b0c',shoes:'boots'},
  lawyer:{body:'f',skin:'#c48b62',hair:'bob',hairCol:'#0d0b0a',top:'suit',topCol:'#3a3a3d',bottom:'cargo',botCol:'#3a3a3d',shoes:'boots',eyes:'slim'},
  cop:{skin:'#c48b62',hair:'buzz',hat:'trucker',hatCol:'#1d2a44',top:'suit',topCol:'#1d2a44',bottom:'cargo',botCol:'#1d2a44',shoes:'boots'},
  robber:{skin:'#6e432a',hat:'balaclava',hatCol:'#0b0b0c',top:'hoodie',topCol:'#0b0b0c',bottom:'sweats',botCol:'#0b0b0c',shoes:'runner',gloves:'leather'},
  therapist:{body:'f',skin:'#e0b28c',hair:'bob',hairCol:'#5a3a20',top:'tee',topCol:'#c9b99a',bottom:'cargo',botCol:'#5b3d2b',shoes:'boots',eyes:'slim'}
};
