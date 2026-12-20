# birdie — realism pass (2026-12-20)

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19).

6 changed messages. Same message count per node; same changes in de/fr/es/ru; flattened `messages` updated.

- **pretend [1]** (Audrey): "he's stroking my hair. he just said "you were up late texting Jess"" → "he just got up. before that he lay there stroking my hair and said "you were up late texting Jess""
- **pretend [3]** (Audrey): "now he's up. "I'll make you some tea for your stomach." he went down the back stairs. to the kitchen" → "then "I'll make you some tea for your stomach." and he went down the back stairs. to the kitchen"
- **front [0]** (Audrey): "halfway. every step is so loud" → {"silence": 5}
- **front [1]** (Audrey): "he's up. "Aud?"" → "out the door. he woke up when I was halfway down. I heard him. "Aud?""
- **front [2]** (Audrey): "I'm out. on the porch. forgot my coat. it's 18 degrees" → "on the porch. forgot my coat. it's 18 degrees"
- **backstairs [1]** (Audrey): "he's behind me on the st" → {"silence": 5}

Why:

- pretend: Audrey no longer texts while Nate lies next to her stroking her hair; she reports it once he has got up and gone down to the kitchen.
- front: no texting while she runs down the loud stairs; silence, then she tells it from the porch.
- backstairs: she no longer types "he's behind me on the st" while running up steep stairs with him behind her; silence, then Jess's messages.

## Round 2 (critic)

Must-fixes from critic-tests/realism-review-2026-12-20.md. Same changes in de/fr/es/ru; flattened `messages` updated. Indices are 0-based, old node.
- **back [0]** (Audrey): {"text": "on the back stairs. so steep. hand on the wall"} → {"text": "going down the back stairs. phone in my pocket"}
- **back [1]** (Audrey): {"text": "halfway"} → {"silence": 4}
- **back [2]** (Audrey): {"text": "the kitchen light just came on"} → {"text": "halfway down the kitchen light came on"}
