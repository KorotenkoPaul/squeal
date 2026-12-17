# Sublet — notes (Mara Quinn)

Reader: **Dana** (right), who rents the apartment and is in Seattle for the summer, two hours behind. Left: **Priya**, a line cook on late shifts who is subletting it (not a nurse or bartender: Call Light already has both). They are near-strangers who met once to hand over the keys. Not relatives, no car, no CO, no husband.
Setting: second-floor apartment in an old Logan Square three-flat, Chicago, around 1 a.m. in August. The landlord, Ostrowski, lives on the first floor. The Kowalskis and their little daughter live on the third floor.

## Threat rules (decided before writing)
- **Who:** Glen Harker, the tenant before Dana. He supposedly skipped out on rent and left his furniture behind. In fact he never left. He lives in the building's dead space: an old dumbwaiter shaft that runs from the basement past every floor, and the basement itself. Nothing supernatural.
- **His door:** a knee-high hatch in the bedroom closet, hidden behind Dana's hanging shoe rack. It is hooked from his side.
- **He comes in only when the occupant is asleep.** For two years he has turned off the lamp Dana falls asleep under, used her green apple shampoo and worn her hoodie. He never harmed her while she slept. He has never let anyone awake see him.
- **He hears everything said in the bedroom.** Sound carries through the shaft (Dana heard the Kowalskis' cartoons through it). That is why Priya texts and never calls, and why Dana makes the 911 call from Seattle.
- **He controls the power.** The breakers are in the basement.
- **He has keys.** The locks were never changed after "Glen left", so he can come through the back door.
- **Anyone who finds out about him disappears.** Last summer's subletter, Kayla, asked about noises in the walls and was gone two days later. Her last text: "all good! heading out early. keep the deposit." She never answered again.
- Consequences: playing asleep works only if he doesn't know you know. Once he has seen you, or you have seen him, you have to get out. Police called early pay off if he is caught inside.

All of these are revealed in `start`, `wait`, `open` and `blocked` **before** the choices that depend on them.

## Branch map
- **start** (C1): the hook, the green apple smell at the finger hole, the sound rule, the lamp ("figured I did it half asleep"; Priya's went off too), the hoodie gone since March, Kayla's text, Glen. Priya reacts between clues.
  - "Don't touch it… I'm calling the Chicago police." → **wait**
  - "Open it. We need something real to tell the police." → **open**
- **wait** (C2): Dana calls 911, the car "could be an hour". The power goes out (breakers in the basement), the hook clicks.
  - "Lie down. Pretend you're asleep…" → **sleep**
  - "Phone light on that door… Show him you're awake." → **watch**
- **open** (C2): the shaft. On the shelf: Dana's shampoo, a toothbrush, Dana's hoodie, mail for Glen Harker. A light below goes out ("he saw my light"), and the rungs creak.
  - "Shut it, hook it, push the dresser against it…" → **blocked**
  - "Leave it… go out the front. Now." → **stairs**
- **sleep** (C3): phone under the blanket, brightness down; few texts. He sits on the bed, then showers with Dana's shampoo. The front door is past the bathroom.
  - "Don't move… He always has." → END **Sleep Tight**
  - "Go now, while the water's running…" → END **Leave the Light On**
- **watch** (C3): fingers in the light, then the hatch closes. "he saw me. I saw him." Back door → porch → alley; the front stairs pass the basement door.
  - "Stay. Keep the light on that door…" → END **Keep the Deposit**
  - "Go. Out the back… Walgreens on Milwaukee." → END **Upstairs**
- **blocked** (C3): the dresser moves, power out, "he's down there" → no, a key in the back door. The front stairs pass the basement door (the cost of running).
  - "Shove the bed against the bedroom door and hold it. The cops are on their way." → END **Keep the Deposit** (he has keys and the hatch)
  - "Go out the front, past the basement… Walgreens." → END **Upstairs**
- **stairs** (C3): dark front stairs, the basement door wide open, out on the sidewalk; the bedroom lamp goes off.
  - "Stay under the light…" → END **Leave the Light On**
  - "Walk to the Walgreens…" → END **Upstairs**

**Basement door:** on the front stairwell (one place only; `watch`, `blocked`, `stairs`).

## Endings
1. **Upstairs** (good): Priya is safe at the Walgreens. In the shaft the police find Dana's things, mail for Glen and Kayla Brandt's purple suitcase. Glen is gone. Final chill: the shaft has another little door, in the Kowalskis' daughter's closet, "hooked shut. from the other side."
2. **Leave the Light On** (good-ish): the police catch him sitting on Dana's bed, wearing her hoodie. He says he lives there and that Dana knows: "you always leave the lamp on for him."
3. **Sleep Tight** (survives, he isn't exposed): he showers, comes back and sits, then leaves. The police find the hatch nailed shut from the shaft side and think she made him up. "he sat on that bed for 41 minutes… you slept there two years."
4. **Keep the Deposit** (bad): he comes in the back door, she kills her flashlight, then he is right behind her (green apple). Her bed is made and her suitcase gone. Her phone sends Kayla's exact last text.

## Per-path message counts (choice taps included)
| Path | Ending | Msgs |
|---|---|---|
| wait → sleep → stay | Sleep Tight | 37 |
| wait → sleep → go | Leave the Light On | 38 |
| wait → watch → stay | Keep the Deposit | 38 |
| wait → watch → go | Upstairs | 38 |
| open → blocked → bed | Keep the Deposit | 40 |
| open → blocked → front | Upstairs | 40 |
| open → stairs → stay | Leave the Light On | 40 |
| open → stairs → walk | Upstairs | 40 |

`messages` = the longest path (40). Doodles: common `door key house moon`; sleep_tight `bath clock`; lamp `lamp lock`; deposit `sms dollar`; upstairs `stairs suitcase pill`.
A video note could work in **watch** ("fingers"): the phone light on the hatch as it opens an inch. Not used (it would be paid generation).

## Revision log
- 2026-12-17, round 1 fixes (critic review): (1) `sleep` phone under the blanket, brightness down; fewer texts while he's in the room; `sleep_tight` down to 3 texts during the 41 min. (2) `start` clues split by Priya's reactions; "I figured I did it half asleep". (3) hoodie planted in `start`; Dana's "that's mine" cut from `open`. (4) battery percentages cut everywhere; `deposit` opens with "back door. he's inside" / "flashlight off. he'd see it". (5) Priya is now a line cook ("work whites", prologue updated). (6) `blocked` C3: pretend-sleep replaced by "shove the bed against the bedroom door and hold it"; front route costs passing the basement door. (7) basement door is on the front stairwell everywhere. (8) `sleep_tight`: "nailed shut from the shaft side. they think I made him up". (9) time markers: "it's been 40 min" in `lamp` and `deposit`, "it's been 20 min" in `upstairs`. (10) "keep the deposit" kept. To fit 40: Dana's first two replies merged, `upstairs` walk lines merged, "light's on it" and "he's in the room" lines cut.

## Телефонный приём (REVIEW_RULES правило 2)

Место: deposit #8. Сообщение «keep the deposit» набирается, стирается и набирается заново (индикатор ввода, буквы исчезают, возвращаются другими словами) — видно, как человек колеблется.

Голос/видео на будущее (платно, только с «да» владельца): голосовое Прии в deposit #8 с дрожащим голосом (необязательно).
