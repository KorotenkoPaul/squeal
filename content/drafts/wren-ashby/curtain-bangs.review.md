# Curtain Bangs: critic review, round 1 (2026-12-19)

**Score: 7.8 / 10. REVISE** (pass is 8.5). The idea, the reader and the voice are ready. The `pull` branch and the shared `level_four` node have holes, one path has no phone trick, and two choices need work.

I read all 10 nodes and all 8 paths. `build.py --check` passes. Every path is exactly 40 messages, taps included (15+1+6+1+6+1+10). 3 choices on every path, 4 endings, one good one.

| Item | Score | Note |
|---|---|---|
| Hook | 9.5 | "would you know your own haircut on somebody else?" is one of the best first lines in the catalog. Dina's "Is the left side a half inch shorter at the jaw?" closes the hook in 6 messages. |
| Chills | 9 | Water beading "like on a thatched roof", "she was facing the road this afternoon", "she came down off her pole all by herself", the double doing her dishes. |
| Threat logic | 7 | The substitution holds on the `cut` side. On the `pull` side, who lights the fire, how fast the knife cuts and why the bathroom loses all contradict each other (must-fix 1–3). |
| Pivotal choices | 7.5 | C1 and C3 are real forks. `field` C2 "Do what Tom says" is a throwaway (must-fix 6). |
| Endings | 8 | Four different meanings. Level Four has a fair chill that follows from the custom ("you'll still be our newest"). Last Sheaf needs a reason it is lost. |
| Chat realism | 8 | Lacey's lowercase against Dina's clean caps is a good split. `start` #3–5 and #12–13 are clue dumps (should-fix 1). |
| American English | 9 | "hon", "fire don't light without the newcomer", "getting on dark", "cider doughnut", "mum pot". |
| Author style | 8.5 | Wren: place, folklore, a threat with an inner logic the reader puts together. |
| Rule 8/9 | 9 | No gore, no kids, no brands, no romance. A town walking a woman to the fire is heavy, but it stays implied (warmth, smoke under a door). |
| Rule 15 (variety) | 7.5 | See below. Not a rules story, but Wren's 5th "small town keeps an old custom". |
| Phone tricks | 7 | Good placement, but `start → field → pull → level_four` has **zero** (must-fix 4). |

## The three checks you asked for

**Is the hairdresser reader plausible? Yes, it's the best reader role in this batch.** Nine years of a chair is a real trust bond, and the first message gives the reason she texts Dina and not a friend: it's a question only Dina can answer. Dina's trade drives the plot: the cowlick cut, "level 4 brown", "pinch a section… slide down till it feels soft", "against the grain. Straw catches. You don't." Nobody else could give these choices. Three hours away is a good reason she can only coach.

**Is it romance? No.** Dina is warm and professional: "I'll open early and fix the back." There's no pet talk or flirting, so it's safe for rule 9. "Lace?" in `settled_in` #4 is fine.

**Does it avoid "entity with a rule"? Mostly yes.** Nobody gives rules. There's no ledger, lid, clerk or old-timer, and the reader works out the mechanics from symptoms (hunger, gold hair, the town greeting the pole). Underneath there is still a hidden condition ("any gold on you when it burns = settled"), but it is shown as cause and effect, not as a ban to obey. That passes. **The concern is the skeleton:** a kind farm town that sacrifices the newcomer at a harvest burning is The Wicker Man / The Lottery / Midsommar territory. And it is Wren's 5th "rural community keeps an old custom" story (Tally Ridge, Ten After Six, Tell the Bees, One Thousand Souls). It's not a repeat in the catalog, so it passes. But Wren's next story should not be a town custom.

## MUST-FIX

1. **`level_four`: who lights the fire?** In `back` #1 Mrs. Ostler says "fire don't light without the newcomer". On the `pull` route Tom is coming at Lacey with the torch. Then `level_four` #3 just says "she's burning". On both routes the reader doesn't know who lit her, and on the `pull` route it looks like Tom broke the custom. Add a route-neutral line between #2 and #3, for example: "tom held the torch out to me like nothing happened. I lit her." That works after the bathroom and after the field.
2. **`pull` → `level_four`: the knife is fast in the field and dull in the bathroom.** On the `pull` C3 "Cut it off. Right there" route, Lacey cuts a whole head of straw with a twine knife in one message, in the open, while the town turns to her and Tom walks over with the torch. In `last_sheaf` the same knife behind a locked door is "like cutting rope", only "half the back's done", and it "is going dull". The safe place is slower than the dangerous one, and the text doesn't say why. Give the field a reason that is time, not luck. Use what you've already planted: `start` #15 "6:30 they walk her round the field". In `pull` #5 or #6, make them start walking *Lacey* round the field ("they're walking me round the field. like her. once round and then the torch"). That one lap is her time to cut, in front of everyone.
3. **`last_sheaf`: why is it lost?** Mrs. Ostler says "we'll wait. we always wait". If the town waits outside a locked door, Lacey has all the time she needs, and the reader will think "she'll just finish". The ending needs a last beat that follows from the rules already shown. You've already planted warmth as the sign of joining (`torch` #2 "the back of my neck is warm", `settled_in` #3 "so hot", the deleted "so warm in here"). Use it: Tom's torch smoke comes under the door → it's getting warm → "my roots are going gold. the inch I had. it's coming back faster than the knife." That gives the title a meaning, and the cut in #10 becomes a clear loss instead of fog.
4. **Phone tricks: the path `start → field → pull → level_four` has none.** The rule is 1–5 per path. The obvious place: `pull` #3 "everybody stopped talking" → make it `{"from":"Lacey","silence":4}` right after #2, then "everybody stopped talking". The silence happens while the whole field goes quiet. That also gives `pull → last_sheaf` 2 tricks.
5. **`settled_in` #2 "my freckle": on 3 of the 4 routes into this ending there is no freckle.** It only appears in `field` #3. On `cut → back → settled_in` and `cut → torch → settled_in` the reader (and Dina) have never heard of it. Either move the freckle to `start` (for example in #5: "…with the little flip on the left. and my freckle, under the left eye") or replace "my freckle" with "my bangs" / "my face".
6. **`field` C2 "Let go of it. Do what Tom says, and we'll fix your hair after." is a throwaway.** Dina has just heard that Tom never eats and has straw-colored hair, and that the braid is warm and is *Lacey*. "Do what Tom says" goes against everything she knows. That's the "obviously losing choice" in Lessons from critics. Give it its own logic, in Dina's words: "Let go. Don't fight her in front of all of them. Light her with your hair still inside, and it burns with her." It has a sound reason (burn the link) and a hidden cost (the gold on Lacey is still the bridge).
7. **`torch` C2 "Tom said the fire's what finishes it": on the `cut → torch` route Tom never said that.** He only said "you'll feel so much better after tonight" (`start` #13). "light her and it's over" is only in `field` #6. Make it route-neutral: "Don't. Walk away with the torch. No fire, no 'after tonight.'"

## SHOULD-FIX

1. **Clue dumps in `start`.** #3–5 are three Lacey messages in a row, and #12–13 are two long ones (hunger + seeds + Mrs. Ostler + Tom). Lessons from critics: break them up with Dina. After #12, one short Dina line ("Since TUESDAY?") before Tom. That would also be a good place for Dina's "She looked at you like she couldn't place you?".
2. **`start` #1 "dina it's lacey".** After nine years Lacey is in Dina's contacts. A salon texts its regulars. Drop "it's lacey" and start with "dina. I'm hiding in…".
3. **Title "Come On In" is too close to Two Knocks' ending "Invited In"** (also Wren, and the catalog's flagship). Also, "two knocks on the door" (`cut` #5) word for word echoes the title of Two Knocks. Suggestion: rename the ending to "Company" (from "waving me in like I'm company") or "Dishes", and in `cut` #5 write "knocking. mrs ostler".
4. **"What did you delete??" (`settled_in` #7).** In the catalog this response follows a deleted message in 7 stories already. Here the deleted message is the best in the batch, so don't waste it on a stock reply. Let Dina answer what she saw: "Lacey. I read that. Where is 'in here'?" Then "nothing. sorry…" lands harder.
5. **`level_four` #3 "then the bangs".** On the `pull` route the straw lady "is a sheaf in a jacket now. her face isn't anybody's". Make it route-neutral: "the jacket went first. then her hair."
6. **`torch` #3 on the `field` route repeats the wrist-tying.** `field` #2 already told Dina that. And Lacey was standing right at the pole with her fingers in its head and didn't see the cut twine. Shorten #3 to "dina, her wrists. the twine's cut. she's standing up there on her own", and on the `field` route add "it wasn't cut ten minutes ago".
7. **Wheat in late October.** Wheat in Pennsylvania is cut in July, and by late October the stubble is usually turned under or sown with winter wheat. Add half a line: "the last sheaf's been hanging in the ostlers' barn since july" (in `start` #3), and the logic of the "last sheaf" gets stronger.
8. **`level_four` #9–10: the chill is good, but make it explicit.** "tom says he'll drive me" is creepy only if the reader remembers that Tom is "settled". That's fine. You could add one more Dina line: "I'll drive out. Don't get in his car." Optional.

**Keep as is:** the first message; "I did that on purpose, for your cowlick"; "You haven't been gold a day in your life"; "it hurts. like cutting a nail too short"; "Straw catches. You don't."; "she was facing the road this afternoon"; the deleted "help me it's so warm in here"; "gold. all of it. isn't it pretty"; the dishes in the double's jacket.

**Cover/wallpaper:** fine. For the cover (when there's a "yes"), no fire, no burning figure: a straw head with bangs is enough and safe for all ages.

## Round 2 (2026-12-19, fresh read of all 8 paths)

`build.py --check` is clean. 3 choices on every path, 4 endings (Level Four, Settled In, Company, Last Sheaf), one good. Every path is 40 messages, taps included. Phone tricks: 5 in the story, 1–2 on every path (the `field → pull` paths now have the silence).

**Round-1 must-fixes**
1. Who lights the fire: **resolved.** "tom held the torch out to me like nothing happened. I lit her" works after the bathroom and after the field. On the `pull` route it is the right beat: as soon as she has no gold left, the town treats her as the newcomer again.
2. Knife fast in the field, slow in the bathroom: **resolved.** The town walks *her* round the field ("once round, then the torch", Mrs. Ostler holding her elbow), and the C3 choice names the deal: "One lap." The time has a reason. It's luck no more.
3. Why Last Sheaf is lost: **resolved.** The smoke under the door, "it's getting so warm in here", "the inch I had. it's going gold. it's coming back faster than the knife." Now the waiting is the threat, and the rule (warmth feeds the gold while any gold is still on her) has been shown before (`torch` "back of my neck is warm", Settled In "so hot").
4. Phone trick on `start → field → pull → level_four`: **resolved** (silence 4 in `pull`, right as the field goes quiet).
5. Freckle: **resolved.** It's in `start` #4, so "my freckle" in Settled In lands on all routes. `field` #3 now confirms it up close and doesn't introduce it.
6. `field` C2: **resolved.** "Light her with your hair still inside, and it burns with her" is a real plan with a hidden cost. A careful reader may see the cost (the gold on Lacey is still the bridge), and that's fair.
7. `torch` C2: **resolved.** "No fire, no "after tonight."" is route-neutral.

**Should-fixes:** 1–7 done. `start` is broken up by Dina ("Since Tuesday? Lace, it's Saturday."), and the "it's lacey" opener is gone. The sheaf hung since July. Ending renamed **Company**, and there's no more "two knocks" echo. "then her hair". In the wrists line, Tom's "she did it herself just now" covers the `field` route. Should-fix 8 was skipped on purpose (the path is at 40). The chill still holds.

**New problems found on this read**
- `cut` #5–6 said "mrs ostler" twice in a row after the knock rewrite. **Fixed during round 2** (#6 now starts with her line).
- `level_four` #1 first read "nobody's holding my elbow now", which is wrong on the `back` route. **Fixed during round 2** ("I'm by the pole and nobody's looking at me now").
- `start` #3 had the straw lady (not the sheaf) hanging since July. **Fixed** ("the sheaf's hung in the ostlers' barn since july").
- Minor, not blocking: `start` #3 and #4 are still long, but now Dina breaks up every run, and nothing in them is a list of rules. On the `pull → level_four` route, cutting a whole head with a twine knife in one lap is a stretch, but it's exactly what the choice asks for, and the text doesn't pretend it's easy.
- Variety (from round 1, still true): this is a harvest-sacrifice skeleton, and it's Wren's 5th "town keeps a custom" story. It's not a catalog repeat. **Wren's next story must not be a town custom.**

| Item | R1 | R2 |
|---|---|---|
| Hook | 9.5 | 9.5 |
| Chills | 9 | 9.5 (the gold coming back faster than the knife) |
| Threat logic | 7 | 8.5 |
| Pivotal choices | 7.5 | 8.5 |
| Endings | 8 | 8.5 |
| Chat realism | 8 | 8.5 |
| Phone tricks | 7 | 9 |

**Score: 8.7 / 10. PASS.**
