# A Clear Mile: notes (Wren Ashby, draft 2, 2026-12-19)

Draft 2 is a reshape after critic round 1 (7.0: "Asked Nothing's engine and texting reason", death omens, two endings that broke the song's rules). The core stays: a ballad that comes true, the brown-for-black slip as the proof, Ollie the transcriber as the reader. What changed: the engine is now **sequence** (the verses happen one after another in the order she sang them, and each one waits for the one before). The texting reason has nothing to do with speech. The omen verses (stopped clock, dog across the door) and the three knocks are gone. There's no year for the earlier victim. The mill is in a creek hollow. Every ending now follows from the rules.

**Premise.** A Wednesday in late August in Gilder Fork, Kentucky (invented; "Cundiff" was dropped because Cundiff is a real Kentucky community). Mattie Ashcraft, a folklore grad student, recorded Wanda Rusk's five-verse ballad on Tuesday. Wanda sings it crooked. That night Mattie put it in story order and sang it straight into a memo for her transcriber. Since 6 a.m. the verses have been happening in **her** order, one after another, word for word, slip included.

- Genre: horror (folklore). Fear 3. Interactive, 1 part, 3 choices on every path, 4 endings. Paths are 37–38 messages (taps included). `python3 web/build.py --check` is clean.
- **Left:** Mattie, lowercase, precise, a scholar who keeps a record while she's scared.
- **Right (reader):** **Ollie Ferreira, freelance music transcriber in Milwaukee.** He has both audio files open: he can read back what she sang (brown, not black), Wanda's order, and that Wanda "never leaves [the sky verse] out, she just never ends on it". His only other knowledge is general lightning facts.
- **Why texting (new, not about speech):** after Ollie's **missed call**: "don't call. type. if this is real nobody will ever believe a word of it, and I want every word written down with a time next to it." That's a scholar's reason. She talks to people normally all day (the rider, Wanda), and she uses the receipt pad only because two farmers are at the register.

## The song (Mattie's straight order)
1. The well was dry → 6 a.m., the motel's water main broke; she washed out of a bottle in the lot.
2. A rider asks for the mill, and she sends him the wrong way → 10 a.m., the gray-truck man; the mill is down on the creek on the far side of the ridge, reached by the creek road, and she sent him up over the top.
3. "A brown mare stood square in the road at the bend, / and she could not get by her till the hour's end" (Wanda: black) → noon to 1, a loose brown mare on the road below the motel.
4. "She went up the ridge where her people are laid, / and the stones were all warm in the heat of the day"
5. "She stood on the high ground at the turn of the day, / and the sky came down on her from a clear mile away" (turn of the day = about 3, "when the heat breaks", stated in `start`)
Wanda's crooked order: mare, well, sky, rider, ridge.

## Rules (each is on the page before the choice that uses it)
1. **Sequence.** Sung through, the verses happen one after another in the order sung, and each waits for the one before. "it can't do 5 till 4 happens. it needs me up on that ridge first" (`start` #15). That's why staying off the ridge is a real choice, and why the song bends things (the rider is sent back to fetch her).
2. **Crooked = impossible.** In Wanda's order the maid is struck down in verse 3 and then gives directions and climbs the ridge. "nobody can live a story in that order, so it can't happen to anybody" (`start` #6). That's why the sky verse must be in it (Ollie, `start` #14; the `sing_on` choice text).
3. **Word for word** (the brown mare).
4. **It goes by the last singing**, and the last singer (Mattie at `room` #5 from her own field knowledge; Wanda at `wanda` #3: "that's you, not me"). This answers "why doesn't Wanda just sing it" (round-1 MF-5).
5. **It has to take somebody.** "every ballad like this ends with somebody dying in the last verse… that's what a last verse is for" (`start` #13); "it's got to take somebody" (Wanda's mamaw, `wanda` #3); "if mine takes nobody, I don't know if it ever ends" (`rewrite` #2).

## Branch map
- `start` (15) → **C1**: "Then stay off that ridge…" → `room` / "Go see Wanda…" → `wanda`
- `room`: 2:05, the rider at her door ("three forks up top and not a sign on one of 'em. office told me your room", round-1 SF-3; plain text, no knock trick and no three knocks). He waits on the bench. Rule 4 is stated. **C2**: "Sing it crooked… mare, well, sky, rider, ridge" → `sing_on` / "Sing it over with a new last verse…" → `rewrite`
- `wanda`: the receipt pad; her mamaw's sister, "when her mamaw was a girl… on a dry blue day" (no year); "it's got to take somebody"; "it goes by the last one that sang it". The rider walks in. **C2**: "Write a new last verse… sing it over" → `rewrite` / "Ride up with him… Put verse two right" → `hill`
- `sing_on`: mare, well, then a **silence 5**; she started the sky verse and her hair stood up "in a motel room". **C3**: "Sing it. All five… It's what makes her order impossible." → **Sung Crooked** / "Skip it…" → **Tomorrow's Verse**
- `rewrite` (shared): sing it straight again with a new last verse, so it's the last thing the song heard. The rider's verse, or "she lived to be old". **C3**: "Sing his…" → **The Rider's Verse** / "Sing yours. Nobody has to die in it." → **Tomorrow's Verse**
- `hill`: she points him at the creek road, he says it's closed for bridge work, so they go over the top (the song bending); "let's stop and see your people first"; verse 4 happens (warm stones); hair up, fence wire humming; the truck is past the cemetery fence (round-1 SF-5). **C3**: "Sing it. Crooked, all five…" → **Sung Crooked** / "Run for the truck." → **Clear Sky**

## Endings
1. **Sung Crooked** (good; from `sing_on` and `hill`). The impossible order replaces hers: "it's just a song again", 3:15. Chill from rule 4 (round-1 SF-1): Ollie hasn't checked the words on her memo yet. "Tonight. I always sing them under my breath." / "which order"
2. **Tomorrow's Verse** (she survives, bound to it; from skip and from "Sing yours"). One route-neutral reason (round-1 MF-3; reworded at acceptance, 2026-12-19): "I left the sky out, so it isn't finished." Skip drops the sky verse and leaves the ridge verse last, which makes the order livable, so it takes, and nobody dies in it. "Sing yours" replaces the sky verse (verse 5) with "lived to be old", so the sky is left out on that route too. It writes a verse a day, closer to the ground, unless she sings tomorrow's first. "she fed the motel cat" (round-1 SF-6).
3. **The Rider's Verse** (she survives, at a moral cost). He goes over the top on his own ("the creek road would have taken him straight to the mill. he went over the top anyway. it wanted him high"). 3:20, one crack off the ridge top; the scanner says he pulled over by the cemetery. "I always wondered where the strangers came from."
4. **Clear Sky** (bad, not death). "running", **silence 8**, Ollie's own call goes unanswered (round-1 MF-6: the reader calls, so it's natural). Saturday: a side flash off the fence wire while she climbed it. Why it's done (round-1 MF-4): "I sang 'the sky came down on her' and it did. I never sang that she died. it got every word it was owed." Rule 5 is still met: "it still took somebody". She can't hear any tune.

## Phone tricks (4 in total; every path has at least 1)
`start` Ollie's **missed call** (every path), `sing_on` **silence 5**, *Clear Sky* **silence 8** and Ollie's **missed call**.

## Wallpaper
Shared: music, drop. Sung Crooked: laptop, star. Tomorrow's Verse: coffee, hourglass. The Rider's Verse: car, cross. Clear Sky: bandage, wind.

## Self-check
- **Against Asked Nothing (round-1 MF-1):** no "don't say a word out loud"; the hero speaks freely. No 1958, no year at all. Nothing "got in through my mouth". No yes/no, no questions answered. The levers are order (crooked = impossible; a skipped verse makes it livable; the sky can't come before the ridge) and wording (a new last verse). Rule 4 has the last singer replace the earlier ones, which is the folk process, not an entity.
- **Omens (round-1 MF-2):** no clock, no dog at the door, no three knocks. A dry well and a loose mare are not death omens.
- **Mill (round-1 MF-7):** a water mill down on the creek, reached by the creek road around the foot of the ridge. The ridge road goes over the top past the cemetery.
- Still a rules-engine story: Wren's next one should not be (round-1 SF-8, for the coordinator).
- **Names (rule 12, grep over content/stories/en and content/drafts):** Mattie, Ashcraft, Ollie, Ferreira, Wanda, Rusk, Gilder (Fork, Ridge, mill): none used. "Pellam" was rejected because Wandering Foot uses it. Milwaukee, Kentucky, Virginia and Ohio are regions only.
- Content: no gore. The strike is off the page, the mark is one line, the rider's death is reported.
- Where a voice note would help (paid, only with Pavel's yes; not done): 9 s of the whispered crooked take in `sing_on`, cut off at the first line of the sky verse.
