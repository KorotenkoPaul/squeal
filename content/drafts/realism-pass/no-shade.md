# Realism pass — no-shade

Problem: Shay typed while driving away from Boone, while ramming the gate at 45 mph, while crawling back on her belly, and wrote long messages while stuck to her knees in the mush. Fix: a silence while she drives and a silence + knock for the crash; she types once she has stopped at the edge of the mush (Rudy now says "Don't get out. Keep it running."), and the other lines are short. Phone tricks: 5.

Changed messages (English; same changes mirrored in de/fr/es/ru, message counts per node unchanged, flattened `messages` regenerated):

- part 1, node `drive`, [1] (Shay): "drinking. driving. north" → [silence 8]
- part 1, node `drive`, [2] (Shay): "something thumped under the shell. the spare probably. I'm not stopping to look" → "stopped. something thumped under the shell on the way. the spare probably. I didn't look"
- part 1, node `drive`, [3] (Rudy): "Don't stop." → "Don't get out. Keep it running."
- part 1, node `drive`, [4] (Shay): "1:35. the mush is coming up. dark line across the white. this truck goes in there, it's not coming out" → "1:35. I'm at the edge of the mush. dark line across the white. this truck goes in there, it's not coming out"
- part 1, node `drive`, [6] (Shay): "it's an old gate rudy. I could take it at 40. or I park at the mush and walk the last half mile to you" → "it's an old gate rudy. I could take it at 40. or I leave the truck right here and walk the last half mile to you"
- part 1, node `hot`, [0] (Shay): "going. 40. 45" → "going for the gate. hang on"
- part 1, node `hot`, [1] (Shay): "HIT IT" → [silence 6, knock 2]
- part 1, node `jug`, [0] (Shay): "got it. backing off on my belly. it's half full" → "got it. half full"
- part 1, node `tow`, [3] (Shay): "it's to my shins. I keep going down. I'm on my knees in it. 200 yards" → "on my knees in it. 200 yards"

## Round 3 (critic reading)

Critic note: [down] she was texting "footsteps. crunch. crunch" 50 yards from Boone. Her line is gone; Rudy writes twice into the quiet ("Shay?" / "Your dot's stopped. Send anything.") and she answers with one short retelling. Used Rudy's unanswered messages instead of a `silence` because the story already has 5 phone tricks (limit). Message counts unchanged.

Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based.

- part 1, **down [4]** (Shay→Rudy): {"text": "footsteps. crunch. crunch. he's walking. he doesn't know where I am"} → {"text": "Shay?"}
- part 1, **down [5]** (Rudy): {"text": "Shay?"} → {"text": "Your dot's stopped. Send anything."}
- part 1, **down [6]** (Shay): {"text": "50 yards. maybe less. his back's to me. he's breathing hard. he's hot too"} → {"text": "he walked right past me. 50 yards. his back's to me. breathing hard. he doesn't know where I am"}
