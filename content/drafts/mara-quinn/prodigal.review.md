# Review: Prodigal (Mara Quinn), round 1

| Criterion | Score |
|---|---|
| Hook | 9 |
| Chills | 9 |
| Threat logic | 8 |
| Pivotal choices | 8 |
| Endings | 8.5 |
| Chat realism | 8 |
| Natural American English | 9 |
| Author style fit (quiet, domestic, the threat is family) | 9.5 |
| App Store safety (rule 8, 16+) | 9.5 |
| Variety (rule 15) | 6.5 |
| **Overall** | **8.5: PASS, after fixes 1–4 (no second round needed if they're done as written)** |

The best Mara Quinn premise so far. A daylight cookout, a mother who *needs* him to be Wes, and an impostor who learns from everything said near him. "Pickle. Pickle." like he's practicing and "he's signing with his left" are exactly the quiet, irreversible chills this author is for. The threat rules (Mom is his cover, he learns what he hears, he only moves when nobody's watching) are planted in `start` before any choice uses them. The endings are four different kinds of loss. The fixes below are mostly about routing and the reader role.

## Fixes

1. **Reader role clash (required).** Bex is "the friend she games with every night from Portland" (prologue) and "never met any of us". Odd Sock's reader is *also* an online-game friend in Portland, and Blue Sky's is an online friend never met. Odd Sock keeps it, because its reader is load-bearing there (night-time gaming, the mailed frog socks). **Prodigal changes.** Suggestion that adds stakes: Bex is **Wes's best friend from high school**, who moved away after Alaska and never came back to see the family. Bex knew Wes was left-handed and called her Pickle, but never knew about the hayloft. Then rewrite `start` 4 "tell me I'm crazy. you've never met any of us" to something like "you knew him. tell me I'm crazy". If you'd rather keep a stranger, at least drop gaming, online and Portland. Keep the name **Wes**: Blue Sky renames its reader.
2. **How does Mom leave him on the `lake` route?** The choice is "Go back with Ray. Get your mom out of that house", and then `no_match` 0 is "we're out. Mom's with me". On this route Mom is "sitting next to him" and happy (`lake` 4). Her leaving with no reason given is fog. The fix belongs in `lake`, before C3, so it covers both options: have Ray offer the excuse, e.g. "Ray says he can tell her his wife fell at the lake. she'd come for that". Then the "get her out" option has a concrete plan, and `no_match` reads right.
3. **The car on the `loud` route.** In `test` 4 "my car keys are gone". Then `loud` → "walk her down to the road" → `no_match` 1 "sheriff's office". How did they get there? Add to `loud` 3 something like "Mr. Haddock said he'd wait at the end of the drive till the deputy comes". That gives the road a reason to be safe and gives them a ride.
4. **`closet` → "Photograph... put it back exactly" → `pickle`: how does he know she knows?** The notes say the smoothed sheet gives it away, but the reader never sees that he'd check. Add to `closet` 3: "smoothed the sheet flat. ran his hand over it twice. like he'd know" (only the "like he'd know" part is new). Now the cost of option B is planted, and the knob turning in `pickle` follows from it.
5. **`hall` 3 jumps from afternoon to 8:40 in one message.** Why didn't she leave in those hours? Add one line before it: "can't leave. Mom won't go anywhere without him and my keys are still gone". (Plant "keys gone" here too; on this route `test` isn't read.) It also makes the deal scene feel inevitable, not arbitrary.
6. **`hall` 4 is a monologue: "Monday Mom signs it to him. Tuesday he signs half to me..."** Too neat for a man who has said almost nothing. Split it with a Bex line and make it his words in quotes: `"Monday it's mine. Tuesday half's yours."` / Bex: "what" / `"your mama keeps her boy. nobody goes digging around Alaska."`
7. **`pickle` 0 on the `closet` route.** "fireworks started over the lake" is the first mention of the fireworks on the sample path. That's fine, but `sample` 1 could plant it in a few words ("I can hear them all laughing in the yard. they're leaving for the lake fireworks at 8"). That would also make the house-empties-at-night rule visible on every path.
8. **Optional: `no_match` never mentions the journal**, even though on the `closet` route it's the reason they left. A route-neutral line after 5 would close the thread: "the deputy has Wes's journal now. Seward, May. Wes's handwriting". On the closet route she handed it over. On the other routes it reads as found in his duffel.

Checked and fine: one good ending (No Match), with a cold last line ("in case he comes home"). The `left_hand` and `pickle` endings read right from both routes. Mom is never harmed. No brands, no children, nothing sexual. Celia only gets fragments while she's in the closet. The time zones are right. The doodles are valid.

## Round 2 (quick check)

All 8 fixes landed as written: Bex is now Wes's high-school best friend ("you knew him better than anybody"); Ray's dock excuse in `lake` 5 explains Mom leaving; Mr. Haddock waits at the end of the drive (`loud` 4); "like he'd know" plants the cost in `closet` 3; keys + Mom won't leave in `hall` 2; the deal is split into his quoted words with Bex's "what"; fireworks at 8 planted in `sample` 1; the journal closes the thread in `no_match` 6. No new issues. **Overall 8.5: PASS.** No edits by the critic.
