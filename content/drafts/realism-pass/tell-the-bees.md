# tell-the-bees — realism pass (2026-12-20)

Rule: STORY_NOTES.md, "Никто не пишет, когда есть дело важнее" (Pavel, 2026-12-19). Same changes applied by index to de, fr, es, ru; the flattened `messages` updated to match. Message counts per node unchanged.

5 changed messages:

- part 1, node `start`, #16 — Della: "it hasn't skipped one. 40 hives, and it stopped at every single one. when it gets to 41 it gets to whoever's at 41" → Della: "it hasn't skipped one. when it gets to 41 it gets to whoever's at 41"
  - why: shortened while the column is one hive away
- part 1, node `veil`, #1 — Della: "backing up. they're all over my arms. not stinging. just walking on me. into my sleeves. they're looking for something" → Della: "backing up"
  - why: she is backing out of the row covered in bees: one word, then silence, then the details once she is out of the row
- part 1, node `veil`, #2 — Della: "they're on my face now. on my mouth. I can't back up any faster" → Della: [silence 6]
- part 1, node `veil`, #3 — Della: "it's at 41" → Della: "out of the row. they're in my sleeves, on my mouth. it's at 41"
- part 2, node `m_smoke`, #0 — Della: "got the smoker. puffing him down" → Della: "got the smoker. going in"
  - why: she is working the smoker with both hands: the line now goes before she starts

## Round 2 (critic)

Critic: m_smoke 1–2, live report while working the smoker in the swarm → silence 5, then past tense.

Same changes in de/fr/es/ru. Node message counts unchanged; flattened `messages` updated where the node is on that path.

| node | idx | old | new |
|---|---|---|---|
| m_smoke | 1 | they're sliding off him like a coat. he's coughing, he's ok, and he's running for his rental car | {"from": "Della", "silence": 5} |
| m_smoke | 2 | they didn't go home. they're hanging over the yard in one cloud. turning. looking | got them off him. they slid off like a coat. he's coughing but he's ok, he ran for his rental car. they didn't go home. they're hanging over the yard in one cloud. turning. looking |

## Round 3 (critic reading)

Same changes in en/de/fr/es/ru. Node message counts unchanged; flattened `messages` rebuilt along the same path.

- part 2, `m_smoke` #4: you can reach the `keeper` ending from here, but on this route Lonnie never offered Della a job and Labor Day never came up. Lonnie now offers here: "…Lonnie's yelling he isn't hauling empty boxes to the Dakotas. says if I get them on that truck, I've got a job riding with them till Labor Day". `keeper` ("in the cab with Lonnie", "did you tell them Labor Day?") now reads right from both `d_go` and `m_smoke`.
- part 2, `telling` #0: on the `d_go` route Martin is waving the check from the porch. The ending now opens "Lonnie talked him into it." before he tears up the check, so it fits every route (`d_go`, `d_give`, `m_tell`).
