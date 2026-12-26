# curtain-bangs — realism pass (2026-12-20)

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19).

6 changed messages. Same message count per node; same changes in de/fr/es/ru; flattened `messages` updated.

- **back [1]** (Lacey): "doing it by feel. crackle, cut. crackle, cut. my hands are shaking" → "ok. phone on the sink. doing it by feel"
- **pull [5]** (Lacey): "they're walking me round the field. like her. it's a big field, once round is ten minutes, then the torch. mrs ostler's just holding my elbow. the knife's in my other hand, and the house is right there. the bathroom locks" → "they're walking me round the field. like her. once round is ten minutes, then the torch. mrs ostler's got my elbow. the knife's in my pocket. the house is right there. the bathroom locks"
- **last_sheaf [1]** (Lacey): "in. door locked. sawing at it with the knife. it's like cutting rope" → "in. locked. cutting"
- **last_sheaf [2]** (Lacey): "they didn't run after me. they walked. the whole town. I can hear them on the stairs. mrs ostler's still humming" → "they walked after me. the whole town. on the stairs now"
- **last_sheaf [6]** (Lacey): "half the back's done. there's smoke coming under the door. tom's holding the torch right outside. he says "it doesn't hurt, lacey. it's warm."" → "half the back's done. smoke under the door. tom's right outside with the torch"
- **last_sheaf [8]** (Lacey): "dina my roots. the inch I had. it's going gold. it's coming back faster than the knife" → "dina my roots are going gold. faster than the knife"

Why:

- back: she was narrating "crackle, cut" while cutting with both hands by feel; now she puts the phone down first.
- pull: physical contradiction (elbow held + knife in the other hand + typing); the knife is in her pocket now, and the line is shorter.
- last_sheaf: she is cutting her own hair with a knife against the clock; the long narrated lines became short bursts between cuts (the hands-free moments). Mrs Ostler's quote through the door stays: Lacey is just passing on what she hears.

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- last_sheaf: message count 10 → 9 (same in all 5 languages)
- **last_sheaf [0]** (Lacey): {"text": "running"} → {"text": "going"}
- **last_sheaf [7]** (Lacey): {"text": "it's getting so warm in here"} → removed
- **last_sheaf [8]** (Lacey): {"text": "dina my roots are going gold. faster than the knife"} → {"text": "dina my roots are going gold faster than the kn"}
- last_sheaf [0] "running" → "going" (rule: no live action reports)

## Round 3 (critic reading)

`last_sheaf`: she is cutting her hair with a knife while the town comes up the stairs, so her messages are now 1–2 words or a short quote. The story already has 5 phone tricks, so no silence was added. Same in en/de/fr/es/ru; counts unchanged; flattened `messages` updated where on path.

- #1 "in. locked. cutting" → "locked"
- #2 "they walked after me. the whole town. on the stairs now" → "stairs"
- #3 "they're at the door" (knock 2): kept
- #4 the long quote from Mrs Ostler → "\"we'll wait for the last sheaf\"" (keeps the source of the ending title)
- #6 "half the back's done. smoke under the door. tom's right outside with the torch" → "smoke. under the door"
- #7 "…faster than the kn": kept
