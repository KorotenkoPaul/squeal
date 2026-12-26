# tonic — realism pass (2026-12-20)

Rule: STORY_NOTES.md, "Никто не пишет, когда есть дело важнее" (Pavel, 2026-12-19). Same changes applied by index to de, fr, es, ru; the flattened `messages` updated to match. Message counts per node unchanged.

2 changed messages:

- part 2, node `reservoir`, #6 — Simon: "not her night. tonight" → Lou: "Simon. Stop typing. Walk."
  - why: seven Simon messages in a row on the dock with Rory between him and the shore: two are now Lou cutting in (stop typing, move); Simon only quotes Rory, phone in hand, as the choice set up
- part 2, node `reservoir`, #10 — Simon: "he's looking at the water" → Lou: "Simon. Move."

## Round 2 (critic)

Critic: reservoir 6–12, Simon keeps typing after Lou's "Stop typing. Walk." Now one quote line before it, then silence; Lou's lines fill the gap. "I've got you" moved into the quote line.

Same changes in de/fr/es/ru. Node message counts unchanged; flattened `messages` updated where the node is on that path.

| node | idx | old | new |
|---|---|---|---|
| reservoir | 5 | he's telling it again | he's practicing it on me. "he walked out to the end. I yelled he can't swim. I went in after him. I said I've got you. I tried, Mrs. Breen" |
| reservoir | 7 | "he walked out to the end. I yelled he can't swim" | {"from": "Simon", "silence": 7} |
| reservoir | 8 | "I went in after him. I tried, Mrs. Breen" | Are you walking? |
| reservoir | 9 | he's practicing, Lou | Don't stop for anything he says. |
| reservoir | 11 | he says I've got you | One word when you're off the dock. |

## Round 3 (critic reading)

Critic notes: [act] Simon was texting from under the blanket while Rory sat a metre away (screen glow) — now he tells it afterwards from the motel bathroom once Rory is asleep, and says he didn't dare touch the phone. [reservoir] the long rehearsed quote typed while pinned on the dock is cut to 4 words; the silences after it stay. Message counts unchanged; phone tricks still 4.

Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based.

- part 0, **act [0]** (Simon): {"text": "motel. I'm in bed in my jeans. lights off. he's on the other bed"} → {"text": "1:10. motel bathroom. fan on. he's finally asleep"}
- part 0, **act [1]** (Simon): {"text": "he's not on his phone. he's just sitting there"} → {"text": "lou. he talked to me for an hour"}
- part 0, **act [2]** (Simon): {"text": "he's talking"} → {"text": "I was in bed in my jeans, eyes shut. phone under the blanket the whole time. didn't dare touch it. he'd see the glow"}
- part 0, **act [3]** (Lou): {"text": "To who?"} → {"text": "To you? You were \"asleep.\""}
- part 0, **act [4]** (Simon): {"text": "me"} → {"text": "to the sleeping me. he sat on the other bed three feet away and just talked"}
- part 0, **act [9]** (Simon): {"text": "he keeps telling it"} → {"text": "he kept telling it. over and over. I just breathed slow"}
- part 0, **act [11]** (Simon): {"text": "he stopped"} → {"text": "then he stopped"}
- part 1, **reservoir [5]** (Simon): {"text": "he's practicing it on me. \"he walked out to the end. I yelled he can't swim. I went in after him. I said I've got you. I tried, Mrs. Breen\""} → {"text": "he's rehearsing it. \"I tried, Mrs. Breen\""}
