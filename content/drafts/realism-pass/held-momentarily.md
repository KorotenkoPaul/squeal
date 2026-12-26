# Realism pass — held-momentarily

Problem: Tamsin typed while running up 90 stairs ("40. 50. my legs"), typed with her phone "in her pocket" while recording, narrated live while a hand felt for her chin strap, and typed while running to the courthouse. Fix: a silence (with the door bang as a knock) for the climb and the story told at the top; a cut-off message when the hand touches her and the details afterwards; the phone goes into the pocket and comes back out; she says she arrived instead of "running". The stairs knock moved onto the silence, so the trick count stays at 4.

Changed messages (English; same changes mirrored in de/fr/es/ru, message counts per node unchanged, flattened `messages` regenerated):

- part 0, node `strap`, [4] (Tamsin): "there's a hand on my chin strap. it's feeling for the buckle" → "something's on my ch"
- part 0, node `strap`, [5] (Tamsin): "it found it. it's just resting there" → "a hand. on my chin strap. it found the buckle and just rested there. then it was gone"
- part 0, node `record`, [0] (Tamsin): "recording. phone's in my jacket pocket" → "recording. phone's going in my jacket pocket"
- part 0, node `record`, [1] (Tamsin): "I said how much did you say royce pays you" → "phone's out again. I asked him how much royce pays him"
- part 1, node `stairs`, [1] (Tamsin): "40. 50. my legs" → [silence 7, knock 1]
- part 1, node `stairs`, [2] (Tamsin): "the door just banged open at the bottom" [knock 1] → "at the top. that was the door down at the bottom. it banged open"
- part 1, node `stairs`, [3] (Tamsin): "top. hit the push bar. alarm's screaming. the grate lifts 2 inches and stops. there's a chain and a padlock on it. I can see shoes going by" → "hit the push bar. alarm's screaming. the grate lifts 2 inches and stops. chain and padlock. I can see shoes going by"
- part 1, node `down`, [3] (Tamsin): "he grabbed the helmet strap as I went by. he's not pulling. just holding on" → "he's got my helmet strap. not pulling. just holding"
- part 1, node `down`, [4] (Tamsin): "he says let go and you're back in line in a minute. hold on and we can do this all morning. 9:19" → ""let go and you're back in line in a minute." 9:19"
- part 1, node `stand`, [0] (Tamsin): "out. running. 9:38. courthouse doors" → "made it. 9:38. at the courthouse doors"

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- **record [1]** (Tamsin): {"text": "phone's out again. I asked him how much royce pays him"} → {"text": "phone's out again. I asked him how much royce pays him while it was recording"}
- **record [2]** (Tamsin): {"text": "he looked right at my pocket. then nice and loud: \"ma'am, I don't know you. I'm going to work\""} → {"text": "when I asked, he looked right at my pocket. then nice and loud: \"ma'am, I don't know you. I'm going to work\""}
- down: message count 7 → 5 (same in all 5 languages)
- **down [3]** (Tamsin): {"text": "he's got my helmet strap. not pulling. just holding"} → {"text": "he's got my helmet strap. just holding. \"let go and you're back in line in a minute.\" 9:19"}
- **down [4]** (Tamsin): {"text": "\"let go and you're back in line in a minute.\" 9:19"} → removed
- **down [6]** (Tamsin): {"text": "the door's right there. 10 steps"} → removed
- stand: message count 8 → 7 (same in all 5 languages)
- **stand [3]** (Tamsin): {"text": "the judge just said the people call tamsin okoro"} → removed
- **stand [4]** (Tamsin): {"text": "done. they played it. all 40 seconds. royce looked at his shoes the whole time"} → {"text": "done. they called me and played it. all 40 seconds. royce looked at his shoes the whole time"}

## Round 3 (critic reading)

Critic notes: [down] she was typing a full sentence with a time while Vince held her helmet strap — now a cut-off ("he's got my str") and Abe's "Tam?"; [line] the strap line is one word, and the grab is retold after in [shout] and [niche] (both routes from [line]). [cutters]→[stand]: the bridge (Abe will finish the cut and pull her out by the arms) is now the last line of [cutters] before the choice, and [stand] opens with "ran the whole way", which fits both [cutters] and [shout]. Message counts unchanged; phone tricks still 4.

Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based.

- part 1, **down [1]** (Tamsin): {"text": "he's on the landing. he's taking up the whole stair"} → {"text": "he's on the landing. stepped to the wall like a gentleman. he says \"after you\""}
- part 1, **down [2]** (Tamsin): {"text": "he stepped to the wall like a gentleman. he says \"after you\""} → {"text": "he's got my str"}
- part 1, **down [3]** (Tamsin→Abe): {"text": "he's got my helmet strap. just holding. \"let go and you're back in line in a minute.\" 9:19"} → {"text": "Tam?"}
- part 1, **line [3]** (Tamsin): {"text": "9:22. vince has a hand on my helmet strap. nobody can see it in the dark"} → {"text": "strap"}
- part 1, **shout [1]** (Tamsin): {"text": "he let go. hands up. \"she tripped, I caught her\""} → {"text": "he let go of my strap. hands up. \"she tripped, I caught her\""}
- part 1, **niche [0]** (Tamsin): {"text": "in. back against the wall. it smells like brake dust"} → {"text": "in. he let go of my strap when I stepped in. back against the wall. smells like brake dust"}
- part 1, **cutters [5]** (Abe): {"text": "First link's half through. The slats are an inch and a half wide."} → {"text": "the camera pops off the helmet. it'd fit through the slats. he's 12 steps down"}
- part 1, **cutters [6]** (Tamsin→Abe): {"text": "the camera pops off the helmet. it'd fit through. he's 12 steps down"} → {"text": "First link's half through. Pass it up, I finish the cut and pull you out by the arms."}
- part 1, **stand [0]** (Tamsin): {"text": "made it. 9:38. at the courthouse doors"} → {"text": "made it. ran the whole way. 9:38. at the courthouse doors"}
