# Sit Pretty: notes (Mara Quinn, draft 1, 2026-12-19)

**Premise.** A Tuesday morning in late October in Meridian, Idaho (the 24th: Calvin had the dog "till the 12th", twelve days ago). Tessa Whitlow, a one-woman mobile groomer, is grooming "Nugget", the corgi mix she has done every other Tuesday since June in front of a blue house on Thistle Court (invented). Glenda Pauley, 68, makes her keep the side door open and watches every groom from the porch steps. Today Tessa finds a phone number written inside a red harness. It belongs to Calvin Ostby, who rehomed his dog Tater twelve days ago. Putting her notes next to his, they both see the pattern: since Glenda's Nugget "died in May" there have been five Nuggets. Glenda tests each against the dead dog (white sock on the left, sits pretty, comes to the name), "fixes" what she can, and lets the rest "go home" on a dirt turnout on Dobbins Road (invented), where the pavement quits past a gravel pit.

- Genre: horror (quiet, psychological). Fear 2. Interactive, 1 part, 3 choices on every path, 4 endings. Every path is 36 messages (choice taps included). `python3 web/build.py --check` is clean.
- **Not** family, partner or home, and the threat isn't someone close to the hero. Glenda is a client. No supernatural element, no presence, no double of the hero. The horror is a pattern the hero explained away for five months and the reader adds up first (`start` #5 → #6: "that's not one dog. That's four. Tater makes five.").
- **Left:** Tessa, early 30s, writes lowercase, practical, sweet with the dog.
- **Right (reader):** **Calvin Ostby, the dog's previous owner, who rehomed him to Glenda twelve days ago** (his new lease doesn't allow pets). This reader role is new. **What he knows and how he knows it:** the dog's real traits (notched left ear, white sock on the RIGHT front, sits up for "say please", comes only to "Tater"), and the handover (Glenda asked which paw was white, said Nugget's was the left, said he died in May, paid $300 for a free dog). The microchip is still in his name because Glenda never did the transfer. The prologue says he wrote his number in the harness.
- **Why texting:** Glenda sits ten feet from the open side door and "would hear every word" (`start` #10, after Calvin's **missed call**). In every later node she is right there: in the van door (`stall`), at the side door (`ask`), with her hand out for the leash (`truth`), in the driver's seat beside Tessa (`ride`). Calvin isn't driving: his roommate Bodie is (`start` #12).

## Author's truth (shown through events)
1. Glenda's real Nugget didn't die in May. He went deaf in the spring and stopped coming when she called, and she "let him go home" too. Only *Gone Home* says this, through Vonnie.
2. Since June she has found look-alikes (corgi mixes from free-to-good-home listings), put them in Nugget's red collar and booked the groomer to "make him right". The tests are the sock, "sit pretty", and coming to "Nugget".
3. A dog that fails goes "home": she drives it out to the Dobbins Road turnout and opens the door ("this is where they run"). She believes it. She invites the groomer along ("Vonnie came once. she cried").
4. Glenda never uses force. She is calm, sixty-eight, smiling, and she simply waits with her hand out. If the truth is put in front of her, she lets go of that dog and moves on to the next one.
5. Tater answers only to "Tater". That's the hinge of *Dobbins Road*, and it's said in `start` #11, before any choice.

Every fact a choice uses comes first. The stake ("goes home this afternoon, like the others") is in `start` #8. The chip is in Calvin's own words in the `stall`/`ask` C2 option. Vonnie is introduced in `stall` #1 / `ask` #3 before she matters. "Home" = Dobbins Road is unclear on the `stall` route (Calvin: "Home to her house?") and plain on the `ask` route, which is why the follow option in `truth` is a fair gamble rather than a stupid one. The loose collar is in `ride` #5, before "Grab him".

## Branch map
- `start` (14) → **C1**: "Tell her he's matted… Stall her" → `stall` / "Ask her where the others went…" → `ask`
- `stall`: "Vonnie never needed half an hour"; Glenda steps into the van and tests "Nugget, sit pretty" four times; "well. he's not him." She waits on the steps with her car keys. **C2**: "Teach him…" → `teach` / "Tell her the truth… chipped in my name" → `truth`
- `ask`: "they weren't him, so I let them go home." Vonnie, let go in May. Glenda offers to take Tessa along "to watch him run". **C2**: "Tell her the truth…" → `truth` / "Go with her… Send me your location" → `ride`
- `teach` (stall route): fifteen minutes with string cheese. **Deleted 3**: "he sits up faster for Nugget than for Tater now." Glenda comes back with her keys. **C3**: "Let him show her" → **There You Are** / "Don't let her test him. Stall her. I'm ten minutes out." → **Registered Owner**
- `truth` (shared; written so it works whether Tater is on the table or on the lawn): "then he was never Nugget… he doesn't belong to anybody"; her hand out for the leash. **C3**: "Don't give her the leash…" → **Registered Owner** / "Give him to her… then get in your van and follow her" → **Gone Home**
- `ride` (ask route): in Glenda's passenger seat, Tater on her lap, location shared, Calvin ten minutes behind. Dobbins Road turnout; "let him go, honey. watch him run." **C3**: "Let him go. Then yell Tater…" → **Dobbins Road** / "Grab him…" → **Gone Home**

## Endings
1. **Registered Owner** (good, reached from `teach` and `truth`). Calvin arrives, Tater "about came out of his skin", and Glenda looks at the chip papers and says "well. he wasn't him anyway." The chill: she pays Tessa plus a twenty, holds her hand, and says "I've got a lead on a little one with the sock on the left… you'll make him right for me, won't you, honey? you're so good with them."
2. **There You Are** (Tater is safe, at a cost). He passes the test and Glenda cries "there you are". Two weeks later Tessa colors in his white sock and paints one on the left foot. "I said 'Tater' to him today… he didn't even look up."
3. **Gone Home** (bad, from `truth` and `ride`; the wording fits both: "a dirt turnout… he went into the sage and he didn't stop"). Starts with a **silence 4**. On Saturday, Vonnie tells her the real Nugget didn't die in May: he went deaf and stopped coming when called. "Glenda let him go home too."
4. **Dobbins Road** (good, with a dark edge). Tater bolts into the sage and comes back at "TATER". Glenda: "oh. he's somebody's." She drives away. The chill: "I said 'Nugget' once. just to see. / way out in the sagebrush, something stood up."

## Phone tricks (3 in total)
`start` #9 Calvin's **missed call** (every path), `teach` **deleted 3**, *Gone Home* **silence 4**.

## Wallpaper
Shared: bath, house. Registered Owner: document, phone. There You Are: star, clipboard. Gone Home: road, compass. Dobbins Road: tree, wind.

## Self-check against avoid-list.md
- Not family, partner or home. Not "the crowd believes the villain": nobody sides with Glenda, and there are no authorities in the story. Not a sweet helper who harms (Glenda is a paying client and does no favors). No time loop, no sleep, no water, no lost & found or storage, no court, no medical test, no beauty salon, no body-taking. No transit (vans and cars, daytime). No double, companion or presence beside the hero.
- **Flag for the critic:** the dogs are look-alike replacements for a dead dog. They aren't doubles of the hero. Also, the reader is the dog's former owner. That's close to the "claimant/owner of a lost item" role in Unclaimed, but different: he gave the dog away on purpose, and his stake is guilt, not a claim ticket.
- Reader role is new (a person who rehomed a pet). The setting is new (a mobile grooming van at a client's curb). The mechanic is new (a client "fixing" replacement pets, the groomer's complicity).
- Names checked with `grep -rlw` over content/stories/en and content/drafts: Tessa, Whitlow, Calvin, Ostby, Glenda, Pauley, Tater, Nugget, Vonnie, Bodie, Thistle Court, Dobbins Road. None is used anywhere or on the rule-12 list. Meridian, Idaho is a real city, used only as the region. No businesses are named.
- Content: no gore. The fate of the dogs is implied, never shown. No children, nothing sexual, no romance with the reader.
- Where a video circle would help (paid, only with Pavel's yes; not done): 4 s from the van table, Tater sitting up for cheese with "Nugget, sit pretty" said off-camera.
