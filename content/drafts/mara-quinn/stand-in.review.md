# Review: Stand-In (Mara Quinn), round 1

| Criterion | Score |
|---|---|
| Hook | 9 |
| Chills | 8.5 |
| Plausibility of the scheme (teeth, hair, voice) | 6 |
| Facts before choices | 7.5 |
| Choices viable (each has a reason and a cost) | 7.5 |
| Endings logical from both routes | 7.5 |
| Fear 5 without gore | 9 |
| Rule 8 (no real places beyond a state; no self-harm framing) | 6 |
| Variety vs Prodigal / Two Knocks (rule 15) | 7.5 |
| Chat realism / language / author fit (not family, not home) | 8.5 |
| **Overall** | **7.5: NOT YET. One more round; fixes 1–8 are required, the rest are recommended** |

The premise is strong. It's a new reader role, the reader is complicit, and "my teeth. my hair" is a first-rate turn. Every route has 3 choices, 4 endings, a good ending, and two well-placed phone tricks (the deleted message and the 6-second silence). `build.py --check` passes. But the forensic scheme has holes a reader will notice, especially after Prodigal raised fingerprints. And the planted "last call" reads as a suicide note.

## Fixes (required)
1. **Self-harm framing (rule 8).** In `start`, "'well, now. I'm so tired, Ro. I can't do October.'" is repeated in `flat_rock` as the news clip "'Well, now. I'm so tired, Ro.'". Together with "fell from a canyon rim" it reads as despair before a jump. Make the scripted line set up an *accident*: "'well, now. I've started walking out to the flat rock again, Ro. like Harold and I used to.'" Keep "her trial's in October" as Kit's own fact. Change the news clip to match, and keep "I taught you every vowel".
2. **Fingerprints.** A defendant awaiting trial has been booked, so her prints are on file. A medical examiner checks prints on a body before dental records, and in `october` Kit could prove who she is with one inked card. Prodigal itself says "the only thing stopping a fingerprint check is your mom". Fix: in `start` make it "the grand jury's in October", so she hasn't been charged yet and has never been printed. In `october` the card becomes "Room 3B" for her grand jury appearance, and the logic holds.
3. **Resemblance and age.** Nothing says Kit looks like Celeste, yet Kit's body must pass as Celeste and Celeste must pass as Kit on Kit's passport. The ages are 31 (`her_name`: "kit navarro, 31") and 44 (`flat_rock`: "Celeste Orrin, 44"). Narrow the gap, to 38 and 42 for example. Plant the original request in the prologue or in `start`: "he asked for five-seven, dark hair, around forty, nobody at home." That also sets up the `released` sting ("Five-five, dark hair. Nobody at home.") as an echo.
4. **`released` sting lacks a plant.** "Kit, he just described me" only lands if we know Simone lives alone. Plant it on every route. In `start`, after "He asked for someone with nobody at home asking questions", add: "I remember thinking, that's half my students. That's me."
5. **Voice-learning logic.** In `name`, "three weeks of me on video with you, four nights a week, doing her" means the cameras mostly recorded Kit doing *Celeste's* voice, not her own. Change it to "the cameras. three weeks of me between takes. being me". Then shorten it (see 9).
6. **Why Simone doesn't call the sheriff.** The 911 objection is only in `sick` ("and tell them what? that I'm the woman pretending to be her? nothing's happened"). In `walk`, `name` and `slope` the reader asks why Simone doesn't call. Move it into `start` before C1, as a Simone/Kit exchange. In `sick` leave a short echo, "I told you. nothing's happened".
7. **Rule 8, real cities.** Remove Albuquerque (`released`, `office`), Las Cruces (`her_name`), St. Louis (prologue) and Lisbon (prologue, `office`, `her_name`, `released`). Use "the airport", "from down near the border", "in Missouri", and "Portugal" or just "overseas". The +351 voicemail can stay: it's a country code, not an address. In `her_name`, "feed store receipt" is fine.
8. **`released` from both routes: what happened to "Celeste"?** If Kit vanished after the noon drive, no rim fall happened. In `flat_rock` the fall is "on the news here", so in nine days Simone would have seen it. Add one Simone line before the email: "And nothing about Celeste on the news. Nothing at all. Her lawyer says she's resting." Then the reader understands that the body was used elsewhere, or that the plan simply moved.

## Fixes (recommended)
9. **Rule 6, short messages in danger.** In `name`, Kit is face to face with Celeste on a 3-foot ledge, so the long explanation breaks rule 6. Kit sends "the cameras", and Simone finishes: "Three weeks of you on video. She was listening to you be you."
10. **Choices that look like losing ones.** In `night`, "Take it" has no counterweight, because waiting costs nothing. Give Paul a lever: "If you're still in there at sunrise, Ms. Orrin will have to report a stranger in her house who took forty thousand dollars to impersonate her." In `slope`, give "Be Celeste" a reason. Kit adds: "if I say I'm not her I'm a stranger with no ID in a rich woman's house, and paul's standing right there."
11. **`october` trap needs a concrete lever.** "you've only ever seen me on a screen" is psychological. Add one line from Kit: "and if I'm not celeste, I'm the woman who took cash to call her sister as her. that's a crime too." The voice slip with Ro then stays the chill.
12. **Voice copying not set up on the `sick`/`office` route.** In `flat_rock`, "she's saying my name. in my voice" arrives with no explanation. Plant it in `sick`. Kit hears Marta through the door: "she just laughed out front. simone, that's my laugh."
13. **Rule 15, overlap with Two Knocks.** In `flat_rock`, "someone's on the path behind me / she's saying my name. in my voice" closely repeats Two Knocks ("someone behind me said it too. my voice"). Invert it. In the dark Kit hears *Celeste's* voice, the one she learned, saying "well, now." That makes it Kit's voice work turned against her.
14. **Dental gap.** The medical examiner pulls records from the dead woman's *own* dentist. In `start`, add after the x-ray line: "he said he's her dentist. the only one she's let in since harold died." Also make **Ro her husband's sister** ("harold's sister ro"). Then no sibling DNA check is possible, and Ro hasn't seen her face to face in years.
15. **Path length.** start, walk, name, flat_rock is 42 messages including taps, and the norm is 25 to 40. Fix 9 and cutting "Where are you now?" in `walk` bring it to 40.

What should stay as it is: the hook, the deleted message with "I saw that", "he sets it down on the counter and steps back", "I know my own crooked tooth", Dale's receipt on the fridge, and the four different final stings.

---

# Round 2 (2026-12-19)

I read every node of the revised `stand-in.json` (start, walk, slope, name, sick, office, night and the 4 endings), on all 8 paths.

## The 15 fixes
| # | Fix | Status |
|---|---|---|
| 1 | Self-harm framing | **Done.** The Ro line is now "I've started walking out to the flat rock again… like Harold and I used to". "Tired" and "can't do October" are gone. The news clip matches it, and "every vowel" stays. The only "tired" left is Paul's ("he sounds so tired", `night`), which is fine. |
| 2 | Fingerprints | **Done.** "Grand jury's in october" plus "she's never even been fingerprinted" (`start`). The card says "Grand jury… Room 3B". The word "trial" no longer appears anywhere. |
| 3 | Resemblance and age | **Done.** 38 and 42. The prologue plants "five-seven, dark hair, around forty, nobody at home", and `released` echoes it. |
| 4 | Simone lives alone | **Done**, in `start`, so it's on every route. |
| 5/9 | Voice-learning, short message | **Done.** Kit sends "the cameras" and Simone finishes the thought. |
| 6 | Why not the sheriff | **Done** before C1 ("they'd call the house, and paul would know I know"). `sick` echoes it with "I told you". |
| 7 | Real cities | **Done.** A grep finds no Lisbon, Albuquerque, Las Cruces or St. Louis. What's left is New Mexico and Missouri (states), Portugal (a country) and +351. |
| 8 | `released`: no news | **Done.** "Her lawyer says she's resting." |
| 10 | Choice levers | **Done.** In `night`, Paul's threat makes "Take it" a real option ("he's not wrong"). In `slope`, "a stranger with no ID… paul's standing right there". |
| 11 | October lever | **Done** ("that's a crime too"). |
| 12 | Voice plant on the sick route | **Done** ("that's my laugh"). |
| 13 | Rule 15 inversion | **Done.** "'well, now.' her voice. her real one", then the 6-second silence. It no longer repeats Two Knocks. |
| 14 | Dental, DNA | **Done.** "Her dentist… since her husband harold died", and Ro is "harold's sister". This also feeds the payoff in `her_name`: "hasn't walked that rim since harold died. eleven years". Good. |
| 15 | Length | **Done.** I counted all 8 paths: 16 + 6 + 6 + 9 + 3 taps = 40 on each. |

## Route check
- **Facts before choices.** Every choice relies only on things already said. The bench, Dale at 6:40 and "never laid a finger" come before C1. Dale's truck and "Is that Celeste?" come before C2 on the walk route. The tub window, the porch light, the passport on the counter, the cattle trail and the back door come before the choices that use them. "Kit Navarro" first appears in a choice, but it's the reader's own line, since Simone knows her student's surname. OK.
- **Endings from each route.**
  - `her_name` works from slope (she says her name with Paul there) and from night (out the window at first light). "Since that night" and "my passport isn't there" fit both.
  - `flat_rock` works from name and from office. Paul letting her "get past him" out the back is consistent with rule 4: he *wants* her on the rim. The 6 a.m. ticket and the evening fall line up.
  - `october` works from name and from office (an outsider knows, so they run). The passport being "gone" holds even if she took it from the drawer, because they cleaned up in the night.
  - `released` works from slope and from night. On the night route the passport was "on the counter" and in the ending he "gave it back". That's a small thing and not a contradiction.
- **Choices viable.** Each pair now has a motive and a price on both sides. Nothing obviously loses.
- **Suicide framing.** None. The fall reads as an accident on a walk, and the planted line backs up "she went out to the rock on her own" without any despair. "Don't worry about me, okay?" in the voicemail comes from Celeste-as-Kit in Portugal, in the context of travel. OK.
- **Real cities.** None.

## Scores
| Criterion | R1 | R2 |
|---|---|---|
| Hook | 9 | 9 |
| Chills | 8.5 | 9 |
| Plausibility of the scheme | 6 | 8 |
| Facts before choices | 7.5 | 9 |
| Choices viable | 7.5 | 8.5 |
| Endings logical from both routes | 7.5 | 8.5 |
| Fear 5 without gore | 9 | 9 |
| Rule 8 | 6 | 9 |
| Variety (rule 15) | 7.5 | 8.5 |
| Chat realism / language / author fit | 8.5 | 8.5 |
| **Overall** | **7.5** | **8.5: PASS** |

## Must-fixes
None.

## Recommended (optional, does not block)
1. **`october`, the lawyer.** The person under investigation has a lawyer ("Her lawyer says she's resting" in `released`), and a lawyer would surely have seen her face to face. That's the obvious way out of the `october` trap. One Kit line in `start` or `october` closes it: "her lawyer's never met her. phone only. paul says she hasn't let anyone through the gate in years."
2. **`office`, wording.** "a ticket. the airport to portugal, 6 a.m. tomorrow" reads oddly. Better: "a plane ticket to portugal. 6 a.m. tomorrow. in MY name".
3. **`stand-in.notes.md`.** The pitch and threat rules at the top still say Lisbon, Albuquerque, Las Cruces, St. Louis, ages 31/44 and "trial". Bring them in line with draft 2 so the next reader isn't confused. This is the notes file only, not the story.
