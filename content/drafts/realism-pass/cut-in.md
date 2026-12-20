# cut-in — realism pass (2026-12-20)

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19).

13 changed messages. Same message count per node; same changes in de/fr/es/ru; flattened `messages` updated.

- **nose [3]** (Reyna): "it's turning. slow. with the blades flat like he set them, the breeze is enough. the blade under me is swinging around toward my rope" → "it's turning. slow. the blade under me is swinging toward my rope"
- **nose [5]** (Reyna): "maybe a turn a minute. it crosses my line in 30 seconds. the hatch is still open behind me" → "a turn a minute. crosses my line in 30 sec. hatch still open behind me"
- **drop [1]** (Reyna): "descender's one speed. slow. it's hot through my glove" → {"silence": 6}
- **drop [2]** (Reyna): "blade came down past me like a semi going by. missed. 10 feet. it's going around again" → "locked off for a second. the blade came down past me like a semi going by. missed by 10 feet. it's going around again"
- **wait [2]** (Hutch): "911's sending the county and the Corliss fire truck. The lady asked if anybody out here owns a ladder that tall." → "At your gate. 911's sending the county and the Corliss fire truck. The lady asked if anybody out here owns a ladder that tall."
- **feather [1]** (Hutch): "Told him I saw a light up top and came to be neighborly. He says you went home at 5. Says a buddy picked you up." → "Told him I saw a light up top. He says you went home at 5. A buddy picked you up."
- **feather [2]** (Reyna): "blade A's moving. 30 degrees. 50" → {"silence": 5}
- **door [0]** (Hutch): "Walked right past him. He's following me. 'Hutch, buddy, you can't go in there. High voltage.'" → "At the door. He followed me the whole way. 'Hutch, buddy, you can't go in there. High voltage.'"
- **feathered [0]** (Hutch): "I'm standing in front of the door. He's a foot from my face. He said move, old man. I said it's my land." → "Not moving from this door."
- **feathered [2]** (Hutch): "He grabbed my coat. Then he let go. Red and blue lights on the county road." → "He grabbed my coat. Said move, old man. I said it's my land. Then he let go. Red and blue lights on the county road."
- **thank_god [3]** (Reyna): "it's him. he's unclipping me. he keeps saying thank god, thank god you're ok" → "it's him. thank god, he keeps saying. thank god you're ok"
- **thank_god [4]** (Reyna): "he's got my rescue kit in his hands. he says nobody needs to know I came down the rope" → "he's unclipping me. has my kit. says nobody needs to know I came down the rope"
- **thank_god [5]** (Reyna): "he says let's get you to the truck" → "truck, he says"

Why:

- nose: she's locked off on the rope at the nose; the lines are shorter as the blade comes around.
- drop: no texting while going down on the descender (brake hand on the rope); silence, then she reports once she has locked off for a moment. The "stop and hang" choice still fits.
- wait: Hutch no longer texts while driving across the pasture; he texts from the gate (stopped to unlock it).
- feather: no "30 degrees. 50" while she's cranking the pitch by hand; silence, then "FAULT". Hutch's line next to Garrett is shorter.
- door / feathered: Hutch texts once he's at the door, not while he walks with Garrett following him; while Garrett is a foot from his face he sends only "Not moving from this door." The exchange is told after Garrett lets go.
- thank_god: shorter lines while Garrett unclips her (she is hurt; he plays the rescuer).

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- nose: message count 7 → 5 (same in all 5 languages)
- **nose [3]** (Reyna): {"text": "it's turning. slow. the blade under me is swinging toward my rope"} → {"text": "it's turning. slow. a turn a minute. the blade under me crosses my rope in 30 sec. hatch still open behind me"}
- **nose [4]** (Hutch): {"text": "How fast?"} → removed
- **nose [5]** (Reyna): {"text": "a turn a minute. crosses my line in 30 sec. hatch still open behind me"} → removed
- drop: message count 7 → 5 (same in all 5 languages)
- **drop [3]** (Reyna): {"text": "150 ft to go. the blades reach down to about 120"} → {"text": "150 ft to go. the blades reach down to about 120. every puff swings me in toward the tower"}
- **drop [4]** (Reyna): {"text": "every puff swings me in toward the tower. into where the blade goes"} → removed
- **drop [6]** (Reyna): {"text": "7.1"} → removed
- thank_god: message count 9 → 7 (same in all 5 languages)
- **thank_god [4]** (Reyna): {"text": "he's unclipping me. has my kit. says nobody needs to know I came down the rope"} → removed
- **thank_god [5]** (Reyna): {"text": "truck, he says"} → removed
- flattened `messages` rebuilt along the new longest path start → wait → feather → feathered (40), as build.py --check requires
