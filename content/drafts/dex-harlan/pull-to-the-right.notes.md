# Pull to the Right — Dex Harlan (thriller, fear 4)

Nora (left) drives home from her bar shift at 1 a.m. on Route 47, a 13-mile state-forest dead zone in rural Pennsylvania (fictional Coyle County; towns Granger and Millbrook). Her brother Cal (right, the reader) is 30 miles away.

## Threat rules (fixed before writing)
- **Who:** a man impersonating police. Gray ex-police sedan bought at auction (spotlight still mounted, cage, rear doors that don't open from inside), a dash light, no front plate. Fake badge ("Deputy Rourke").
- **Where/why there:** he works only the mile 34–47 dead zone. Calls drop there, texts barely get through. A woman disappeared there in March; her car was found at the mile 38 pull-off with the keys in it.
- **What he needs:** the victim has to stop and open the door or window herself. He won't cause a crash scene, and he backs off from witnesses, lights and an alert victim.
- **His edge:** a scanner tuned to county dispatch. He hears whatever 911 sends out, including the real deputy's name (Haines) and how far away he is. So he can turn up as "Deputy Haines".
- **His limits:** he's one man in a car. He runs from real sirens. In the dark woods he can't find a person who doesn't move and has no light.
- **Clocks:** gas (9 miles of range, the Shell is 13 miles away, so the car dies at mile 42), phone battery (11% → 6% → 3% / 2%), and the real deputy's ETA (20 → 8 → 6 minutes).
- **Realism used:** 911's advice (hazards on, drive slowly to a lit place); county dispatch can't see state police units right away; one deputy on the night shift; you can check an officer through dispatch; notifications light up a screen; a house key on the same ring as the car key; an address printed on the license.

## Branch map
- `start` — C1
  - "Don't stop, hazards, head for the Shell" → `drive` — C2
    - "Lock it, lights off, get down" → `knock_d` — C3
      - "It's Haines. Get in his car before your phone dies." → **back_seat: Back Seat** (she opens. The real Haines is still 8 minutes out. Locked in his cage car, turning onto a dirt road.)
      - "Don't open. Hold on, I'm getting dispatch to radio Haines." → **real_badge: Real Badge** (GOOD: he is exposed, smashes at the glass, the real siren arrives, he runs, she is safe)
    - "Run into the trees" → `woods_d` — C3
      - "Drop me your location" → **mile38: Mile 38** (the screen's glow gives her away. Her live location moves back to the mile 38 pull-off and stops.)
      - "Phone face down. Don't move. Don't text." → **house_key: House Key** (she survives the night, but he has her purse, her keys and her address)
  - "Pull over, doors locked, demand a badge" → `stop` — C2
    - "Floor it" → `woods_s` — C3 (same choices as woods_d → mile38 / house_key)
    - "Tell him 911's on and a deputy's coming" → `knock_s` — C3 (same choices as knock_d → back_seat / real_badge)

C1 decides which scene follows: a chase, where he stays faceless, or face to face at the window, where we see the radio and the badge. C2 decides the trap: being found in the locked car versus hiding in the woods. C3 decides life or death. 4 endings, 3 choices on every path.

## Message counts per path (choice replies included)
| Path | Messages |
|---|---|
| start → drive → knock_d → back_seat | 39 |
| start → drive → knock_d → real_badge | 39 |
| start → drive → woods_d → mile38 | 38 |
| start → drive → woods_d → house_key | 39 |
| start → stop → woods_s → mile38 | 39 |
| start → stop → woods_s → house_key | 40 |
| start → stop → knock_s → back_seat | 40 |
| start → stop → knock_s → real_badge | 40 |

`messages` = start → stop → knock_s → real_badge (40).

## Wallpaper
Common: car, road, phone, moon. back_seat: lock · real_badge: star, shards · mile38: compass, tree · house_key: key, house.

## Where a video circle could help (not done, generation is paid)
In the Real Badge ending, a moment like "it cracked": darkness, a flashlight hitting the side window, a crack spreading.

## Revision 1 (2026-12-17, after critic review round 1)
1. `knock_s`: Nora can't tell if "Haines" is the same voice as "Rourke" (spotlight in her face, he talks low).
2. C3 now has a cost both ways: in both knock nodes he says the man is in the trees and she must get in NOW; Nora is at 2% and waiting for dispatch may kill her phone. Open choice reworded.
3. `woods_d` / `woods_s`: the flashlight sweeps "waiting for something to shine back" before C3 (plants the glow rule). `mile38` opens with "📍 Sharing live location".
4. Ending "Hazard Lights" → **Real Badge** (node `real_badge`; hazard-blink mechanic belongs to Tally Ridge). Wallpaper: star, shards.
5. `start`: the March case is now shared local memory ("remember the woman…").
6. `knock_s`: added "driving. hazards on. shaking" between driving off and the car dying.
To stay within 40: battery 11% merged into the gas line; Real Badge ending tightened to 8 messages.
Room note: please don't place this next to Tally Ridge in the NEW row.

## Телефонный приём (REVIEW_RULES правило 2)

Место: mile38. Пины живой геопозиции: две точки (Нора и тот, кто едет рядом) на мини-карте сближаются и сливаются, потом одна пропадает. Телефонное событие, а не описание.

Голос/видео на будущее (платно, только с «да» владельца): короткий видеокружок с заднего сиденья в mile38 (см. раздел про видеокружок выше).
