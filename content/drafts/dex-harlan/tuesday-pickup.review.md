# Review: Tuesday Pickup (Dex Harlan), round 1

| Criterion | Score |
|---|---|
| Hook | 9 |
| Chills / tension | 8.5 |
| Threat logic (facts before choices) | 7.5 |
| Pivotal choices | 5.5 |
| Endings | 8 |
| Chat realism | 6.5 |
| Natural American English | 9 |
| Author style (timer, tactics, real mechanics) | 9 |
| Rule 8 (16+) | 8 |
| Rule 15 (variety) | 7 |
| Phone tricks | 8 |
| **Overall** | **7: REVISE** |

This is pure Dex: a hard clock (5:40, early at 5:33), real machinery (front-load forks, gravity locks, the hopper camera), and rules stated before the forks that use them. The lock bar is set up in P1 `start` 15 before C1. The gravity lock, the outside lever and the hopper screen come in P2 `start` 7–9, before C2. The good ending turns on the hopper-screen rule, and its chill ("last month there was a rug in his hopper... route 9. he packed it") follows from the method. "Quiet Now" pays off the outside lever planted in `start` 7. The new reader role works: the landlord is the eyes on camera 1 and camera 3, and he knows the bins and the hauler. Messages are short and broken in the danger beats. Choice texts all read as Mercer's own messages. Names grep clean, and build `--check` passes.

Two problems: the structure is thinner than every other two-part story in the catalog, and the realism Dex sells on has some holes.

## Structure: is 1 choice / 2 endings in Part 1 acceptable? No.

All five two-part interactive stories in `content/stories/en` use the same shape:

| Story | Part 1 | Part 2 | Choices per full read |
|---|---|---|---|
| Held Momentarily | 2 choices/path, 4 endings | 3/path, 4 endings | 5 |
| Half the Rent | 2, 4 | 3, 4 | 5 |
| Tell the Bees | 2, 4 | 3, 4 | 5 |
| No Shade | 2, 4 | 3, 4 | 5 |
| Tonic | 2, 4 | 3, 4 | 5 |
| **Tuesday Pickup** | **1, 2** | **2, 4** | **3** |

It technically meets REVIEW_RULES rule 1 (3 choices, 4 final endings), but it gives the reader the least choice of any story in the catalog. Worse, the one P1 choice is not pivotal: `hide` 9–10 and `fence` 10–11 are word-for-word the same, so both titles lead to the same bin, the same rug and the same line. STORY_NOTES ("Bad: a choice after which both branches end the same way") calls this out by name.

**Recommendation (required): Part 1 to 2 choices / 4 endings. Part 2 stays at 2 choices for now (3 is a should-fix).** Paths are 27–28 today, so there's room for about 8 more messages.

- **`hide` gets a choice before the buzz.** After "Now he's right next to your bin" (`hide` 3), Noemi writes "he's lifting the lid edge. what do I do". Two options:
  - "Phone face down. Don't text me back. Don't breathe." The new ending, **Not on Silent**: his own follow-up text ("Still there?") is what buzzes. The reader learns his own message cost her, which is crueler than today's version, where the reader had no choice.
  - "I'm hitting the siren on the bakery alarm from my app. He'll think somebody's coming." (Plant once in `start`: "the alarm app's on the same phone as the cameras".) Ending **Front Door**: the siren whoops, he freezes, nobody comes. He's in a hurry now, so he bars the lid and shoves the rug in fast.
- **`fence` gets a choice after "He sees you. He's running."**
  - "Over the top and down in the ditch. Lie flat." The ending **Six Feet** stays as written: he gets her ankle on the fence.
  - "Double back along the bins to the front lot. The road." Ending **Lit Sign**: the van cuts her off under the nail-salon sign on camera 1. He has her in seconds, and the reader *watched* it.
- All four must still end with her barred in the same bin with the rug ("mercer the rug just moved"), so P2 reads after each one. But each ending needs one different fact before that line (her phone silenced or not, a head injury, he's rushed, Mercer saw his face on camera 1). Then the choice has cost something.

**Part 2 to 3 choices (should-fix, for parity with the catalog).** Today's C2 (free vs noise) is a new decision, which is good. But both C3s are again "quiet or loud" (`noise`: "Go quiet" vs "Keep banging"), which repeats C2 and echoes C1 (hide vs run). The missing third choice could be **Mercer's own action**, which also fixes MUST-FIX 1. Around 5:25 Mercer writes "I can get off at the Route 9 exit and come in the back way past the truck lot, or stay on and come to the front where the cops will pull in." It's the reader's call where Mercer shows up, and it changes who sees what at the dump. Watch the length: P2 is at 32, so a third choice adds about 7, for about 39.

**Part 2 reads correctly after both P1 endings**: `start` 1 "it's a woman. she's alive" follows "the rug just moved" on either route, and in both she has her phone in the same bin. Keep that true after the restructure. Nice optional touch for both routes: P2 `start` 3 or 4 "phone's on silent now".

## MUST-FIX

1. **Mercer never calls 911, though he's watching the crime live.** He sees the man walk up the row (P1 `start` 12) and drag the rug to her bin (`hide` 8 / `fence` 9), and he watches the van idle (P2 `start` 13). He calls the hauler (P2 `start` 3) but not the police. A property owner with live video of an abduction calls 911 first. Add it in P1 `start` (after Noemi's 911 line): "Calling them back from the truck with the camera feed." Then use it in P2 `start` 3: "911 has my cameras. They're pulling a county car off the pileup. Twenty minutes."
2. **Police take 50 minutes to answer an in-progress abduction in a town.** A 4:52 call about a body in a rug gets the nearest unit from any agency, pileup or not. It's also a repeated crutch: No Shade already has "she's at a rollover on the highway", and Sitting Up (in draft) has a lone deputy across the county. Make the delay *specific* and fair. A whisper with no address: the dispatcher sends a car to "the bakery on Larkspur". It rolls through the **front** lot at 5:05, sees nothing and leaves, and Mercer watches it go on the front camera. That's realistic and much scarier, and it leaves the real response for the endings.
3. **Why does she still have her phone?** On `hide` he *heard it buzz* and knows she's been texting or calling someone, and he still bars her in with it. On `fence` the text itself admits "he never looked for my phone". The whole story stands on that phone. Give one reason: it's in her apron bib or her bra; it went down under the flattened boxes when he threw her in and he wasn't going to climb in after it; or he doesn't care, because in forty minutes it's in a packer truck ("he said keep it, it's going where you're going"). That last one is the most Dex, and it's chilling.
4. **A rolled rug with a woman in it does not go through "a crack".** `hide` 9 / `fence` 10: "lid's up a crack. he's shoving it in on top of me". He has to lift the bar and open the lid, and that's her moment to fight or scream. Write it out briefly: "bar's up. lid's open. he dropped it on me. I can't move under it. lid down. clank again". The weight pins her, which also makes her silence believable.
5. **"HELP. HELP" and the neighbor accepts "raccoons".** `noise` 1 vs 3–5. Nobody hears a woman yelling "help" and buys raccoons. Plant before C2 that words don't carry: steel bin, a rug, boxes ("it's steel. out there it's just banging"). Then `noise` 1: "banging. both fists. screaming into the rug, it all just comes out as noise". Now "shut up" and "raccoons" are believable.
6. **"Quiet Now": the man has no reason to open the bin.** If they've gone quiet ("let him think you passed out"), his plan is working, so why open the lid and move them to the van with the truck already coming? The line "the truck's early, ladies" doesn't explain it. Tie it to the `noise` route's own cause: the balcony neighbor is now *watching* the bin ("the balcony light's still on. somebody's standing up there"). The man can't let a witness see the dump of a bin that was screaming, and silence means they can't fight. So: "somebody's watching from up there, ladies. we'll take the van." Plant the watcher in `noise` 5–6 (before C3).
7. **"Held On": she gets out of a bin that re-locks.** By the story's rule, the gravity bar swings shut again when the bin comes back down. `held` 5 "I'm on the ground. I let go when it came back down" doesn't show how she got out. Pick one: she dropped out of the open lid onto the cab roof and slid off ("I fell out over the cab. I'm on the ground"), or she clung on and climbed out before the bar dropped. Also: the pallets sat on the lid, so when the bin tips they slide into the hopper *first*, not "on top of her". The easiest fix is that the shaken bin's own load (bags, the rug) lands on her, and the screen shows "only bags".

## SHOULD-FIX

1. **The buzz that gives her away is a repeat.** Roof Access ("that buzzed on the metal. phone's on silent now") and Cut-In ("DON'T call. it buzzed. he'll hear that") already use it. The P1 restructure above turns it into the reader's choice, which makes it the story's own beat.
2. **P1 `start` 8–9.** "he stopped and looked right at me", then she *called* 911 and whispered while he walked toward her? Use "he stopped and looked this way" and "I texted 911", which is real in most Ohio counties and fits "I can't talk" (`start` 11).
3. **The cardboard bin goes to the garbage truck?** In real life a cardboard/recycling bin is picked up by a different truck, often on a different day. Make it the bakery's trash bin ("ours is half empty, it's all flour sacks"), or add one line that the hauler takes trash and cardboard on Tuesdays.
4. **Mercer is up at 4:50 at his daughter's.** One line: "I'm up with the baby" (P1 `start` 2), or he's an early riser.
5. **Pallets on the lid would make the driver stop** (a driver doesn't lift a bin with loose pallets on top). If they stay, have the man take them off when the truck's lights show up ("he's pulling the pallets off. putting them back by the fence"). That's another nice beat of him making everything look normal.
6. **"Held On" 7: "I'm out of the truck"**: Mercer's pickup vs the garbage truck. Use "I'm out of my pickup".
7. **The man doesn't care about the cameras that are the story's premise** (the P1 prologue says they went up because of mattress dumping). Give him a hood, or have Mercer say "he's got his hood up, I can't see a face". That covers why the cameras alone don't solve it.
8. **Ending title "Hopper Camera"** is a technical label. **Something Alive** (Mercer's own words from the C3 option, "Give that screen something alive to see") pays it off.
9. **Violence (rule 8).** Two of four endings imply a live person going under the blade (Held On: Yolanda; Small Talk: both women). It's done through implication ("the blade's moving", silence 8), so it's acceptable at 16+. Don't add any sound or detail beyond what's there, and keep "Small Talk" ending on "Noemi?".
10. **"Brannock"** is a registered brand (the Brannock Device shoe-sizer). Rename the hauler with an invented name, e.g. "Pruett Disposal". "Route 9": Ohio has a real State Route 9. Use a made-up local road instead, e.g. "the plaza out on Cutler Road".
11. **Mercer knows the hopper-camera routine.** Add half a line: "I've watched him do it from my office window for six years" (P2 `start` 9).

## Paths and tricks
- P1 paths 27/28 (about 36 after the restructure), P2 paths 32 (about 39 with a third choice). All 40 or under.
- Tricks: P1 `knock 2` (hide), `silence 6` (fence); P2 `deleted 3` (every path), `silence 8` (Small Talk). Every path of every part has at least 1, 4 in total, so OK. If you add a P1 alarm siren, don't add a fifth trick for it.
- The deleted message in P2 `start` 11 (63 characters) is one of the best uses of the trick in the catalog. Keep it.

The restructure of Part 1 plus MUST-FIX 1–7 is a real rewrite of about 15 messages, not a polish. The engine is excellent, and after that pass I'd expect 8.5+.

## Round 2 (fresh critic, 2026-12-19)

Reread all 4 Part 1 paths and all 4 Part 2 paths, and checked that Part 2 reads right after each Part 1 ending. Build `--check` is clean. Part 1: 2 choices on every path, 4 titled endings, paths 31–33. Part 2: 2 choices on every path, 4 endings, every path 34. Tricks: P1 knock 1 (start, every P1 path), knock 2 (Not on Silent), silence 6 (Six Feet); P2 deleted 3 (start, every P2 path), silence 8 (Small Talk). 5 in total, at the limit; every path of every part has at least 1.

### Structure (round-1 required change)
Resolved. Part 1 is now `start` → hide / fence → four endings that really differ: **Not on Silent** (the reader's own relieved "Still there?" buzzes after he seems to walk away), **False Alarm** (the remote siren works for thirty seconds, then he knows nobody's coming and is rushed), **Six Feet** (ankle at the top of the fence, head on the post), **Lit Sign** (the reader watches the grab on camera 1 and saves his face, and it changes nothing tonight). Each has its own cost and its own reason she still has the phone, and all four land on the same situation and the same last line, so Part 2's "it's a woman. she's alive" follows every one. Part 2's first choice (free her quietly vs scream anyway) is a new decision, not hide/run again.

### Round-1 must-fixes
1. **No 911 from Mercer:** resolved. Her text to 911 bounces (no text-to-911 in this county) and she can't speak, so Mercer calls from his truck (P1 start #10–12).
2. **50-minute police:** resolved, and specific now. A deputy is pulled off the pileup, reaches the front lot at 5:06, spotlights the bakery windows and leaves when a trooper calls for help; Mercer watches it on camera 1 and told them "the back row. Twice." The next car arrives at the end of Something Alive.
3. **Why she still has her phone:** resolved per ending (he doesn't care / no time to dig / never patted her down / looked and dropped it in).
4. **Rug through "a crack":** resolved. Bar up, lid open, it's dropped on her and pins her, lid down, clank.
5. **"HELP" vs "raccoons":** resolved. Planted before C2 ("From out here, yelling is just banging"), and `noise` #1 is screaming into the rug.
6. **Why he opens the bin in Quiet Now:** resolved. The balcony neighbor stays at the rail watching the bin (planted in `noise` before C3); he won't let a witness watch a bin that was screaming go into the truck, and silence means they can't fight: "your friend upstairs is still watching, ladies. we'll take the van."
7. **Held On exit and the pallets:** resolved. He takes the pallets off when the truck's lights show; the bags and the rug bury Yolanda, so the screen shows bags; Noemi falls off the side onto the step when the bin comes back down.

Should-fixes taken: hood up (cameras don't solve it); "I'm up with the baby"; the bakery's own trash bin (flour sacks), not a cardboard bin; "stopped and looked this way"; "my pickup"; **Something Alive** replaces "Hopper Camera"; Brannock → **Ottoway Hauling**, Route 9 → **Haskin Road**; Mercer has watched the driver check the screen. Notes and the avoid-list line are updated.

### New problems / still open
- **Part 2 is still 2 choices per path** (4 decisive choices per full read; the other two-part stories have 5). Round 1 listed this as a should-fix, not a must. Part 2 now plays fairly, but the `noise` C3 (quiet vs loud) still rhymes with C2.
- "Still there?" in Not on Silent is a reader-side message the reader didn't pick. It's the right human reflex (he'd just seen the man walk away), and it's the point of the ending, but some readers will feel the game spoke for them.
- The police delay is two pieces of bad luck on one pileup (all units there, then an officer-needs-help call). It's believable at 5 a.m. in a small county, but don't add a third.
- Lit Sign: Mercer has saved the man's face, and the man doesn't seem to care about camera 1. That reads as arrogance or haste. Fine, but it's the thinnest motive in Part 1.
- The convergence beat ("bar's up. lid's open… dropped it on me… clank again") is nearly word-for-word in all four Part 1 endings. That's intentional, so Part 2 reads after any of them, but it shows if you replay.

**Score: 8.5 / 10: PASS.** The rewrite fixed what made it a 7: Part 1's choices now matter, and the realism holes Dex sells on (911, police timing, the phone, the rug, raccoons, the lever) are closed. A third choice in Part 2 is the one upgrade I'd still want before the independent critic.
