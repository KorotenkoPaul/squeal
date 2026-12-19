# A Clear Mile: critic review, round 1 (2026-12-19)

**Score: 7.0 / 10. REVISE** (pass is 8.5). The idea of a ballad that happens in the order it was last sung is lovely, and the brown-dog proof is a perfect hook. But it is Asked Nothing's engine and texting reason again (same author), it uses the death omens the avoid list closed for Wren, and two endings break the song's own rules.

I read every node and all 6 paths: start→room→sing_on→(Sung Crooked | Tomorrow's Verse), start→room→rewrite→(Rider's Verse | Tomorrow's Verse), start→wanda→rewrite→(Rider's Verse | Tomorrow's Verse), start→wanda→hill→(Sung Crooked | Clear Sky). Every path is 36 messages including taps (≤40, ok). Ollie's missed call (`start` #7) is on every path. There are 5 phone tricks in total, which is the maximum; Clear Sky alone has 2. `build.py --check` is clean.

| Item | Score | Note |
|---|---|---|
| Hook | 9.5 | "read me verse 3… exactly what I sang" → "You sang brown. Why?" → "a brown dog just lay across my motel door". The best opening in the batch. |
| Chills | 8.5 | The dog under the bathroom window, "let's stop and see your people first… I haven't said one word to him", the humming fence wire, "I always wondered where the strangers came from". |
| Threat logic | 6.5 | The core rules are clear, but Tomorrow's Verse (skip route) and Clear Sky contradict them (MF-3, MF-4), and "whose singing counts" is never stated (MF-5). |
| Pivotal choices | 8 | Every option has a reason. "Ride up and put verse two right" is a fair trap. Rider's Verse is a real moral choice. |
| Endings | 7.5 | Four different meanings. Rider's Verse and Tomorrow's Verse are excellent; Sung Crooked's chill is soft (SF-1). |
| Chat realism | 7.5 | Ollie texting from a desk with the files open fits. Clear Sky's missed call doesn't (MF-6). |
| Language | 9 | The verses scan and sound like real Appalachian ballad lines. "mamaw", "ain't it", "young lady". |
| Author style | 7 | Wren's place, rules and folklore, but it repeats Wren (MF-1, MF-2). |
| Rule 8 / App Store | 9 | Off-page strike, one line of injury, a reported death. Fine for 16+. |
| Rule 15 (variety) | 5 | See MF-1, MF-2. |

## What works

- `start` #1–#6 is a model reveal: the reader gets the rule (it follows *her* words, slips included) from one fact, before any theory.
- Ollie's role is new, and his knowledge has a source: both audio files are on his screen (`start` #2, #9, #13). He knows only general lightning facts beyond that.
- The facts each choice uses come first: Wanda "never ends on it" (`start` #13) before the skip choice; "somebody in the ground" (`start` #12, `rewrite` #2) before "Sing yours"; the hair/wire warning (`hill` #4–#5) before "run".
- The song bends events, shown three times (the window, the rider at her door or at the store, "your people"). That's what makes "run for the truck" fail fairly.
- Rider's Verse: the clock restarts at 3:20, and "every one has a stranger in it, riding through" is a top-tier last line.
- Every choice text reads as Ollie's own message to Mattie.

## MUST-FIX

**MF-1. It's Asked Nothing again (same author, same week).** Asked Nothing: words spoken aloud come true; the hero texts because "don't make me answer out loud"; the previous victim is "W. Pratt 1958". A Clear Mile: words sung aloud come true; the hero texts because "don't call. I'm not saying one word out loud today" (`start` #8); the previous victim is "her mamaw's sister… in 1958" (`wanda` #2). Catch Trial also uses "text is the only safe channel". Having no entity doesn't save it: to the reader both are "say it and it happens, so she can only type". Required:
- (a) A new reason to text. One option from this story's own logic: she can't trust her mouth because she already "slipped" once (brown for black, down for up) and is afraid anything she says will come out as a verse. Better still, choose something physical and unrelated to speech: Ollie is in Milwaukee and she's in a motel with one bar, so calls drop; a call would also play her memo's audio through his speaker…
- (b) Change 1958 to another year.
- (c) Drop "it got in through my mouth" (`start` #8), which is the Asked Nothing hook, and drop "not one word" from Ollie at `room` #4.

**MF-2. Death omens are closed for Wren.** The avoid list says "for Wren: … death omens of any kind" (after Long Life, Sitting Up, Ten After Six). Verse 1 is a stopped clock and verse 3 is a dog lying across the door. Those are the two most famous death omens in Anglo-Appalachian lore. The rider knocks 3 times (`room` #2), Sitting Up's three-knock token. The notes argue it's a script, not an omen, but the reader sees omen images. Change verse 1 and verse 3 to non-omen images that still prove the slip mechanic. For example: verse 1 "the well rope was cut", or "the milk cow got out"; verse 3 keeps the brown/black slip on a non-omen object ("a brown hen", "a brown mare stood square in the road"). Change the knock to 2, or to none.

**MF-3. Tomorrow's Verse from `sing_on` (skip) contradicts rule 1.** `start` #6 sets the rule: "out of order it isn't a story, so it can't happen to anybody." Skipping the sky verse is still out of order, so by that rule it's harmless. Ollie's "Wanda never leaves it out" is a habit, not a rule. And Tomorrow's Verse #4 ("nothing in it ended in the ground, so it isn't over") is the *rewrite* route's reason. It doesn't fit a crooked singing, which by definition isn't a story. (Also, crooked-minus-sky ends on "the ridge where her people are laid", which is a verse about the ground.) Fix: state a rule before the `sing_on` choice that makes "whole" matter, for example in `wanda` #3 or `start` #13 from Wanda via Ollie's file: "her mamaw said leave a verse out and it goes looking for a place to be sung." Then rewrite Tomorrow's Verse #4 route-neutrally: "it didn't get its whole song, so it's making up the rest on its own."

**MF-4. Clear Sky contradicts rule 4.** The song "has to have somebody… in the ground" (`rewrite` #2, `wanda` #3), and a song with no one in the ground keeps writing itself (Tomorrow's Verse). In Clear Sky the sky came down on her, she lived, and nobody is in the ground. By the story's rules, it should keep going. The ending doesn't say whether the clock restarted, whether it's finished, or why. Fix with one line that follows from the rules. For example, she sang it with "the sky came down on her", not "she died", so it took its words exactly and is done: "the motel clock started at 2:51, the second it hit me. it got its words. it said came down on her. it never said dead." That matches the brown-dog literalism and makes the ending land. The amusia beat can stay, and it's a strong cost.

**MF-5. Whose singing counts is never said.** The rules are "last singing replaces the one before" (notes, rule 2) and "it's riding you" (`wanda` #4). But then why doesn't Wanda simply sing it crooked herself and end it? She refuses (`wanda` #3), but the reader will ask whether she *could*. And why does Ollie humming the memo (Sung Crooked) matter? State the rule in one line before C2, for example `wanda` #3/#4: "she said it only listens to the mouth that sang it last. mine." Or Ollie: "Then only you can unsing it." Then make Sung Crooked's chill follow from the rule (SF-1).

**MF-6. Clear Sky's missed call doesn't fit, and the trick count is at the limit.** `clear_sky` #2: Mattie calls while running. She has sworn not to say a word aloud, and Ollie is mid-chat with the phone in hand, so "I missed it" (#3) is implausible. Either make it accidental (it rings, then cuts: "Ollie? that was you calling? I picked up and it was just wind and wire") or cut it and keep the silence 8 alone. Cutting it also brings the total to 4.

**MF-7. Physics: a grist mill on a ridge.** The "old Cundiff mill" is "up the ridge road, past the cemetery" (`start` #4, `room` #3), the rider's granddad "ground corn" there (`hill` #1), and he's killed "up at the old Cundiff mill… right off the top of the ridge" (Rider's Verse #3, #5). Water mills sit in hollows on a creek. Mattie sending him "down the hollow" was actually where a mill would be. Fix: "the mill's over the ridge, down Cundiff Fork on the other side, the road goes up past the cemetery and over". Then put his strike at the top on his way across ("pulled over at the top to look at the view").

## SHOULD-FIX

- **SF-1. Sung Crooked's chill is soft.** "I hum when I work. I don't sing the words." By the story's own literalism ("it follows the words"), humming does nothing, so the threat doesn't follow from the rules. Make him the one who's been *singing* (he checks lyrics against the tune by singing them to scan, which also sets up Tomorrow's Verse's "can you check it scans?"): "I sing them under my breath to check the scansion. it's how I check the words." / "which order?" Or let the chill be Ollie's own clock.
- **SF-2. `start` C1, option 2: "Her family's kept it crooked for a hundred years."** Ollie has no source for "a hundred years". Mattie only said "a family habit". Use "Her family's kept it crooked this long."
- **SF-3. `room` #3: the rider says "mill's up the ridge road, past the cemetery", so he knows the way.** Why does he need her? It is "the song bending", but give him a reason: "there's three forks up there and none of them signed". The same goes for `wanda` #5. And how does he find her motel room door? Add half a line: "the office told him which room."
- **SF-4. The time on the room route.** Sung Crooked says "nothing. 3:15." From `room` she starts singing around 2:10, and the singing takes 3 minutes. If 3:15 is "the turn of the day" (when the verse would land), say so in `start` #10–#12 ("turn of the day, that's midafternoon up here"). Then 3:15/3:20 read as the deadline on every route, and "nothing. 3:15" reads as "I waited it out".
- **SF-5. Clear Sky's fence.** "it came off the fence wire into my hand". Plant that she has to cross or touch the fence to reach the truck before the choice (`hill` #6: "truck's a hundred yards down, past the cemetery fence"). Otherwise the hand on the wire is out of nowhere.
- **SF-6. Tomorrow's Verse #5, "she fed the neighbor's cat".** She lives in a motel all summer. Use "she fed the motel cat", or something from her actual days.
- **SF-7. Names.** Cundiff and Ashcraft are real Kentucky surnames, which is fine. Check that "Cundiff Fork" / "Cundiff Ridge" isn't a real named place in eastern Kentucky; if it is, rename it. "Ashcraft cemetery" is generic enough.
- **SF-8. Is it an entity with a rule?** Not formally, but on the page the song acts like one: it "got in", "it's riding you", "it bends everything", "it's got to have somebody", "it's making up the rest on its own". That's fine for Wren (an engine with strict rules is his signature), but then the notes' "no entity" isn't a defense against Asked Nothing (MF-1). Count it as Wren's 6th or 7th rules story, and tell the coordinator his next one should not be.
- **SF-9. A future voice note (only with Pavel's yes)**: the 9 s whispered crooked take in `sing_on`, cut at "the sky", is the right spot. It would also give the silence 5 a sound.

## Verdict

This is the strongest hook and the best last line in this batch. It fails rule 15 against Asked Nothing and the Wren omen ban, and two endings (the skip route of Tomorrow's Verse, and Clear Sky) don't follow from the song's rules. Fix MF-1 to MF-5 and the mill, and I expect 8.5 or higher.

## Round 2 (2026-12-19, fresh critic)

I reread all 8 paths of draft 2: room→sing_on→(Sung Crooked | Tomorrow's Verse), room→rewrite→(Rider's Verse | Tomorrow's Verse), wanda→rewrite→(Rider's Verse | Tomorrow's Verse), wanda→hill→(Sung Crooked | Clear Sky). Paths are 37–38 messages including taps (≤40). Every path has the `start` missed call. There are 4 tricks in total. `build.py --check` is clean.

**Round-1 must-fixes**
- MF-1 (Asked Nothing): **resolved.** The texting reason is now a scholar's: a timestamped written record, nothing to do with speech. She talks to the rider and to Wanda freely. There's no year (it happened "when her mamaw was a girl") and no "got in through my mouth". The engine is now sequence. Verses happen one after another and each waits for the one before ("it can't do 5 till 4 happens"). Crooked is safe because that order is impossible to live: the maid is struck in verse 3 and walks on after. The choices are all about order and wording. No question gets a yes.
- MF-2 (omens): **resolved.** The verses are now a dry well, a rider sent the wrong way, and a loose brown mare (the slip is kept). No clock, no dog at the door, no three knocks (the rider's knock is plain text).
- MF-3 (skip route): **resolved.** Skipping the sky verse makes the order livable, so it takes. Its last verse kills nobody, so it isn't finished. Tomorrow's Verse gives one route-neutral reason: "the last verse I sang took nobody." Rule 2 (`start` #6) and rule 5 (`start` #13) come before the choice, and the choice text states the risk.
- MF-4 (Clear Sky): **resolved.** "I never sang that she died. it got every word it was owed." Wanda's "it's got to take somebody" is honored by the cost: "it still took somebody", meaning her ear for music. That's on the wanda→hill route, where the rule was given.
- MF-5 (whose singing counts): **resolved.** On every path it's stated before C2 that the song goes by the last singing and the last singer (`room` #5; `wanda` #3: "that's you, not me"). Sung Crooked's chill now follows from it: Ollie hasn't checked her words yet, he sings them under his breath, "which order".
- MF-6 (Clear Sky call): **resolved.** The unanswered call is Ollie's, after her silence. The total is 4 tricks.
- MF-7 (mill): **resolved.** The mill is down on the creek, reached by the creek road. The ridge road goes over the top past the cemetery. On the hill route the creek road is "closed for bridge work" (the song bending). The rider is struck at the ridge top.
- SF-1 to SF-6: done ("this long"; three unsigned forks and "office told me your room"; turn of the day ≈3, stated in `start`; the fence is planted in `hill` #6; the motel cat). SF-7: "Cundiff" was a real Kentucky community, so the place is renamed Gilder Fork (invented, unused in content).

**Still a repeat of a catalog story?** No. Asked Nothing's beats (speech, yes-answers, the silent hero, 1958) are gone. No other catalog story has a song or a fixed sequence of events. SF-8 still stands: this is Wren's 6th–7th strict-rules story, so his next one should not be.

**New problems found (none blocking)**
- N-1. `start` #6 is a long message (Wanda's order plus the impossibility rule). It's the one place the rule has to land, and Ollie's line just before it breaks up the dump. Acceptable.
- N-2. In Sung Crooked from the room route, the rider on the bench isn't mentioned after. "it's just a song again" covers it. Not worth the length.
- N-3. "it wanted him high" (Rider's Verse) is a slight personification of the song. That's within Wren's voice and consistent with "it bends".

| Item | Score |
|---|---|
| Hook | 9.5 |
| Chills | 8.5 (the hair in a motel room, "your people", "where the strangers came from", "which order") |
| Threat logic | 8.5 |
| Pivotal choices | 8.5 |
| Endings | 8.5 |
| Chat realism | 8 |
| Language | 9 |
| Author style | 8.5 |
| App Store | 9 |

**Score: 8.6 / 10. PASS.**
