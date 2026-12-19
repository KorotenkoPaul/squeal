# Tell the Bees: notes (Wren Ashby)

Horror (folklore), fear 3, interactive, **2 parts**. Sayler, Tennessee (invented town), a commercial bee yard, at noon and in the afternoon. Part 1 is a Tuesday, part 2 is the Thursday after.

- **Left:** Della Price, 20s. She has worked Earl Haskell's 214 hives for six summers.
- **Right (reader):** **Lyle Stroud, the funeral director** (Stroud & Sons). His father sold Earl a prepaid funeral in 2009. Item 14 of that plan was "telling of the bees, 214 colonies, black crepe", and Earl's son Martin struck it out. This is a new reader role. He isn't family, a friend, a coworker, a neighbor, a stranger, a dispatcher, a therapist, a patron, an ex, a professor or a vendor of the hero's. Lyle gives no rules. He reads two lines from his own file and asks questions. The rules come from what Della saw Earl do in 2019, Earl's saying about money, and what happens in the yard.
- **Why texting:** Della is standing among the bees. "open your mouth out here and they're in it" (P1 start #9). In part 2 they're on her, or on Martin's lips.

## The rules (author's truth)
1. **The bees must be told** when their keeper dies: three knocks on every lid, his name, that he won't be back, and *who keeps them now* (P1 start #10; the "third part" in `tell` and `veil`; Item 14's underlined line).
2. **Bees carry the news to the dead.** "so the bees can go tell her" (P1 start #11). Nobody told them, so nobody told Earl. For nine days he has been walking his rounds *inside his bees*: a man-tall column of bees going hive 1 to 214 (P1 start). Wearing his veil makes you the thing he is looking for (P1 C1).
3. **The telling must be true.** A false telling doesn't take (P2 `d_give`, `m_tell`: "they didn't believe it").
4. **The keeper tells them of every coming and going** (Item 14, P2 start #9). The bees go to whoever they were told keeps them, and that person goes where they go (P2 `d_keeper`, `m_keeper`, ending Keeper).
5. **"A bought bee don't stay bought."** Earl traded and never sold (P2 start #5). Bees sold for cash go after the seller (ending A Bought Bee). A keeper who *says* he sold them stays bought: he becomes the new walker of the rows (ending Every Coming and Going).

## What part 1 decides and how part 2 restates it
The format has no carry between parts, so the part-1 decision is something part 2 asks the reader to say again.
- Part 1's second choice decides **one fact: who the bees were told keeps them, Della or Martin.** Each part-1 ending says it in plain words: His Chair and Three Knocks give "Della keeps them now", On Speaker gives Martin's "I keep the bees now", Per Family gives "Martin keeps you now".
- In part 2 the yard comes up at once and "it's going for whoever keeps them" (start #14). **Part 2's first choice is Lyle repeating that fact**: "they're coming for you, Della. You told them you keep them" / "they're going for Martin. He's the one they were told keeps them." The reader is the one who gave the advice in part 1, so remembering it is natural for Lyle. The choice then sends part 2 into two different trees: bees on Della (`d_keeper`) or bees on Martin (`m_keeper`). That is how the part-1 choice matters.
- Everything else in part 2 is the same on every part-1 route: the bees have flown since Tuesday, the truck, the check, Earl's saying, Item 14's second line.
- Engine option for Swift (not needed): a per-part `carry` (part-1 ending → part-2 branch) could pick the C1 branch automatically. Then the restating choice could be replaced by a single line.

## Branch map
**Part 1** (2 choices on every path, 4 part endings; first choice after 16 messages)
- start → "Take the veil off…" → `veil` → "Walk up on the porch… it's you" → **His Chair** (Della) / "Call Martin… make him say it" → **On Speaker** (Martin)
- start → "Knock on 41 and tell them…" → `tell` → "Tell them it's you" → **Three Knocks** (Della) / "Tell them Martin" → **Per Family** (Martin)

**Part 2** (3 choices on every path, 4 endings; first choice after 14 messages)
- start → C1 (restates part 1) → `d_keeper` / `m_keeper`
- `d_keeper` → "Go with them" → `d_go` → "Get in the truck" → **Keeper** / "Tell them the whole truth first…" → **The Telling**
- `d_keeper` → "Tell them they're given away…" → `d_give` → "Make it true… a trade" → **The Telling** / "Let Martin have his check" → **A Bought Bee**
- `m_keeper` → "Type it out for him" → `m_tell` → "Tear up the check… a trade" → **The Telling** / "If he sold them, let him say he sold them" → **Every Coming and Going**
- `m_keeper` → "Smoke them off him" → `m_smoke` → "Tell them you'll keep them" → **Keeper** / "Let him go" → **A Bought Bee**

Endings (part 2):
- **The Telling** (good). Martin trades the bees for Lonnie's old flatbed, Della tells them all of it truly, and they load quietly. Della stays. **Chill:** a beard of bees appears on the funeral home's glass door, and twenty minutes later a death call comes. Earl's bees are on a truck headed north: "those aren't his." Then they're back on the door, and nobody has called yet. It follows from rule 2: bees carry news of the dead. The text doesn't depend on the route (all three routes name Lonnie the keeper and end in a trade).
- **Keeper.** Della rides off with the hives. She never told them when she'd be back, so she can't come back. She deletes "lyle I don't want to go": "you can't tell them that".
- **A Bought Bee.** Martin leaves with the cash, and the whole yard follows his car down the highway. "how do I tell them" / "9 days, Lyle. that's how long they waited on Earl."
- **Every Coming and Going.** Martin truthfully says "I sold you" and becomes the walker. At 3 a.m., covered in bees, he starts at hive 1 again.

Part-1 endings each end on a different small chill: the warm veil, bees walking on Martin's name on the screen, a bee waiting "to be told something else", and a keeper who is 1,700 miles away.

## Message counts (node messages + taps)
- Part 1: veil>chair 39, veil>speaker 38, tell>keeper 37, tell>family 37. `messages` = start>veil>chair (39).
- Part 2: 39–40 on every path. `messages` = the longest path (40).

## Phone tricks (STORY_FORMAT, 3 in the story)
- P1 start: `silence: 4` right after "he always started at 1": she stops typing as the column gets near.
- P1 `tell`: `knock: 3` on "three knocks on the lid". The phone knocks with her on the hive.
- P2 Keeper: `deleted: 3` on "lyle I don't want to go".

## Wallpaper
P1 shared: flower, hat, document, tree. Endings: chair (chair, mask), speaker (phone, sms), keeper (door, star), family (road, plane).
P2 shared: flower, hat, car, clock. Endings: telling (door, cross), keeper (road, suitcase), cash (dollar, plane), rows (lamp, moon).
(No bee doodle in DOODLE. If design adds one later, it belongs in the shared set of both parts.)

## Variety check
No rules list (rules come from an act Della remembers, one contract line and a saying), no night road, no police, no fake authority, no invader, no armed man, no silence ritual (the telling is speech), no crowd siding with a villain, no water, no theft or heist (the sale is legal, and that's the point), no wedding, no addiction, no knock-on-the-door, no hospital or museum, no impostor or swap, no letters, no copied voice. No counting entity (the hive numbers are Earl's route, not something counting the hero). New mechanism: **a dead man walking his rounds inside his own bees, and bees binding whoever they're told keeps them.** Daytime workplace that turns: noon, 88°F, a bee yard. Names checked against the catalog and drafts (Della, Lyle Stroud, Earl Haskell, Merle, Martin, Lonnie Redd, Mrs. Abernathy, Sayler; "Ansel" was taken by Letting Go and changed).

## Where a voice note or video would help (only with the owner's yes)
- P1 `veil`: a ≤10 s circle video, the green porch chair with the veil "sitting" on a column of bees, at noon. Seen from the honey house door, shaky, with a loud hum.
