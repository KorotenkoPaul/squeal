# Do Not Disturb — Dex Harlan (thriller, fear 4)

Amara Okafor (left) is on the 11th floor of the Hollis Grand, a fictional downtown Atlanta hotel, after a sales conference's closing party. At 1:52 a.m. she means to text the hotel's "Text us 24/7" number from her key card sleeve, mistypes it in the dark, and reaches Owen (right, the reader): a stranger in bed in Columbus, Ohio.

## Threat rules (fixed before writing)
- **Who:** a man in a gray quarter-zip. He saw her name on her conference badge at the bar and rode the elevator up with her at 1 a.m. He always moves by the stairs: no cameras in the stairwells or corridors, only in the elevators and lobby.
- **His keys:** at 11:58, while she was still at the bar, the evening clerk made him a key ("lost it", same name). He went in and cut the room phone cord behind the nightstand, so the room phone is dead (start). At 1:31 he told the lone night clerk he was her husband, said she'd fallen asleep with the bar on, and got a second key. The log is shown in Two Keys.
- **What stops him:** a guest key can't open the deadbolt. But the deadbolt only turns with the door shut. The swing bar can be flipped from outside with a loop of string (a real weakness).
- **What he avoids:** witnesses. In `bath` he tries the bathroom handle, then leaves with her bag when the elevator dings and voices come into the hall. In a crowd he does nothing openly.
- **His method:** tricks that get her out of the room or alone. At 1:10, a fake "front desk" note under her door ("card declined, please come down"); not a call, since the room phone is dead. Then he pulls the fire alarm. Only if she stays in (stay routes) does he escalate and light a laundry cart by the ice machine for real smoke. On the crowd routes there's no fire: it's a false alarm, reset after about 10 minutes, like Thursday's (planted in `crowd_*`).
- **Building facts used:** stair doors lock from the stairwell side (on Thursday she got stuck and had to walk down to floor 5). During a fire alarm they unlock (fail-safe), and they relock when the alarm is reset. Elevators are recalled, so everyone takes the stairs.
- **Why she texts and doesn't call:** she whispered the address to 911 and they're sending a car, but she couldn't stay on the line because he's in the gap and would hear her. The room phone is dead. Security: one clerk on nights, and the only security guard is in the garage on another call.
- **What the reader can do:** call the hotel (which gives the "husband" reveal) and give the desk his name, Owen, to pass on to the police. Real police will say it, and the man can't know it. (This is a name-based check, not the real vs. fake badge check from Pull to the Right.)
- **Clocks:** the string lifting the bar (start), then the alarm and smoke (C2/C3), with police and fire on the way (they arrive around 15 minutes after the 911 call, in Two Keys).

## Branch map (round 2)
- `start` (14): his fingers are in the gap, the room phone is dead, he knows her name from her badge, the deadbolt needs the door shut, a string on the bar. C1
  - "Shove it shut on his fingers. Then the deadbolt." → `shut` (a shoving match, he yells, the door shuts; the key goes green again and the deadbolt holds; he leaves by the stairwell; fire alarm). C2
  - "Leave the door. Lock yourself in the bathroom." → `bath` (the bar flips; he goes through her bag, tries the bathroom handle, then leaves with the bag when the elevator dings; fire alarm). C2
- C2 (same in both): "Stay in" → `stay_s` / `stay_b`, or "Go with the crowd" → `crowd_s` / `crowd_b`
- `stay_*`: real smoke ("the alarm didn't get you out, so he made it real"), the 1:10 note. In `stay_b` the room door beeps and someone comes in silently. C3
  - "Only open for a voice that says my name" → **two_keys: Two Keys** (GOOD. Police: "Owen from Columbus sent us", since Owen gave the desk his name. The cops passed a man at her door ("my wife's in there") and sent him downstairs: this explains the silent visitor in `stay_b` and works for `stay_s` too. Key log 1:31 and 11:58, same name, "lost it". The phone cord was cut. Last beat: she was at the bar at 11:58.)
  - "Go now, low under the smoke" → **mr_okafor: Mr. Okafor** (unchanged)
- `crowd_*`: the stair doors are unlocked by the alarm; Thursday's was a false alarm reset in about 10 min, and the doors locked again. He's on the 8 landing and she's on 9. C3
  - "Back up to 11" → **re_entry: Re-Entry** (she can't get past the crowd coming down, waits on the 10 landing, the alarm stops, 11 and 10 are locked, and a gray sleeve comes up the rail)
  - "Walk right past him" → **wrong_number: Wrong Number** (she's safe with the police and keeps her phone. The hotel calls Owen: only breathing. The clerk is outside, the desk is empty, and the last call that came in on that phone was Owen's. Not "texts from the victim's phone".)

## Message counts per path (choice taps included)
`shut` paths have 38 and `bath` paths have 39 (start 14, tap, C2 node 8/9, tap, C3 node 5, tap, ending 8). `messages` = start → bath → stay_b → two_keys (39, the longest).

## Round 2 changes (review 6.5)
Every numbered fix from the review is applied (1–10). The fire alarm and the name "Okafor" are kept (11–12). Doodles are unchanged.

## Wallpaper
Common: door, keyhole, suitcase, clock. two_keys: key, receipt (the key log) · mr_okafor: ring · re_entry: stairs · wrong_number: sms, phone.

## Variety check
Enclosed urban setting (a hotel), no car, road or forest. The reader is a wrong-number stranger, not a sibling. No fake cop: the real police are the safe option, verified by a name only they would have.

## Where a video circle could help (not done, generation is paid)
The start: a phone held low in the dark, fingers in a 3-inch gap above the swing bar, a string loop slowly lifting the bar.

## Телефонный приём (REVIEW_RULES правило 2)

Место: start #1. Индикатор «печатает…» у Овена появляется, пропадает, появляется снова и обрывается без сообщения; Амара видит пустой чат.

Голос/видео на будущее (платно, только с «да» владельца): видеокружок из коридора отеля в start #1 (см. раздел про видеокружок выше).
