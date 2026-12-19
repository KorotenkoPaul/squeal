# The Crushing Love (Asjad Ullah, 2018) — quality pass, 2026-12-19

Linear, 1 part, 72 messages, romance, fear 1. left = Henna, right = Ben (the reader's role; secretly Harry's husband).
Message numbers count from 1, in JSON order (same as `audit-2026-12-18.md`). The 12-18 audit fixes are in the file ("homo" → "Didn't he ever mention his husband?" in all 5 languages, #11, #38, #39 "after class", #41, #66). They are not repeated here.

## Score: 6.5 / 10 (bar 8.5: not met)

Hook 5 · tension 6 · logic 7 · ending 7 · chat realism 5 · language 5.
The twist is good and fair, and the slur is gone. Two things hold it down. The reveal comes in the wrong order (#70 gives it away before #71 says it), and about a third of the lines are stiff, non-native "I am fine / I am not sure", which doesn't sound like two college kids texting. Both can be fixed with line edits.

## What works

- The prologue "They tell each other everything. Almost everything." is a fair hint that pays off at the end.
- #58 "He said his spouse is a psychopath." is a neutral word that hides the gender. Most translations kept it neutral (see below).
- #50 "I will kill that jackass." and #68 "How could he even do this to **me**?" are good double meanings. #69 "To you? I am the betrayed one here." is a nice beat, because Henna misreads the slip.
- #72 "Both of you will pay for what you have done." is a cold last line, and it pays off the "psychopath" setup.
- Rule check: no brands, nothing sexual beyond a hint (#43–#44 "passionate / couldn't get enough of each other" is fine for fear 1). No romance with the reader: Henna doesn't flirt with Ben.

## MUST-FIX

1. **#70 and #71 are in the wrong order.** #70 "Psychopath spouse? Did he call me a psychopath?" already tells the reader that Ben is the spouse, so #71 "Didn't he ever mention his husband?" lands one line late, as a repeat. Swap the two texts. Both are Ben's, so the structure doesn't change. Also sharpen the new #71:
   - #70 → "Didn't he ever mention his husband?"
   - #71 → "A psychopath? He called ME a psychopath?"
   - #72 stays. The order becomes reveal → menace → threat. Swap #70/#71 in all 4 translations too (see TRANSLATION).
2. **#54 "I won't let him live in peace."** This is the line where Ben's anger turns frightening, and it reads like a translation. → "I'll make his life hell."
3. **#56 "WHY? GIVE ME THE NAME Henna."** → "WHY? GIVE ME THE NAME, Henna." (#60 already has the comma.)
4. **#27 "I am afraid this information can cause a divorce."** is stiff, and it's the hook line of the first half. → "I'm scared this could end a marriage."

## SHOULD-FIX (polish that keeps the voice)

College students texting would use contractions. Fix the most visible ones and keep the rest:
- #1 "Hi Ben how are you doing?" → "Hi Ben, how are you doing?"
- #2 "Hi Henna, I am fine." → "Hi Henna, I'm good."
- #4 "I am fine too." → "I'm good too."
- #16 "C'mon, I am your best friend." → "C'mon, I'm your best friend."
- #18 "I am not sure about it." → "I'm not sure I should."
- #20 "I am hurt, Ben." → "I'm really hurt, Ben."
- #22 "Of course Henna, we have been friends for two years now." → "Of course, Henna. We've been friends for two years now."
- #31 "That is why I am so scared." → "That's why I'm so scared."
- #45 "If that's the case, why are you so upset?" → "So why are you so upset?"
- #46 "Something nasty came up." → "Then something awful came out."
- #48 "He told me he was already married." → "He told me he's already married."
- #67 "I am so sorry Ben." → "I'm so sorry, Ben."
- Punctuation: the file mixes curly (’) and straight (') apostrophes ("you're" in #41 is straight, the rest are curly). Make them one style.
- Logic, optional: a best friend of two years has never heard that Ben is married. The prologue's "Almost everything." covers this, and that's enough. Don't add more, it would spoil the twist.

## TRANSLATION

Structure matches in all 4 languages (`check_translations.py` OK). Speakers are correct. The ru slur is gone (#71 «про своего мужа»). **If MUST-FIX 1 is done, swap #70 and #71 in every language:**
- de: #70 "Hat er dir nie von seinem Ehemann erzählt?" / #71 "Ein Psychopath? Er hat MICH einen Psychopathen genannt?"
- fr: #70 "Il ne t'a jamais parlé de son mari ?" / #71 "Psychopathe ? Il m'a traité, MOI, de psychopathe ?"
- es: #70 "¿Nunca te habló de su marido?" / #71 "¿Psicópata? ¿Me llamó psicópata a MÍ?"
- ru: #70 «Он тебе разве не рассказывал про своего мужа?» / #71 «Психопат? Это он МЕНЯ назвал психопатом?»

**fr**
- **#20 "J'ai mal, Ben." is a mistranslation.** It means physical pain ("it hurts"). Henna means she is heartbroken. → "Je souffre, Ben." or "J'ai le cœur en miettes, Ben."
- #38 "D'accord, ET ?" still has the old capitals ("AND."), and the English is now "Alright, and?". → "D'accord, et ?"
- #54 "Je ne vais pas le laisser vivre en paix." is literal. → "Je vais lui pourrir la vie."

**es**
- #38 "Muy bien, ¿Y QUÉ?" has the same old capitals, and "¿y qué?" means "so what?", which is dismissive and wrong here. → "Vale, ¿y?" or "¿Y entonces?"
- #54 "No pienso dejarlo vivir en paz." → "Le voy a hacer la vida imposible."

**de**
- #54 "Ich lass ihn nicht in Frieden leben." is literal. → "Ich mach ihm das Leben zur Hölle."
- #58 "sein Ehepartner ist ein Psychopath" uses the generic masculine. That's normal German and doesn't give away the twist. OK, no change.

**ru**
- Clean. #54 «Я ему житья не дам.» and #58 «вторая половинка» are good choices: the second one keeps the gender hidden.
