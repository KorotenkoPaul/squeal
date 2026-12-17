# Review: Do Not Disturb (Dex Harlan), round 1

| Criterion | Score |
|---|---|
| Hook | 9 |
| Chills | 7.5 |
| Threat logic | 6 |
| Pivotal choices | 6.5 |
| Endings | 7.5 |
| Chat realism | 6 |
| Natural American English | 8.5 |
| Author style fit (fast, tactical, real-world mechanics) | 8.5 |
| App Store safety (16+) | 9 |
| **Overall** | **6.5: REVISE** |

A great premise: a wrong-number stranger, a swing bar, a string loop, and "only open for a voice that says *my* name" paid off by the real police. The building mechanics (doors unlocking during the alarm, keys not opening the deadbolt) are the right kind of thriller detail. But the opening has holes any reader will spot, `start` is far too wordy for a break-in in progress, and several devices repeat Pull to the Right and other stories.

## Fixes

1. **Why doesn't she just shut the door?** `start` 2: "door's open like 3 inches". `start` 14: "he let go and walked off. came back when it was quiet". She had a free moment to shut it and deadbolt it, and didn't. Cut msg 14. Make shutting it cost something: "his fingers are in the gap" / "his shoe's in the door". Then C1 "Shove it shut" means fighting him at arm's length, and the bathroom becomes a real alternative. Right now C1 has an obvious right answer.
2. **The room phone.** Every hotel room has a landline to the front desk, and readers will ask why she doesn't use it. Add something like "room phone's dead. no dial tone". Pay it off in `two_keys`: he cut it when he let himself in at 11:58.
3. **`start` is 17 messages, with long ones, while a man is lifting her bar 2 steps away.** That breaks the owner's fragments rule. Cut or shorten 6, 8, 13, 16 and 17. For example, `start` 16 + 17 → "sign says keys can't open the deadbolt" / "door has to be shut for it" / "he's got a string on the bar". Plant where he got her name in one line: "my conference badge. I wore it all night".
4. **"911 dropped" repeats Pull to the Right** (same author: "911 dropped twice", plus a real vs. fake police check). Keep the 911 call, but change the reason she texts: she whispered the address, they're sending a car, she can't stay on the line because he'd hear her. Make the `two_keys` check feel different from Real Badge: what makes it work is that *Owen gave the desk his name*. Say so plainly.
5. **No security.** `shut` 5 / `bath` 5: the desk now knows there's a fake "husband", and nobody comes up. Add half a line: "one clerk on nights. the only security guy is down in the garage on another call."
6. **`bath` 6: "I think he left. with my bag".** Why would he leave her two steps away behind a flimsy bathroom lock? Use your own rule (he avoids witnesses): "elevator dinged. voices in the hall. he left. with my bag".
7. **Two keys, one man?** `two_keys` 7: "1:31. and 11:58". If he already had a key from 11:58, why get another one at 1:31? As written, it reads like a second unknown person (fog). Add the clerk's explanation: "same name both times. evening clerk made the first one. he said he lost it". The 11:58 visit is when he killed the phone (fix 2).
8. **The silent visitor in `stay_b` 2** ("the room door just beeped. someone came in. not saying anything") is never explained in `two_keys`. Add one line to `two_keys`: "cops say the room door was propped with my shoe. nobody inside".
9. **Re-Entry timing.** In `re_entry` 3 "the alarm just stopped" and 6 "they're all out" happen within two floors of climbing. Plant earlier in `crowd_*` 3 that Thursday's alarm was a false one, "killed it in like 10 min, doors locked again". Then add one beat of waiting ("hiding on the 10 landing. it's been a while") before the reset. Also make clear there was no fire on the crowd routes; the laundry cart burns only on the stay routes.
10. **Change "Wrong Number": too many stories now have the threat texting from the victim's phone** (Two Knocks "Invited In", Sublet "Keep the Deposit", plus Seventy-Six's "on Tess's phone"). Sublet earns it through its set-up, so this one changes. Suggestion: Amara keeps her phone. The last beat uses a fact already in the story, that Owen called the desk and gave his name: "the desk is empty, clerk's out here with us" / "he says someone used the desk phone 2 min ago. redialed the last number that called in" / "Owen. that's your number." The ending is still called "Wrong Number", and the reader's own choice comes back to haunt him.
11. **The fire alarm as a lure: KEEP it here.** Call Light uses one too. The alarm is load-bearing here (C2, C3, the stair-door rule, all 4 endings), while in Call Light it's one node. **Call Light changes; Do Not Disturb keeps its alarm.**
12. **"Okafor":** keep it. Call Light renames its patient.

Checked and fine: one good ending (Two Keys). The endings are clearly different (rescued / taken / trapped / safe but exposed). The shared C3 endings read correctly from both `_s` and `_b` once fix 8 is in. The "husband" lie is realistic. American English is solid. The doodles are valid.

---

# Round 2 (final)

**Score: 8.5. Verdict: PASS.**

All round-1 fixes are in. Fingers in the gap make "shove it shut" a real fight (1). The room phone is dead and the cord was cut at 11:58 (2, 7). `start` is down to 14 short fragments, and the badge explains how he knows her name (3). 911 has the address and she can't stay on the line, so the check rests on Owen giving the desk his name, which doesn't repeat Pull to the Right (4). One clerk on nights, and security is in the garage (5). The elevator ding sends him off (6). The clerk explains the two keys (7). "my wife's in there", then sent downstairs, covers the silent visitor in `stay_b` (8). Thursday's 10-minute false alarm and the wait on the 10 landing set up Re-Entry, and there's no fire on the crowd routes (9). Wrong Number now runs on the desk-phone redial, with no texting from the victim's phone (10). C1 and C2 no longer have an obvious right answer, and each C3 option has a reason and a cost.

Re-checked every path. The shared C2 and C3 nodes and all 4 endings read right from both `shut` and `bath`. "Only open for a voice that says my name" works because it's the reader (Owen) choosing it, and his name was given to the desk before the choice. Paths are 38–39 messages. The JSON is valid, and `messages` matches the longest path.

Small things that don't block it: the 1:10 note in `stay_*` 4 is backstory dropped in during the smoke, though it's short.

**Edits made:** `wrong_number` 8 "the last call that came in…" → "clerk says the last call that came in on that phone was you" (makes clear how Amara knows). Not on the longest path, so `messages` is unchanged.
