# Squeal — motion spec for the Swift rewrite

Design team, «Движение 13», 2026-12-22; chat rows 69, 69a, 102a, 102b — chat round 2, 2026-12-26; rows 131d–131h — round 3, 2026-12-26; rows 131i–131l — round 4, 2026-12-26; spec audit 2026-12-26 against `fdd2128` (rows marked «audit»: new rows with letters, corrected numbers, sections 5–6 on gestures, guards, strings and accessibility); second pass the same day against `18e30ad` (rows 2a, 14, 24, 37, 38, 41, 46, 55, 60, 77–82, 85, 98–100, 104, 105, 113 corrected). Taken from the web prototype's code (`web/template.html` on branch
`claude/project-thread-v4m9ny`, after Motion 13), not from memory: every number below is the number in the CSS or the
script, with the line it lives in findable by the words in the "Where" column. Copy also at
`/mnt/project-files/design-team/motion-spec.md`. Owner's decisions with the same numbers: `IDEAS.md` → «Решения по
интерфейсу» (Движение 2–13). Bugs to re-check: `BUGS.md`.

How to read it
- Times are in seconds (s) or milliseconds (ms) exactly as in the code. "Curve" names refer to the tokens in section 1.
- **Interrupt**: what happens when a new touch or a new state arrives mid-animation. "From where it is" = the new
  animation starts from the presented value (SwiftUI does this by default for springs and for `withAnimation` on the same
  property; for `timingCurve` it also retargets but without keeping velocity).
- **Reduced motion** = iOS *Reduce Motion* (`@Environment(\.accessibilityReduceMotion)`). Rule of the app: nothing travels,
  scales or bounces; fades stay; things that only change colour stay.
- Only `transform` (offset / scale / rotation) and `opacity` move in the web wherever possible; keep the same in SwiftUI
  (`.offset`, `.scaleEffect`, `.opacity`, `.rotationEffect`) — never animate frames or paddings unless a row says so.

## 1. The motion family (tokens)

| Token | Web value | Use for | SwiftUI — exact | SwiftUI — interruptible equivalent |
|---|---|---|---|---|
| `--m-move` / `M_MOVE` | `cubic-bezier(.32,.72,0,1)` | anything that travels or changes size: page open, chat slide, rows, the genre oval, Cancel, eyes, glides | `.timingCurve(0.32, 0.72, 0, 1, duration: D)` | `.spring(response: 0.58 × D, dampingFraction: 1.0)` (critically damped; max deviation from the bezier 3.3 % of the travel). E.g. D 0.38 → response 0.22; D 0.34 → 0.20; D 0.30 → 0.17 |
| `--m-in` / `M_IN` | `cubic-bezier(.2,.9,.3,1)` | anything that arrives: text rising, tiles after a genre change, toasts, the page's words, progress fills | `.timingCurve(0.2, 0.9, 0.3, 1, duration: D)` | no close spring (best critically damped fit is 7.8 % off) — keep the timing curve; for interruptions it retargets from where it is |
| `--m-pop` / `M_POP` | real spring, damping ratio 0.7 (4.6 % over and back), as a 27-point `linear()`; fallback `cubic-bezier(.3,1.4,.5,1)` | answers to a touch and small pops: a press let go, tab icon, tile heart, poll dot, chosen reel row, "↓" pill, the sent "nod", toast nod, endings dots | `.spring(response: 0.82 × T, dampingFraction: 0.7)` = `.spring(duration: T / 1.21, bounce: 0.3)` where T is the web duration (peak 1.046 at 0.577 T) | same (it is a spring) |
| bubble spring `SPRING` | per frame, `d .36, z .82` (period 0.36 s, damping ratio 0.82; within 0.2 % at 0.5 s) | a new message's room / frame | `.spring(response: 0.36, dampingFraction: 0.82)` = `.spring(duration: 0.36, bounce: 0.18)` | — |
| bubble pop | `--m-pop` 0.3 s from 0.6, opacity in 0.08 s | the bubble itself | `.spring(duration: 0.25, bounce: 0.3)` on `.scaleEffect(0.6 → 1, anchor: tail corner)` + `.opacity` `.linear(duration: 0.08)` | — |
| slide springs `SLIDE_IN 16`, `SLIDE_OUT 12` | critically damped, ω = 16 /s (arrive, home in ≈ 0.4 s) and 12 /s (leave, off in ≈ 0.15 s) | messages sliding sideways on a part switch / chat opening | in: `.spring(response: 0.39, dampingFraction: 1)`; out: `.spring(response: 0.52, dampingFraction: 1)` | velocity kept; any switch only changes the goal |
| rubber band | critically damped ω = 13 /s, from the finger's speed (± 2500 px/s, scaled by remaining pull) | Favourites, Search and chat over-pull | `.interpolatingSpring` / `.spring(response: 0.48, dampingFraction: 1)` with initial velocity | catchable: a finger takes it where it is |
| panel ease | `1 − (1 − t)³` (= `cubic-bezier(.33,1,.68,1)`), per frame | the chat's bottom panel height, the chat glide to the bottom, the reel settle, the oval/part frame glides, doodles flying in | `.timingCurve(0.33, 1, 0.68, 1, duration: D)` | `.spring(response: 0.74 × D, dampingFraction: 1)` (7.7 % off) |
| close curve | `cubic-bezier(.4,0,.6,1)` | a page or chat going back into its card (symmetric: it retraces the opening) | `.timingCurve(0.4, 0, 0.6, 1, duration: 0.3)` | — |
| exits | `ease-in`, 0.12–0.2 s (`linear` for pure cross-fades) | things leaving | `.easeIn(duration:)` / `.linear(duration:)` | — |

Press family (one for the whole app, Motion 4 + 13): finger down → give in **0.08 s ease-out** (scale and a darkening:
cards 0.97 + brightness 0.92; the hero card and "Read" 0.985; round icon buttons 0.88; choice pills 0.95; wide buttons 0.97
+ brightness 0.9; text-only buttons dim to 50 % opacity instead); let go → back on `--m-pop` **0.22 s** (opacity 0.16 s
ease-out for text buttons); a quick tap still shows ≥ 0.09 s of the dip; a finger that moves 8 px cancels the press.
SwiftUI: one `ButtonStyle` with `configuration.isPressed` → `.scaleEffect` `.easeOut(duration: 0.08)` down,
`.spring(duration: 0.18, bounce: 0.3)` up. Reduced motion: only the darkening / dimming.

## 2. Every animation

Columns: **#** · **Where** · **Trigger** · **What moves** · **Duration** · **Curve** · **Delay / stagger** · **Interrupt** · **Reduced motion**

### 2.1 Launch, tabs, home

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 1 | Launch | fonts ready (≤ 1.5 s) | whole app opacity 0 → 1 (under the eyes splash, row 131i, since round 4) | 0.25 s | ease-out | — | — | same |
| 2 | Launch reveal (home) | first show | label + slider, dots, genre chips, visible tiles: opacity 0 → 1 and translateY 10 → 0 | 0.46 s each | `--m-in` | label/slider 0, dots 0.04, Continue row 0.06 (audit: was missing), genres 0.08, tiles 0.12 + 0.04 per row (only the tiles the first screen can show), max 0.24 s; tab bar not animated; the reveal class is taken off after 0.9 s | runs once | fade only (row 1) |
| 2a | Continue row (R1, Design test "Continue row" A; audit) | Home shown while a story is started (1 … 99 %, more than 3 messages read in a part) | up to 4 cards (one card: full width; several: 82 % each, sideways scroll with snap) between the dots and the genres; it comes only with the launch reveal (row 2); its shape (which stories, which part, the language) is made anew only while Home is covered by a page or a chat — never in sight (BUGS 315); a reading tap only sets the ring's stroke (26 pt ring, track white 14 %, fill #7b57c9) and the spoken % in place | — | — | — | — | same |
| 2b | Continue card press / tap (audit) | finger down | scale 0.97 at once (no 60 ms wait, no darkening) | 0.08 s down / 0.22 s up | ease-out / `--m-pop` | — | tap: the chat opens straight at the saved place and slides in from the right as row 58 (no story page, no cover flight); ignored while a page or chat is open | no scale |
| 3 | Tab bar | tap another tab | old tab cross-fades out on top (snapshot) / kept tab fades in | 0.12 s | linear | — | new tab takes touches at once | same (fade) |
| 4 | Tab bar icon | tab tapped | icon scale 0.88 → 1 | 0.22 s | `--m-pop` | — | restarts | none |
| 5 | Tab bar icon press | finger down on a tab | icon scale → 0.88 | 0.08 s down / 0.22 s up | ease-out / `--m-pop` | down at once (tabs and Read have no 60 ms wait) | lifts on 8 px move | none |
| 6 | Any list, open tab re-tapped | tap the open tab | list scrolls to top | 0.32–0.5 s (320 ms + 0.12 ms per px, max 500; jumps first to 2 screens) | `1 − (1 − t)⁴` | — | a touch or wheel stops it where it is | jump to top |
| 7 | List top edge (Home, Favourites, Search) | scroll 0 → 24 px | a strip in the background colour: opacity 0 → 1 in 5 % steps with the scroll | follows scroll | — | — | — | same |
| 8 | Slider (top of the week) | every 4 s, or a swipe | native paging scroll (snap); dots + "worm" follow every frame | native smooth scroll | system | 4 s between turns; clock stands while a finger is down | finger takes it | instant jump between cards (native `behavior` auto) |
| 9 | Genre chips — oval | tap a chip | the oval's x and width glide to the chip | 160 ms + 0.6 ms per px, max 340 ms | panel ease `1−(1−t)³` | press on another chip: slides over in 0.18 s after a 90 ms wait (or the first sideways move) | follows the finger when dragged; let go → nearest chip | jump |
| 10 | Genre chips — word colour | oval passes the middle | chip text #aaa6c4 ↔ white | 0.15 s | ease | — | — | same |
| 11 | Genre change — grid | genre picked | old grid opacity 1 → 0 | 0.12 s | ease-in | — | a new genre cancels and restarts | grid swaps at once |
| 12 | Genre change — tiles | after 11 | each tile opacity 0 → 1, translateY 18 → 0 | 0.32 s | `--m-in` | 30 ms per row (2 tiles a row), max 150 ms (6th row and on) | restarts on a new genre | swap at once |
| 13 | Tile progress line | a tile with new progress shown | fill scaleX 0 → f | 0.9 s | `--m-in` | 0.15 s | coming back to a tab: no replay; a change while shown: 0.6 s `--m-in` from the old value | no animation |
| 13a | Cover photo arrives (audit) | a cover image is decoded | until then the card is filled with the cover's own tint colour; the photo opacity 0 → 1; a picture already decoded once shows at once (no fade) | 0.18 s | ease-out | — | — | at once |
| 14 | Tile press | finger down 60 ms | scale 0.97 + brightness 0.92 | 0.08 s down / 0.22 s up (the darkening itself switches at once on cards and rows: 14, 15, 111, 122) | ease-out / `--m-pop` | 60 ms before it shows (so a scroll never dips the card); held 80 ms more → 0.96 over 0.5 s (towards the like) | 8 px move cancels | darkening only |
| 15 | Hero (slider card) / "Read" press | finger down | scale 0.985 + brightness 0.92 | 0.08 / 0.22 s | ease-out / `--m-pop` | Read: at once | 8 px move cancels | darkening only |
| 16 | Tile like (long press 0.38 s) | like | card scale 0.96 → 1.08 (at 40 %) → 1 | 0.48 s | `cubic-bezier(.3,1.2,.5,1)` (owner's like, kept) | — | — | none |
| 17 | Tile heart badge — like | with 16 | badge scale 0 → 1.12 (30 %) → 0.97 (50 %) → 1; outline drawn 17–78 %; fill 0.6 → 1 from 66 % | 0.39 s | ease-out; stroke `cubic-bezier(.45,.05,.35,1)` | — | — | appears at once |
| 18 | Tile unlike (long press) | unlike | card 0.96 → 1.03 → 1 (as 16); badge cracks: two halves rotate ∓7° in 45 % (`--m-in`), fade after 45 % to scale 0.8 | 0.32 s (long press) / 0.2 s (quiet) | ease-in | — | — | removed at once |
| 19 | Tile heart (sync) | liked elsewhere | badge `favPop` scale 0 → 1 / `favOut` → 0 | 0.34 s / 0.2 s | `--m-pop` / ease-in | — | — | at once |
| 20 | Pull to refresh — page | pull down at top | page follows the finger with resistance `150 × (1 − e^(−raw/170))` | finger | — | — | — | same (direct manipulation) |
| 21 | Pull to refresh — eyes | let go past the line | lids open (from where they are) | 0.28 s × shut fraction | ease-out | — | — | same |
| 22 | Pull to refresh — blink | eyes open | wait 0.38 s → shut 0.12 s (ease-in) → stay shut until loaded (≥ 0.06 s) → page swapped behind (audit: the new page fades in under two veils of the background colour — above and below the genre row, the row and the eyes' room never fade — opacity 1 → 0, 0.3 s ease-out) → open red 0.22 s (ease-out) → wait 0.5 s; line 64 px, rest 76 px | as listed | as listed | — | a finger holds it down; waits for the page to stand still 140 ms | same |
| 23 | Pull to refresh — way back up | after 22 | page and eyes scroll up together | 0.38 s | `--m-move` | — | a finger takes the page; waits again | jump |
| 24 | Pull to refresh — release without refresh | let go short | page glides back; the eyes shut (lids from where they are → closed, 0.2 s ease-out) | 0.38 s | `--m-move` | — | — | jump |
| 25 | Random reel — pull up at the end | pull past the end | the reel rises with the finger (1:1); the "Pull / Keep pulling / Release" word: new word opacity .25 → 1 + 3 px rise | finger; word 0.18 s | `--m-in` | — | — | word swaps without the rise |
| 25a | Random reel — pulled on past the top (audit) | the reel is out and the finger pulls on | the reel stays where it is; the page stretches `110 × (1 − e^(−o/220))` px for o px of finger travel and springs back when let go | finger | — | — | — | same |
| 26 | Random reel — settle | let go | the strip settles on the nearest row | 120 ms + 90 ms per row | `1−(1−t)³` | — | the page scrolled meanwhile: reel goes (row 28) | jump |
| 27 | Random reel — chosen row | settled | row steps forward (scale) + purple ring opacity 0 → 1 | 0.32 s / ring 0.35 s | `--m-pop` / ease | then 0.38 s wait → the story page grows out of that row (row 33) | another tab: no page | no scale; ring fades |
| 28 | Random reel — put away | page scrolled up while turning | reel sinks behind the tabs, page comes down | 0.3 s | `1−(1−t)³` | — | — | at once |
| 29 | Depth (under an open page) | page opens / closes / swiped / ← home | one dark layer #07060e: opacity 0 → 0.3 and back | in 0.38 s; out 0.3 s; nothing open → 0.16 s | in `--m-move`; out `cubic-bezier(.4,0,.6,1)` (or `--m-move` when the chat slides out sideways); under a finger: follows | — | from where it is (reads its own running value) | at once |
| 30 | Toast | message | opacity 0 → 1, y +10 → 0 | 0.28 s; stays 1.8 s (4 s with an action) | `--m-in` | — | another toast: row 31; same words: row 32 | appears / goes at once |
| 31 | Toast swap | other words while one shows | old: opacity → 0, scale 0.94; new: as row 30 | old 0.12 s; new 0.28 s | old ease-in; new `--m-in` | new starts 0.09 s later | — | at once |
| 32 | Toast nod | same words again | scale 1 → 1.04 → 1 | 0.26 s | ease-out then `--m-pop` | timer restarts | — | none |
| 33 | Toast out | timer ends | opacity → 0, y +6 | 0.2 s | ease-in | — | — | at once |

### 2.2 Story page (preview sheet)

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 34 | Page open (from a card) | tap a tile / slider card / Favourites row / Search row / reel row | the page window: translate + scale from the card's rect (scale = card width / screen), clip from the card's height, corner radius = the card's own (14 px; Search / reel rows 16) → full screen; opacity 0 → 1 by 30 % | 0.38 s | `--m-move` | — | ✕ while opening: turns back from where it stands (close, row 37) | appears at once |
| 35 | Page open (no card in sight) | e.g. a deep link | from translate 4 % / 4 %, scale 0.92, radius 24 | 0.38 s | `--m-move` | — | as 34 | at once |
| 36 | Page content (Text reveal A — the default since 2026-12-26) | with 34 | cover grows with the window; caption + title ride with the window (no animation of their own) — if the card's window does not hold them yet, they fade in once its edge has passed (0.12 s); description, author, parts, Read and ✕ ↺ ♡ as ONE group, opacity 0 → 1, no travel | caption 0.12 s; group 0.2 s | `--m-in` | caption: when the edge passes (tile ≈ 40–60 ms, slider ≈ 100 ms); group from 0.19 s | close: group out 0.1 s ease-in, caption rides the window and fades 0.09 s before the shrinking edge reaches it | none (all there) |
| 36a | Page content — Text reveal "–" (old cascade, Design test) | with 34 | caption, title, description, author, parts, Read each opacity 0 → 1, y 10 → 0; ✕ ↺ ♡ opacity 0 → 1, scale 0.85 → 1 | each 0.34 s; buttons 0.3 s | `--m-in` | from 0.17 s, 60 ms apart; buttons at 0.19 s | close fades them (0.12 s) | none |
| 36c | Page content — Text reveal B / C (Design test) | with 34 | B: caption+title fade in place, then the rest as one group. C: all words one block, opacity + scale 0.985 → 1 | B 0.2 s + 0.2 s; C 0.28 s | `--m-in` | B from 0.15 s / 0.21 s; C from 0.16 s | close fades all (0.12 s) | none |
| 36b | Page content — opening B / C with Text reveal "–" (Design test) | with 34 | B: all at once from scale 0.97, opacity 0 (0.3 s, from 0.18 s). C: title y 26 → 0 (0.38 s from 0.17 s); body y −18 → 0, opaque by 60 % (0.38 s, from 0.19 s, 50 ms apart) | as listed | `--m-in` | as listed | — | none |
| 37 | Page close (✕) | ✕ | content opacity → 0 (default Text reveal A: 0.1 s, ease-in, the caption rides the window, row 36; other variants 0.12 s); window shrinks back into its card (reverse of 34), opacity 1 until 55 %, then → 0 | 0.3 s | `cubic-bezier(.4,0,.6,1)` | content first | still opening: from where it is | goes at once |
| 38 | Page close, card not visible | ✕ after the list moved | the window shrinks to 92 % (offset 4 % / 4 %, radius 24), opacity 1 until 55 %, then → 0 (reverse of 35); content as 37. (The web’s y +60 fade belongs to the switched-off card morph — do not port) | 0.3 s | `cubic-bezier(.4,0,.6,1)` | content first | — | at once |
| 39 | Page swipe right / down (default) | finger | page follows 1:1; let go past 33 % of its width/height or a flick (> 0.5 px/ms) → slides off (0.3 s) and is gone; short → back (0.3 s) | 0.3 s | `--m-move` | — | a finger takes it again | follows the finger; release snaps |
| 40 | Page swipe down — variant A "lift" (Design test) | finger down the page | page scales to 0.75 at a full-height pull (the point under the finger stays under it), corners 24 px; let go > 20 % of the height or a flick (> 0.5 px/ms) → into its card (as 37) or settles (as 38); short → back 0.3 s | 0.3 s | `--m-move` (back), close curve (home) | — | catchable | follows finger |
| 41 | Page ✕ / ↺ / ♡ press | finger down | round button scale 0.88; let go: ✕ springs back; ↺ ♡ bounce 0.88 → 1.08 (at 55 %) → 1 | down 0.08 s; up ✕ 0.22 s, ↺ ♡ 0.32 s | ease-out / ✕ `--m-pop`, ↺ ♡ ease-out | — | — | none |
| 42 | Page like ♡ | tap | circle background → purple (0.2 s); heart outline drawn + filled as row 17 | 0.39 s | as 17 | — | quick unlike: cancels, circle still fades | at once |
| 43 | Page unlike ♡ | tap | heart cracks (as 18, 0.32 s), circle dims; plain heart returns opacity 0 → 1, scale 0.7 → 1 | 0.32 s + 0.18 s | ease-in; return ease-out | plain heart after 0.32 s | a quick second tap likes again | at once |
| 44 | ↺ hold ring (multi-part) | hold ↺ | ring stroke draws round | 0.3 s | linear | — | let go early: winds back 0.3 s `cubic-bezier(.4,0,.2,1)`, fades 0.12 s after 0.26 s | same |
| 45 | ↺ done | hold completes | ring stays 1 s, then fades | 0.45 s fade | ease | 1 s | — | same |
| 46 | ↺ icon | reset done | nothing — the arrow does not turn (owner, 2026-11-09) | — | — | — | — | same |
| 47 | Note beside ↺ ("Hold to start…") | tap ↺ on a multi-part story | note opacity 0 → 1, x +8 → 0, scale 0.96 → 1 (from its right edge) | 0.28 s in / 0.2 s out (out: x +6, opacity 0) | `--m-in` / ease-in | — | — | at once (Motion 13: was 0.3 s move / 0.25 s) |
| 48 | Parts — water (progress fill) | page shown | water rises (height 0 → f) | 1 s | `--m-in` | — | still on a kept page | no water motion, no waves |
| 49 | Parts — waves | with 48 | wave 1 rolls 2.2 s linear × 2 then settles 2.4 s `cubic-bezier(.4,0,.2,1)` from 0.9 s (page) / 1.9 s (tiles); wave 2 rolls 3.1 s × 2, settles 2.2 s from 0.7 / 1.7 s | as listed | as listed | as listed | choosing a calmed part replays | none |
| 50 | Parts — drain | ↺ resets progress | fill height → 0; wave surface holds to 85 % then flattens | 1 s | `cubic-bezier(.45,0,.55,1)` | — | — | at once |
| 51 | Parts — selection frame | tap a part | frame glides to the part | 150 ms + 0.8 ms per px, max 320 ms | `1−(1−t)³` | — | follows a drag | jump |
| 52 | Read ↔ Continue word | part changed | old word cross-fades out, new in | 0.12 s | linear | — | — | same |
| 53 | Part press, wide buttons | finger down | scale 0.97 + brightness 0.9 | 0.08 / 0.22 s | ease-out / `--m-pop` | — | 8 px cancels | darkening only |
| 54 | Endings dots on the page pill | page shown with a newly found ending | the new dot: scale 0.3 → 1, fill from 40 %; a ring scales 1 → 2.6 and fades | dot 0.42 s; ring 0.6 s | `--m-pop`; ring `--m-in` | 0.55 s | plays once (squeal:endsSeen) | filled at once |

### 2.3 Opening a story into the chat

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 55 | "Read" — opening D (default): cover → avatar | Read | a copy of the page cover: words + shade fade (0.14 s ease-out); the copy fades from a circle (0.176 s ease-in); a circle ("iris": circle mask shrinks, image inside scales back up, 12 steps, only scales) flies into the chat avatar (translate + scale) | flight 0.42 s (`CARRY_MS` 440 − 16 ms) | `--m-move`; iris 0.176 s linear steps | — | ← while flying: chat goes home (row 63), doodles freeze | chat appears at once |
| 56 | Opening D — the chat under it | with 55 | chat opacity 0 → 1 by 45 %, y +24 → 0 | 0.38 s | `--m-move` | 60 ms | — | at once |
| 57 | Opening D — the real avatar | with 55 | avatar opacity 0 → 1 at 75 % (one step); the flying copy fades in the last 20 % | 0.44 s | linear | — | — | at once |
| 58 | Opening A (Design test) / any swipe-open | Read, swipe left / up on the page | whole chat slides in from the right (or from the bottom after a swipe up) | 0.34 s | `--m-in` | — | — | at once |
| 59 | Chat wallpaper doodles — fly in | chat opens / part switch | each doodle flies from a random side to its place, rotating up to ±60° less | 0.65–1.0 s each | `1−(1−t)³` | set off randomly over 0.9 s (D: whole fly-in 0.16 s later, `CARRY_WALL`); ≤ 6 new per frame | a part switch: they fall (row 60) | doodles simply there |
| 60 | Chat wallpaper doodles — fall | part switch / a choice closing endings | each falls from where it is under gravity 2800 px/s², spins up to ±40° over 0.8 s | until off screen | gravity | each sets off after a random 0–0.45 s (audit) | the new part's fly-in starts when the last doodle has fallen off screen, and never sooner than 0.2 s after the switch (0.12 s when nothing falls) | none |
| 61 | Chat description (intro) | part switch | old: a copy left where it stood fades out as the fall starts; new: fades in with the arriving messages, after the leavers are off (audit: was "1 s / last 1 s of the fly-in") | old 0.5 s; new 0.4 s + 25 ms per message before it (max +0.15 s) | linear | — | — | same |
| 61a | Chat description (intro) — chat opened (2026-12-26) | chat opens (Read, Continue, tap a tile's chat) | the whole prologue, left aligned (max 78 % wide), fades in as ONE block; nothing of its own moves | 0.28 s | `--m-in` | 0.06 s | — | there at once |
| 62 | Messages sliding sideways | part switch, chat opening with messages | each message x → off its own side (theirs left, mine right) and in | spring ω 12 (out, ≈ 0.15 s) / ω 16 (in, ≈ 0.4 s) | critically damped | leavers 25 ms apart (max 0.15 s); arrivals wait until all leavers are off, then nearest the bottom first, 25 ms apart (max 0.15 s); a chat just opened: arrivals start after 0.24 s; centred items (description, end title) only fade — out 0.15 s + 25 ms steps (audit) | a new switch only changes goals: speed kept, ≤ 20 px run-on | at once |
| 63 | ← in D: chat back into its card | ← | chat: translate + scale + clip into the card it came from (card radius), opacity 1 until 55 % then → 0 | 0.3 s | `cubic-bezier(.4,0,.6,1)` | — | language changed: into the same story's new card | at once |
| 64 | ← in D, no card in sight | ← | chat scale 1 → 0.92, opacity 1 until 30 % then → 0 | 0.3 s | `cubic-bezier(.4,0,.6,1)` | — | — | at once |
| 65 | ← in A | ← | chat x 0 → 100 % | 0.3 s | `--m-move` | — | — | at once |
| 66 | Chat swipe back | finger from the left 24 px edge | chat follows 1:1; let go past 35 % of the width or a flick (> 0.5 px/ms) → off; else back | 2.25 × rest / finger speed, clamped 0.16–0.34 s (no flick: 0.3 s) | `--m-move` | — | catchable anywhere in the chat while it moves | follows finger; snaps |

### 2.4 Inside the chat

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 67 | New message — room | a message arrives | the chat opens room at the bottom (only what does not fit) | 0.36 s (settled 0.5 s) | bubble spring | — | a finger scrolling takes over | at once |
| 68 | New message — bubble | with 67 | bubble scale 0.6 → 1 evenly from its tail corner, opacity 0 → 1 | 0.3 s (pop), fade 0.08 s | `--m-pop` (≤ 2.5 px past full size) | first shown when its 60 % fits the room (≈ 0.1 s); at once where room stands | — | appears at once |
| 69 | "typing…" / "recording…" → message (chat round 2, R2, 2026-12-26) | message ready | the SAME bubble: its frame grows from the dots bubble's size to the message's, from the tail corner (text, voice, long text alike); the dots (mic + timer) stay inside, full and still (own size, never stretched, pinned at the corner that does not move), until the words start, then cross-fade with them (dots = 1 − words) — no frame with neither dots nor words (typefix 2, 2026-12-26: they used to fade out by 0.1 s and the frame grew empty for 3–6 frames); the words are laid out at final width and stand still on the screen where they will rest; they stay at opacity 0 until the frame holds ALL of them (box inside the frame, 0.5 px), then fade in whole — never cut letters (typefix, 2026-12-26: they used to fade in from 0.03 s and showed "send secur\|" for ~10 frames) | frame 0.36 s (settled 0.5 s); dots full until the words start, then out over the same 0.12 s as the words come in (from the frame holding them, ≈ 0.19–0.26 s in) | bubble spring; words `--m-in`, dots its mirror (1 − words), opacity only | — | a finger scrolling takes over (the chat stops following) | at once |
| 69a | "recording video…" → video circle (R2) | circle ready | the circle arrives as row 68 (round: no frame morph); the recording bubble melts where it stood meanwhile | circle as 68; old bubble 0.16 s | as 68; ease-in | — | — | at once |
| 70 | Run corner ("tail") | next message from the same sender | the bubble above: pointed corner 5 px → 8 px | instant, in the frame the new bubble is first visible | — | — | — | same |
| 71 | "typing…" dots | typing shown | bubble arrives (row 68); dots rest 0.24 s; then a wave: each dot y −2.5 px, scale 1.1, opacity .4 → 1 and back; all rest ~half the beat | beat 1.35 s, loop | sine (`cubic-bezier(.45,0,.55,1)`) | dots 0.17 s apart (0.24 / 0.41 / 0.58 s) | removed when the message comes | opacity only (`dotGlow`) |
| 72 | Recording a voice message | "recording…" bubble | mic icon opacity .25 ↔ 1 | 1.2 s loop | ease | — | — | still |
| 73 | Chat glide to bottom | new message while at the bottom; "↓" tap | scroll to the end, never upwards | 0.26 s (default), 0.42 s ("↓") | `1−(1−t)³` | — | a glide in progress continues into the new one | jump |
| 74 | Bottom panel height | panel content changes (answers, end buttons, paywall) | panel height h0 → h1, chat glides with its edge | 0.4 s | `1−(1−t)³` (per frame) | waits for a gliding message; back to a choice: 0.12 s | a new change starts from where it is | at once |
| 75 | Panel content | after an answer / at an end | items opacity 0 → 1 | 0.25 s (end buttons 0.125 s; "Read again" 0.25 s) | ease-out | end: title first, buttons 0.125 s (0.4 s when late) | — | at once (end buttons) |
| 76 | "Tap to continue" breathing | 10 s without a tap | opacity 0.9 → 0.5 → 0.9 | 3.2 s loop | ease-in-out | 10 s | a tap: back to 0.9 from where it is in 0.22 s ease-out; R14 "learned" (audit): after 5 read taps (`QUIET_AFTER`) the words fade to 0 (0.5 s `--m-in`); 10 s without a tap they come back (0.6 s `--m-in`) and breathe from 0.6 s on | no breathing; learned/back switch at once |
| 77 | "Tap to continue" ↔ empty (A; "What do you say?" moved above the drafts, row 77a, 2026-12-26) | a choice | the panel keeps its height; "Tap to continue" goes at once, nothing comes in its place; after the pick it comes back, 0.18 s late | out: instant; back: 0.25 s | ease-out | — | — | same |
| 77a | "What do you say?" above the drafts (A, 2026-12-26) | the first draft grows in | opacity 0 → 1, at the drafts' right edge; picked: fades with the other drafts (0.17 s ease-in) and goes with them | 0.2 s | `--m-in` | with the first draft | back to a choice: comes with the first draft again | there at once |
| 78 | Answers A — drafts arrive | choice reached (a chat opened already at a choice: drafts simply there) | the chat glides up once for all drafts (0.36 s); then each draft in its own place: scale 0.6 → 1 from its bottom-right corner (never more than 2.5 px past full size), opacity 0 → 1; “What do you say?” with the first (row 77a) | glide 0.36 s; each draft 0.3 s, fade 0.08 s | glide `1−(1−t)³`; draft `--m-pop`; fade linear | starts 0.12 s after the choice is reached, or when the last message has finished growing (0.5 s after it arrived) if that is later; first draft 0.06–0.18 s into the glide (when its place clears the panel), next 0.11 s apart | a tap on a draft picks nothing in the first 0.3 s after the choice is reached (0.6 s after the chat opened) | at once |
| 79 | Answers A — nudge | tap on the panel or the chat beside the drafts | each draft scale 1 → 1.035 (at 35 %) → 1 | 0.42 s | `cubic-bezier(.3,.7,.4,1)` | each next 0.07 s later | — | none |
| 80 | Answers A — pick | tap a draft | others (and “What do you say?”): opacity → 0 (drafts also scale 0.92 towards their bottom-right corner), removed at 0.17 s; chosen: glides to its sent place (spring 0.4 s, damping 0.9; re-aimed when the others go); sent colour fades in over the glass, pointed corner already 5 px; “nod” 0.96 → 1 | others 0.17 s; glide ≤ 0.6 s (spring 0.4); colour 0.24 s; nod 0.32 s | ease-in / spring ζ 0.9 / ease-out / `--m-pop` | scrolled > 8 px up: the chat glides down first and the pick goes on 0.28 s later; the other side answers 1 s after the pick | one pick only | at once, colour swap |
| 81 | Answers B / C (Design test) — pick | tap | chosen flies to its sent place (spring 0.42 s, ζ 1; B’s pill turns purple 0.22 s ease-out; C’s flying words get a bubble that fades in over 0.3 s ease-out); the panel picture fades + 6 px down | fly 0.42 s; ghost 0.2 s | spring; ghost ease-in | — | — | at once |
| 82 | Draft / answer-chip pressed | finger down | background rgba(106,75,184,.34) (A), poll option `rgba(123,87,201,.16)`, choice pill scale 0.95 | draft bg 0.22 s, poll bg 0.2 s; pill 0.08 / 0.22 s | ease-out / press family | — | — | bg only |
| 83 | Poll (C) option dot | pick | inner dot scale 0 → 1; option background 0.2 s ease-out, circle fill/outline 0.18 s ease-out (audit) | 0.26 s | `--m-pop` | — | — | at once |
| 84 | Back to a choice (rewind) | "Back to a choice" | the conversation comes down (translateY), messages far above opacity-in | 0.42 s | `--m-move` | 0.12 s lag; when the taken-back answer is not on screen ("far"), the new conversation comes down from 72 px above, fading in, after 0.2 s (audit: was "> 72 px"); the old one goes as its leavers (row 62), downward 15 ms apart (max 0.09 s) | — | at once |
| 85 | Back to a choice — drafts again | after 84 | drafts grow again (as row 78) | 0.3 s, fade 0.08 s | `--m-pop` | 0.2 + 0.42 − 0.18 s + 0.11 s each | — | at once |
| 86 | Scrolled up — new messages stay below | reader scrolled > 96 px up by finger | nothing moves; "↓" pill rises: scale 0.6 → 1, y +10 → 0, opacity 0 → 1 | 0.32 s; opacity 0.12 s | `--m-pop`; ease-out | — | rides with the panel's top edge (0.4 s, panel ease) | opacity only |
| 87 | "↓" pill out | back at the bottom / tap | opacity → 0, scale 0.6, y +10 | 0.2 s | ease-in | — | — | opacity only (Motion 13: was 0.16 s ease-out) |
| 88 | "↓" pill press | finger down | scale 0.88 | 0.08 / 0.22 s | press family | — | — | none (Motion 13: new) |
| 89 | Part progress line (A, default) | a message read | fill scaleX f0 → f1, only forward | 0.5 s | `--m-in` | — | — | jump |
| 90 | Part progress ring (B, Design test) | same | stroke-dashoffset | 0.5 s | `--m-in` | — | — | jump |
| 91 | Part switch — the disc | tap a part number / drag | disc x | 0.32 s | `--m-move` | — | follows the finger while dragged | jump |
| 92 | Part number colour | selected | muted ↔ white | 0.25 s | ease | — | — | same |
| 93 | Chat rubber band | over-pull at either end | whole conversation y | spring ω 13 back | critically damped | — | catchable | follows the finger; snaps back |
| 94 | Deleted message (phone trick) | its time | text cross-fades to "message deleted" (italic + icon) | 0.3 s | ease | — | — | at once |
| 95 | Knock (phone trick) | its time | wallpaper doodles only: y 0 → 3 px (20 %) → 0 (60 %) | 0.24 s × n knocks (1–5) | ease-out | — | — | buzz only |
| 96 | Silence (phone trick) | its time | "typing…" for 1.4 s then fades | 0.2 s | ease-in | 1.4 s | — | at once |
| 97 | Missed call (phone trick) | its time | header "calling…" 1.8 s with two buzzes; no motion | — | — | — | — | same |
| 98 | Voice message playing | play | 30 waveform bars turn from white 35 % to white up to the played share (follows the audio’s time updates); the length label counts up | 0.15 s per bar | ease | — | — | same |
| 99 | Video circle | tap to play (tap again stops) | progress ring (white, 2.4 % of the 210 pt circle, from 12 o’clock) opacity 0 → 0.9; its arc follows the video’s time updates, not animated | 0.2 s | ease | — | a second tap or another clip: ring fades out 0.2 s | same |
| 100 | End of part — ending card dots | a new ending | new dot scale 0.3 → 1, fill #b79cf0 from 40 %; ring 1 → 2.6 fade; all found → every dot scale 1 → 1.5 → 1 | 0.42 s; ring 0.6 s; wave 0.42 s | `--m-pop`; ring `--m-in` | 0.5 s (all found: the other dots from 1.0 s, 0.07 s apart) | — | filled at once |
| 100a | End buttons wake (audit, BUGS 177) | an end reached while reading | "Read again" / "Start over" and the Next story card stand at opacity 0.45 and take no tap for their first 1.2 s on screen (`NEXT_LOCK`), nor any tap less than 0.8 s after the previous tap; then opacity → 1 | 0.25 s | ease-out | the buttons come 0.125 s after the end title (0.4 s when the last message was tall and still growing) | — | switched at once |
| 100b | Next story card (R5, Design test "Next story" A; audit) | tap the card at the end of the last part | the next story's page opens over the chat as row 35 (no card in sight); the chat is taken away under it once the page has finished opening (at most 0.7 s); the Continue row is brought up to date first. Card: accent fill, 14 pt corners, padding 8/14/8/8, cover 48 pt (10 pt corners), "NEXT STORY" 11 pt capitals (+0.12 em, #e6defc 85 %), title 16 pt bold, genre · time 12.5 pt | 0.38 s | `--m-move` | — | — | page at once, chat gone |
| 101 | Paywall | free taps used | panel opens with the last message (row 74); "Subscribe" fades in | 0.25 s | ease-out | words 0.11 s into the panel's opening | — | at once |
| 102 | End / paywall buttons press | finger down | scale 0.97 + brightness 0.9 | 0.08 / 0.22 s | press family | — | — | darkening only |
| 102a | "Delivered" / "Read" (R7, Design test "Message status" A, 2026-12-26) | the reader's message sent | 11 px muted words under its right edge (2 px below, 4 px in): opacity 0 → 1; the bubble's 15 px for them open with its room (row 67) | 0.2 s in; "Read" 1.4 s later (old word 0.12 s out, new 0.2 s in) | `--m-in`; out ease-in | 0.35 s after the tap (answer A 0.45 s, B/C 0.65 s) | the other side's next bubble: words fade 0.12 s, their 15 px become that bubble's room (nothing moves down); drafts / ending leave them | no fade |
| 102b | Header status (story `status`, 2026-12-26) | after a message with `status` | the word under the name changes ("last seen 3:04"); typing / recording / calling still show while they last | instant | — | — | — | same |

### 2.5 Favourites

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 103 | Row swipe | finger left | row x follows 1:1, the red "Remove" layer moves with it; word appears 24 → 80 px of width | finger | — | — | — | same |
| 104 | Row snap open / closed | let go (flick wins over position) | row x → −104 px (open: the 96 px red button + 8 px gap) or 0; red layer and word with it | 0.34 s | `--m-move`; word opacity 0.2 s | — | a new finger takes it | snaps (Motion 13: no 0.34 s slide) |
| 105 | Row remove (tap Remove or full swipe) | remove | row slides out left (0.34 s); 0.22 s later the gap closes: red scales by height from its top edge + shifts with the rows; word fades 0.08 s from 0.14 s; rows below glide up | 0.34 s | `--m-move` | word 0.14 s | — | list redrawn at once |
| 106 | Rows below glide (FLIP) | any removal / insertion | translateY dy → 0 | 0.34 s | `--m-move` | — | — | at once |
| 107 | Unliked on its page, then ✕ | page lands in its row (row 37) | row waits 0.12 s, then opacity → 0, scale 0.96 (0.2 s, ease-in); rows below glide up (row 106); a genre heading left empty fades with it | 0.2 s + 0.34 s | ease-in / `--m-move` | 0.12 s | — | at once |
| 108 | Undo toast (Design test "Undo remove" A) | after a swipe removal | toast "Removed · Undo" (row 30), 4 s | 0.28 s | `--m-in` | — | — | at once |
| 109 | Undo | tap Undo | rows below make room (0.34 s, `--m-move`); the row opacity 0 → 1 from scale 0.96 (0.28 s, `--m-in`); a returning heading fades in 0.2 s | 0.28 / 0.34 s | as listed | 0.06 s | — | at once |
| 110 | First-time swipe hint | Favourites shown with rows, 1.2 s still | top row x → −72 (0.34 s), red shows 0.5 s, back | 0.34 s × 2 | `--m-move` | 1.2 s; back after 0.84 s | any touch before: no hint | none |
| 111 | Row press | finger down 60 ms | scale 0.97 + brightness 0.92 | 0.08 / 0.22 s | press family | 60 ms | 8 px cancels | darkening only |
| 112 | Empty state | Favourites empty | picture, title, hint: opacity 0 → 1, y 10 → 0, scale 0.98 → 1 | 0.6 s | `--m-in` | 0 / 0.1 / 0.18 s | — | at once |
| 113 | Empty state — "hold" picture | with 112 (once) | the raised square: scale 0.714 (= its resting size) until 0.11 s → 1.03 at 0.50 s → 1 at 0.65 s, holds to 1.04 s → back to 0.714 at 1.48 s; grey `#5f5b7d` → light `#a7a3bb` 0.11–0.50 s and stays; heart badge appears at 0.65 s, scale 0 → 1.12 (0.74 s) → 1 (0.79 s); white outline drawn 0.69–0.92 s; fill opacity 0 → 1, scale 0.6 → 1, 0.85–1.04 s; heart stays | 1.8 s (times from its start) | square `--m-in` (each step); colour ease; badge ease-out; stroke `cubic-bezier(.45,.05,.35,1)`; fill ease-out | starts 0.35 s after the page appears | — | still, at rest (no heart) |

### 2.6 Search

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 114 | Field focus | tap the field | fear dial and list dissolve in place | 0.12 s | linear | — | — | same |
| 115 | Field ring | focus | 1.5 px ring #9b7ff0 | 0.2 s | ease | — | — | same |
| 116 | Cancel in | searching | Cancel's box grows (max-width 0 → 90, margin 0 → 12) with the word held at its right end (slides in from the screen edge); opacity 0 → 1 | 0.28 s; opacity 0.2 s | `--m-move`; ease | — | — | opacity only |
| 117 | Cancel out / dial back | Cancel | reverse of 116; dial back from y −8, opacity (0.25 s); list fades in | 0.28 / 0.25 s; list 0.16 s | `--m-move` / ease / ease-out | — | — | opacity only |
| 118 | Typing results | each key | results swap instantly (no animation, as iOS) | — | — | — | — | same |
| 119 | Nothing found | empty result | owl peeks up 24 px | 0.3 s | `--m-in` | 0.05 s | — | still |
| 120 | Fear dial | drag / tap | native snap scroll; side words dim (opacity by distance) | native | system | — | — | same |
| 121 | Fear dial first-time hint | first Search visit, 1 s still | dial words x 0 → −34 px (43 %) → 0 | 1.05 s | `--m-move` both ways | 1 s | a touch speeds it ×4 | none |
| 122 | Search row press | finger down | thumb brightness 0.92, row scale 0.97 | 0.08 / 0.22 s | press family | 60 ms | — | darkening only |

### 2.7 Menu

| # | Where | Trigger | What moves | Duration | Curve | Delay / stagger | Interrupt | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 123 | Menu ⇄ Languages | tap Language / ← | title, owl and rows: out opacity → 0 (0.16 s ease-in), swapped in place, in 0 → 1 (0.24 s ease-out) | 0.4 s in all | ease-in / ease-out | — | — | same (fades) |
| 124 | Menu ← appears | Languages shown | ← opacity 0 → 1 | 0.35 s | ease | — | — | same |
| 125 | Language picked | tap a language | tick opacity 0 → 1 (0.2 s), scale 0.6 → 1 (0.3 s `--m-move`); 0.15 s later the list folds back (row 123) | 0.3 s | `--m-move` | 150 ms | — | tick fades only |
| 126 | Menu tile / row press | finger down | scale 0.97 + brightness 0.9 | 0.08 / 0.22 s | press family | — | — | darkening only |
| 127 | Menu ← press | finger down | scale 0.88 | 0.08 / 0.22 s | press family | — | — | none (Motion 13: was an instant 50 % dim) |
| 128 | Menu tile art | subscription switched | line art colour | 0.4 s | ease | — | — | same |
| 129 | Owl on the Subscription tile | always | legs swing twice every 7 s (scaleY .72, ±6°) | 7 s loop | ease-in-out | right leg 0.32 s later | — | still |
| 130 | Design test letters | tap | background → purple, colour → white | 0.2 s | ease-out | — | — | same |
| 131a | Story page ↺ (2026-12-26) | a reset leaves nothing read | ↺ fades out where it stood (shown only with progress) | 0.2 s | `--m-in` | — | — | gone at once |
| 131b | Story page endings list (2026-12-26, "Endings list" A) | page opens with an ending found since it last showed | the pill's "???" fades out and the ending's name fades in, a background layer fades from grey to purple; the pill keeps the name's width | 0.32 s (the "???" 0.2 s) | `--m-in` (the "???" ease-in) | 0.62 s from the tap | — | the name at once |
| 131c | Home shelves (2026-12-26, "Shelves" A) | the grid is complete / Home covered after reading | shelves put in or made again below the first screen — no motion; sideways scroll with snap | — | — | — | — | same |
| 131d | Chat time-skip line (round 3, R20, story field `later`) | the reader taps on to a `later` message | its room opens with the bubble spring (as 69, chat follows the bottom); then the line fades in where it rests — never scaled | room: bubble spring; fade 0.28 s | linear fade | after the room is there (or 0.16 s) | from where it is | at once |
| 131e | Search filter chip (round 3, R18, "Search filters" A) | tap | purple layer under the words fades in / out; press scale 0.95 (press family, as the answers) | 0.18 s; press 0.08 / 0.22 s | ease-out; press family | — | from where it is | colour at once, no scale |
| 131f | Search list after a chip (round 3, R18) | a chip turns on/off | the list is made anew and dissolves in (as after Cancel) | 0.16 s | ease-out | — | the newest wins | at once |
| 131g | Slider card line + progress (round 3, R24, "Slider line" A) | Home built | no motion of its own; the progress line fills as the tiles' (row of the tile bar) | — | — | — | — | — |
| 131h | "How scary?" caption (round 3, R17) | Search visits 1–3 | none (static); gone from visit 4 | — | — | — | — | — |
| 131i | Launch splash (round 4, BUGS 327) | app start | the eyes (112 pt wide, 4 % above centre, on `#26243f`) are there from the first frame; when home is ready the splash fades out over home as home fades in (rows 1–2 play under it); the eyes go a little faster than the splash's colour | splash 0.25 s, eyes 0.15 s | ease-out | — (home ready = fonts in or 1.5 s, then 2 frames) | — | same fade (opacity only) |
| 131j | Card heart A (round 4, BUGS 328, "Card heart" A) | like / unlike | as row "heart badge" (pop 0.34 s, pen draw 0.39 s, crack 0.2/0.32 s) — the same motion, only the look changes: white ♥ 18 pt, no circle, shadow `0 1 2` 55 % + `0 0 5` 35 %; B = the purple 39-pt circle as before | as before | as before | — | as before | at once |
| 131k | Fear dial edges (round 4, BUGS 329) | always | none (static mask): each side's last 24 pt from 12 % to 0, full from 28 % in; the chip row's "more" fade ends with the same 24-pt tail | — | — | — | — | — |
| 131l | Voice loading ring (round 4, BUGS 331) | tap play, sound not yet playing | thin ring (2 pt, 28 % of the circle) round the 34-pt play button turns; fades in only after 0.15 s; goes on `playing`, pause, error | turn 0.8 s a round (linear, endless); in 0.2 s after 0.15 s delay; out 0.12 s | linear / ease-out | 0.15 s | a second tap stops: ring out 0.12 s | ring stands still (no turn), same fades |

## 3. Things that do not animate (on purpose)

Typing in Search (results swap per key); the run corner (row 70); tab bar during launch; the like/unlike of a heart badge
under Reduce Motion; the keyboard (system); scroll positions restored when a kept tab comes back (instant, nothing laid
out anew); the chat's time stamps (none exist).

## 4. Accessibility notes that go with the motion (Motion 13)

- VoiceOver: while a story page or a chat is open, everything under it is hidden from VoiceOver (web: `aria-hidden` on the
  app and on a page under its chat; Swift: `.fullScreenCover` / navigation do this) — and `inert` too since round 4 (BUGS 330): no focus, keyboard or tap reaches it; it is
  given back the moment the page/chat starts to leave, so a card tapped meanwhile opens.
- Toasts are announced (web: one polite live region, `role=status`; Swift: `AccessibilityNotification.Announcement`).
  The Undo toast stays 4 s — in Swift keep it on screen while VoiceOver focus is on it.
- The "↓" pill reads "New messages, 3" (count included); it is hidden from VoiceOver when not shown.
- The endings pill reads "Interactive, 4 endings, 1 of 4 found" (its dots are decorative).
- Chat messages are read in order as they arrive (web: `aria-live=polite` on the log). Swift: post an announcement per
  new message and prefix it with the sender's name ("James: …") — the web does too since Motion 14 (BUGS 310: the name
  is the alt text of an empty `::before`, never seen); a video circle reads "James: Video message: …".
- Hit targets ≥ 44 pt everywhere (web: invisible extended areas; Swift: `.contentShape` / `.frame(minWidth: 44, minHeight: 44)`).
- Text: secondary lavender `#a09cb7` (was #9b97b3) — 4.6:1 on the field colour `#34315a`, 5.6:1 on the background.
  Use Dynamic Type in Swift; the web was checked with every font size × 1.3 at 375 pt: nothing overlaps, the page's
  endings pill drops its first word as on narrow phones, tiles wrap titles to two lines.

- (audit) Every VoiceOver label is in the app's language (16 labels, tabs too — also after a language change; BUGS 334);
  the voice button says "Pause voice message" while the sound loads and plays (BUGS 333); the Continue card reads
  "Continue · Part 2: <title>, 40%"; the Design-test segments say "Off" for "–".
- (audit) Kept tabs that are hidden (Search / Favourites / Menu while another tab shows) are only `aria-hidden`, not
  `inert` — chosen for smoothness in BUGS 207; Swift's `TabView` keeps them alive and out of VoiceOver by itself.

## 5. Gesture rules, guards and timings (audit 2026-12-26, from `fdd2128`)

The numbers that decide *whether* something happens. Same columns for every row: rule · number in the web · where in
`web/template.html` (search words) · SwiftUI.

| Rule | Web | Where | SwiftUI |
|---|---|---|---|
| Press shows late in scrolling lists | 60 ms after the touch (tiles, slider, Favourites/Search rows, Menu); at once on tabs and Read; a quick tap still dips ≥ 90 ms; tile held 80 ms more → 0.96 | `PRESS_SEL`, `pressEnd` | `ButtonStyle` + `.simultaneousGesture`; a `ScrollView` already delays touches — check it is ≈ 60 ms, not 150 |
| Any press cancelled by movement | 8 px | `pointermove … > 8` | `DragGesture(minimumDistance: 8)` cancels the style |
| Long press = like (tiles, shelves) | 380 ms, 8 px cancels; one light haptic | `longPress(` | `.onLongPressGesture(minimumDuration: 0.38, maximumDistance: 8)` |
| ↺ hold = start every part over | ring starts 150 ms after the touch, fills in 300 ms with a growing buzz; let go earlier = a tap (only the current part, with the note) | `beatT`, `holdT` | `LongPressGesture(minimumDuration: 0.45)` + `.onChanged` for the ring |
| Pull to refresh (Home) | only from `scrollTop ≤ 0.5`; vertical must win (a sideways move or the genre row takes the touch); page shows `150 × (1 − e^(−raw/170))`; line 64 px, rests 76 px; goes up only when the page has stood still 140 ms; the click under the finger is eaten (60 ms) | `LINE = 64, REST = 76` | `.refreshable` with the owl/eyes overlay (ios/RESEARCH.md) — keep the 140 ms "still" rule for the way back up |
| Rubber band (Favourites, Search) | starts after 6 px at an edge; shown `H × (1 − 1 / (d × 0.55 / H + 1))`; back on a critically damped ω 13 spring from `clamp(v × (1 − |pull|/H) × 0.5, ±2500 px/s)`; a finger within 4 px catches it; a touch that only stopped the spring is no tap (its click eaten 80 ms) | `rubberBand(`, `K = .55` | the system `ScrollView` bounce |
| Story page swipe away | right or down; past 33 % of the width/height or a flick > 0.5 px/ms (lift variant A: 20 %); a finger resting > 100 ms before lifting = no flick; the page's own swipe left / up opens the chat (from right / bottom, row 58) | `go = d > size * (lift ? .2 : .33) || v > .5` | custom `DragGesture` on the sheet; predicted end translation for the flick |
| Chat swipe back | from the left 24 pt edge; past 35 % or > 0.5 px/ms; duration `2.25 × rest / speed` clamped 0.16–0.34 s when faster than 0.25 px/ms, else 0.3 s; catchable while it moves | `EDGE = 24`, `fling` | `NavigationStack` edge swipe is close; if custom, keep the numbers |
| Favourites row swipe | opens at −104 pt (96 pt button + 8 gap); red word shows from 24 to 80 pt of pull; flick (> 0.4 px/ms) wins over position; a swipe past 60 % of the row’s width removes; first-time hint once after 1.2 s still | `OPEN = 96, GAP = 8` | `.swipeActions(edge: .trailing, allowsFullSwipe: true)` |
| Genre chips | a press on another chip slides the oval after 90 ms or at the first sideways move; let go → nearest chip | `slideOver, 90` | `matchedGeometryEffect` oval + `DragGesture` |
| Slider | turns every 4 s; the clock stands while a finger is down, the page is hidden, a page/chat is open, a pull runs, or at launch | `SLIDE = 4000` | `TabView(.page)` + a `Timer` that pauses on the same states |
| Chat taps that do not read on | first 0.5 s after the chat opens; the second tap of a double tap (within 0.3 s, during the first 1.2 s); 0.45 s after an answer is picked; any tap while a chat is leaving | `early()` | one `isAcceptingTaps` flag in the reader model |
| End buttons | none for 0.45 s after they show (`endEarly`); "Read again" / "Start over" / Next story: 1.2 s and never within 0.8 s of the previous tap (rows 100a) ; a part is wiped only once the reader has really read on | `NEXT_LOCK`, `TAP_GAP` | same timestamps in the model |
| Paywall buttons | no tap for 0.45 s after the paywall shows (fast reading never presses Subscribe) | `payAt … < 450` | same |
| The other side answers after a pick | 1 s, taps do not hurry it | `step(true) … 1000` | `Task.sleep(1 s)` |
| Message waits ("typing…" length) | text `min(1800, 450 + 22 × characters)` ms; voice / video `dur × 1000 + 1100`; missed call 1.8 s; silence 1.4 s + n s; time-skip 0 | `msgWait` | the same function in the reader model |
| Reading time | waits + 3 s per message (`READ_SEC`) | `READ_SEC` | same |
| Progress | a part with ≤ 3 messages read counts as not started (`STUB`), except the part open right now | `STUB = 3` | same |
| Free taps | 100, never shown; one per message; the paywall replaces "Tap to continue" at 0 | `FREE_TAPS` | StoreKit 2 entitlement; counter in iCloud KV (see `design/swift-only.md`) |
| "↓" pill | only after a real scroll (finger / wheel) more than 96 pt from the end; a tap reading on within 0.2 s brings the chat down | `AWAY = 96, ASKED = 200` | `scrollPosition` + overlay |
| Toasts | 1.8 s, 4 s with an action; Undo acts on finger-up (BUGS 306) | `toast(` | overlay + `Task.sleep` |
| Fear dial hint, "How scary?" | hint once on the first Search visit after 1 s still; caption on visits 1–3 | `squeal:hints` (`dial`, `scary`, `swipe`), rows 110, 121, 131h | `@AppStorage` counters |
| Inert under a page / chat | put on once the page / chat stands (0.45 s and an idle moment); taken off the moment it starts to leave | `axSync` | `.fullScreenCover` / navigation do it |

### Haptics in the web (where a page can) — see `design/swift-only.md` for the Swift map

like / unlike (any screen) — light tap; Search filter chip, Design-test letter, language picked, Subscription switched,
answer picked, toast action — light tap; ↺ hold — rising ramp over 0.3 s (6 ticks), stop on release; a new ending —
light tap 0.52 s after the end card appears; knock — n × (45 ms buzz, 195 ms pause); missed call —
`[280, 220, 280, 620, 280, 220, 280]` ms unless the message says `"haptic": false`. Nothing on ordinary messages.

## 6. Words on screen (audit 2026-12-26)

- All interface words, VoiceOver labels included, are in one table: `const UI = {` in `web/template.html` (en, de, fr, es,
  ru; plurals as `{ one, few, many, other }` via `Intl.PluralRules`); the Design-test row names in `UI_W`. Swift: a String
  Catalog (`Localizable.xcstrings`) made from that table; never hard-code a word.
- Tone (BUGS 334, IDEAS «Слова приложения»): ru always «вы», fr always «vous», de «du», es «tú».
- French: a narrow no-break space U+202F before `? ! : ;` and `»` and after `«` (BUGS 335) — `frSpaces` in the template
  for the interface, `build.py` for the stories. Swift: apply the same at output, never in the source texts.
- Numbers stay with their word (U+00A0: "4 endings"). Price only via `payPrice()` in the web; Swift:
  `Product.displayPrice` only.
- The stories' own fields (`later`, `receipt`, `status`, phone tricks): `content/STORY_FORMAT.md`.

## 7. Reduced motion — the whole list in one place (audit)

Everything that travels, scales, bounces or loops is off; fades and colour changes stay. In particular: launch reveal and
splash — fade only; tab cross-fade stays; genre grid — swap at once; tile progress fill, water, waves — none; page open /
close / chat open / close — at once; doodles — simply there; bubbles — appear at once; typing dots — `dotGlow` (opacity
only); "Tap to continue" — no breathing, no learned fade; drafts / poll / answer chips — no transition; Favourites rows —
no slide, no FLIP; Search Cancel — opacity only; fear dial — no hint; Menu tick — fade only; owl legs — still; voice
loading ring — still; receipts — no fade; endings dots — filled at once; knock — buzz only; deleted message — words swap
at once. Web: `@media (prefers-reduced-motion: reduce)` blocks + `reduce()` in the script. Swift:
`@Environment(\.accessibilityReduceMotion)` checked in the same places.
