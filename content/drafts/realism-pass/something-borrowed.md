# Realism pass — something-borrowed

Rule: STORY_NOTES.md «Никто не пишет, когда есть дело важнее» (Pavel, 2026-12-19).

**Fixes:** 5 changed messages. Message counts per node are unchanged, and the same changes are in de/fr/es/ru. The flattened `messages` list was rebuilt along the same longest path.

**Why:** Teddy typed "got him" and the tearing paper while grabbing the box from tan suit, and he narrated while catching him in the hall. Now there are silences, with short lines once they are standing face to face.

| node | idx | old | new |
|---|---|---|---|
| hall | 2 | {"from": "Teddy", "text": "got him by the kitchen doors. \"it's for the truck, buddy.\" loud, for the waiters"} | {"silence": 5} |
| hall | 3 | {"from": "Teddy", "text": "then quiet. \"your mom find that envelope yet?\""} | kitchen doors. waiters everywhere. got a hand on the box. he leaned in: "your mom find that envelope yet?" |
| sparklers | 1 | {"from": "Teddy", "text": "got him"} | {"silence": 6} |
| sparklers | 3 | {"from": "Teddy", "text": "paper tore. cage hit the asphalt. envelopes everywhere"} | grabbed the box. paper tore. cage hit the asphalt. envelopes everywhere |
| sparklers | 4 | {"from": "Teddy", "text": "and the whole sparkler line just came around the building"} | and right then the whole sparkler line came around the building |


## Round 2 (critic)

Critic: face-off with one hand on the box. Now told just after it (text, not silence, to stay within 5 tricks). Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| hall | 6 | {"from": "Teddy", "text": "he's bigger"} | {"from": "Teddy", "text": "he let me hold it. he's bigger than me"} |

## Round 3 (critic reading)

Same changes in en/de/fr/es/ru. Counts unchanged; flattened `messages` updated where on path. No new phone tricks.

- The prologue sets Bev up ("text me first, not your mother. I fix things" / "They always pick somebody to hold the bag") and it never paid off. Now it does in the `double_knot` ending:
  - #5: "he scrolled. three more circled faces, three more weddings. then his recent calls. the top one's your number, Bev"
  - #6: "they didn't pick Marisol's wedding. they picked me. and you told me to text you first, not my mother"
- `pockets` #1 (reached after "Lock it down. Nobody leaves" and other routes): "by the time anybody went looking, the silver box was gone" → "Petrakis locked the doors and they searched everybody. every purse, every coat. nothing. the silver box was already gone". This explains why the couple could walk out once the doors opened (#2).
