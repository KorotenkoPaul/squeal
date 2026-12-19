# Toothache Tree: critic review, round 1 (2026-12-19)

**Score: 7.5 / 10. REVISE** (pass is 8.5). This is the most original Wren piece in a while. The folklore is real (plugging ailments into trees), the work is real (a sawyer wanding a yard tree for metal), and the horror is in the body rather than in a creature. The first image (a molar wired to a square nail, dropping on her boot) is one of the best hooks in the catalog. The reader's croup coming back to him at his desk is a superb beat, because the reader himself is hit. But the wood doesn't behave like wood: newer plugs are deeper than older ones. The beetle doesn't behave like the beetle: no emerald ash borer exits in October. The smoke behaves like a creature. And the good ending's disposal breaks the story's own rule. All are fixable with line swaps.

I read all 9 nodes and all 8 paths. `build.py --check` passes. Path lengths, taps included: seal→plug→* **38**, seal→burn→* **38**, cut→plug→* **40**, cut→heart→* **40**. On the `cut` paths, fixes have to replace lines, not add them. Each path has 3 choices. There are 4 endings, and Grown Over is the good one. Exit Holes is survival with a slow loss. Phone tricks: missed call in `start` (on every path) and silence 6 in `smoke`. That's 2 in total (≤5), and every path has ≥1.

| Item | Score | Note |
|---|---|---|
| Hook | 9.5 | "why are there teeth in it" → missed call → "a molar fell out on my boot. a person's." |
| Chills | 8.5 | "it came up while I watched", "That's my croup. It came back to me.", "it's warm there. like a forehead", "if I put it in a tree there's nobody left who misses her". |
| Threat logic | 6.5 | The rules are clean in the notes, but the text breaks them: depth (MF 1), the rot in Grown Over (MF 4), and smoke with a will (MF 3). |
| Pivotal choices | 8 | C1 (seal / cut) and oak-vs-ash both have honest reasons and costs. `heart` C3 is undercut by Nils's own line (MF 6). |
| Endings | 8 | Four distinct meanings. Heartwood is the best. The title "Toothache Tree" is never paid off in the text (SF 1). |
| Chat realism | 7 | "on the floor at work" is a fine first reason. It wears thin over 6+ hours and through his own croup (MF 7). |
| American English | 8.5 | "you haul", "cant", "kerf", "skid steer", "green-log sealer". It's authentic. |
| Author style | 8.5 | Atmosphere of place, lore built from facts, no old-timer handing over rules. That's what Wren was asked to do. |
| Rules 8/9 | 9 | Body discomfort and grief, no gore. A human molar is fine at 12+/16+. See the App Store note below. |
| Rule 15 (variety) | 8 | New setting, new reader, new mechanic. Small adjacencies: hair as the thing inside (Curtain Bangs), a dead man's belongings carrying his burden (Two Cents). |

## The questions you asked

**Is "an illness returns to its owner if alive, else into her" an "entity with a rule/condition", or a curse passed on (banned for Wren)? At its core, neither. But two beats make it read like both, and they need a small reshape.**
- **Why it's fine at the core:** nothing in it wants anything, and it has no form. It's folk *transference* (sickness put into a tree), and nobody is passed a curse by choice, sale or payment. Signe gets things by **exposure**: her thumb on a peg, dust in her eye, a rash where the slab touched her arm. That's contagion, which works like physics, and it isn't Two Cents ("you can only be rid of it as change").
- **What turns it into a creature:** `smoke` #2–3 and #8. With no wind, the smoke bends against the draft and seeks out "the only live thing". That's will and pursuit, and the avoid-list entry "smoke that bends toward the hero" was written from this draft. See MF 3.
- **What turns it into a condition:** the two-branch routing ("home if the owner's alive, else the nearest living body") is a rule the reader has to learn and game, which is Wren's habit. The text never actually says "nearest living body". It only implies it through the molar hitting her *boot* (`start` #4, #9), which is no contact at all, so the tooth seems to *choose* her. See MF 2.
- **Reshape (minimal, no new lines):** make it one folk idea, voiced once. **What comes out goes home. If home is in the ground, it stays on whatever it touches.** Owner alive means it goes back to them (Nils, `cut` #5–6). Owner dead means it sticks to the skin, eye or lungs it lands on (Signe), like lint. Then every symptom she has comes from a touch, the smoke is ordinary smoke that does what smoke does at dusk in a coulee, and there's no hunter and no curse.

**Is illness-as-horror (childhood croup and so on) OK for the App Store and not harm to children? Yes.**
- Rule 8 bans harm to children on screen, and a child in danger off screen in any ending. Here a croup that *ended* in 2001 comes back to a 31-year-old man as a barking cough. No child is in danger or appears in the story. Fever, a wart, a stye, a rash and grief are 12+ material. A human molar isn't gore.
- One soft risk, which is messaging rather than rating: the story's cure is folk medicine, and two lines brush past real care. `seal` #3–4: Nils says "urgent care?", Signe says "it's an hour. and tell them what". And Gran treated a six-year-old's croup with a lock of hair. Make it clear both *also* saw a doctor: `start` #13 "When I was six and had croup, after the ER, Gran cut a lock of my hair…". In `seal` #4, keep it as it is; it's a choice by an adult, which is fine. SF 4.

**Is the sawmill work plausible? Yes in texture (wanding for metal, end sealer, cant, quartersawn, skid steer, pallets and diesel on a green-oak burn pile), but four mechanics are wrong.** See MF 1 and MF 5, plus SF 2 and SF 3.

## MUST-FIX

1. **Depth and rings run backwards, against the story's own rule 5 ("deeper means older").** A plug with 131 rings over it is about a foot in. One with 25 rings is 2–3 inches under the bark. On a mill, the outer slabs come off first, so the 2001 peg would be opened before the 1895 one.
   - `start` #4 has the molar nail "a foot in" on the **second cut**. The first cut takes the bark slab, so the second is only a couple of inches deeper. It can't be a foot in.
   - `cut` #4 has Nils's 25-ring peg on the **fifth slab**, deeper than the 1895 nail.
   - Fix by swapping lines. `start` #4: "I'm into the log a foot and I hit a square nail. a molar fell out…". Keep "second cut" out of it. Then `cut` #4: "turned the log. first slab off the bottom face had a peg with blond hair in it. newer. only 25 rings over it". Turning the log exposes fresh outer wood, so a new face gives the newest plugs. The description also says "the second one her blade goes through". Change it to "one of the first her blade goes through" or "the deepest".
2. **The molar hits her boot, not her skin** (`start` #4, #9). If the rule is contact (see the reshape above), she has to touch it. `start` #4: "…a molar fell out on my boot. I picked it up. a person's. it was wired to the nail". And #9 "…it started when I picked that molar up". That removes the "it chose her" reading.
3. **`smoke`: smoke with a will.** Replace the seeking with real coulee physics. At sundown in a valley the air cools, stops rising and flows downhill along the ground, and smoke pools in the low spots. Parking downhill is the mistake the reader can see coming. Swap lines in place:
   - `burn` #3 "no wind at all. smoke'll go straight up. sun's getting low" (this plants the time)
   - `smoke` #2 "sixty feet off, upwind. it went straight up for ten minutes. now it's lying down"
   - `smoke` #3 "the sun's off the coulee and the air's going cold. it's running downhill along the grass. I parked at the bottom"
   - `smoke` #8 "175 years of it. every tooth, every fever, somebody's grief. it's on my skin, it's in my mouth. nils it all came down to the only person out here". "Only person", not "only live thing", since the grass, trees and birds are alive.
4. **Grown Over breaks its own rule.** Rule 4 says it holds only in a *live* tree with the bark closed. In `grown_over` #5 "what's left of your gran's oak is going back in the woods to rot on its own, sealed": rot opens every plug, and whoever walks through those woods in thirty years gets 175 years of ailments. Either Signe has to know that (a better chill for the good ending), or she has to do something else. Swap #5 for: "what's left of your gran's oak I'm leaving on the pile, sealed. nobody burns it, nobody saws it. it'll take fifty years to rot. I'll put a fence around it". Or leave the hole on purpose: "it'll rot in fifty years. I'll be gone. I keep thinking about who's walking in those woods then". That fits Wren: the good ending has a frost from the rules.
5. **Exit Holes: emerald ash borer doesn't emerge in October.** Adults chew out in late May through August. In Wisconsin, nine days after late September there are no fresh D-shaped exit holes. Keep the image and make it seasonal. The fall-and-winter sign of borer is **woodpeckers flaking the bark off ash to get at the larvae** (it's called "blonding"). Replace `exit_holes` #5 and #7:
   - #5 "I went out to the ash this morning. woodpeckers have been at it. they've stripped the bark off in patches for the grubs. one patch is right at the edge of my peg. chips all over the snow line" (or "the grass")
   - #7 "the whole trunk's going pale. it'll be dead by spring, and in june the beetles come out". #8 can stay. `plug` #3 already plants the D-holes and "a couple years", so add "woodpeckers have been hammering it all fall" to it.
6. **`heart` #6, Nils "Get that blade out of there"**, is a reader line that contradicts one of the two options he's then offered ("Leave the blade in it"). Change it to a question that leaves both options open: "What's wound on it?" or "Signe, stop. Can you breathe?".
7. **Why texting doesn't hold all day, or through his croup.** Signe starts "after lunch" in Wisconsin, and Grown Over ends at sundown (about 6:50 pm CDT, which is 7:50 pm in Charlotte). That means Nils is "on the floor at work" until nearly 8 pm while barking with croup in an open office. He would step out and call her. The cleanest fix is the croup itself: it makes your voice hoarse and every word sets off the bark. `cut` #6 (replace): "Signe, that's my hair. That's my croup. It came back to me. I can't even talk, every word sets it off". On the `seal` route, give Signe the reason: her jaw. `seal` #2 (replace): "nothing new. but the tooth's so bad my jaw's locked. couldn't talk to you if I tried. and a fever, 101". Both swaps keep the count.
8. **Counts.** `smoke` #8 says "170 years", but 1851 to 2026 is **175**. `seal` #5–6 and `cut` #7 say "a hundred years", but plugs ran 1851–2001 (150 years), and Signe has counted rings, so she'd know. Use "a hundred and fifty years" or "since before the Civil War". The notes also say 170. Fix them too.

## SHOULD-FIX

1. **Pay off the title.** "Toothache tree" isn't said anywhere. (It's also the real folk name of prickly ash, and a Wisconsin reader might know that, which is a bonus.) Give it to Nils in `start` #6 (replace): "Gross. Gran called it the toothache tree. I thought it was because of the acorns." It's a small family memory, not an old person handing over rules.
2. **`heart`/`heartwood`: a bandsaw blade doesn't saw through a hand-length iron spike.** It stalls or breaks, as `heart` #2 says. "Run it through" (`heart` C3) and `heartwood` #2 "it's through" aren't plausible. Make it "Back the blade out and split the cant open with wedges along the kerf. Get the spike out." Then `heartwood` #2: "wedges in. it split along the kerf. the cant fell open in two halves". Real sawyers would do exactly this.
3. **`heart` → `smoke`: a band blade is a loop on two wheels.** You can't drag the cant away with it in the kerf. Make the option "Cut the blade, they're thirty bucks. Drag the whole cant to the pile and burn it". Also, `cut` #8 "the heart boards are the money": the boxed heart (the pith) is usually the *worst* board. The money is in the quartersawn boards cut around it. Use "the quartersawn boards around the heart are the money".
4. **"101 on the shop thermometer"** (`seal` #2, `cut` #3) reads as the wall thermometer. Use "the first-aid kit thermometer". And add "after the ER" in `start` #13 (see the App Store note above).
5. **What about Nils?** On the `cut` route his croup is back. Then Grown Over and Exit Holes are all about Signe, and the reader's own cough is never mentioned again. `plug` is shared, so one line there works on both routes. Replace #5 ("What makes it hold?"), but keep its answer in #6 as Signe's own: "and you, nils. if anything of yours comes back, a live tree, your hair. there's oaks in charlotte". It closes the reader's thread, and on the `seal` route it reads as a warning.
6. **The August storm split the tree.** Didn't the split itself open plugs, in August at an empty farm? One clause in `plug` #6: "…shut tight till the storm split it, right between the pegs, and I sawed it open".
7. **`seal` #7 Nils says "Or it all goes on a fire"** and then is offered "Burn it" as a choice. That's fine (he's brainstorming), but it slightly pre-chooses. Better from Signe: "my neighbor burns anything that's bad luck. maybe if the tree's gone, what came out goes too". That keeps the burn idea out of the reader's mouth until he taps it.
8. **The burn route reaches Grown Over.** That works: #5 "nobody burns it" follows from her "that dust in my eye" in `burn` #4. The bur oak is introduced in #1 itself ("by my shop"). Fine.
9. **Names and places:** Wisconsin and Charlotte (real, fine). Hemlock Coulee is invented. Signe Brekke, Nils Lund, Anders and Kari are all unused. No brands: "green-log sealer", not a trade name. Good.
10. **Phone tricks:** 2, the minimum workable number. A deleted message would suit `heartwood` #6 ("I miss her so much"), sent and deleted by Signe, but the notes say it's left plain on purpose. Your call.

## Every path at a glance

| Path | Ending | Holds? |
|---|---|---|
| seal→plug→grown_over | Grown Over | After MF 4 (rot) |
| seal→plug→exit_holes | Exit Holes | After MF 5 (season) |
| seal→burn→smoke | Smoke | After MF 3 (coulee physics). "Somebody's grief" reads right as something she feels, though she never heard of Kari on this route |
| seal→burn→grown_over | Grown Over | Yes. The method was reasoned in `seal` #5–6 |
| cut→plug→grown_over / exit_holes | both | After SF 5, so Nils's croup is acknowledged |
| cut→heart→heartwood | Heartwood | After SF 2 (wedges, not the blade) |
| cut→heart→smoke | Smoke | After SF 3 (cut the band). "the oak's hissing" fits a cant |

With MF 1–8 done (all line swaps, and the `cut` paths stay at 40), I'd expect **8.6–8.8**.

## Round 2 (2026-12-19, fresh read of all 9 nodes and all 8 paths)

`build.py --check` passes. Path lengths are unchanged: **seal→… 38, cut→… 40**. Every fix replaced a line. 3 choices on every path, 4 endings, and Grown Over is the good one. Phone tricks: the missed call in `start` (on every path) and silence 6 in `smoke`, so 2 in total. Every choice reads as Nils's own message.

**Round-1 must-fixes:**
1. **Depth and rings: resolved.** In `start` #4 the molar is "a foot into the log", which matches 131 rings. In `cut` #4 she turns the log, and the first slab off the fresh face holds Nils's peg, with "only 25 rings". The heart spike is last. The cut order matches "deeper is older". The description now says "A foot into the log, her blade finds one with a human tooth wired to it."
2. **Touch, not choice: resolved.** "I picked it up" (#4) and "it started when I picked that molar up" (#9). The rule is said once, in `start` #14: "every peg I cut open lets one out, and it sticks to whatever it touches". The "goes home" exception is shown in `cut` #6 and named in `cut` #7 ("it went home to you… theirs stays on me"). Illness now spreads only by opening and touch.
3. **Smoke as a creature: resolved.** `burn` #3 plants "no wind" and "sun's getting low". The prologue puts her mill at the bottom of a coulee. In the ending, the smoke goes straight up for ten minutes, lies down, slides downhill with the cold air, and pools around the truck. The last line is "it all came down to the only person out here". It's physics, and the reader can see the parking mistake coming.
4. **Grown Over breaking its rule: resolved, and better.** The old log stays sealed, nobody burns it ("smoke's just dust that flies", which also answers the reader's "burn it when you're well" on the burn route) and nobody saws it. Then "white oak takes fifty years to rot open. I'll be eighty-four." That gives the good ending a frost that comes from the rules.
5. **The borer season: resolved.** `plug` #3 plants the woodpeckers "all fall for the grubs". In Exit Holes, the woodpeckers work her peg loose a quarter inch, the trunk is "going pale", and "in june the beetles chew their way out". The title still pays off.
6. **`heart` #6: resolved.** It's now "Signe, stop. Can you breathe?", which leaves both options open.
7. **Why texting: resolved.** On the cut route, croup ("every word sets it off"). On the seal route, a locked jaw.
8. **Counts: resolved.** 175 years (1851→2026) and "a hundred and fifty years" of plugging (1851–2001). The notes are fixed too.

Should-fixes done: "Gran called it the toothache tree", "after the ER", wedges along the kerf, "cut the blade loose", the quartersawn boards *around* the heart, the first-aid kit thermometer, the storm split "right between" the pegs, and the burn idea comes from Signe's neighbor rather than from Nils. Nils's own thread is closed in `plug` #5–6 ("My hair's in that tree too" / "there's oaks in charlotte"), and the line reads right on both routes.

**Fixed during this round (re-checked once):** my first draft of `plug` #5–6 said "Gran's lock of my hair is in there somewhere" / "if it comes out". That's false on the cut route, where his peg is already open. I changed it to the route-neutral "My hair's in that tree too" / "anything of yours that gets out of it, same as me". Grown Over #5 also gained "smoke's just dust that flies", so the burn route explains why she won't burn it. I re-ran `--check`, and the path counts are unchanged.

**New problems (small, none blocking):**
- `plug` #6 is now long: the rule, the storm and Charlotte in one bubble. It's fine to read, but it's the densest line in the story.
- On heart→smoke, the "no wind / sun's getting low" setup from `burn` #3 is missing. `smoke` #2–3 carry the physics alone ("went straight up for ten minutes… the air's going cold"), and that's enough.
- The phone tricks are still at the minimum of 2. A deleted "I miss her so much" in Heartwood remains an option for the owner.
- The acorn joke ("I thought it was the acorns") is a little opaque. It's harmless.

**Score: 8.7 / 10. PASS.**
