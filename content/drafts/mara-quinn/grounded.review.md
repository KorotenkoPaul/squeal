# Grounded (Mara Quinn), critic review, round 1 (2026-12-17)

| Criterion | Score |
|---|---|
| Hook (first 3 msgs) | 9 |
| Chills | 9 |
| Threat logic (facts before choices) | 7 |
| Pivotal choices (motive + cost) | 8.5 |
| Endings (one good, logical from every route, varied final notes) | 7 |
| Chat realism | 8 |
| Natural American English | 9 |
| Author style (Mara Quinn) | 9 |
| Rule 8 (sedation/overdose implied only) | 9 |
| Rule 15 variety | 6.5 |
| **Overall** | **7.5: REVISE** |

The best Mara Quinn premise so far. "the nails are still in the walls", the cut-out sleeve, "crusts for Pretzel" and "whispering sorry... to the stairs" are excellent. The sorry rule and the "calls first" rule are planted in `start` and drive every ending. C1 matters: asking gets you the key, and staying quiet gets you the hen and the company. Rule 8 passes: the pills and the overdose stay implied ("almost empty", "ICU"), and every character is an adult. The problems are route gaps where an ending doesn't follow from one of its two routes, plus too much overlap with Mara's own earlier stories.

## Fixes (numbered, must-do unless marked optional)
1. **driveway → No Postmark: Nell has no key.** In `driveway` Nell left the key on the counter and Mom "slid it back on her wrist". Mom is now downstairs, outside a deadbolted soundproof room. Then `no_postmark` opens with "I'm on the drum room floor with Josie's head in my lap". How did she get in? Add a 2–3 message bridge node (e.g. `back_in`): Mom is on the step, Nell holds out her hand, and Mom unlocks it herself ("go on then. see what you made me do"), then `next` → `no_postmark`. If the format can't take a bridge, change the C3 text and add a neutral line to the ending.
2. **party → Denver: no deputy exists on this route, and there's no time.** `denver` has "the deputy apologized. to Mom" and Josie "showered. hair brushed", but on the party route nobody called 911, and Mom was downstairs for about a minute before the table "goes to look". Change the C3 text to something like "Stand up, tell the whole table, and call 911 right there". Add one line showing the delay (e.g. Aunt Lorraine laughs, says sit down, the cake gets cut). Drop "showered" from `denver` and keep "hair brushed, Mom's blue cardigan".
3. **Her Word: the timing fights `driveway`.** `driveway` says a deputy is "about 25 min out", but in `her_word` Nell gets "lights behind me" within minutes on the county road. A barely conscious woman from a locked room also wouldn't be released at a traffic stop with no medic. Move the scene to the ER doors: "a deputy was already waiting at the ER. she called first". Josie gets checked and says she took Mom's pills herself. The "sorry" rule makes that land harder.
4. **Visiting Hours: Mom's motive and timing.** Notes rule 6 says Mom uses the bottle only once Nell *has seen* Josie. (a) On the hen route Nell put the key back, so show that Mom knows. One neutral line at the top of `visiting` works for both routes, e.g. "she looked at my knees. basement dust. she knew". (b) On the party route Nell is "a minute behind", and that's too fast for "won't wake up". Plant a real delay in `party`: Lorraine grabs her, or the basement door is latched from below.
5. **Variety (rule 15): two endings repeat Mara's own finales.** "she said Mom" (Her Word) and "Josie lives with Mom now" (Denver) are the same beat as Seventy-Six *Nothing to Remember* and Birdie *Reduce*: the victim sides with the abuser. Keep Denver, which has the strongest image ("I'm the sleeve"). Give Her Word a different final note. For example: Nell in the back of the cruiser, in the side mirror Mom slides the coil back on her wrist, and the deputy hands Mom *Josie's* phone.
6. **Variety (rule 15): the setup echoes Prodigal.** Prodigal also has a family celebration at Mom's place, a sibling texting from the party, guests and a deputy. Minimum fix: make the birthday-party trappings less prominent than the basement. Optional: move it to a non-party day. The guests at four are a useful clock, though, so this item is a flag, not a blocker.
7. **Place it.** The JSON never says where Mom lives. The notes say outside Fort Wayne. Add it to the prologue so that "Ruben can't come" (about 2 hours from Indianapolis) and "county road" make sense to the reader.
8. **Neighbor reader (shared with Roof Access).** Ruben stays a neighbor: his knowledge of Josie's habits (crusts, Pretzel) drives the clues, and the role is earned. Roof Access changes its reader instead (see that review). Drop nothing here.
9. **Phone-native beat:** put it in the JSON, not only in the notes. In `her_word`, show the typing indicator starting and stopping, or Ruben's 2–3 unanswered "Nell?" before the next line. (Optional: the declined missed call in `start`.)

## Keep as is
The start node, the hen and the third refill, "she always calls first", "Come home when you're sorry", the four different final notes, the doodles (all valid), and the path length (37–40).
