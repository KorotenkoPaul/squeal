# Review: Still Awake (Mara Quinn), round 1 (2026-12-19)

| Criterion | Score |
|---|---|
| Hook (first 3 messages) | 9 |
| Chills / tension | 8.5 |
| Threat logic (facts before choices) | 7.5 |
| Pivotal choices | 8.5 |
| Endings | 9 |
| Chat realism (why texting, timing) | 8 |
| American English | 9 |
| Author style (quiet, domestic, reader sees it first) | 8.5 |
| Rule 8 (16+, public safety, children) | 8.5 |
| Rule 15 (diversity) | 7 |
| Phone tricks | 9 |
| **Overall** | **8.4: PASS after required fixes 1–4** |

This is the best "perception" horror in the catalog. The reader catches the tell (capitals, "Mommy", "Bug") before Gail does, which is pure Mara. The 4C report turns out to describe Gail herself, and the cold mug proves it. What She Said (the truth, `silence: 5`, then the warm lie) is a 10. The 4:12 call on Tuesday, "and I didn't take a pill on Tuesday", is a fair chill that comes out of facts the reader already has (every line is recorded, every night since Monday).

## Rule 8: is it handled responsibly?
She is **not a 911 dispatcher.** The prologue makes Lamplight an after-hours answering service (plumbers, landlords, a tow yard), so nobody's emergency depends on her. That is the right call: keep it. The `gary` route rolls the lines to voicemail. On `stay` she keeps answering ("line 4. brb") while drugged, but the stakes are a plumber callback. Sleep-driving is never glamorized: the label warns about it in `start` 13, Sumner Street is the cost, and Day Shift models the right outcome (Pam takes the keys and drives her home). The pill has no brand. Toby at 8 is only a memory, and he's unharmed and 20 in every ending. "I'm scared to get out and look at the front" hints at a hit without showing one, which is fine for 16+.

## Logic (required)
1. **Required. Pam is never introduced on the `stay` routes.** stay→bug→day and stay→keys→day open with `day` 1 "Pam's here". Put her in `start`: `start` 14 "...this job is your tuition, hon. Pam opens at 7, I just have to make it to 7". Then `gary` 2 "Pam's coming in early, 5:30" still works, and in `day` 2 change "the last two hours" → "the last few hours" (on `stay` it's about four).
2. **Required. The time zone is wrong for a final.** Arizona is 3 hours behind Ohio only until early November, and fall finals are in December (then it's 2). → `start` 4 "Orgo midterm at 8" (keep "midnight") and leave the prologue's "three hours behind". The alternative is "Orgo final at 8. It's 1 a.m. here" plus "two hours behind" in the prologue.
3. **Required. Why was Toby texting a mother who was "finally going to sleep"?** `start` 9 "I texted you at 2:40 and again at 2:50" also mixes time zones (his clock says 11:40). → "Your location says Lamplight. I texted you twice. You never answered." Location sharing is a normal family thing and explains why he's awake and asking.
4. **Required. `start` 5 "can't call you, every line in here is recorded"** doesn't hold up: her cell isn't a line. → "can't talk, the headset's open and everything in this room gets recorded". That also sets up the call log in Day Shift better.

## Rule 15: overlaps
5. **The pet-name tell echoes Mara's own Birdie** ("he whispers a name... only her best friend has ever called her that"). Same author, same device. Shift the weight of the tell from the name to the *time*. Option: `start` 1 deleted → "Did Mrs. Deane go home? Are you in bed?" and Toby in 2: "Mom? Who's Mrs. Deane? What did you delete?" Keep "Bug" later as texture (`keys`, `halfway` 5), but don't let the hook rest on it.
6. **Family and home again.** WRITERS_ROOM asked that Mara's next story not be about family, partner or home. There's no family threat here, so it passes, but the emotional core (a mother's guilt) and two endings that go back to the old house (Sumner Street, the 4:12 call) lean that way. It's acceptable. Do not make her next one another parent story.
7. **Near echoes inside her own shelf.** Blue Hour (a woman living inside one past day) and Tonic (a memory rewritten) are both close to "the sleeping self lives in one night twelve years ago" and "the warm version she has always told". Different enough. Just don't release them back to back.
8. **The sticky-note code** (`stay` 4 "the code's on a sticky under his keyboard") also appears in One Thousand Souls (P1 `start` 9, the safe combination on a sticky). Keep it here, where it matters to the plot (`keys` 3), and ask Wren to change his.

## Chat / small
9. `start` 13: Toby recites the label like a pamphlet. → "I'm reading the label info right now. People walk around, make calls, even drive, and don't remember. It says wake them gently. They come out of it scared."
10. `bug` 3 "Mommy's taking her coat off" on the `stay` route, where she mentioned keys, not a coat. → "Mommy's putting her keys down. Mommy's sitting down." That works on both routes.
11. `keys` 3 "Mommy knows where the numbers are. Click." Some readers will miss that she reopened the box. → "Mommy knows where the numbers are. Click. Got them."

## Checked and fine
- 4 named endings, a clear good one (Day Shift) with a cold chill. Each choice has a reason and a price, and paths run 37–39 messages. Shared nodes are route-neutral. Readers already used never include an adult child, and an answering service is a new setting. Names are unused in any story text. Phone tricks: the deleted hook, the missed call she doesn't know she made and the silence at the drop are each earned, two or three per path. Wallpaper passes `build.py --check`.

# Round 2 (2026-12-19)

All 11 items checked against the revised JSON, every node and all 8 paths.

| # | Fix | Status |
|---|---|---|
| 1 | Pam introduced on every route (`start` 14 "Pam opens at 7"; `gary` 2 at 5:30; `day` 2 "last few hours") | Done |
| 2 | Time zone ("Orgo midterm at 8. It's midnight here", fall, three hours behind) | Done, correct (Arizona has no DST, Ohio is on EDT until early November) |
| 3 | `start` 9 location sharing, no mixed clocks | Done |
| 4 | `start` 5 "the headset's open and everything in this room gets recorded" | Done, and it sets up Pam's recording in Day Shift |
| 5 | Hook moved from "Bug" to Mrs. Deane (`start` 1–3, `gary` 8, `stay` 7) | Done. The weight is on the time now, so it no longer reads like Birdie |
| 6–8 | Shelf notes (no text change; sticky note stays here) | Accepted. Wren's sticky note is gone |
| 9 | `start` 13 label read naturally | Done |
| 10 | `bug` 3 "putting her keys down" (works after "coat" and after "keys") | Done |
| 11 | `keys` 3 "Click. Got them." | Done, the reopened box is clear now |

## Route check
- **start>gary>bug>day / said**: Pam comes at 5:30. "Gary can fire me Monday" still fits after he's been told. The 4:12 line-1 call fits "I'm not to touch a line": she did it asleep.
- **start>gary>wake>sumner / halfway**: 3:33, then a missed call, then she wakes in the stairwell. 4:02 (Halfway) and 4:51 for 26 miles (Sumner) both fit. "till Pam gets there" and "Pam's not here till 5:30" are only reachable on this route. Good.
- **start>stay>bug>day / said**: Pam comes at 7 and "the last few hours" holds. Gary is never told, and "fire me Monday" fits.
- **start>stay>keys>day / sumner**: the box locks itself and she knows the code from `stay` 4. Every fact comes before the choice that needs it.
- Every choice still has a reason and a price, and each ending follows from the rules (label, Mrs. Deane night, keys, stairwell door). Nothing broke.

## Nice to have (not blocking)
- `day` 8 "I didn't take a pill on Tuesday": she worked Tuesday and Wednesday nights, so naming only Tuesday hints she took one at work on Wednesday. "I didn't take a pill either night. I was working." makes the chill airtight.
- `stay` has no clock time. On stay>keys>day she goes down the back stairs, and per `wake` 5 that door locks behind her, yet the 4:12 call is on line 1 upstairs. The 4:12 call is already eerie, but one timestamp in `stay` (e.g. `stay` 5 "line 4. brb. 3:20") would show the stairs happen later. Optional: `said` 3 "cried into that desk" → "cried into that phone".

| Criterion | R1 | R2 |
|---|---|---|
| Hook | 9 | 9 |
| Chills / tension | 8.5 | 8.5 |
| Threat logic | 7.5 | 9 |
| Pivotal choices | 8.5 | 8.5 |
| Endings | 9 | 9 |
| Chat realism | 8 | 9 |
| American English | 9 | 9 |
| Author style | 8.5 | 8.5 |
| Rule 8 | 8.5 | 8.5 |
| Rule 15 | 7 | 8 |
| Phone tricks | 9 | 9 |
| **Overall** | 8.4 | **8.8: PASS** |

No must-fixes. Release note: keep it apart from Blue Hour and Tonic, and Mara's next story should not be a parent story.
