# Pin Deck — notes (Dex Harlan), draft 2, 2026-12-19 (round-1 fixes applied)

**Pitch:** It's Thursday league night at Ruckle Lanes, a 24-lane bowling alley off Highway 30 in central Nebraska. An ugly green house ball pops a plug inside the pinsetter behind lane 12, and the mechanic finds a taped bag of pills in his pit. The man who loaded the ball saw his teammate grab it by mistake. He's at the front desk now, and the desk girl is pointing at the machine door. A deputy is 14 minutes away.

- **Left (hero):** Tobin Petrak, 31. He's been the pinsetter mechanic at Ruckle Lanes for six years. Male hero, for variety: Dex's last six heroes were women.
- **Right (reader):** Delia, the **night-shift tech on the pinsetter company's support line** (Vandermolen Pinsetters, Wisconsin). This reader role is new. She has helped Tobin fix his machines by text for years. Everything she knows comes from that work: the breaker-panel photo he sent her in March, and how the machines work. She calls the county from Wisconsin. Dispatch gives her the deputy's ETA, so the times come from a real source.
- **Why texting, in every node:** behind the pins, 24 machines run at roughly 100 dB and Tobin wears earmuffs. Delia's call in `start` goes unanswered, and that missed call is the phone trick that explains why they text. In `quiet` the machines are off, so the reason becomes that Kroll is a few machines away and would hear him. In the endings Tobin is out front or safe, and he's just reporting what happened.
- **Villain:** Duane Kroll, a league bowler. His name is stitched on his shirt, DUANE on the front and KROLL on the back, and that's how Tobin knows it. He knows Tobin's name because Nadine, at the desk, said it.

## Threat rules (all stated before the choice that uses them)
1. Now and then (every few weeks) Kroll leaves a loaded green house ball on the rack on a Thursday night, and somebody takes it home on Friday morning. Four green balls have walked out on Friday mornings since January (every few weeks), and Delia works out what that means (`start`).
2. The machine walkway has a single door, at the lane-24 end, with a keypad. Nadine lets bowlers in when they drop their keys down a lane (`start`). So Tobin is cornered at the far end, and Kroll gets in without forcing anything.
3. The noise is cover for both men: neither can hear the other (`hide`).
4. The breaker panel by machine 1 kills all 24 machines at once. Every lane stops, the whole alley turns around and looks at the pins, and the walkway goes silent (`returned`, `hide`, before C2).
5. Tobin can hide in the parts cage by machine 3 (chain link, shelves of belts and springs). It backs up on lane 3: if he hits the stop on 3 he can go out over the pit and crawl down the lane, in full view of the open bowlers on lanes 1–6. The front 40 feet of a lane are oiled (`hide`, `deck`).
6. The deputy is coming in on Highway 30 (`start`), and that's why Kroll's truck runs straight into him in *Strike*.

## Branch map
Every path has 3 choices and runs **35–36 messages counting the taps** (the build counts 36 for each), so there's room left under 40.
- **start** (C1). Tobin has the bag, and Kroll is at the desk.
  - "Send it back up to him" leads to **returned**. Motive: if Kroll has the bag, he has no reason to come back. Cost: the torn tape tells Kroll the bag was out, and the proof is gone.
  - "Keep it, hide" leads to **hide**. Motive: it's the only proof. Cost: now Kroll has to come looking.
- **returned** (C2). Kroll got the ball, saw the torn tape, and came in anyway.
  - "Meet him, bluff" leads to **bluff**.
  - "Kill all 24" leads to **quiet**.
- **hide** (C2). Kroll is working down the walkway with a flashlight, machine by machine.
  - "Parts cage" leads to **deck** (node id kept).
  - "Kill all 24" leads to **quiet**.
- **bluff** (C3). Kroll offers $200 and a weekly job sending the green ball up.
  - "Take it" ends in **Same Time Next Week**.
  - "Tell him the deputy's coming" ends in **Gutter**.
- **deck** (C3). Tobin is behind the bottom shelf in the parts cage; Kroll is crouched behind machine 4, and the cage door hangs open.
  - "Crawl out in front of everyone" ends in **Strike**.
  - "Don't move" ends in **Gutter**.
- **quiet** (C3, shared). The alley has gone silent, Kroll is tapping the machines as he comes, and Nadine is coming to reset.
  - "Yell CALL THE SHERIFF" ends in **Strike**.
  - "Stay silent" ends in **Machines Down**.

## Endings (4; each shared ending was written to read right from every route that reaches it)
1. **Strike** (good). Tobin goes public. On the deck route he crawls out; on the quiet route he yells. Both are covered by "whole alley's looking down the lanes at me." Kroll runs out onto Highway 30 straight into the deputy. The chill: the deputy wants Tobin at work on Friday as usual, to hand the green ball to whoever comes for it. That follows from rule 1: the pickup man is still out there.
2. **Gutter** (bad). Tobin is cut off mid-word, followed by a silence. Kroll walks out the front wiping his hands, and Nadine is in the back calling Tobin's name. Violence is only implied. It works from both *bluff*, where Tobin threatened him, and *deck*, where Tobin waited.
3. **Same Time Next Week** (twist). Tobin took the money. Kroll walks out with the ball, and it's Tobin's word against his. Then "some guy" leaves a green ball at the desk for Tobin, which means the network is already using him.
4. **Machines Down** (mixed). Tobin stays silent and Kroll walks out with Nadine. Tobin is safe and Kroll is gone. The chill: Kroll asked Nadine which car is Tobin's. It works with the bag either in Kroll's ball or in Tobin's pocket, because the ending never says where the bag is.

## Phone tricks (3 in total; every path has at least 1)
- `start`: Delia calls, nobody answers, and the "No answer" line appears. This happens on every path and explains why they text.
- `quiet`: a knock ×2 as Kroll raps the machines one at a time with the flashlight.
- *Gutter*: an 8-second silence after "he".

## Self-check vs avoid-list and the critics' lessons
- Not robbery, a con, theft, weather or nature, workplace safety fraud, an apartment stalker, fake police (the deputy is real and is never faked), guns at an event (no gun appears at all), transit, containers, aerial work, kidnapping, an escape room, or anything domestic. No compactor or crushing machine is used as a clock: the parts cage is a place to hide and the lane is the way out, and no machine ever hurts anyone. No fire alarm. No text-to-911 that bounces. The reader doesn't watch cameras. Nobody hides in a truck bed.
- New ground: bowling alleys, pinsetters, and drugs hidden in a house ball. New reader role: equipment-maker support tech.
- Invented names: Ruckle Lanes, Vandermolen Pinsetters, Tobin Petrak, Delia, Duane Kroll, Nadine. I grepped them against content/stories/en and none of them appear. Highway 30 and central Nebraska are only the region.
- Clock: the deputy is 14 → 11 → 8 → 6 → 2 minutes out, in the same order on every route.
- Counts: 24 machines, about 90 people, lanes 1–6 open bowling, the front 40 feet oiled. The numbers match everywhere they appear.
- Every outcome comes from a reader choice. Each option has its own reason and its own cost.
- No children, nothing sexual, no romance with the reader. Fear 3: the violence is off-screen.
- Room under 40: 36 at most, so each path can take 3–4 fixes.

## Ideas for later (paid, needs Pavel's "yes")
- A video circle of the pinsetter walkway from Tobin's hand: a dim aisle, machines slamming, and a flashlight beam far down the row.

## Revision 2 (2026-12-19, after critic round 1)
- **Sensitivity (Lewiston 2023 echo):** setting stays central Nebraska; the prologue sets it in **April** (last month of men's league). **No firearm anywhere** (grepped: no gun/shot/rifle/pistol/weapon/armed/scream/hid). Kroll is armed only with a spare pin he takes off the shelf by 24 ("carrying it by the neck") and Nadine's flashlight. The danger is always one-on-one in the machine walkway: the crowd is never threatened, never hides, never screams; out front people just stare at stopped machines or at Tobin's end of the lane. In `deck` the couples on lane 3 have left for the desk, so *Gutter* from `deck` happens out of every bowler's sight (Kroll pulls him back into the pit; Nadine later finds his earmuffs there). The App Store thread should still sign off on the pin-deck hiding image before acceptance.
- Clocks: 14 (`start`) → 11 (`returned`/`hide`) → 6 (`bluff`, `deck`) / 8 (`quiet`) → *Gutter*: "it's been five minutes" → "pulling into the lot"; *Machines Down*: 2; *Strike*: Delia relays dispatch (deputy coming in on 30 from the east, Nadine sees a black pickup tear out headed east, deputy meets him "a few miles out").
- Count clash fixed: "4 since January… always on a friday morning", Delia "every few weeks", Kroll "now and then… same money every time".
- `bluff`: everything is yelled ear to ear over the machines; Tobin types "behind the machine" while pretending to clear the lift on 12. `bluff`→*Gutter* motive: Kroll tells Nadine Tobin "slipped in a pit and he'd go get help", then walks out.
- Sightlines: "nadine's pointing down at my end"; "he put his thumb in the hole and stopped". Plug popped (not split). "boots past the pit", "crawl through under the table". Nadine's flashlight → "her phone light" in *Gutter*. `returned` 7 names the cost of meeting him ("he saw that tape"). `quiet`: "phone's on silent"; *Machines Down*: "'tobin'll reset, come on hon'".
- `deck` now shows the tell (3 is the only machine not running) and the "Don't move" option has its own reason (the pins rattle; six minutes).
- *Strike* chill replaced: the deputy asks who opens Friday mornings. It's Nadine, who let Kroll back there tonight with her flashlight, and she's walking over with two coffees. Works after a public arrest.
- Counts now 36–37 messages per path (≤40). Phone tricks unchanged: missed call (all paths), knock ×2, silence 8.

## Revision 3 (2026-12-19, acceptance fixes)
- **Hiding place changed (rule 8, Lewiston image):** nobody lies on a pin deck any more. In `hide` Tobin offers the **parts cage** by machine 3 (chain link, shelves of belts and springs; it backs up on lane 3). In `deck` (id kept) he's on the floor behind the bottom shelf; the tell is the cage door he couldn't latch from inside; the way out is still the stop on 3, over the pit and a crawl down the lane in front of everyone. "Don't move" now has its own reason: the shelf rattles. The lane-3 couples went up to the bar between games, so *Gutter* from `deck` stays out of sight.
- `returned` 1 now sets up the tape: "bag's back in the hole. taped the plug back over it. ball's on the lift", so "he saw that tape" in `returned` 7 pays off.
- Counts unchanged: 36–37 messages per path. Phone tricks unchanged.
