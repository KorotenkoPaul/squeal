# Roof Access — notes (Dex Harlan, draft 2, 2026-12-17)

**Setting:** Tucson, July, a weekday at 9:31 a.m., in daylight. The roof of Bellamy & Rowe Jewelers in Mesquite Plaza, a strip mall. All business names are invented.
**Protagonist:** Luis, an HVAC tech on the roof fixing the store's AC.
**Reader:** Dee, the dispatcher at Luis's HVAC shop, who sent him on this call (independent critic, round 1). Not a neighbor (Grounded already uses one), relative or love interest. Being the one who dispatched him makes her part of Scroll Up: the detective asks who sent him, and wants the work order.
**Fear:** 3. A gun is mentioned but never fired. No injuries are shown, except an ankle in one ending. The hostage is an adult. Nothing involves children.

**Why he texts:** the roof hatch is open right above the office. He can hear the men, so they would hear him. Dee makes the 911 call and relays.

**The wire:** Luis spliced it fast without looking close (prologue), so he could miss that it was cut.

**Clocks:** Renata started the time lock at 9:31, so the safe opens at 9:41. Police are 8 minutes out and arrive silently at the front at about 9:40. Every C3 is at 9:40.

## Rules of the threat (all set up before the choices that use them)
1. **Noise carries.** Dee's text buzzes on the metal and the robber asks about it (start #10); Luis puts the phone on silent in the same message, so from then on texts and the robber's call only light the screen. The noise risk stays in his voice, the fan, the ladder and the engine. This is the cost of pulling up the ladder, of answering the call, and of the van's engine.
2. **Renata lied to protect him.** "Anybody else here?" "No." (start). If they find out he's there, her lie is exposed.
3. **"If anybody shows up, she comes with them."** The tall one says this in `ladder` and in `roofs`, before C2. It decides whether they take Renata.
4. **They leave by the back door to a silver SUV in the alley.** Dee already gave the SUV to 911 (start). The police know that car, so in Fourteen Feet the robbers want his van keys.
5. **The back door opens outward, and his van is parked right next to it, with the keys in his pocket.** This is planted in `answer`, `ring` and `down` before C3. A van parked against the door seals it from outside.
6. **He propped the door, and the AC wire "chewed by a rat"** (prologue, start #6). Both pay off in Cut Clean and Scroll Up.

## Branch map
```
start  C1: pull the ladder up / leave it, get away from the hatch
├─ ladder (hidden; the robber calls the number painted on his van)  C2: answer / let it ring
│   ├─ answer (they think he's across town and will leave Renata)  C3: van against the door → CUT CLEAN · stay flat → SCROLL UP
│   └─ ring   (they think he's nearby and will take Renata)        C3: stay flat → INSURANCE · van → FOURTEEN FEET
└─ roofs (the ladder is found; they know)  C2: climb down the fixed ladder / hide behind the cooler
    ├─ down (in the alley by the dumpster)  C3: van against the door → CUT CLEAN · run to the cops → SCROLL UP
    └─ stay (the robber is searching the roof)  C3: stay still → INSURANCE · drop 14 ft → FOURTEEN FEET
```
Each ending is reached from 2 routes. The ending text reads correctly from both.

**C2 changes the outcome.** The same C3 move ("jam the door with the van") is the good ending after `answer` and the worst ending after `ring`. After answering, the robbers are relaxed. After the call rings out, the short one is right at the hatch and the back door, and he catches Luis on the ladder.

| Ending | Luis | Renata | Last note |
|---|---|---|---|
| **Cut Clean** (good) | fine | fine, all three robbers in custody | The wire wasn't chewed, it was cut: someone killed the AC so whoever came to fix it would prop that door. |
| **Scroll Up** | suspected as the inside man | fine | The detective wants the texts. The first thing Luis wrote after "call 911" was that he propped the door. |
| **Insurance** | unhurt | taken in the SUV | Her phone keeps lighting up on the office floor: her husband, 9 missed calls. |
| **Fourteen Feet** | down in the alley with a broken ankle | taken | The tall one crouches next to him and asks which pocket the van keys are in. |

**C1 costs.** Pulling the ladder up is noisy right above them, but it hides the evidence and protects her lie. Leaving it is quiet and gets him distance, but they find out and her lie is exposed.

**C2 costs.**
- *Answer:* his voice, his name and a call on the robber's phone. *Let it ring:* the van plus silence means he's nearby, so they take her.
- *Climb down:* he's in the alley in the driver's view. *Hide:* he's trapped on the roof while the robber searches it.

**C3 costs.**
- *Van:* 40 yards in the open, a loud engine, and the driver can see him. *Stay flat or run:* they walk free, or they take her.
- *Stay still:* a bet on the clock. *Drop:* 14 ft onto a half-open dumpster lid.

## Phone-native beats (planned)
- **start #10:** Dee's text buzzes on the metal, and the robber hears it. This is the vibration as a knock. The app could show a short haptic shake on Dee's sent bubble.
- **`ladder` #6–7:** an incoming call from an unknown number lights up Luis's screen. It's the robber standing below and dialing the cell number painted on the van. A real "incoming call / missed call" bubble from an unknown number would be the strongest place for a phone-native mechanic.
- **Silences:** Dee's "Luis?" and "??" after every risky move. In Fourteen Feet, "Luis answer me" comes before the reply. A typing indicator that starts and stops before "down" would make it stronger.
- **Voice note or video circle (only if the owner approves paid generation):** none is needed. If one is wanted, use 5 seconds in `stay`: gravel crunching closer, with Luis breathing.

## Format
Every path has 39–40 messages including the choice taps. There are 13 messages before C1 and 3 choices on every path. There are 4 ending nodes (`cut_clean`, `scroll_up`, `insurance`, `fourteen_feet`), and each has wallpaper items. The doodles come from DOODLE and were checked by script. `messages` is the longest path (ladder → answer → cut_clean, 40). A grep found no clashes for these names: Luis, Dee, Renata, Hector, Bellamy, Rowe, Mesquite, or the title and ending titles.

**Variety:** this is a robbery with the hero trapped above it. Nobody stalks a woman, the setting isn't nature, and no child is involved. It has no fake police, no battery countdown, no dead zone, no car at night, and the threat never texts from the victim's phone. The setting is daylight on a roof.

## Revision log
**Draft 2 (2026-12-17)**, after own critic (7.5) and the independent critic:
- Phone on silent right after the buzz (start #10); the call in `ladder` and `ring` is silent ("no sound", "screen just glowed").
- Reader changed from neighbor to Dee, the shop's dispatcher who sent him (prologue). Scroll Up: the detective asks who sent him, writes her name down, wants the work order and the texts. Cut Clean's last line now says "whoever you sent".
- `down` respects the rules: the back door is still propped so he can hear in; Renata locked herself in the restroom when they went up after him; the short one dropped back through the hatch and the tall one yells it's almost open. That is the window for the van.
- `ring` plants the 14-ft back edge and the dumpster before C3; the option is now "Go over the back edge. Get to the van."
- `answer`: "a buddy picked me up for a parts run, van stays till I'm back" explains the van at the door; the choice now reads "Tell him you're out on a parts run."
- Insurance: "her husband. 9 missed calls" instead of the unintroduced Hector.
- "figured chewed": the prologue says he spliced it fast and didn't look close.
- Counts after revision: 13 messages before C1, paths 39–40 including taps, `messages` = ladder → answer → cut_clean (40). Doodles, keys and `next` checked by script.

**Translations (de, fr, es, ru):** units converted for metric readers: 98°F → 37 degrees, 14 ft → 4 m (the ending is "Vier Meter / Quatre mètres / Cuatro metros / Четыре метра"), 40 yards → 40 m. Times 9:40/9:41, "10 min", "8 min" and 911 kept. Russian names: Луис, Ди, Рената. `check_translations.py` is clean.
