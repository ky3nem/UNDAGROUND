# UNDAGROUND — mobile app

This folder is the complete game as an installable app (a Progressive Web App).
Once installed, it opens full-screen from your home screen like any other app and
works with no internet connection. Everything it needs is in this folder: the 3D
engine, fonts, music engine and icons.

## Play it or install it

**Link:** https://ky3nem.github.io/UNDAGROUND/

- **iPhone:** open the link in **Safari**, tap the Share button, then **Add to Home Screen**.
  Do it before you start a life: the Home Screen version keeps its own save, separate from Safari.
- **Android:** open the link in **Chrome**, tap the ⋮ menu, then **Install app**.

Open it once while online so it saves itself for offline play.

## Host your own copy (about 2 minutes)

The game has to be served from a web address once so your phone can install it.
Free and easy options:

**Option A: Netlify Drop (easiest, no account required to try)**
1. On a computer, unzip `undaground-mobile.zip`.
2. Go to https://app.netlify.com/drop and drag the `undaground-app` folder onto the page.
3. It gives you a link like `https://something.netlify.app`. Open it on your phone.

**Option B: GitHub Pages**
1. Create a new repository and upload the contents of this folder.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Open the `https://yourname.github.io/repo-name/` link on your phone.

**Then add it to your home screen:**
- **iPhone (Safari):** tap the Share button → **Add to Home Screen**.
- **Android (Chrome):** tap the ⋮ menu → **Install app** (or **Add to Home screen**).

Open it once while online so it can save itself for offline play. After that it
runs in airplane mode.

## Play on a computer

Opening `index.html` directly also works in a desktop browser. Offline install
needs it served over `https://` (or `http://localhost`):

    cd undaground-app
    python3 -m http.server 8000
    # then open http://localhost:8000

## Notes

- Saves live on the device in the browser's storage. Deleting the app or clearing
  site data deletes your save.
- Sound starts after your first tap (phones block audio until then). On a recent
  iPhone the game plays even in silent mode, like a music app. To play quietly, turn the
  sound off in the game's menu.
- Graphics quality is on the title screen (Graphics: …) and in the Me tab → Graphics.
  Phones start on Medium; try High or Ultra on a strong phone, tablet or computer.
  Retro PS2 brings back the original low-res look.
- Mature themes can be turned off in Menu → Mature content.
- All artists, labels and collectives in the game are fictional.
- Background music: "KICK THE DOOR", prod. 8danBeats, a free beat posted on YouTube,
  looped here with credit. Free beats are typically free for non-profit use only:
  get a lease from the producer before you sell or monetize anything that uses it.
  The original synth tracks are still on the radio (Me tab → Radio).
- Boss theme songs, played in each boss's scenes and fights:
  - Ben Boatson: "Promo", prod. omatbeatzz (free Ken Carson-type beat on YouTube).
  - Sunny: pluggnb type beat, prod. luvmarko (free beat on YouTube).
  - Jolly Santuna: a clip supplied by the player. Its source isn't identified, so
    keep this copy private and don't share or sell it.
- Special friend theme songs:
  - Infantladen: free type beat, prod. xay3k (YouTube).
  - Beamdull600: free-for-profit type beat, prod. 100K (YouTube).
  - Webbsplurg: "crash out", prod. DJ HARMOR (free-for-profit type beat on YouTube).
  - Beamdull600's voice line is a short clip supplied by the player from a social
    video. Keep it private, like the Jolly Santuna theme.
  The free-beat rules above apply to these too: credit kept, non-profit use only.
- Smudgo (special friend, a fictional reaction streamer): his intro (thumbs-down,
  snap zoom, name card) and its sound are recreated from a short social clip
  supplied by the player. The sound and his theme loop are cut from that clip, so
  keep them private like the other player-supplied clips.
- v8.4: put up to three artists on a song; beat a boss or make a special friend to
  unlock their theme as home music (Me tab → Background music); each character's
  theme now plays whenever you deal with them; new come-up and big-league moves;
  a luxury store, more cars, homes and studio upgrades; streetwear in the Archive
  boutique; and a new studio-session minigame for recording and the beat lab.
  All clothing text and brands are made up.
- v8.5: two hidden characters to find on your own (no spoilers here). One of their
  themes is a free-for-profit type beat, prod. jamxxl4 (YouTube), looped with credit;
  the other's sound is a short clip supplied by the player, so keep it private. Also: an
  easier studio-session game, slightly harder bosses, the original UI with an icon on
  every activity, and a new look for the People tab and boss ladder. All names here are
  fictional.
- v8.6: a dozen new events with their own cinematics (power cuts, video shoots, a studio
  fire, rooftop shows, crashes), a harder adult side behind the mature setting (18+:
  penthouse parties, celebrity hookups, traffic stops, opps, plug debts, shrooms, raves,
  fight nights, a subscriber page), and more music: genre mastery, songs from real life,
  lock-in weekends, mastering, instrument lessons, open verses, secret shows, A&R
  sessions, platinum and diamond plaques and #1 songs. Infantladen is a tomboy now.
- v8.7: the set is a full storyline (18+, mature content on): get jumped in, put in
  work or pay your way in; ranks from Lil homie to OG; loyalty and street cred; a homie
  and an OG in your People tab; block videos and songs with the set; wars with a rival
  set, funerals, a snitch deal, the set wanting a cut once you blow up, and leaving
  clean or not. Every set, street and person is made up.
- v8.8: a new boss on the ladder before Ben, with a free-for-profit osamason + slayr +
  rexv2 type beat by xhj3 (YouTube) as his theme, looped with credit, and a short clip
  supplied by the player that he sometimes plays (keep it private). Plus another hidden
  character to find on your own, with a free-for-profit slayr + waera type beat by
  RollieRevenge (YouTube) as his theme. New wardrobe pieces: rope twists, a double tennis
  chain, an arcade print tee and a two-tone trucker. All names are fictional.
- **v8.9** — Your own label is a real business now. Name it, scout talent from a scouting
  report (which can lie), negotiate each contract's cut, then run every artist on their own
  page: produce their sessions, drop their singles, hop on their songs, shoot their videos,
  take them on tour, pay bonuses, change their deal or drop them. Loyalty matters: greedy
  deals make artists restless, and unhappy ones want out. Throw label showcases, drop a
  label tape every six months, move from a garage to an office to a label tower, take a
  major's distribution deal or sell the whole thing. Label events come with cinematics
  (poaching dinners, arrests, artists beefing in the parking lot, a million-fan plaque).
  The rap battle was rebuilt for phones: full screen, pick a comeback card (flip their angle
  for a bonus), then tap anywhere on the big pad when the ring hits the circle, with a crowd
  meter deciding the winner. The boss timing bar is bigger and tappable too. Recording a
  pluggnb, rage, jerk or plugg song now plays that genre's clip, from the four type-beat
  screen recordings supplied by the player (keep them private; cropped to the video, no ads):
  beats by luvmarko, erxmour, CraigNeedsAHug and outtafunds (YouTube). All names are fictional.
- **v9.0** — The studio session is a new game built for phones: finish your bars by picking
  the word that rhymes, ride your vocal level through the take (hold to push, let go to pull
  back, stay in the moving band), then drag four faders until they glow. Beat sessions have
  you copy a drum pattern from memory instead. Genre songs no longer show a video: the beat
  plays with a small now-playing strip and the producer credit. Social media got its own
  phone on top of the Social tab: four made-up apps (LOOPZ, FRAME, YAP, GLOW) with their own
  followers, a post composer with a dozen kinds of posts, monthly trends, a feed of people you
  know, DMs to answer (fans, producers, press, brand deals, scammers), verification, fake
  followers that get exposed, a social media manager, and old posts that come back. Charlotte
  is a new hometown. Plus two more hidden characters to find on your own, with themes from
  the two screen recordings supplied by the player (keep them private): a free-for-profit
  sofaygo + tyfontaine + its2ezzy type beat by starfinesse_ and the "EverythingK" instrumental
  by ProdbyB3_ (YouTube). All names are fictional.
- **v9.1** — Menus are easier to get around: menus with several sections get jump buttons at
  the top, long menus get a search box, sub-menus have a back button to the tab you came
  from, the open tab is marked in the dock, and Escape closes a menu. There's more energy too:
  rows slide in, menus and popups snap open, and a hot red accent marks sections, live
  moments and the active tab. New special friend: Recordboymax, a streamer who makes beats
  live, brings rappers on to finish songs and hosts Song Wars. In Song Wars you get a random
  beat, make a song in the studio game, and chat votes you against other artists, some of them
  special characters, over three rounds. Win and you get fans, a big jump in beats and flow,
  and the song for your vault. Embarrass yourself and you lose fans while the internet turns
  the clip into a meme. His theme is a free-for-profit plaqueboymax x jerk type beat by
  drippxyblue (YouTube), from the screen recording supplied by the player (keep it private).
  New wardrobe pieces come with him: a fitted cap, a big-print tee and an iced cross with a
  long chain. All names are fictional.
- **v9.2** — A nemesis: **shortfuze**, a streamer and artist with a white cap worn backwards,
  a grey zip hoodie and a permanent unimpressed face. He shows up all game long: in your
  comments, in the front row of your shows, at the studio, at award shows, in your DMs and
  feed, and live on stream ranting about you. Every run-in makes him angrier, and an anger
  meter on his profile and the Me tab tracks it from "Side-eye" to "Nuclear". You can only
  fight him (MELTDOWN, three rounds in an arena) once you have 5 million fans. Talking to him
  or watching his live sometimes plays a recreation of the live-stream clip supplied by the
  player (pink and purple light, chat, viewer count), with that clip's audio (keep it
  private). His theme is a free type beat by dmntxo, from the second clip supplied by the
  player. New wardrobe pieces: short curls, an open zip hoodie, and his backwards cap once
  you beat him. All names are fictional.
- **v9.3** — Every boss fight now has its own signature round. Before round 2, each boss
  pulls their special move in a short cinematic with its own effects (slow purple smoke,
  falling tears, a blown-out speaker strobe, a live-stream chat flooding the screen, a red
  blackout strobe with petals and more), then you play a minigame built around that boss:
  keep a slow pour steady, catch tears and dodge broken hearts, pump the speaker into the red
  without blowing it, mute a crash-out in a live chat without muting the fans, tap poppies
  in the dark when the strobe hits. The secret bosses have their own too. Fights now end on
  a themed knockout splash, win or lose. All minigames work with taps, a hold button or the
  keyboard (Space, Enter, arrows).
- **v9.4** — Boss levels and signature rewards. Every boss now has a level from 1 to 6, shown on
  their card and at the start of the fight. Higher levels hit harder, take less damage, start
  their signature minigame faster and push a quicker tempo in round 1. Wins pay out by level:
  more fans, rep, clout and money the higher the boss, plus a skill bump. Each boss also hands
  over something that's theirs, with a lasting effect, on top of their clothing piece. Sunny
  gives you **The Slowed Tape** (a slowed version of your best song, and more streaming money
  every month). Jolly Santuna gives you **Her Diary** (better songs, best when you're sad).
  brickseason gives you **The Blown Speaker** (louder masters, mosh-pit tours). Ben Boatson gives
  you **The Underworld Tour** (arena money every month while you hold the crown). shortfuze
  leaves you **His Ring Light** and his old chat. The secret bosses have their own. Everything
  you've won is listed under **Boss rewards** on the Me tab. Smudgo also turns up a little more
  often.
- **v9.5** — Events, endings, the trophy case and more of Tre. Thirteen new events, each with
  its own cinematic: radio freestyles, sample clearances, promoters, leaked DMs, fashion week,
  murals, royalty checks, benefit shows and more. Some choices now have requirements (enough
  flow, rep, clout, money, health or a plaque). When you don't meet one, the choice shows a
  lock and what it needs. The **Trophy case** on the Me tab is a 3D glass cabinet: award
  statues on top, everything the bosses gave you in the middle, gold and platinum plaques at
  the bottom, with a list of each underneath. A run can now end in several ways besides
  growing old. A **public heat** meter fills when your rep takes hits after you blow up. Let
  it max out and you face a cancellation you might not survive. You can also fall off, go
  down for good after too many arrests, or walk away on your own terms. Each ending has its
  own cinematic, and the end screen tracks which endings you've found across runs. Tre gets a
  full storyline across your career, with choices that shape where he ends up and whether
  you two are still together at the end.
- **v9.6** — Thirty more events, deeper romance, kids and playing on as your kid. Thirty new
  events, each with its own cinematic: a blackout mid-session, park cyphers, a fan with your
  face tattooed on his arm, a documentary crew, a video game soundtrack, a stolen laptop, a
  festival stage dive, a haunted studio, a beat battle, a race for number one, a streamer
  reacting live, an OG who wants to mentor you, bootleg merch, a broken-down tour van, a
  magazine cover, a storm at an outdoor show, your own fast-food meal, someone impersonating
  you, and more. Many of them have choices that need enough flow, money, health, clout or
  drip. **Dating** now gives you three matches to pick from (on the apps, through Tre or in
  your DMs), and each person brings something different to your life: a painter makes your
  songs better, a nurse keeps you healthy, an influencer brings fans and drama. You go on a
  first date, make it official, meet their family, move in, get engaged and get married, with
  romance events along the way: anniversaries, jealousy, paparazzi, an ex who comes back,
  getting caught, and a partner who might leave if you neglect them. **Kids:** once you live
  together or get married you can start a family through pregnancy, adoption or a surrogate.
  Kids grow up a year at a time with their own music talent and school grades. You can help
  with homework, bring them to the studio, pay for lessons or put them on a song, and they
  have their own events: first words, first day of school, talent shows, going viral, dissing
  you, coming on tour, graduating. **Play as your kid:** when a run ends, the end screen offers
  to carry on as one of your kids. If they're still young, the game skips ahead to when they
  turn 17. They start with an inheritance, a head start from your name, your chain, their
  other parent, their siblings and Uncle Tre. If you're still alive you show up in their
  story; if not, they might find your unreleased songs. The trophy case keeps a family tree
  across generations.
- **v9.7** — Link up with the crew, a new special friend and a secret. **Link up with the
  crew** (Life tab): pick two to four people (special friends, Tre, your partner, Cherry,
  even bosses you made peace with) and do something together: a studio night where everyone
  gets a verse on one posse cut, a cypher, a night out, a road trip, a pickup game, a content
  day or a cookout. Everybody shows up in the cinematic, every relationship moves, people
  bond with each other, and some of them bring their own chaos. The group chat also makes
  plans for you sometimes. **scaretakinn** is a new special friend: the rookie every blog
  calls "next up", with beats that don't sound like anyone else's and a flow nobody can copy.
  His perks build your beats and flow, his rise is tracked on his profile, and his special is
  cooking up a song from scratch together. His theme is a free-for-profit type beat, prod.
  lazermade (from a clip supplied by the player, keep it private). Somewhere out there is
  also a secret boss. You'll know him when you hear him. New wardrobe pieces: a big curly
  mop, black frames, a snakeskin overshirt, a flower-patch beanie, and two new slots, a bag
  (green tote or backpack) and something in your hand (a stack of cash). All names are
  fictional.
- **v9.7.1** — **Intros** (Menu): replay any character's intro cinematic whenever you want,
  even with cinematics turned off: the bosses, Ben, shortfuze and one of his live rants, every
  special friend (and Smudgo's signature intro), Tre and Cherry. Secret characters stay
  hidden until you've met them once, and the game remembers that on your device across runs.
  The installed app now updates itself right away instead of on the launch after.

**v9.7.2:** on phones where the game is installed to the home screen, the top bar (your name, age and money) now sits below the status bar and notch instead of behind them. Pop-ups, menus and notifications move down to match.

**v9.7.3:** Beamdull600's "How old u is, Molly?" voice line now plays inside his cinematics, right when he says it. That includes replaying his intro from Menu → Intros, which used to be silent, and hanging out with him.

**v9.8:** every animation in the game was rebuilt.
- **Bodies:** a new skeleton with real knees, elbows, wrists, fingers, a jaw and eyes. Feet stay planted instead of sliding, and moves blend into each other instead of snapping.
- **Performing:** lip-synced rapping, the mic goes to the mouth and comes away between bars, and hands, head and shoulders ride the beat of whatever is playing.
- **Talking:** mouths follow the subtitles, faces and gestures follow the mood of the line, and listeners look at whoever is speaking.
- **People:** friends dap you up, partners hug you, business people shake your hand. Artists, bosses and friends each stand, walk, gesture and dance in their own way.
- **Fights:** squaring up, fight night, robberies and brawls now play out blow by blow with slips, blocks, stumbles and knockouts. Who wins matches what the event says.
- **World:** crowds dance, cheer and film on the beat, traffic and pedestrians pass by, models walk the runway and turn, and club lights and studio meters follow the music.
- **Camera:** handheld movement, smooth cuts, tracking, impact shake and slow motion on knockouts, all framed for phone screens.
- **Speed:** it draws 3 to 9 times fewer pieces per frame than before, so it should run cooler on phones.

**v9.9:** street image, and a much smoother game.
- **Street image:** a new section in the Life tab. Act tough with prop money, a rented chain, extras in your video, war stories you weren't there for and more. Or stand on it for real: boxing gym, one-on-one fades, walking the block alone, giving back quietly.
- **Getting exposed:** the bigger the gap between how you act and who you are, the more people look into it. Everything you fake leaves a loose end that can come back on you, each with its own cinematic. Own it, double down, fight about it or wait it out.
- **It reaches everything:** what you rap about, your set, court, interviews, shows and rivals all react. You can pull receipts on rivals too, if you're sure about them.
- **New events, achievements and a new way for a run to end.**
- **Smoother:** changing scenes no longer freezes for a moment (the heavy part now happens while the start screen is up), the game now aims for 60 frames a second and adjusts sharpness by itself to hold it, and it does much less work while a menu is open.
- **Fixed:** a few events could stall after their cinematic because the game tried to draw a song cover for them.

**v10.0:**
- **You have a phone now.** Tap it in the corner of your room (it shows a red number when somebody wants you). It has a lock screen, a home screen, wallpapers, cases and a battery that dies.
- **Texts:** your mom, Tre, your partner, your manager, producers, rivals, your kids and your friends text you every month in their own voices, and what you say back matters. Leave people on read and they notice.
- **Video calls:** call people and see them. They can call you too. You can answer or decline.
- **Camera and photos:** pose, zoom, change the background and filter, take the picture. Post it, send it or make it your wallpaper.
- **More apps:** a map of places to pull up to, your bank, a notes app where finishing a bar makes your next song better, dating, food delivery, a search engine with opinions about you, a calendar, and a game with a goose in it. Your socials, song stats and home music open on the phone too.
- **New events, achievements and one very wrong number.**

**v11.0:**
- **Boss battles are live music battles now.** No more two minigames and a menu. You rap over the boss's own song on a note highway that's locked to the beat, live on stage, and the crowd decides who's winning.
- **Every boss bends the music a different way.** Songs that slow down and snap back, notes that cross lanes halfway, drops that turn out to be fake, running out of breath, two bars of total silence, a stage with the lights off, and more. Each one has three rounds with new rules, a puzzle that only they use, and a new cinematic before the last round.
- **Trade bars:** they rap a phrase, you throw it back from memory.
- **Decisions that matter:** read what the room is asking for, choose how you play the next round, pick your closer, and decide when to spend your hype on the crowd singing for you or the DJ running it back.
- **Harder as you climb:** later bosses give you less warning, tighter timing and busier bars. Losing teaches you something, so rematches ease up slightly.
- **Ranks and encores:** every win gets a rank from C to S, and a better rank pays more. You can run it back with any boss you've beaten, one level harder.
- **Fair by design:** there's always a way through, every new trick is explained the first time you meet it, you can pause, and the timing adjusts itself to your headphones.

**v11.1:**
- **New recording session.** The old three quizzes are gone. Now you make the actual song, on one live loop.
- **Cook:** stack a melody, an 808 and drums by ear. One 808 is out of key and one drum loop is falling down the stairs, and if you keep them, they stay in the song.
- **Take:** sing it with your finger. Slide to find the note, hold to sing, let go to breathe, tap the ad-libs, and wiggle the gold notes for vibrato. The words are your lyrics, and the hook uses your song title.
- **Punch in:** redo your weakest lines. The better take is kept.
- **Playback:** hear the song you just made, then choose how the vocal sits: clean, tuned, drowned or blown out.
- **Your take is saved with the song.** Play it back any time from Vault & discography.
- **Every sound records differently:** its own tempo, instruments, drums and melodies.
- **Beat lab is finger drumming now:** play each part in on four pads, it loops, stack the next one, then go off.

**v11.2:**
- The phone has a clear ✕ in the top corner of every screen, so you can always put it away in one tap.
- Take pictures with special friends you've met. Open the camera, pick who's in it (up to three at once), and choose a pose, including peace signs, arms around each other and bunny ears.
- You can take one right after you meet somebody, or any time from their profile.
- Pictures bring you closer once a month per friend, and posting one gets it shared by them too.
- The photo album holds 24 pictures now and saves room by dropping solo shots before pictures with friends.

**v11.3:** The HOLLOWELL drop: 9 new tops, 7 new pairs of pants, 3 new pairs of shoes and 2 new hats, with a made-up brand painted for this game. Patch-covered leather bomber, checker and arched-letter zips, striped rugby, color-block puffer, racer jacket, track jacket, ice jersey, shredded denim, panel track pants, script sweats, paint-splatter cargos, half-plaid denim and more. Some are free in the wardrobe, the rest are in the Archive boutique. New Pine court highs sneaker with no branding. Clothes also fit better: smoother shoulders and hips, looser hems, folds at the elbows and ankles, and pants that sit over the shoe.

**v11.4:** Three new sneakers, free in the wardrobe, with a microphone for every logo: Red and cement mic highs, Ice-sole mic highs and Patent mic mules. Each one is a fully sculpted shoe with stitching, netting, laces, tongue art and a detailed sole. The wardrobe has a new Shoes button for a close-up, and slimmer pants now rest on top of these shoes' collars.

**v11.5:** Four new full setups in the phone camera, each with its own pose, props, place and angle. Laser: standing in the kitchen with a green beam coming at the lens. On the steps: laid back outside with both hands out and one on the step. Cash fan: sat in the car door with a full spread where your face should be. Back seat: hand and piece across the face, cigar on the knee. Laser can also be shot anywhere and with friends. The three with guns in them need a character who is 18 or older and mature content on. Posting one of those brings a little heat.

**v11.6:** The dark side. For characters 18 and older with mature content on. When your character turns 18 (or next month in an existing life) the game asks how much you want: all of it uncut, all of it with cleaner language, or keep it light. New: dark choices leave something behind that follows you, costs you mood, wakes you up at night and makes your music better, until you face it. Withdrawal, relapse, meetings and clean time. Two long storylines about a friend and about power in the industry, with outcomes that stick. A full prison life with its own events and things to do. Loans you should not take, a break-in and what comes after it, complicated love lives, two new endings, around 45 new events with cinematics and eight new sets. Nothing explicit is shown.

**v11.7:** New hair. Every hairstyle is rebuilt strand by strand: real locs, twists, braids, curls and straight hair with their own texture, roots darker than ends, flyaways and frizz, painted hairlines, fades and parts, and light that runs along the strand. Hair now rests on shoulders and collars and sits flat under hats. Three new styles in the wardrobe under Hair: two-strand locs (long and chunky from a middle part, fading to brown), loc mop (a round mop of short locs over the eyes) and lined-up curls (tall frizzy curls over a sharp square line-up).

**v11.8:** Made for iPhone. The home screen is rearranged so the story has room, on small phones too, and the game now works held sideways. Every button stays clear of the notch, the status bar and the home bar, buttons and text are bigger, and typing no longer zooms the page or hides what you're writing. Sound comes back after a call or a locked screen, 3D is sharper on iPhone screens, the theme music loads in the background so the game is ready sooner, and the Home Screen version opens on its own launch screen.

**v12.0:** the biggest expansion so far. Nothing was taken out, and old saves carry on (they get credit for the months already played).

- **The come up:** everything you do earns XP. Levels give craft points for four branches (Pen, Beats, Stage, Name), and each branch has a choice you can't have both ways. Three goals are always running, with one free swap a month, and a five-chapter road of bigger ones. Tap the LV chip on your room.
- **Legacy, rules and challenges:** a finished life leaves legacy points for the next one. The artist creator has two new tabs: optional Rules that make a life harder and worth more, and Legacy, where you spend what past lives left you. Ten lifetime challenges count across every life.
- **Your place:** tap *Look around* to stand in your room, drag to look, and touch things. Seven spots to furnish with three pieces each, and every piece shows up in 3D and does something. LED colours, pets that live there, a playable arcade cabinet, and a room tour to film when it's finished.
- **Beat Lab:** a 16-step sequencer with eight tracks, A and B bars, swing, key and tempo. The game listens and tells you what the beat needs. Rap on your own beats in a studio session, sell them, or play them at home.
- **Record digging:** thirty records in six sets, thirteen shops, a limited number of flips. Records are samples for the Lab, and full sets give a bonus.
- **The map:** thirteen cities with their own buzz. Raise it with poster runs (hold to paste, stop when the light comes), cyphers (finish the bar: only one word rhymes, and the beat counts), pop-up shows, radio and tours. A city you own pays you back every month, and rivals will try to take it.
- **Shows:** build a setlist for the shape of night each room wants, and design your stage: lights, screen, smoke, confetti, lasers, pyro and a centerpiece.
- And a few things nobody is going to tell you about.

**v12.1:** arguing on live, plus 41 new events with cutscenes.

- **Argue on live:** split screen, six rounds, one chat to win. Listen to what they say, cut in when they take a breath, then pick the right kind of answer before the timer runs out: show proof, laugh it off, roast back, own it or say nothing. Some of what they say is about your real save, so it might be true. Both of you have a temper bar, and whoever fills it first loses it on camera. Things go wrong in the middle, and it ends with the last word, tapped out in order.
- **Who you can argue with:** strangers, family, critics and your rivals, each with their own room, temper and lines. Dig for receipts first if you want a sure thing. Winning gets you fans and gifts, losing gets you a sound people dance to, and crashing out gets you banned from live for a month.
- **Where to find it:** Social, the Post menu, or Socials on your phone. A lot of events can turn into a live argument too, and losing one can come back around.
- **41 new events, each with its own cutscene**, and a second scene for a lot of the choices you make. Cutscenes have more angles, and people move and react while they talk.
- **Nine new places:** a barbershop, an all-night diner, an airport gate, an elevator, a radio station, a corner store, a chapel, a classroom and a green room.
- **One longer storyline** that starts when somebody close to you is talking. Pay attention during the cutscenes.
