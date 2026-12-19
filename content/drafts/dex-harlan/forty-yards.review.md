# Forty Yards: critic review, round 1 (2026-12-19)

**Score: 7.6 / 10. REVISE** (pass is 8.5). The premise, the clock and the reader role are some of Dex's best. But 6 of 8 paths have no phone trick, the On Cue and Blue Coats endings have position and who-knows-what holes, and one firearm detail would make a reenactor wince.

I read all 11 nodes and all 8 paths. `build.py --check` passes. Paths are 37–40 messages, taps included (halt→ridge 37; halt→follow 38/39; deputy→fallout 38; deputy→caps 39/40). 3 choices on every path.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "royce dunning is in our line" → "he rammed" → "nobody rams. ever". Three short beats, and then the reader has the gun, the target and the time. |
| Tension | 8.5 | "nobody checks on a dead general till the bugle", "he just touched his hat brim", "somebody's yelling bravo". |
| Threat logic | 7 | One shot, one cap, a spare under the brim, the scripted fall as cover. All of it is stated before it's used. Holes are in the endings (must-fix 2–5). |
| Pivotal choices | 8 | C1 (loud vs quiet) splits the whole situation. C2 decides who takes the risk. `ridge` C3 is close to "obviously losing" (must-fix 2). |
| Endings | 8 | Four different meanings. The reader dying in On Cue is a new move for the catalog. Snap has a chill that follows from the borrowed uniform. |
| Chat realism | 8.5 | Short, chopped messages in the ranks. Phones in haversacks. Deputies 3–4 minutes out and unable to walk into a firing line. All realistic. |
| American English | 9 | "sarge called dress right", "gonna puke", "sutler tents", "golf cart". |
| Author style | 9 | Pure Dex: timer, tactics, every move has a cost, and it's not a theft (as the critic asked). |
| Rule 8 | 8.5 | No gore. The shot is one line and the fall is seen from a distance. See "firearms" below. |
| Rule 15 (variety) | 8.5 | Reader = target and the reenactment are both new. The closest echo is Shelter in Place (an armed man among similar-looking people), but the mechanics are different. |
| Phone tricks | 4 | Only Evening, Private has them (deleted + silence). **6 of 8 paths have zero** (must-fix 1). |

## The three checks you asked for

**Five endings?** The file has **4** (`snap`, `evening_private`, `on_cue`, `blue_coats`; `build.py` also counts `endings: 4`). The notes say 4 too. So there's no fifth, and the story keeps to the norm (3 forks, 4 endings, rule 1 in REVIEW_RULES). That's right. A fifth isn't needed: On Cue and Snap each come from two routes, and that's fine. If the author wants a fifth, it must come from a different C3 choice with its own meaning (for example, Jo takes the bullet), not from splitting an existing ending in two.

**Real firearm violence: no gore, and is it plausible?** Mostly yes, and well done:
- Blank powder in paper cartridges, "nobody rams" (real reenactment safety rules: the ramrod isn't used, and a ringing rod is a real tell). Biting the cartridge, a gray ball, capping only at "ready", a spare cap under the hat brim ("old trick"). All believable.
- "Forty yards" as the safe volley distance and "fires on my staff" are close to real practice (in real life they aim high, but a man in the line can just level his gun).
- On Cue: "that wasn't a blank" → the fall → clapping. Death only through the crowd's wrong reaction. Strong, and with no gore. Rule 8 is fine.
- **One realism mistake** (must-fix 3): "one slap on the hammer and that cap falls off". On a cocked or half-cocked musket, hitting the hammer is the surest way to fire it.
- For the cover and screenshots (rule 11): no musket or bayonet on the cover. A hat, a horse without a rider, or a field in smoke instead.

## MUST-FIX

1. **Phone tricks: 6 of 8 paths have none** (rule: 1–5 per path). Every path through `snap`, `on_cue` and `blue_coats` has zero. Two short beats fix it:
   - `start` #7, "…I heard the rod ring. nobody rams. ever": add `"knock": 1`. One buzz on the rod's ring, at the hook, gives every path one trick.
   - `on_cue`: replace #7 "I can hear your phone buzzing in the saddlebag" with a missed call from Jo, `{"from":"Jo","call":"missed"}`, then "I can hear it buzzing in your saddlebag". The reader *is* Clay, so a missed call from Jo shows up on the reader's own screen. It's the strongest phone moment in the batch, and it's free.
   With these two, Evening, Private has 3, which is still within limits.
2. **`on_cue` on the `ridge` route: Jo is standing next to Clay and texting "clay answer me".** C3 "Then I'm riding down with you" means she's next to the horse. After the shot she'd be beside him, not writing "your horse is just standing there… get up". The choice is also close to "obviously losing": Jo has just written "the whole field can see you too". Fix both: change the choice to "Stay up here with the deputies and pick him out. I'll ride down alone so they see me calm and nobody stampedes". Then Jo watches from the ridge, at a distance, like on the `fallout` route.
3. **`follow` #5 "one slap on the hammer and that cap falls off".** See firearms: hitting the hammer fires the gun. Write what a reenactor would do: "one flick and that cap's off the cone. they fall off if you look at them". Change the C3 choice text the same way: "Do it. Flick that cap off. Now, before he lifts the gun." `snap` #2 "snap. just the hammer. no bang" can stay.
4. **`blue_coats` #6 "he had a pocket full of balls": on its routes (`halt→ridge`, `deputy→fallout`) Jo never saw his pocket.** Who-knows-what error. Give the fact to the deputies: "his cartridge box is gone off the musket belt. deputies say there were more rounds in it". And "So he's not armed" from Clay should get an answer that is a threat, not a fact.
5. **`blue_coats` on the `fallout` route: Jo knows exactly where he stands ("two files down"), and Ames is next to her.** Why did they lose him? You need one line with a realistic reason, and black powder gives you one: "the volley went off and the smoke rolled back over us. when it cleared his spot was empty." Put it at #2 instead of "lost him". It works on the `ridge` route too (the crowd).
6. **`blue_coats` #8 "the whole company came to your barbecue in june".** Royce "has been banned since he sued me" (`start` #5), so he wasn't at the June barbecue with the company. Either "he came to your barbecue every june for ten years" (before the ban), or tie it to Hadley: "hadley was at your barbecue in june. hadley knows the way". The second also echoes Snap. And make #6 "his truck's parked in the same hayfield as yours" stronger: "his truck's gone from the hayfield". If the truck is still in the field, the deputies just wait by it, and the chill falls apart.

## SHOULD-FIX

1. **`on_cue` #1 "that wasn't a blank": how does she know?** On the `fallout` route it's a volley of 200 muskets, and one ball sounds the same. Give her a tell she can see: "his musket kicked. blanks don't kick like that." On the `ridge` route (halted, no volley), one lone shot is a tell in itself, so you can write "one shot. nobody else fired".
2. **Clapping on the `ridge` route.** The battle is halted, and "Folks on the hill are standing up. Everybody wants to know what happened" (`ridge` #4). Why do they clap at the fall? Add half a line to #4: "…the announcer told them it's part of the show" or "they think it's the finale". Then "just like you do every year" and "bravo" land.
3. **`follow` #4 "I'm off the horse."** The reader's character makes a key move on his own. On other routes dismounting is the reader's choice (`caps`, `fallout`, `ridge`). Here, better: "Deputies see me. They're coming down to you." And keep Clay on the horse, since he's the target Royce is looking for "through a gap in the tents".
4. **`evening_private` #2 "he knows it was me".** On the `follow` route Jo did nothing near him (she backed away), so "it" means nothing. Route-neutral: "he saw me. he knows I'm the one who called it".
5. **"Jo. What did you delete?" (`evening_private` #8).** This reply to a deleted message is already in 7 catalog stories ("Tam. What did you delete?", "Della? What did you delete?"…). The deleted message itself is good. Change the reply: "Jo, I saw that." Or no reply at all, straight to the silence. Also make it clear who deleted it: if it was Royce with her phone, that's close to avoid-list's "threat texting from the victim's phone". Safer if Jo deleted it herself ("so he won't see I told you").
6. **`evening_private` #5 "like at the campfire last night".** So Royce was in camp last night and Jo didn't know him then? One clause: "like at the campfire last night. I didn't know him in the dark".
7. **`halt` #5 "I've got his hat".** It reads as "I have his hat in my hand", especially next to `caps` "Knock that hat off". Write "I can see his hat".
8. **C1 "No halt. A deputy's coming…" → `deputy` #1 Clay repeats it straight away** ("Deputy Ames is coming… Three minutes"). Shorten the choice to "No halt. I'm sending a deputy through the trees. Keep your eyes on Royce", and keep only "Tan uniform. Three minutes" in #1.
9. **`on_cue` on the `fallout` route: where is Ames?** C3 "Ames goes in" leads to a shot without a word about Ames. One line, "ames was ten feet short", and the reader sees that his choice cost exactly those seconds.
10. **`snap` #8 "Hadley's been out sick since Thursday".** "Out sick" is work talk, and this is a hobby. "Hadley called off Thursday. said he had the flu" is better. Don't make it a text from Hadley's phone (avoid-list).
11. **`deputy` #2 "we're stepping off. early".** Clay is the organizer, and he doesn't react. One line from Clay, "I didn't call that", and the early start becomes a second wrong thing (did Royce get to the drummer?), not just a timing shortcut.

**Keep as is:** "Phone away, Private."; "he rammed"; "nobody checks on a dead general till the bugle"; "he's smiling. he just touched his hat brim"; "somebody's yelling bravo"; "get up"; the Hadley chill in Snap; and the reader as the target. This is the best reader role in the batch for a thriller.

## Round 2 (2026-12-19, fresh read of all 8 paths)

`build.py --check` is clean. 3 choices on every path, 4 endings (Snap, Evening, Private, On Cue, Three Hundred Blue Coats), one good. Paths are 37–40 messages, taps included (the longest are deputy→caps→snap/evening and deputy→fallout→on_cue, at 40). Phone tricks: 4 in the story (knock, missed call, deleted, silence), 1–3 on every path.

**Round-1 must-fixes**
1. Phone tricks on 6 of 8 paths: **resolved.** Knock 1 on "I heard the rod ring" (every path), and a missed call from Jo in On Cue. Jo's unanswered call shows up on the reader's own screen, and the reader *is* Clay. It's the best use of `call` in the catalog.
2. On Cue on the `ridge` route: **resolved.** The new C3 ("Stay up here with the deputies. I'll ride down slow so the hill sees me calm. Watch for the one man who looks up at me.") is a real tactic: bait with a reason (no stampede, a spotter on high ground) and an obvious price. It's not "obviously losing" any more, and Jo now watches from a distance on both routes.
3. Cap realism: **resolved** ("one flick and that cap's off the cone. they fall off if you look at them"; "Flick that cap off.").
4. Pocket full of balls: **resolved.** The deputies found the musket with "the bayonet's off it. so's the cartridge box", and that answers "So he's not armed." with a threat, not with a fact Jo couldn't know.
5. Why they lost him on `fallout`: **resolved, and better than suggested.** Before the choice, Jo is behind the halted line: "from back here it's 200 backs in the same coat. I can't tell which one is him." That also gives Ames's problem a real reason. After Clay gets down, "the whole field broke up."
6. June barbecue: **resolved** ("every june for ten years. before the lawsuit. he knows your house"), and "his truck's gone from the hayfield" keeps the chill alive.

**Should-fixes:** 1–8, 10 and 11 done. The tell in On Cue is now the fall itself ("you went over backwards. every year you slide off to the left" → "that wasn't a blank"), and it works on both routes. The `ridge` clapping is set up by Clay's own cover story ("I had the announcer tell them it's part of the show"), so his own move turns the applause against him. That's good Dex. Clay stays mounted in `follow`. Jo deletes "he wants my phone. deleting this so he doesn't see" herself, so there's no threat-from-victim's-phone, and no stock "What did you delete?" reply. "I didn't know him in the dark". For the early step-off, Clay's reaction raises the stakes without adding a second plot. Should-fix 9 (Ames ten feet short) was skipped for a sound reason: On Cue is shared with the `ridge` route.

**New problems found on this read**
- `deputy`: "Ames won't make it", followed by "Ames is at the tree line", contradicted itself. **Fixed during round 2** ("Ames won't reach you before you're out in the open").
- Blue Coats: "I bet he hasn't got one anymore" was odd on the `halt` route, where Jo watched him peel the beard off. **Fixed** ("deputies are stopping every man with a beard. half the company has one"). That's also more real, since half of any Civil War company is bearded.
- On Cue first opened on "clay?" with no shot. **Fixed** by adding "that wasn't a blank" after the fall tell.
- Minor, not blocking: on `caps → snap`, Royce pulls the trigger after his spare cap was knocked away. "snap. just the hammer" reads as a desperate dry fire, which is plausible, but it's the softest beat in the good ending. Variety: the closest echo is still Shelter in Place (an armed man among similar people). The mechanics differ.

| Item | R1 | R2 |
|---|---|---|
| Threat logic | 7 | 8.5 |
| Pivotal choices | 8 | 8.5 |
| Endings | 8 | 8.5 |
| Chat realism | 8.5 | 9 |
| Phone tricks | 4 | 9 |

**Score: 8.6 / 10. PASS.**
