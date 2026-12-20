# Realism pass — tally-ridge

Rule: STORY_NOTES.md «Никто не пишет, когда есть дело важнее» (Pavel, 2026-12-19).

**Fixes:** 6 changed messages. Message counts per node are unchanged, and the same changes are in de/fr/es/ru. The flattened `messages` list was rebuilt along the same longest path.

**Why:** Maggie typed "running" while running from the tallyman and "running up the yard" on the bridge path. She sent six messages in a row while hiding on the car floor, and typed "door's open" while getting out. Now there are silences, with reports after she stops.

| node | idx | old | new |
|---|---|---|---|
| run | 2 | {"from": "Maggie", "text": "running. downhill"} | {"silence": 6} |
| run | 3 | {"from": "Maggie", "text": "hazards just died behind me. I can hear him. he's back on the fence posts"} | stopped for breath. the hazards died back there. I can hear him. he's back on the fence posts |
| bridge | 0 | {"from": "Maggie", "text": "across. running up the yard"} | {"silence": 5} |
| bridge | 1 | {"from": "Maggie", "text": "Gran was on the porch with a lantern. she pulled me inside"} | made it across. Gran was on the porch with a lantern. she pulled me inside |
| car | 4 | {"from": "Maggie", "text": "he counted it. so it's his"} | {"silence": 4} |
| counted | 1 | {"from": "Maggie", "text": "door's open"} | {"silence": 3} |

