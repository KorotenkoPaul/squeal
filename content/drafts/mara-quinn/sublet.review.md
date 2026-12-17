# Review: Sublet (Mara Quinn), round 1

| Criterion | Score |
|---|---|
| Hook (first 3 messages) | 9 |
| Chills | 9 |
| Threat logic | 7 |
| Pivotal choices | 7.5 |
| Endings | 8.5 |
| Chat realism | 7 |
| Natural American English | 9 |
| Author style fit (quiet, domestic, reader notices first) | 9.5 |
| App Store safety (16+) | 9 |
| **Overall** | **7.5: REVISE (light)** |

The strongest of the three drafts. The green apple shampoo, the lamp that's always off, and Kayla's "keep the deposit" coming back word for word are pure Mara Quinn: the reader puts it together before anyone in the chat does. The threat is human, has firm rules, and every ending follows from them. "Upstairs" (the second hatch in the Kowalskis' daughter's closet) is a great last beat for a good ending. What holds it back is one logic hole that two endings depend on, some info-dumping at the start, and things repeated from other stories.

## Fixes (numbered, concrete)

1. **The pretend-sleep path has a glowing screen.** `sleep` 1: "lying down. face to the wall. phone on silent". She then texts 7 times while he sits on her bed, and 7 more in `sleep_tight`. A lit phone in a blacked-out room gives her away. Add one line to `sleep` 1, something like "phone under the blanket, brightness all the way down", and make `sleep_tight` a little sparser (3 or 4 texts over 41 minutes, not 8).
2. **Dana dumps clues in `start`.** Dana's msgs 8 and 9 (the "text, don't call" rule and the lamp) come back to back, then 11 and 12 (Kayla, then Glen), with only one Priya line in between. Break them up with Priya reacting ("wait what", "Dana?", "you never asked?"). Also give Dana a reason she never noticed: msg 9 "every morning it was off" → "…I figured I did it half asleep".
3. **Plant the hoodie in `start`.** In `lamp` ("wearing your northwestern hoodie") the hoodie only pays off if you came through `open`. On the `wait → sleep → lamp` route it shows up cold. Add one aside from Dana in `start`, for example "my northwestern hoodie vanished in march, I blamed the laundromat", and trim `open` 4 to match.
4. **The battery countdown repeats Pull to the Right.** Nora: "phone's at 11%"… "2%". Here: `wait` 6 "phone's at 11%", `watch` 6 "6%", `blocked` 5 "9%", `deposit` 1 "3%". Cut the percentages. The power cut already gives you darkness. For `deposit` 1, use "flashlight off. he'd see it" instead.
5. **Priya is a nurse, and so is Rosa in Call Light (same batch).** Change Priya's job: for example a line cook on a late shift. `start` 2 "hang my scrubs" → "hang my work whites"; update the prologue ("nursing student… hospital shifts"). Don't make her a bartender either, because Jen in Call Light is one.
6. **`blocked` C3 is lopsided.** After he has pushed the dresser and is turning a key in the back door, "Get in bed and pretend you're asleep. He's never hurt anyone who was sleeping." looks like the obviously wrong answer, and the front-door option costs nothing. (a) Replace the pretend option with something a reasonable person would choose, such as "Shove the bed against the bedroom door and hold it. The cops are on their way." It still ends in `deposit`, since he has keys and the hatch. (b) Give the front route a cost (see fix 7).
7. **Where is the basement door?** `watch` 7 says "the basement door is under the porch" (back). `stairs` 4 says "basement door's wide open" on the front stairs. Pick one place. Better still, put it on the front stairwell and mention it in `blocked` ("front stairs go right past the basement door"). That gives fix 6(b) its cost.
8. **Unclear beat in `sleep_tight` 5:** "the little door is nailed shut. from the inside". Make it clear and make it sting: "…nailed shut from the shaft side. they think I made him up."
9. **Police timing.** Dana says "could be an hour". In `lamp` (via `stairs`) and `deposit` they arrive within a few texts. Add one time marker, for example "1:58" or "it's been 40 min", before the police show up.
10. **"Keep the Deposit" (the threat texting from the victim's phone)** echoes Two Knocks "Invited In". Here it is earned by Kayla's set-up text, so **keep it**. Do Not Disturb is the one asked to drop its version.

Checked and fine: the rules (asleep only, hears everything, controls the breakers, has keys, makes people who find out disappear) are all stated before the choices that use them. The shared endings (`upstairs` ×3, `deposit` ×2, `lamp` ×2) read correctly from every route, apart from the hoodie (fix 3). There's one clear good ending (Upstairs). The doodles are valid. Seattle being two hours behind Chicago is right.

---

# Round 2 (final)

**Score: 8.5. Verdict: PASS.**

All 10 round-1 fixes are in. (1) In `sleep` the phone is under the blanket and she only sends a few texts, and `sleep_tight` is down to 3 texts across the 41 minutes. (2) Priya's reactions now break up the clues in `start`, and Dana has "figured I did it half asleep". (3) The hoodie is planted in `start`, so it pays off in `lamp` on every route. (4) The battery percentages are gone. (5) Priya is a line cook. (6) `blocked` C3 is now "bed against the bedroom door" vs. "front, past the basement": both make sense and both cost something. (7) The basement door is on the front stairwell everywhere. (8) "nailed shut from the shaft side. they think I made him up" is clear. (9) Time markers come before the police arrive.

Re-checked every path. Every rule (sleep only, hears everything, breakers, keys, people who find out disappear) is stated before the choice that uses it. The shared endings read right from every route: in `deposit` via `blocked`, "right behind me" works because the dresser had already moved, so he came through the hatch. All paths are 37–40 messages. The JSON is valid, and `messages` matches the longest path.

Small things that don't block it: on the `blocked → bed` route the reader has to work out the hatch for themselves (that's intended). Dana's "ok." in `start` 6 is a little flat.

**Edits made:** `start` 3 "I lived there two years" → "I've lived there two years" (she still rents it). Changed in the node and in the flattened `messages`.
