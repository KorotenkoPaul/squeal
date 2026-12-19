# Two Cents: critic review, round 1 (2026-12-19)

**Score: 6.9 / 10. REVISE, with a change of shape** (pass is 8.5). It has strong images, a reader with real guilt, and the best solution beat in Wren's run ("shut your eyes and use his. you'll see your own hands"). But it breaks the brief: it's another entity with conditions, and its rules come from a speech by the reader. On top of that there are knowledge and timeline holes, and `half_fare` doesn't fit either of its two routes.

I read all 9 nodes and all 8 paths. `build.py --check` passes. Path lengths: 38–39 with taps, so all ≤ 40, with 1–2 lines of slack on each path. 3 choices on every path, 4 endings, one good one. Phone tricks: deleted message in `start` (all paths), knock in `shutter`, silence in `exact_change` and `eyes_shut`. That's 4 in total, and every path has 1–2.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | The note "DON'T KEEP THESE. I'M SORRY. TEXT ME." plus "why do I see a cotton field every time I shut my eyes". |
| Chills | 9 | "like through a dirty windshield", the deer that lay down, "me. I look so small", "he knocked. like a customer", "like the skin on milk", "so polite". |
| Threat logic | 6 | The rules hold together inside, but Doyle knows things he can't know, and the clock and distances don't add up (must-fix 2–4). |
| Pivotal choices | 7.5 | C1 (pass it on / don't) is a real moral fork. C2/C3 are tactical and fair. The reader's most natural option is missing (see the reshape). |
| Endings | 7.5 | Four different meanings. Paid in Full and Exact Change are strong. Half Fare breaks on both routes (must-fix 5). The title "Eyes Shut" is flat. |
| Chat realism | 7.5 | `start` is 6 messages of Doyle explaining rules (#7, 9, 10, 12, 14, 15), two pairs of them in a row. That's exactly the "rule dump" from lessons from critics. |
| American English | 9 | "half peck", "y'all still open?", "for his mama", "laid him out proper". |
| Author style | 8 | Wren's handwriting, and that's the problem (see below). |
| Rules 8/9 | 8.5 | Implied deaths without gore, a 22-year-old, not a child. "Magnolia & Moss" is a risk (must-fix 6). |
| Rule 15 / brief | 5 | See below. |

## The checks you asked for

### Is this another "entity with a condition" for Wren? Yes, and the purest one yet.
The notes' self-check ("not an entity with a rule you must obey, it's a dead man following his grave goods") isn't accurate, the same way it wasn't in the One Thousand Souls notes. Count them: (1) while you hold them, you see through his eyes; (2) he walks straight at the pennies, never stops, never runs; (3) they leave you only as change, taken fair; (4) he shuts the holder's eyes with them; (5) don't look him in the eye; (6) a living hand laying them on his eyes puts him down. That's six conditions, and Doyle reads four of them out in `start` before C1. It sits next to Two Knocks (can't come in uninvited), Tally Ridge (counting), The Lake Talks (drawn by light), Odd Sock (takes one of a pair), No Photography (one step per look) and Asked Nothing (only yes). On the same shelf it reads as a template. On top of that, "a slow walker that follows whoever has the curse, and you get free by passing it on" is the skeleton of *It Follows*. The notes flag it themselves, and the flag doesn't cancel it.

**How to reshape it (keep the pennies, Asa, the peaches, Lottie and Doyle):** move the engine from "solve the creature's rules" to **"who pays the debt"**. The reader is the one who passed the curse. That's the most interesting thing in the draft, and right now he's only used as the rulebook.
1. **Cut the rules speech.** Doyle knows only what he went through himself: the field when he shut his eyes, the ditch (they came back), and that he got loose by paying with them. No "don't look him in the eye", no "he shuts their eyes", no recipe. Lottie and the reader **learn the rest from things that happen**: the deer (she sees it herself through his eyes, not in Doyle's story), the grandson in the recliner (she finds it out herself: a newspaper item, Shug's clerk, the neighbor at Hightower). It's cause and effect, the way it worked in Curtain Bangs, not a ban to obey.
2. **Give the reader his own way to pay.** The most natural thing for a guilty Doyle to type is missing: *"I'll come back and buy them off you."* He's 1.5 hours away, and the walker is an hour away. That's a real clock, and a choice with a cost to *him*, not a rule puzzle. Suggested forks: C1 "Spend them on the first customer" / "Hold on. I'm turning around, sell them back to me"; C2 (on Doyle's route) "Meet me on the road, halfway" / "Hide behind the shutter till I get there"; C3 the scene by the pennies, where shutting his eyes becomes *Lottie's* idea (her #16 already exists), not the reader's tip.
3. **The endings get moral weight:** Exact Change (a stranger pays), Doyle Pays (the reader pays: Doyle gets there, buys them back, and his last message comes in through *his* windshield), Paid in Full (they shut his eyes together), Eyes Shut. That way the walking dead man is the scenery, and the engine is guilt.

This keeps the walker, but the creature's rulebook stops being the heart of the story, and the It Follows parallel weakens: that's about running away, this is about whether you hand over the bill.

### Is Doyle, the stranger who passed the coins on purpose, plausible as someone who texts the hero? Mostly yes. It's the best part of the idea, with two gaps.
Plausible: he chose an honor box so he wouldn't have to look her in the face, which is cowardice. He left a note because he has a conscience. "Can I call you?" / "I've got customers. type" settles why they're texting. The deleted "you did this to me on purpose" is the right blow at the right moment. The gaps:
- **The note contradicts itself.** "DON'T KEEP THESE" when they can't be thrown away, only spent, which means "pass them on to somebody else". Doyle is telling her to repeat what he did. That's strong, but then say it out loud. Make the note "SPEND THESE. DON'T KEEP THEM. I'M SORRY. TEXT ME.", or have Lottie catch the meaning: "don't keep these. you mean pass them on."
- **Why he left his number.** One line from Doyle: "I got ten miles down the road and couldn't stand it. I couldn't come back and look at you. I could leave a number." Without it, the reader takes a role whose motive the story never explains.

## MUST-FIX

1. **The brief: change the shape** (see above). At a minimum, without rebuilding the tree: cut Doyle's rule messages #12 (second half), #14 and #15 down to his own experience. The deer and "don't look" go into Lottie's own vision (`waiting` #2 / `customer` #4: "eyes shut: a deer in the cut field. it's looking right at me. at him. it just lay down"). And give the reader an option where he pays himself.
2. **Who-knows-what: where does Doyle know all this from?** In `start` #9–10 a stranger who got the pennies in his change at Shug's knows the name Asa Tolliver, the year 1931, the gravedigger and the jar, the grandson in the recliner, and the nephew who cashed the jar. None of it has a source. Give one in half a line ("the girl at Shug's told me where the jar came from. it was in the paper: man found in his recliner, pennies on his eyes"), or cut the name and date down to what he could have seen (a headstone through the dead man's eyes: "TOLLIVER. 1931.").
3. **Why after ninety years?** The jar sat for 90 years and nothing happened. Then the grandson dies. The rule says "while you hold them", so what changed? One clause: "he was sorting the jar for a coin dealer, held them up to the light". And: 1931 + 90 = 2021, but it's 2026 now. Say "ninety-some years" or "near a hundred".
4. **The clock doesn't add up on the `customer` route.** At C1 the dead man is 4 miles away ("maybe an hour"). In `customer` #1 the van pulls in right away, and three messages later he's at 300 yards (#4). That's 3.8 miles in a minute. Either put a gap before the van ("forty minutes. nobody. then a car") or move him closer in `start` #13 and change Doyle's "an hour" to match. The same goes for `waiting` #2 "2 miles" right after C1: add "it's been half an hour".
5. **`half_fare` breaks on both routes.**
   - From `shutter` ("Put one on the eye you can reach. Then roll the shutter up and get the other"): #2 "he straightened up and I couldn't reach the other one and I ran. I'm in the stand with the shutter down". She was already *in* the stand, on her knees. Ran where? Rewrite: "rolled it up and he straightened. couldn't reach. yanked it back down".
   - From `given` ("Run. Buy them back off him for a dollar"): the purchase is missing entirely (does the boy take the dollar? he's already looking at him!), and so is how she ended up behind the shutter. "the crack" (#5) and the dead man's height were never set up on that route (they're in `waiting` #4–5). The clean fix is to send `given` C3 to its own node, or else to `shutter`, with one bridging line ("bought them back. boy thinks I'm crazy. he's back in the van. I'm in the stand, shutter down to a crack").
   - #6 "sun's going down" two messages after noon. Mark the jump ("hours now. sun's going down") or change the line.
6. **"MAGNOLIA & MOSS"** is a very common name for real florists and boutiques in the US South, so it's a risk under rule 8 (real brands). Pick an unusual made-up name and search it before you use it. Check "Shug's Gas & Grocery" the same way.

## SHOULD-FIX

1. **`customer → rows`: what happens to the boy?** He's standing with his hand out while the dead man is at 300 yards. In `rows` #1, add a quarter of a line: "told the boy keep the two cents I owe him, sent him off". Without it, the reader worries about him and the story forgets him.
2. **The height on the `customer` route.** "he's tall" is only in `waiting` #5. On `customer → rows` the crate in `rows` #1 "so I can reach" comes with no reason. Move "he's tall. through his eyes everything looks too low" into `customer` #4.
3. **The title "Eyes Shut"** is just a description. Keep the money theme the other three have: "Exact Change", "Half Fare", "Paid in Full", and then something like **"Keep the Change"** or **"Two for One"**.
4. **`given` C3 "Stay where you are…"** — Doyle's line "you're just one more person looking at it" is strong. But "Lottie, get inside" in `exact_change` #3 contradicts the choice (she's already staying put). Change it to "Lottie, don't look."
5. **"Taken fair" through an honor box.** Lottie never took anything from Doyle's hand. She emptied the box. Let Doyle say it outright: "you took it when you emptied the box. that's fair." Otherwise the reader will ask why the boy in the van has to be handed change.
6. **Del (Unclaimed) and Doyle** in one batch: two short D-names for the reader. Space them out.

## Verdict
As a draft for the catalog it's well written and close to passing on craft. But it's Wren's seventh rules story, and the brief asked for something else. Without the change of shape (or at least must-fix 1) it doesn't get past 7.5, whatever else is fixed.

## Round 2 (2026-12-19, fresh read of all 10 nodes and 8 paths)

`build.py --check` is clean. Paths are 39–40 with taps. 3 choices on every path, 4 endings, 1 good (Paid in Full). Phone tricks: 4 (deleted message in `start` on every path, knock in `stand`, silence in `exact_change` and `a_penny_each`). The reader is renamed Doyle → **Emmett** (no second D-name next to Del).

**Round-1 must-fixes**
1. The brief / shape: **resolved.** There's no rules speech. Emmett reports only his own night (the gray view, the man walking toward his motel, driving till 3, the dumpster, paying with them). The rest comes from events: what happens when he reaches you comes from a customer's gossip, Lottie sees the deer herself, and the method ("shut mine and look out of his") is Lottie's own idea in `rows` and `stand`. The engine is now **who pays**: C1 is a stranger vs Emmett turning around, C2 is the boy vs Emmett, or Lottie alone vs an hour at the shutter so Emmett can pay, and C3 is the method, or the boy vs Lottie. Keep the Change, where the reader pays, is the new ending. The It Follows shadow is much weaker: nobody is running away here, they're deciding who takes the bill.
2. Who knows what: **resolved.** The jar, the recliner, the coin man and the nephew all come from the gossiping customer, which is natural at a stand like that, and Emmett's "Where's the jar now?" breaks up the telling. No names or years Emmett couldn't know.
3. Why now: **resolved** ("sorting it for a coin man, holding them up to the light"). No "ninety years" anywhere.
4. The clock: **resolved.** He's 1.5 miles away, "forty minutes, maybe". `customer` opens "half an hour. nobody." and has him a quarter mile off, which comes to ~2.5 mph. Emmett is 90 minutes out and the dead man arrives "most of an hour" ahead of him, and that gap is what C2 on his route is about. Emmett's line in `stand` ("as fast as I can") is true on both routes into it.
5. `half_fare`: **resolved by removal.** The `given` buy-back now goes to Paid in Full, whose text works on all three routes (crate, rolled-up shutter, mailbox). "nobody's holding them now" settles the boy.
6. "Magnolia & Moss": **resolved.** It's now "Sweetgum & Sons" (no hits in content, no florist found in a web search), and Shug's → "Pettibone's Gas & Grocery". New names grep-checked: Emmett, Arliss Vick, Mt. Gilead, Pettibone's.

Should-fixes taken: the boy is sent off ("nobody in the drive"), the height is on the customer route, "Eyes Shut" → **"A Penny Each"**, "Lottie, don't look." in Exact Change, "taken fair" through the box ("the minute you emptied that box"), and the note now says "SPEND THESE. DON'T KEEP THEM."

**New problems found in round 2**
- Three Lottie messages in a row in `start` (nephew / grain bin / deer). Fixed during this round: added Emmett's "Where is he now?", and cut `coming` by one line to stay ≤ 40. Re-checked: build clean, 39–40.
- Small: on the `given` → Paid in Full route the purchase from the boy happens between the choice and "pennies in my hands". The choice text names it and the ending confirms nobody else holds them, so I accept it.
- Small: in Keep the Change, Emmett walks up to the shutter right beside the dead man. It's brave, and "I'm not looking at anything but the crack" covers it.
- Watch for it in the batch: the deleted message and the knock work, but Wren leans on silence in two endings. That's within the limit.

**Score: 8.6 / 10. PASS.** The reshape does what round 1 asked for: the rulebook is gone, the guilt drives the choices, and the new ending, where the reader pays and the honor boxes stretch "between here and spartanburg", is the coldest last line in the story.
