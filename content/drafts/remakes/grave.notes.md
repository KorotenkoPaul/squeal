# Grave — remake as interactive (Rich Samuels, original text kept as the spine)

Genre thriller, fear 4. Reader = **Aaron** (right). Left = **Jenna** (texting from a coffin). Description and prologue unchanged.
Original 99 messages are all kept; the original path is `start → drive → dig → darling`. Paths: 103–117 messages.

## Threat rules (stated before the choices)
- Jenna Marsh died two years ago, in June, at 19. She doesn't know it (or won't accept it). She hears what happens above her grave and can only text: calls don't go through, her battery has said 3% "this whole time". Clue in `start`: "It was so hot out. Everybody was in black" (her own funeral).
- Aaron's number used to be **Nate's** (her boyfriend). Nate's mom still texts the number at night asking him to come home (planted in `start`).
- Nate came when she texted, in the spring, dug at her grave and "got really quiet": the loose fill caved in on him. His car is still in the lot under leaves. The shed sign says KEEP OUT OF OPEN GRAVES. SOIL MAY COLLAPSE (planted before every digging choice).
- Whoever opens the lid lets her out, and she goes with them: "When you get me out, I'm coming home with you" (planted in `start`). Her later promise "if I'm dead, I'll stop texting" is literally true and still a trap.

## Choices map
- **start** (original up to "Dig me up! Save me!")
  - "Fine. I'm driving there." (original) → **drive** (leaf-covered car, shovel, sign, fresh grave, "I'll be dead by then")
    - "Okay, fine. I'll dig." (original) → **dig** (loose dirt, a laced sneaker, "Don't stop. Nate stopped.", walls sliding, the coffin)
      - "Okay, Okay. I'll do it." (original) → END **Our Darling Jenna** (original ending)
      - "No. I'm climbing out before this caves in. Then I'm calling Nate's mom." → END **Wrong Number** (good)
    - "Wait. There's a headstone… I'm reading it first." → **marker** (she died two years ago; Nate dug here in spring; "open it and look, I'll stop")
      - "Okay. I'll open it. So you can see." → END **Take Me With You**
      - "I’m not opening anything. I’m calling Nate’s mom from the car." → END **Wrong Number** (good)
  - "Tell me your full name first…" → **name** (obituary: Jenna Marsh, 19, Northside Cemetery by the tracks, boyfriend Nate Ortiz; Nate missing since April)
    - "I'm going. Somebody has to find Nate." → **for_nate** (his car, the sign, a laced sneaker, soft ground)
      - "I’m not sending his mom a picture of a shoe. I dig till I’m sure it’s him." → END **Loose Soil**
      - "No. I'm sending his mom a picture of this…" → END **Wrong Number** (good)
    - "I'm not going anywhere near that grave." → **home** ("open my lid and I'll stop texting… or I text you every night")
      - "Fine. I'll drive out and open it. Then you stop." → END **Take Me With You**
      - "Text all you want. I'm telling his mom which cemetery." → END **Wrong Number** (good)

## Endings
1. **Our Darling Jenna** — original: he opens the lid; a rotting body; the lid says "Our Darling Jenna". "You're really, really dead."
2. **Loose Soil** — digging for Nate; a jacket sleeve; the wall comes down to his chest; "Now there's two of you down here with me."
3. **Take Me With You** — he opens it knowing; she sees the sky and stops texting. Driving home: the car is cold, dirt on the passenger seat, the seat belt is buckled.
4. **Wrong Number** (good) — he never opens it; Nate is found next to her and buried beside her on Saturday… then "Help me" — "I think you texted the wrong person." (a deliberate refusal; she will keep trying).

No added gore (the rotting body is original). No police clock: police are mentioned only as in the original.
Wallpaper: shared cross, moon, train, phone; endings — darling: candle, flower; loose_soil: rock, hourglass; take_me: car, wind; wrong_number: sms, star.
Place for a voice note later (only with owner's yes): none needed; a video circle could be the flashlight on the lid in `dig`.

## Round 2 (2026-12-19, after critic review 7.5)
- `wrong_number`: new line "The guy read me the stone. Two years, Jenna. You were 19." (twist lands on every route); "Three nights now…" → "Nate’s funeral was Saturday. They put him right next to you." so the final "wrong person" is a deliberate refusal.
- `marker`: added Jenna "He’s on the left. Right next to me."; the dig option replaced by a good exit "I’m not opening anything. I’m calling Nate’s mom from the car." → Wrong Number. Loose Soil now only via `for_nate`.
- `home`: "Is Nate really out there? His mom needs to know." / "Then you can tell her yourself." (no repeat of what `name` said).
- `take_me`: opens with "Took me till almost four. The sides held." (bridges the skipped dig).
- `for_nate`: dig choice gets a motive ("…a picture of a shoe. I dig till I’m sure it’s him."); "Hurry. When it gets light, they’ll make you leave."
- `drive`: "The grass is dead in a square. Like somebody filled it back in." (why nobody noticed).
- New/changed English lines use ’. All 5 languages updated; flattened `messages` rebuilt (117).
