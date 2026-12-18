# Review: Ten After Six (Wren Ashby), round 1

| Criterion | Score |
|---|---|
| Hook | 7.5 |
| Chills | 8.5 |
| Threat logic (facts before choices) | 7.5 |
| Pivotal choices | 6 |
| Endings | 8.5 |
| Chat realism | 8 |
| Natural American English | 8.5 |
| Author style fit (folklore, a deal with rules, place) | 9 |
| App Store safety (rule 8, 16+) | 10 |
| Variety (rule 15) | 7 |
| **Overall** | **7.5: NOT YET. Rewrite fixes 1–5, then it passes** |

This is the most tender story Wren has written. A miner comes home every dusk as far as the steps, and the photo smudge turns into a man year by year. "tomorrow, Ada" / "He talked? … No. Not once." is the best beat in the batch. All four part-2 endings follow from the deal, and each has its own chill: "I'm the gray one", the porch light at Mom's, the flat last note from the cemetery, and "Ada, don't go down the steps". The setup is fresh: an estate-sale buyer, Pennsylvania coal country, a whistled answer. What drags the score down is part 1. Its only choice changes nothing, both of its endings close on the same line, and part 2 then opens the same way for both.

## Fixes

1. **C1 isn't pivotal (STORY_NOTES: "обе ветки заканчиваются похоже" is the textbook bad case).** `dark` and `porch` both end on "he's whistling. low, high, low" / "and Wes, I know the answer…", and part 2 `start` ignores which one happened. Part-2 convergence is fine in itself, but only if C1 decided something first. It's also the catalog's first multi-part interactive story, and how a part-1 "Ending 1 of 2" plus "Next part" should look has never been specified. **Recommended:** make it one part and let C1 route the tree, using a fact you already planted (the prints "go right up to the front door… like… nobody was home"):
   - `dark` → he gets no answer, so he comes up the steps. Three weeks of prints prove he does that, but tonight somebody *is* home. Go straight into `unanswered` (C3b: letter / truth). The cost of a dark house is that silence counts as not answering.
   - `porch` → he sees her face and takes his hat off "like you do for a lady". She runs inside → C2 answer / don't answer (→ `answered` C3a or → `unanswered` C3b).
   - That makes 4 forks and 4 endings, and C1 now decides whether the reader ever gets the "answer him" option. **Fallback** if it stays two parts: give each part-1 ending its own last line, and give part 2 a first line that fits both routes and points back to each ("he saw me or he didn't, Wes, he's still at the bottom step").
2. **Contradiction: P1 `start` 12 "she did whistle on the porch. every night at dusk. three notes"** vs. the end of both part-1 endings "I've never heard it in my life". Ada has heard it. Make it: "I heard her whistle it a hundred times and never once tried. it's right there in my throat now".
3. **Wes flips with no bridge.** `start` 18: "That's a sad old diary and a coincidence of names. That's all it is." Four lines later his C1 option is "Kill the lights. Make the house look empty". Start the option with "Humor me." (keep the porch option as it is, which fits a skeptic). Or let the prints line get a Wes reaction first: "…Okay. Humor me."
4. **Rule 15 / avoid-list ("old person handing over rules"): partly a repeat.** Tally Ridge (Gran) and Lake Talks (the old-timer) already hand the reader the rules. Here a dead widow's letters do it, and P2 `start` 6–7 reads like a rulebook: "If some evening I don't answer, you'll come up the steps… if I ever go down them to you, I'm going home with you." The diary framing helps, but cut the explicit if/then. Keep only "it told me that was my yes". Let Ada work out "no answer = he comes up" from the prints ("three weeks nobody answered. the prints go right up to the door"). Plant "going down the steps = going with him" as a feeling, not a clause: Ada says "she never once went down those steps after dark. not even for the mail". The letters then stay a love diary rather than a manual. This also answers the author's flag: the letters stay, but they stop explaining the rules.
5. **`say_your_name` 4: "the latch is lifting".** Nothing says he can open a door. `unanswered` 8 even says "he's not trying the door". Plant it before C3b. One option: the 1962 letter says "you'll come up the steps to find me, and once you've found me there's no door in it". Another (fits fix 4): Ada in `unanswered`: "the prints stopped at the door because nobody was here to find".
6. **P1 `start` 7: "no, thank you. really."** reads as Ada turning the letters down. → "oh. thank you. really."
7. **The hook is slow.** It takes 23 messages to reach the first choice (REVIEW_RULES 4: ~15). Cut 2–4: merge 5+6 ("sorry, who is this?" can go, since Wes introduces himself in 1), and trim 8 ("she never even moved his chair" can stay, "she never remarried" can go). Also make message 3 land harder. It's the line the whole story hangs on, so give it its own beat after Wes's "Sorry, this is strange." or similar.
8. **`not_tonight` 3→4:** "Text me tomorrow at 6:11. Every night" followed by "Ada! I was hoping you'd write" makes it sound like they lost touch. → "Ada! Right on time. How are you?" That keeps the nightly ritual alive.
9. **`unanswered` 9: "he sounds so cold".** A voice can't sound cold. → "his voice sounds like it's coming up a shaft" or "he sounds so tired". Save "cold" for `say_your_name` 9 "his hand is so cold", where it hits.
10. **Optional:** the "Unknown, three rings" call shows up in `dark`, `porch` and `forwarding`. It's a good motif and a real phone-native beat. Keep it, but build it as a genuine missed-call card in at least one place, not just text.

Checked and fine: one good ending (Wait for Me) with a cold last note that follows the deal (an Ada Pell still answers). Every C2/C3 fact comes before its choice: the yes-rule, the 1971 Ruth letter (deliberately ambiguous, so both C3a options are fair), and the 1994 "all you know now is the porch and my name" (sets up Say Your Name). Each C3 option has its own reason and its own cost. Dusk at 6:10 in late October in Pennsylvania is right. Fragments come at the danger points. Path lengths are 36–40. All names are invented (Larkin Hollow, Hatcher, Carrick, Harrisport, Number 4). There's no violence, and the kids only get a passing mention. All the doodles are valid. Reader role and setting are new.
