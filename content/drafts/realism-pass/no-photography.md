# Realism pass — no-photography

Problem: Ines typed live, stroke by stroke, while racing to finish painting the man with him right behind her on the ladder. Fix: a silence while she paints, then "done", and the dripping paint behind her is told afterwards. Her other messages come before or after an action and are 1–3 words ("going", "door", "out"). Phone tricks: 3.

Changed messages (English; same changes mirrored in de/fr/es/ru, message counts per node unchanged, flattened `messages` regenerated):

- part 0, node `ridge`, [0] (Ines): "head. shoulders. dot of white" → [silence 7]
- part 0, node `ridge`, [1] (Ines): "he's right behind me. I can hear paint dripping off him onto the rungs" → "done. head. shoulders. dot of white"
- part 0, node `ridge`, [2] (Ines): "done" → "he was right behind me the whole time. I could hear paint dripping off him onto the rungs"

## Round 2 (critic)

Critic: Ines typed mid-crawl. Now a silence, then she reports after stopping. Constance's first "Ines?" was dropped to keep the count. Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| rice | 3 | {"from": "Ines", "text": "I keep crawling. it isn't getting closer"} | {"from": "Ines", "silence": 4} |
| rice | 4 | {"from": "Constance", "text": "Ines?"} | {"from": "Ines", "text": "stopped. I crawled for minutes. it isn't getting any closer"} |
