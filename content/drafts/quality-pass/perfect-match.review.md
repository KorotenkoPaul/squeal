# Perfect Match (Asjad Ullah, 2018) — quality pass, 2026-12-19

Linear, 1 part, 91 messages. left = Sam (the husband), right = Eve (the reader's role; secretly Maria, his wife).
Message numbers count from 1, in JSON order (same as `audit-2026-12-18.md`). Fixes from the 12-18 audit (prologue, #5–#6, #9, #15, #17, #35, #50, #60, Tiffany's → Hartley's, #80 "?") are in the file. They are not repeated here.

## Score: 6.5 / 10 (bar 8.5: not met)

Hook 5 · tension 5 · logic 7 · ending 7 · chat realism 6 · language 5.
The twist is fair, and the clues come in order: her restaurant, his restaurant, his car, his job, his real name. The English is still stiff and non-native in about 15 lines, which reads as "translated" rather than as a voice. Almost all of the gap to 8.5 can be closed with line edits.

## What works

- The clues come in a clean order (#30 Shack Stone → #55 Wao Tang → #72 grey sedan → #80 Smith's → #82 "Jack?"). The reader can work it out a beat before Sam does.
- #67 "Yeah, like in our last life we were a couple." is a good double meaning.
- #89–#91 is a funny, deflating ending ("Honey, let's talk about this when I get home.") that fits a fear-1 romance.
- The new prologue no longer gives the twist away.

## MUST-FIX

1. **App Store rule 9 (no romance with the reader). This is a decision for Pavel, and a line edit can't fix it.** The reader plays Eve, and Sam flirts with her and asks her on a date (#6, #12, #26, #40). It is mild, nothing sexual, and the twist is that they are married. But by the letter of REVIEW_RULES rule 9 the story conflicts. Options: (a) keep it, since it's a 2018 story, mild and comic; (b) drop it from the launch catalog. Swapping left and right doesn't help, because then the reader flirts. Raise it with Pavel together with question 2 in REVIEW_RULES (the 7 old romance stories).
2. **#86 "Yes Jack and this time you are gone."** The idiom is wrong, and the twist's payoff line falls flat. → "Yes, Jack. And this time you're done."
3. **#89 "Both of us have been caught on the same platform."** This is the punchline, and it reads like a press release. → "We both got caught on the same site, babe."
4. **#88 "Maria, be rational honey."** → "Maria, honey, be reasonable."
5. **#21 "Love to hangout, but I need my recharging time."** "Hangout" is a noun. → "Love to hang out, but I need my recharge time."
6. **#70 "Sure, I will pick you up from Hartley's"** has no end punctuation and the phrasing is stiff. → "Sure. I'll pick you up outside Hartley's."

## SHOULD-FIX (polish that keeps the voice)

- #1 "Hi how are you?" → "Hi, how are you?"
- #14 "I am also searching for an interesting one." → "I'm looking for someone interesting too."
- #36 "Just ignore." → "Just ignore me."
- #38 "Although it's difficult to ignore." → "Kind of hard to ignore now."
- #40 "Alright then Saturday night at 8?" → "Alright then, Saturday night at 8?"
- #41 "Umm. I was thinking something else." → "Umm. Actually, I was thinking of something else."
- #46 "No it's not like that." → "No, it's not like that."
- #54 "Still I would love to know your favorite restaurant." → "Still, I'd love to know your favorite restaurant."
- #66 "It seems we have an interlinked past." → "Sounds like we both have history."
- #79 "Yes please go ahead." → "Sure, go ahead."
- #80 "Do you work at the Smith's?" → "Do you work at Smith's?" ("the Smith's" is wrong. There is a US grocery chain called Smith's, which is low risk, but an invented name is safer: "Do you work at Calloway & Smith?")
- Prologue: "Sam has been married for eleven years. Lately he spends his evenings on a dating site under a made-up name." The narrator calls him by the made-up name, and #83 then reveals that his real name is Jack, which can feel like a cheat. A light fix: "He has been married for eleven years. Lately he spends his evenings on a dating site as 'Sam.' He tells himself it's harmless. Everybody does it." The `left` name stays "Sam".
- #91 "when I get home" implies he's out, while the prologue suggests his evenings are at home. That's fine if he's at the office late. Optional prologue tweak: "spends his evenings at the office on a dating site…". Skip it if the prologue fix above is used.

## TRANSLATION

Structure matches in all 4 languages (`check_translations.py` OK). Speakers are correct.

**de**
- Title "Der perfekte Match": for dating, German uses the neuter: **"Das perfekte Match"**. The same goes for the description (protected text, but this is a grammar error, so ask Pavel): "findet er den perfekten Match – doch der stellt sich…" → "findet er das perfekte Match – doch das stellt sich…".
- #66 "Sieht aus, als hätten wir eine verbundene Vergangenheit." is stiff. → "Sieht aus, als hätten wir beide eine Vorgeschichte."
- #86 "und diesmal bist du raus." is weak. → "und diesmal bist du dran."
- #89 "Wir sind beide auf derselben Plattform erwischt worden." → "Wir haben uns gegenseitig auf derselben Seite erwischt."

**fr**
- #69 "Alors, voyons-nous." is awkward, almost wrong. → "Alors, on se voit."
- #66 "On dirait qu'on a un passé lié." → "On dirait qu'on a tous les deux un passé."
- Title "Match parfait": "Le match parfait" reads more naturally (optional).

**es**
- #76 "Sería muy vergonzoso si me equivoco." mixes tenses. → "Sería muy vergonzoso equivocarme."
- #89 "Nos han descubierto a los dos en la misma web." ("someone discovered us" is the wrong agent) → "Nos hemos pillado el uno al otro en la misma web."
- #66 "un pasado entrelazado" is stiff. → "Parece que los dos tenemos historia."

**ru**: clean. Only optional: #66 "Похоже, у нас общее прошлое." works well as a double meaning, so keep it.

If EN #86/#88/#89 change, the translations already read well and don't need to follow word for word.
