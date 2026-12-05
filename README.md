# King of the Jungle V2

Independent rebuild foundation for the browser game. Technology: HTML5 Canvas + vanilla JavaScript, deployable to Netlify as a static site.

## Run locally

Open `game/index.html` in a modern browser, or serve the `game` directory with a local static server. No build step or package install is required.

## Current V2 foundation
- New dark cinematic jungle presentation and responsive menus.
- Original eleven-animal roster preserved: Badger, Wolf, Hyena, Snow Leopard (replaced Leopard in build 5.0), Jaguar, Crocodile, Lion, Tiger, Grizzly, Hippo, Elephant.
- Two-player local character selection and versus prototype.
- Canvas arena, health bars, timer, movement, jump, block, attack, special attack, pause, rematch, and winner screen.
- Approved lion master and turnaround reference images included.

## Controls
Player 1: A/D move, W jump, S block, F attack, G special.
Player 2: Left/Right move, Up jump, Down block, K attack, L special.

## Important scope notes
This is the clean V2 foundation, not a finished commercial game. Tower mode currently opens the same local match flow with a Tower label; AI opponents and tower progression are not implemented yet. Online multiplayer, controller/gamepad mapping, audio, production-grade animal art, animation-state integration, hitbox tuning, and finishers remain planned work. The current canvas fighters are temporary combat placeholders, not final character art. The seven generated lion animation sheets are visual references and are not yet frame-extracted or wired into gameplay.

## Netlify
Deploy the contents of the `game` folder as the site publish directory. Keep the original site's deployment unchanged until V2 has been tested. The original source archive should be retained separately as `KingOfTheJungle_Original_Backup.zip`.

### Lion integration update
The approved original lion is now integrated into the arena as the actual in-game fighter whenever selected. A transparent gameplay cutout was created from the approved master image. The current in-game pose is the approved upright guard stance with subtle idle movement. The seven dedicated animation sequences are the next integration step and are not yet fully wired into the combat engine.


## Badger arena milestone

The V2 arena renderer now has layered jungle-temple scenery, a central waterfall, torch lighting, stone floor, and a lion-medallion floor motif. The Badger-versus-Wolf image in `docs/references/` is a visual target only, not a playable screenshot or game asset. The combat fighters remain prototype silhouettes until clean individual transparent character art and animation frames are produced and integrated.

## Badger playable-renderer milestone
The Badger now has a dedicated Canvas-drawn fighter renderer rather than the generic placeholder silhouette. It includes a black-and-white badger face blaze, gold-and-black armor, lion crest, claws, and action-responsive pose changes for movement, blocking, claw attacks, pounce, and hit flash. This is a procedural prototype renderer, not yet the final approved 3D artwork or a frame-by-frame sprite animation. The generated sprite atlas is included as a visual reference only.

## Badger combat refinement milestone (2026-11-06)
- Added a short attack-chain window so a timed follow-up attack can continue a claw string.
- Added a three-impact Ultra sequence when the fighter has a full meter.
- Kept the existing player controls, combo readouts, meter, and combo-breaker input.
- Validation performed: `node --check game/js/game.js` passed. This is a code milestone; gameplay still needs hands-on browser testing and frame-by-frame animation integration.

## Run locally on Windows
1. Extract the ZIP file.
2. Open the `KingOfTheJungle_V2` folder.
3. Double-click `START_LOCAL_SERVER.bat`.
4. Keep the black command window open.
5. Open `http://localhost:8000` in Chrome or Edge.
6. To stop the server, return to the command window and press `Ctrl+C`.

This uses Python 3's built-in local web server. If Python is not installed, install Python 3 and enable the PATH option, then run the batch file again.


## November 6, 2026 update: Badger special move
- Badger's G key now triggers a distinct Earth Slam instead of the generic pounce.
- Added a gold shockwave visual, stronger downward attack pose, increased impact range and damage.
- At full Ultra meter, the existing Badger Ultra remains the priority action.
- Wolf and other fighters retain their standard pounce special.
- JavaScript syntax validated with Node.js. This is not a substitute for browser playtesting.

## Web build 0.2 (November 6, 2026)
- **Real art on the select screen:** all 11 fighters use portraits cut from the official roster image (`assets/characters/portraits/`). Portraits also show in the fight HUD and the Tower ladder.
- **Badger uses its actual sprite art in fights:** 12 animations (idle, walk, walk back, block, claw, heavy, bite, pounce, hit, knockdown, Earth Slam, Badger Rampage) were cut from the sprite atlas into strips in `assets/characters/badger/frames/`. The second hit of a claw chain plays the heavy Power Slash. The source atlas is small, so frames look soft when scaled up; higher-res individual frames will look sharper.
- **Tower Mode is real now:** pick a fighter and climb the other 10 in roster order (Badger → Elephant). The CPU gets faster and blocks more on each floor. You win the crown after beating all 10.
- **VS CPU mode** added. Local 2 Player is still there.
- **Phone controls:** on-screen ◀ ▲ ▶ BLOCK / SPC / ATK buttons appear on touch devices. On landscape phones they sit beside the arena, and in portrait they sit below it. The header is hidden during fights so the arena fills the screen.
- **Controllers:** Xbox and PlayStation pads work through the browser Gamepad API. Stick/D-pad moves, A/✕ jumps, X/□ attacks, Y/△ does the special, B/○ or LT blocks, Start pauses. Pad 1 can also pick fighters on the select screen.
- **Fixes:** very quick key/tap presses no longer get dropped, health bars reset on rematch, fighters can't walk through each other, there's a K.O. pause before the result screen, Esc/P pauses, and the Ultra callout names the right fighter.
- Still placeholders: Wolf, Hyena, Leopard, Jaguar, Crocodile, Tiger, Grizzly, Hippo and Elephant use the temporary canvas body in fights until their sprite sheets exist.

## Web build 0.3: Killer Instinct-style combat
The fight system is rebuilt around KI-style combo mechanics, with original names and presentation:
- **Combos:** an opener (ATTACK, heavy BLOCK+ATTACK, or SPECIAL) → **auto-doubles** (tap ATTACK again as the hit lands, 2 fast hits each) → **ender** (SPECIAL during the combo).
- **Potential damage:** auto-double damage shows as a white "recoverable" chunk on the health bar. An ender makes it real and adds bonus damage for long combos. If the combo is broken, all of it comes back. If the combo is dropped, half comes back.
- **Combo Breaker:** when you're getting comboed, tap ATTACK during the attacker's **gold flash** (each auto-double). Tap at the wrong time and you get a **LOCKOUT** (2.2 s where you can't break).
- **Two life bars** per fighter, with a BAR BROKEN moment between them.
- **DANGER:** when someone's last bar is low, it flashes red. Landing an ender on a fighter in DANGER triggers an **ULTRA COMBO**: screen darkens, camera zooms, 18+ rapid hits, slow-motion finish.
- **Shadow move** (BLOCK+SPECIAL, costs half the meter): a 5-hit purple dash with afterimages. It also works as an ender.
- **Instinct** (INS / H / ; / RB-R1 / RT with a full meter): 8 seconds of +20% speed and +25% damage, with a cyan glow.
- **Combo ranks:** TRIPLE, SUPER, HYPER, BRUTAL, SAVAGE, FERAL, PRIMAL, MONSTER, APEX, KING. Big on-screen counter, hit-stop, sparks, screen shake.
- **Announcer & sound:** synthesized hit sounds, plus a spoken announcer using the browser's built-in voice ("Combo breaker", "Ultra combo"…). Use the SOUND button to toggle it.
- **CPU** now links combos, uses enders, attempts breakers (and sometimes locks itself out), uses Shadow and Instinct, and at higher Tower floors lands Ultras.

## Web build 0.4: Badger sprite upgrade
- Badger rebuilt from the two new transparent sprite sheets: idle, walk forward/back, run, block, light punch combo, heavy claw swipe, claw swipe, bite, uppercut, jump, aerial slam, light/heavy hit, knockdown & get up, victory, plus crouch, pounce and defeat from the second sheet.
- Move mapping: opener = punch combo; auto-doubles alternate heavy claw swipe / claw swipe; **ender = uppercut launcher**; SPECIAL = **Earth Slam** (aerial slam with gold impact); Shadow = Badger Rampage flurry (from the first atlas); knocked down = heavy hit → get up; K.O. = heavy hit and stays down; the winner plays the **victory pose**.
- Run, crouch, pounce and defeat are cut and included in `assets/characters/badger/sprites/`. The fight system doesn't use them yet.
- Frames are in `assets/characters/badger/sprites/`, one horizontal strip per animation.

## Web build 0.5: Wolf
- Wolf is fully sprite-animated from his sheet: idle, walk forward/back, run, block, punch combo, claw slash, bite, uppercut, jump, pounce attack (leaping strike), light/heavy hit, knockdown & recovery, victory, defeat.
- Move mapping: opener = punch combo; auto-doubles alternate claw slash / punch; ender = uppercut; SPECIAL = pounce attack; Shadow = "Shadow Frenzy" (rapid slash/punch flurry with purple afterimages); Ultra = punch/slash/uppercut/bite flurry; win = victory pose.
- The sheet had a solid black background. It is keyed out automatically, and the original is kept in `assets/characters/wolf/reference/`.
- The sprite system is per-animal now (`SPRITES` in `js/game.js`): each new fighter is one strips folder plus one table entry.
- Fighters keep a little more space between them so the larger sprites don't overlap.
- Added a short input buffer (0.15 s) and guaranteed links so enders/Ultras don't whiff after a correct link; breakers stay unbuffered.

## Web build 0.6: Hyena
- Hyena fully sprite-animated from his sheet (same layout as the Wolf's): idle, walk forward/back, run, block, punch combo, claw slash, bite, uppercut, jump, pounce attack, light/heavy hit, knockdown & get up, victory, defeat.
- Move mapping matches the Wolf's. His Shadow is "Shadow Madness", and his Ultra flurry leads with the bite.
- Three of 11 fighters are now fully animated: Badger, Wolf, Hyena.
- Sprite strips are stored as WebP (same look, about 70% smaller) so the Netlify upload stays well under 10 MB as more fighters are added.

## Web build 0.7: Leopard
- Leopard fully sprite-animated from his sheet: idle, walk forward/back, run, block, punch combo, claw slash, bite, uppercut, jump, pounce attack, light/heavy hit, knockdown & get up, victory, defeat.
- Speed-fighter flavor: auto-doubles alternate punch / claw slash, Shadow is "Shadow Blur", and his Ultra is a fast punch-heavy flurry.
- Four of 11 fighters are now fully animated: Badger, Wolf, Hyena, Leopard.

## Web build 0.8: Jaguar
- Jaguar fully sprite-animated from his sheet: idle, walk forward/back, run, block, punch combo, claw slash, bite, uppercut, jump, pounce attack, light/heavy hit, knockdown & get up, victory, defeat.
- Grappler flavor: auto-doubles alternate claw slash / bite, Shadow is "Shadow Mauler", and his Ultra leads with heavy slashes and bites.
- Five of 11 fighters are now fully animated: Badger, Wolf, Hyena, Leopard, Jaguar.

## Web build 0.9: Crocodile
- Crocodile fully sprite-animated from his sheet (all 16 animations, tail included).
- Armored-brawler flavor: auto-doubles alternate bite / claw slash, Shadow is "Shadow Death Roll", and his Ultra is bite-heavy.
- Six of 11 fighters are now fully animated: Badger, Wolf, Hyena, Leopard, Jaguar, Crocodile.

## Web build 1.0: Lion
- The Lion is now fully sprite-animated from his sheet (all 16 animations). This replaces the old 7 still poses, and that code is removed.
- Balanced-king flavor: auto-doubles alternate claw slash / punch, his Shadow is "Shadow Roar", and his Ultra mixes slash, bite and uppercut.
- 7 of 11 fighters are fully animated: Badger, Wolf, Hyena, Leopard, Jaguar, Crocodile, Lion. Still to come: Tiger, Grizzly, Hippo, Elephant.
- The lion master art (`lion-master.png`) is still used for the menu hero image.

## Web build 1.1: Tiger
- Tiger fully sprite-animated from his sheet (all 16 animations).
- Relentless-striker flavor: auto-doubles alternate claw slash / punch, Shadow is "Shadow Stripes", and his Ultra is a slash-heavy flurry.
- 8 of 11 fighters fully animated. Remaining: Grizzly, Hippo, Elephant.

## Web build 1.2: Grizzly
- Grizzly fully sprite-animated from his sheet (all 16 animations). His bulky heavy-attack and pounce frames overlapped on the sheet, so those two rows are cut at hand-set points.
- Heavyweight: drawn about 12% larger than the mid-size fighters. Auto-doubles alternate claw slash / bite, Shadow is "Shadow Maul", and his Ultra is a heavy-slash flurry.
- 9 of 11 fighters fully animated. Remaining: Hippo, Elephant.

## Web build 1.3: Hippo
- Hippo fully sprite-animated from his sheet (all 16 animations). His pounce and knockdown rows overlapped on the sheet, so those are cut at hand-set points or at the gaps between bodies.
- Heavyweight: drawn about 17% larger than the mid-size fighters. Auto-doubles alternate slam / bite, Shadow is "Shadow Stampede", and his Ultra is slam-and-bite heavy.
- 10 of 11 fighters fully animated. Remaining: Elephant.

## Web build 1.4: Elephant, full roster complete
- Elephant fully sprite-animated from his sheet (all 16 animations). His tusk gore is his bite, the trunk swipe is his heavy attack, and the leaping slam is his special.
- Largest fighter (about 24% bigger than mid-size). Auto-doubles alternate trunk swipe / tusk gore, Shadow is "Shadow Titan", and he's the final boss at the top of the Tower.
- **All 11 fighters are now fully sprite-animated.** The old canvas placeholder body is only a fallback if an image fails to load.

### Still to do (from the roadmap)
- Online play with invite codes
- Recorded announcer voice and music (currently a browser voice and synthesized hits)
- Different arenas per country (all fights use the Jungle Temple for now)
- Unique Shadow/Ultra animation rows per animal (they currently reuse each animal's attack frames)

## Web build 1.5: Six arenas
- Six playable arenas from J. Hardy's art: Jungle Temple, Inferno Fortress, Frozen Kingdom, Savage Plains, Shadow Swamp, Royal Colosseum (`assets/arenas/`, cropped to the fight frame with the logo and badge trimmed off).
- **Stage select** after picking fighters in VS CPU and Local 2 Player, plus a RANDOM option. Works with mouse, touch and controller (D-pad picks, X/□ confirms, B/○ back).
- **Tower Mode** moves to a new arena on each floor (Jungle → Inferno → Frozen → Plains → Swamp, repeating). The final boss fight is always in the **Royal Colosseum**.
- The arena name shows in the round intro banner and under the fight. The old drawn temple background is kept as a fallback if an image fails to load.

## Web build 1.6: Clean arena art
- All six arenas now use the clean versions from KOTJ_V2_Arenas_Clean: no KOTJ logo, no arena badge, and the faint watermark in the bottom-right is gone (cropped, not painted over).

## Web build 1.7
- Wolf run animation re-cut (feet and tail were landing on the wrong frames).

## Web build 1.8: Standardized fighter frames
- All 11 fighters now draw from the standardized animation set (KOTJ_V2_Fighter_Animations): one strip per animation in `assets/characters/<animal>/frames/`, each with its own ground anchor point, so fighters no longer slide or jump between poses.
- Fixes carried in: Hippo get-up, Grizzly uppercut slashes, Wolf run and defeat, stray fragments.
- Frames are stored at about the sprite sheets' original resolution; the game enlarges them when drawing. The old `sprites/` strips are removed.

## Web build 1.9: New title screen
- Full-screen cover: Royal Colosseum backdrop with a slow camera drift, rotating gold light rays, rising embers, and the Lion as the hero art with a gold glow.
- Metallic gold KING OF THE JUNGLE title with crown and red V2 badge, and a light sweep across "JUNGLE".
- PRESS START: tap, click, any key or controller A reveals the menu (Tower Mode / VS CPU / Local 2 Player), which a controller can navigate with the D-pad.
- Roster strip of all 11 fighters, plus "Game made by J. Hardy".
- Fixed: the Lion title art showed inside a bright green box (green screen never removed). It is now cut out cleanly (`assets/characters/lion/lion-hero.webp`).
- Separate layouts for desktop, upright phone and sideways phone.

## Web build 2.0: Crowned Lion
- The title-screen Lion now wears a gold jeweled crown, drawn to fit his head (master art saved as `docs/references/lion-hero-crowned.png`).
- Removed the V2 badge and "V2" from the page title.
- "GAME MADE BY J. HARDY" credit line under the title on every layout.
- Sideways phone: the crown is no longer clipped at the top.

## Web build 2.1: Royal crown and J belt
- The title-screen Lion's crown is redone as a realistic royal crown: polished gold with reflections, swept spires topped with pearls, faceted rubies, sapphires and emeralds, engraved band, red velvet cap.
- His belt medallion now shows a raised gold **J** in place of the lion face.
- Generator scripts are in `docs/art-tools/`, and the finished art is `docs/references/lion-hero-crowned.png`.

## Web build 2.2: Crown falling off the K
- The small crown above the title is now the realistic gold crown (`assets/ui/crown.webp`). It drops in, lands on the K in KING, tips over the corner, and keeps teetering like it's about to fall.

## Web build 2.3: Sound
- Added the KOTJ V2 audio package: 36 labeled clips in `game/audio/` (announcer, menu theme, 6 arena tracks, 6 hit/impact sounds, a Shadow cue and an Ultra cue for each of the 11 fighters). The full table is in `game/audio/README.md`.
- Netlify downloads the clips while deploying (`scripts/fetch-audio.mjs`, run from `netlify.toml`). If a file is missing, the game streams its source link.
- Where they play: Main Theme on the title, select and result screens; each arena's own music during fights; the announcer at fight start; punch, claw, bite, block, heavy impact and ground slam on hits; each fighter's own Shadow and Ultra cues. Music pauses with the game and quiets during K.O. and Ultra.
- New sound engine `game/js/audio.js`. The SOUND button controls everything. The original package's notes and link list are kept in `docs/audio-package/`.

## Web build 2.4: Atmospheric screens
- Every screen past the title has a living backdrop: blurred art with a slow drift, gold light rays, vignette and rising embers.
- Fighter select: the backdrop takes on the highlighted fighter's art, with gold-framed tiles that glow and shine when selected and a glass-style info card.
- Stage select: the backdrop becomes the highlighted arena.
- Fight: a blurred copy of the arena surrounds a gold-framed fight window. The backdrop is a still image during fights, so the game keeps a full 60 fps.
- Results: the winner's portrait in a gold spotlight with a rotating light burst and the crown dropping onto it (grey, with no crown, when you lose to the CPU).
- Gold metallic titles, crown logo in the header, matching gold and glass buttons.
- Fix: all six touch buttons now fit on narrow upright phones (ATK was cut off).

## Web build 2.5: Holden announcer voice (ready for recordings)
- 34 labeled announcer slots for Holden's voice (ID 3c9d6053-6334-592c-8997-4e325286af3f) in `game/audio/voice/holden-*.mp3`. The full list to record is in `docs/HOLDEN_VOICE_LINES.md`.
- Each spoken call uses Holden's recording when the file exists and falls back to the browser voice when it doesn't. New calls (Lockout, You win/lose, <Fighter> wins, King of the Jungle, Round one/Final fight) play only once recorded.

## Web build 2.6: Holden's announcer calls
- Added Holden's 8 recorded calls (`game/audio/voice/`, trimmed and volume-matched; original WAVs in `docs/audio-package/holden-original/`).
- Round one! → Fight! at every fight start · Combo! when a 3+ hit combo ends · Shadow attack! on Shadow moves · Finish him! when a fighter drops into DANGER · Ultra! when an Ultra starts · Knockout! on every K.O. · Flawless victory! when the winner took no damage (also shown on the results screen).
- An Ultra Combo no longer calls "Ultra" twice: it's Ultra! at the start and Knockout! at the finish.

## Web build 2.7: Full-screen fights, up to 4K
- Fights fill the whole screen on every device (phone, laptop, TV), with the HUD laid over the action instead of a small framed window. On a 1920-wide screen the arena went from 1096×476 to full screen.
- Fighting-game camera: follows the fighters, zooms in when they're close, widens when they separate and keeps jumps in frame. It fits any screen shape with no stretching.
- Renders at the screen's real pixel count up to 4K (3840×2160). Dynamic resolution lowers the render scale only if the device can't keep ~60 fps.
- High-detail fighter art (`assets/characters/<animal>/frames-hd/`, `js/sprites-hd.js`) loads automatically on large, sharp screens, only for the two fighters in the match. Arenas now use the full-resolution clean art.
- FULL SCREEN button (also locks phones sideways where allowed). During play only PAUSE shows; Main Menu, Sound, Full Screen and the control guide are on the pause screen.
- Upright phones: bigger arena (82% of the width) with a "turn sideways" hint; sideways phones: fully full-screen with the controls over the arena.

## Web build 2.8: Smoothness fix
- Fixed flicker: the dynamic resolution kept switching every few seconds (sharp/soft/sharp). It now calibrates once during the round intro, holds steady, remembers the setting for the next fight, and steps down only if the device clearly struggles.
- Camera follow and zoom are time-based, so they move evenly even if the frame rate varies.

## Web build 2.9: Blood setting + sharper close-ups
- New BLOOD setting: OFF (default) / LIGHT / HEAVY. The button is on the title menu (under Local 2 Player) and on the pause screen, and it's remembered on each device.
- Blood amount follows the hit: light on punches, more on claw slashes, bites, specials and enders, a burst on K.O. and Ultra hits. Drops fall to the floor and leave stains; LIGHT stains fade during the round, HEAVY stains stay faintly. Blocked hits never bleed.
- Sharper fighters: high-detail art now loads on most screens (not just very large ones), and the camera zooms in less, so close-ups no longer turn blurry.

## Web build 3.0: Solid fighters (no more see-through armor)
- Fixed: 10 fighters (all except Badger) had see-through holes in their chests, arms and legs. The first cutout removed every dark pixel from the black sprite sheets, which also removed the dark-gray armor.
- Every frame was re-cut from the original sheets in `docs/sprite-sheets/`. Only black that connects to the outside of the fighter (and real gaps, such as between an arm and the body) is removed now, so the bodies are fully solid.
- Frame sizes and anchor points are unchanged, so no game code changed. Badger was already solid and is untouched.
- The tool is `docs/art-tools/recut_solid.py` (`python3 docs/art-tools/recut_solid.py lion tiger ...`).

## Web build 3.1: Striped Tiger
- The Tiger now uses J. Hardy's new striped sheet (orange fur with black tiger stripes) instead of the old spotted one, so he no longer looks like the Leopard or Jaguar. `docs/sprite-sheets/tiger/tiger-sheet.png` is the new sheet.
- Every frame was cut solid, at the same size and anchor points as before, so his moves and timing are unchanged.
- The sheet's gold row lines were removed before cutting, so no line slivers sit above his head.
- Three end frames (last pounce frame, last heavy-hit frame, last get-up frame) reuse the frame before them, because they had no match on the sheet.

## Web build 3.2: Majic's Lair
- The sixth arena (the final-boss arena, formerly Royal Colosseum) is now named **Majic's Lair** on the stage select, the round banner and under the fight. The art, music and file names are unchanged.

## Web build 3.3: Fully solid fighters
- A stricter cutout for all 10 sheet-based fighters (everyone except Badger). Some sheets (Wolf especially) have a dark gray background instead of pure black, so dark fur and armor still showed the arena through them. Background is now judged against each sheet's own background level, narrow leaks are sealed, and everything inside a fighter's outline is solid. Only real gaps, such as between an arm and the body, stay clear.
- Fighter images carry a version tag so browsers load the new art instead of old saved copies.

## Web build 3.4: Tower champion ending
- **Final boss intro:** the last Tower fight opens with a red "FINAL BOSS" banner ("ELEPHANT AWAITS IN MAJIC'S LAIR") and a longer intro, and the announcer calls "Final fight!".
- **Champion ending:** beating the Tower plays an ending scene in Majic's Lair. Your fighter does their victory animation, a gold crown drops onto their head, confetti falls and gold rays spin. "KING OF THE JUNGLE" is announced, and credits roll ending with "Game made by J. Hardy". Continue goes to the results screen.
- **Saved crowns:** each fighter who beats the Tower earns a gold crown on their select-screen tile, and the ending shows "TOWER CROWNS: x / 11". Crowns are saved in the player's browser.
- **Secret unlock:** a 12th "LOCKED" tile is on the fighter select. Beating the Tower once unlocks it ("???", the beast forged from all 11 fighters). It isn't playable until that character's art is added.
- The header build label now always matches the title screen. It had been stuck on "2.9".
- Holden hasn't recorded "Final fight!" and "King of the Jungle!" yet, so those use the browser voice until his clips are added.

## Web build 3.5: MAJIC, the secret final boss
- **MAJIC, the Jungle Titan** (all 11 beasts in one) is a hidden boss. He never appears on the select screen or the Tower ladder. After you beat the Elephant at the top of the Tower, the results screen reveals "A NEW CHALLENGER" with his art, and **FACE MAJIC** starts a secret boss fight in Majic's Lair with a "MAJIC · THE JUNGLE TITAN" intro.
- He's drawn about 30% larger than the Elephant, reaches 30% further, keeps more space around him, and has POWER 13 / SPEED 6 / DEFENSE 13. The CPU plays him at max difficulty.
- Beating Majic plays the champion ending and **unlocks him as a playable fighter** (saved in the browser), in VS CPU, Local 2 Player and Tower. Losing to him lets you retry the Majic fight directly.
- His frames are cut from J. Hardy's Majic sprite sheet (`docs/sprite-sheets/majic/`, `docs/art-tools/cut_majic.py`), solid, with the same 16 animations as everyone else.

## Web build 3.7: Cover art
- **Splash screen:** the KOTJ cover art shows for about 3 seconds when the game opens (tap, click or any key skips it), then fades into the title screen. On upright phones it's shown whole over a blurred copy of itself.
- **Link previews:** sharing the site link (texts, Facebook, Discord, X) now shows the cover art (`og-cover.jpg`, 1200×630) with the title and a short description.
- (Build 3.8) The splash, and the link preview, always show the entire cover; nothing is cropped. The cropped Lion-face icons were removed.
- Removed a leftover debug screenshot (`dbg.png`).

## Web build 3.9: The Forgotten Tower (secret storyline)
- **MAJIC is never shown before he's earned.** He no longer appears after the Elephant, there's no locked 12th tile, and nothing on the menus, select screen or cover names him. Each fighter's Tower ends with the Elephant in Majic's Lair and that fighter's champion ending.
- **Story cards:** each fighter's Tower can show an intro (before fight 1), clues after fights 3, 6 and 9, and an ending on the champion screen. The text lives in `game/js/story.js`; empty lines are skipped, so unfinished story never shows.
- **The secret tower:** winning all 11 fighter Towers (11 crowns) shows "SOMETHING HAS AWAKENED", and an unnamed "? ? ?" option appears on the main menu. Inside, the chosen fighter faces 3 shadowy echoes ("FALLEN …", gray with a purple glow) in Shadow Swamp, Frozen Kingdom and Inferno Fortress. Then comes the summit, the reveal, and MAJIC in Majic's Lair.
- **After defeating MAJIC:** "THE TRUE KING" ending (true-ending text), the tower's history card, and MAJIC joins the roster with his full profile and moves. Saved per device.

## Web build 4.0: The story is written
- All story text is in: an intro, three clues and an ending for each of the 11 fighters, plus the secret tower's entrance, three echo lines, the summit, the truth, the true ending and the tower's history. The game text is in `game/js/story.js`, and a readable copy is in `docs/STORY.md`.
- The theme: every fighter feels a pull toward the crown ("the drums") they can't explain. Each one is missing a parent. One generation ago, the eleven parents formed the Pact and climbed a black tower that's on no map, and none came back. Only the truth, true ending and history name MAJIC.

## Web build 4.1: Each fighter's true story
- Defeating MAJIC now reveals the true story of the fighter you used: what became of their missing parent (the trophy MAJIC took from them) and why they felt the drums. It shows as a card after the true-ending screen, before the tower's history. There are 11 different reveals, one per fighter (`trueEnding` in `game/js/story.js`, also in `docs/STORY.md`).

## Web build 4.2: The big reveal
- Fighter stories are hidden during the Towers: no intro, clue or story ending cards. Each Tower just ends with the champion screen.
- After defeating MAJIC in the secret tower, the fighter's whole story plays as one reveal: Part 1 Why They Came, Part 2 The Clues, Part 3 The Crown, Part 4 The Truth, then the history of the tower.

## Web build 4.3: Title text and splash
- Tagline is now **A LEGACY UNLEASHED** and the credit reads **Created and Developed by J. Hardy** (title screen, header, footer, ending credits).
- The cover-art splash stays up until the player taps, clicks, presses a key or presses a controller button. It no longer skips ahead by itself.
- The link-preview description no longer mentions a secret boss.

## Web build 4.4: The fighter in the reveal
- During the story reveal after defeating MAJIC, the fighter stands beside the story, animated, and comes out of the shadows part by part. Part 1 is a dark silhouette with a purple glow, Part 2 is barely lit, Part 3 is mostly lit, and Part 4 is fully lit in gold doing their victory pose. On upright phones they stand faded behind the text.
- The champion screen after MAJIC now opens with that fighter's own first line of their truth, not a shared one. The shared "eleven voices" text is now an Epilogue card before the tower's history.

## Web build 4.5: Eye-catching link preview
- The share image (`og-cover.jpg`) shows the full cover art with a gold frame, plus "PLAY FREE NOW", "NO DOWNLOAD", "11 BEASTS. ONE CROWN.", a red PLAY button and "PHONE · PC · CONTROLLER". The link title is now "KOTJ: King of the Jungle · Play Free Now".

## Web build 4.6: Control guide matches the device
- The control guide on the pause screen shows only the controls for the device being used: touch buttons on phones and tablets, keys on a keyboard (both players' keys in Local 2 Player), Xbox letters (A, X, Y, B) with an Xbox controller, and PlayStation symbols (✕ □ △ ○) with a PlayStation controller. It updates when a controller is plugged in or unplugged, and it now lists the Heavy and Shadow combos for every device.

## Web build 4.7: Full announcer (temporary voice)
- All 33 announcer lines that Holden hasn't recorded yet are now voiced by a temporary deep, heavy arena voice. That covers Final fight!, King of the Jungle!, the MAJIC call, You win!/You lose., Combo breaker!, Lockout!, Danger!, Instinct!, Time!, Ultra combo!, all 10 combo ranks, and "[Fighter] wins!" for all 11 fighters plus MAJIC. The browser robot voice no longer plays when sound is on.
- Holden's 8 recorded lines are unchanged. The temporary clips use Holden's file names (`game/audio/voice/holden-*.mp3`), so dropping in his real recordings replaces them with no code changes. Generator: `docs/art-tools/make_temp_announcer.py` (Piper TTS plus ffmpeg effects).

## Web build 4.8: Snake, Eagle and Stag
- Three new fighters cut from J. Hardy's sheet (`docs/sprite-sheets/new-three/`, `docs/art-tools/cut_new_three.py`): **Snake, the Venomous King**; **Eagle, the Sky Reaper**; **Stag, the Iron Horn**. Each has idle, walk, run, crouch, jump, block, three attacks, two specials (Shadow uses the second special), an Ultra move, hit, knockdown/get up, and taunt + victory.
- **Unlocks:** each Tower win unlocks one of the three at random, until all three are unlocked. The champion screen says which one. They're saved per device and then playable in every mode. They're not part of the 10-fight Tower ladder, so the Elephant stays the final boss and the 11 crowns still open the secret tower.
- **Story:** each has the full four-part reveal after defeating MAJIC. Their parents climbed alone, a generation before the Pact, and MAJIC's serpents, wings and horns were their trophies. See `docs/STORY.md`.
- The source sheet is small, so these three look softer than the others when scaled up to fight size. A higher-resolution sheet will sharpen them.

## Web build 4.9: Sharper Snake, Eagle and Stag
- All three were re-cut from J. Hardy's new one-fighter sheets (`docs/sprite-sheets/{snake,eagle,stag}/`), which have about 3x the detail of the shared sheet. Portraits come from the new character art. Tools: `docs/art-tools/cut_single_sheet.py` and `clean_strips.py` (removes panel-divider slivers).
- Moves: Snake has Venom Strike (special) and Coil Trap (Shadow), with Serpent's Wrath in his Ultra. Eagle has Skyfall Assault and Wind Gust, with Talon Execution. Stag has Antler Charge and Earth Stomp, with Crown Breaker. Each also has a full basic string, two signature attacks, and block, jump, hit, knockdown, get up, taunt and victory. The extra specials (Serpent Rush, Poison Burst, Horn Pulse, Forest Fury) are cut and stored as `special_c`/`special_d` for later.
- Glitch test: all 63 strips load at the right sizes. Each fighter ran 18-input move sequences against Lion, Elephant and Hippo, plus Instinct and the special, and CPU-vs-CPU fights between the three. There were no errors, positions stayed valid and feet stayed on the ground.

## Web build 5.0: Snow Leopard and the upgraded MAJIC
- **Snow Leopard replaces Leopard** (same slot, so saved crowns and progress carry over): a female frost huntress cut from J. Hardy's sheet (`docs/sprite-sheets/snow-leopard/`). With speed 12, she's the **fastest fighter in the game**; she walks about 20% faster than Eagle and 35% faster than Wolf. Moves: Frost Pounce (special), Phantom Stalk (Shadow), and Phantom Hunt (Ultra, the spirit leopard and ice burst), plus her quick strikes, power strike, claw slash, spin attack and 14-hit combo chain. She also has a new portrait.
- **MAJIC re-cut from his upgraded sheet** (`docs/sprite-sheets/majic/majic-sheet-v2.png`), now with the snow leopard's white fur and frost. Moves: Pounce (special), Frost Strike (Shadow), and Titan Fury (Ultra), with Jungle Rage and Ground Slam in the chain. Same height (429 units), reach, spacing and power as before. New portrait and reveal art.
- **Story:** the Snow Leopard's mother was the fastest of the Pact; she reached MAJIC first, and he took her speed and frost. Her full four-part story, MAJIC's speech at the summit and the tower's history are all updated (`docs/STORY.md`).
- Tools: `docs/art-tools/cut_by_centers.py` and `finish_strips.py`. Glitch test: all strips load at the right sizes, and both fighters ran move sequences against six opponents plus CPU-vs-CPU fights, with no errors and valid positions.

## Web build 5.1: Old Leopard fully removed
- The old Leopard sprite sheet is deleted. Its frames had already been replaced in 5.0, and no old Leopard frame, portrait or text is left in the game. The announcer now says "Snow Leopard wins!", and her Shadow and Ultra sound cues are relabelled.

## Web build 5.2: New cover art; steady on every device
- New cover art (Lion vs Snow Leopard) on the splash screen and the link preview. The splash always shows the whole picture, fitted to the screen, on phones, tablets and PCs, in portrait or landscape. A tap, click, key or controller button continues.
- No zooming: pinch-zoom, double-tap zoom, Ctrl + scroll and Ctrl +/- are blocked, the page can't scroll or bounce during play, and the fight camera no longer zooms in and out. It pans with the fighters at a fixed size.
- Upright tablets now get the same tidy layout as upright phones (arena on top, controls underneath), and the camera re-centers when the screen is rotated or resized.
- Tested on PC (1366×768, 1920×1080), iPhone (portrait and landscape), iPad (portrait and landscape) and Android landscape. Touch buttons appear only on touch screens, keyboard and touch attacks register, and there's no page scroll and no errors.

## Web build 5.3: Snow Leopard select art and fresh updates
- The Snow Leopard's select-screen card is now a chest-up shot from her full-body art, matching the other fighters' cards.
- **Why players still saw the old Leopard:** browsers kept the old portrait (cached for a week) and the old code. Every portrait, script and stylesheet now carries a version tag, and `netlify.toml` tells browsers to always check for newer code and portraits. New art now shows up right after each update, with no hard refresh needed.

## Web build 5.4: Snow Leopard card matches the roster
- Her select card now matches the other fighters' cards: she's cut out onto the same dark background with the gold frame behind her, centred and chest-up with her full head at the top, with the same warm, punchy color. Tool: `docs/art-tools/make_portrait_snow_leopard.py`.

## Web build 5.5: Snow Leopard card frame and background
- Her card now has the same glowing gold square frame as the other fighters, behind her and open at the bottom, over a blurred, darkened view of her homeland (snowy mountains and waterfall from her art).

## Web build 5.6: Snow Leopard card shows her down to the waist
- Her select card is zoomed out to show her down to the snowflake belt buckle, matching the waist-up framing of the other fighters' cards.

## Web build 5.7: Holden only
- Removed the 33 temporary deep-voice announcer clips from build 4.7, and turned off the browser's computer voice. The only announcer now is Holden's 8 recorded lines: Round one!, Fight!, Combo!, Shadow attack!, Ultra!, Finish him!, Knockout! and Flawless victory! Every other call (Final fight!, King of the Jungle!, You win!, fighter wins, combo ranks and so on) is silent until Holden records it; dropping `holden-<line>.mp3` into `game/audio/voice/` turns it on. The generator stays in `docs/art-tools/make_temp_announcer.py` in case it's wanted later.

## Web build 5.8: Waist-up cards for Snake, Eagle and Stag
- The three unlockable fighters' select cards now match the roster: cut out from their character art, framed head to belt buckle in front of the glowing gold square frame, over a blurred view of their home (jungle, stormy sky, forest). Their art's title lettering is painted out, so the Eagle's wing stays whole. Tool: `docs/art-tools/make_portraits_new_three.py`.

## Web build 5.9: Snake card shows both arms
- The Snake's shaded right arm, which the cut-out had dropped as background, is restored and lightened to match his body, so his card shows both arms like the other fighters.

## Web build 6.0: Every Tower climb ends with the surprise MAJIC fight; the crown goes on the fighter's head
- **MAJIC is now the surprise final fight of every Tower climb.** After you beat the Elephant (still billed as the "FINAL BOSS"), the results screen says "A NEW CHALLENGER" (the Elephant shown in shadow) with a **FACE IT** button. That plays The Summit and The Truth, then the MAJIC fight in Majic's Lair. Lose, and TRY AGAIN restarts straight at MAJIC.
- **Beating MAJIC** plays "THE TRUE KING" ending: your Tower crown is saved, one of Snake, Eagle or Stag unlocks (until all three are out), and MAJIC joins the roster. Then your fighter's own four-part backstory plays, followed by the epilogue and the tower's history.
- The old "? ? ?" secret tower (which needed all 11 crowns) is retired from the menu, since MAJIC is now part of every climb. Playing the Tower as MAJIC still ends at the Elephant.
- **Crowning:** on the champion screen, your fighter stands in their fighting stance and the crown floats down and settles on their head, following it as they breathe. Each fighter's head position is set in `CROWN_AT` in `game.js` (all 15 checked).

## Web build 6.1: New select cards for Snow Leopard, Snake, Stag and Eagle
- Cut from J. Hardy's new card sheet (`docs/sprite-sheets/select-cards/`): each fighter roars at the camera, framed head to waist in the glowing gold frame over the jungle, like the original roster. Belt-band and cloth colors are shifted to match each fighter's sprite sheet: red for Snake and Stag, blue for Eagle. The Snow Leopard's purple already matched. Tool: `docs/art-tools/recolor_select_cards.py`.

## Web build 6.2: New MAJIC select card
- MAJIC's select card is now J. Hardy's hybrid card art (lion crown and mane, elephant tusks, serpents, wings, snow-leopard fur, tiger stripes, gold lion buckle), framed head to buckle in the gold frame over the jungle like the rest of the roster, with a little space above the crown. Source: `docs/sprite-sheets/majic/majic-select-card.png`.

## Web build 6.4: MAJIC revamped
- MAJIC is rebuilt from J. Hardy's two new sheets (`docs/sprite-sheets/majic/majic-v4-sheet.png` and `majic-v4-frost.png`), now matching his select card: wings, serpents, lion crown, snow-leopard fur, red sash. Frames are about 3x sharper than before.
- Moves: Heavy Claw (quick attack), Titan Slam (heavy), Pounce (special), **Frost Strike** (Shadow, ending in the ice wave), and an Ultra chaining Frost Aura, Titan Roar and Titan Slam into Ice Blast and Ice Pillars. Hit, knockdown and recovery come from his frost sheet, and victory is the Titan Roar. Block and jump are built from his own frames. Tool: `docs/art-tools/make_majic_v4.py` (+ `majic_v4_cleanup.py`).
- Height set to 385 units (about 1.5x the Lion, taller than the Elephant), so his crown stays under the health bars; reach, power and stats are unchanged.

## Web build 6.5: MAJIC's speech; hardest fight in the game
- After you defeat MAJIC, he gives a speech before the crowning: kneeling in the shadows, deep and slow, one line every 2.6 seconds (about 45 seconds), with the winner's name filled in, ending on "All hail… the King of the Jungle." Continue appears after the last line. Text: `forgotten.majicSpeech` in `game/js/story.js` (`[FIGHTER]` is replaced with the winner's name).
- MAJIC is tougher: 3 health bars (50% more health), defense 14 (21% less damage taken), and in the surprise fight the CPU plays above the normal maximum difficulty.

## Web build 6.6: Secret "Titan's Bane"
- Hidden code during any fight against MAJIC: **BLOCK, BLOCK, JUMP, JUMP, ATTACK** within 2.5 seconds (works on keyboard, touch and controller). It knocks one health bar off MAJIC and the player's hits do 50% more damage to him for the rest of that fight. It's announced with a "TITAN'S BANE · MAJIC IS WEAKENED" banner and works once per fight.

## Web build 6.7: MAJIC towers over the select screen
- MAJIC's select tile shows him cut out and larger than the other fighters, waist-up like the rest, with his crown breaking out over the top of the card and a gold glow around the tile. He's trimmed on the left so he doesn't cover the neighbouring card. Art: `assets/characters/portraits/majic-popout.webp`.

## Web build 6.8: Roaring Elephant card
- The Elephant's select card now shows him trumpeting with his mouth open like the rest of the roster, recolored to his original black-and-gold armor and warmed to match the other cards. Source: `docs/sprite-sheets/select-cards/elephant-roar.png`.


## Version 1.7 (web build 17.1): keeping new players locked in
Based on research into what keeps fighting-game players engaged (fast start, one-tap play, a visible next goal).
- **Faster first load on phones:** the title screen now downloads about 4–5 MB instead of about 16 MB. Fighter frames load one animation at a time, only when drawn; phones skip the old low-detail sheets they never used; arena paintings and effect images load only when a fight needs them; each fighter's core moves load first and the rest stream in during the fight.
- **First visit goes straight into a fight:** a brand-new player's first tap starts a guided Lion vs Wolf fight in the Jungle Temple with the existing tutorial coaching. Returning players land on the menu as before.
- **NEXT UP box on the results screen:** shows how many wins are left in the Tower, how many Jungle Coins until the next aura (or that you can afford it), and the daily first-win bonus.
- **Analytics ready (off for now):** `game/js/track.js` sends title view, start tap, menu picks, first/second fight started, fight finished, and Tower cleared events to Google Analytics once a Measurement ID (G-…) is pasted into it. A one-line notice appears on the cover when it's on. Add `?trackdebug` to the address to see events in the browser console.

## Version 1.8 (2026-12-04): Zo's Barber Shop
- New arena: **Zo's Barber Shop** (8th fight arena, before Majic's Lair). Shows in stage select, Random and Tower rotation. Music reuses the Cae's Corner track for now.
- Hidden: win a **VS CPU** match in Zo's Barber Shop and Zo the barber appears and gives your fighter a fresh cut (clippers, falling clippings, "FRESH CUT" shine). The first time shows "SECRET FOUND · ZO THE BARBER".
- Zo appears nowhere else (not on the cover, select screen or arena art).
- Art: `game/assets/arenas/zos-barbershop*.webp`, `game/assets/ui/zo.webp`; originals in `docs/arena-originals/` and `docs/references/zo/`.
- **1.8.1:** the haircut now shows a painted scene of the winning fighter in Zo's chair with Zo cutting (one Kling still per fighter, all 16, in `game/assets/ui/haircut/`). The cut-out version stays as a backup if a picture fails to load. Kling job IDs: `docs/zo-kling-jobs.txt`.
- **1.9:** the haircut can play a 5-second moving clip (Zo working the clippers) from `game/assets/ui/haircut/<id>.mp4`, listed in `ZO_CLIPS` in game.js. Fighters without a clip show the painted still. Clip so far: Lion.

## Version 2.0 (2026-12-04): Zo's Razor finisher + moving haircuts
- **Razor finisher:** a final KO in Zo's Barber Shop (any offline mode) ends with Zo's gold straight razor dropping in. The winner backs up to grab it, walks back and slashes the beaten fighter ("RAZOR FINISH · LINED UP AT ZO'S"). It replaces that fighter's normal finisher in this arena. Blood follows the BLOOD setting.
- **Moving haircuts for all 16 fighters:** 5-second Kling clips in `game/assets/ui/haircut/<id>.mp4`, under 1 MB each. The painted stills stay as the backup.
- **Clipper buzz** plays the whole time the haircut is on screen, through the game's own audio so it works on iPhone. The clip's own sound plays too.
- **2.0.1:** took the sound out of all 16 haircut clips, because Kling had added mumbled nonsense voices. The game's clipper buzz is now the only haircut sound. Code for finisher clips (`ZO_FIN`, `assets/ui/finisher/<id>.mp4`) is in place but turned off until the clips are approved.
- **2.0.2:** new clipper sound for the haircut (`audio/sfx/clippers.mp3`, made in code with a motor hum, blade chatter and cutting crunch, looped). The haircut clips' own sound is back on. The chair-toss + gold-shears finisher clip for the Lion (`assets/ui/finisher/lion.mp4`) and its gold X slash ending are built but stay off (`ZO_FIN` is empty) until approved.

## Version 2.1 (2026-12-04): Shear Finish for all 16 fighters
- A final KO in Zo's Barber Shop (offline modes) now plays the winner's own finisher clip (`game/assets/ui/finisher/<id>.mp4`, about 10 s): the winner throws the empty barber chair into the barber pole, twirls the gold shears, charges the screen, and gold lights up the screen to the end. Then, on a VS CPU win, the haircut plays.
- Every clip is in the same arena. Each fighter's start frame copies the Lion's layout, and each scissors part continues from the last frame of that fighter's chair throw.
- Both fighters' finisher clips start downloading when the match begins. If a clip can't play, the game skips straight to the results or haircut, and the razor move stays as the backup for any fighter without a clip.
- Kling job IDs for everything are in `docs/zo-kling-jobs.txt`.
- **2.1.1:** fixed the double-faced portrait on the right side of Zo's Barber Shop's back wall. It's now a mirrored copy of the clean left portrait. The original art is kept as `docs/arena-originals/8-zos-barbershop.png`, the fix as `8-zos-barbershop-fixed.png`.

## Version 2.2 (2026-12-04): smoother on low-end phones
- A player's phone showed 17 FPS with freezes up to 317 ms, already on the LOW graphics tier with resolution cut to 50%. The cause is fighter art memory: about 300 MB per fighter even with the phone art.
- New extra-light art (`assets/characters/<id>/frames-lo/`): every phone-art sheet at half size. It's used only on the LOW tier, which draws at about half resolution anyway, so it looks the same on screen. Memory per fighter drops about 4× (all 16 fighters: about 6 GB down to 1.5 GB) and downloads drop from 296 MB to 108 MB.
- The `?fps=1` readout now shows `art XLIGHT` when this art is in use (`build 22.2`).

## Version 2.3 (2026-12-04): more phone smoothness
- After 2.2 the phone's worst freezes improved (317 → 133 ms), but frame rate stayed around 15 FPS even with the lightest art at 50% resolution, so the per-frame cost wasn't the fighters.
- During fights: the blurred arena backdrop (fully hidden behind the fight) is turned off, and the 13 touch buttons no longer blur what's behind them, which Android had to redo every frame. The buttons use a darker solid background instead.
- The game canvas's on-screen size is measured on resize or rotate and twice a second, instead of every frame, which used to force a full page layout each frame.
- Health bars, meters and life pips only update the page when their value changes.

### Version 2.4
- Special-move effect images (ice, fire, snow, spirit animals, etc.) are decoded ahead of time a couple per frame at fight start, so the first big special no longer stutters.
- Auto graphics no longer changes sharpness in the middle of the action; changes wait for a break (round intro / KO / pause).

### Version 2.5
- "Finish him!" now plays only when the loser's last bar is nearly empty (8% or less). Before, it played on entering DANGER (22%), with plenty of fight left. The red DANGER text and Ultra Combo window are unchanged.

### Version 2.6
- Phones (sideways): PAUSE moved to the bottom middle so it no longer covers the center banners or ROUND label.
- Phones: the small name tags under the fighters are hidden (names are already in the top bar); they were colliding with the touch buttons.
- DANGER warning shows again if a fighter recovers health and drops back into danger.
- Zo's Barber Shop: the finisher video now downloads only when someone reaches their last bar, and only the likely winner's clip (saves ~5 MB of phone data per fight).
- Git remote updated to the renamed repo (carzeea/King-of-the-Jungle).

### Version 2.7
- Both fighters' move animations are now pre-decoded off the main thread at fight start (not just the basic moves), so the first time a special plays it doesn't hitch.
- LOW graphics: leaf effects (Stag leafstorm/leafburst, grass bursts) use about half as many leaves.
