# Clinical Love (Asjad Ullah), quality pass 2026-12-19

**Score: 6.0 / 10** (bar 8.5). It was 4.0 in the 2026-12-18 audit. The light fixes helped: the ring line, "your sessions", "mental patient", the plan line. It is still below the bar. The middle stalls and the English is stiff.

Numbering: `#N` counts messages from 1, in order, as they sit in `parts[0].messages`. The same index is used in all 5 languages, since they match message for message (checked). Items fixed in `audit-2026-12-18.md` are not repeated here.

## What works
- The twist works: the "doctor" is the patient, "Sarah" is the name of his dead wife, and the reader turns out to be his psychiatrist. The prologue sets it up fairly ("Lately he has stopped writing notes").
- #88 "I have seen your files so many times" is a quiet clue that the setup was staged, and it pays off.
- The last three beats (#111–#114) land hard. "It was not love, Rick, it was your treatment." is a strong last line.

## MUST-FIX
1. **REVIEW_RULES rule 9 (no romance with the reader). This needs Pavel's decision and can't be fixed line by line.** The reader plays "Sarah" (right side), and Dr. Rick flirts with her and talks about their love all the way through: #1 "baby", #12 "sweetheart", #19 "darling", #23 "love", #30, #51–52, #102. The rule says a character must not flirt with or date the reader's role. This is the same question as REVIEW_RULES "Questions for Pavel" #2 (drop the simple 2018 romance stories before launch). Flag it to the App Store thread. The story's text can't fix it, because the romance is the plot.
2. **#66 answers a question with "Yes".** #65 asks "What do you mean they were not your sessions?" and #66 says "Yes, Rick, I am speaking the truth."
   → #66 "They were yours, Rick. I am telling you the truth."
3. **#79 grammar.** "how do I love you?" → "how can I love you?"
4. **#39 typo and wrong word.** "Woah…Is it that hard?" → "Whoa… is it that bad?"
5. **#98 repeats #43, and "basically" undercuts the confession.** #43 already says "It was my idea." → #98 "This therapy was my idea." #99 "Trying it on you was my idea too." (or keep #99 as it is: "To try this therapy with you.")

## SHOULD-FIX (line level, keeps the author's voice)
1. **The stall in #29–#60 is still there** (about 30 messages of "I can't / speak up"). The audit asked for cuts, and none were made. Cutting changes the message count, so it must be done in all 5 languages. A cut that keeps the meaning: delete #33–#35 and #39–#40, and merge #57–#59 into one line, "Please sit down. What I'm about to say will shock you." That removes 7 messages. If the count must stay the same, sharpen one stall line instead: #35 "It's deeper than that." → "Ask yourself why you stopped writing notes, Rick." This pays off the prologue.
2. #20 "Have you been skipping your medicines?" → "your meds?"
3. #21 "You are just acting like at the start of your treatment." → "You're acting just like you did at the start of your treatment."
4. #34 "Then what? Explain it to me?" → "Then what? Explain it to me."
5. #45 "Look Sarah, you don't seem ok to me right now." → "Look, Sarah, you don't seem okay right now."
6. #56 "You have lost it Sarah." → "You have lost it, Sarah."
7. #64 "I am not getting what you are saying, Sarah." and #68 "Sarah, I am not getting any of this." say the same thing twice. → #68 "None of this makes sense, Sarah."
8. #107 "My name is Dr. Martha." A title with a first name only sounds odd in English. → "My name is Martha. Dr. Martha Varley." (grepped: "Varley" is not used in any story or draft. "Lyle" and "Brandt" are taken.)
9. Optional, about the voice: Rick never uses a contraction ("I am great", "I am coming over"), and that makes him read like a form. Contracting only Rick's lines (#3, #26, #100–#101) makes him warmer without changing the author's plot.

## TRANSLATION
**All languages:** carry over the MUST-FIX lines #66, #79, #98 when the English changes.

**ru**
- #58 "кое-что очень страшное" means "something scary". The source is "shocking". → "Сейчас я скажу тебе кое-что очень неожиданное."
- #57 "Пожалуйста, держись крепче." is a word-for-word copy of the English. → "Пожалуйста, только держись."
- #56 "у тебя крыша поехала" is fine (his tone is dismissive). No change.
- Otherwise clean. Rick's and Sarah's genders are right ("я твой врач" from a woman is OK).

**de**
- #112 "Sie ist gefahren, als ihr beide den Unfall hattet." is clumsy. → "Sie saß am Steuer, als ihr den Unfall hattet."
- #14 "wir können keine Therapiesitzungen mehr haben" is stiff. → "Rick, mit den Therapiesitzungen ist Schluss."
- #57 "Bitte halt dich gut fest." is literal. → "Bitte setz dich hin."

**fr**
- #1 "Ça va bébé ?" is missing the comma of address. → "Ça va, bébé ?"
- #34 "Explique-moi ?" carries the English punctuation slip. → "Explique-moi."
- #107 "Je m'appelle Dr Martha." → "Je suis le docteur Martha." (or "Je m'appelle Martha. Docteur Martha Varley.")
- `left` is "Dr. Rick", while the prose writes "Dr Rick". That's French typography. Leave the `left` name alone, since it's the same across languages.

**es**
- **#85 mistranslation:** "¿Por qué debería creerme una sola palabra tuya?" means "Why should I believe *me*…". → "¿Por qué debería creerte una sola palabra?"
- #38 "Me temo que te dé una crisis nerviosa." → "Me da miedo que te dé una crisis nerviosa."
- #107 "Me llamo Dra. Martha." → "Soy la doctora Martha."
