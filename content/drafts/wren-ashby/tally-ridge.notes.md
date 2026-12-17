# Tally Ridge — notes (Wren Ashby)

Maggie (left) is stranded on Tally Ridge Road, WV, before dawn. Theo (right, reader) is her **cousin**, far away; he relays Gran's words from her landline, because Maggie has one bar (calls won't connect, texts barely go through).

## The Tallyman: rules
1. **He counts by touch.** He lays his hand on every post, plank, blink and lock and says its number. *What he counts is his.* A door lock he counts pops open for him. A person he touches and numbers is taken. They don't die: they walk the ridge with him, counting.
2. **He has to count everything in his path before he can move on.** Hazard lights, spilled beans, a jar of quarters can hold him in place. (Gran's bedtime habit was to throw beans on the porch, "something for the tallyman to count".)
3. **He can't cross running water**, because "you can't count water, it never holds still". He *can* cross anything countable that spans it, like the 44-plank wooden bridge.
4. **He leaves the ridge at first light.** If he's interrupted before he finishes a count, he remembers the number and comes back to finish it.
- Gran has kept a book since 1950 with 41 names. In "Gran's Turn" she trades herself as the 42nd so he leaves Maggie alone.

## Branch map
- **start** (car dead, he's counting the hazards, battery dying)
  - "Go now, run for Gran's" → **run**
  - "Stay in the car, make the hazards last" → **wait**
- **run** (at the plank bridge, "forty-four" planks)
  - "Cross the bridge" → **bridge**
  - "Wade across the creek" → **creek**
- **wait** (hazards die; he's counting the car)
  - "Get down on the floor" → **car**
  - "Run for the creek now" → **creek**
- **bridge** (inside Gran's house; Gran wants to go out to him) — choice 3
  - "Let her go" → **gran** (ending: *Gran's Turn*)
  - "Throw the beans yourself" → **count** (ending: *Something to Count*)
- **creek** (on a gravel bar in the middle of the creek; he heads for the bridge) — choice 3
  - "Stay on the gravel bar till sunrise" → **water** (ending: *Running Water*, the good one)
  - "Run for Gran's house" → **gran** (ending: *Gran's Turn*)
- **car** (he's counting the windows and locks) — choice 3
  - "Dump the quarters out the window" → **count** (ending: *Something to Count*)
  - "Get out the other door and run" → **counted** (ending: *Counted In*)

Endings: Running Water (Maggie safe), Something to Count (Maggie survives, but he'll be back tonight to finish), Gran's Turn (Maggie lives, Gran is taken), Counted In (Maggie is taken and her phone keeps counting).

## Message counts per path (node messages + 3 choices)
7 paths: 37 + 3 = 40; start>wait>car>counted: 36 + 3 = 39. (start 12, run/wait 7, bridge/creek/car 7, endings 11 except Counted In 10). `messages` = start>run>bridge>gran flattened, choice taps included (40).
start>run>bridge>gran, start>run>bridge>count, start>run>creek>water, start>run>creek>gran,
start>wait>car>count, start>wait>car>counted, start>wait>creek>water, start>wait>creek>gran.

## Wallpaper
Shared: road, car, moon, tree. water: drop, rock · counted: lock, nostar · count: dollar, hourglass · gran: book, lamp.

## Where a video message would add to a scene (not done; needs owner's OK)
"creek": a dark bank, a hand pulled back out of the water. "car": a palm pressing on the window above her.

## Revision 1 (2026-12-17, after critic's review round 1)
1. Heroine renamed Nora -> **Maggie** (Nora is in Pull to the Right; Maggie not used in stories/en or drafts). Theo is now her cousin (prologue).
2. Lock rule planted in `start` (Theo relaying Gran: "locks too. he counts a lock, it opens for him"). Gran's reason is concrete on every route: `bridge` msgs 4–5 (he counted this house years ago, the doors are his; "somebody's going out to him tonight and it ain't gonna be you"), `gran` msgs 0–1 (her locks are his; beans only buy a night, he'd be back for Maggie every night after).
3. The book (1950, forty-one names) moved into `start`; `wait` now says the forty-one walk the ridge with him.
4. `start`: Theo asks why not call Gran; "one bar. calls won't go through, texts barely. YOU call her".
5. Running Water: Gran says leave the car, he counted it, it's his now; that night Maggie sees her hazards come on up on the ridge (rule: what he counts is his; he's back after dark).
6. `bridge`: Gran carries one bean jar out unopened (no more "all the jars").
7. Something to Count: number "like a bookmark"; Theo: "Gran told me. when he stops a count he comes back for the rest" -> he finishes tonight, and after the last one the next thing to count is Maggie. Works for beans (bridge) and quarters (car). Gran is placed beside Maggie on the bridge route via the choice text ("both of you at the glass").
8. `creek` opens with "running" / Theo "Maggie?" on both routes.
