# Catch Trial: critic review, round 1 (2026-12-19)

**Score: 8.0 / 10. REVISE** (pass is 8.5). This is Mara's best idea in a while and her first story that isn't about a family, a partner or a home. The premise is new to the catalog: the sense you trust most has been lying to you, and a real clinical test proves it. The fair-play clues land before the reveal and readers will catch them: Dorrie always on her right, the phone on the right ear, "mine" heard as "yours". The audiology is mostly right too: catch trials, masking the better ear, ABR electrodes, a CROS aid. The problems are fixable with line swaps. (1) The best near-miss (Clear) breaks the physics of her good ear. (2) The good ending is chosen without a rule that says why it should work. (3) "Why not call her, on the left ear?" has no answer. (4) The last line of Clear repeats the core beat of Two Knocks and Haunted. (5) Three small medical overclaims.

I read all 9 nodes and all 8 paths. `build.py --check` passes. Path lengths, taps included: **40 on every one of the 8 paths.** So every fix below has to **replace** a line, not add one (or cut a line from `start`, which is 15 long before the first choice).
Each path has 3 choices. There are 4 endings, and Crossover is the good one. Clear is a survival with a near-miss. Phone tricks: silence 5 in `start` (on every path), deleted 3 in `typed`, knock 2 in `paper`. That's 3 in total (≤5), and every path has 1 to 3.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "what did you yell right before? the exact word" → "I heard yours". It lands in 3 messages. |
| Chills | 8.5 | "it said now. in my voice", "everybody on my right has always sounded a little like me", "it's never had to talk to me as itself before", "you'll have to sit on my right". |
| Threat logic | 7 | The rules are clean in the notes. In the text, rule 6 (CROS is safe) is never planted, and Clear breaks rule 1 (MF 1, MF 2). |
| Pivotal choices | 8 | C1 (tell / type) and the lobby C3 are excellent. The `paper` C3 tilts *against* the good option (MF 2). |
| Endings | 8 | All four differ in meaning. The titles are good and all four are paid off in the text ("Catch Trial" itself is paid off in `start` #6). |
| Chat realism | 7.5 | The talkback mic is a great reason to type in the booth. Outside the booth the reason is weak (MF 3). Dorrie texts while driving (SF 3). |
| American English | 8.5 | "the kitchen" isn't used, but "paddle", "warm up" and the lowercase panic all sound natural. |
| Author style | 9 | Quiet, everyday, a beige public place. The tiny mismatches are noticed by the reader before the hero. That's pure Mara. |
| Rules 8/9 | 10 | Nothing sexual, no children, no romance, no gore. Fear 2 is honest. |
| Rule 15 (variety) | 7 | New setting and reader. But the voice-copying beats lean on Two Knocks, and the "seat beside her" beats lean on You Two (see below). |

## The questions you asked

**Is "something on her right that heard for her" another double or companion presence (You Two, Long Life), or an "entity"? It's an entity, not a double. Three beats pull it toward the shelf's existing presences, and those need trimming.**
- **Not a double.** It takes nobody's face, body, coat or place in a line. Nobody else perceives it, and nothing is counted, seated or seen. The skeleton isn't You Two (a presence others see and the hero doesn't) and it isn't Long Life (a fetch with the hero's face as a death omen). It's a sensory parasite with one clear rule: it is her right-side hearing, and it edits.
- **But it is a "someone"** with a want (to keep her to itself) and a rival (Dorrie). For Mara it's allowed, since she isn't banned from entities. But it overlaps in three places:
  1. **Voice-copying lure (Two Knocks, Haunted).** `clear` #8 "it says you're right behind me. it's saying it in your voice" is almost word for word Haunted ("It's saying my name. In your voice.") and the Two Knocks premise ("speaks in your voice"). As written, the thing *originates* speech in borrowed voices (also in `lobby` #3, where the receptionist "never even looked up", and in `white_noise` #4, where his mouth isn't moving). That's a voice-mimic, not an editor. See MF 4.
  2. **The seat beside her (You Two).** `listen` #6 ("you've had six years… it's the only one who's always been there") plus the last line of Right Side ("you'll have to sit on my right. it's always been your side") make the threat a rival for the place next to her. You Two's skeleton is "a presence that fills a place beside you". This one is different enough (auditory, and Dorrie is real), so keep it, but don't add more "your side / my side" beats.
  3. **For Mara's own shelf:** a jealous thing that isolates her from her friend ("you only put up with me", "she doesn't want you") is a controlling partner in disguise (Birdie). Since it isn't human that's acceptable. Just don't make it any more romantic or possessive than it is.
- **Proposed reshape (small):** keep it an **editor of real sound**. It changes real words on her right, one word, then several. It speaks on its own only when nothing real is on her right, and then only in *her* voice (that's already rule 4, and it's the story's best idea). It never invents a sentence in someone else's voice while their mouth is shut, except after it has taken the left ear (White Noise, which is the earned escalation). That cuts the Two Knocks overlap and makes the rules tighter.

**Is the single-sided congenital deafness test described plausibly? Mostly yes, with three overclaims.**
- Right: a catch trial (silent trial), masking the better ear when retesting the worse one, an ABR with electrodes on the forehead and behind the ears that "can't be faked", a CROS aid (a mic on the dead side, a receiver on the good ear), no newborn screening in 1982. The order is right too: if her right ear "responded" normally, no masking was needed at first. A flat ABR is what makes him go back and mask. That's a nice, accurate touch.
- Overclaims: see MF 5.

## MUST-FIX

1. **`clear` #4: she would hear a backing truck's beeper in her good left ear.** A reverse alarm is roughly 97–112 dB. A normal left ear hears it from anywhere in the lot. The real hazard of one-sided deafness is the reverse: **you can't tell where a sound is coming from.** That fact is better horror, so use it. Replace #3–4 with:
   - #3 "something's beeping. I can't tell where. it said clear. on my right"
   - #4 "a man just yanked me back by my bag. a delivery truck, backing up, right there. on my right"
   - And make #6 "…forty years of crossing streets and it always told me where things were. that's why I never knew. there's nothing coming now and it keeps saying clear". That also explains why she never noticed her deafness, which the story currently doesn't. (Also, "thirty years" for a 44-year-old is low.)
2. **The good ending is chosen against the only rule the reader has.** `paper` #6 says "the cros takes whatever's on my right and puts it in my left. my left is the one thing it's never had". That's a reason *not* to fit it, and nothing says why it would be safe. Rule 6 (it can get into the left only through shapeless noise, and can't change words that are already there) lives only in the notes. Plant it before C2 on both routes. `told` #6 and `typed` #6 are the same line, so change it in both: "the static in my left has a shape now. like shhh, with little words in it. it's never once changed anything on my left. only this hiss, because the hiss has no words of its own". Then `paper` #6 becomes a fair weighing: "the cros puts real voices in my left. real words. it can't change those. but it'll be right there next to them".
3. **Why not call, phone to the left ear?** `start` #15 ("the one way I can reach you that it can't get into") is true in the booth (talkback mic), but in the lobby, the lot, the car and the corner chair a call held to the left ear is real sound in an ear it can't edit. The reader will ask why. One line fixes it, tied to rule 5. Phone audio has hiss in it. Put it in `lobby` #6 (replace): "don't call. a phone's all hiss under the voice. I'm not putting hiss in my good ear again". `crossover` happens in the clinic and the car, and `listen` / `typed` stay in the booth, so they're covered by the talkback mic.
4. **`clear` #8 repeats the Two Knocks / Haunted last beat** ("…in your voice"). Replace it with an edit of real speech, the story's own mechanic. For example: "the man who grabbed me is still standing on my right. I can see his mouth say are you ok. I hear go ahead. it's clear." Same count, same chill, and its own rule. Optionally soften `lobby` #5 the same way: "she looked up and smiled at me and said something. it wasn't that", so the receptionist really spoke and was edited.
5. **Medical overclaims (3 swaps, no new lines):**
   - `start` #8: an ABR shows **no nerve response**. It can't show that a nerve "never formed". That takes an MRI, and in a 44-year-old with a new one-sided finding the first thing an audiologist thinks of is a tumor on the nerve. Change to: "nothing on the right. no response at all. he wants an MRI, but with no other symptoms he thinks I was born without the nerve. that ear may never have heard one single thing in my life". That's honest and keeps the dread.
   - `paper` #2 clipboard: "YOUR RIGHT EAR HAS NO NERVE RESPONSE. WHATEVER YOU HEAR ON THE RIGHT IS NOT COMING FROM THE EAR."
   - `paper` #1 is shared by both routes. On `typed` she never told him anything, so he has no reason to start writing notes. Make #1: "he's at the window. I pointed at my right ear and shook my head. he's tapping the glass with his pen" (knock 2 stays). Then the clipboard works on both routes, because he's read her behavior and the ABR.
6. **`right_side`: Dorrie gets there impossibly fast.** In `lobby` #4 she's "twenty minutes out". Four Dorrie messages later, `right_side` #6 says "I'm in the lot". Make it plain that time passes. Replace `right_side` #2 with "it's been fifteen minutes. just the tv on my left. normal sound. this is so quiet". That keeps the count.

## SHOULD-FIX

1. **`told` #4: the desk phone is left hanging.** "he's got the desk phone and he looks scared of me". Who is he calling? It never pays off in `paper` or `lobby`. Either cut it ("he's standing up. he looks scared of me") or pay it off in `lobby` #1 ("he was on the phone saying my name").
2. **The phone in the booth.** Audiologists usually have you put your phone away, and it can interfere with the ABR. One clause in `start` #5 helps: "…so I'm typing. he waved at me to put it away. I didn't".
3. **Texting and driving.** Dorrie texts from her car (`lobby` #4, `clear` #7, `right_side`), and Margo texts "in my car" with the thing saying "turn around" (`crossover` #6). Make Dorrie dictate ("talking this into my phone, I'm driving") or pull over, and put Margo "in my car in the lot".
4. **`listen` #5 "It was your ball. I yelled MINE anyway"** slightly contradicts `start` #2 ("Same as always"). It reads as if Dorrie admits fault. If that's intended (she wasn't blameless), fine. If not, "It was my ball. I yelled MINE, and I've said sorry twice anyway."
5. **Crossover's chill** is good, but the good ending is very gray ("never going to stop"). That's allowed by the rule (she's safe, she can tell it apart), but consider ending on her *choosing*: "it says turn around, she doesn't want you. it's my voice and I can tell. I'm still driving to the courts". The last two lines can stay.
6. **The silence in `start`** is perfectly placed. The deleted message in `typed` is the best use of the trick yet, because Margo is deleting *its* words. Keep both.
7. **Avoid-list:** it already has this story's entry. Add "a voice that speaks in the reader's voice" as a catalog-wide ban after this one (Two Knocks, Haunted).
8. **Names and places:** Tucson (a real city, fine), palo verde (a tree). Tuckett Hearing & Balance and Bramlett Park are invented, and Margo, Dorrie, Imrie and Kesh are all unused. No brands. Pickleball is a sport, not a brand. Fine.

## Why texting, node by node

- `start`, `typed`, `listen`, `paper`: talkback mic. Works.
- `told`: she has just spoken aloud, and texting Dorrie is the private channel. Works.
- `lobby`, `clear`, `right_side`: needs MF 3.
- `crossover`, `white_noise`: in the clinic or car. Works after MF 3 (phone hiss).

## Every path at a glance

| Path | Ending | Holds? |
|---|---|---|
| told→paper→crossover | Crossover | Yes, once MF 2 plants rule 6 |
| told→paper→white_noise | White Noise | Yes |
| told→lobby→clear | Clear | Only after MF 1 (beeper physics) |
| told→lobby→right_side | Right Side | Only after MF 6 (clock) |
| typed→listen→crossover | Crossover | Yes. `crossover` #1 explains the CROS |
| typed→listen→white_noise | White Noise | Yes |
| typed→paper→crossover / white_noise | both | Yes, once MF 5 fixes `paper` #1 |

All MF fixes are line swaps, and no path goes over 40. With MF 1–6 done, I'd expect **8.6–8.8**.

## Round 2 (2026-12-19, fresh read of all 9 nodes and all 8 paths)

`build.py --check` passes. **All 8 paths are still 40**, because every fix replaced a line. 3 choices on every path, 4 endings, and Crossover is the good one. Phone tricks are unchanged (silence 5, deleted 3, knock 2: 3 in total, and every path has 1 to 3). Every choice still reads as Dorrie's own message.

**Round-1 must-fixes:**
1. **Clear and the beeper: resolved.** #3 "something's beeping. I can't tell where. then on my right, in my voice: clear", and #6 "it always told me where things were. that's why I never knew". The physics is right now, and the story finally answers how a 44-year-old never noticed she was deaf in one ear. That makes this the strongest near-miss on Mara's shelf.
2. **Rule 6 before C3: resolved.** `told` #6 and `typed` #6 (the same line) say it has never changed anything on her left, only the hiss, because the hiss has no words of its own. `paper` #6 is now a fair weighing ("it can't change those. but it'll be right there next to them"). The good ending follows from a rule the reader has seen.
3. **Why not call: resolved.** `lobby` #6 "don't call me. a phone's all hiss under the voice". It's tied to rule 5, and the reader learned it two nodes earlier.
4. **"In your voice": resolved.** `clear` #8 is now an edit of real speech: she sees his mouth say "are you ok" and hears "go ahead. it's clear". The receptionist really spoke and was edited (`lobby` #5). The thing is an editor everywhere except White Noise, where it has earned the left ear.
5. **Medical claims: resolved.** The ABR line says "no response at all" and has him order an MRI while only suspecting a missing nerve. The clipboard says "NO NERVE RESPONSE… NOT COMING FROM THE EAR". `paper` #1 (she points at her ear, he taps the glass) works on both routes.
6. **Dorrie's clock: resolved.** Right Side #2 has "it's been fifteen minutes".

The should-fixes are done too: the desk phone is cut, she ignores the "put the phone away" wave, Dorrie dictates while driving, Margo texts from her parked car, `listen` #5 no longer has Dorrie admitting fault, and Crossover ends on a choice ("I'm coming to the courts anyway"). The catalog-wide ban on "a voice in the reader's voice" is now in the avoid-list.

**New problems (all small, none blocking):**
- `told` #4–6 is three Margo messages in a row, and two of them start with "it's never…". That's acceptable in a quiet booth, but #5 could be trimmed in translation.
- `lobby` #6 is the longest line in its node and carries two ideas ("it heard me tell on it" and "don't call"). It works, but only just.
- The White Noise mouth-not-moving beat is still a voice speaking for a person whose mouth is shut. It's earned by the escalation, and the reader is told the left ear is gone first, so it stays.

**Score: 8.8 / 10. PASS.**
