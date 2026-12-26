# tuesday-pickup — realism pass (2026-12-20)

Rule: STORY_NOTES.md, "Никто не пишет, когда есть дело важнее" (Pavel, 2026-12-19). Same changes applied by index to de, fr, es, ru; the flattened `messages` updated to match. Message counts per node unchanged.

16 changed messages:

- part 1, node `start`, #8 — Noemi: "I texted 911 and it bounced back. text to 911 isn't available in this county. I can't call. it's dead quiet back here, he'd hear every word" → Noemi: "texted 911. bounced. not available in this county. can't call, he'd hear every word"
  - why: hiding behind the barrel while he walks up the row: shortened
- part 1, node `fence`, #2 — Noemi: "fence. my sleeve's caught on the top" → Mercer: "You're at the fence. Your sleeve's caught on the top."
  - why: she is climbing a fence while being chased: Mercer reports it from the camera instead
- part 1, node `sixfeet`, #0 — Noemi: "ripped it. I'm at the top" → Mercer: "You're up on top. He's right under you."
  - why: on top of the fence, then grabbed: Mercer reports it from the camera; Noemi silent until after
- part 1, node `sixfeet`, #1 — Noemi: "he's got my ankle" → Mercer: "He's got your ankle."
- part 1, node `alarm`, #3 — Noemi: "lid's up. all the way. he's looking right at me" → Mercer: "He's got the lid all the way up. He's looking right in at you."
  - why: he is looking straight at her: Mercer reports it
- part 1, node `sign`, #3 — Noemi: "he cut me off under the nail salon sign" → Mercer: "He cut you off. Right under the nail salon sign."
  - why: she is running and being cut off: Mercer reports it
- part 2, node `noise`, #0 — Noemi: "banging. both fists. screaming into the rug. it all just comes out as noise" → Mercer: "Camera 3. Your lid's jumping. There's no sound on this app."
  - why: she is banging and screaming: Mercer sees it on camera instead
- part 2, node `camera`, #1 — Noemi: "upside down. falling. bags everywhere" → Mercer: "Camera 3. Your bin's up over the cab."
  - why: the bin is being lifted and flipped: Mercer reports it; Noemi tells it once they land
- part 2, node `camera`, #2 — Noemi: "we're in the hopper. phone's up over my head. yolanda's waving both arms" → Mercer: "It's tipping."
- part 2, node `camera`, #3 — Noemi: "the truck stopped. it's dead quiet" → Noemi: "we're in the hopper. I had the light up over my head, yolanda waving both arms. the truck stopped. dead quiet"
- part 2, node `held`, #1 — Noemi: "upside down. I've got the rim. I've got yolanda's wrist" → Mercer: "Camera 3. It's over the cab. Upside down."
  - why: she is holding the rim and Yolanda's wrist upside down: Mercer reports it; Noemi tells it from the ground
- part 2, node `held`, #2 — Noemi: "he's shaking it. he's shaking the bin" → Mercer: "He's shaking it. Hang on."
- part 2, node `held`, #3 — Noemi: "I lost her. the bags and the rug came down on top of her" → Noemi: "on the ground. I had the rim and her wrist and I lost her"
- part 2, node `held`, #4 — Noemi: "it came back down and I let go. fell off the side. hit the step. I'm on the ground" → Noemi: "the bags and the rug came down on her. when it dropped back I fell off the side. hit the step"
- part 2, node `held`, #5 — Noemi: "banging on the side of the truck. he can't hear me. the blade's moving" → Noemi: "he can't hear me. blade's moving"
- part 2, node `talk`, #0 — Noemi: "banging. both of us. screaming" → Mercer: "Camera 3. Your lid's jumping. There's no sound on this app."
  - why: she is banging and screaming: Mercer sees it on camera

## Round 2 (critic)

Critic: hide 4, held 6, talk 5–6 (she can't see the cab), quiet 6–7, fence 1. Mercer reports from camera 3 instead; held 6 → silence; talk keeps its existing silence 8.

Same changes in de/fr/es/ru. Node message counts unchanged; flattened `messages` updated where the node is on that path.

| node | idx | old | new |
|---|---|---|---|
| hide | 3 | he's lifting the edge of the lid. I can see his fingers. what do I do | He's lifting the edge of your lid. I can see his fingers on it. |
| fence | 0 | running | going |
| held | 5 | he can't hear me. blade's moving | {"from": "Noemi", "silence": 6} |
| talk | 4 | we're in. light's up. we're both screaming at the camera | Camera 3. You're both in the hopper. You're screaming up at the camera. |
| talk | 5 | the driver's still turned to the window. he's laughing at something | The driver's still turned to his window, talking to the van guy. He's laughing at something. |
| quiet | 5 | he's whispering. your friend upstairs is still watching, ladies. we'll take the van | Camera 3. Lid's up. He's leaning in, talking to you. Now he's looking right up at my camera. |
| quiet | 6 | he's got yolanda by the arm. he's reaching in for my phone | He's got Yolanda by the arm. He's pulling her out. Now he's reaching in for you. |

## Round 3 (critic reading)

Same changes in en/de/fr/es/ru. Node message counts unchanged; flattened `messages` rebuilt along the same path. No new phone tricks.

- part 1, `start` #15: Noemi's "he's three bins away… knocking on every lid… listening" (she was hiding next to him) → Mercer reports it from the camera: "He's three bins away. Knocking on every lid as he goes. Listening." (knock kept). Noemi keeps only "where do I go".
- part 1 endings: no longer share the same three lines. Only the final "mercer the rug just moved" is the same everywhere.
  - `silent` #7: "lid's open again. he rolled it in right on top of me… the lid slammed and the bar fell back. phone's on silent now"
  - `alarm` #7: "he shoved it in on top of me… the bar banged down again, I hardly heard it over the siren"
  - `sixfeet` #6–8: "heard the bar drop. I'm locked in" / Mercer: "He's dragging the rug across the lot. Toward you." / "he dumped it on my legs… the bar came down again, like it was far away"
  - `sign` #7–9: "he dropped the bar without even looking" / Mercer: "He's got the rug. He's bringing it to your bin." / "…he looked up at the camera before he shut it. then he set the bar down slow. no clank this time"
- part 2, `talk` #0: was a word-for-word repeat of `noise` #0 → Mercer: "Camera 3. The balcony light just went off. Nobody up there's watching anymore."
- part 2, `held` #7: "he saw me in his mirror…" → "the driver saw me in his mirror. he stopped the truck. he's climbing up the side to look in the hopper…" (now it's clear who).
