# Asked Nothing: critic review, round 1 (2026-12-19)

**Score: 7.5 / 10. Revise** (one round; the fixes are short).

| Item | Score | Note |
|---|---|---|
| Hook | 8.5 | "does anybody else have a key" → "is someone there?" "like you do" works. |
| Chills / tension | 8.5 | Silent Night as she passes, the lid jumping, "I hadn't answered her yet". |
| Threat logic | 6.5 | The rule is elegant, but two endings break it, and the obvious exploit is never closed (fixes 1–4). |
| Pivotal choices | 8 | Every choice has a reason and a cost. `lot` and `standing` share C3, which is fine. |
| Endings | 8 | All four differ in meaning. The good one has a fair chill. Did It Move needs fix 1. |
| Chat realism | 7.5 | Gil texts while plowing. Petra writes long messages next to the thing (fix 6). |
| American English | 9 | Clean. "hon", "Grange hall", "county road", "9 degrees". |
| Author style | 9 | Pure Wren: a place, a pencil log, rules gathered from facts. |
| Rule 8 | 10 | No gore, no kids, no brands. Silent Night is public domain. |
| Rule 15 (variety) | 7 | It is a hidden rules story: the lid is a rules handoff from dead tuners, "asked nothing" = "don't ask". That makes 5+ Wren rules stories. "Spoken words feed it" is close to Two Knocks' "can't enter unless invited". The mechanic itself is new, so it passes, but the next Wren story should not be a rules story. |
| Phone tricks | 9 | The missed call is the reason to text. Silence+knock and the deleted message come at the peaks. |

**Is "is someone there?" the first yes?** Yes, and it is the best idea in the story. But the text never says so. The reader gets the locked door as the proof and has to work out the title beat alone.

## Fixes (numbered, by node and message)

1. **`did_it_move`: she disappears without being asked anything.** That breaks rule 2 (it can't act unasked) and rule 3 (typed words are nothing). "is it going to take me" is typed and deleted, so nothing should take her. Have her say it aloud too. Example: replace "I can't make my mouth work…" with "I asked it. I didn't mean to. I whispered 'are you going to take me'", then the deleted message "it said yes". Gil then finds the hall empty. This is also the clearest 1958 echo.
2. **`start` #13: say the first yes outright.** After "locked." add one short Petra line before the theory: "and I asked if someone was there. now someone is." Then "gil I think it only answers questions…". It is the hook of the story, so don't leave it to inference.
3. **`start` #8 comes too early.** "it hears anything that gets said out loud in here" comes before she has any evidence (that is #13). Change it to "DON'T call. don't make me answer out loud. I'll explain. type". Gil's line "you there? can you hear me?" can stay as the reason in the notes, or give it to Petra later in one line.
4. **Close the exploit in `still_here`.** Readers will ask "so just ask 'am I outside?'" or "are you home?". Before her last message, add one line in which she tried and it doesn't undo the first yes. For example: "I said 'am I outside?' and for one second I was. then I was back. hers came first". Also check the last instruction: if the strip is in (the `standing` route), say why "is she gone?" still matters. It does if the thing is out by the curtain, so keep "it's still by the curtain" in one line.
5. **`home` #2, "the lights just went out":** by rule 2 it can't do that, so it reads as a cheat. Make it the storm: Gil says "whole Corners just went dark. line's down on the county road". That's one line, and he is the right person to know.
6. **`next_december` #5, "Bonnie just came in. I couldn't stop her."** On the `cross → home` route Bonnie never arrived, and Petra never tried to stop her. Make it route-neutral: "Bonnie just came in the front with a box of lights. she called out…".
7. **`whos_playing` #4–6: why did nobody ask "are you home?" in three days?** Gil knows the exact words. Add one reason, for example in #3: "Bonnie took her key back and locked up. she won't let anybody in till Saturday", or Gil: "Bonnie wouldn't give me the key. said I'd lost it too".
8. **Gil texting from a plow.** Give him one line, "pulled over", at the first long exchange (`start` #14: "pulled over. I'm 30 min out…"). Then his fast replies read as believable.
9. **`start` #13 is a long block.** Split it after "locked." (it pairs well with fix 2): Gil "??", then the theory.

Keep as is: the lid log, "I don't think it has anything to turn", "it wants me to ask what that was", the Saturday cut on "does it want to dance?", and the final "like I know my own phone number".

# Round 2 (2026-12-19)

**Score: 7.9 / 10. REVISE** (one ending, two messages; everything else is ready).

I checked all 9 fixes and every one of the 8 paths. `build.py --check` passes. Paths are 39–40 messages including taps, with at most 3 phone tricks each.

| Item | R1 | R2 | Note |
|---|---|---|---|
| Hook | 8.5 | 8.5 | Unchanged and still strong. |
| Chills / tension | 8.5 | 8.5 | "it said yes" deleted is a better peak than before. |
| Threat logic | 6.5 | 7.5 | Fixes 1–5 and 7 close the old holes. One new hole in Still Here (must-fix 1). |
| Pivotal choices | 8 | 8.5 | Every choice has its facts first. Fix 3 makes the order of proof clean. |
| Endings | 8 | 8 | Next December and Did It Move are now airtight. Still Here has a gap. |
| Chat realism | 7.5 | 8.5 | "pulled over" and the split #12–14 work. |
| American English | 9 | 9 | |
| Author style | 9 | 9 | The lid with signatures only is better. Petra working out Marsh's question herself is pure Wren. |
| Rule 8 | 10 | 10 | |
| Rule 15 (variety) | 7 | 7.5 | Softer now that the lid gives no instructions. Still a rules story. |
| Phone tricks | 9 | 9 | |

## Fix check
1. Did It Move: **done**. She asks the question aloud, and the deleted "it said yes" follows rule 4. Gil finding only the phone is clean.
2. First yes said outright: **done** (#13 "now someone is.").
3. #8 no longer gets ahead of the proof: **done**.
4. Still Here exploit: **partly**. "am I outside?" is covered, and "it hears everything" explains the last instruction. But the bigger exploit opened (must-fix 1), and "hers came first" clashes with the story's own rule (must-fix 2).
5. Storm, not the thing: **done**. Gil is the right person to say it.
6. Next December fits every route: **done**. "the cold's gone" works in the dark (`home`) and with the lights on (`coat`). Bonnie walking in fits both.
7. Who's Playing: **done**. The key, "first time anybody's been in since Wednesday", and "beat me to it".
8. "pulled over": **done**.
9. Split: **done**.

Route check: Next December (`home`, `coat`), Did It Move (`home`) and Who's Playing (`coat`, `lot`, `standing`) are logical from every route. The felt is "that old red felt" whether it was woven in or left in the case. Gil's ETA, the keys and the coat match each route. Still Here works from `lot` and `standing` as far as the teleport goes. The issue is what Petra doesn't do afterward.

## Must-fix
1. **`still_here` #7–10: nobody tries "are you home?"** The whole story has taught the reader that this question is the fix. In Still Here, Petra is standing next to the piano. On the `lot` route the strip is in her case right there. She writes "you can't. just listen", and Gil, who said "say the home thing" in Did It Move, says nothing. Readers will shout it at the screen. Close it in the existing messages so the count stays at 40. For example:
   - Gil #9: "say the home thing. I'm almost there"
   - Petra #10: "I did. every string hummed, it's home, the felt's in. and I'm still here. a yes doesn't come undone. when you get here, don't ever let anybody pull that felt and ask 'is she gone?'"
   That keeps the chill: she is stuck in the hall for good, with it asleep beside her, and the "is she gone?" warning still has teeth. (If the author would rather keep it awake by the curtain, Petra needs one stated reason not to send it home. I couldn't find one that holds up, so I recommend the version above.)
2. **`still_here` #8, "hers came first".** In this story the latest yes always wins: "did it just move?" overrides "someone is there", and "are you home?" overrides both. "First wins" for Petra alone reads like an author rule. Make it about the word Bonnie used: "I said 'am I outside?' and for one second I was. snow on my face. then back. she asked if I'm STILL here. still doesn't stop." Her yes was true for one moment. Bonnie's "still" is a yes that keeps being true.

## Optional
- `whos_playing` #10: "beat me to it" can read as if the guy said "are you home?". "a guy by the punch bowl yelled first. he's laughing. 'does it want to dance?'" is clearer.
- `whos_playing`: Gil has known the exact words for three days and is in the hall before the piano starts. A half line would stop readers asking why he didn't just say it at the door, e.g. #6 "…I came in to tell them. felt like a fool".
