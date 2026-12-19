# Half the Rent: critic review, round 1 (2026-12-19)

**Score: 7.5 / 10. Revise** (close; the fixes are mostly single lines).

| Item | Score | Note |
|---|---|---|
| Hook | 7.5 | "it's after 9. you said tonight" is impatient, but there is no fear yet. Fear 3 is fine for this genre. |
| Chills / tension | 8 | The deleted "I saw her in it on the 2nd", "I paced it", "she has bangs now", and the new roommate. |
| Threat logic | 7 | The turn is fair and well clued. Choice 1 is leaked by `start` #12, and Same Shift contradicts the order (fixes 1–3). |
| Pivotal choices | 8 | P2 forks are real (warn / lie / threaten / let her in), and each has a reason. P1 C1 is weak (fix 1). |
| Endings | 8.5 | Eight endings with distinct meanings. Room for Rent is a great cold good ending. Every Sunday lands. |
| Chat realism | 8 | Ike's formal, capitalized replies against Cory's lowercase work. Why texting is clear (client 4 h away). |
| American English | 9 | "civil protection order" is the right Ohio term. "utilities included". |
| Author style | 9 | Quiet, warm narration over contradicting facts. The reader sees it before Ike says it. |
| Rule 8 | 7.5 | Handled seriously, nothing graphic. But the good ending never shows Juniper safe (fix 4), and Same Shift reads as a legal "loophole" (fix 3). |
| Rule 15 | 8 | New reader role, not home or family, no "authorities believe the villain". Stalking overlaps Do Not Disturb, from the opposite side. |
| Phone tricks | 8.5 | The deletion is perfect. The missed call in `warn` and the silences come at the right beats. |

**People-finder realism:** mostly yes. A one-man skip tracer finding a workplace in three weeks and hitting the confidentiality program is believable. A real one would ask the purpose up front. Ike's prologue line, "Most of his clients want an address", covers that. The "statement's attached" at 2 a.m. is a stretch (fix 5).
**Part 2 after all four P1 endings:** "good morning! I'm here. booth by the window" fits all four, including Across the Road (already in town). **P2 first choice is new:** yes.

## Fixes (numbered, by node and message)

1. **P1 `start` #12 gives away choice 1.** "Days, at a garden center on the main road" plus "one main road" (#4, and 9:14 #5) means Ike has already handed over the workplace, so "It's Bracken Creek Garden Center" vs "Not yet" changes nothing. Make #12 "I also have where she works." Then #13 "she always wanted to work with plants" becomes a slip the reader can catch, because Ike never said plants. 9:14 still works ("you already gave me Bracken Creek… how many places can a town that size have").
2. **P2 `start` #5 vs `same_shift` #4–6.** In the morning, the man in the apron stands guard with his arms crossed after Juniper ran in. At noon the same owner hires her off the sign. Separate them: #5 becomes "a man in a green apron came out and stood by their door" (no crossed arms), and Same Shift #4 becomes "the man at the register isn't Dev. he's Russ, the owner. he just got in. he's so nice".
3. **`same_shift` #7–8: the order wording contradicts Ike.** P2 #7 says "stay 500 feet away from her", and Cory answers "it says 500 feet from her HOME". Make her misreading in-character and plausible: Ike "It says from HER, Cory." / Cory "it says her residence and her place of employment. her place of employment is in Columbus. I read it this time". It stays wrong, but now it's her kind of wrong, not an author slip.
4. **`room_for_rent`: show the victim is safe** (rule 8 for the good ending). Add one Cory line after "I didn't get to see her face. not once": "the police drove her home. like I'm the one she needs protecting from". It shows Juniper safe and keeps the unreliable voice.
5. **P2 `start` #9 "Her statement's attached."** A 2 a.m. records search gives a case index, not the petition. Change it to "The docket's public. Her petition says you didn't meet in seventh grade…". Or have Ike call the clerk at 8 a.m.
6. **`every_sunday` from the `lie` route.** Ike has just sent her to "their other store, out in Halvern", and #2 says "I'm not going to chase her today". Make #1–2 route-neutral: "ok. I trust you. you'll keep checking for me" / "I'm going home. she can have her space".
7. **`lie` → `room_for_rent`.** "I lied… The police are there for you" is answered at once with "ok. I'm in the car". Room for Rent can't hold a route-specific line, so give the hurt one line elsewhere. Either put it in the second choice text ("I lied, Cory. I'm sorry. She's inside…") or move "I didn't get to see her face" after a short "you lied to me too" in the shared opening. Either works.
8. **Optional:** in `warn`, Ike doesn't answer Cory's missed call. Add one line to Ike's next message, "I was on with the store", so the silence reads as a choice, not a gap.

Keep as is: the pothos thread through every ending, "you sound like Dev", "Five hundred feet is a very specific joke", Larch Street's FOR RENT sign, and "every Sunday, Ike".

# Round 2 (2026-12-19)

**Score: 8.5 / 10. PASS** (fix one line before publishing; no new round needed).

I checked all 8 fixes and all 12 paths (4 in part 1, 8 in part 2). `build.py --check` passes. Part 1 paths are 31 messages including taps, part 2 paths 37–40.

| Item | R1 | R2 | Note |
|---|---|---|---|
| Hook | 7.5 | 8 | "she always wanted to work with plants" is a slip the reader catches early. |
| Chills / tension | 8 | 8.5 | Pushback before Room for Rent, and the police car in the mirror. |
| Threat logic | 7 | 8.5 | Narrator rules 1–5 hold on every route. One wording slip in Same Shift (fix below). |
| Pivotal choices | 8 | 8.5 | P1 C1 decides something again. "garden center(s)" on the `hold` route is now a slip, not a leak. |
| Endings | 8.5 | 8.5 | |
| Chat realism | 8 | 8.5 | "I was on with the store" fills the missed call. |
| American English | 9 | 9 | |
| Author style | 9 | 9 | |
| Rule 8 | 7.5 | 9 | Juniper is shown safe in the good ending, and Same Shift no longer reads as a legal loophole. |
| Rule 15 | 8 | 8 | |
| Phone tricks | 8.5 | 8.5 | At most 3 per path, never two silences in a row. |

## Fix check
1. P1 #12: **done**. Across the Road ("I didn't need the garden center") and 9:14 ("how many garden centers") now give her away, because Ike never said "garden center" on the `hold` route. That's a good extra.
2. Apron man and owner: **done**. "he just got in" separates Russ from the man at the door.
3. Same Shift misreading: **done, but one detail breaks** (fix before publishing).
4. Victim safe: **done**. "a police car was pulling out of their lot with her in it. taking her home."
5. 2 a.m. search: **done**. The case listing plus the roommate ad is believable, and it sets up the Room for Rent ad.
6. Every Sunday: **done**. It reads true after both the Halvern lie and "sit down and wait".
7. Pushback before Room for Rent: **done**. "you don't get to be sorry" fits all three routes, since every choice into it says "I'm sorry".
8. Missed call: **done**.

**Part 2 after each part-1 ending:** "good morning! I'm here. booth by the window" fits all four. After Across the Road she's already at the motel. After Green Apron she said she'd be there when they open. After Five Hundred Feet and 9:14 she found the place on her own. The prologue's "ran the name on his client's money order" works whether or not Ike raised "C. Vail" in part 1. **Victim safe in the good ending:** yes, from `leave`, `lie` and `threat`.

## Fix before publishing (one line)
- **`same_shift` #8: "it lists our apartment and the bakery in Columbus."** "Our apartment" is Cory's own home. She still lives there and pays the half rent ("there's nowhere to go but our apartment"). An order can't list Juniper's residence as the apartment the respondent lives in. Juniper had already left in March and filed in April from a sealed address. Suggest: "it says her residence and her place of employment. her residence says CONFIDENTIAL. her employment says the bakery in Columbus. I read it this time." That's still Cory's kind of wrong, and it echoes the sealed address from part 1.

## Optional
- Green Apron → part 2: Ike took $800 to "try" for the address, and Cory never brings it up the next morning. A route-neutral "anything new for me?" after P2 #1 would cover it. It fits every route.
- `talk` route: Juniper saw Cory at 7:50 and dropped her coffee, yet nothing happens until noon. The man at the door is the response. If it's easy, one Cory line could show it ("he's been standing there all morning").
- `threat` → Room for Rent: Ike calls at #1, and by #6 the police are already leaving with Juniper. The gaps between texts can carry that, so it's fine as is.
