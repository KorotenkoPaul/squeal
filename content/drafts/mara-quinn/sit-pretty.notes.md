# Sit Pretty: notes (Mara Quinn, draft 2, 2026-12-19)

Draft 2 is a reshape after critic round 1 (7.3, "Paraffin with a dog"). The core stays: a groomer works out that the "same" dog is a different dog every time; the old owner's number is inside the harness; the reader is the man who gave the dog away. Everything else around it is new: the client, the motive, the texting reason, how the threat works and three of the four endings.

**Premise.** A weekday in early November in Meridian, Idaho. Tessa Whitlow, a one-woman mobile groomer, has groomed "Nugget" **once a month since June**, the morning of each **content shoot**. Nugget belongs to **Sloane and Reid**, a brisk couple in their late twenties who run the dog account "Nugget Sits Pretty" (1.2 million followers). Every video ends with Nugget sitting up on "Nugget, sit pretty". He has a white sock on his left front paw. Their real Nugget "passed in May". Since then the account has been kept going with look-alikes from free-to-good-home posts. Each one is checked against a list on Sloane's phone (sock, ear, cue). Tessa dyes the sock if it's wrong. A dog that fails "goes back": Reid "does the drop" at a dirt turnout past a gravel pit, because a dog that looks like Nugget "can't end up on somebody else's feed". They have a backup in the garage. The house is on Mallowgate Court (invented; checked, no real match in Meridian).

- Genre: horror (quiet, psychological). Fear 2. Interactive, 1 part, 3 choices on every path, 4 endings. Paths are 38–39 messages (taps included). `python3 web/build.py --check` is clean.
- **The threat's shape (new):** not a sweet older woman and not grief. It's a young couple and a process: a checklist, an NDA, a release form on a tablet, a camera that's always running, "he's out", "free is free", "he's a liability". They never use force, and they never do anything that would look bad on camera. Nobody says "honey", nobody tips, nobody recruits the hero. Bookings are monthly shoot days, not "every other [weekday]".
- **Left:** Tessa, early 30s, lowercase, practical, soft with the dog, complicit (she has dyed the socks since August).
- **Right (reader):** **Calvin Ostby, who gave Tater away twelve days ago** (new lease, no pets). He refused money; Sloane left $300 under his wiper anyway. **What he knows and how:** Tater's notched left ear, white sock on the RIGHT, sits up for "say please", comes only to "Tater", bolts when scared and stops only if you yell Tater the second he runs. The handover ("ours was the left", "passed in May"). The chip is still his because the chip company never emailed him about a transfer (`start` #14).
- **Why texting:** after Calvin's **missed call** (`start` #11): Reid clipped a camera to Tessa's van ceiling for behind-the-scenes, it records sound, and Sloane is on the driveway ten feet from the side door. This holds in every later node (the camera is still running in `truth`; Reid is beside her in his car in `ride`).

## Author's truth (all of it is on the page before the choice that uses it)
1. The real Nugget didn't die in May. He went deaf and stopped coming to his cue, and they did the drop on him too. Only *Over the Rise* says this, through Vonnie (the old groomer, let go in May; she knows only up to May and what she saw on the feed after).
2. Look-alikes get one shot at the shoot-day test. Sock (fixable with dye), ear, and the cue "Nugget, sit pretty" (trainable).
3. Failures go to the drop. The couple tells itself "a guy at the pit takes them". The half-truth: a man at the gravel pit's scale house has taken in some of them (*The Drop*).
4. There is always a backup (`start` #10, a dog barking in the garage).
5. The couple won't use force on camera. That's why "hold on and stand there on their camera" works in `truth`.
6. Tater stops only if you yell Tater the second he runs (`start` #13). That's the hinge between *The Drop* and *Over the Rise*.

## Branch map
- `start` (16) → **C1**: "Tell her he's matted… Stall her" → `stall` / "Ask her where the other dogs went back to…" → `ask`
- `stall`: "Vonnie never needed extra time"; Sloane comes into the van with her list and tries the cue four times; "he's not working… you have till 1:30". **C2**: "Teach him…" → `teach` / "Tell her the truth… chipped in my name" → `truth`
- `ask`: "Reid does the drop… you signed the NDA"; "Vonnie asked a lot of questions too" (in general, not about dogs that came after her: round-1 MF-2 fixed); she tries the cue at the side door, "okay, he's out"; Reid will do the drop now and Tessa can ride along. **C2**: "Tell her the truth…" → `truth` / "Go with Reid…" → `ride`
- `teach` (stall route): string cheese; **deleted 3**: "he sits up faster for Nugget than for Tater now". 1:30, Reid filming. **C3**: "Let him show them" → **There You Are** / "Don't let them test him. Stall them." → **Registered Owner**
- `truth` (shared, works from either route): "then he's a liability" / "free is free"; Reid's hand out for the leash; "they never do anything that'd look bad on a camera". **C3**: "Don't give him the leash… stand right there on their camera" → **Registered Owner** / "Give it to him… follow him" → **Over the Rise**
- `ride` (ask route): Reid's car, Tater on her lap, location on; the drop; Reid reaching for her door; the red collar is loose, "if he pulls he's out of it". **C3**: "Let him go yourself, calm. Get out with him and yell Tater the second he runs." → **The Drop** / "Hold on to him. Don't let Reid get that door open." → **Over the Rise**

## Endings
1. **Registered Owner** (good; from `teach` and `truth`). Calvin arrives, the chip papers, "fine", and a release on Sloane's tablet: never post him. Chill (follows from rule 4, no recruiting): at 2:00 the shoot goes on anyway with the backup from the garage, a corgi with a natural left sock who sits up on the first take. "they didn't need me to make this one right."
2. **There You Are** (Tater safe, at a cost). He passes in one take. "they keep the ones that work." The time jump is in the message ("it's december. shoot day"). Chill: at "Tater" he doesn't look at her; he looks up at the van camera and sits pretty.
3. **Over the Rise** (bad; from `truth` and `ride`). Opens on a **silence 4**. Route-neutral and causal (round-1 MF-3): "the door opened and he panicked. he came right out of that red collar. by the time I got my feet on the dirt he was running flat out." On the grab route she's pinned in the passenger seat. On the follow route she's in her van behind Reid. Either way she can't yell the second he runs, which is the rule from `start` #13. Softened for App Store: a man at the pit saw a little dog by the scale house on Thursday. Last beat: Vonnie. The real Nugget went deaf, and "they did the drop on him too."
4. **The Drop** (good, dark edge). She gets out with him, sets him down, yells TATER as he runs, and he comes back. Reid: "he answers to something else. useless." Calvin on animal control: "Giving a dog away isn't a crime. Dumping one is, but nobody's ever been charged out here" (round-1 SF-4; wording fixed at acceptance, 2026-12-19, so it doesn't sound like dumping is legal). Last beat (round-1 MF-4 and MF-6b): the scale-house man has taken in two of the earlier dogs. One has front dewclaws (October's dog). The other has a half-grown-out white left sock: "I dyed that sock in August." It's real, it follows the rules, and it shows that a dropped dog can be rescued.

## Phone tricks (3 in total; every path has at least 1)
`start` #11 Calvin's **missed call** (every path), `teach` **deleted 3**, *Over the Rise* **silence 4**.

## Wallpaper
Shared: bath, camera. Registered Owner: document, phone. There You Are: star, clipboard. Over the Rise: road, compass. The Drop: tree, wind.

## Self-check
- **Against Paraffin (round-1 MF-1):** (a) the client is a brisk young couple, not a sweet older woman; (b) the booking is a monthly shoot day; (c) there are no tips and no "honey"; (d) no ending has the villain recruiting the hero. The motive is a brand to keep alive, not youth or grief. The leverage is an NDA and a camera, not a health code.
- **Against the avoid list:** not family, partner or home; no doubles of the hero; no "crowd believes the villain"; no transit; no water. The dogs are replacements for a dead dog, not doubles of the hero (flagged in round 1 as fine). No influencer or dog-account story exists in the catalog (grep: "influencer", "followers", "sponsor": none).
- **App Store (round-1 MF-6):** no dog is shown harmed, no remains, no coyotes. The drop is abandonment, and it is softened (a sighting; two dogs alive at the scale house). Fear 2. Flag for the App Store thread: "animal abandonment, implied, no harm shown".
- **Names (rule 12, grep over content/stories/en and content/drafts):** Tessa, Whitlow, Calvin, Ostby, Bodie, Vonnie, Sloane, Reid, Tater, Nugget, Mallowgate. None is used elsewhere or on the list. Meridian is a real city, used only as the region. No brands named ("a little camera", "a dog account").
- Where a video circle would help (paid, only with Pavel's yes; not done): 4 s from the van table, Tater sitting up for cheese, the ceiling camera's red light in the corner.
