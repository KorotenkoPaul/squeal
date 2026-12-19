# Review: Cut-In (Dex Harlan), round 1 (2026-12-19)

| Criterion | Score |
|---|---|
| Hook (first 3 messages) | 9 |
| Chills / tension | 8.5 |
| Threat logic (facts before choices) | 7.5 |
| Pivotal choices | 8.5 |
| Endings | 8.5 |
| Chat realism (why texting, timing) | 8 |
| American English | 9 |
| Author style (fast, timer, tactical choices with a price) | 9 |
| Rule 8 (16+, no gore) | 9 |
| Rule 15 (diversity) | 7 |
| Phone tricks | 9 |
| **Overall** | **8.2: PASS after required fixes 1–5** |

This is pure Dex: "somebody just latched the hatch behind me" by message 3, a clock that is a number (4.6 → 8.2), and a rancher whose truck, gate key and "it's my land" make him a real player. Every fork has two sensible options, each with a price. Edge-On's "he signed the bolt logs on 18 of them" / "What was that bang?" is an excellent chill for a good ending. Fifteen RPM tells the death only through sound, which is clean for rule 8. What keeps it from a higher score is technical: a turbine tech reader would catch four things, and all four are one-line fixes.

## Technical plausibility
- OK: rotor lock pin (hydraulic, engaged from the nacelle) as the condition for entering the hub, the hatch from nacelle to hub, cut-in near 8 mph (~3.5 m/s), 15 rpm, wind higher at hub height than on the porch, SCADA fault to a tablet, blade tips at ~120 ft from a 280-ft hub, the self-rescue kit.
1. **Required. LOTO: `start` 7** "my lock and key were in my bag". Under lockout/tagout her personal lock hangs on the isolation point the whole time she works. In her bag, she was never locked out. → "my lock's on the panel out there. my key was in my bag. my bag's out there with him". He then removed her lock with her own key, and the log says R ACOSTA. That's realistic and nastier.
2. **Required. An e-stop never has a code.** E-stops are always a bare red button (`back` 6, `wait` 6 "e-stop… code 1919", `door` 2). Make 1919 the **tower door keypad**: `wait` 6 "…base controller and the e-stop are right inside the tower door. door code 1919". `door` 2 "Punched 1919 on the door. Red light." / `door` 3 "he changed it". This also fits better with "if you stay in front of that door he can't get to the base panel" (`door` 7) and The Lift's "door's locked from inside".
3. **Required. Feathering logic.** A parked turbine already stands with its blades feathered (edge-on). Turning them edge-on wouldn't change anything. Add the villain's move to `start` 6: "…and he's pitched all three blades flat into the wind. it'll grab the first gust". Now feathering them back (`back` 4, `wait` 5) undoes his work, and one blade out of line with the other two (pitch asymmetry) faults the controller. It also explains why the rotor turns at 4.6 mph in `nose` 5.
4. **`drop` 2** "rope's smoking in the descender". Turbine rescue descenders are auto-braking with a fixed speed (~1 m/s), so you can't go faster. → "descender's one speed. slow. it's hot through my glove". Together with the "as fast as that descender will let you" choice, this adds tension.
5. **Required. `drop` C2 "Stop and hang right there" doesn't follow from the facts.** She is at 150 ft. `drop` 4 says the blade "missed. 10 feet", but nothing says hanging still will kill her, so Fifteen RPM on this route looks arbitrary. Add the fact before the choice, after `drop` 5: "every puff swings me in toward the tower. into where the blade goes". Then hanging has a clear price (the swing) and a reason (Garrett can't reach her).
6. **`drop` 6** "I can hear it through the steel". A rope from the nose hangs several yards in front of the tower, not against it. → "I can hear the lift motor in the tower".
7. Optional, `nose` 1: "anchor's on the hub frame". The hub turns, so the rope has to leave from the center of the nose or it winds around. → "anchor's dead center on the nose ring".

## Logic / realism
8. **Fifteen RPM from `back`**: the reader chose "I'll get to the stop at the base first", but the ending never says why Hutch failed. On this route the code change was never shown. Add a route-neutral line after "hutch it's going": Hutch "1919 won't take. Red light." This fits both `back` and `drop`, because Hutch would try the door either way.
9. **`start` 4–5, the missed call.** A call from the reader shows "No answer: Reyna", but "DON'T call. he'll hear it ring" means it rang. → "DON'T call. it buzzed. he'll hear that".
10. **Hutch's punctuation**: "What happens when it restarts" (`start` 8) and "How fast" (`nose` 6) have no "?", while all his other lines are full sentences. Add "?" to both, or make it his habit everywhere.
11. **`start` 11–12** are two long clue messages back to back while Garrett is 4 ft away. Split 11 after "came off in march" with Hutch: "I remember." It's still under the batch-1 "3 in a row" rule, but it reads as a dump.

## Rule 15
12. Dex already has Blue Sky (weather clock + a rope + the reader drives toward the hero) and Roof Access (a tradesperson up high, the reader on the ground). Cut-In's skeleton differs (a frame-up killing, a clock you read off an instrument), so it passes. But don't put it next to Blue Sky in the release order, and the notes rightly add "wind/weather clock, self-rescue rope" to the avoid list.

## Checked and fine
- 8 paths of 39–40 messages, 3 choices on each, first tap at 13. Every ending is named and has route-neutral text (Edge-On via feather/door, The Lift via back/feather, Thank God via drop/door, Fifteen RPM via drop/back). One good ending. `--check` passes.
- Phone tricks: the missed call, The Lift's `knock: 2` ("polite"), and Thank God's `silence: 6` are each placed on the peak beat.
- Invented names (Grayhorse Wind, Corliss). No weapon, no gore, no child, no romance. A rancher landowner as reader is new.
