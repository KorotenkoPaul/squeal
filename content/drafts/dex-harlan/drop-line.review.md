# Drop Line: critic review, round 1 (2026-12-19)

**Score: 6.6 / 10. REVISE** (pass is 8.5). The engine is the best piece of physical thinking Dex has turned in. A balloon that steers only by height, a truck that beats it to any field, weight off makes it jump, a line that lets the ground walk it down: four rules, all stated in `start`, and every ending comes out of one of them. The trouble is the threat it's aimed at. An abused wife running from her husband is the avoid-list's "controlling partners" in thriller clothes, and it brings Seventy-Six's farmhouse husband with it. On top of that, the good ending's escape breaks rule 4, dispatch leaks a domestic-violence file to a stranger, the pilot types paragraphs at 40 ft, and the Drop Line ending can be undone with a knife or the parachute valve.

I read all 11 nodes and all 8 paths. `build.py --check` passes. Path lengths, taps included: 36 / 37 / 37 / 37 / 36 / 38 / 38 / 37, all ≤ 40, so there's room for 2–4 lines per path. 3 choices on every path, 4 endings, one good one (Touch and Go). Weight Off is close to a second good one. Phone tricks: missed call in `start` (all paths), knock in `touch` and `landed`, silence in `dead_weight` and `drop_line`. That's 5 in total, at the limit, and every path has at least 1. Names (Rowan, Otis, Vera, Hagen, Gunderson, Bluestem, Ardell) aren't used anywhere in `content/stories/en`.

| Item | Score | Note |
|---|---|---|
| Hook | 8.5 | A friendly photo offer, then "hang on. somebody's running in the field under us" at #6. Fast, and the rules come before the danger. |
| Chills | 7 | "he stopped and looked right up at us… at BLUESTEM and my number" and "he's saying my number" are good. "he's walking us across the field like a kite" is the best image. |
| Threat logic | 6 | The balloon rules are excellent. The villain's motive and his reach have holes (must-fix 1, 2, 4, 6). |
| Pivotal choices | 8 | Every option has a reason and a cost. That's rare, and it's stated in the text, not only in the notes. |
| Endings | 6.5 | Four different outcomes. Touch and Go's escape contradicts rule 4, and Drop Line has an obvious exit (must-fix 4, 7). |
| Chat realism | 6 | Why she texts is well set up. Then she writes 30-word option menus during a touch-and-go (must-fix 5). |
| American English | 8.5 | "section roads", "stubble", "kisses the dirt", "like it's Sunday". |
| Author style | 8.5 | A timer, tactics, a price on every choice. This is Dex. |
| Rules 8/9 | 7.5 | No gore, no kids, no romance. The domestic-violence frame is the problem (below). |
| Rule 15 (variety) | 5 | A new place and a new reader. But the threat is a husband after his wife at a farmhouse, again. |

## The checks you asked for

**1. Wife fleeing her husband: violation or acceptable as a chase thriller? It's a violation. Reshape the threat.**
- The avoid-list bans "controlling partners" because the catalog already leans on them: Seventy-Six (a husband poisons his wife in a farmhouse), Birdie (the fiancé reads her messages, his ex "fell down the stairs"), and Grounded and Pink Boots (family who hold on to their own). The ban is about the *threat*, not about who the hero is. Moving the partner onto a third party doesn't change what the reader is afraid of: a husband taking back a wife who got away.
- The draft writes that trope in full. "Deputies have been out there twice this year" (`start` #11). "my wife's not well, she does this" (`landed` #5). "she's watched my balloon go over every morning this week, waiting for one to come down low" (`touch_and_go` #5), which describes a woman who's been held for weeks. That's controlling-partner horror, not a chase.
- Rule 15: the Kansas white farmhouse plus husband plus wife puts it right next to Seventy-Six on the shelf.
- There's a tone and rating reason too. REVIEW_RULES rule 8 doesn't ban domestic violence, but using it as the *setup for a fun aerial rescue*, with an ending (Drop Line) where the husband drags the rescuers back to the house, is the kind of thing a reviewer or parent flags as trivializing. It won't cause a refusal by itself, but it raises the rating risk for no gain.
- **Proposed reshape (keeps every balloon rule and almost every line): she's a witness, not a wife.** Vera is a **crop-insurance adjuster** (invented firm) who drove out at 6:30 to walk a hail claim before the heat. Nobody answered at the house, so she looked in the shed and saw what the man's been hiding: the farm's owner, his uncle, who "moved to Wichita in June", or the missing hired man's pickup under a tarp (pick one, keep it off-screen). He took her phone, her keys and her boots and locked her in. She got out the back. That's why she's barefoot and has no phone, and why the balloon is her only chance.
  - **Why he keeps coming with witnesses overhead** (the draft never answers this): from 200 ft, the Gundersons and Otis saw a man chase a woman across a field. That's an argument he can explain away. Only she saw what's in the shed. If he has her before the deputy does, it's his word against an empty field. That gives him a hard reason to take risks that a rage-only husband doesn't have.
  - **His lie at the rail** becomes "Morning, folks. Caught her going through my sheds. I'm holding her for the sheriff." Now the Gundersons *hesitate* (Mr G half believes him). It's a better beat than "she's not well": it's a real doubt, and it isn't Tuesday Pickup's "raccoons".
  - **Dispatch** (`start` #11) no longer has to leak a file: "Dispatch says that's the Hagen place. Nobody's supposed to be living out there since spring." It's colder and it's a fact a dispatcher would say.
  - **Touch and Go #5** becomes: "she says she came out for the hail claim. she says she looked in the shed. she won't say what was in it." The fairground-trailer chill in #6 still works: he crews at Balloon Days every year and he knows her trailer.
  - **The name:** Rowan can't know "Vera" from the air. Either Vera screams it ("my name's Vera, I'm from Plainsway Crop") or the shout in `shout` #1 drops it: "HE'S ON THE BRIDGE. RUN NORTH TO ME".
  - Avoid two other reshapes I considered. A festival-goer snatched from the rally campground at night reads as abduction with a sexual motive (rule 8). And a stolen-equipment shed makes Dex's third theft story in a row.

**2. Is steering by height plausible? Mostly yes, with three physics errors.**
- Wind shear at dawn (light surface wind one way, a stronger flow above in another direction), "you can't stop or turn back", 4 mph low and 15 mph at 1500 ft, the drop line and the ground crew walking it down, weight out → the balloon leaps, and the envelope temperature red line: all of that is real ballooning, and it's explained in two messages.
- Error 1, `dead_weight` #4: "can't come down fast with 5". It's the opposite: more weight makes a balloon fall *faster*. The real reason she can't just "go back down" is that venting at 30 ft with five aboard isn't a descent, it's a fall. Write: "if I vent now with 5 in here we don't land, we drop".
- Error 2, `touch_and_go` #3: "the only road east is gravel. he can't keep up on that". Kansas section roads *are* gravel, and a flatbed does 40 on them. Rule 4 ("he can drive these section roads a lot faster than I can fly") says he can follow. See must-fix 4.
- Error 3, `drop_line`: one barefoot woman pulling down a balloon with three aboard and "burner stays hot" (`shout` #5). A crew can walk a balloon down only when the pilot keeps it near neutral. Write: "I'll hold it just barely light". It also sets up the real fix for the Drop Line ending (must-fix 7).
- Unused, and worth using: **a balloon answers the burner 15–20 seconds late.** That's the most famous fact about flying one, and it's the scariest clock you could have. Plant it in `start` #4 ("and it answers the burner 15 seconds late, so you think ahead") and the ending writes itself.

**3. Can a pilot text while flying? In level flight between burns, yes. During a touch-and-go, no.**
- Ride pilots do use their phones in the air to talk to their chase crew, and "burner every 20 sec, I need my hands and my ears" is a good reason not to call. (Strictly speaking, the FCC rule on airborne cell phones names balloons. Nobody will notice, but one line of Rowan's would make it true to life: "not supposed to have this on up here.")
- But while she's coming down to touch, lifting at 40 ft toward 60 ft trees, or with a man on her rail, both her hands are on the blast valve and the parachute line. `touch` #6, `landed` #5 and `shout` #5–6 are 25–35-word messages laying out two options. That breaks the STORY_NOTES rule (short fragments in danger) and her own `start` #10. See must-fix 5.

## MUST-FIX

1. **Reshape the threat** (above). Wife and husband → a witness and a man with something in the shed. Rewrite `start` #11, `landed` #5, `touch_and_go` #5, `shout` #1, and the description's last line if needed ("Behind her comes a man, and then his truck" still works).

2. **Dispatch doesn't tell a caller about prior DV calls or the victim's first name** (`start` #11). With the reshape this goes away. Without it, it's a who-knows-what hole, and Rowan shouts a name (`shout` #1) she could only have from that leak.

3. **Otis can't read a plate from a mile away** (`overhead` #3: "His plate, his face"). He's "on the gravel road south of you", and the bridge on 14 is "a mile north of you" (`start` #10). Even a long lens won't do that through morning haze. Either Otis drives closer (and dispatch tells him to stay in the car, which also answers "why doesn't he drive over and help?"), or #3 becomes "I'm getting all of it. The truck, him on the bridge."

4. **Touch and Go's escape breaks rule 4.** Change `touch_and_go` #3 so the high wind takes them *where he can't follow, or toward help*: "1500. the east wind's got us at 15. east is the river, no bridge for 9 miles. he can't follow us over that", or "east is where the deputy's coming from. we're closing the gap at 15 mph and he'd have to drive right into him". The second is better: it explains why landing "by the highway" is safe and why rule 4 doesn't matter there (the deputy is already waiting).

5. **No paragraph texts in the danger nodes.** `start` #10 sets up "I can thumb texts between burns". Then hold it:
   - Recommended: from `descend` / `overhead` on, **Mrs G types for her**. One line: "Mrs G has my phone. I talk, she types. I need both hands." That's realistic, it covers every node, and it explains why the long option messages exist. Keep Rowan's lowercase and fragments (Mrs G is typing exactly what she says).
   - Or cut every danger message to one short clause and move the options into Otis's mouth as questions.

6. **The clocks don't add up at the end.** Deputy: 20 min (`start` #11) → 18 (`descend` #3) → 17 (`overhead` #3) → 12 (`pace` #3). In `weight_off` #5 Otis says "I see lights on 14. He's coming", only 2–3 minutes after "18 minutes" on the `descend → landed` route and 1–2 minutes after "12" on the `pace` route. Make it "Deputy's 14 out. Your crew's at the field gate", or have Otis see the *crew* truck. ("He's coming" is also ambiguous: Hagen is lying in the stubble.)

7. **The Drop Line ending has an obvious way out.** A balloon pilot carries a knife for exactly this kind of tangle, and she has a parachute valve that can collapse the envelope on top of him. "it's tied off under the basket floor. I'd need a minute" while he walks them across a field and ties up takes a minute anyway. And what does he want with a tethered balloon? Vera got away. Fix it with the heat lag (check 2): *he* pulls them down hand over hand, faster than the burner can answer. "he's got the line. he's pulling us down. 40. 30. burner's full open and it won't answer for 15 seconds. he's faster than that" → Otis "Cut it!" → silence → "knife's in the crew bag. the crew's 3 miles back". Keep "walking us like a kite" if you like it, but end at the rail, not on a tow back to the house.

8. **Hopping the trees puts a creek between them and him** (`touch` #6 → `dead_weight`). A truck can't drive through a cottonwood creek. Either "it's a dry creek, he drives straight through it" (one clause in `touch` #5), or the bridge is right there. Otherwise the option the ending punishes was actually the safe one.

9. **`dead_weight` is route-neutral, but it skips how he "got to us".** On the `touch` route they'd landed past the trees. The reader needs one clause: "he was waiting past the trees. both hands on the rail before we were light". Make #1 cover both routes: "he got to us before we were light. both hands on the rail".

## SHOULD-FIX

1. **Rowan's crew has a radio.** Ride pilots talk to their chase crew in the air. One line: "crew's on the radio, 3 miles back, coming" (`start` #15). Otherwise "why didn't she radio her crew to call 911?" is the first question a reader with any aviation sense will ask.
2. **Weight Off: the empty balloon is the bigger emergency.** An unmanned hot balloon drifting over a county with a lit pilot light is a real danger, and an 11-year pilot would think of that before her phone number. Add half a line: "pilot light lit. it'll come down somewhere when it cools. please god not on a house". And the payoff "he's saying my number" repeats a fact from `start` #12 (he already read it). Make the last beat new: "he's saying my number. and the registration plate on the basket, out loud, like he's memorizing it". Or tie it to the reshape: he knows she saw what Vera saw.
3. **`landed` #3 "burner wide open"** and the reader's "Leave him holding a hot balloon": if the burner is latched open when everybody bails, that's an overheated envelope with nobody aboard. Say she slams it shut as she goes, or keep it as a deliberate risk.
4. **Highway 9 is a real Kansas highway** (K-9). The notes say it's invented. Rename it: "the state highway" or "Highway 31B". Check "Bluestem" against real Kansas ride companies before it ships. It's a common word, so it's low risk, but this is the one brand name the plot rides on.
5. **`shout` #5–6 repeat each other** ("I can drop her the line… or I come all the way down… / the line's slower but…"). Merge them into one message. That frees a line for must-fix 9 or 5.
6. **Otis's part.** He's a good new reader and the photo is a natural way in. Give him one beat of his own skin in the game (dispatch tells him to stay put, or he's driving toward the bridge and Rowan tells him to stop) so he's more than a relay.
7. **"Mr G says go get her"** (`start` #15) is good. Give Mrs G one line before `landed` so the blanket moment lands (or, with should-fix 5 / must-fix 5, she's the one typing, and that's her moment).
8. **Wallpaper** is fine as is: "wineglass" (the anniversary champagne) for Touch and Go, "people" + "nostar" for Dead Weight. With the reshape, "house" (the shed) still fits Drop Line.

## What works (keep it)

- `start` #4–5: two messages, four rules, in a voice that sounds like a pilot talking to a customer. Best rule-planting in Dex's run.
- Every choice has a stated reason and a stated cost, inside the fiction. The reader never gets an obvious loser.
- "between burns it's dead quiet up here, you can hear everything" planted in #7 and cashed in at `shout`. That's rule-before-fork done right.
- The man looking up at the 8-ft letters (`start` #12) is a great small terror, and it makes the prologue's "because that's how people book" pay off.
- Otis as reader: a stranger with a reason to have the number and a lens on the scene. New on the shelf.

## Round 2 (2026-12-19)

**Score: 8.6 / 10. PASS.** Reread all 11 nodes and all 8 paths of draft 2. `build.py --check` is clean. Paths, taps included: 38 / 38 / 39 / 40 / 38 / 39 / 40 / 40, all ≤ 40 (three paths are at the limit, so there's no room to add more). 3 choices and 4 endings on every path, one good ending (Touch and Go). Phone tricks: 5 in total (missed call, 2 knocks, 2 silences), and every path has at least 1. Names: Plainsway is new and isn't used anywhere. No rule-12 clashes.

**Round-1 must-fixes**
1. Threat reshaped. ✓ Vera is a crop-insurance adjuster. The shed holds the "moved to Wichita" owner's car and suitcase. Nothing about wife, partner or domestic history is left. The lie at the rail ("caught her going through my sheds, I'm holding her for the sheriff") makes Mr G hesitate, and that's better than "she's not well".
2. Dispatch leak. ✓ Dispatch now gives only public facts (the owner left in spring, nobody should be living there). Rowan shouts no name. "Vera" first appears when she's in the basket or talking to them (in the endings).
3. Plate from a mile. ✓ "The truck, him", and dispatch tells Otis to stay in his car (should-fix 6 too).
4. Touch and Go vs rule 4. ✓ "east is where the deputy's coming from", planted in `start` #11 ("coming from town, east of you"). His truck turns back west.
5. Paragraphs in danger. ✓ Mrs G types from `descend` / `overhead` on, and that's also her moment (should-fix 7). The `shout` options are merged into one message.
6. Clocks. ✓ Weight Off: "crew's truck at the field gate, deputy's still on 14", with no number, so it fits both routes.
7. Drop Line exit. ✓ The 15-second burner lag is planted in `start` #4 and cashed in here. He hauls them down faster than the burner answers. The knife is in the crew bag, and Vera is still on the line, so cutting it would mean leaving her. It ends at the rail.
8. Creek. ✓ "creek's dry, he'll drive right through it", said before the fork.
9. `dead_weight` #1. ✓ Route-neutral now.
Physics: "if I vent with 5 in here we don't land, we drop" ✓, "just barely light" ✓, burner off when they bail ✓, the empty balloon with its pilot light lit ✓. Highway 9 → "the state highway" ✓. Crew radio ✓. The FCC line ✓.

**New problems (all minor, none blocking)**
- Fixed in this round: the Drop Line last beat had him holding the rail at 10 ft, which can't be reached from the ground. It now reads "20. 10. down."
- The motive is stronger now. "he's not looking at Vera anymore. he's looking at me" (Weight Off) and "he's looking at the phone in Mrs G's hand" (Drop Line) both follow from rule 6: he's after whoever saw, and now whoever was told. That's a real improvement, not a problem.
- Touch and Go: "I know his face now. he crews at Balloon Days every year" is an assertion with no setup. It's acceptable because Rowan has flown that rally for 11 years, but one earlier "I've seen that truck at the fairground" would make it airtight. That needs a line, and the paths are at 40. Optional.
- A passenger typing for the hero is new to the catalog. It's now on the avoid-list.
- Bluestem: still check it against real Kansas ride companies before it ships (low risk).

| Item | R1 | R2 |
|---|---|---|
| Hook | 8.5 | 8.5 |
| Chills | 7 | 8.5 |
| Threat logic | 6 | 8.5 |
| Pivotal choices | 8 | 8.5 |
| Endings | 6.5 | 8.5 |
| Chat realism | 6 | 8.5 |
| American English | 8.5 | 8.5 |
| Author style | 8.5 | 9 |
| Rules 8/9 | 7.5 | 8.5 |
| Rule 15 (variety) | 5 | 8.5 |
