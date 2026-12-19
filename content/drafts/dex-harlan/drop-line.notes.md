# Drop Line: notes (Dex Harlan), draft 2, 2026-12-19

**Pitch.** A dawn flight at Ardell County Balloon Days, Kansas (all names invented). Rowan, the pilot of Corvane Balloon Rides, is 250 ft over wheat stubble with two passengers, the Gundersons, when a barefoot woman runs out of a farm shed waving at the balloon and screaming for the sheriff. A man comes out after her, then gets in his truck. A balloon can't steer and can't stop: it goes up or down and the wind decides. The man has read the company name and Rowan's cell number off the envelope, 8 ft tall.

- **Left (hero):** Rowan, balloon pilot, 11 years flying. She gives every rule herself. From `descend` / `overhead` on, **Mrs Gunderson types for her** ("Rowan's flying with both hands, so I'm typing what she says"), so the danger texts are Rowan's words, Mrs G's thumbs.
- **Right (reader):** **Otis, a spectator / amateur photographer** on the gravel road a mile south with a long lens, who texted the number painted on the balloon to offer his photos. He calls 911 and relays; dispatch tells him to stay in his car.
- **The runner (draft 2):** Vera, a **crop-insurance adjuster** (Plainsway Crop, invented). She drove out at 6:30 to walk a hail claim; nobody answered at the house, so she looked in the shed: the owner's car under a tarp, his suitcase still on the back seat. Dispatch: the owner "went to his sister's in Wichita in the spring, nobody's supposed to be living out there". The man living there took her phone, keys and boots; she got out the back. She is not his wife or partner, and there is no domestic history.
- **Why he keeps coming with witnesses overhead:** all the witnesses saw is a man chasing a woman across a field. Only she saw the shed (`overhead` #4). If he has her before the deputy does, it's his word ("caught her going through my sheds, I'm holding her for the sheriff", `landed`) against an empty field.
- **Why texting:** burner every 20 seconds, she needs her hands and ears; "not even supposed to have this on up here" (start). Then Mrs G types. The crew is on the radio, 3 miles back.
- **Fear 3.** No guns, no on-screen violence. The old man's fate is only a car and a suitcase.
- **Clock:** the deputy, coming from town to the east (20 → 18 / 17 → 12 minutes), and a truck that beats a balloon to any field.

## Threat rules (all stated before the choice that uses them)
1. **Steering by height** (start #4): low wind north at 4 mph, wind at 1500 ft east at 15. You can't stop or turn back. **It answers the burner 15 seconds late** (start #4).
2. **Landing and the line** (start #5): a 50 ft line lets someone on the ground walk the balloon down; the pilot holds it "just barely light" (`shout`).
3. **Weight** (start #5): take the weight out of a hot balloon and it jumps. Heavy balloons climb slowly and run hot (`descend`, `touch`); venting low and heavy isn't a descent, it's a fall (`dead_weight`).
4. **The truck** (start #13): he can drive the section roads faster than she flies. The creek is dry, he drives through it (`touch`).
5. **Quiet** (start #7): between burns, you can hear the ground and the ground can hear you.
6. **What he knows:** CORVANE and her number (start #12). **What he wants:** the only person who saw the shed, and then whoever she told.
7. **Where help is:** the deputy is coming from the east (start #11), so the high east wind carries them toward him (`touch_and_go`).

## Branch map (3 choices on every path; 38 to 40 messages including taps)
Same shape as draft 1: start → descend (touch → Touch and Go / Dead Weight; landed → Dead Weight / Weight Off) or overhead (shout → Touch and Go / Drop Line; pace → Drop Line / Weight Off).

## Endings
- **Touch and Go** (good): full burn into the east wind, toward the deputy; his truck turns back west. Vera says what she saw (car, suitcase, "he never got to Wichita"). Chill: Rowan knows his face now; he crews at Balloon Days every year and knows her trailer, which has her address on the registration.
- **Dead Weight:** he gets to the rail before they're light, rides it up, climbs in, reaches for the burner. Silence.
- **Weight Off:** everyone out at once, burner off; the balloon leaps, he falls 20 ft. Vera tells everyone what's in the shed so she isn't the only one who knows. The empty balloon drifts east, pilot light lit. Chill: he reads Rowan's number off the side; he's not looking at Vera anymore, he's looking at her.
- **Drop Line:** he grabs the line above Vera's hands and hauls them down faster than the burner can answer. "Cut it!" Silence. Knife's in the crew bag, and Vera is still on the line. Last beat: he has Vera by the wrist and the rail in his other hand, and he's looking at the phone in Mrs G's hand.

## Phone tricks (5 in total; at least 1 on every path)
- `start`: **missed call** from Otis. `touch`: **knock** ×2. `landed`: **knock** ×1. `dead_weight`: **silence** 8 s. `drop_line`: **silence** 4 s.

## Wallpaper
Shared: balloon, camera, wind. Touch and Go: suitcase, wineglass. Dead Weight: people, nostar. Weight Off: bandage, sms. Drop Line: phone, house.

## Draft 2 changes (round-1 review)
- Threat reshaped: witness, not wife. Dispatch no longer leaks a file or a name; Rowan never shouts a name. The name "Vera" appears only once she's in the basket or has spoken to them (endings).
- Physics: 15-second burner lag planted and used (Drop Line); "if I vent with 5 in here we don't land, we drop"; gravel/rule-4 contradiction replaced by "east is where the deputy's coming from"; "just barely light" on the line; burner off when everyone bails; empty balloon danger named.
- Mrs G types from the first danger node on; `shout` options merged into one message.
- Otis no longer reads a plate from a mile; dispatch tells him to stay in his car. Weight Off's "lights on 14" replaced by the crew truck at the gate, deputy still coming (no number, fits both routes).
- Dry creek (`touch`), route-neutral `dead_weight` #1, crew radio, the FCC line, "the state highway" instead of Highway 9.
- Names checked with grep (Rowan, Otis, Vera, Hagen, Gunderson, Corvane, Ardell, Plainsway): none in content/stories/en or on rule 12's list.
- `python3 web/build.py --check content/drafts/dex-harlan/drop-line.json` is clean.

## Accept fixes (2026-12-19)
- Company name: **Bluestem → Corvane** (a real word and likely a real company name; Corvane is invented, grep: unused in the catalog). CORVANE on the envelope.
- Weight Off, last message: nobody can read a phone number off a balloon at 1500 ft, so he "watched it go up, reading it off the side" (he read it while it was still low).
