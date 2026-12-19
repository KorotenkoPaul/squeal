# You Two: critic review, round 1 (2026-12-19)

**Score: 7.7 / 10. REVISE** (pass is 8.5). This is the step out of the family home that Mara was asked for, and it's a lovely premise. A throwaway "sure" makes a place beside you, and something takes it. The rules come out through small, everyday wrongness (two boxes checked, a purse moved off a chair, two coffees), and "were you the one in the green jacket?" is the best chill she's written. Three things hold it under the line. The Who Is This ending is a beat-for-beat repeat of Mara's own Unclaimed ending. Juror Twelve has a hole in who saw what. And the lunch scenes have no reason for texting.

I read all 11 nodes and all 8 paths. `build.py --check` passes. Path lengths, taps included: 33 / 32 / 32 / 33 / 34 / 33 / 34 / 34, all ≤ 40, so there's room for 6–8 lines per path. 3 choices on every path, 4 endings, one good one (Excused). Juror Twelve is mixed, as the notes say. Phone tricks: missed call in `start` (all paths), deleted message in `letit`, silence in `who_is_this`. That's 3 in total, and every path has at least 1. Names (Thea, Ezra, Loretta, Dukes, Bix, Kettering, Hollin) aren't in `content/stories/en`.

| Item | Score | Note |
|---|---|---|
| Hook | 8.5 | "morning, you two" → "I looked behind me. nobody" → two boxes checked. Weird in 3 messages, wrong in 6. |
| Chills | 9 | The erased checkbox, "she says you look tired", "he likes the window table" deleted, the green jacket, "suit yourself" to the empty jury box. |
| Threat logic | 8 | Six rules, mostly planted by event, not explained. Two endings rest on a rule that isn't planted on their route (must-fix 4). |
| Pivotal choices | 8 | Each option has a reason and a cost. "Give it some other name… just so it stops being me" is a great selfish-but-human choice. |
| Endings | 7 | Excused and Party of Two are excellent. Who Is This repeats Unclaimed (must-fix 1). Juror Twelve has a hole (must-fix 2). |
| Chat realism | 7.5 | The no-calls sign and the paper bathroom walls work. Lunch at the deli doesn't (must-fix 3). |
| American English | 9 | "eats dimes", "the knitting lady", "suit yourself", "you two take your time". |
| Author style | 9 | Quiet, everyday, irreversible. The reader sees the slip before Thea does (deleted message, "we"). |
| Rules 8/9 | 8.5 | No harm, nothing sexual. The tone with Ezra could drift toward flirting (should-fix 1). |
| Rule 15 (variety) | 7 | New place, new reader, not family/home. But the ending mechanic and the "room accepts it" engine are hers again (below). |

## The checks you asked for

**1. Is "the room treats the presence as real" Mara's banned "everyone believes the villain" habit? Partly, and it's fixable without touching the premise.**
- What's different: nobody is persuaded by a villain, nobody sides *against* Thea, and the room's belief is the threat's own rule (rule 2: people take it for whoever belongs there). The people falter when she denies it (`start` #8, `deny` #1–2). That's a real difference from Birdie, Prodigal and Grounded, where a person wins people over.
- What's the same: the *experience* is the habit. The hero alone knows the truth; a whole room, plus two people in authority (the clerk counts it, the bailiff holds the door for it), accepts the wrong version; and the hero ends up "the strange one" (`deny` #2). Prodigal (the family accepts the "brother" who isn't him) is the closest relative. Read back to back, the reader feels the same isolation.
- **Fix: one person who looks straight at the place and sees nothing.** It's already in rule 2 ("at the edge of their attention"), so dramatize it. For example, a juror who's new today, or the court reporter, looks right at the chair and says "honey, there's nobody there", then glances away and says "oh, sorry, I didn't see your friend". One line in `start` or `deny` breaks the consensus, gives Thea a flicker of an ally, and hands the reader a rule (it only exists sideways). Then cut "like I'm the strange one" from `deny` #2: "slid her chair away from me" already says it.

**2. Does the Who Is This ending (reader written out) work? On its own terms, yes. In the catalog, no: it's a repeat.**
- It works because it's earned: rule 4 is planted on the same route (`alone` #3–5, the green jacket, "taller, you didn't talk much"), the reader's own advice causes it ("don't let anybody see you two together again" → she hides alone with it, and it stops needing witnesses), and the silence after "I'm at work. I've been at work all day." is the right trick in the right place.
- But **Unclaimed (Mara, `lost_in_thought`) ends the same way**: the reader texts the hero's name, silence 6 s, "sorry, who is this?", one more line. **Tally Ridge (`counted`)** also ends on "who is this". The avoid-list already flags "someone who knows you only by text unable to describe you" (Unclaimed). Same author, same trick, same last line, silence included. A reader who plays both will notice.
- **Fix: keep the memory swap, change the last beat.** Two directions that stay inside the rules:
  - **(a) The photo.** She doesn't reject the reader. She reassures him: "took a picture of us by my car so you'd stop worrying" / "sending" / "he must have stepped out right when I took it. it's just me. my arm's out like I'm holding onto something". The reader sees the gap, Thea doesn't, and she stays fondly in touch with the wrong Ezra. That's quieter and crueler, and it's new.
  - **(b) The place moves to the reader.** Ezra's own scripted line: "Thea. Dale at the counter just asked who my friend is." Silence. Thea: "tell him I said hi". (This is near Party of Two's "we", so pick (a) if you want the endings far apart.)
  - Rename the ending to fit: "Say Cheese" / "Out of Frame" for (a).

## MUST-FIX

1. **Who Is This repeats Unclaimed's last beat.** See check 2. Rewrite `who_is_this` #3–6 (keep #1–2: "he held it for me" and "I've never heard his voice so quiet" are perfect). Keep the silence but change what follows it.

2. **Juror Twelve: who saw what, and where is Ezra?**
   - #2 "I walked out by myself", then #4 "at the 4:00 break the bailiff let the jury out into the hall… he held the door a long time". She can't have seen that if she left. Put her in the hall (she waits on a bench for her excusal slip / to get her parking validated) or have her hear it from someone (Loretta, who was seated).
   - On the `coming` route, the reader's own choice says "I'll be at the courtroom doors when you come out". So Ezra is standing next to her in the hall, and she's texting him what he can see. Either the ending acknowledges him ("you were looking at your phone, you didn't see. eleven of them came out") or cut "I'll be at the courtroom doors" from the choice (better, since the ending also has to fit the `stranger` route, where he isn't coming).
   - #1 "I only answered to my own name" answers the `coming` choice. On the `stranger` route the choice was "Let her count it… let it find its own chair". Make #1 route-neutral: "went up. Mrs Bix counted fifteen at the courtroom door. I gave them my name and nothing else".
   - Smaller: a 2:30 jury selection seated and in trial by a 4:00 break is quick but possible for a short trial. "Thursday they vote" needs a source: "the bailiff told Loretta they'd go to the jury Thursday".

3. **Why texting, not calling, at lunch.** `deny` #4–5 and `letit` #3–6 happen at Kettering's deli, away from the NO PHONE CALLS sign and Mrs Bix. She'd call. Either write both as reports from back in the assembly room ("back in my seat. at lunch the man at Kettering's handed me two coffees…"), or give Ezra the reason: "can't talk, line at the counter, text". One clause each.

4. **The rule Excused rests on isn't planted on the `letit` and `alone` routes.** The good ending works because the real man standing in his own place undoes it (rule 6). On `deny`, the reader gets "it's standing where you stood yesterday, Ezra. it's in your spot" (#5) before choosing, which makes "I'm taking my spot back" a reasoned move. On `letit → coming` and `letit → alone → excused`, nothing says "it's in your spot". The reader is guessing. (Critics' lesson 1: the rule an ending rests on is heard before the fork.) Add to `letit` #6, replacing "nobody thinks that's strange": "…since about 11. it's standing right where you stood in line yesterday. they think you're being sweet". Then "Meet me at the metal detector" (both routes) is a deduction, not luck.

5. **Party of Two vs contempt of court.** `stranger` #5 says "she says if I don't go up it's contempt". Then in `party_of_two` Mrs Bix "checked the box and said 'you two take your time'" and Thea goes "to get something to eat first". Either Thea goes up with Will and that's fine ("we're going up together. Will doesn't mind waiting"), or make Mrs Bix's changed tone the chill on purpose: "she said 'you two take your time.' she's never told anybody that". As written, it reads as the author forgetting the clock.

6. **The `alone` route can't spend 3.5 hours in the bathroom unnoticed.** Panel 6 is called at 2:30 on the other routes, and Mrs Bix's desk is "right outside". If Thea stays till 4:30 (`who_is_this`), she misses her panel and somebody knocks. One clause in `who_is_this` #1 covers it: "4:30. Mrs Bix knocked at 2:30 and I said I was sick and she let me be. then she sent everybody home". (The excused route from `alone` leaves earlier, so it's fine.)

## SHOULD-FIX

1. **Keep it plainly platonic (rule 9).** "you are missed" (`start` #1), "we walk out together", and Excused's "I said yes, and I pointed. at you, Ezra. at you" are warm, and in a 30s woman / 58-year-old man pairing a reader can tilt it toward flirting. One grounding line from Ezra in `start` does it: "My wife says if you got me talking about the grandkids for an hour you deserve a medal". It also adds to his warmth.
2. **Loretta's chair vs "standing behind my chair"** (`start` #9 and #13). She cleared the chair "for Ezra", then says he's been standing behind Thea's chair. Pick one: "she says you've been sitting there since I came in" works better with the purse.
3. **"I'll leave work at 2"** (both `coming` choices). If Ezra is worried enough to come, why wait 2–3 hours? Give him a reason inside the line: "Rick's back from lunch at 2, I can't leave the counter before that." It's the reader's own line, so it has to sound like his decision.
4. **Why they have each other's numbers.** The prologue says they talked all day. Add half a clause: "he gave me his number so I could tell him how the trial came out" (the prologue, or `start` #1 as "you said to tell you how it ends").
5. **The window echo.** "he likes the window table" (`letit`, deleted) and "Will likes the window" (`party_of_two`) are a great pair, but Party of Two is reachable only through `deny → stranger`, where the window line never appears. Give the deli man the window on the `deny` route ("…nodded at somebody over my shoulder, at the window table") so every reader of Party of Two gets the echo.
6. **Excused's last chill.** "she laughed and said 'sure.'" is a great ending line. The avoid-list now lists it as a future ban, which confirms it's this story's own. Keep it. Just check that Ezra really wouldn't have heard it standing at the tray. "while you were getting your keys out of the tray" covers it. Fine.
7. **Description** says "both of them" / "Thea's friend" before the reader knows there's no friend. That's good misdirection, keep it. The prologue is clean.

## What works (keep it)

- The "sure" as the invitation: a tiny, true social lie, and the whole horror grows out of it. Ezra recalling it in `start` #4 plants rule 1 without anyone explaining.
- Rules by event, not lecture: the erased checkbox (rule 3, denial works only while said), the coffee and the window (rule 3, every acceptance makes it more definite), the green jacket (rule 4).
- The deleted "he likes the window table" is the best use of a phone trick so far: it's her slip, the reader catches it, and Ezra asks about it.
- Party of Two's last line, "thank you for being so nice to us yesterday", quietly rewrites the past. That's Mara at her best.
- Juror Twelve's "suit yourself" to the empty box, with a real man's verdict on Thursday: it's a chill with stakes outside the hero.
- The reader role is new and believable, and the fear level is right for the catalog's quieter end.

## Round 2 (2026-12-19)

**Score: 8.7 / 10. PASS.** Reread all 11 nodes and all 8 paths of draft 2. `build.py --check` is clean. Paths, taps included: 34 / 34 / 34 / 34 / 35 / 35 / 35 / 37, all ≤ 40. 3 choices and 4 endings on every path, one good ending (Excused). Phone tricks: 3 in total (missed call, deleted message, silence), and every path has at least 1. The new name, Manny, isn't used in the catalog. "Rick" was rejected because it's taken.

**Round-1 must-fixes**
1. Who Is This repeat. ✓ It's now **Out of Frame**. After the silence, Thea doesn't reject the reader. She answers him as if he were the thing beside her ("you're right here, silly. you're walking me to my car" / "look. I took one of us"). Ezra: "You're the only one in this picture. Your arm's around nothing." Last line: "you had to duck to fit in. you always forget how tall you are", which pays off "taller" from `alone`. There's no "who is this?", and the reader is displaced by a pronoun, not erased by a question. New, and crueler.
2. Juror Twelve holes. ✓ #1 is route-neutral. Thea waits on the hall bench for her excusal letter, handed out at the 4:00 break, so she's there to see the break. Loretta is on the jury, and she's the one who "can't for the life of her picture his face". The bailiff is the source for Thursday. The jury is seated by 3:30. The `coming` choice now says "I'll wait out front in the truck", so Ezra isn't standing beside her in the hall.
3. Lunch texting. ✓ Both deli beats are reported "back in my seat", under the sign.
4. Rule 6 on every Excused route. ✓ `letit` #6: "Loretta says you're standing right where you stood in line yesterday". Now "meet me at the metal detector" is a deduction on all three Excused routes.
5. Party of Two vs contempt. ✓ "we're going up together", and Mrs Bix's "take your time" is flagged as wrong ("she's told everybody else to hurry for two days"). It's a chill now, not a slip.
6. Bathroom time. ✓ "Mrs Bix knocked at 2:30 and I said I was sick".
Check 1 (the room believes it): ✓ the first-day juror looks straight at the chair, says "there's nobody there", glances away and says "oh. sorry, man". The consensus breaks, rule 2 gets a fact ("only sideways"), and "like I'm the strange one" is cut.
Should-fixes 1–5 done: Ezra's wife and the medal line, the chair (the purse comes off, then "you just sat down"), "can't leave the counter till Manny's back at 2", the number "so she could tell him how it all came out" in the prologue, and the window table on the `deny` route.

**New problems (minor, none blocking)**
- Fixed in this round: the first pass of Juror Twelve had Thea waiting about 90 minutes for a "parking slip". It's now the excusal letters handed out at the break.
- "look. I took one of us": the app has no picture messages, so the photo is never shown. That's fine, because Ezra's reply describes it, and not seeing it is the point. But the owner may want a real picture here one day. That would be paid generation, so it needs his "yes".
- `start` #14 (the new juror) is about 45 words. It comes in a calm moment, before any danger, so it's allowed, but it's the longest message in the story.
- Variety: Mara's "everyone but the hero accepts it" engine is still there, but it's softened by an innocent room, one dissenter, and people who falter. It passes. Her next story should still avoid a crowd consensus engine.

| Item | R1 | R2 |
|---|---|---|
| Hook | 8.5 | 8.5 |
| Chills | 9 | 9 |
| Threat logic | 8 | 8.5 |
| Pivotal choices | 8 | 8.5 |
| Endings | 7 | 8.5 |
| Chat realism | 7.5 | 8.5 |
| American English | 9 | 9 |
| Author style | 9 | 9 |
| Rules 8/9 | 8.5 | 9 |
| Rule 15 (variety) | 7 | 8 |
