# Quiet Car: critic review, round 1 (2026-12-19)

**Score: 7.6 / 10. REVISE** (pass is 8.5). Faye is the best new villain in Mara's run: a sweet stranger who hears a grumble as a work order, and the clementine curl is a calling card readers will remember. The rules are clean, and "never in front of you" is a rule the reader can actually play with. What holds it back is wiring: two character names collide with stories on the shelf, part 2's opening contradicts its own prologue and three of the four part-1 endings, the seat map doesn't work, and part 1's four endings come down to two outcomes.

I read every node of both parts and all 8 paths. `build.py --check` passes. Path lengths, taps included: P1 31 / 31 / 31 / 32, P2 33 / 33 / 38 / 37, so all are ≤ 40 and there's room to add lines. Choices: 2 per part (4 on a full read), 4 endings per part, and a good one in each (While You Watch / Car Two; Little Sable). Phone tricks: knock in P1 `start`, silence in `mind_the_step`, deleted message in P2 `start`, missed call in `straight`. That's 4 in total (≤ 5), and every path has 1–2.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "tell me I'm being paranoid. I think my seatmate just put a man's phone in the train toilet". The windows line (#9) and the two taps (#11) land within 11 messages. |
| Chills | 8.5 | "the nice ones never ask", "and he doesn't text her anymore", the folded jacket, "those steps are so steep", "Inez, DEN —", the peel on the bench. |
| Threat logic | 7.5 | The rules are good and set early. Two of them aren't heard before the choices that rest on them (MF 6, 7). |
| Pivotal choices | 7.5 | P2 is strong. In P1, both choices only decide 9C's fate, and two of the endings match (MF 5). |
| Endings | 7.5 | Nine O'Clock and Best Friends are excellent and really different. Ten-Minute Stop is soft. |
| Chat realism | 8.5 | The reason for texting is airtight. Short lines in the scary moments. |
| American English | 9 | "something about pallets", "it's a work call, sweetheart", "hon". |
| Author style | 9 | Quiet, everyday, irreversible. And for once it isn't family or home, as the critics asked. |
| Rules 8/9 | 9 | No kids, no romance, harm offscreen. A scald and a broken leg are fine at 12+/16+. |
| Rule 15 (variety) | 6.5 | Train and quiet car right after Unclaimed and Held Momentarily. The tea echoes Sitting Up. See below. |

## The questions you asked

**Is a train right after Unclaimed (terminal) and Held Momentarily (subway) too close? It's borderline, and it can be kept with two fixes.** The places really are different: a long-distance day train through open plains, platforms in the wind, versus a basement lost and found and a subway tunnel. The threat mechanics are different too. But there are two real overlaps:
- **Unclaimed already uses the same reason for texting, in Mara's own story.** Del: "Quiet car, so no calls, but I'll be typing the whole way." Here it's the title, the premise and the reason she texts. See MF 3.
- This would be the third transit story in the latest batch. On the NEW shelf, don't put Quiet Car next to Unclaimed or Held Momentarily. After this one, no trains, stations or buses for any author for a while. (Add that to the avoid-list.)

**Is the "helpful stranger who removes your problems" too close to a catalog story? It isn't a repeat, but its closest neighbor is Sitting Up, and the tea makes the echo louder.** Sitting Up has a sweet older woman who kills and makes it look natural, and she does it with tea. Quiet Car has a sweet older woman who hurts people and makes it look like bad luck, and in two nodes she brings tea (`straight` #10 "she put a tea in front of me", the scald in `ten_a`). After Tonic (spiked tonic) and Sitting Up (drugged tea), every reader will take `straight` #10 as "she's drugging her". That's a false lead nothing pays off. See SF 1. Tonic (a friend who "has got" you) and Half the Rent (a fixated "best friend") share Mara's habit of making the helper the threat, but their skeletons are different. One more outside echo: the premise "on a train, you grumble about someone and a stranger does the deed" reads as a nod to Highsmith's *Strangers on a Train*. Faye wants no trade, so it isn't a copy, but the critic should know a reviewer may mention it.

**Does part 2 read after every part-1 ending, and is its first choice new? The first choice is new ("give her nothing to fix" / "tell her straight" versus part 1's "thanks" / "tell him"). "I keep thinking about Kelso" fits all four. The continuity doesn't fit yet.** See MF 2. One small thing: the `straight` C2 option "Thank her" repeats part 1's `thanks`. It works as a payoff, but only readers who took `thanks` in P1 have heard that thanks binds her (MF 6).

## MUST-FIX

1. **Two names collide with stories already on the shelf.**
   - **Gail.** Gail is the heroine of *Still Awake* (Mara Quinn, 80 messages, NEW). Here she's the interviewer, Gail Ostrander. Rename her everywhere: P1 `start` #2, P2 `start` #5–7 and #16, the P2 C1 text, `nothing` #1, `nine_oclock` #1–3 and #6–8. The notes say "every name was grepped". Gail was missed.
   - **Inez vs. Ines.** The heroine of *No Photography* (Wren Ashby, NEW) is Ines. That's one letter apart, both are NEW, and they'll sit side by side on the shelf. Rename Inez (the description, the P1 prologue, `left`, every `from`, P2 `start` #11 "Inez, DEN").
2. **Part 2's opening contradicts its own prologue and part 1's endings.**
   - The P2 prologue says "The quiet car is half empty now". P2 `start` #3 says "sold out to Denver, the conductor says". Pick one. Sold out is what keeps her next to Faye, so change the prologue (for example "Nobody in car 3 has said a word since Kelso Junction").
   - In three of the four part-1 endings, **seat 9C across the aisle is empty**: 9C is stranded (Ten-Minute Stop), moved to car 2 (Car Two), or carried off on a board (Mind the Step). "Did you get another seat?" / "sold out" then makes the reader ask "why not 9C?". Fix #3: "every seat's sold from Gage on, even his. so I'm still by the window…". It's the same line count.
3. **The quiet-car reason for texting already exists in Unclaimed** (Del, part 1: "Quiet car, so no calls, but I'll be typing the whole way"). It's the same author, and the stories will be a few tiles apart. Either change Del's line in Unclaimed (en + 4 translations, a text change, so the version and saved progress reset), or have Quiet Car lean on its own reason too: the draft already has one, she doesn't want Faye to hear. Add it in P1 `start` #3: "quiet car. no calls, whispers only. and she'd hear every word". I recommend changing the one line in Unclaimed. It's cheaper than giving up the title.
4. **The seat map doesn't work.** Inez "leaned across the aisle" to 9C (`tell` #1), so Inez and Faye are in row 9 on the A/B side. But "the woman across the aisle in 10A" (P2 `start` #13, `nothing` #2) is impossible: 10A is a window seat on *their* side, one row back. Make her **10C** or **10D** (across the aisle, one row back) and change the ending title to match ("10A" → "10D").
5. **Part 1's four endings are really two outcomes, and one is soft.** While You Watch and Car Two both end with "9C is fine, Faye is ominous and patient". Ten-Minute Stop's harm (a man stranded until tomorrow) is the weakest in the story, and its last image (folding his jacket) doesn't hold up: the conductor who radioed ahead would take his belongings. Suggestions:
   - Ten-Minute Stop: Faye gives him the wrong time *and* his wallet and keys are in the jacket she's holding. "his wallet's in it. she says she'll mail it to him. she doesn't know his last name". Then he's stranded in Kelso with no phone, no money and no ID, and that's her doing.
   - Car Two: make the cost Inez's. The conductor tells the car *who* reported it, or Faye learns it: "she knows it was me. she just thanked me for being honest". That's a different meaning from While You Watch ("she respects you").
6. **"Thanks makes her attach" is heard only on the `thanks` route of part 1.** Best Friends rests on it ("that's all I ever want. for somebody to say it"). Readers who came through `tell` / Car Two / Mind the Step hear it for the first time in the ending. Plant it in P2 `start`, where every reader passes: for example in #14, "…she says it like a promise. she says nobody ever thanks her". (Lesson from critics: the rules an ending rests on come *before* the fork.)
7. **`nothing`: Faye goes after 10A, but Inez never complained about 10A.** Rule 2 is "she takes *your* complaint as a job". As written, Faye picks her own target, which breaks the rule the whole story stands on. One clause fixes it in P2 `start` #13: "…10A just shushed us. second time today. I rolled my eyes. Faye saw". Then "everybody's got somebody, hon" is Faye reading Inez's eye-roll, and that's scarier.
8. **Little Sable clock.** `start` #1 is 2:40 MT and #16 says "Little Sable at 3:55". In `nothing`, six messages later, "we're slowing down for Little Sable". That's 75 minutes in a few lines of talk. Move `start` #1 to "3:30 their time", or add the time to `nothing` #6 ("3:55. we're slowing down…"), and check that "we passed Gage three hours ago" still fits (Kelso 11:40 CT → Gage → 3:30 MT = 4:30 CT is fine).
9. **`ten_a` #5–7: "everybody's standing", then "Faye's tea went all over her lap".** A standing woman has no lap, and the café car is closed by the time a train pulls into its last station, so "went up for one more tea" doesn't work. Fix: "we're pulling in. everybody's getting their bags down. 10A's still sitting, she's waiting for the aisle to clear. Faye's holding the tea she saved from the café" → then the lap.

## SHOULD-FIX

1. **Swap the tea for coffee** (`straight` #10, `ten_a` #2, #5, #7, `nothing` #5). Coffee is just as hot for the scald. It also drops the drugged-drink echo of Sitting Up and Tonic (avoid-list: "drugged tea", "spiked drinks"), which here is a false lead.
2. **`start` choice 1, "Okay, it's a little funny"** comes right after Anand's #12 "it's a lost phone. Don't let it get in your head". It reads as him changing his mind in one beat. Something like: "Even if she did, it's a little funny. Tell her thanks, keep it light, and let it go…".
3. **`straight` #7 "I can't, I'm in the quiet car"**, then the next choice sends her to the vestibule to call. Add "I can't, she'd hear me go" so the choice is a real risk, which is exactly what Nine O'Clock #2 pays off.
4. **`nine_oclock` #7–8:** "Somebody grabbed Gail's purse" plus "a sweet older lady stayed with her" leaves it unclear whether Faye grabbed it (Gail would have seen her face) or comforted her after. Make it one: "her purse was gone from her car when she got back to it" / "a sweet older lady sat with her". That way the "never in front of you" logic holds even for strangers.
5. **`little_sable` #7: "a car to Denver, it'll be there in forty minutes".** Little Sable is 2 h 40 min by train from Denver. A car in a town with "a café with the lights off" in 40 minutes is a stretch. Make it "an hour and a half, from Limon" (or any invented town), or "the café owner's nephew can drive you".
6. **`while_you_watch` #9** explains GGE/DEN, and P2 `start` #4 explains it again. That's fine for the other three routes, but readers coming from While You Watch get it twice. Cut "this morning it said GGE" from P2 #4 to "her seat check says DEN now. she was getting off at Gage. we passed Gage three hours ago". It works for all four.
7. **"knock 2" for an arm tap** (P1 `start` #11) is a good use of the trick, but the wallpaper shake reads as a door. It's fine. Just make sure the Russian translation keeps "she tapped my arm twice".
8. **App Store:** "Denver Union Station", "Kansas City", and the station codes DEN and TOP (which are the real codes) are public places, so that's fine under rule 8. Check that "The Plainsman" isn't the name of a train that currently runs, and if it is, rename it.

## Round 2 (2026-12-19, fresh critic, draft 2)

I reread both parts on all 8 paths. `build.py --check` passes. Paths (taps included): P1 32 / 33 / 31 / 32, P2 34 / 34 / 39 / 38, all ≤ 40. Each part has 2 choices and 4 endings, with a good ending in each (While You Watch / Car Two; Little Sable). Phone tricks: knock (P1 `start`), silence (*Mind the Step*), deleted (P2 `start`), missed call (`straight`). That's 4 in total, and every path in each part has at least 1.

**Round-1 must-fixes**
1. Names: resolved. Inez → **Leigh**, Gail → **Harriet** (Ostrander). Both are unused in `content/stories/en`, and there are no one-letter neighbors on the shelf.
2. Part 2 opening: resolved. The prologue now says "Nobody in car 3 has said a word out loud since Kelso Junction". `start` #3 says "every seat's sold from Gage on… 9C too", which fits all four part-1 endings (9C stranded, moved, carried off, or still there).
3. Texting reason: resolved. It's now Faye ("she's six inches from me and she hears everything. I'll type", after Anand offers to call), not the quiet-car rule from Unclaimed. The prologue no longer says "no calls". In `straight`, Leigh won't take the call because the vestibule is on Faye's way back.
4. Seats: resolved. Leigh 9A, Faye 9B, 9C across the aisle, and the shusher in **10C** (across the aisle, one row back). The ending is now **Five Seconds**. Because the car is sold out, the move is a seat trade, not an empty seat.
5. Part 1 outcomes: resolved. There are now four outcomes. In *While You Watch*, he's unharmed and Faye switches to Denver "to see you there". In *Ten-Minute Stop*, he's stranded, and she has his wallet, keys and street. In *Car Two*, he's safe, she knows Leigh reported her, and she's "very good at waiting". In *Mind the Step*, he's injured.
6. Thank-you rule: resolved. It's planted for every reader in P2 `start` #16 ("once somebody's grateful, hon, I don't let go"), before the fork that uses it.
7. Faye's target in `nothing`: resolved. Leigh rolls her eyes at 10C and Faye sees it. Anand's "You rolled your eyes at her once. That's all." / "that's all it takes" makes it an actual beat.
8. Clock: resolved. P2 starts at 3:30 MT, and `nothing` #6 says "3:55". "Gage three hours ago" and "two hours" to Denver both hold.
9. `ten_a` logic: resolved. 10C is still seated, waiting for the aisle to clear. The coffee comes from Faye's thermos, so it's still scalding and the closed café doesn't matter.

Should-fixes: tea → coffee is done everywhere. Choice 1 now reads "Even if she did…". "She'd walk straight into me" is in. Harriet's purse is taken from her car while she carries boxes, so Faye is never seen. The car service is "an hour and a half out". GGE is explained once in P2. I left "The Plainsman" as is: I know of no current train by that name.

**New problems found in round 2, and fixed in this pass (re-checked once)**
- *Little Sable*: Faye "sitting down in my seat" (9A, the window) and then "leaning across the aisle to 10C" can't both happen. Now she lays her hand flat on Leigh's empty seat, then turns and holds a clementine across the aisle to 10C.
- *Nine O'Clock*: "went back down to her car for her laptop… her purse was gone off the seat" didn't hang together. Now she's carrying boxes to the elevator, and when she goes back for the last one, the purse is gone off the front seat.

**Still open (not blocking)**
- This is the third transit story in the batch. Don't shelve it next to Unclaimed or Held Momentarily. The avoid-list now bans transit settings for a while.
- A reviewer may still think of *Strangers on a Train*. Faye asks for no trade, so it isn't a copy.
- The man Leigh trades with in *Five Seconds* ends up in her seat beside Faye, and nothing pays that off. It's an uneasy loose end, and it's fine as one.

| Item | R1 | R2 |
|---|---|---|
| Hook | 9 | 9 |
| Chills | 8.5 | 9 |
| Threat logic | 7.5 | 9 |
| Pivotal choices | 7.5 | 8.5 |
| Endings | 7.5 | 9 |
| Chat realism | 8.5 | 9 |
| American English | 9 | 9 |
| Author style | 9 | 9 |
| Rules 8/9 | 9 | 9 |
| Rule 15 (variety) | 6.5 | 7.5 |

**Score: 8.7 / 10. PASS.**
