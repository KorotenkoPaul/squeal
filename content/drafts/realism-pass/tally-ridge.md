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


## Round 2 (critic)

Critic: creek 1 "running" → "going" + silence; car 2–3 his palm on the glass over her lit screen. In car the silence was replaced by Theo's question and a told-after line (screen pressed to her chest), to keep the story at 5 phone tricks.

Same changes in de/fr/es/ru. Node message counts unchanged; flattened `messages` updated where the node is on that path.

| node | idx | old | new |
|---|---|---|---|
| creek | 0 | running | going |
| creek | 1 | Maggie? | {"from": "Maggie", "silence": 6} |
| creek | 2 | in the creek. knee deep. oh my god it's cold. there's a gravel bar in the middle. I'm on it | made it. in the creek. knee deep. oh my god it's cold. there's a gravel bar in the middle. I'm on it |
| car | 1 | he's counting the windows. palm on each one | Maggie? what's he doing |
| car | 2 | "two hundred and eighty-three." the one right over my head | had the screen pressed to my chest. he went down the car counting the windows, palm on each one. "two hundred and eighty-three" was the one right over my head |
