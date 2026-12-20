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


## Round 2 (critic)

Critic: a lit screen under the blanket with him on the bed. sleep 3 is now a silence, and his sitting is told in msg 4 once he is in the shower. sleep_tight 2 is a Dana question instead of a silence (a 6th trick would be over the limit). Minor: the blocked choice now says "get down behind it" instead of "hold it", so deposit 1-2 are typed from cover. Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| sleep | 3 | {"from": "Priya", "text": "he's sitting on the end of the bed"} | {"from": "Priya", "silence": 5} |
| sleep | 4 | {"from": "Priya", "text": "bathroom. shower's running"} | {"from": "Priya", "text": "he sat on the end of the bed a long time. now bathroom. shower's running"} |
| sleep_tight | 2 | {"from": "Priya", "text": "he's back. sitting"} | {"from": "Dana", "text": "is he back?"} |
| blocked | choice 1 | Shove the bed against the bedroom door and hold it. The cops are on their way. | Shove the bed against the bedroom door and get down behind it. The cops are on their way. |
