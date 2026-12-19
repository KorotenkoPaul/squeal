# Reunion (Rich Samuels, 2018) — quality pass, 2026-12-19

Linear, 1 part, 93 messages. left = Mike, right = Emily (the reader's role: the one sitting across from the killer).
Message numbers count from 1, in JSON order. The 12-18 audit fixes (#7, #26 "Federal too", #37, #53, #65 "NICE?", #79) are in the file and aren't repeated here.

## Score: 7.0 / 10 (bar 8.5: not met, but close)

Hook 6 · tension 7 · logic 6 · ending 8 · chat realism 7 · language 7.
A clean slow burn with one of the best last beats among the old stories. The gap comes from two things. The police thread is opened and dropped. And the party, which is the real time bomb, is never tied to the "few left" from middle school. Both can be fixed with one line each.

## What works

- The cold open ("Guess!" / "Charlie?") is a natural, light start that makes the turn at #20 hit.
- #57 "I told him I'm texting my mom." explains why she can type in front of him. That's good realism.
- #58 "I don't think he liked you back then." is a quiet knife aimed at Mike, and it pays off in #89–#93.
- #80–#85 ("most of the bad people" / "'Most.'" / "a few left") build the dread through quotes in very short messages, which is the right rhythm.
- The ending: Mike's guilt ("We were nice to him, weren't we? I can't really remember.") and then Emily's silence. Keep it exactly.

## MUST-FIX

1. **#59 "I'm going to call the police"**: the thread is dropped. The police are never mentioned again, so Mike looks like he forgot. It also has no period. Reuse the repeated "Stay calm." at **#71** (it repeats #54 word for word): **#71 "Stay calm." → "Stay calm. I called 911. They're on the way."** This keeps the ending and adds a clock. The final silence then means the police are too late.
2. **The party isn't tied to the threat.** Kenny has "a few left… from middle school" (#85–#87), and Emily is throwing a party "in a couple of hours" (#36). The story never says who's coming, so the strongest implication (he's early because his targets will walk in) is lost. Plant it in one line, **#36 "I told you, I'm having a party. In a couple of hours." → "I told you, I'm having a party. In a couple of hours. Half our old class is coming."** It also fits the title. Mike not being invited fits #1 "haven't heard from you in forever".
3. **#14 "I'm having him over at the party tonight."** The phrasing is clunky. → "I invited him to my party tonight."
4. **#80 "He got rid of the bad people he says."** has a run-on, misplaced tag. → "He says he got rid of the bad people."

## SHOULD-FIX

- #1 "Emily! I haven't heard from you in forever!" is Mike's reply, but it's the first bubble, so it answers nothing. It reads OK as if she'd just said "hey". Optional: → "Emily?! Haven't heard from you in forever!" (the surprise covers the missing opener).
- #81 "…most of the bad people" → "…most of the bad people." (or keep the lowercase as a hesitation, but add the period).
- #49 "Are you sure about him?" → "Are you SURE it's him?"
- #24 "It's all over the news: he's wanted." The colon reads as narration. → "It's all over the news. He's wanted."
- #25 "What do you mean, "wanted?"" → "What do you mean, "wanted"?" (US style allows either, so this is optional.)
- #66 "He's saying he hasn't seen a lot of people from middle school." → "He says he hasn't seen many people from middle school." (this matches the "He says" pattern in #67 and #69).

## App Store

Fine. Murders are offscreen and nothing is graphic. "Federal too" replaced the FBI. No brands, no romance with the reader.

## TRANSLATION

Structure matches (`check_translations.py` OK). Speakers are correct in all 4.

**es**
- **#64 / #65 break the echo.** In #64 "¿Ves? Es buena persona." Mike then shouts "¿AMABLE?" (#65), quoting a word Emily never said. → #64 "Dice que le alegra verme. ¿Ves? Es amable."
- #26 "La policía. Y los federales." is fine.

**fr**
- #76 "Mais il a dit qu'il détesterait plus." Without "ne… personne" this can read as "he'd hate more". → "Mais il a dit qu'il ne détesterait plus personne."
- #61 "À part des meurtres !" is fine. A punchier option: "À part tuer des gens !"
- Prologue "Kenny le Taré" ("taré" = nutcase) is a bit harsher than "the Creep". → "Kenny le Glauque" (optional).

**de**
- #26 "Und vom Bund." is unidiomatic for US federal agents. → "Und von den Bundesbehörden."
- #49 "Bist du dir sicher mit ihm?" is clumsy. → "Bist du dir bei ihm sicher?"
- Prologue "Kenny den Creep" is half English. → "Kenny den Freak" or "Grusel-Kenny".

**ru**
- #89 / #92 "Мы же были с ним добрыми, да?" is literal. → "Мы же нормально к нему относились, да?" / #92 "Мы же нормально к нему относились?"
- The rest is good ("МИЛЫЙ?" echoes #64 correctly).

If EN #36 / #71 change, add the new sentence in all 4 languages:
- #36 add: de "Die halbe alte Klasse kommt." · fr "La moitié de notre ancienne classe vient." · es "Viene media clase de la secundaria." · ru "Придёт полкласса из нашей школы."
- #71: de "Bleib ruhig. Ich hab die 911 angerufen, die sind unterwegs." · fr "Reste calme. J'ai appelé le 911, ils arrivent." · es "Mantén la calma. Llamé al 911, ya vienen." · ru "Спокойно. Я позвонил в 911, они едут."
