# Realism pass — sublet

Rule: STORY_NOTES.md «Никто не пишет, когда есть дело важнее» (Pavel, 2026-12-19).

**Fixes:** 10 changed messages. Message counts per node are unchanged, and the same changes are in de/fr/es/ru. The flattened `messages` list was rebuilt along the same longest path.

**Why:** This one is closest to the owner's door example: Priya texted "it's pushing. the dresser moved" while holding the dresser against the hatch, ran down dark stairs while texting, typed a live play-by-play while holding her phone light on the opening hatch, and typed "he's in the room". All four are now silences, with Dana asking and Priya reporting after.

| node | idx | old | new |
|---|---|---|---|
| watch | 1 | {"from": "Priya", "text": "fingers"} | {"silence": 8} |
| watch | 2 | {"from": "Priya", "text": "they stopped. in the light"} | {"text": "Priya??", "from": "(right speaker)"} |
| watch | 3 | {"from": "Priya", "text": "closed. hook"} | closed. hooked again |
| watch | 4 | {"from": "Priya", "text": "he saw me. I saw him"} | fingers came out. right into my light. they stopped, then pulled back. he saw me. I saw him |
| blocked | 2 | {"from": "Priya", "text": "it's pushing. the dresser moved"} | {"silence": 7} |
| blocked | 3 | {"from": "Priya", "text": "stopped"} | stopped. it pushed. the dresser moved a foot. I shoved it back |
| deposit | 3 | {"from": "Priya", "text": "he's in the room"} | {"silence": 6} |
| stairs | 2 | {"from": "Priya", "text": "stairs. dark"} | {"silence": 6} |
| stairs | 3 | {"from": "Priya", "text": "basement door's wide open"} | {"text": "Priya, answer me", "from": "(right speaker)"} |
| stairs | 4 | {"from": "Priya", "text": "out. sidewalk"} | out. sidewalk. the basement door was wide open |

