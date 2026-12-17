# Review: Call Light (Wren Ashby), round 1

| Criterion | Score |
|---|---|
| Hook | 9.5 |
| Chills | 9 |
| Threat logic | 8 |
| Pivotal choices | 8.5 |
| Endings | 9 |
| Chat realism | 7.5 |
| Natural American English | 9 |
| Author style fit (folklore, strict rules the reader assembles) | 9.5 |
| App Store safety (16+) | 9 |
| **Overall** | **8.0: REVISE (light). The quality passes, but 2 cross-story fixes are mandatory before acceptance** |

This is Wren at the level of Two Knocks. The typewritten card, "They always wait for that", the call lights stepping down the hall, Carol in the elevator holding the door, "YOUR NURSE TODAY IS: Rosa". Every rule (the line, the fire doors, "never say yes", only a nurse can walk him out) is stated before the choice that uses it, and all four endings come straight out of those rules. Fixes 1 and 2 are required; the rest are polish.

## Fixes

1. **MANDATORY: rename Mr. Okafor.** Do Not Disturb's heroine is Amara Okafor and its ending is titled "Mr. Okafor". Change the patient in `wait` 8, `redline` 3, 4, 5, 6, 7 and the choice "…not Mr. Okafor", and `yes` 3, 9. Avoid Polish names too, since Sublet has the Kowalskis and Ostrowski. Suggestion: **Mr. Pruitt**.
2. **MANDATORY: replace the fire alarm.** Do Not Disturb also uses a fire alarm as the threat's lure, and there it is load-bearing. Here it's one node, and it's also unrealistic: a hospital fire alarm pages "Code Red 4 West" overhead and brings security and the fire department within minutes, yet Rosa is alone for half an hour. Suggestion, keeping the same structure: `answer` 7–10 → "4:20. the unit printer just woke up" / an old carbon form: "TRANSFER ALL 4 WEST PTS TO 3 EAST. NURSE TO ESCORT." / "bed board's line just rings and rings. and his light is back on" / Rosa: "and if it's real? they've been moving flu patients all night. five of my six can't walk". C2: "Follow the order. Move everyone downstairs." In `evac`, drop the strobes and smoke. `evac` 8 → "transport just called. they're holding the elevator for 4 West". C3: "Push her through now. They're holding the elevator." That sets up the payoff in `discharged` 8, where Carol is the one holding the elevator door.
3. **The "his doorway" rule gets dropped.** The card says "Stand in his doorway". `hall` 5 raises the doubt ("what if it doesn't work out here"), but in `right` it simply works at the desk, so the rule turns out to be fog. Resolve it in `right` for the hall route, something like "he stopped in the doorway of 403, right across from the desk. I said it to the doorway". Or make `right` 1 neutral: "said it to where the footsteps stopped".
4. **The shared ending `right` 2** ("the call lights started going off. one by one, back down the hall") doesn't match the `evac` route, where only 412 was lit. In `evac`, add a line about call lights coming on room by room, or reword `right` 2: "the lights went off. 412 last."
5. **`start` is dense.** Rosa's 6, 7, 9 and 11 are long, clue-heavy messages. 11 packs the card's last line, the time, and the layout of the hall into one. Split 11: "last line on the card:" / the quote / (Jen reacts) / "3:13. still on. 412's at the dead end past all my patients".
6. **`wait` 2** is one long message summing up Denise's call. Split it into 2–3 fragments ("she picked up" / quote / "then she got paged to a code").
7. **Wallpaper:** 6 shared doodles plus 2 per ending is heavier than the owner's E + 2 shares rule (Two Knocks has 4 shared). Drop two shared ones (for example `bulb`, `cross`).
8. **Overlap with Sublet:** both heroines were nurses. Sublet changes Priya's job, so nothing to do here.

Checked and fine: the reason for texting (sleeping patients, paper-thin walls) works. Jen as a roommate bartender awake at 3 a.m. is a good new reader type. The C2 and C3 options all have a real motive and a real cost. There's one good ending (Right With You, with an earned chill). Admitted is set up by "They always wait for that". The doodles are valid. No violence on screen.

---

# Round 2 (final)

**Score: 9.0. Verdict: PASS.**

Both mandatory fixes are in. The patient is now Mr. Pruitt everywhere, with no Okafor and no Polish names. The fire alarm is gone, replaced by the ghost transfer order on the carbon form and "transport holding the elevator", and Carol holding the door in Discharged pays it off. That's better than the alarm was. The doorway rule is resolved (403, 411, 406), and `right` 1 "the doorway he was standing in" works on every route. `start` and `wait` are split into fragments with Jen reacting in between. The wallpaper is now 4 shared doodles.

Re-checked every path. All rules (the line, the 5 minutes, the fire doors, a nurse to walk him out, never say yes) are stated before the choices that use them. The `redline` C3 bait ("He wants a nurse, not Mr. Pruitt") has a reasonable logic, and the card's "never say yes" exposes it. Paths are 37–40 messages. The JSON is valid, and `messages` matches the longest path.

**Edits made:** `right` 2 "then, way down the hall, the bed creaked" → "then the bed in there creaked". On the `evac` route Rosa is at 411, right next to 412, so "way down the hall" was wrong there. The new wording fits every route. Not on the longest path, so `messages` is unchanged.
