# thirty-six-steps — realism pass (2026-12-20)

Rule: STORY_NOTES.md, "Никто не пишет, когда есть дело важнее" (Pavel, 2026-12-19). Same changes applied by index to de, fr, es, ru; the flattened `messages` updated to match. Message counts per node unchanged.

14 changed messages:

- part 1, node `start`, #3 — Roz: "called 911. the tolland volunteers have to get to the station first, 10 minutes. the ladder truck comes from the county seat, 25" → Roz: "called 911. volunteers 10 min. ladder truck from the county seat, 25"
  - why: kitchen filling with smoke: long messages cut to short ones
- part 1, node `start`, #5 — Roz: "his kitchen. I opened the door to the landing and the big stair was smoke all the way up. orange down by the front booths. his detector was screaming and he never heard it" → Roz: "his kitchen. big stair's smoke top to bottom. orange by the front booths. his detector was screaming, he never heard it"
- part 1, node `start`, #10 — Roz: "I don't know if it's shut. or I put him in his bedroom, shut that door and wait for the ladder. his window's over the alley, fire escape's right outside it" → Roz: "don't know if it's shut. or his bedroom, door shut, wait for the ladder. window's on the alley, fire escape right outside"
- part 1, node `back`, #1 — Roz: "stopped. second floor landing, that's 18. the door's shut but smoke's curling under it and the top of it's hot" → Roz: "stopped at 18. second floor door's shut. smoke under it. top's hot"
  - why: holding Hob on the stair in the smoke: short ones only
- part 1, node `back`, #3 — Roz: "it's getting in. rising past us, up where we came from. down below the air's better but that alley door's barred and I've never once opened it" → Roz: "it's getting in. rising past us. air's better below but the alley door's barred"
- part 1, node `back`, #4 — Roz: "or 18 back up through this and out his bedroom to the fire escape. he's shaking. he's got 18 more in him, not 36" → Roz: "or 18 back up and out his window to the fire escape. he's got 18 in him, not 36"
- part 1, node `keys`, #0 — Roz: "bottom. 9 keys on this ring. phone light just shows gray" → Roz: [silence 6]
  - why: fumbling keys by phone light with Hob beside her: silence, then the result after
- part 1, node `keys`, #1 — Roz: "brass one. tape. it turns. padlock's off" → Roz: "bottom. found the brass one by feel. padlock's off"
- part 1, node `keys`, #6 — Roz: "a volunteer, came in his own truck. he's yelling get back, he's got a saw, two minutes. or I hit the bar up with my shoulder. the stair's black down to us and hob's stopped coughing" → Roz: "a volunteer. got a saw, says get back, 2 min. or I shoulder the bar up. hob's stopped coughing"
  - why: shortened while the volunteer bangs on the door
- part 1, node `escape_up`, #3 — Roz: "down one flight to the bottom landing, second floor. the window next to us is orange. drop ladder's up and latched, 12 feet to the alley" → Roz: "bottom landing. window next to us is orange. drop ladder's latched up, 12 feet to the alley"
  - why: on the fire escape with Hob next to a cracking window: shortened
- part 1, node `escape_up`, #5 — Roz: "one volunteer under us, came in his own truck. the engine's around front on the fire and he's radioed for a ground ladder. he says if that window goes, drop him and he'll catch. it's cracking" → Roz: "volunteer under us. ground ladder's on its way. says if that window goes, drop him, he'll catch. it's cracking"
- part 1, node `escape_room`, #2 — Roz: "down one flight to the bottom landing, second floor. the window next to us is orange. the glass is cracking. drop ladder's up and latched, 12 feet to the alley" → Roz: "bottom landing. window next to us is orange, the glass is cracking. drop ladder's latched up, 12 feet to the alley"
  - why: same as escape_up
- part 1, node `escape_room`, #4 — Roz: "the volunteer's right under us. the engine's around front on the fire and he's radioed for a ground ladder. he says if that window goes, drop him and he'll catch" → Roz: "volunteer's right under us. ground ladder's on its way. says if that window goes, drop him, he'll catch"
- part 1, node `in_the_way`, #0 — Roz: "hit it. again. it moved an inch. my shoulder's gone" → Roz: "hit it twice. it moved an inch. my shoulder's gone"
  - why: was typed between shoulder hits as play-by-play; now reported after

## Round 2 (critic)

Critic: escape_up 2–4 / escape_room 1–3, typing while getting an 84-year-old down a fire escape. escape_up: silence 8, then from the bottom landing. escape_room: Casey's "Are you out?" stands for the silence (keeps the story at 5 phone tricks), then from the bottom landing.

Same changes in de/fr/es/ru. Node message counts unchanged; flattened `messages` updated where the node is on that path.

| node | idx | old | new |
|---|---|---|---|
| escape_up | 1 | bedroom. his oak chair went through the window. the smoke's pulling out past us | {"from": "Roz", "silence": 8} |
| escape_up | 2 | hob's out on the grate holding the rail. the stairs are rusted but they're holding | bottom landing. his oak chair went through the bedroom window and we went out after it. hob held the rail all the way down. rusted, but it held |
| escape_up | 3 | bottom landing. window next to us is orange. drop ladder's latched up, 12 feet to the alley | window next to us is orange. drop ladder's latched up, 12 feet to the alley |
| escape_room | 0 | window's out. his oak chair went right through it. the door's still holding | Roz? Are you out? |
| escape_room | 1 | hob's out on the grate holding the rail. the stairs are rusted but they're holding | bottom landing. his oak chair took the window out, the door held long enough. hob held the rail all the way down. rusted, but it held |
| escape_room | 2 | bottom landing. window next to us is orange, the glass is cracking. drop ladder's latched up, 12 feet to the alley | window next to us is orange, the glass is cracking. drop ladder's latched up, 12 feet to the alley |
