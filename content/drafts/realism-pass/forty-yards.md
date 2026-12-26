# Realism pass — forty-yards

Problem: Jo typed while picking the cap box off Virgil's hip, while flicking the cap and jumping on his back, and wrote long play-by-play while being walked off by the arm. Fix: a short line before the action, then silence, and what happened is told afterwards; while she is being led away, only short messages. Phone tricks: 5.

Changed messages (English; same changes mirrored in de/fr/es/ru, message counts per node unchanged, flattened `messages` regenerated):

- part 0, node `caps`, [1] (Jo): "box is open on his hip. fingers in" → "going for it"
- part 0, node `caps`, [5] (Jo): "there was a cap tucked under the brim. old trick. we're halted at forty yards and they're calling ready. he just pressed it on the cone" → "cap under his hat brim. old trick. it's on the cone. they're calling ready"
- part 0, node `follow`, [4] (Jo): "I'm three feet behind him. the gun's capped. one flick and that cap's off the cone. they fall off if you look at them" → "3 ft behind him. it's capped. one flick and the cap's off"
- part 0, node `snap`, [0] (Jo): "cap's in the grass. he never noticed. he just pulled the trigger" → [silence 6]
- part 0, node `snap`, [1] (Jo): "snap. just the hammer. no bang" → "flicked it. cap went in the grass. he never noticed. he pulled the trigger and it just snapped. no bang"
- part 0, node `snap`, [2] (Jo): "I'm on his back. he's going for his pocket and I've got his wrist" → "I jumped on his back. he went for his pocket. I hung on to his wrist till the deputies got there"
- part 0, node `snap`, [3] (Jo): "a deputy's got him. face down in the grass. cuffs" → "they've got him now. face down in the grass. cuffs"
- part 0, node `evening_private`, [1] (Jo): "he saw me. he knows I'm the one who called it" → "he knows I called it"
- part 0, node `evening_private`, [3] (Jo): "nobody's looking at us. everybody's looking at the ridge" → "nobody's looking. they're all watching the ridge"
- part 0, node `evening_private`, [4] (Jo): "he says "evening, private." real friendly. like at the campfire last night. I didn't know him in the dark" → ""evening, private." so friendly. he was at our campfire last night"
- part 0, node `evening_private`, [5] (Jo): "he says walk with me. we're walking into the trees" → "walking me into the trees"

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- evening_private: message count 9 → 5 (same in all 5 languages)
- **evening_private [1]** (Jo): {"text": "he knows I called it"} → removed
- **evening_private [3]** (Jo): {"text": "nobody's looking. they're all watching the ridge"} → removed
- **evening_private [4]** (Jo): {"text": "\"evening, private.\" so friendly. he was at our campfire last night"} → removed
- **evening_private [5]** (Jo): {"text": "walking me into the trees"} → removed
- **evening_private [6]** (Jo): {"text": "he wants my phone. deleting this so he doesn't see", "deleted": 2} → {"text": "\"evening, private.\" he wants my phone. deleting this so he doesn't see", "deleted": 2}
- **deputy [7]** (Jo): {"text": "I could drift down the line and get his cap box. or fall out, say I'm sick, and walk ames straight to him"} → {"text": "drift down, get his caps? or fall out sick, bring ames"}
- the "evening, private." line moved into the deleted message so the ending title keeps its source

## Round 3 (critic reading)

Same changes in de/fr/es/ru; flattened `messages` updated; per-node counts unchanged.
- `caps` [2] (Jo): "got the tin. it's in my pocket" → {"silence": 6} (the theft happens in silence, she's in formation next to him).
- `caps` [3] (Jo): "he looked down at his hip. then at me" → "got the tin. it's in my pocket. he looked down at his hip. then at me"
- `snap` [2] (Jo): "…till the deputies got there" → "…till the deputies came running over" (fits the `caps` route, where Ames couldn't walk into the formation beforehand; ru already said «подбежали»).
- `evening_private` rewritten (5 → 5):
  - [0] "he's got my arm" → {"silence": 6}
  - [1] Clay: "Jo, yell. Yell for help." → "Jo? If he's got you, yell. Yell for help."
  - [2] deleted: "\"evening, private.\" he wants my phone. deleting this so he doesn't see" → "\"evening, private.\" he wants my phone" (deleted 2; keeps the title's source)
  - [3] {"silence": 6} → Clay: "Jo, what did you delete?"
  - [4] Clay "Jo." unchanged
- `start` [6]: removed `knock: 1` from the ramrod line to stay at ≤5 phone tricks (now: caps silence, snap silence, evening_private silence + deleted, on_cue missed call = 5).
