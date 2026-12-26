# blue-sky — realism pass (2026-12-20)

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19).

12 changed messages. Same message count per node; same changes in de/fr/es/ru; flattened `messages` updated.

- **run [0]** (Eli): "running. yelled back for Jo. nothing" → "yelled back for Jo. nothing. going"
- **run [4]** (Eli): "wind just started. blowing down canyon. cold" → "stopped under some sky. wind just started. blowing down canyon. cold"
- **line [0]** (Eli): "on the line" → "phone away. going down the line"
- **line [1]** (Eli): "rope's wet. I slid" → {"silence": 6}
- **line [3]** (Eli): "down. rope took the skin off both hands. can't close my left one" → "down. rope was wet, I slid most of it. took the skin off both hands. can't close my left one"
- **keep [1]** (Eli): "it's at my knees. took my shoe" → {"silence": 5}
- **keep [3]** (Eli): "up. Jo hauled me in by the pack strap" → "up. Jo hauled me in by the pack strap. water got to my knees first. took my shoe"
- **never_wrap [0]** (Eli): "threw it" → "throwing"
- **never_wrap [1]** (Eli): "he's got it" → {"silence": 6}
- **anchor [0]** (Eli): "threw it" → "throwing"
- **anchor [1]** (Eli): "he's got it" → {"silence": 6}
- **daylight [1]** (Eli): "almost" → {"silence": 4}

Why:

- run: "running" was typed while running; now he texts before he goes, and the wind report comes when he has stopped somewhere he can see the sky (the satellite phone needs it).
- line: no texting while going down the hand line; he puts the phone away, then silence, then he tells about the slide once he's down.
- keep: no "it's at my knees" while he's climbing the chimney; silence (Dad's "CLIMB" still works), then the lost shoe is told from the top.
- never_wrap / anchor: no "he's got it" while he holds the webbing with a man on the other end; "throwing" before, then silence.
- daylight: no "almost" mid-sprint; silence. The final "I can see the car" (the 4:11 timestamp twist) is kept: it's three words at the canyon mouth and the ending depends on it.

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- **back [3]** (Eli): {"text": "chockstone's up a chimney. back on one wall, feet on the other"} → {"text": "Jo's halfway up already. she climbs. I don't"}
- **back [4]** (Eli): {"text": "Jo's halfway up already. she climbs. I don't"} → {"text": "chockstone's up a chimney. back on one wall, feet on the other. phone away, going up"}

## Round 3 (critic reading)

- Ending `daylight` [0] (Eli), all 5 languages: "can't climb like this. going for the mouth" → "bench is no good. can't climb like this. going for the mouth" (de "die Sandbank geht nicht. …", fr "le banc, c'est pas possible. …", es "la repisa no sirve. …", ru «на уступ никак. …»). Reads right from `line` (told to climb the bench, hands skinned) and from `jump` (told to run; bad ankle, he confirms the bench is out). Counts unchanged; this node is not on the flattened path.
