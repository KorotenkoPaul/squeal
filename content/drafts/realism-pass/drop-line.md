# Realism pass — drop-line

Problem: Rowan flies the balloon alone (burner every 20 s, both hands) yet typed every message, including play-by-play while a man climbs into the basket and while everyone jumps out. Fix: Rowan now hands her phone to Mrs Gunderson as soon as the danger starts (start [9]/[11]); Mrs G types from then on, and the moments of physical action become cut-off messages ("we're jump", "he's in. the burn") or shorter lines. Phone tricks: 5.

Changed messages (English; same changes mirrored in de/fr/es/ru, message counts per node unchanged, flattened `messages` regenerated):

- part 0, node `start`, [9] (Rowan): "can't hold a call. burner every 20 sec, I need my hands and my ears. not even supposed to have this on up here. call 911. road 14, a mile north of you" → "can't hold a call. I need my hands and my ears for the burner. call 911. road 14, a mile north of you. giving my phone to Mrs G"
- part 0, node `start`, [11] (Rowan): "he went back for his truck. white flatbed. he stopped and looked right up at us first. at CORVANE and my number, 8 ft tall" → "this is Mrs Gunderson. Rowan's flying, I'm typing what she says. he went back for his truck. white flatbed. he looked right up at us first. at CORVANE and my number, 8 ft tall"
- part 0, node `descend`, [0] (Rowan): "this is Mrs Gunderson. Rowan's flying with both hands, so I'm typing what she says" → "Mrs G again. Mr G's at the rail, ready to pull her in"
- part 0, node `overhead`, [0] (Rowan): "this is Mrs Gunderson. Rowan's flying with both hands, so I'm typing what she says" → "Mrs G again. Rowan says ok, we stay up"
- part 0, node `dead_weight`, [0] (Rowan): "he got to us before we were light. both hands on the rail, and we're lifting with him on it" → "he got to us before we were light. he's on the rail. we're lifting with him"
- part 0, node `dead_weight`, [3] (Rowan): "if I vent with 5 in here we don't land, we drop. he's got a leg over the rail" → "leg over the rail"
- part 0, node `dead_weight`, [4] (Rowan): "he's in. he's reaching for the burner" → "he's in. the burn"
- part 0, node `weight_off`, [0] (Rowan): "he's got the rail. EVERYBODY OUT, HER TOO" → "he's got the rail. we're jump"
- part 0, node `drop_line`, [3] (Rowan): "he's pulling us down. a lot faster than she was. burner's full open and it won't answer for 15 seconds. he's faster than that" → "he's pulling us down fast. burner's full open. 15 sec lag. too slow"
- part 0, node `drop_line`, [7] (Rowan): "20. 10. down. he's got her by the wrist with one hand and our rail with the other. he's looking at the phone in Mrs G's hand" → "down. he's got her wrist and our rail. he's looking at my phone"

## Round 3 (critic reading)

- Added the "Mrs G." signature where it was unclear who was typing: [shout] (now "Mrs G. Rowan yelled it. …"), [pace] first line, [landed] second line (also in the flattened `messages`). All 5 languages; message counts unchanged.
