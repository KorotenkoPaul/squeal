# Review: Room of Origin (Wren Ashby), round 1 (2026-12-19)

| Criterion | Score |
|---|---|
| Hook (first 3 messages) | 7.5 |
| Chills / tension | 9 |
| Threat logic (facts before choices) | 8 |
| Pivotal choices | 9 |
| Endings | 9 |
| Chat realism (why texting, timing) | 8 |
| American English | 9 |
| Author style (folklore, place, rules from facts) | 8.5 |
| Rule 8 (16+, no gore) | 10 |
| Rule 15 (diversity) | 6.5 |
| Phone tricks | 8.5 |
| **Overall** | **8.0: PASS after required fixes 1–5** |

This is the strongest Wren premise since Two Knocks. "Nails don't burn, Bryn. There are always nails" is a real fire-scene truth turned into dread, and the reader's own files (the sketches, "where are the nails?", "moved away") are the tools. The images are excellent: warm soup, "my lamp's on" through a keyhole, "tell work I moved away", "Tell Omar I'm sorry about the den." Undetermined is a true Until Dawn choice: the reader trades Bryn for his own father. The two things that hold it back are its echoes of Two Knocks and the way the rules get delivered.

## Is it secretly an "entity with one rule"?
Yes, in its core: "it takes a room when the one it's for opens the door... whoever steps inside stays" and `name` 5 "I can't keep you. Only you can do that." That is a consent rule, the same family as Two Knocks (can't come in unless let in), Asked Nothing and Tell the Bees. The notes call it a "mystery of a place and a person"; in practice the rule is handed over by an old woman, and the avoid-list bans "old person handing over rules". It is saved by the fact that the reader also assembles the rule from his files.
1. **Required. Let the files say it before Elsie does.** Add one fact to Omar in `back` 5 and `deeper` 5: "Every one of them had a county visit to Tamarack Road two weeks before. Census, meter, assessor." / "Dad went out there in '89. Some land-survey thing." That also fixes a logic hole: right now nothing says how Mrs. Haugen or Mr. Haddad ever got inside. Then shorten Elsie's speech in `name` 4 / `talk` 3 / `whose` 2 to half a line ("it takes it when you open it, dear").
2. **Required. Cut `name` 5 "Only you can do that."** It names the consent rule outright. Keep the key on the table; that act says it.

## Rule 15: overlaps
3. **Required. No Nails echoes the flagship's last image.** `no_nails` 2 "she's in the doorway with her lantern. waving" is Two Knocks' "someone's standing at my window. waving". → "she's in the doorway with her lantern. she held it up so I could see the road". Also, "something's knocking... on a door" (`start` 13) + "It knocks when it's ready" + "don't open it" is the Two Knocks kit. Keep the haptic knock but change the sound: "something's rattling a doorknob. further in", and `back` 7 "It calls when it's ready" / "the knob turns when it's ready".
4. **Ten After Six / Tell the Bees.** An old woman bound by a century-old bargain with a place, a dusk clock (6:24), and a "deal" (`talk` 5, `whose` 6) all echo those two. Make the clock something other than dusk: "Elsie's lantern has maybe an hour of oil", with the house cold and dark when it runs out. That's one fact, and it fits `moved_away` 1 "her lantern's out". Don't release it next to Ten After Six.

## Logic / realism
5. **Required. The windows show 1903, but No Nails has Bryn reach her car.** `back` 4 "no gravel road out there. a dirt track and a horse". Add to `no_nails` 1: "front door opened on gravel. my car. today." Otherwise the good ending contradicts a fact.
6. **Fire-investigator realism.** A room that vanishes "with no ash layer" wouldn't be logged as a fire at all. Give the walls burn evidence: `start` 8 "...the kitchen was gone. Burn patterns on the walls around it, all pointing at a room that isn't there. No ash layer, no hinges, no nails." "Room of origin" is the real NFPA 921 term; use it once: "Room of origin: missing."
7. `start` 7 "Pulling the file" from a barn scene: add "old files are scanned. I've got them on the truck laptop".
8. `total_loss` 5 "I'm standing in your bedroom" → "I'm standing where your bedroom was."
9. `talk` → Moved Away: Bryn stayed in the parlor and never saw her door, yet `moved_away` 1 says "a line of light under one door. mine". → "a door in the parlor that wasn't there before. light under it. it smells like my shampoo". Also, `moved_away` 7 "Your street": Omar never learned her address on that route. → "Structure fire, Birch Street. Bryn, is that you?"
10. Undetermined: Elsie "takes" a woman 148 years old through the house. Fine, but `undetermined` 4 "she's gone" happens at 6:24, so it needs the new lantern clock from fix 4.

## Hook / chat
11. Hook: messages 1–4 are introductions, and the chill lands at 5. Swap them: open with Bryn: "is this the fire investigator? did a house on Spruce Lane burn in 1977. green tile kitchen" / "because I'm standing in it. the soup's warm".
12. `start` 8 is long; split it after "Gone." with Bryn: "gone how".

## Checked and fine
- 8 paths of 38–40 messages, 3 choices each, 4 named endings, a good one (No Nails) whose chill follows the rules (nails under Omar's door). Ages and dates work: 24 in 1902 makes her 148; Omar was 11 in '89. Invented names (Alder County, Ninebark, Tamarack Road). Phone tricks: Moved Away has 3 (knock, `deleted: 3`, `silence: 5`), the upper limit but earned; "What did you delete?" is great. A fire investigator as reader and an appraiser as hero are both new.

## Round 2 (2026-12-19)

| Criterion | R1 | R2 |
|---|---|---|
| Hook (first 3 messages) | 7.5 | 9 |
| Chills / tension | 9 | 9 |
| Threat logic (facts before choices) | 8 | 9 |
| Pivotal choices | 9 | 9 |
| Endings | 9 | 9 |
| Chat realism (why texting, timing) | 8 | 8.5 |
| American English | 9 | 9 |
| Author style | 8.5 | 9 |
| Rule 8 (16+, no gore) | 10 | 10 |
| Rule 15 (diversity) | 6.5 | 7.5 |
| Phone tricks | 8.5 | 8.5 |
| **Overall** | **8.0** | **8.5: PASS** (no must-fixes) |

All 12 fixes are in, checked node by node. The 8 paths run 38–40 messages (`messages` = 40), and `build.py --check` is OK.
- 1–2: The rule now comes from Omar's files, the same on both `back` 5–8 and `deeper` 4–7: county visit, then "opened the wrong door", then "burned that night", then "moved away"/"went back in". Bryn's door hanger puts her inside that pattern. Elsie only hints ("Then it's kept, dear"), and `name` 4 lays the key down without a word. The three-visit logic holds on every ending: Total Loss is open, burn, out; Moved Away is enter and stay; Undetermined has Dad in his den. The No Nails chill also follows from the rule: Omar at "the end of her driveway" is his own first visit, so his kitchen gets nails. That's the best fix in the round.
- 3: No more waving, and the doorknob replaces the knocking. The haptic `knock` stays, which is fine. The Two Knocks kit is gone.
- 4: The lantern-oil clock replaces dusk, and it holds on every route: 5:20 "an hour", 5:52 "blue flame", 6:10 phone light 8%, 6:20/6:40 "lantern's out". The low phone battery explains why she doesn't just use the phone light. Ten After Six overlap is down to "old woman bound to a place", which is acceptable. Don't schedule them side by side.
- 5–8: gravel and "today", burn patterns plus "Room of origin: missing" (used once), the scanned files, "where your bedroom was": all in.
- 9: `moved_away` 1 and 6 now work on both talk and run.
- 11–12: The new hook lands on message 2 ("the soup's warm"), and "gone how" splits the long block well.

### Optional
A. `no_nails` 1 "6:21": on the name route the key goes down in the parlor at 5:52, so it takes her 29 minutes to reach a door she's standing next to. Drop the time, or let the times differ by route (the run route says 6:10 and can keep its own).
B. `run` 4 "6:10" comes 30 minutes after `deeper` 9 at 5:40, for three rooms at a run. Change it to "5:50", or say she got turned around once.
C. `talk` 2 "Every room in here was going to burn anyway" goes against the new logic, where a room burns because its door was opened. As Elsie's lie it can stay. If that isn't the intent, cut "anyway" and keep "Here they're safe."
