# A Clear Mile: notes (Wren Ashby, draft 1, 2026-12-19)

**Premise.** A Wednesday in late August in Cundiff Fork, Kentucky (invented), in the eastern Kentucky hollows near the Virginia line. Mattie Ashcraft, a folklore grad student recording ballad variants for her dissertation, recorded Wanda Rusk at her feed store on Tuesday. Wanda sang a five-verse ballad about a fair maid with the verses **out of order** ("you don't sing that one straight"). That night Mattie put the verses in story order and sang it straight into a voice memo for her transcriber. Since 6:10 this morning the verses have been coming true, in **her** order, exactly as **she** sang them, slips included: Wanda sings a *black* dog, Mattie sang a *brown* one, and a brown dog lay across her motel door. Three verses have happened. Verse 4 takes her up the ridge to her great-grandparents' cemetery. Verse 5: "and the sky came down on her from a clear mile away."

- Genre: horror (folklore/uncanny). Fear 3. Interactive, 1 part, 3 choices on every path, 4 endings. Every path is 36 messages (taps included). `python3 web/build.py --check` is clean.
- **Folk shape:** a "true song" (a ballad that happens to whoever sings it in order) and the folk process (every singer changes a word, and the song follows the words that were sung). There's no entity, no curse handed over, no omen. Nothing chooses her. She sang it straight.
- **Left:** Mattie, lowercase, precise, a scholar who keeps noting details while she's scared.
- **Right (reader):** **Ollie Ferreira, the freelance music transcriber in Milwaukee who writes out her tunes** (a new reader role). **What he knows and how he knows it:** he has both audio files on his screen, Wanda's crooked take and Mattie's straight memo. So he can read back exactly what she sang (brown, not black), confirm the order, and confirm that Wanda sings all five, "even the sky one. she just never ends on it." His only other knowledge is general ("bolt from the blue", and that standing hair is the warning before a strike).
- **Why texting:** "it got in through my mouth" (`start` #8, right after Ollie's **missed call**). She won't say a word aloud all day, and she communicates by receipt pad and by pointing. When she sings, she stops texting (`sing_on` silence). In *Clear Sky* the one call she makes is the missed call.

## The song (Mattie's straight order)
1. "The fair maid rose early, the clock it stood still…" → the motel office clock stopped at 6:10.
2. "A rider came by her and asked for the mill, / she sent him down hollow when the road went up hill" → 10 a.m., the man in the gray truck. She pointed him down the hollow without meaning to.
3. "A brown dog lay down at the foot of the door, / and she could not get by him an hour or more" → noon to 1. She went out the bathroom window and he was lying under it, so the song bends around any dodge.
4. "She went up the ridge where her people are laid, / and the stones were all warm in the heat of the day"
5. "She stood on the high ground at the turn of the day, / and the sky came down on her from a clear mile away"
Wanda's crooked order: dog, clock, sky, rider, ridge (all five, the sky in the middle, ending on the ridge).

## Author's truth (all of it is on the page before the choice that uses it)
1. Out of order it isn't a story, so it can't happen to anybody. That's Mattie's own reading of Wanda's habit, in `start` #6.
2. The song happens in the order it was last sung, and the last singing replaces the one before.
3. It follows the words exactly (brown dog, `start` #2–3). So you can change it by singing a changed verse, but the verse has to sing: same tune, same beats (`rewrite` #1).
4. A ballad like this ends with somebody in the ground (`start` #12, her expertise, and Wanda's mamaw's "it's got to have somebody" in `wanda` #3). A song whose ending isn't in the ground isn't finished, so it keeps going.
5. It bends events to fit (the dog under the window, the rider sent to fetch her up the ridge, and the rider asking about "your people" though she never said a word to him).
6. Sung crooked and whole, it's finished and harmless (Wanda: "never ends on it").

## Branch map
- `start` (14) → **C1**: "Then stay off that ridge. Lock your door…" → `room` / "Go see Wanda…" → `wanda`
- `room`: the rider **knocks 3**: "you sent me wrong… ride up and show me? I'll wait." He sits on the bench outside her window. **C2**: "Sing it crooked. Quiet… Wanda's order" → `sing_on` / "Change the ending. You sang the dog brown and it came brown…" → `rewrite`
- `wanda`: the receipt pad ("I SANG IT STRAIGHT"), the mamaw's sister in 1958 found on the ridge "with every hair on her head standing straight out", "it's got to have somebody". The gray truck pulls in and he asks her to ride up. **C2**: "Write a new last verse…" → `rewrite` / "Ride up with him and show him the right road. Put verse two right…" → `hill`. That second option is a trap a careful reader can spot: the right road goes past the cemetery.
- `sing_on` (room): dog, clock, then **silence 5** at the sky verse. She can't make herself sing it. **C3**: "Sing it. All five…" → **Sung Crooked** / "Skip it…" → **Tomorrow's Verse**
- `rewrite` (shared; neutral, "he's still right here" fits the bench and the counter): two verses written in the chat, the rider's and "she lived to be old in a house of her own". **C3**: "Sing his… It's him or it's you." → **The Rider's Verse** / "Sing yours. Nobody has to be in the ground." → **Tomorrow's Verse**
- `hill` (wanda): the rider's truck, the cemetery (verse 4 comes true: the stones are warm), hair standing up, the fence wire humming. The truck is 100 yards off and singing takes 3 minutes. **C3**: "Sing it. Crooked, all five…" → **Sung Crooked** / "Run for the truck…" → **Clear Sky**

## Endings
1. **Sung Crooked** (good, from `sing_on` and `hill`; the wording is neutral: "the thunderhead's sliding off north"). Nothing happens, and the motel office clock starts again at 3:15. The chill comes from the rules: Ollie has her straight memo open and "hum[s] when I work. I don't sing the words." / "what are you humming right now".
2. **Tomorrow's Verse** (she survives, bound to it; from `sing_on`-skip and `rewrite`-home, since in both nothing in her last singing ended in the ground). On Thursday she catches herself singing a verse she never learned, and it happens. It makes up a verse a day, each one closer to the ground, unless she sings tomorrow's first. "it's 11:40 and I've got tomorrow's written. can you check it scans?" / "Send it." The reader is in it every night now.
3. **The Rider's Verse** (she survives, at a moral cost). The man from Ohio is struck at the old mill at 3:20 under a clear sky, and the clock restarts. "every one has a stranger in it, riding through. I always wondered where the strangers came from."
4. **Clear Sky** (bad, not death). "running", then Mattie's **missed call** and a **silence 8**. On Saturday: a side flash off the fence wire, a fern-shaped mark down her arm (a real Lichtenberg figure), the rider carried her to his truck. She can no longer hear any tune: "it's just a woman talking. you'll have to tell me if it ever sounds like music again."

## Phone tricks (5 in total; every path has at least 1)
`start` Ollie's **missed call** (every path), `room` **knock 3**, `sing_on` **silence 5**, *Clear Sky* Mattie's **missed call** and **silence 8**.

## Plausibility
- Late August sunshine. A thunderhead "way off over Virginia" and clean blue overhead: a "bolt from the blue" can strike miles ahead of a storm. Hair standing up and humming wire are the real warning signs. Standing on a hilltop is the danger; a truck is real-world safe, which is why "run for the truck" is a smart option and fails only because the song bends.
- Times: memo sent Tuesday night, clock 6:10, rider 10:00, dog 12:00–1:00, chat at 1:40 EDT (12:40 CDT in Milwaukee). Strike or no strike at 3:15–3:20.

## Wallpaper
Shared: music, clock. Sung Crooked: laptop, star. Tomorrow's Verse: coffee, hourglass. The Rider's Verse: car, cross. Clear Sky: bandage, wind.

## Self-check against avoid-list.md
- No double or companion. No entity, so no entity rule (the logic belongs to the song and is revealed by the brown dog). No curse passed on: nobody gave it to her, and singing straight is her own act. Ollie's humming in *Sung Crooked* is a doubt, not a transfer. Not a death omen: the song doesn't foretell anything, it's a script she started. No folk cure or illness, no town custom or festival (singing crooked is one family's habit), no place that keeps people, no records or officials (a scanner page is mentioned once), no water, snow, night road or transit (a ridge road in daylight), no animals as judges (the dog is a verse image), no body-taking, no textiles or quilts, no sleep (the new verse comes "at the gas station", not on waking), no fire.
- Not "old person hands over the rules". Wanda is a feed-store owner in her fifties who won't explain and gives one line ("it's got to have somebody"). The hero works the logic out herself and with the reader.
- **Flag for the critic:** words coming true is a cousin of Asked Nothing (an entity makes "yes" true). Here there's no entity, it's sung words in a fixed order, and the levers (order, wording, an ending in the ground) are different.
- Names checked with `grep -rlw` over content/stories/en and content/drafts: Mattie, Ashcraft, Ollie, Ferreira, Wanda, Rusk, Cundiff (Fork, Ridge, mill). None is used anywhere or on the rule-12 list. Milwaukee, Kentucky, Virginia and Ohio are regions only. No businesses are named beyond "the feed store" and "the motel".
- Content: no gore. The strike happens off the page, the survivor's mark is shown in a single line, and the rider's death is reported secondhand. No children, nothing sexual, no romance.
- Where a voice note would help (paid, only with Pavel's yes; not done): a 9 s whispered take of the crooked verses in `sing_on`, cut off at "the sky".
