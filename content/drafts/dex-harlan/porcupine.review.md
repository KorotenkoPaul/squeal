# Safe Word: critic review, round 1 (2026-12-19)

**Score: 7.6 / 10. REVISE** (pass is 8.5). It's a sharp Dex premise with a fresh, smart engine: nothing she says counts, so the truth itself is the danger. The real threat is a scared man with a record, not the game. The opening is fast, the clocks (60:00, the 40:00 "trunk ride", the deputy) are good, and *No Footage* ("hes got my house key") and *Out the Back* (the plastic sheeting) land. But the title and the preview text carry a sexual reading that this app can't afford, the watch texting doesn't survive the hood and the camera as written, and three links in the chain are missing (why she looks like Brooke, why Dwyer says "change of plans" on the `safeword` route, whose record).

I read all 9 nodes and all 8 paths. `build.py --check` passes. Path lengths with taps: 38–39, all ≤ 40 (seven at 39, so every fix must replace a line). 3 choices on every path, 4 endings, two with her alive and free (Safe Word, Out the Back). Phone tricks: missed call in `start` #3 (every path), silence 6 in `told`, knock 3 in `room`, silence 8 in `off_books`. That's 4 in total, and every path has at least 1.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "gwen call 911 grabbd in the lot. van" plus the open car door and coffee on the gravel. |
| Chills | 8 | "she said you'd say that", "van time, brooke", the plastic sheeting, the house key. |
| Threat logic | 6.5 | Must-fix 3–6. |
| Pivotal choices | 8.5 | C1 (tell the truth / play along) is the best kind of fork: the honest choice is the dangerous one. |
| Endings | 8 | Distinct. *Off the Books* has a missing cause on one route (must-fix 5). |
| Chat realism | 7 | Watch + hood + camera don't add up (must-fix 2). |
| American English | 8.5 | Clean, terse, Dex. |
| Author style | 9 | Timers, tactics, real-world police and doors. |
| Rules 8/9 | 6 | The title/frame (must-fix 1). Otherwise no violence onscreen. |
| Rule 15 / brief | 8.5 | Not a robbery or con, new reader, new setting. |

## The checks you asked for

### Does the title / "kidnap package" premise carry sexual connotations? Yes. It's a real App Store risk, so it's a must-fix.
"Safe word" is the best-known term from BDSM. Here it sits next to: a woman hooded and zip-tied by two men, a room labeled INTERROGATION, a paid "grab" fantasy, and a preview that says "They've been told she'll fight, and that she'll swear it's a mistake. They've been told to ignore everything she says except one word." Put together, a reviewer or a parent reads that as consensual non-consent, and the line "she said you'd say that" (`told` #2) as men dismissing a woman's "no". The story itself is clean, but the store page shows the title and the description first. Rule 8 says nothing sexual beyond a hint, and this one hints by its name. Real "extreme haunt" businesses also use "safe word", which ties the story to a real, controversial kind of business.

**Rename it. Proposed: "Porcupine"** (best: odd, memorable, it is the word itself, but the reader only learns its meaning on one route, so it's not a spoiler). Alternatives: **"Wrong Brooke"**, **"Ask Your Captors"** (from the sign on the exit button). Then:
- In the text, change "safe word" to **"stop word"** or **"code word"** everywhere (`start` #6, #7, prologue, and choices). "nothing counts but the stop word".
- Rename the ending *Safe Word* to **"Great Job, Brooke"** (from `safe_word` #6) or "Porcupine" if that isn't the title.
- Rewrite the preview so it doesn't lead with "ignore everything she says": e.g. "Joss got to the lot behind the old bank five minutes early to see a storefront for her bike shop. A van from an escape-room company got there early too. Somebody paid them to grab a woman in a green jacket, and to treat everything she says as part of the game."
- Prologue: drop "hood and all". Keep "you choose a word that stops everything."

### Can she really text from a watch with zip-tied hands? With wrists tied in front, yes: the free fingers of one hand reach the other wrist, and a cellular watch keyboard or Scribble works. It's slow and typo-heavy, which the texts already show. But three things break it as written (must-fix 2):
- **She's hooded** (`start` #4, #6). She can't see a watch screen. Give her the classic gap: "can see my hands under the hood".
- **Her phone is in the purse they took.** A watch with no phone nearby texts only if it has cellular. The purse is in the same van and later in the booth, so it may work by Bluetooth, but one word settles it: "this is my watch. cell one".
- **The room has a camera and "they hear everything"** (`start` #12). A crew that took her purse would take a watch, and a camera would see her tapping it for 20 minutes. Give the reason once: "sleeve over it. they never checked my wrist" (in #4) and "back to the camera" (in #12).

## MUST-FIX

1. **Title, the words "safe word", preview and prologue** (see above).
2. **Watch, hood and camera** (see above). Replace lines, don't add them: fold "can see my hands under the hood" into #4, "sleeve over it, back to the camera" into #12.
3. **Joss never matches Brooke on the page.** The notes say the client described a blond ponytail and a green jacket. The text never says Joss looks like that. When Gwen sees "a blond woman in a green jacket" (`along` #3), the reader has to guess why that matters, and on the `safe_word` route "you look different without the shades" depends on it entirely. Add it to Gwen's line: "A blond woman in a green jacket, Joss. Same as yours." And earlier, "they think im somebody named brooke" could become "they keep calling me brooke. green jacket. ponytail".
4. **"and dwyer finds out he kidnapped a real person. with a record"** (`start` #15) reads as if *Joss* has a record. That's the line the whole threat stands on. Rewrite: "and dwyer finds out he grabbed a real person. he's got a record, gwen". Also make the motive heavier, because going from "wrong booking" to "drive you somewhere" is a big leap for a legal business's employee. One clause does it: Mikey's line in #10 → "you cant catch another charge, you're on parole".
5. **`off_books` from `safeword`: "change of plans" has no cause.** On this route Dwyer never finds out (Joss stays Brooke, he's running the scripted trunk ride), and "his phone keeps ringing. he looks at it and doesnt answer" (#3) means he got no news. Then why "change of plans" and gravel away from town? Fix #3 to work for both routes: "his phone keeps ringing. he read a text. looked at me for a long time". On the `dock` route he already knows, so the line still works. Also, on the `dock` route, what did Mikey do? The choice was "Stay behind Mikey. two against one", and Mikey vanishes. Replace #1 "ok" with "mikey just stood there and let him" (fits only `dock`; for `safeword` this is the same node, so use "nobody stopped him", which fits both).
6. **`out_back` #3 "vans coming around the building"** doesn't fit the `dock` route, where the van is already behind the building at the dock with Dwyer in it (`dock` #3). Neutral line: "van's moving. its coming after me".
7. **`room` #4 "hes at the door" with knock 3.** Dwyer runs this room. The door is padlocked from his side (`no_footage` #6). Why would he knock and then talk through the door instead of opening it? Make the haptic a padlock, not a knock: "padlock rattling. hes at the door" (knock 3 still works as the sound), and #6: "hes working the padlock. talking through the door. 'brooke. we're gonna take a little ride'". That also gives the C3 clock: she has the seconds it takes him to open it.

## SHOULD-FIX

1. **Brooke's timing.** She was due to be grabbed at 10:15. Joss was grabbed at 10:10 in the same lot. Say once that Brooke arrived after the grab, so the reader doesn't wonder why she didn't see it: `along` #3 "…just pulled in at the far end of the lot".
2. **Why doesn't Gwen call Lockjaw's office at once** (or ask the 911 dispatcher to)? The text answers it (Dwyer would find out), but only on the `along` route, as the cost of C2. Give Gwen the thought before C1 so the reader sees why she doesn't: replace #14 "Just tell them who you are!" with "I'll call their office and tell them" → #15 Joss: "no. then dwyer finds out…" It sets up the same fear and makes the `along` C2 option read as a real risk.
3. **`room` #5, the hinged poster** appears for the first time right before the choice. That's allowed, but plant "a WANTED poster" in the room description at `start` #8 ("INTERROGATION painted on the wall. a wanted poster. big red clock") so it pays off a detail and isn't invented on the spot.
4. **`safe_word` #6**: she's free with her purse at a gas station. A friend would call now. "they drove me to the gas station… Im not calling. Im shaking too hard to talk" or just accept it; low priority.
5. **"Lockjaw"** is also a Marvel character's name (a teleporting dog in *Inhumans*). It's not a business name, so the risk is low. If you'd rather avoid any brand echo, "Deadbolt Hollow" (the notes' fallback) works.
6. **The deputy's reach.** A reported kidnapping with a known address would bring more than one deputy. "the county's sending a deputy" is fine for a small county, but "the only car on this side of the county" would remove the question.

## Names, places, brands
- "Lockjaw Escape" (two searches): no real escape-room company found. Millbank, Ohio: no real town found (there's a Milbank in South Dakota). Route 33 is a real Ohio highway, which is fine (a road, not a brand).
- Real "kidnap experience" businesses exist. The prologue describes the kind without naming one, which is fine. Don't name or echo any real one.
- Names checked in `content/stories/en` and the drafts: Joss, Ballard, Gwen, Toomey, Mikey, Dwyer, Brooke, Haskett are unused.
- No repeat in `content/stories/en`: no escape rooms or kidnap-for-hire.

## Verdict
The skeleton is good, and C1 is one of Dex's best forks. Rename it and reword the store-page text (must-fix 1), make the watch survive the hood and camera, and close the gaps in 3–7. All of these replace lines without adding any. Then this passes.

## Round 2 (2026-12-19), now "Porcupine" (id `porcupine`)

**Score: 8.7 / 10. PASS.** I reread all 9 nodes and all 8 paths. `build.py --check` is clean. Lengths 38–39 (unchanged: every fix replaced a line). 3 choices on every path, 4 endings, two good (Great Job, Brooke; Out the Back). Phone tricks: 4 in total (missed call, silence 6, knock 3, silence 8), at least 1 on every path. All choices read as Gwen's own messages.

### Round-1 must-fixes
1. **Title / framing: resolved.** Title "Porcupine", "stop word" everywhere, ending "Great Job, Brooke". The new preview ("booked to pick up a woman in a green jacket at 10:15. Joss is wearing green. As far as the crew can tell, everything is going exactly to plan.") has no "ignore what she says" / "she'll fight" framing; the prologue lost "hood and all". The text also dropped "shed fight", and "she said you'd say that" became "nice try. brooke warned us." No consent-play reading is left on the store page or in the chat.
2. **Watch / hood / camera: resolved.** Gap at the bottom of the hood and "took my purse not my watch. its a cell one" (`start` #4); back to the camera, sleeve over the watch (#12).
3. **Match with Brooke: resolved.** "green jacket blond ponytail, thats me today" (#6) and "a blond woman in a green jacket, same as yours" (`along` #3). "Sitting here since 10:20" also answers should-fix 1 (she arrived after the 10:10 grab).
4. **"with a record": resolved.** "hes got a record, gwen" (#15) and "youre on parole" (#10) make the motive heavier.
5. **`off_books` cause: resolved.** "mikey just stood there" fits both routes (frozen on `dock`, playing along on `client`); "he read a text. looked at me for a long time" gives "change of plans" a cause on `client` (Brooke's call to the office, set up in `along` #5 and paid off in the good ending).
6. **`out_back` #3: resolved.** "vans moving. its coming after me" fits `dock` and `room`.
7. **`room` padlock: resolved.** Knock 3 is now the padlock rattling, and "hes working the padlock. talking through the door" gives C3 its clock; *No Footage* "cut the padlock off" still agrees.

Should-fixes taken: 1 (Brooke's timing), 2 (Gwen offers the office call before C1 and Joss refuses, so C1 option 1 now carries its reason: "They'll find out the second Brooke calls them. Tell them now, while the deputy's coming"), 3 (WANTED poster planted at #8), 6 ("the only county car on this side"). Not taken, acceptable: 4 (gas-station call), 5 (Lockjaw).

### New problems (none blocking)
- `start` #6 is long for a hooded woman in a van (four facts). It reads, and the van is the calm stretch, but it's the longest line before the room. Low.
- Mikey saying "youre on parole" out loud in front of a woman he thinks is a client is a little loose-lipped. It's in character for a nervous kid, and it's the only way she could know. Accept.
- `along` C2 option 2 repeats the office call Joss refused in #14. That's now the point (the reader overrides her and pays for it in `room`), so it's a fair, informed choice, not a trap.

**Verdict: passes.** Ready for the independent critic.
