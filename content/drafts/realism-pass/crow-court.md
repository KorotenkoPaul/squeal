# crow-court — realism pass (2026-12-20)

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19).

8 changed messages. Same message count per node; same changes in de/fr/es/ru; flattened `messages` updated.

- **car [1]** (Lena): "they're moving with me. the whole ring. I take a step and three hundred crows take a step" → {"silence": 5}
- **car [2]** (Kirsty): "Keep going. Slow." → "Lena? Keep going. Slow."
- **car [3]** (Lena): "in. door shut. they're on the hood. the roof. the windshield. I can't see out. it's dark in here" → "in. door shut. they walked with me the whole way, the whole ring, a step for every step. now they're on the hood. the roof. the windshield. I can't see out. it's dark in here"
- **drive [1]** (Lena): "wipers. creeping, doing ten. they're sliding off the glass. they're not flying away. they're flying next to me" → "stopped at the county road. once I got moving they slid off the glass. they didn't fly away. they flew next to me the whole way down the drive"
- **drive [2]** (Lena): "stop sign at the county road. the whole flock's right alongside me, low over the ditch, like a black scarf" → "the whole flock's right alongside the car, low over the ditch, like a black scarf"
- **sack [2]** (Lena): "got it. it's heavy and it smells. I'm carrying it out in front of all of them" → "got it. it's heavy and it smells. it's on my shoulder. going back out"
- **sack [3]** (Lena): "I'm holding their dead in front of them again" {"deleted": 3} → "I'm standing in front of them with their dead again" {"deleted": 3}
- **sack [5]** (Lena): "nothing. I'm on the grass by the barn with it. they're closer than they've ever been. waiting" → "nothing. I'm on the grass by the barn, sack on my shoulder. they're closer than they've ever been. waiting"

Why:

- car: no texting while walking 40 yards through the ring of 300 crows; silence, then she tells it from inside the locked car.
- drive: no texting while driving with crows on the windshield; she reports once she's stopped at the county road stop sign.
- sack: she no longer types while carrying the sack in both arms; it's on one shoulder and she texts once she has stopped outside.

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- sack: message count 6 → 5 (same in all 5 languages)
- **sack [1]** (Lena): {"text": "they opened a lane for me. right up to the barn door. Two-Toes hopped off the latch"} → {"text": "got it. they opened a lane there and back. it's heavy and it smells. I'm outside again"}
- **sack [2]** (Lena): {"text": "got it. it's heavy and it smells. it's on my shoulder. going back out"} → removed
