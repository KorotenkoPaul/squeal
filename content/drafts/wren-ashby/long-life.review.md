# Long Life: critic review, round 1 (2026-12-19)

**Score: 7.5 / 10. REVISE** (pass is 8.5). This is Wren's most honest folklore piece in a while. It's a real death omen, not a rulebook, and the danger is a plain hung tree. The coat that "hung down to its knees" on a 6'4" man is a fair-play clue, and readers will catch it a beat before Rae does. The last line of Long Life ("I'd like to know how old I looked") is one of the best in the batch. The problems: the story's own reason for texting (only from the tailgate) is broken in almost every node; one shared ending doesn't fit one of its routes; three "don't look at it" beats bring back a rule the catalog already has; and the heroine's double and the window figure repeat Wren's last two stories.

I read all 10 nodes and all 8 paths. `build.py --check` passes. Path lengths, taps included: 39 / 38 / 40 / 37 / 39 / 36 / 40 / 37, so all are ≤ 40, but **two paths are at exactly 40**. Fixes on `told→under` and `quiet→under` have to replace lines, not add them. There are 3 choices on every path and 4 endings, with two survivals (Long Life is the good one, Left Hanging is the cold one). Phone tricks: missed call in `start` (all paths), deleted message in `under`, silence in Hung Up and in Face. That's 4 in total (≤ 5), and every path has 1–3.

| Item | Score | Note |
|---|---|---|
| Hook | 8.5 | A missed call → "is morning the bad one or evening?" → "he was standing right next to me". The hook lands in 5 messages. |
| Chills | 9 | "the coat hung down to its knees", "I keep wanting to walk up there and look", "on me it's past my knees", "it's my height" (deleted), "I look so calm", "I'd like to know how old I looked". |
| Threat logic | 7 | The omen plus a natural danger is clean. But the ending chain doesn't hold on `landing → Hung Up` (MF 2), and "looking" becomes a rule nobody set (MF 3). |
| Pivotal choices | 8 | C1 (tell/keep quiet) is excellent. Telling is what puts the coat on her. The C2 "morning's lucky" reasoning is off (SF 2). |
| Endings | 8 | All four are different in meaning. Hung Up is the thinnest (7 messages). |
| Chat realism | 6 | The tailgate rule breaks the realism almost everywhere (MF 1). |
| American English | 8.5 | "hung up", "skid trail", "take a strain on it", "mémère". It's authentic Maine. |
| Author style | 8 | Atmosphere of place, lore assembled from facts. |
| Rules 8/9 | 9.5 | Death only as a cut-off. The dead face (gray, needles, eyes open) is fine at 16+. |
| Rule 15 (variety) | 6.5 | A double with the heroine's face right after Curtain Bangs, a death omen right after Sitting Up, a figure at the window after Still Awake. See below. |

## The questions you asked

**Is the fetch another "entity with a condition" for Wren (forbidden)? Not at its core, but the draft lets one slip back in.** At its core it's an omen: it shows *who*, it has no "if you do X, it may Y", and the reader obeys nothing. The deaths come from the tree. That's the right fix for Wren's habit, and the notes describe it correctly. But three beats turn it back into a creature with a rule:
- `under` C3: "Drop the chain and walk out. Don't run. **Don't look at it.** Just walk." → Long Life. The other option → Hung Up, where the death is preceded by "it's looking at me. it's my face".
- `refuse` C3: "Don't sit up. **Don't look.**" → survives. "Look." → Face, dies.
- So, as the reader experiences it, the rule of the story becomes "look at its face and you die". That's both a "condition" and a repeat of **Two Cents** (avoid-list: "don't look it in the eye"; Two Cents choices: "anything but his eyes", "one more person looking at it"). See MF 3.

There are also two adjacencies on Wren's own shelf. **Sitting Up** was a death omen too (tokens foretelling a death, staged there; real here). **Curtain Bangs** was a double with the heroine's face. Neither is a repeat of skeleton, but three Wren stories in a row are about "a sign or a copy of you foretells your end". SF 1 is about where to put it on the shelf. Wren's next story should have no omens and no doubles.

**Is the English-teacher reader plausible? Yes, mostly, but "why tonight, why him" needs one more fact.** Good: she wants a single fact of lore (morning or evening?), and he's the one person who taught it to her. He remembers her ("Eleven pages on the banshee"), and he's remote and has no rules of his own, so he isn't "the old man with the rules". Two gaps:
- **Why not just look it up?** If texts only go from the tailgate, there's no data for a search. The text never says so. Add it to `start` #2: "no data up here, can't even google it. texts only go if I stand on the tailgate". If MF 1 changes the coverage, make it "one bar, texts only, no internet".
- **"you gave us this number for the Macbeth project"** is a teacher giving students his personal cell. It's plausible for 2014, but a careful reader may find it off. Better: "you gave us your number senior year when you wrote my recommendation" or "it's still in my phone from the Macbeth project, the group chat". That's one changed line.

## MUST-FIX

1. **The reason for texting ("only from the tailgate") is broken in almost every node.** The prologue and `start` #2 say "a text only goes through if you stand on the tailgate". Then she texts from the bunk by the window, unable to sit up (`refuse` #4–6), from under the tree with the chain (`under` #1–7, `hung_up` #1–4), from the landing holding Duke (`landing`), and from the camper while Dutch scrapes the pan (`quiet` #6). Fix it once, in the prologue and `start` #2: "Up there, calls drop. Texts get out if you're at the landing, barely." Also say the landing is where the camper, the horse line and the bottom of the skid trail all are, and that the hung spruce is "a hundred yards up the trail, I can see it from the camper step". Then `under` and `hung_up` (up the trail) need one acknowledgment, for example in `under` #1: "first light. I'm at the tree with the chain. one bar. if this doesn't send—". Those are replacements, so they fit within 40.
2. **Hung Up doesn't fit the `landing` route.** In `landing`, Dutch is under the tree wrapping, and the fetch is "standing beside him". The reader says "Take Duke up". Then `hung_up` #1 is "I'm under it". Why is Rae under it with a horse (you'd bring the horse to the end of the chain, not under the tree), and where is Dutch when the beech goes? As written, either Dutch dies too and nobody says so, or he vanishes from the scene. Either:
   - **(a)** make `landing` C3 send her up *without* Dutch under it: change `landing` #5–6 so Dutch has walked out to clear the chain from the other side and is yelling for her to bring Duke *and* hold the butt end, so it's Rae alone under the tree. Then "I'm under it" fits both routes. Or:
   - **(b)** split it: `hung_up` (from `under`) and `hung_up_landing`, where #1 is "Dutch put the fouled end in my hand. 'hold that.' he went for Duke's head. I'm under it". That's a 5th ending node with the same title. Check how `wallpaperEndings` / the "Ending N of M" counter treat a shared title (the same issue as Unclaimed MF 2). If the build counts 5, give it its own title ("Thirty Seconds").
3. **Remove the smuggled "don't look" rule.** In `under` C3 change it to "Drop the chain and walk out. Don't run. Just walk." (no "don't look at it"). In `hung_up`, make the cause the tree, not her gaze: #2–3 "it took its hands out of its pockets. it's helping me wrap the chain. it has my face. I look so calm." Its calm help is scarier than its stare, and it's in character for an omen ("walks the last walk ahead of them"). For `refuse`, keep the Face choice, but give it a reason that isn't "look at it": Duke is screaming and tangled on the line, and someone has to go out to him. C3 becomes "Stay in. Blanket over your head, Duke can scream till light" / "Go out to Duke before he breaks his leg on the line. Don't go near the trail". Face then becomes "she went out for the horse, saw its face, and followed it up". That's the pull set up in `start` #12, not a look-rule. It also fixes SF 3.
4. **The reader's line "Morning's the lucky time" (`told` C2) misuses the lore the reader himself taught.** A fetch *seen* in the morning means long life. Working in the morning isn't lucky. Coming from the English teacher who gave the lesson in `start` #4, it reads as an error by the author, not by the character. Give the option its own sound reason and cost: "Set it at first light, fast, before Dutch is up the trail. Thirty seconds under it and you're out. If it's his, he's never under it." That's an honest bet that it's Dutch's.

## SHOULD-FIX

1. **On the NEW shelf, don't place Long Life next to Curtain Bangs** (heroine's double) **or Sitting Up** (death omens). Add to the avoid-list for Wren: "doubles with the heroine's face" and "death omens of any kind". The notes already add fetches, but the pattern is broader.
2. **The figure pressed to the window** (`refuse` #5–6, `face` #3) is the third in the catalog (Two Knocks: the figure in the window; Still Awake: "a woman standing in your window"). It's strong here, but you can make it this story's own: no glass, just the plaid **hanging on the camper door hook**, where Dutch's coat should be. She's wearing the coat. It's a quieter, more Wren-like image, and it carries straight into MF 3 (going out the door to Duke).
3. **`refuse` C3 "Look"** is currently near an obvious loser (you look at a death omen). The MF 3 swap gives both options a real reason and a real cost (the horse versus her).
4. **`quiet → under`: who's there?** Rae "got up before he did", but `under` #1 says "first light", which is when Dutch planned to be up. Then Long Life says "we were both clear… Dutch either. Duke's shaking". On this route, where were Dutch and Duke? Replace `under` #2 (it fits both routes) with: "the beech groans every time the wind moves. Dutch is coming up the trail behind me with Duke, he's mad". That's one line and the same count.
5. **`under` #6, deleted "it's my height"**: perfect. Keep it. It's the one beat where the trick does story work.
6. **Hung Up is 7 messages and the thinnest ending.** There's room on the `quiet→under` path (37) but not on `told→under` (40). If MF 3 rewrites #2–3, the ending gets its image without adding lines.
7. **The description ends with "Her old high-school English teacher once taught her what that means."** Fine. It just describes the reader in third person, which other stories don't do ("You're in bed in Columbus" uses second person). It's a style choice, so leave it if Wren likes it.
8. **Real names:** Maine, "Mass", Belgian horses (a breed, not a brand), *Macbeth* (public domain). Tenney Ridge and Corrigan Valley are invented. Fine.

## Round 2 (2026-12-19, fresh critic, draft 2)

I reread all 10 nodes on all 8 paths. `build.py --check` passes. Paths (taps included): 39 / 39 / 40 / 37 / 39 / 36 / 40 / 37. The two 40s are the same paths as in round 1, and every fix on them replaced a line rather than adding one (`under` is still 7 messages). There are 3 choices on every path and 4 endings. Long Life is the good one, and in Left Hanging she survives. Phone tricks: the missed call (`start`, all paths), deleted (`under`), silence (*Hung Up*, *Face*). That's 4 in total, and every path has at least 1.

**Round-1 must-fixes**
1. Texting reason: resolved. The rule is now "one bar on a good day: enough for a text, never a call, and no internet at all" (prologue, `start` #2), and it holds in every node: the camper, the bunk, the horse line, under the tree. There's no tailgate anywhere.
2. Hung Up on the `landing` route: resolved. Dutch wraps the chain, then steps out to the far side to clear a knot and is out from under the tree. The fetch stays put ("waiting for him I guess", which is Rae misreading it). He yells for her to bring Duke and hold the chain on the butt. So "I'm under it" now means Rae alone, and Dutch is accounted for.
3. The "don't look" rule: resolved. No choice says "don't look", and nobody dies from looking. In *Hung Up*, the fetch calmly helps her with the chain and the tree kills her. `refuse` C3 is now about Duke tangled on the line ("it takes two to cut a tangled horse loose"). Both options have a real cost: leave Dutch to do it alone, or go out next to the trail. *Face* is the pull from `start` #12 ("toward the spruce"), not a look rule.
4. "Morning's the lucky time": resolved. The line is now "It had that coat on before he ever gave it to you. It's his, Rae." That's an honest misreading with a fair reason behind it, and it no longer misuses the lore.

Also done: `start` #2 now has "no internet, I can't even google this", and "you wrote my college rec and said text you if I got in. I never did" (a natural reason she has his number, and a nice character note). The figure at the window is gone: no window or glass in any node, and the mémère story now says "walked past her clothesline". `under` #2 places Dutch on both routes. The *Face* wallpaper `window` became `hourglass`.

**New problems found in round 2**
- *Left Hanging* (old #3: "we walked the horses down the skid trail… you have to pass the spruce") contradicted the camp, which sits at the bottom of the trail. I fixed it while revising: they load at the landing, and from there you can see up the trail to the spruce.
- *Face*: it wasn't clear what kills her once she follows the fetch. I fixed it in this pass by adding "toward the spruce" to #6 (one word changed, same count). Re-checked once.
- Nothing else found.

**Still open (not blocking)**
- Shelf: don't place it next to Curtain Bangs (a double with the heroine's face) or Sitting Up (death omens). The avoid-list now bans doubles with the hero's face, death omens and window figures for Wren's next stories.
- *Hung Up* is still the shortest ending (7 messages). The calm help with the chain gives it its image, so it's fine.
- Two paths sit at exactly 40. Any future edit to `start`, `told`, `quiet` or `under` has to replace a line, not add one.

| Item | R1 | R2 |
|---|---|---|
| Hook | 8.5 | 8.5 |
| Chills | 9 | 9 |
| Threat logic | 7 | 9 |
| Pivotal choices | 8 | 8.5 |
| Endings | 8 | 8.5 |
| Chat realism | 6 | 8.5 |
| American English | 8.5 | 8.5 |
| Author style | 8 | 8.5 |
| Rules 8/9 | 9.5 | 9.5 |
| Rule 15 (variety) | 6.5 | 7 |

**Score: 8.6 / 10. PASS.**
