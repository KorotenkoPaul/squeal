# Review: Sitting Up (Wren Ashby), round 1

| Criterion | Score |
|---|---|
| Hook | 9 |
| Chills / tension | 8 |
| Threat logic (facts before choices) | 6.5 |
| Pivotal choices | 8 |
| Endings | 8 |
| Chat realism | 7.5 |
| Natural American English | 9 |
| Author style (folk rules, place) | 8.5 |
| Rule 8 (16+) | 8.5 |
| Rule 15 (variety) | 6.5 |
| Phone tricks | 8.5 |
| **Overall** | **7.5: REVISE** |

This is a good change of pace for Wren. The "monster" is a woman with a kettle, and every token has a human cause the reader can put together: the clipped primaries, the dog that never barks at her, stovewood under the window, footprints in the frost, a bottle short by 19. The reader role is new and pulls its weight. Marlys's expertise gives the first fact (`start` 6) and her memory gives the second (`tea` 5 / `home` 5). The hollow's voice is right ("in his drawers to dodge a token", "like she's a copperhead"). All 8 paths are 40 messages with 3 choices each, and all 4 endings differ in meaning. One good ending ("Sitting Up") ends on a cold, earned chill: '98 and Granny. "Wide Open" is the best last line in this batch.

Choice texts all read as Marlys's own messages to Darlene ("Say nothing. Smile at her." is advice about a third person, so it's fine). No brands, no real places beyond "Arkansas Ozarks". Names grep clean in `content/stories/en`. Build `--check` passes.

It falls short on the timeline, one fact that happens before the fork and then gets contradicted on one branch, Marlys never calling for help on 6 of 8 paths, and two echoes that are stronger than the notes admit.

## MUST-FIX

1. **The token count breaks the story's own rule and its title.** `start` 11: knocks "two nights ago", then the owl (`start` 1: "last night"), then the crown tonight. That makes tonight the night of the *third* token. But the rule is "the night after the third one you go", so Opal should strike *tomorrow*. And "The Fourth Night" happens tonight, which is only the third night. The description says "two nights after three knocks", which doesn't match `start` 11 either. Pick one timeline and use it everywhere. Simplest: knocks **three** nights ago, owl last night (that matches the description's "two nights after"), crown tonight. Change the rule in `start` 11 to "they come in threes, and the night the third one shows, you go". Then the knock night is night 1 and tonight is night 4, so "The Fourth Night" counts from the first token. Fix `sunup` 7 the same way ("all three. she went the night the crown turned up").
2. **The supper coffee is set before C1, but only the `tea` branch feels it.** `tea` 8: "I drank half her coffee at supper". Supper comes before the fork, so on the `home` paths Darlene also drank it, yet she's wide awake and Marlys says "don't you touch that coffee" (`home` 3). It's also too late to throw it up. "Four hours" till light (`awake` 5) puts it around 3 a.m., eight hours after supper, so `awake`'s "Get that coffee up. Finger down your throat" does nothing. And a raptor rehabber prescribing self-induced vomiting is an odd, slightly risky line to show as a tap. Fix: move the cup to after C1 (`tea` 1/4: "she poured me a cup when she came back in. I drank half before I thought"). Replace the C2 option with something physical, e.g. "Cold water on your face. Stand up, don't sit. Then get on his bed and don't shut your eyes." Change `awake` 1 to match.
3. **Marlys knows about a poisoning and does nothing on 6 of 8 paths.** By `tea` 5 / `home` 5 she knows about the clipped owl, the missing 19 pills and Mr. Tuel. She only calls the sheriff in `out` 3. Yet `sunup` 4 ("the sheriff will meet me there at seven") and `crown` 5 ("you and the sheriff are coming at nine") assume she called. Put the call on every path before C2: add one line to both `tea` and `home` after the Tuel beat: "Calling the sheriff's office. ... One deputy on, clear across the county. Maybe two hours." Then shorten `out` 3 to the update ("Deputy's still an hour and a half out").
4. **"The Fourth Night" via `out`: the deputy who answers a poisoning call just takes his hat off.** On tea>out>fourth, Marlys's call is why the deputy comes. A deputy called about a poisoning would not accept "peaceful, in his sleep" with the bottle of 11 on the dresser. Give Opal one cover move, which also makes the ending colder: in `fourth` 7 or 8, "the bottle on the dresser's got thirty in it again." On the `home`>`side` route, "opal let him in" reads as Opal calling it in herself, which is fine.
5. **Marlys knows Darlene's name before Darlene gives it.** `start` 6: "That's a clipped bird, Darlene". `start` 1 is an unsigned text from a stranger. Add it to `start` 1 or 3 ("this is darlene, up gilley hollow").
6. **Shared endings contradict one of their routes.**
   - `crown` 4 "he slept through all of it": on home>yard>crown, Pa was awake "with both hands on his chest" (`home` 8). Change it to "he's asleep now. he's fine."
   - `fourth` 1 "so sleepy": on home>side>fourth, Darlene never drank anything. Two nights without sleep works, but one shared line covers both routes and plays fair: `fourth` 1 "she poured me a cup to keep me up. I only had a little. so sleepy. her rocker's going creak creak creak". (This line goes if fix 8a below drops the coffee.)
7. **Two Knocks echo: "let me in" (more serious than the notes say).** The knocks alone are fine: a death knock is real Ozark lore, and here it's stovewood. But `side` 5–6 ("darlene honey let me in, I can hear him breathing from out here" / "he's begging me to let her in"), with the options "Don't open it" vs "Let her in", is Two Knocks' core beat: a voice at the door, someone inside begging you to open, and "Invited In" as the bad ending. Two Knocks is also by Wren and is the catalog's model story, so readers will notice. Change the pressure at the door: Opal doesn't ask to come in. She calls the house phone, or just stands in the yard where Pa can see her lantern through the window and says nothing. The fork becomes "Burn the crown, talk him down" vs "Go out and bring her in, he's going to quit on you". That's the same price (his heart vs her in the room), but you choose to go and get her rather than open a door to a voice.
8. **Spiked drinks are on the avoid list ("spiked drinks / forced relapse", from Tonic), and the notes don't flag it.** With Grounded (sedation) and Seventy-Six (slow poisoning at home), "the caregiver doses the drink" is already worn. The heart pills in the tea are the story's engine, so keep them. Drop the second spiked drink, Darlene's coffee. Make her danger simple exhaustion: two nights up, Opal's rocking, the warm room. (a) This removes the Tonic echo. (b) It solves half of fix 2. (c) The silence in `tea` 7 still works ("sorry. I nodded off. haven't slept since the owl").

## SHOULD-FIX

1. **Opal vs Room of Origin's Elsie (medium).** The two stories are a day apart and by the same author, and both have a soft-spoken woman who calls the hero "dear/honey", makes coffee and is the threat. Opal's mechanics are different (human, pills), but her *voice* is a copy: "honey" four times (`home` 1, `awake` 3, `side` 5, `mirror` 8). Give her a different texture: brisk, churchy, practical, a woman who keeps a list ("she wrote down his pulse in a little book. she does that for all of them"). Keep "honey" for one line only, the last one in `mirror`, where it chills most.
2. **"The hollow believes the tokens" vs Mara's "everyone believes the villain": low.** Nobody takes Opal's side against Darlene. The deputy's hat in `fourth` 8 is the only "authority sides with the threat" beat, and it comes in the aftermath. Fine as is. Fix 4 (the refilled bottle) makes it his oversight, not belief.
3. **Opal's motive is fog, not ambiguity.** Nothing hints *why*. "The family always gives her something" is the only hint. Make it a clue: in `fourth` 8 she asks for the **blue quilt Granny made** (`fourth` 3 already sets it up). She sat with Granny too. Now the reader knows what she collects.
4. **`tea` 4 "looked at the empty pan and smiled at me"**: which pan? Darlene poured out a cup. Use "looked at his cup and smiled at me". Also `tea` 1 "he's too sleepy to tell": since he hasn't drunk the tea yet, cut "sleepy" ("he didn't even notice"), or it reads as if he's already dosed.
5. **Why doesn't Marlys suspect the first owl?** `tea` 5 / `home` 5: add half a line ("I figured somebody'd kept it for a pet") so a professional who saw cut primaries two years ago doesn't look careless.
6. **Ending title = story title.** The end card will read "Sitting Up · Ending 1 of 4 · Sitting Up". Rename it, e.g. **Till Light** (Opal's own phrase in `mirror` 8, turned around) or **Eggs at Sunup**.
7. **`sunup` via `side` loses the crown burning.** The shared ending never mentions it, and the C3 option text ("Burn that crown in the stove") is all the reader gets. That's acceptable. If you want the payoff, the only clean way is a separate ending node for the `side` route under the same title (check that build/wallpaper allow it), with its own first line: "it went up like straw. he watched it go and his breathing slowed down." Paths stay at 40 or under.
8. **The hook latch is set up only in `out` 2.** On home>yard>mirror, "hooked from the inside" is new information. It's self-explanatory, but one word in `start` 9 ("she sits in his room with the door hooked") would plant it for all paths.
9. **"Persimmon Hill"** is also the name of a real Western-heritage magazine (National Cowboy Museum). The risk is low, but an invented name like "Sassafras Knob Raptor Rescue" would be safer.

## Structure, paths, tricks
- 8 paths × 40 messages (taps included): at the limit, so any additions need equal cuts.
- Phone tricks per path: tea routes have `silence 6`, home routes have `knock 3`, and the Fourth Night adds `silence 8`. Every path has at least 1, and there are 3 in total. OK.
- App Store: Pa's death is offscreen, there's no gore, no children, the owl isn't hurt. 16+ is fine. Fix 2 removes the vomiting tap.

Fixes 1–5 plus 7 and 8 are about an evening's work. After them I'd expect 8.5.

## Round 2 (fresh critic, 2026-12-19)

Reread all 8 paths start to finish. Build `--check` is clean; every path is 40 messages (taps included) with 3 choices; tricks: silence 6 (`tea`), knock 3 (`home`), silence 8 (`fourth`), so every path has 1–2 and there are 3 in total.

### Round-1 must-fixes
1. **Token count:** resolved. Knocks "three nights ago", owl "last night", crown tonight; rule is "the night the third one shows, you go" (start #11); the description's "two nights after three knocks" now matches; "The Fourth Night" counts from the knocks; Granny "went the night the crown turned up" (`sunup` #7).
2. **Supper coffee:** resolved by removal. No second drink anywhere; the C2 option is "Cold water on your face… don't sit down" and `awake` #1 matches. No vomiting tap.
3. **No call for help on 6 of 8 paths:** resolved. Marlys calls the sheriff's office on every path before C2 (`tea` #6, `home` #6). The delay is now a judgment call, not a lone far-off deputy: "was anybody hurt? not yet", and the dispatcher knows Opal, so a deputy comes at seven. Why Marlys doesn't drive up is planted in start #2 (a red-tail on fluids, alone at the rescue) and paid off at dawn ("My volunteer just came in").
4. **Deputy accepts "peaceful":** resolved. The bottle has thirty in it again by morning (`fourth` #8), and the deputy came "at seven, like they said".
5. **Darlene's name:** resolved (start #1).
6. **Shared-ending contradictions:** resolved. `crown` #4 "he's asleep now. he's fine"; `fourth` #1 is plain exhaustion, true on both routes; `sunup` #4 no longer asks her to keep a crown that the `side` route burned.
7. **"Let me in" (Two Knocks):** resolved. Opal stands silent by the gate with a lantern where Pa can see it; nobody knocks or asks to be let in. C3 is "burn the crown" vs "go bring her in yourself". Same price, different beat.
8. **Spiked drinks (Tonic):** resolved; only the heart pills in the tea remain, which is the engine. The avoid-list line is updated.

Should-fixes taken: Opal's voice (pulse book, "the Lord's got no use for a sitter that's asleep on her feet"; "honey" only in her last line in `mirror`); motive hint (she asks for Granny's blue quilt); "looked at his cup"; "he didn't even notice"; Marlys's "I figured somebody had kept it for a pet"; ending renamed **Till Light**; hook latch planted in start #9; rescue renamed Puckett Knob. Not taken: a separate `sunup` node for the `side` route (accepted in round 1 as optional).

### New problems (all minor)
- On The Fourth Night, when Darlene goes silent at ~3 a.m., Marlys only "calls them back". A reader may ask why she doesn't leave the hawk and drive the hour. It's covered by the setup and the "like they said" line, but it's the weakest moment of realism left.
- The dispatcher's "Opal sat with my mamaw" leans a little toward "everyone trusts the villain". It's one line and the office still sends a deputy, so it reads as small-county texture, not a pattern.
- Wide Open via `yard`: "she stopped" (#1) is slightly vague when Darlene is outside at the window; the reader fills it in.
- Every path sits at exactly 40 messages: no room left for additions.

**Score: 8.5 / 10: PASS.** The timeline holds everywhere, the threat's rules are all on the table before the forks, and the two worst echoes (spiked drink, "let me in") are gone. The new lantern-at-the-gate beat is quieter and scarier than the door scene it replaced.
