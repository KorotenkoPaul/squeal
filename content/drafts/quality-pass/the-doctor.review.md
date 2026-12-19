# The Doctor (Rich Samuels, 2018) — quality pass, 2026-12-19

Linear, 1 part, 105 messages, horror, fear 5. left = Doctor ("Doctor Beslow"), right = Josh (the reader's role).
Message numbers count from 1, in JSON order. **The 12-18 audit's data bug is fixed**: the stray "John" speaker lines are gone, and Josh's questions are now Josh's (#88, #90, #92, #94, #97, #99, #101, #103–#105). The ending works: Josh asks "are you a doctor?", and the "doctor" stops answering. The story is on Pavel's LEAVE list for content (see rule 8 note below).

## Score: 6.5 / 10 (bar 8.5: not met)

Hook 7 · tension 8 · logic 5 · ending 7 · chat realism 6 · language 7.
This is a strong, simple engine: the authority voice escalates one step at a time, Josh's resistance is real, and the "Who's the doctor here?" refrain turns into the question of the ending. It is genuinely scary. The score is held down by one body-location contradiction, by photos that are asked for but never sent, and by the App Store problem (graphic self-cutting on orders), which is Pavel's call.

## What works

- The prologue sets up a believable reason to text, not call: "exactly one bar".
- #38 "Three…no, four inches long." is the scariest single line: the casual correction gives the doctor away.
- #78 "With a wound like that, you can bleed to death." → #79 "But you told me to do it!" is the turn where the reader sees the trap.
- #93 "I'm a doctor." as the answer to "You would do that?" is chilling, because it isn't an answer.
- #102 "Why else would I be asking you to cut yourself open?" → #103 "PLEASE tell me you're a doctor" → two "Hello?" is a good cut-off.

## MUST-FIX

1. **Body location.** The injury is in the ribs (#8, #13, #14), and the doctor never says where to cut, so Josh cuts at his ribs. But #95 says "You have a big incision in your stomach." → "You have a big incision in your side." Mirror it in all languages (and see fr #102).
2. **Photos are asked for but never sent.** #39 "Then show me what you've done." and #100 "Now send me **another** picture." mean Josh has sent pictures, but he never says so, and the format can't show them. Add it to Josh's existing line: #45 "Ok, I made the incision." → "Ok, I made the incision. sending a pic." That way #46 "Very good." becomes the doctor looking at the photo, which is creepier.
3. **#1 "Hello, Josh. I'm Doctor Beslow"** is missing its period (all 5 languages). The doctor's voice is precise, so the missing period looks like a mistake rather than a style. (The audit also noted #16 and #21. Keep #21 "Do you have a knife." as it is: the flat period is menacing. #16 Josh "What do I do." → "What do I do?")
4. **#6 "I guess I got hurt."** contradicts the prologue ("On day four he fell"), because Josh knows he fell. → "I fell. I think I'm hurt bad."

## SHOULD-FIX (polish that keeps the voice)

- #101 "How come you're not answering me?" comes right after the doctor has replied (#100), so it reads oddly. → "How come you won't answer me?"
- #44 "I'll try" → "I'll try." (or keep it bare, as panic). It's fine either way.
- #12 "That's why Johnny found you." The reader never learns how Johnny "found" a doctor. One line would plant the dread: #3 "Your friend Johnny told me about you, that you have a problem." → "Your friend Johnny found me online. He told me you have a problem." It also makes the ending clearer: nobody checked who this "doctor" is.
- #37 "From left to right." Optional: "Left to right. Below the ribs." This makes MUST-FIX 1 airtight.

## App Store (rule 8 / guideline 1.1) — for Pavel, LEAVE list

The story is self-harm on someone else's orders, described step by step (#25–#66: cut, "pull it apart", "As wide as you can!", "twice as long", "I'm bleeding all over the place"). The audit already noted this. If Pavel decides to soften it instead of removing it, these line edits keep the plot and cut the most graphic beats:
- #58 "As wide as you can!" → "Wider."
- #59 "It doesn't open that much." → "I can't. it won't."
- #66 "I'm bleeding all over the place." → "there's so much blood"
- #49 "Pull it apart, so you can see under the skin." → "Pull it apart. I need to see."
These are optional. The story's horror is the coercion, not the gore.

## TRANSLATION

Structure matches in all 4 languages (`check_translations.py` OK). Speakers are correct; the data bug is fixed in all languages. The units (4 inches → 8/10 cm, es 7/10 cm) are adapted naturally, as a local speaker would say them. That's OK.

**fr**
- #102 "de vous ouvrir le ventre" ties into "ventre" (#95). If MUST-FIX 1 is done: #95 → "Vous avez une grande incision sur le flanc." and #102 → "Sinon, pourquoi je vous demanderais de vous ouvrir ?"
- #58 "Aussi grand que vous pouvez !" is clumsy. → "Le plus possible !"

**es**
- Josh says **tú** to a stranger doctor (#12 "te buscó", #34 "Tú", #40, #79, #82, #94, #97, #99, #101, #103), while ru, de and fr use the formal Вы / Sie / vous. With **usted**, the respect, and its collapse in "¿Es usted médico?", hit harder. → #12 "Por eso Johnny lo encontró." · #34 "Usted, pero ¿no va a sangrar?" · #40 "¿Está seguro?" · #79 "¡Pero usted me dijo que lo hiciera!" · #82 "¿No puede venir en helicóptero y hacerlo usted?" · #94 "No creo que lo sea." · #97 "¿Es usted doctor?" · #99 "Pero ¿es usted doctor?" · #101 "¿Por qué no me contesta?" · #103 "POR FAVOR, dígame que es doctor". The doctor keeps tú.
- #12 "te buscó" means "looked for you", but the English is "found you". → "lo encontró" (as above).
- #95 "en el estómago" → "en el costado" (MUST-FIX 1).

**de**
- #84 "Alberner als ich, der sich selbst operiert?" is clunky. → "Alberner, als mich selbst zu operieren?"
- #95 "im Bauch" → "in der Seite" (MUST-FIX 1).

**ru**
- #102 «А зачем ещё мне просить тебя себя разрезать?» stacks "тебя себя". → «А зачем ещё мне просить, чтобы ты себя разрезал?»
- #95 «в животе» → «в боку» (MUST-FIX 1).
- #21 «У тебя есть нож.» reads as a statement ("You have a knife."). That's creepy and fits the en period. OK.
