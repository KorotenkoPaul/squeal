# Pink Boots — notes (Dex Harlan, draft 4, 2026-12-17)

## Draft 4 (2026-12-17) — independent critic fixes
1. **The endings no longer all hit the same note.** Before, all 4 ended on "now he has something of mine". Now:
   - *All Twelve*: he has her number (the photo of the passport). This is the only ending where he has her info.
   - *The Other Boot*: she can go (Harper's mom vouched for her). But the family's kid filmed her screaming with a pink boot, and it's already posted online: "lady loses it at Haverkamp maze". He isn't in a single frame. This pays off her doubt "what if… I scream in front of everybody".
   - *Plate Only*: he no longer photographs her plate. He waves at the corn and drives off. The plate leads to a rental, found empty at a gas station. Harper's mom asks what he looks like now, and Gabby can't tell her: "cap down the whole time". The final note is helplessness, and the threat is to the family, not to Gabby.
   - *Maze Crew* is now the **true good ending**. She stands in plain sight with the flag. The bridge kid recognizes him ("that's Wade! from the crew!"). The farm guy blocks his truck with a hay wagon. The deputy arrests him at his truck. Harper is fine and her mom hugs Gabby. "he's the one in the back of that car. not me" (a mirror of *The Other Boot*).
2. `maze_crew`: "says Wade got the job in August. said his kid came here". It's clear he's the father who took a job near his daughter, not a stranger. The old line "mom started bringing her here in August" is gone.
3. `start` cut from 18 to 13 messages, merged into denser texts. The orange-vest rule moved into `flag` #5 and `follow` #2. The white pickup by the exit past 11 moved into `flag` #7 and `follow` #7, before C2 ("to his truck"). The flag stays in `start`, briefly, because C1 is about it. Dropped: "so he knows the maze".
4. Wallpapers: `other_boot` people+phone (the video online), `maze_crew` heart+road (no injury now).
Paths: 36 / 37 / 36 / 39 messages including the choice taps. 3 choices, 4 endings. `next`, doodles, `wallpaperEndings` and `messages` (= the `maze_crew` path through `flag`) were validated by script.
Rule 8: Harper is never with him on screen. She is found and safe in every ending. The court order still reads "tried to take her out of state".

---
# Draft 3 (history)

**Setting:** a corn maze at Haverkamp Farm, central Ohio, on a Saturday at about 4:10 p.m. in October, in daylight. Gabby (front desk, Brightline Dental) is in the maze. The reader is Andre, her coworker, who is at his son's soccer game.
**Fear:** 3. The threat is to Gabby. Harper (6) is never seen with him, never touched, and is found safe in all 4 endings.

## Draft 3 — reworked for REVIEW_RULES rule 8 (clarified 2026-12-17)
Chosen approach: **keep the child, take her off-screen.** Harper is not being walked by the man. She ran from him and is hiding somewhere in the corn. The man is her **father, who is under a court order to stay away** (a family abduction attempt). That removes any sexual-motive reading, and it turns Gabby's doubt ("what if he's just her dad") into dramatic irony. Harper's safety rule, set up in `start`: *mom taught her to hide from him and come out only for an orange vest.* That rule is why she is found safe in every ending: the orange vests always reach her. The reader's choices decide only what happens to **Gabby** and to how well he gets away.

## Threat rules (all set up in `start`, before any choice)
1. **He talks past adults with "my daughter".** A lady asks, he says "past her nap time", she laughs. It's even true, which is the problem. This pays off in *The Other Boot*, where the crowd believes him.
2. **He knows the maze cold.** He never looks at the map and never slows at a fork. This pays off in *Maze Crew* (he's been on the crew since August).
3. **He hides from being seen.** He says her name quietly and pulls his cap down under the lookout bridge. That's why the flag works, why the video has no face (*Plate Only*), and why he goes for Gabby when she steps out in plain sight (*Maze Crew*).
4. **His exit:** the emergency exit past post 11, out to the back road. A white pickup is parked right behind Gabby's car (she parked there because the lot was full), with a new car seat with the tags still on it.
5. **Harper is hiding and comes out only for an orange vest.** The flag calls orange vests, but he sees it too.
6. **Gabby holds Harper's boot** (found in the mud at post 7). It's a clue, and it's evidence against her in *The Other Boot*.
7. **The clock:** one deputy, 15 minutes away, then 6. Staff come from the entrance through the maze.

**Why she texts:** he's one row over and would hear her ("can't. he'd hear me through the corn"). Andre does all the calling.
**Why Andre:** she has been texting him photos all afternoon (prologue).

## Branch map
```
start (C1: flag up / follow quietly)
├─ flag   (C2: into the corn after him / race the paths to his truck)
└─ follow (C2: stay close / cut ahead to his truck)
     both → post11 (C3)                     both → road (C3)
        ├─ get to the sniffle first → ALL TWELVE (good)   ├─ hide and film      → PLATE ONLY
        └─ yell for the family       → THE OTHER BOOT     └─ step out, flag up → MAZE CREW
```
| Ending | Harper | Gabby | Final chill |
|---|---|---|---|
| All Twelve (good) | Gabby gets her to the vests, safe | fine, loses her jacket and the team passport | That night an unknown number texts a photo of the passport with all 12 posts stamped. Gabby's own cell is on the back (prologue). He has her number. |
| The Other Boot | ran to the vests when the yelling started, safe | held by a "helpful" dad, then put in the back of the deputy's car. He walks out. | The family described a woman with a pink boot chasing a girl through the corn. They all described Gabby. Nobody can describe him. |
| Plate Only | a vest finds her under the bridge, safe | unhurt, but he photographs her plate and waves at her hiding spot | "a plate's all you need to find somebody. he has mine" |
| Maze Crew | came out for the vests, safe | knocked into a ditch, hurt; he drives off | He's been on the maze crew since August, and Harper's mom started bringing her here in August. |

**Costs:**
- C1: the flag brings vests but warns him, and he speeds up his search. Following keeps him unaware, but no one comes, and he spots her shoe prints.
- C2: going after him means being close and alone. Going to the truck means leaving Harper's area to the staff.
- C3 at post 11: going for the sound is physical (he grabs her jacket, which holds the passport with her cell). Yelling brings witnesses, but his "my daughter" story and the boot in her hand win the crowd.
- C3 at the road: hiding keeps her safe, but he leaves anonymous and with her plate. Stepping out exposes him (the bridge sees, staff ID him), but she gets hurt.

**Format:** 40 messages on every path including the choice taps. 3 choices on every path, 4 named endings. `messages` is the longest path. `next`, `wallpaperEndings` keys and doodles were validated by script (`other_boot`: people, lock). The ending `nap_time` was renamed to `other_boot` / "The Other Boot".

## Rule 8 checklist
- Harper is never with him on screen, and nothing happens to her. Her danger is off-screen (hiding while he searches).
- Motive: a father under a court order (custody). No hint of anything sexual. No detail about why the order exists.
- All 4 endings say plainly that she is found and OK.
- Bad endings hit Gabby: blamed and detained, tracked through her plate, or hurt in a ditch. In the good ending he has her number.

## Телефонный приём (REVIEW_RULES правило 2)
Место: `follow`, after "he stopped" / "Gabby??". Andre tries to call, and the call is **declined instantly** (system line "Call declined"), because a ringing phone would give her away. Then "in the corn. pushed in sideways." Second option: in `start` #8 ("call me"), a missed call from Andre with no answer.

## Video circle idea (owner approval required, not generated)
In `post11`: a shot through the corn stalks at a man's hand pressing the stamp on post 11. No child in frame. Around 5 seconds, daylight.

## Checked against the batch's avoid-list
No battery countdown, no dead zone, no fake police, no threat texting from the victim's phone (in *All Twelve* an unknown number texts a photo), no car at night. The reader is a coworker. Brands are fictional (Haverkamp Farm, Brightline Dental).

---
## Earlier drafts (history)
## Draft 2 (2026-12-17) — critic round 1 fixes
1. Hoodie is on **inside out** (`start`); in `maze_crew` the deputy turns it right side out → HAVERKAMP FARM MAZE CREW. She could not have read it from behind.
2. App Store: "he took the hoodie off her" → "Harper's in his jacket. he bagged the hoodie for evidence"; "face in his neck" → "she hid her face. she's scared of all of us". Everything that happens to Harper in the taken endings stays offscreen; nothing hints at his intent.
3. `start` info dump split with Andre: "so he knows where he's going", "how do you know it's his" → "I don't. but he pulls his cap down…". The bridge is explained in the same line (lookout bridge, kid with a radio).
4. Gabby's doubt added: "what if he's just her dad and I scream in front of everybody" (motivates the quiet choice, pays off in *Past Her Nap Time*). Her "no." to "are you sure" seeds it from message 4.
5. Renames (grep of content/stories/en + content/drafts): Kessler → **Haverkamp** (Brandt is taken by *Sublet*); reader Marcus → **Andre** (free).
6. Typed timestamps removed: "deputy's finally here", "home now. Andre a text just came in".
7. Prologue: "Gabby wrote her own cell on the back"; ending repeats it ("my cell's on the back").
8. `follow`: "she waved at me. like she wants me to come" instead of pointing.
9. To fit ≤40: merged the exit line into post 11's first text, merged Andre's two lines in `road`. `all_twelve` wallpaper: clipboard → passport.
Paths: 39–40 messages incl. choice taps, 3 choices each, 4 endings, `next` and doodles validated by script.
