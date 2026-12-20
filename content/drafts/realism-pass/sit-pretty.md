# Realism pass — sit-pretty

Rule: STORY_NOTES.md «Никто не пишет, когда есть дело важнее» (Pavel, 2026-12-19).

**Fixes:** 4 changed messages. Message counts per node are unchanged, and the same changes are in de/fr/es/ru. The flattened `messages` list was rebuilt along the same longest path.

**Why:** Tessa typed "TATER" and a play-by-play while the dog bolted into the sage, and she narrated Reid reaching across her for the door. Now there is a silence and a question from Calvin, the story of the yell comes after, and in the car Reid has stopped and only talks.

| node | idx | old | new |
|---|---|---|---|
| ride | 3 | {"from": "Tessa", "text": "he's reaching across me for my door. 'let him out. they always find the guy.'"} | he stopped the car. he wants my door open. 'let him out. they always find the guy.' |
| the_drop | 0 | {"from": "Tessa", "text": "I got out with him and set him down myself. he went. straight out into the sage, ears flat"} | {"silence": 6} |
| the_drop | 1 | {"from": "Tessa", "text": "TATER"} | {"text": "Tessa? What's happening?", "from": "(right speaker)"} |
| the_drop | 2 | {"from": "Tessa", "text": "he stopped. he turned around. he came back across all that dirt like a shot and jumped in my arms"} | I got out with him and set him down myself. he went straight out into the sage, ears flat. I yelled TATER. he stopped. turned around. came back across all that dirt like a shot and jumped in my arms |

