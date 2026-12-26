# do-not-disturb — realism pass (2026-12-20)

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19).

7 changed messages. Same message count per node; same changes in de/fr/es/ru; flattened `messages` updated.

- **shut [0]** (Amara): "pushing. he's pushing back" → {"silence": 6}
- **crowd_s [1]** (Amara): "every stair door's unlocked now. the alarm does that" → "stair doors are all unlocked now. the alarm does that"
- **crowd_s [2]** (Amara): "Thursday's alarm was fake too. they killed it in like 10 min and every door locked again. I had to walk down to 5" → "thursday's was fake too. killed in 10 min, every door relocked. had to walk to 5"
- **crowd_b [1]** (Amara): "every stair door's unlocked now. the alarm does that" → "stair doors are all unlocked now. the alarm does that"
- **crowd_b [2]** (Amara): "Thursday's alarm was fake too. they killed it in like 10 min and every door locked again. I had to walk down to 5" → "thursday's was fake too. killed in 10 min, every door relocked. had to walk to 5"
- **mr_okafor [2]** (Amara): "hand on my arm" → {"silence": 6}
- **mr_okafor [3]** (Amara): ""I've got you, Amara"" → {"call": "missed"}

Why:

- shut: the exact case the owner named. "pushing. he's pushing back" was typed while she was holding the door against him. Now there's silence while she fights the door, then "got it shut. he yelled. deadbolt's on".
- crowd_s / crowd_b: the clue about Thursday's alarm (the doors lock again) is kept but cut to short lines while she walks down the packed stairwell.
- mr_okafor: she no longer types "hand on my arm" and his words while crawling through smoke and being grabbed. "door's open. can't see anything" stays, then silence, then a missed call from her phone (Owen's "Amara??" follows). What happened comes through Owen's call with the bellman, as before.

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- mr_okafor: message count 8 → 7 (same in all 5 languages)
- **mr_okafor [0]** (Amara): {"text": "going"} → {"text": "going. opening the door"}
- **mr_okafor [1]** (Amara): {"text": "door's open. can't see anything"} → removed

## Round 3 (critic reading)

- `bath` [7] (Amara): "bathroom handle. turning. slow" → {"silence": 7} — she is locked in with him at the door, no typing.
- `bath` [8] (Amara): "elevator dinged. voices in the hall. he left. with my bag" → "he tried the bathroom handle. slow. then the elevator dinged, voices in the hall. he left. with my bag" (told afterwards).
- Same in de/fr/es/ru; flattened `messages` updated. Counts unchanged. Phone tricks: 4.
