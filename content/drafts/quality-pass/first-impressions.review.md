# First Impressions (Rich Samuels), quality pass 2026-12-19

**Score: 8.0 / 10** (bar 8.5). It was 7.0 in the 2026-12-18 audit. All the typos it listed are fixed, including "meat on your bones". The one audit item left open is the scene separator, which still shows as two message bubbles. That item plus rule 9 hold it below 8.5.

Numbering: `#N` counts messages from 1 in `parts[0].messages`. The same index is used in all 5 languages (they match message for message, checked).

## What works
- It's the best-built double meaning in the old catalog. Every line reads innocently the first time and as cannibalism the second time: "meat on your bones" (#16), "someone I would like" / "DO like" (#20–22), "Make sure they're fed" (#28), "They know how to share" (#39), the cologne (#46–48), "looking forward to you… to seeing you" (#55–56), "we have NO cow" (#89), "part of your family" / "So are we" (#95–96).
- The last line, "My mom says I have good taste in men.", closes the loop the description opens.
- The prologue's "past the old butcher's barn" is a fair, quiet hint. It doesn't spoil anything.
- Nothing about it is a safety issue: there's no gore, only implication, and the siblings are eaters, not victims.

## MUST-FIX
1. **#50 "------" and #51 "Friday Afternoon" are still sent as Jim's messages.** This is open item 2B from the audit; it wasn't fixed. The app has no time-divider type (checked `web/template.html` and `web/build.py`), so the reader sees a bubble of dashes from Jim. Fix it without changing the message count:
   - #50 → "ok it's Friday!!"
   - #51 → "left work early"
   - #52 "Ellen?" and #53 "Hi, you all ready?" then follow naturally.
2. **REVIEW_RULES rule 9 (no romance with the reader). This needs Pavel's decision and can't be fixed line by line.** The reader plays Jim, Ellen's new boyfriend (#94 "I'm really happy to be part of your life"). The rule says a character must not date the reader's role. There's no flirting or sexual content, but the story *is* a dating story. The decision belongs to the App Store thread, together with REVIEW_RULES "Questions for Pavel" #2 (the 2018 romance stories). Don't fix it in the text, because the premise depends on it.

## SHOULD-FIX
1. #1 "I would really like you over for dinner." is missing a verb. → "I'd really like to have you over for dinner."
2. #73 "barbeque" and #74 "barbeque" use a variant spelling. → "barbecue" (standard US spelling).
3. #87 "Just, the butchering." has a stray comma. → "Just the butchering. You know, carving it up…"
4. #90 "Well that's a relief!" → "Well, that's a relief!"
5. #49 "Ok." / everywhere else "Okay". → "Okay. No problem." (consistency)
6. Timeline, minor: #70 "I'm helping my parents get ready." is present tense, but #77 says "I'll be there at four." → #70 "I'll be helping my parents get ready."
7. #18 "But you won't by next weekend" and the dinner is on Friday. That's fine as it stands. Optional: "by Friday".

## TRANSLATION
**All languages:** #50/#51 need the same replacement as the English MUST #1:
- ru #50 "ок, пятница!!" #51 "ушёл с работы пораньше"
- de #50 "ok, endlich Freitag!!" #51 "bin früher von der Arbeit weg"
- fr #50 "ok c'est vendredi !!" #51 "je suis parti du boulot plus tôt"
- es #50 "¡¡ok, ya es viernes!!" #51 "salí antes del trabajo"

**ru:** clean. "мясцо" (#16), "по вкусу придётся / УЖЕ по вкусу" (#20–22) and "Мы тоже." (#96) keep both meanings. No changes needed.

**de**
- **#91 is ungrammatical:** "Klingt, als würde das ein geniales Abendessen." is missing "werden". → "Klingt, als würde das ein geniales Abendessen werden."
- #74 "Geil!" has a sexual undertone in German and clashes with Jim's polite voice. → "Klasse! Ich liebe Grillen."
- #83 "so viel Steak zu braten" and #85 "Bevor man es brät." don't fit, since they're grilling (#73). → "so viel Steak zu grillen" / "Bevor es auf den Grill kommt."
- #56 "…. darauf" has a stray space and 4 dots. → "….darauf, dich zu sehen."

**fr**
- #55 "Ils ont tous hâte de t'avoir." is a good pun (avoir = to have or to get). Keep it.
- #91 "Ce dîner a l'air de s'annoncer génial." is redundant. → "Ce dîner s'annonce génial."
- #54 "Je vais partir d'ici un petit moment." → "Je pars d'ici peu."
- #87 "Juste, la découpe." carries the English comma. → "Juste la découpe."

**es**
- **#15 mistranslation:** "Te va a encantar." means "You'll love it/her". The source is "She'll love you." → "Le vas a encantar."
- **#55 gives away the twist:** "Todos tienen muchas ganas de comerte." spells out "eat you". The English slip is only "looking forward to you". → "¡Genial! Todos se mueren por tenerte." #56 "….por conocerte." (#57 stays as it is.)
- #7 and #33 "Le vas a gustar a todos" → "Les vas a gustar a todos" (plural indirect object).
- #20 "de que encontré" → "de que haya encontrado a alguien que me gustaría" (subjunctive).
- Variety note (catalog-wide, low priority): this story uses Latin American Spanish (mamá, apurarse, "¿Qué tan antes?", paso por ti), while Frenemy uses Spain Spanish (móvil, pintalabios, colegio). Pick one variety for the whole app.
