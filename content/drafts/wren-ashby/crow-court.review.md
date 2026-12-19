# Crow Court: critic review, round 1 (2026-12-19)

**Score: 8.0 / 10. REVISE (light)** (pass is 8.5). This is Wren's best break from the "entity with rules" habit: animals acting on what they saw, with an evidence logic (her face with their dead, never his face with the rifle) that the reader can work out and use. The hook, the knock on the cart roof, the "black scarf" over the ditch and "they're teaching them my face" are excellent. It is held back by one fact that contradicts the core logic (`start` #13), one ending that doesn't fit one of its two routes (`marked` from `fenske`), one path where the rule flips without a reason (`drive` → `gone_in`), and a dawn clock that doesn't match the light.

I read all 9 nodes and all 8 paths. `build.py --check` passes. Path lengths with taps: 37–39, all ≤ 40. 3 choices on every path, 4 endings, one good one (Laid Out). Phone tricks: knock 3 in `start` (every path), silence 5 in `car`, deleted 3 in `sack`, missed call in `gone_in`. That's 4 in total, and every path has at least 1.

| Item | Score | Note |
|---|---|---|
| Hook | 9 | "how does it end" / "because I'm the one in the middle". |
| Chills | 9 | Silent ring, "I take a step and three hundred crows take a step", the windshield going dark, the pellet, the key, the young ones. |
| Threat logic | 7 | The evidence logic is clean, but #13 breaks it, and `gone_in` from `drive` contradicts `car` (must-fix 1, 3). |
| Pivotal choices | 8.5 | C2 in `cart` (give back the dead / let them see him) is a real moral fork. Every option has a reasonable motive. |
| Endings | 8 | Four different outcomes: free, justice by proxy, endless court, death. `marked` doesn't fit the `fenske` route (must-fix 2). |
| Chat realism | 8.5 | Short lines in danger, "phone's on silent" is a clean reason. `drive` has her texting while driving (should-fix 3). |
| American English | 8.5 | Lena reads right. Kirsty reads right as a Scot ("ringing", "round", "Nan"). |
| Author style | 9 | Folklore, place, the reader assembles the rules. No elder rulebook: Kirsty has two lines of lore. |
| Rules 8/9 | 9 | Dead birds and the attack are offscreen, no gore. |
| Rule 15 / brief | 8.5 | New reader, new setting, no entity. Note: Wren's last story (Sitting Up) also turned on a bird; space them on the shelf. |

## The checks you asked for

### Animal killing by the boss: tone OK? Yes.
The killing is never shown. It's a fact told once (`start` #10), a count (#12) and a smell (`sack` #3). Nothing is described dying. The cruelty belongs to the villain and the story clearly sides against it ("you can't just shoot them whenever you feel like it"). The attack in *Turned* is offscreen ("they went in"), and he lives (hospital). That's fine for 12+/16+. Keep it this way: don't add descriptions of wounded birds or of what the crows did to Fenske.

One wording fix: "they're federally protected, you can't just shoot them whenever you feel like it" is half true. American crows are covered by the Migratory Bird Treaty Act, but Indiana has a legal crow season (as far as I know it starts July 1 and runs through August, then again in winter), and the notes put the story in August. So in August, Fenske's shooting could be legal with a license. That ties into must-fix 4: move the story to June, outside the season, and the line becomes true. Or change the line to what is illegal in any month: "shooting out a truck window, no license, and he doesn't want golfers seeing it".

### Is the Shetland exchange-student reader plausible? Yes, with two small fixes.
UK teenagers do go on US high-school exchange years (Rotary and similar programs), and a farm host family in Indiana is typical. Kirsty knows Two-Toes from Lena's posts (`start` #8), her lore is two lines from her Nan (#2, #14), and she says she doesn't know what decides it. That's the right amount. The 5-hour difference is right (11:20 BST = 6:20 EDT).
- `start` #1 "kirsty it's lena odell": if Kirsty follows her posts and has her number, the name shows. A surname intro reads like a stranger. Make it "kirsty it's lena" or give a reason ("new number").
- Ages: the notes have Lena 17 in 2009 and 33 now. 2026 − 2009 = 17, so she's 34. Notes only, but fix them before translation.
- Optional: one Shetland word in Kirsty's mouth ("peerie", "da craa") would make her a person and not just a nationality.

### Is the crow behaviour plausible enough? Mostly, if the story stays honest that the ring is folklore.
True to life: crows recognize and remember individual human faces for years, mob a face they link to danger, teach it to young that never saw the event, gather around their dead, communal summer roosts of hundreds, and gift-giving to a feeder (there are documented cases). Not true to life: real crows mob *loudly*. A silent ring of 300 is the folklore part, and that's fine because the story names it as folklore. The notes say "no entity, just birds", but the silent court, the crows laying out their dead in a row, and a mob that sends a man to hospital are beyond real behaviour. That's acceptable for horror at fear 3. Don't sell it as pure science in the preview or prologue, and it isn't sold that way now.

## MUST-FIX

1. **`start` #13 contradicts the core logic.** "they've never seen his. just the truck." Fenske owns the course and opens the pro shop at 7 every day (#4), so the crows see his face every morning, walking from the truck to the shop. The whole story turns on a narrower fact: they've never seen his face *with the rifle*. (`fenske` #6 says exactly that.) Rewrite #13: "they've never seen him with it. he shoots from the cab at dusk, window down, and they only ever see the truck. they go dead quiet when it comes up the drive."
2. **`marked` doesn't fit the `fenske` route.** From `fenske` C3 "Text him. Tell him to leave the rifle…", *Marked* opens "ok / they came back down around me… they sat there till it got dark". It never says what Fenske did (did he read it? leave?), and "sat there till it got dark" at a golf course on a working day, with golfers coming at 7, doesn't fit. On the `drive` route it fits (her own driveway). Fix: replace `marked` #1 "ok" with a line that works for both routes, or give the `fenske` C3 its own first line. For example, split the first message so the `fenske` route reads "sent. he read it. looked at the poles, looked at me, got back in and drove off." Then change #2 to "they came back down around me. all of them. they sat there all day, and at dark they went home to roost like nothing happened". If you can't make one line fit both, send `fenske` C3 to a short bridging node. The paths are at 38–39, so replace lines, don't add them.
3. **`drive` → `gone_in`: the rule flips without a reason.** In `car` she walks 40 yards with the ring stepping around her and nothing happens. At home, the choice "Walk, don't run. Twenty feet." gets her killed. The reader has no fact that makes the second walk different, so the ending feels arbitrary. That breaks the lesson "the rules an ending stands on come before the fork". Give `drive` #6 the difference, tied to what the good ending teaches (don't touch their dead, don't handle them): "they're on the steps. on the mat. I'd have to step through them to get to the door." Then the choice reads "Go now… step through them, slow", and *Gone In* follows from touching them. Or "the sack's in my trunk. I threw it in this morning to dump it" if you want it tied to the dead.
4. **The dawn clock doesn't match the light.** The notes put the story in August. In mid-August, sunrise in south-central Indiana is about 6:55–7:00 EDT, so at 6:20 it's barely civil twilight. Crows are still at the roost, and "it's dark in here" (`car` #4) has no contrast because it's dark outside too. Two ways out: (a) set it in late June (sunrise about 6:15–6:20), which also fits "this summer's babies, still begging" in *Marked* and puts it outside the Indiana crow season (fixes the federal-protection line above); or (b) keep August and move the clock by 40 minutes (7:00 start, Fenske at 7:45, Kirsty "twenty to one" BST). Put the month into the text once (prologue or #4: "June", "first day of the heat"), because now it only lives in the notes.

## SHOULD-FIX

1. **`start` #10 is a dump.** Fenske, the purchase, the pellet rifle, the 7th tee, the law, the bagging, the sack, the burn ban: eight facts in one message. Split it with a Kirsty line ("He makes *you* pick them up?"). Since the path is at 39, merge #5 and #6 or trim #9 to make room.
2. **`gone_in` #6 "You rang me. You said you wouldn't make a sound."** An outgoing call that Kirsty didn't answer makes no sound on Lena's end. The line seems to say the call made the noise that set them off. It's actually stronger as Kirsty realizing Lena *tried to talk*, which means she was past caring about sound: "You rang me. You said you couldn't make a sound out there." Or "You rang me. You never ring."
3. **`drive` #2–6: she's texting while driving** on a county road with a flock alongside her. Plausible at a crawl, but give one anchor: "stop sign" before #3, or "doing 15" in #2.
4. **`laid_out` #8 "I'm not going to text him"**: on the `sack` route nobody has mentioned texting him. It still reads, but "I'm not going to warn him" lands without needing the other route.
5. **`turned` #8 "his truck key"**: he made it into the cab, so the key was in the ignition or his pocket. Suggested: "he dropped his keys running for the cab. this morning they were on my windshield." Or keep it as is and accept it as uncanny.
6. **The coffee can of gifts** (`start` #9, wallpaper "cup") is set up and never used in a choice or ending. The gold earring "once" begs a question (whose?). Either pay it off (in *Marked*, the can is empty one morning; in *Laid Out*, the pellet goes in the can) or cut the earring.
7. **Prologue and `start` #2 both define the craa's court.** The prologue could give a different detail instead (Kirsty's Nan, Lerwick, the bean field).

## Names, places, brands
- "Grindle Hill" golf: searched, no real course found. Brayfield, Indiana: not a real town. Bloomington (hospital, no name) is fine.
- Names checked in `content/stories/en` and the drafts: Lena, Odell, Kirsty, Halcrow, Fenske are unused.
- No repeat in `content/stories/en`: no crows, golf or animal-judgment story. (Long Life mentions a crow in passing only.)

## Verdict
Fix must-fix 1–4 (one rewritten line in `start`, one line in `marked`, one fact in `drive`, the month/clock) and this passes. None of the fixes add messages.

## Round 2 (2026-12-19)

**Score: 8.8 / 10. PASS.** I reread all 9 nodes and all 8 paths. `build.py --check` is clean. Lengths 37–39 (unchanged: every fix replaced a line). 3 choices on every path, 4 endings, one good (Laid Out). Phone tricks: 4 in total (knock 3, silence 5, deleted 3, missed call), at least 1 on every path. All choices read as Kirsty's own messages ("Text him" is advice to Lena about a third person, which the rule allows).

### Round-1 must-fixes
1. **`start` #13: resolved.** "they've never seen him with the rifle. he shoots from the cab, window down, so all they ever see is the truck." It now agrees with `fenske` #6 and with Fenske opening the pro shop every morning.
2. **`marked` on the `fenske` route: resolved.** No "till dark" on a working course ("they sat with me all day, everywhere I went, and at dark they flew home to roost"). Fenske's fate is on the page and fits both routes: "Fenske left the rifle behind the seat and never got it out again. he tells people the crows just quit the course. they didn't quit. they moved to me." On `fenske` that's him taking her text; on `drive` it's simply what happened at the course.
3. **`drive` → `gone_in`: resolved.** The difference is a fact before the fork: "at work they moved when I moved. these aren't moving", packed on the steps and the mat; the option is "If they won't move, step through them." *Gone In* now follows from forcing through the court, not from the same slow walk that worked in `car`.
4. **Dawn clock / month: resolved.** "the last week of June" in the prologue; sunrise about 6:20 makes "it's dark in here" a real contrast, "this summer's babies, still begging" fits, and the law line is now true ("it's not crow season, so it's not even legal"). Also fixed: "kirsty it's lena" (no surname); Lena 34 in the notes (17 in fall 2009).

Should-fixes taken: 1 (the #10 dump split by Kirsty: "He's shooting them on a golf course? What happens to the dead ones?"), 2 ("You said you couldn't make a sound out there"), 3 ("doing ten", "stop sign"), 4 ("I'm not going to warn him"), 5 ("his keys. he dropped them running for the cab"), 6 (earring cut; the coffee can pays off in *Marked*: "he took it all back, one thing a morning"), 7 (prologue now gives Kirsty's Nan and the bean field, not the definition).

### New problems (none blocking)
- `start` #13 is now the densest line (her face, his rifle, the cab, the truck, the quiet). Every clause is load-bearing for C2/C3, so keep it; Kirsty's line before it already breaks up the dump.
- "they go dead quiet when it comes up the drive" next to a flock that is already silent: it means "they're noisy all day and go quiet for the truck". Readable. Low.
- `drive` #6 is long for a woman in a parked car with a flock on the mat, but she's sealed in and still. Accept.

**Verdict: passes.** Ready for the independent critic.
