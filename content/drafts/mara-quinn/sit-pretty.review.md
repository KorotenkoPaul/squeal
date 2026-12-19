# Sit Pretty: critic review, round 1 (2026-12-19)

**Score: 7.3 / 10. REVISE** (pass is 8.5). The craft is good. The problems are a near-copy of Mara's own Paraffin skeleton, three rule breaks in the endings, and how the dogs are handled for App Store review.

I read every node and all 6 paths: start→stall→teach→(There You Are | Registered Owner), start→stall→truth→(Registered Owner | Gone Home), start→ask→truth→(Registered Owner | Gone Home), start→ask→ride→(Dobbins Road | Gone Home). Every path is 36 messages including taps (≤40, ok). The missed call at `start` #9 is on every path. There are 3 phone tricks in total (≤5, ok). `build.py --check` is clean.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "your number's written on the inside strap of a red harness" → "since June?" → the dewclaw math. The reader adds it up one beat before Calvin says it. |
| Chills | 7.5 | "they always know the way home, honey", "watch him run", the deleted "faster for Nugget than for Tater". Gone Home's deaf-dog reveal is the best beat in the story. |
| Threat logic | 6.5 | Glenda's rules are clear (sock, "sit pretty", comes to the name), but three endings break them (MF-2, MF-3, MF-4). |
| Pivotal choices | 7.5 | C1 and C2 have real costs. The ride C3 punishes the instinctive move with no visible mechanism (MF-3). |
| Endings | 7 | Four different meanings, two good ones. The titles are fine. Two endings have holes. |
| Chat realism | 8 | "can't talk… she'd hear every word" holds in every node. One clock slip (MF-5). |
| Language | 9 | Live, lowercase Tessa, clipped Calvin. "about came out of his skin" is good. |
| Author style | 6 | Quiet domestic menace, done well, but it is Paraffin again (MF-1). |
| Rule 8 / App Store | 7 | No gore, but five pets abandoned in the desert is the spine of the story (MF-6). |
| Rule 15 (variety) | 5.5 | See MF-1 and SF-1. |

## What works

- `start` #5–#6: the reader does the math from grooming details (dryer, sock side, dewclaws "don't grow back"). This is exactly Mara's "small mismatches the reader catches first".
- The texting reason is set once, after Calvin's missed call (`start` #9–#10), and stays true in every node: Glenda is at the side door, in the van, with her hand out, in the driver's seat.
- Every fact a choice relies on comes before the choice: "never come to any name but Tater" (`start` #11), the chip (C2 text), Vonnie (`stall` #1 / `ask` #3), the loose collar (`ride` #5).
- All choice texts read as Calvin's own messages to Tessa ("Tell her…", "Teach him…", "Let him go. Then yell Tater."). No stage directions.
- `teach` #3's deleted message plus "What did you delete?" / "nothing." is the best phone trick in this batch, and it pays off in There You Are.
- Gone Home: "he went deaf in the spring and quit coming when Glenda called him / Glenda let him go home too" retroactively explains her whole test. It's the scariest line in the story, and it's fair.

## MUST-FIX

**MF-1. This is Paraffin's skeleton with a dog (same author).** Paraffin: a solo service worker on a recurring "every other Thursday" booking; a calm older woman client (58) who is her "best tipper", calls her "honey", and uses her as the supplier of victims; the last chill is "bring me a young one. you know how now". Sit Pretty: a solo service worker on a recurring "every other Tuesday" booking; a calm older woman client (68) who pays "full price, plus a twenty", calls her "honey", and uses her as the fixer of victims; the last chill in Registered Owner (#6–#7) is "I've got a lead on a little one… you'll make him right for me, won't you, honey? you're so good with them." Quiet Car (Mara again) also has a sweet sixty-something woman who never uses force. Rule 15 says no two stories share a skeleton. Change at least three of these: (a) Glenda's age and manner (not a sweet "honey" lady: make her brisk, or make the client a man or a couple); (b) the "every other [weekday]" booking; (c) the tip/payment beat; and above all (d) the final chill of Registered Owner. It must not be the villain recruiting the hero for the next one. One option that follows from the story's own rules: Glenda hands back Tater's leash, and Tessa sees a new free-to-good-home listing open on Glenda's phone with a corgi that has a white sock on the left, already marked "pending".

**MF-2. `ask` #2 contradicts the timeline.** Glenda says "Vonnie used to ask me that too" ("what happened to the other ones"). But Vonnie was "let go in May" (`ask` #3), and the look-alikes only started in June (`start` #5, notes truth 2). Vonnie can't have asked about dogs that came after her. Also `ask` #5, "Vonnie came once. she cried": by Gone Home's truth, the only dog Vonnie could have watched go was the real Nugget, and if she watched it, Glenda can't have told her he "died in May". Fix: "Vonnie used to ask me all kinds of things too" in #2, and either cut "Vonnie came once" or make it the real Nugget explicitly, then adjust Gone Home #6 so Vonnie *saw* it rather than "says he didn't die".

**MF-3. The shared Gone Home ending doesn't explain itself from either route.**
- From `ride` → "Grab him. Don't let her open that door.": Tessa has him on her lap and the reader told her to hold on. Gone Home #4 says only "he went into the sage and he didn't stop". The loose collar (`ride` #5) is the intended mechanism, but it never appears in the ending, so the reader can't connect their choice to the outcome. The intuitive protective move loses for an invisible reason, which is an "obviously losing" trick choice in reverse.
- From `truth` → "Give him to her… follow her": Tessa knows the Tater rule (`start` #11), arrives at the same turnout, and doesn't yell it. That's the exact move that wins Dobbins Road.
- Fix: make Gone Home #4 route-neutral but causal, for example: "a dirt turnout past the gravel pit, on Dobbins Road. by the time I got to him he was out of that collar and gone. I yelled Tater till I couldn't. he was already over the rise." That covers both: the collar slip for the grab route, too far behind for the follow route. On the `ride` side, consider making "Grab him" fail visibly before the ending, e.g. `ride` #5: "it's loose on him. if he pulls he's out of it."

**MF-4. Dobbins Road's last beat breaks the story's own rules.** "I said 'Nugget' once… way out in the sagebrush, something stood up." Under the rules, every dog out there failed the "comes to Nugget" test, and the real Nugget is deaf (Gone Home). So no dog out there would rise to "Nugget". The notes say there is no supernatural element, so "something" either reads as a coyote (unrelated) or as fog. "Undersaid, yes; fog, no" (STORY_NOTES). It's also the second "just to see" closer (There You Are #7). Fix: keep it real and follow from the rules. For example: "before your car came I counted the collars hanging on the fence post at the turnout. four. red." (This assumes she reuses the collar. If not, use another fact she would have left there, like water bowls or tags.) Or a deaf old corgi in the sage that doesn't turn at "TATER" or at "Nugget", only at the car engine. Either way the chill is earned.

**MF-5. There You Are #5–#7 has a broken clock.** Calvin's "Can I see him sometimes?" is answered "it's been two weeks", a time jump inside a reply. Then "I groomed him again yesterday" and "I said 'Tater' to him today": she groomed him yesterday, so when did she see him today? Fix: "I groomed him today. I color in his white sock now… / I said 'Tater' to him. just to see." And mark the jump in the message itself ("two weeks later. you asked if you could see him.") or move it after a Calvin line.

**MF-6. App Store / tone: the story's spine is the implied death of pets.** Five dogs released on a desert dirt road, "we still drive out there every night and call him" (a dog who "never once" failed to come to his name doesn't come back), and the deaf senior dog "let go". All of it is off-screen and non-graphic, so it is defensible at 16+ under rule 8. But it's the most upsetting kind of harm for a general audience, and the catalog already has animal harm (Crow Court's 14 shot crows, Sitting Up's clipped owl). Required: (a) no line anywhere that implies remains, coyotes or a found body (keep it as it is now); (b) give one route a visible rescue of an earlier dog, for example in Registered Owner or Dobbins Road, so the reader sees that "go home" isn't certain death for all of them (this also helps MF-4); (c) flag it to the App Store thread as "animal abandonment, implied". Fear 2 is right.

**MF-7. The reader's "how do I know" for the chip.** "He's still chipped in my name, she never did the transfer" (C2 in `stall` and `ask`). That's fine if he'd know. Registries send a transfer request to the registered owner. Give Calvin a half-line in `start` #7: "the chip company never even emailed me for the transfer". Then "chip papers on your phone" (Registered Owner #4) has a source.

## SHOULD-FIX

- **SF-1. Close to the avoid list.** Calvin "sold" the dog ("She paid me $300 for a free dog"). The avoid list has "the seller of an object as reader" (Toothache Tree), and the notes themselves flag the closeness to Unclaimed's owner/claimant. Make him refuse the money (she left it in the harness pocket, or tucked it under his wiper). Then he's the person who gave him away, not a seller. Also, "make a living being into a copy of a dead one" is the Stand-In/Prodigal "replacement" engine, and the catalog note says to avoid doubles for the next 3 stories. The dogs aren't doubles of the hero, so this is not a blocker, but tell the coordinator.
- **SF-2. `start` #6, "That's four."** Tessa's clues don't prove four distinct dogs (the July and August clues could be the same dog). Let Tessa supply the count: "…the June one didn't. I've had four different dogs on this table, haven't I." Then Calvin: "Tater makes five."
- **SF-3. Harness vs collar.** The number is in a *red harness* (`start` #1, prologue), and later he wears "Nugget's red collar" (`ride` #5). Two red things will confuse readers. Make Calvin's harness another color (blue) and keep red for Nugget's collar. That also sets up MF-4's fence post.
- **SF-4. Why nobody calls animal control.** Registered Owner ends with Glenda free to do it again, and the other endings also leave her free. Add one line on one route: "animal control says giving a dog away isn't a crime and nobody's found one" or similar. Then the reader doesn't ask "why didn't they report her".
- **SF-5. `stall` #5 → `teach` #5.** Glenda has already judged him "he's not him" and gone for her keys. Why test him again? Add half a line: "she says she'll give him one more try when you're done, Vonnie always got one more try out of them."
- **SF-6. Real places.** Meridian, Idaho is fine as the region. Check that "Thistle Court" and "Dobbins Road" don't exist in Meridian or Ada County (a real street plus "blue house with the porch swing" reads as an address). If they're real, invent a subdivision name.
- **SF-7. The "Gone Home" title** is also a well-known 2013 video game. That's not a legal problem, but "Let Go" or "Watch Him Run" avoids the association and is stronger.
- **SF-8. `ride` #1–#4 leaves Tessa's van open at the curb.** One phrase helps: "left the van running, I don't care".

## Verdict

The structure, the clues and the phone tricks are pass-level. Fix MF-1 first: without a change of villain and final chill, this reads as Paraffin 2. Then fix the three logic holes (MF-2, MF-3, MF-4) and the clock (MF-5). If MF-1 to MF-5 are fixed and MF-6 is softened, I expect 8.5.

## Round 2 (2026-12-19, fresh critic)

I reread all 8 paths of draft 2: stall→teach→(There You Are | Registered Owner), stall→truth→(Registered Owner | Over the Rise), ask→truth→(Registered Owner | Over the Rise), ask→ride→(The Drop | Over the Rise). Paths are 38–39 messages including taps (≤40). Every path has the `start` missed call. There are 3 tricks in total. `build.py --check` is clean.

**Round-1 must-fixes**
- MF-1 (Paraffin skeleton): **resolved.** The client is a brisk couple in their late twenties running a dog account. The booking is a monthly shoot day. There are no tips and no "honey". The menace is procedural: a list on Sloane's phone, an NDA, "he's a liability", "free is free", a release on a tablet, "Reid does the drop". Nobody recruits Tessa. Registered Owner's chill is the backup from the garage, planted in `start` #10. The motive is also new: keeping a brand alive, not youth or grief.
- MF-2 (Vonnie timeline): **resolved.** "Vonnie asked a lot of questions too" is now general. Vonnie knows only up to May (Reid asking if anybody takes deaf dogs) and what she could see afterwards.
- MF-3 (Gone Home causality): **resolved.** The ending is now Over the Rise. `start` #13 sets the rule (yell Tater the second he bolts, or he won't hear it). The ending gives the mechanism: the loose collar, panic, and "by the time I got my feet on the dirt". The grab route (pinned in Reid's passenger seat) and the follow route (in her van behind him) both lose for that one visible reason. The Drop wins because she gets out with him first.
- MF-4 (Dobbins Road last beat): **resolved.** The supernatural-looking "something stood up" is gone. The new last beat is real and follows from the rules: the scale-house man has taken in the October dewclaw dog and the August dog, "I dyed that sock in August."
- MF-5 (clock in There You Are): **resolved.** The time jump sits in its own message after a Calvin line ("it's december. shoot day.").
- MF-6 (App Store): **resolved and softened.** No harm or remains anywhere. Over the Rise has a sighting. The Drop shows two earlier dogs rescued. Still flag it for App Store: "animal abandonment, implied, no harm shown".
- MF-7 (chip source): **resolved** (`start` #14).
- SF-1 to SF-8: the money was refused and left under the wiper; Tessa supplies the count; the harness is blue and the collar red; animal control is in The Drop; Sloane gives "you have till 1:30" before the second test; the street is invented (Mallowgate Court); the title is now Over the Rise; the van is left open in `ride`.

**Still a repeat of a catalog story?** No. The groomer and old-owner core is the story's own. Paraffin's beats are gone. The replacement-dog engine is distant from Prodigal and Stand-In (it isn't the hero being replaced). Nothing in the catalog uses an influencer account.

**New problems found (none blocking)**
- N-1. `start` #5 and #8 are long for a woman ten feet from the client. That's acceptable: Sloane is on a call, and Tessa types while she works. Left as is.
- N-2. One timing slip: There You Are said "first of every month" while today is November 3. **Fixed during this check:** now "every shoot day" and "it's december. shoot day."
- N-3. Reid opening the door in the grab route is implied rather than stated ("the door opened"). It reads fine: he was "reaching across me for my door".

| Item | Score |
|---|---|
| Hook | 9 |
| Chills | 8.5 (the camera-cue sit, the backup's first take, "I dyed that sock in August") |
| Threat logic | 8.5 |
| Pivotal choices | 8.5 |
| Endings | 8.5 |
| Chat realism | 8.5 |
| Language | 9 |
| Author style | 8.5 (quiet, procedural, the small mismatches the reader catches first; not family or home) |
| App Store | 8.5 |

**Score: 8.6 / 10. PASS.**
