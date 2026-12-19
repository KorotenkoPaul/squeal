# Long Life: notes (Wren Ashby), draft 2, 2026-12-19 (revised after critic round 1)

**Pitch.** It's October on Tenney Ridge, Maine. Rae Lindahl, 28, drives two Belgian horses (Moxie and Duke) for a horse logger, Dutch Aucoin (6'4", logging since he was twelve). They camp in his camper at the log landing, at the bottom of the skid trail. Yesterday a big spruce lodged ("hung up") in a beech across the trail, thirty feet up, in sight of the camper step. At first light tomorrow somebody has to walk under it to wrap the chain on the butt. At 5:45 p.m. Rae sees "Dutch" in his red-and-black wool coat walk up the trail and stop under the hung tree, while the real Dutch stands beside her. In Irish lore that's a **fetch**: seen in the morning, a long life; seen in the evening, a death, and soon.

- Genre: horror (folklore/uncanny). Fear 4. Interactive, 1 part, 3 choices on every path, 4 endings.
- **Left:** Rae. Short lowercase texts, practical woods talk.
- **Right (reader):** **Mr. Kearney, Rae's old high-school English teacher** (junior English at Corrigan Valley High, 2014; he taught a unit on Irish ghost stories). **Why she has his number:** he wrote her college recommendation senior year and told her to text him if she got in. She never did (`start` #2). **Why him tonight:** she needs one fact of lore and there's no internet to look it up.
- **Why texting (draft 2, consistent everywhere):** one bar on the ridge, enough for a text, never a call, and no internet at all (prologue, `start` #2). Her first call fails (the **missed call**). The same one bar holds at the camper, the horse line and up the trail, so every node can text. The old "only from the tailgate" rule is gone.

## What the fetch is (author's truth; no rulebook for the reader)
- A likeness of a person who is going to die, walking the last walk ahead of them. It stops at the place, in the clothes they'll die in, and waits there. It doesn't hunt and it never harms anyone. People who see it want to go and look at it (`start` #12).
- **It's Rae's fetch, not Dutch's.** Clues before the choices that use them:
  1. Dutch is 6'4" (`start`), and the fetch's coat "hung down to its knees" (`start`).
  2. Dutch gives Rae the coat that evening on both routes: on him it stops at his belt, on her it's past her knees (`told`/`quiet`).
  3. "The fetch wears what you'll die in" (`told`, from Dutch's family story and Kearney). On `quiet`, the reader adds it up from 1 and 2.
  4. The second sighting is in the coat, and Rae is wearing the coat (both routes).
  5. On `landing`, Dutch steps out from under the tree and it stays put (Rae misreads it as "waiting for him").
- The danger is natural: a hung tree can come down any time. The fetch shows *who*. **There is no looking rule** (draft 2): no choice says "don't look", and nobody dies because they looked. The choices decide whether Rae walks under the tree, or is drawn up the trail toward it.

## Branch map (36–40 messages on each path, including taps; C1 after message 13)
- `start`: hook, lore, sighting, hung spruce, tomorrow's plan ("that's always Dutch"), the pull to go look.
  - **C1** "Tell Dutch what you saw…" → `told` / "Don't scare him…" → `quiet`
- `told`: Dutch believes her (the white-shirt story), puts the coat on her, and won't go under; Rae will set the chain. It's back, in the coat she's wearing.
  - **C2** "Then nobody sets that chain…" → `refuse` / "It had that coat on before he ever gave it to you. It's his, Rae. Set the chain at first light, fast, and he's never under that tree." → `under` (draft 2: an honest bet that it's Dutch's, replacing "Morning's the lucky time", which misused the lore)
- `quiet`: Dutch knows nothing, gives her the coat because she's shaking, and plans to go under himself. It's back.
  - **C2** "Let him set it. You stay at the landing…" → `landing` / "Get up before he does and set the chain yourself…" → `under`
- `refuse` (night, the bunk; Duke tangled and screaming on the picket line; Dutch pulling his boots on: "it takes two to cut a tangled horse loose")
  - **C3** "Let him go alone. Stay in your bunk…" → **Left Hanging** / "Go help him. Stay right at his elbow and don't go near the trail…" → **Face**
- `under` (first light; Dutch bringing Duke up behind her, which fits both routes; it stands beside her; **deleted** "it's my height"; the beech cracks)
  - **C3** "Drop the chain and walk out. Don't run. Just walk." → **Long Life** / "Finish the wrap…" → **Hung Up**
- `landing` (Rae holds Duke at the landing; Dutch wraps with it beside him, then goes around the far side to clear a knot and is clear of the tree; it stays under the tree; he yells for her to bring Duke and hold the chain on the butt)
  - **C3** "Stay where you are. Yell to him to leave it hung…" → **Long Life** / "Take Duke up. He's clear of it, he can't do it alone, and it's thirty seconds." → **Hung Up** (draft 2: Rae alone under the tree, so "I'm under it" fits this route and Dutch is accounted for)

## Endings
1. **Long Life** (good). Both clear; the spruce comes down where it stood. Next sunup Dutch sees "Rae" walking off by the brook while she sleeps. Morning: a long life. "I'd like to know how old I looked." Fits both `under` and `landing`.
2. **Hung Up.** "I'm under it." It takes its hands out of its pockets and helps her with the chain. It has her face, calm. "the beech", **silence 6**. Death comes from the tree, not from a look.
3. **Left Hanging** (survives, cold). She stays in; Dutch frees Duke alone ("nothing out there but the wind"). At first light, from the landing, it's standing under the spruce, her height; Duke won't load facing the trail. Dutch asks her to come drive Duke on Saturday.
4. **Face.** She goes out to help with Duke. It stands at the bottom of the trail, facing them: her own face, gray, needles in the hair, eyes open. Dutch can't see it. It walks up the trail, looking back for her. "I'm just going to go look", **silence 7**. She is drawn toward the hung tree at night; that's the pull from `start` #12, not a look-rule.

## Phone tricks (4 in total, at least 1 on every path)
- `start`: **missed call** (the call drops). `under`: **deleted 2**, "it's my height". *Hung Up*: **silence 6**. *Face*: **silence 7**.

## Lengths (taps included)
told→refuse: 39 / 39. told→under: 40 / 37. quiet→landing: 39 / 36. quiet→under: 40 / 37. The two 40s are the same paths as before: every draft-2 fix on them replaced a line, none was added. `python3 web/build.py --check content/drafts/wren-ashby/long-life.json` passes.

## Draft 2 changes (critic round 1)
- Texting reason: one bar, texts only, no internet, everywhere (no tailgate).
- Hung Up now fits the `landing` route (Dutch clear on the far side; Rae alone under the tree).
- All "don't look" wording removed; `refuse` C3 is now about going out to the tangled horse.
- "Morning's the lucky time" replaced with a bet on whose coat it is.
- "No internet up here" and the recommendation-letter reason for the number added in `start` #2.
- The figure at the camper window is gone (no window or glass in any node); the mémère story is now "walked past her clothesline". *Face* wallpaper: `window` → `hourglass`.
- `under` #2 now says Dutch is bringing Duke up behind her (fits both routes).

## Where a voice/video would help (paid, only with Pavel's yes; not done)
- A 5 s video circle in *Face*, shot by Rae holding Duke's halter: headlamp on the horse's eye, then a swing up the dark trail; nothing clearly visible. No face.

## Self-check against avoid-list.md
- Not "an entity with a rule/condition": no rules list, no "don't X or else", no looking rule. A death omen with two traditional facts; the outcome turns on a natural danger.
- Shelf: don't place next to Curtain Bangs (a double with the heroine's face) or Sitting Up (death omens). The avoid-list now bans doubles with the hero's face, death omens and figures in windows for Wren's next stories.
- No window figure, no voice copying, no camera-only sightings, no "an old-timer gives the rules".
- Reader role is new: a high-school English teacher.
- New setting: horse logging in the Maine woods. Names grepped against `content/stories/en` and `content/drafts`: Rae Lindahl, Dutch Aucoin, Moxie, Duke, Mr. Kearney, Tenney Ridge, Corrigan Valley High.
- Safety: no children, nothing sexual, no romance with the reader, no gore. Death only as a cut-off and silence.
