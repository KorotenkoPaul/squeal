# Skinless (Rich Samuels, 2018) — quality pass, 2026-12-19

Linear, 1 part, 91 messages. left = Joe (peeling), right = Marcus (the reader's role).
Message numbers count from 1, in JSON order. **On Pavel's LEAVE list** (REVIEW_RULES: "4 most violent old stories, come back later"). So below, content changes are flagged for Pavel's decision. Typos and logic are proposed as normal line edits, since they don't change the content. The typos the 12-18 audit listed (#7, #80, #81, #86, #89) **are still in the file**, so they're repeated here with exact text.

## Score: 6.5 / 10 (bar 8.5: not met)

Hook 7 · dread 7 · logic 6 · ending 9 · chat realism 6 · language 5.
The last three lines are the best gross-out sting in the catalog ("It's not coming off the chair." / "Then what's it doing?" / "It's coming off the bone."). Right now two broken lines (#15, #89) blur the setup and the punchline, so the fixes below matter more than their size suggests.

## What works

- The prologue ("picked at things — labels, scabs, arguments") is a great character key.
- The escalation (scab → beside the wound → half the arm → shoulder → other arm "to even it out" → face → legs) is steady, and every step is a small, believable "just a bit more".
- Joe's cheerful, childlike tone ("It's like the most awesome tattoo you could get.") against Marcus's flat "It sounds gross." is the engine of the story.
- #65 "Then I'll come there!" → #79 stuck to the chair is a nice ironic setup.

## MUST-FIX

1. **App Store 1.1: encouraging self-harm, aimed at the reader.** #45 "You should try it." and #47 "You should! Peel!" are said to Marcus, who is the reader's role, so the app tells the user to peel their skin. `audit-stories.md` already marks it as borderline. A minimal line fix that keeps the creepy "contagion" feel without an imperative:
   - #45 → "You'd get it if you saw it."
   - #47 → "You will. Once you see it."
   - #59 "Don't you want to be skinless?" can stay (it's a question, not an instruction).
   This needs Pavel's OK (LEAVE list), but it's the one change in this story that most directly affects review.
2. **#15 "Now, you could see the blood part underneath."** It doesn't answer #14 "It wasn't healed?". This is almost certainly a typo of "No," in the original. → "No. You can see the bloody part underneath."
3. **#89 "It's not coming off the chair?"** The question mark wrecks the setup of the punchline. → "It's not coming off the chair." For a sharper beat, also change #90 "Then what's it doing?" → "Then what's coming off?" (#91 stays "It's coming off the bone.")
4. **#80 "You can't just lift if off."** is a typo, and it's Marcus asking a question. → "Can't you just lift it off?"
5. Typos: #7 "sometime" → "sometimes" · #81 "Its like glue." → "It's like glue." · #86 "Just give it yank." → "Just give it a yank." · #53 "You want me to help you peel your skin off." → end with "?" · #16 "Weird" → "Weird." · #20 "What do you mean" → "What do you mean?" · #41 "What" → "What?"

## SHOULD-FIX

- #11 "You know, like opened up on the wound." → "You know, like it peeled open over the wound."
- #76 "It's still sticking though." It's unclear what's sticking, since he just "finished my legs". → "Everything's kind of sticking though."
- #48 "My face looks awesome" → "My face looks awesome." (or keep it lowercase and unpunctuated as excitement, but then do the same in #48 of all languages for consistency, which they already do).
- #62 "It's a little sticky, but I could get used to that." plants #76–#79 well. Keep it.
- Rule 8 content (gore). The story is gore from #15 to #91, mostly as reported speech. Softening it further would mean a rewrite, which is outside this pass. It stays on Pavel's list.

## TRANSLATION

Structure matches (`check_translations.py` OK). Speakers are correct.

**All 4 languages copy the two EN bugs**, so fix them together with EN:
- #89 (question → statement) and #90 (→ "what's coming off?"):
  - de: #89 "Es löst sich nicht vom Stuhl." · #90 "Wovon löst es sich dann?" · #91 "Es löst sich vom Knochen."
  - fr: #89 "Ça se décolle pas de la chaise." · #90 "Alors ça se décolle d'où ?" · #91 stays "Ça se décolle de l'os."
  - es: #89 "No se despega de la silla." · #90 "¿Entonces de dónde se despega?" · #91 stays.
  - ru: #89 "От стула не отходит." · #90 stays "А от чего тогда?" (already right) · #91 stays.
- #45 / #47 (if Pavel OKs the 1.1 fix):
  - de: "Du würdest es verstehen, wenn du es sehen würdest." / "Wirst du. Sobald du es siehst."
  - fr: "Tu comprendrais si tu voyais ça." / "Tu verras. Dès que tu verras."
  - es: "Lo entenderías si lo vieras." / "Ya querrás. En cuanto lo veas."
  - ru: "Ты бы понял, если бы увидел." / "Захочешь. Как только увидишь."

**de**
- #80 "Man kann es nicht einfach so ablösen." keeps the EN error (a statement, impersonal). → "Kannst du nicht einfach aufstehen?"
- #39 "das geilste Tattoo" / #48 "sieht geil aus": "geil" is common slang but has a sexual undertone. → "das krasseste Tattoo" / "sieht krass aus" (optional, but cleaner for review).
- #15 "Jetzt konnte man…" (follows the EN typo) → "Nein. Man sieht das blutige Zeug darunter."

**fr**
- #15 "Là, on voyait…" → "Non. On voit le sang en dessous."
- #42 "Peler mon visage !" sounds like peeling fruit. → "M'arracher la peau du visage !" (optional)

**es**
- #15 "Ahora se veía…" → "No. Se ve la parte con sangre por debajo."

**ru**
- #15 "Теперь видно кровавое под ней." → "Нет. Под ней видно кровавое."
- #11 "Ну, как бы отошла от ранки." is fine.
