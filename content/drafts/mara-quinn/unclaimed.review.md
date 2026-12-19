# Unclaimed: critic review, round 1 (2026-12-19)

**Score: 7.6 / 10. REVISE** (pass is 8.5). This is the most original premise in Mara's run, and it finally gets her out of the family home. The voice is the best thing in the draft. The trouble is in the wiring: Augie turns up in choices before the reader has heard of him, one shared ending doesn't fit one of its routes, the "who can keep her" rule contradicts itself, and two of the four endings are the same outcome.

I read all 10 nodes and all 8 paths. `build.py --check` passes. Path lengths: 40 / 40 / 40 / 40 / 39 / 39 / 40 / 40, taps included, so all are ≤ 40. **There is no room to add lines on six paths.** Every fix below has to replace a line, not add one. 3 choices on every path, 4 endings, one good one. Phone tricks: missed call in `start` (all paths), deleted message in `turned_in`, silence in `lost_in_thought`. That's 3 in total, and every path has 1–2.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "I need to ask you something weird first" → "what time did you lose it… exactly" → the tag. That's a hook in 5 messages. |
| Chills | 9 | The coffee is still warm, "1 WOMAN, 5'4", ANSWERS TO JUNIE", Kostas asking every day if somebody's coming for him, "eyes land on me and slide right off. like I'm a post", "it sounds like something you'd call a cat". |
| Threat logic | 6.5 | The rule "lost the moment nobody minds it / the moment you get absorbed" is elegant, but who counts as a minder isn't consistent (must-fix 3), and the crowd rule is never planted (must-fix 4). |
| Pivotal choices | 7.5 | C1 and C2 are good. Two C3 options are obvious losers (should-fix 1, 2). |
| Endings | 7 | Still Warm and Mind Yourself are excellent and different. Turned In and Lost in Thought end the same way, and the title isn't paid off (must-fix 5). |
| Chat realism | 8 | The lowercase dry clerk against Del's clean caps works. `start` #5, #7, #15 are long explanation blocks, but Junie is calm at that point, so it passes. |
| American English | 9 | "claiming a tuba", "I feel like garbage", "waving like an idiot". |
| Author style | 9 | Quiet, everyday, irreversible. A small wrongness the reader sees before she does. |
| Rules 8/9 | 9.5 | No gore, no kids, no romance. Kostas in a care home is handled gently. |
| Rule 15 (variety) | 8.5 | New reader, new place, not family/home. See the note on Odd Sock below. |

## The checks you asked for

**Does the reader (Del, the passenger whose thermos arrived early) plausibly have her number? Yes.** He texted the lost & found about his thermos, and she answers from the office line. The prologue sets that up ("She texts claimants…"). He's also the only person alive with proof that the tags are real: his own thermos came early. So it makes sense that she tells *him*, and that he gets on the train. Two small gaps, both in should-fix: he needs a reason he's on the 4:40 anyway, and the "office phone" has to be a cell she can carry upstairs and keep in her coat.

**Does the last message in Lost in Thought read as the threat texting from the victim's phone (banned)? No, it reads as Junie.** It's her lowercase, her "sorry", and the clerk's reflex ("you can pick it up at the window"). Nothing has taken her phone. *She* is the lost item, and she has found a phone. That's the reverse of the banned trope, and it follows from rule 3. The risk is in #7 on its own: "sorry, who is this?" is the stock line of the "someone else has her phone" scare, and for one beat a reader may think the "nice lady" or the tagger has the phone. #8 clears it up. Make that unmistakable with one more Junie tic (see must-fix 5: "I can hold it for thirty days").

**Is it too close to One Thousand Souls ("no longer named")? No.** There the town stops naming a real person. Here everyone still knows Junie, and she is the one who forgets. **Odd Sock** (an entity in a laundromat takes one of a pair) is closer in theme: lost things, plus the two identical coats as a pair. It isn't a repeat, but don't put the two side by side in the NEW order.

## MUST-FIX

1. **Augie appears out of nowhere, on both sides of the tree.** The reader's first contact with him is the `concourse` C2 choice: "Go find Augie at the security desk. He's known you six years." Del can't know Augie exists, let alone how long he's known her. On the other side, the `closed` C3 choice says "where Augie's camera can see you", and on the `counter` route Augie is never mentioned at all. Fix both in one line by introducing him in `start` #11, where the cleaner is: "…at 5:15 augie from security found him there, cardigan buttoned, smiling…", and add somewhere in `start` that Augie is the one person upstairs who knows her (for example in #14: "…claiming a tuba. augie upstairs is the only one who'd notice if I went funny"). It's a replacement, not a new line.

2. **`found` doesn't fit the `searching` route.** The choice before it is "Tell her. Then ask her to stay with you till 5:30 and say your name back to you." Then `found` #1 opens with "junie szabo. two sugars. scared of geese. I grew up over a shoe repair in dayton…". That's the answer to the *other* route's choice, "Tell me about you instead." Mrs. Vance disappears from the ending she's supposed to save. Either split `found` into two ending nodes (the build will count 5 endings, so check how wallpaperEndings handles a shared title), or make #1–2 route-neutral and put Mrs. Vance in it: "she's holding my hand. she asked where I grew up and I told her. dayton, over a shoe repair, everything smelled like glue" / "everything I say gets heavier. like stones in my pockets". That one line works after "tell me about you" too, if "she" becomes "you".

3. **Who counts as a minder? The text contradicts itself.** Rule 2 (in the notes, and Del's #16) is "nobody who *knows* it is minding it". By that rule a thousand strangers don't count. But Del, who has never seen her face, offers "I'll keep you in mind" (C1), and Mrs. Vance, who met her five minutes ago, saves her in the good ending. Pick one version and state it in `start`:
   - **(a)** Knowing doesn't matter, *attention* does. Someone has to be actively thinking about her. Strangers in the hall look and slide off. Del texting her nonstop counts. Mrs. Vance asking her questions counts. That fits everything already written, so I recommend it. Change #16 to: "So it goes the second nobody's paying attention to it. My shoe. Your bus pass. His crossword." Then the C1 option "Somebody's always minding a crowd" becomes a reasonable mistake (concourse #2 shows why it's wrong) instead of a contradiction.
   - **(b)** Keep "knows her", but then Del and Mrs. Vance have to earn it on screen, and that takes lines the paths don't have.

4. **The crowd rule isn't planted before C1.** Turned In rests on "strangers don't keep you", but before the fork the text never says the platform was full. `start` #4 reads like a quiet bench. Change it to: "5:40, maybe 5:41. Platform 3 was packed, rush hour. I set it on the bench to tie my shoe…". Then the reader has the evidence before choosing the concourse, and Turned In is fair. (Lesson from critics: rules that an ending rests on are heard *before* the fork.)

5. **Turned In and Lost in Thought are the same ending, and the title "Unclaimed" isn't paid off anywhere.** Both end with Junie forgetting her name, polite and smiling, at the L&F bench. Only the cause differs (crowd / crossword). STORY_NOTES asks that endings differ in *meaning*. You've planted the payoff already and not used it: the prologue's "Unclaimed things wait thirty days on her shelves" and Kostas's "every day he asks if somebody's coming to pick him up". Suggestions, either or both:
   - **Turned In:** Del gets there. She's on the bench and doesn't know him. The "nice lady" asks if she belongs to him, and Junie says, kindly, "you'd have to describe me". Del tries, and all he knows is a coat and five foot four. She has to stay, unclaimed. This replaces #7–8. It's a new chill that follows from rule 5: Del only knows her by text.
   - **Lost in Thought:** keep the ending, but end on the clerk's reflex: "I found this phone in my coat pocket. is it yours? I can hold it for thirty days." That makes it unmistakably Junie (check 2 above) and puts the title in the last line.

6. **`mind_yourself` #5 doesn't fit the `augie` route.** "the coat's gone off its hook and the tag's blank": on the `concourse → augie` route she's sitting at the security desk upstairs watching camera 4, not in the basement. Make it route-neutral: "5:41. you're here. I'm still me. checked the hook. coat's gone. tag's blank." And #7 "I tried to read on the bus home" jumps hours inside one exchange. Mark the jump ("later. on the bus home I tried to read…").

## SHOULD-FIX

1. **`name` C3 "Don't stop now. Keep going till I walk in." is the obvious losing option.** #3–4 have just shown the name falling apart ("I can't remember if I like it"). Give it a reason and give the other option a cost. Del: "Don't stop. If you stop, that's a second nobody's minding you." And the risk of "tell me about you" is that remembering is the kind of thing you get lost in. Let Junie say one word about it in `found` ("careful, I could get lost in dayton").
2. **`closed` C3 "Wait on the bench outside" sends her to the exact spot on the tag** ("FOUND: L&F BENCH"), the bench where Kostas was found, and Del knows both. A careful reader will see it as suicide. Either make the bench a different place (the stairs, the food court where the ring lady survived, which is clever because that's where it once worked) or give Del a reason he forgets ("he's off the train, running").
3. **`turned_in` after Augie: why didn't Augie keep her?** It can be read into "his radio just went. fight on platform 2", but there's no beat. Change #1 to something route-neutral: "so many people. everybody's looking at something else." That fits both the Augie route and the name route.
4. **`lost_in_thought` on the `searching` route: where is she?** She shut the window and is inside. "somebody left a crossword here" plus the tag's "L&F bench" don't line up. Use "on the counter" or "on the bench outside my window", and send her out with one word.
5. **She found the tag at 7 a.m. and texts at ~4:30.** Add half a clause about what she did for nine hours ("I've been holding onto myself since 7"). Del's "I'm on the 4:40": why is he heading in at that time? "I was coming for the thermos anyway."
6. **"Office phone" → "office cell"** in the prologue. She takes it upstairs and it's in her coat at the end.
7. **Garrison** is the name of a real commuter rail station (the Hudson line, NY). With an invented Bellmont that's minor, but pick something made up, in line with rule 8.
8. **Del and Doyle** (Two Cents, same batch) are both short D-names for the reader. Don't release them next to each other, or rename one.

## Verdict
Fix must-fix 1–6 (all are replacements, no new lines) and this is an 8.5+. Fix 5 matters most: it's where the title and the ending come together.

## Round 2 (2026-12-19, fresh read of all 10 nodes and 8 paths)

`build.py --check` is clean. Paths are 39–40 with taps (all ≤ 40). 3 choices on every path, 4 endings, 1 good. Phone tricks: 3 (missed call in `start` on every path, deleted message in `turned_in`, silence in `lost_in_thought`).

**Round-1 must-fixes**
1. Augie out of nowhere: **resolved.** He finds Kostas in `start` #11, and `concourse` #6 puts him "at the security desk across the hall, but he's got forty cameras to watch" before C2 names him. The C2 option now reads as Del's own idea ("Don't be one of his forty cameras"). `closed` C3's "Augie's camera" also has a source now.
2. `found` vs the `searching` route: **resolved.** Both good choices now ask for the same thing (where you grew up, how you take your coffee: Del asks on one route, Mrs. Vance on the other), and `found` #1 is the answer to exactly that. Mrs. Vance is still never named inside `found`; that's acceptable, because the choice puts her there.
3. Who counts as a minder: **resolved, option (a).** "The second nobody's paying attention to it" fits every scene: Del's texts, Mrs. Vance's questions, strangers' eyes sliding off.
4. Crowd rule planted: **resolved.** "Platform 3 was packed, rush hour" comes before C1, so "Somebody's always minding a crowd" is now a fair mistake.
5. Turned In = Lost in Thought, and the title: **resolved, and it's the best change.** Turned In now ends on a claim check: "you have to describe me first", Del can't ("Junie, I've never seen your face"), and she waits "till somebody claims me". Lost in Thought ends on the clerk's reflex ("I hold things thirty days"). Two different meanings, both straight out of the rules, and the title lands.
6. `mind_yourself` route-neutral and the time jump: **resolved** ("checked the hook", "later. on the bus home").

Should-fixes taken: the reason for "Don't stop", the food court instead of the bench from the tag, the route-neutral "crossword in front of me", "since 7", "coming for the thermos anyway", office cell, Garrison → Ardmoor, Del no longer next to a Doyle.

**New problems found in round 2**
- In Turned In, Del could simply show the lady the whole thread. Fixed during this round: the lady says "anybody can have texts". Re-checked: build clean, still 40.
- Small: on the hat route `found` never names Mrs. Vance again. It isn't a logic hole. Leave it.
- Small: "everybody's looking at something else" after Augie's "stay close" relies on the fight, which is implied, not shown. That's fine for a moment of panic.

**Score: 8.8 / 10. PASS.** The wiring now holds on every path, and the endings differ in meaning. Mara's quiet, irreversible last beats ("till somebody claims me", "I hold things thirty days", "your coffee's still warm") are the strongest set she has written.
