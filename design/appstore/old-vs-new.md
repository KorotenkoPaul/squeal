# Squeal: OLD (2018, rejected) vs NEW (2026) — what a reviewer sees, why they could reject again, what to change

Date: 2026-12-17. Read-only analysis; no repo file was changed.

**Read first:** `research-guidelines.md` (rules), `audit-app.md` (code), `listing-strategy.md` (competitors, listing), `CHECKLIST.md`. This file does not repeat them; it answers one question: *is the product itself different enough from the 2018 app and from the genre to pass 4.3, and what must every team do about it.*

**Owner's decision respected throughout:** launch paperwork (subscription, agreements, legal pages, rights) is PARKED. Everything below is about product uniqueness. The owner's taste decisions are fixed: original design skeleton (snapshot 2026-11-23, no glass), indigo palette, owl, doodle wallpapers, easter eggs.

**What I compared**
- OLD: `legacy/SUMMARY.md`, `legacy/INVENTORY.md`, source in `legacy/Squeal App/` (storyboard strings, colours, controllers), `legacy/Current Squeal Icon/Icon.png`, manuscripts in `legacy/Stories For Squeal/`.
- NEW: `web/template.html`, `web/snapshots/template-2026-11-23.html`, `ios/Squeal/`, `content/stories/en/*.json` on `master` (21 stories) and on branch `origin/claude/project-thread-j53vn5` (24 stories + 3 drafts), screenshots in `/mnt/project-files/design-team/base-shots/`.
- Labels: **[FACT]** = checked in files today. **[JUDGEMENT]** = my estimate; no data behind the number.

---

## 0. The short version

1. **The code is 100 % new, the first impression is about 70 % old.** [JUDGEMENT] A reviewer never sees code. They see an icon, a name, a Home screen and the first story they open. Of those four, three are the 2018 ones.
2. **Measured carry-over [FACT]:**
   - Icon: visually identical to the 2018 icon (same owl eyes, same composition; I viewed both files).
   - Palette: the 2018 storyboard background is `#262241`, the new `--bg` is `#26243f`. The 2018 reader bubble is `#6e50ae`, the new `--me` is `#6a4bb8`. Same colours.
   - Stories: all 20 stories of 2018 are in the app, unchanged in plot, with their 2018 authors and 2018 stock covers.
   - Footer text "TAP TO CONTINUE", the 1/2/3 episode picker, long-press to favourite, swipe-left Remove, "100 free taps", the weekly carousel: all carried over.
3. **The distinctive layer exists but is thin [FACT]:**
   - `master`: 1 interactive story of 21 (5 %).
   - Stories branch: 4 of 24 (17 %). With the 3 drafts: 7 of 27 (26 %).
   - Voice and video: **1 voice file and 1 video file in the whole app**, both in Two Knocks. The writers' room rule 7 forbids voice and video in new stories (paid generation needs the owner's yes), so this number does not grow as stories are added.
4. **Choices, audio and video are no longer unique in the genre.** Per `listing-strategy.md`, *Horror Stories – Creepy Chat* (2025) has audio, choices and group chats; *Scary Chat Stories – Addicted* has endings and an AI mode; *Eye* has photos and video. Our truly unique items are narrower: "Back to a choice", named endings, the wallpaper that reacts to choices, the fear scale, per-story lettering, choices as draft bubbles, 5 full languages, no timers.
5. **The cheapest big wins:** new icon; Home ordered so the first screen is all interactive; an endings counter on tiles; retire or shelve the 7 non-horror romance stories of 2018; one style of new covers. The biggest win overall: interactive share above one third, and at least 5 stories with a voice or video beat.
6. **Two draft claims are currently false and must not be sent to Apple:** "Written by people, not generated" (new stories are written by AI under pen names) and "we have removed the old record" (not done, and may be impossible while it is in the Rejected state).

---

## 1. Feature-by-feature: OLD vs NEW

Verdict column: **same** / **slightly changed** / **new**. "Reviewer" = how a person who has 5–10 minutes and has seen fifty chat-story apps perceives it.

| # | Feature | OLD (2018, `legacy/`) | NEW (web + Swift, today) | Verdict | How a reviewer perceives it |
|---|---|---|---|---|---|
| 1 | **Icon** | Owl eyes, white on dark indigo | The same picture (`ios/.../icon-1024.png`) | **same** | Strongest single "this is the rejected app" signal. Similarity tools and humans both match on icons. |
| 2 | **Name** | "Squeal" (record "Squeal – Chat…", bundle `com.pauldevelopers.ios`) | "Squeal Stories" in App Store Connect, "Squeal" on the phone, bundle `app.squeal.Squeal` | **slightly changed** | Same brand on the same developer account. Acceptable if everything else differs; damaging next to the same icon. |
| 3 | **Launch screen** | "squeal" logo on dark purple | Launch colour, owl | **same** | Neutral. |
| 4 | **Screens** | Home, Search, Favourites, Chat, Menu, Subscription, Privacy PDF | Home, Favourites, Search, Menu, **Story page** (cover, description, parts, reset, like), Chat, Language | **slightly changed** | Same map of the app. The story page is new but is a standard screen. |
| 5 | **Navigation / tabs** | Tab bar with 3 tabs + menu, opened on the middle tab, icons only | Tab bar with 4 tabs (Home, Favourites, Search, Menu), icons only | **same** | A standard catalogue-reader shell. |
| 6 | **Home layout** | Auto-scrolling carousel "BEST OF THE WEEK" → genre switcher FEATURED · HORROR · ROMANCE · THRILLER → 2-column cover grid; skeleton placeholders | Slider "TOP THIS WEEK" → chips All · Horror · Thriller · Romance → 2-column cover grid | **same** | Top-to-bottom identical structure. In a side-by-side screenshot this is the 2018 app with nicer type. |
| 7 | **Home extras** | — | Owl-eyes pull to refresh; pull-up random story at the bottom; per-story lettering on slider cards; "worm" dots; sliding oval on chips | **new** | Charming, but hidden behind gestures. A reviewer finds them only if told. |
| 8 | **Story card** | Cover photo, title, star rating, view count | Cover photo, title, genre pill, minutes pill, gamepad glyph on interactive ones, progress bar | **slightly changed** | Same stock photos on 20 tiles. The gamepad glyph is too small to read as "this one is different". |
| 9 | **Covers** | Stock photos from Firebase | The same 2018 photos for 20 stories (one shows a recognisable actor; two are duplicates); generated cover for Two Knocks; temporary covers with a red cross for new stories | **same** | The grid is what fills the screen, so the app *looks* like 2018. Also an IP problem (parked, but it sits on the first screen). |
| 10 | **Chat look** | Dark indigo; grey bubble left, purple right; names above bubbles; Helvetica | Dark indigo; slate bubble left, purple right; header with avatar letter and "online"; Avenir Next; bubbles grow from the corner | **slightly changed** | Same colours, cleaner. Reads as a generic dark messenger. |
| 11 | **Reading mechanic** | One message per tap, light haptic, "TAP TO CONTINUE" | One message per tap, "TAP TO CONTINUE", typing bubble that turns into the message | **same** | This is the genre's defining mechanic and the heart of the 2019 rejection text. |
| 12 | **Typing / recording states** | None | "typing…", "recording audio…" with a timer, "recording video…", "sending…" | **new** (typing is generic; recording states are rare) | Small but real; visible only in Two Knocks. |
| 13 | **Choices / branching** | None | Choice answers appear as draft bubbles in the chat; choice = tap; named endings; "Ending N of M"; "Back to a choice" per decision; "Start over" | **new** | The main differentiator. Exists in 1 of 21 stories on `master`, 4 of 24 on the stories branch. |
| 14 | **Voice messages** | None | Play button, waveform, duration, transcript under the wave | **new** | 1 file in the whole app. |
| 15 | **Video** | None (still images via `http` links in messages) | Round video message, tap for sound, progress ring | **new** | 1 file in the whole app. The 2018 in-chat images are gone, so most stories now have *less* media than in 2018. |
| 16 | **Chat wallpaper** | None | Doodle wallpaper per story part; in interactive stories, each ending owns doodles that fall away when a choice closes that ending | **new** | Distinctive and visible in every story. The reacting behaviour is found at no competitor in our research. Subtle: a reviewer will not notice the meaning unprompted. |
| 17 | **Fear scale** | None | Search: one swipeable row Uneasy → Nightmare filters the catalogue; each story has a hand-set level | **new** | Unique in the research. Hidden on the Search tab, and the level is shown nowhere else (owner's decision: easter egg). |
| 18 | **Search** | By title + all stories by genre | By title + fear scale | **slightly changed** | Standard. |
| 19 | **Favourites** | List with "Completed 40 %", swipe-left Remove, long-press on a card to add | Same behaviour; heart is drawn like a pen, cracks on removal | **same** | Standard. |
| 20 | **Multi-part stories** | Episode buttons 1/2/3 | Part picker 1/2/3 with "water" fill, "Next part" | **slightly changed** | Same. |
| 21 | **End of story** | 5-star rating, "Thank you for your vote!" | Story title or "Ending N of M · name", Read again / Next part / Back to a choice | **slightly changed** (linear) / **new** (interactive) | — |
| 22 | **Ratings, views** | Real, stored in Firebase | Removed. "Top this week" counts only this phone's opens, ties broken by a hash | **slightly changed** | Honest removal is good. The "Top this week" label over a non-ranking is a 2.3.1 risk and is the 2018 "Best of the week" by another name. |
| 23 | **Languages** | English, French | English, German, French, Spanish, Russian; in-app switch; every story translated message for message | **new** (3 languages added) | Real work, but Apple's 2019 text says "simply varies in content or **language**". Languages do not count against 4.3. |
| 24 | **Monetisation** | 100 free taps, then a wait timer or "Squeal Unlimited": 3-day trial → $3.99/week, month, 6 months | 100 free taps (silent, lifetime), then "Subscribe to keep reading"; demo toggle; no timer, no ads | **same** (minus the timer) | The Hooked model. Parked, but note it for later: it is one more "same as before" row. |
| 25 | **Menu** | Subscription, Language, Rate, Share, Restore, Leave Feedback, Suggest a Story ($20) | Tiles: Subscription, Language, Suggest a Story, E-mail Support, Restore; owl sitting on the tile, swinging its legs | **slightly changed** | Same items. The owl is a brand touch. |
| 26 | **Stories: texts** | 20 stories (22 manuscripts; Nobody's Home has 3 parts) | **All 20 are in the app unchanged** (converted, re-split, intros added) + Two Knocks (`master`) + Seventy-Six, Pull to the Right, Tally Ridge (branch) + drafts Sublet, Do Not Disturb, Call Light | **same** (20) / **new** (4–7) | The reviewer does not remember texts (the old app was never approved). What they register is: 20 of 24 tiles open a plain linear reader. |
| 27 | **Authors** | Rich Samuels, Asjad Ullah, Patricia Johnson, Rutaba Shahzad | Same four on the 20 old stories; new stories signed Mara Quinn, Dex Harlan, Wren Ashby (pen names). On `master` Two Knocks still says "Claude" (fixed on the branch) | **same** / **new** | "Claude" as an author reads as AI spam and is a third-party trademark. Must not reach a build. |
| 28 | **Genres** | Horror, Thriller, Romance | Same three | **same** | Horror + romance + subscription is the exact Hooked/Yarn shape. 7 of the 2018 stories are plain romance with no horror. |
| 29 | **Technology** | Swift 4, UIKit, Firebase, online only | SwiftUI, iOS 26 SDK, no server, fully offline, no data collected, VoiceOver, Reduce Motion | **new** | Invisible to a reviewer, except "works offline" and "no account". Useful as evidence in an appeal (git history). |
| 30 | **Catalogue size** | 20 stories, "hundreds of original chat stories" claimed on the paywall | 24 stories, about 15,000 words in all branches together (about one hour of reading) [FACT, counted] | **same** | Thin for a subscription app. The 2018 "hundreds" claim must never come back. |

**Count of rows:** same 11, slightly changed 9, new 10. But the "new" rows are concentrated in a handful of stories or hidden behind gestures, while the "same" rows are the icon, Home, the grid and the core mechanic.

### The reviewer's first three minutes today [JUDGEMENT, based on the screenshots]
1. Sees the icon: identical to the record they rejected on this account.
2. Opens Home: slider shows Two Knocks (good), below it a grid of 2018 stock covers. The second tile has a red cross badge and a film actor's face.
3. Taps a tile. On `master` there is a 95 % chance (20 of 21) it is a linear tap-through story with no voice, video or choice. On the stories branch 83 %.
4. Reads 10 taps, opens Search, Favourites, Menu. Taps every menu row.
5. Conclusion available to them without bad faith: "chat story reader, varies in content."

The whole job of the teams is to change step 2 and step 3.

---

## 2. The genre: what the top 10 share, and where we stand

Competitors from `listing-strategy.md` §1: **Hooked, Yarn, Tap by Wattpad (closed), Chat Read: Scary Text Stories, Chat & Text Stories – Horror, Whisper – scary chat stories, Eye: Scary Chat Text Stories, Scary Chat Stories – Addicted, Horror Stories – Creepy Chat, Horror Games & Chat Stories.** For contrast, the interactive group Apple files under Games: Lifeline, Bury Me My Love, Duskwood, Simulacra, Sara Is Missing.

### 2.1 Features common to the genre

| # | Common feature | Who | Do we have it? |
|---|---|---|---|
| 1 | One message per tap | all 10 | yes |
| 2 | Two-person messenger bubbles, dark theme for horror | all 10 | yes |
| 3 | Typing indicator | most | yes |
| 4 | Catalogue: cover grid, genre tabs, featured/weekly carousel | all 10 | yes |
| 5 | Genres horror / thriller / romance | Hooked, Yarn, Whisper, most | yes |
| 6 | Free taps or a wait timer, then a weekly subscription with a 3–7 day trial | Hooked, Yarn, Whisper, Chat Read, Addicted | yes (taps; no timer) |
| 7 | Favourites / library, reading progress | most | yes |
| 8 | Episodes / multi-part stories | Hooked, Yarn, Whisper | yes |
| 9 | Photos inside chats | Hooked, Yarn, Eye | no (removed since 2018) |
| 10 | Audio or video inside chats | Eye (photo, video), Creepy Chat (audio), Hooked (video) | yes, in 1 story |
| 11 | Choices / several endings | Creepy Chat, Addicted; all of the Games group | yes, in 4 stories |
| 12 | Group chats | Creepy Chat, Duskwood | no |
| 13 | Star ratings, view counts, "popular" | Hooked, Yarn, old Squeal | no (removed) |
| 14 | Readers write their own stories | Hooked, Yarn, Tap, Horror Games & Chat Stories | no |
| 15 | AI mode (reader types, AI answers) | Addicted, Horror Games & Chat Stories | no (idea only) |
| 16 | The words "Chat", "Text Stories", "Scary", "Creepy" in the name | almost all | not in the proposed name B |

### 2.2 Our features: generic vs distinctive

| Our feature | Class | Note |
|---|---|---|
| Tap-to-reveal chat, typing bubble | **generic** | The genre itself. |
| Home: slider + chips + cover grid | **generic** | And equal to our own 2018 layout. |
| Favourites, search by title, parts 1/2/3 | **generic** | |
| Horror / thriller / romance | **generic** | |
| 100 free taps → subscription | **generic** | "No timers, no ads" is a fair-play point, not a feature. |
| Branching with several endings | **shared with 2 chat apps and all of the Games group** | Not unique as a bullet. Unique only in execution (next four rows). |
| Choices shown as draft bubbles in the chat; choice = tap | **distinctive (execution)** | Others use buttons or sheets. Owner has not yet given a final verdict on this look. |
| "Back to a choice": one button per decision on the path, no re-reading | **distinctive** | Chapters' reviews complain about having no way back. |
| Named endings, "Ending N of M" | **semi** | Common in games (Bury Me My Love: 19 endings), rare in chat readers. |
| Voice messages with "recording audio…" state and transcript | **semi** | Creepy Chat has audio. Our recording state and the "sounds like a real phone recording" rule are better, but there is 1 file. |
| Round video messages with "recording video…" | **semi** | Eye and Hooked have video. The round shape is a messenger convention, not ours. |
| Doodle wallpaper per story part | **distinctive** | None in the research. |
| Wallpaper reacts to choices (an ending's doodles fall away) | **distinctive** | None in the research. Needs to be made noticeable. |
| Fear scale (5 hand-set levels, swipe row) | **distinctive** | None in the research. Hidden. |
| Per-story lettering on slider cards | **distinctive** | Reads as "made by hand". |
| Owl: eyes on pull-to-refresh, owl on the menu tile, random-story pull | **distinctive (brand)** | Reviewers do not reward mascots, but it kills the "template" look. |
| 5 full languages, switch in the app | **semi** | Rare in the genre; explicitly not a 4.3 argument. |
| Fully offline, no account, no tracking, no ads | **semi** | Fair-play and privacy points. |
| VoiceOver reads each arriving message; Reduce Motion | **semi** | Good for the accessibility labels. |

**Reading of the table:** our distinctive list is real but made of *quiet* features. The loud ones (choices, voice, video) are shared with others and thinly spread in our own catalogue. To pass 4.3 the quiet ones must become visible, and the loud ones must become the norm rather than the exception.

Caveat: competitor features come from store pages and reviews gathered in `listing-strategy.md`, not from installing each app.

---

## 3. Why they could reject us again (ranked by probability)

Probabilities are [JUDGEMENT] for a submission of **today's `master`** with the parked paperwork done. They are for ordering, not for quoting.

| # | Reason | Guideline | Probability today | Why, concretely |
|---|---|---|---|---|
| 1 | **"Chat-story reader that varies in content"** | 4.3(b) | **High (about 50 %)** | 20 of 21 stories are linear tap-through. Home is the genre's standard catalogue. Since 2026-06-08 the rule names "variants of existing app categories" and asks for a "meaningfully different or improved experience". A visual-novel developer was rejected twice in 2024 even after adding voice-over (forum 765178). |
| 2 | **Match with our own rejected submission** | 4.3(a)/(b), "repeatedly rejected for the same guideline" | **High (about 40 %)**, and it multiplies #1 | Same account, same brand name, identical icon, same palette, same Home structure, same 20 stories, same authors, same "100 free taps". Apple compares binary, metadata and concept; the binary is new, the other two are not. |
| 3 | **Listing promises more than the binary shows** | 2.3.1, 2.3.7 | **Medium–high (about 35 %) if the current drafts are used** | "Voice notes and video" = 2 media files. "Choices" = 1 story (4 on the branch). "Top this week" is not a ranking. "Written by people, not generated" is untrue for every new story. "We removed the old record" is not done. A reviewer who opens a random story and finds none of the promised features reads the note as manipulation, which the guidelines punish with slower reviews. |
| 4 | **"Primarily a book" / too little app** | 4.2 | **Medium (about 25 %)** | Content-only app, about 15,000 words in total. An interactive picture book with 3D and music got "primarily a book" in 2024 (forum 747299). Interactivity is the only answer to 4.2. |
| 5 | **Unfinished look on the first screen** | 2.1, 2.5.19 | **Medium (certain if shipped as is)** | Red-cross badges on covers, temporary NEW badges, the "↶" test button (web), demo subscription toast, "— in the iPhone app" toasts, launch-argument test hooks. Each is a temporary marker by design; the risk is that one survives into a build. |
| 6 | **Covers** | 5.2.1 (and feeds #2) | **Medium (about 25 %)** | A recognisable actor's face is the second tile on Home. Two duplicated photos. Unknown sources. Parked as "rights", but it is also the largest visual carry-over from 2018. |
| 7 | **Content beyond the declared rating** | 1.1, age rating | **Medium (about 20 %)** | Love till Death, Skinless and The Doctor have torture and dismemberment in detail (Apple's "prolonged graphic or sadistic" tier cannot be published at all). Under Wrong Hands alludes to child sexual abuse and a child's suicide. The Crushing Love has a slur. All five are 2018 stories. |
| 8 | **"AI-generated spam" impression** | 4.3 spirit; Apple blames the 2026 spam rise on AI-built apps | **Low–medium (about 15 %)** | Author "Claude" still on `master`. Covers that "look like AI" (the owner dislikes this too). Many very similar new stories would add to it: today all three new stories are fear 4, about 40 messages, 4 endings, 4 doodles, a woman in danger texting the reader. |
| 9 | **Romance with the reader** | new "Dating and Relationships" descriptor → 18+ | **Low today, real later** | Applies if an interactive story has a character in a romantic exchange with the reader ("scripted or generated"). No such story exists yet; the rule must be known to the writers. |
| 10 | **Looks like someone else's messenger** | 4.1(a), 5.2 | **Low (about 5 %)** | Round video messages and recording states are messenger conventions. We are safe while we use no foreign icons, sounds, names or the green/blue bubble colours. |

Not ranked because parked, but each is a certain rejection if still open at submission: no StoreKit, default-subscribed, dead Restore, no paywall terms, no privacy policy or support URL, expired Paid Apps Agreement (`audit-app.md` #1–#7).

**After the changes in section 4** my estimate for #1 and #2 combined falls from "more likely than not" to roughly 10–20 %, with one appeal still available. [JUDGEMENT]

---

## 4. What to change so they pass

Ranked by (effect on 4.3) ÷ (effort). Teams: **design, stories, covers, site, swift** (+ **appstore** = this thread). "Taste" = needs a picture or a yes from the owner before building. Nothing here changes the skeleton, palette, owl, doodle wallpapers or easter eggs.

### Tier A — cheap and decisive (do first)

| # | Change | 4.3 effect | Effort | Team | Notes |
|---|---|---|---|---|---|
| A1 | **New icon, same owl.** Keep the owl-eyes brand and the indigo; redraw so no one can call it the same file: e.g. the in-app red eyes (`web/brand/eyes-evil.png` family), one eye, a wink, the eyes above a chat bubble. Offer the owner a sheet of 4–6 variants. Add dark and tinted variants. | Very high | Low | design | Taste. Already item 10 in `CHECKLIST.md`. Must be safe for a 4+ audience (2.3.8). |
| A2 | **Home shows interactivity before any scroll.** Default order: interactive stories first, then the rest. The slider holds interactive stories only until they are the majority. The first four tiles on a 393×852 screen must all be interactive. | Very high | Low | design, swift (web first) | Ordering only; layout untouched. Makes step 3 of the reviewer's walk land on a choice. |
| A3 | **Readable "interactive" marker and endings counter.** On the tile and the story page: a clear word or pill (not only the gamepad glyph) and "2 / 4 endings" once the reader has found one. In Favourites too. | High | Low | design, swift | Taste (pill wording, place). Uses data that already exists (endings per story, saved path). |
| A4 | **Rename "Top this week".** It is not a ranking and it is the 2018 label. "Featured" or "New" until real counts exist. | Medium | Very low | design, swift | Owner agreed the slider is "top 5 by reads"; that needs a server. Until then the label must be true. |
| A5 | **No temporary markers in any build or screenshot.** Red-cross cover badges, NEW badges, "↶", demo toasts, test hooks. Add a build check that fails if `COVER_FIX` or `new-stories.json` is non-empty in a release build. | High (it is the first screen) | Low | swift, covers, design | |
| A6 | **Author "Claude" never ships.** Merge the pen-name fix from the stories branch before any build. | Medium | Very low | stories | Done on the branch, not on `master`. |
| A7 | **Fix the claims.** Remove "written by people, not generated" and "we removed the old record" from every draft. Describe voice and video only in the amount that exists. | High (prevents #3) | Very low | appstore, site | See 4.4. |

### Tier B — the substance (weeks, not days)

| # | Change | 4.3 effect | Effort | Team | Notes |
|---|---|---|---|---|---|
| B1 | **Interactive share ≥ 1/3 at submission, target ≥ 1/2.** Continue the writers' room to the planned 14 new interactive stories. | Very high | High (in progress) | stories | With all 21 old stories kept: 15 of 35 = 43 %. See B2 for how to get above half without writing more. |
| B2 | **Shelve the 7 plain-romance stories of 2018 for launch** (Perfect Match, Frenemy, Mystery Girlfriend, The Crushing Love, The Reunion Affair, Clinical Love, The Crossroad). They are off-genre for "interactive horror", carry the slur, the prostitution plot, the actor's cover and a duplicated cover, and they are the "romance + chat + subscription" shape of Hooked. Without them: 15 interactive of 28 = 54 %. | High | Very low (remove from the build list; files stay) | stories + **owner decision** | Owner call: he paid for these stories. Alternative: keep them in a separate "Classics" shelf below everything. They can return later as rewritten interactive stories. |
| B3 | **Turn 3–5 of the best 2018 horror stories into interactive ones** (candidates from `listing-strategy.md`: Grave, The Doctor, Nobody's Home; also Haunted, Unwanted Guest). Keep the original path as one branch, add 2–3 decisive choices and named endings. | High | Medium | stories | Removes "same texts" for the strongest old stories and softens The Doctor in the same pass. Needs the owner's rights to the 2018 texts (parked) and `STORY_NOTES.md`. |
| B4 | **Voice or video in at least 5 stories, or stop advertising them.** Today: 2 files in 1 story, and the writers' room forbids more. Ask the owner once for a batch decision: one voice note per new interactive story (voice is cheap; video is the expensive, fussy part). If the answer is no, voice and video leave the name, subtitle, screenshots 1–3 and the review note. | High | Medium + owner's yes on paid generation | stories + **owner decision** | This is the largest gap between claim and product. CLAUDE.md rule stands: no generation without his yes. |
| B5 | **Free "phone-native" story beats** that need no paid generation and that a book cannot have. A small library the writers can call from JSON, each beat approved by the owner once as a picture/clip: (a) header status as storytelling ("online" → "last seen 3:07" → "typing…" that stops); (b) a message that is deleted after it arrives; (c) real silence of 5–8 s where the reader's tap does nothing but a "??" draft appears; (d) missed-call bubble; (e) haptic knock pattern on a knock in the text (Swift only); (f) contact name changing mid-story ("Unknown" → a name). | High | Medium (web + Swift + 5 languages for labels) | design, swift, stories | Taste: the owner hates jumps and jerks, so each beat must move no existing text. Start with (a), (b) and (e). Ties into design-team P12/P13. |
| B6 | **Covers v2 for the whole shelf in one style** (plan exists: `design/covers/PLAN.md`), with documented origin. No real people's likeness, no film stills. | High (kills the 2018 look of Home) | Medium + owner's yes | covers | Parked as "rights", but its 4.3 value is independent of rights. Until then, at minimum replace Clinical Love and the two duplicates. |
| B7 | **Make the quiet unique features visible, without changing them.** (1) Fear scale: show the row's coloured word on the story page next to genre and minutes, or keep it an easter egg and show it in screenshot 4 only — owner's choice. (2) Wallpaper reaction: at a choice, the falling doodles already animate; make sure the fall is seen (it starts after the reply lands, not under the keyboard of drafts). (3) "Back to a choice" appears in the app preview video. | Medium | Low–medium | design, swift | Taste for (1): the owner decided the fear level is shown nowhere. Respect that unless he changes it. |
| B8 | **Port the final (original-look) design and all of the above to Swift**; screenshots and the preview video come only from that build. | Required | High (planned rewrite) | swift | Web prototype screenshots in the listing would be inaccurate metadata (2.3.3). |

### Tier C — positioning and proof

| # | Change | 4.3 effect | Effort | Team | Notes |
|---|---|---|---|---|---|
| C1 | **Name and category follow the product.** "Squeal: Interactive Horror" only when interactive ≥ 1/3; category Games › Adventure only then. No "chat" in the name or subtitle. | High | Low | appstore | Moves us out of the shelf where the 2018 app was rejected. A false category is itself a rejection reason. |
| C2 | **Review note that is true on the day**, with the exact taps ("Home → first tile → 9 taps → choice") and a 60–90 s screen recording from the submitted build. Mention the 2018 predecessor plainly; say the record was removed only if it was. | High | Low | appstore | Draft in `listing-strategy.md` §10 needs the fixes in 4.4. |
| C3 | **Evidence kit kept current:** git history, dated design files, the old-vs-new table above, the recording. One reply, then one appeal. Never a new bundle ID or a second account. | Medium (decides an appeal) | Low | appstore | |
| C4 | **Site shows the same product.** A live choice in the hero chat (reader picks, the story answers), endings, the owl; no "chat stories" wording; no competitor names; no App Store badge before release; AI-materials line; same claims as the listing and nothing more. | Medium (reviewers open the marketing URL) | Low–medium | site | The site already imitates the app's look; add the choice. |
| C5 | **Variety guard for new stories.** Not all fear 4, not all "woman in danger texts the reader", not all 40 messages. Spread fear 2–5, vary who the reader is, the place, the threat's mechanics; some two-part interactive stories. | Medium (against "AI-generated sameness" and for 4.2) | Low | stories | The writers' room already lists this as a lesson; make it a checked rule. |
| C6 | **When monetisation is un-parked:** do not rebuild the 2018 model one-to-one. Visible counter, or "the first N stories are free, all endings included". | Medium | later | swift, design, owner | Parked. Listed so it is not forgotten. |

### 4.4 Corrections to existing drafts (appstore thread)

| Where | Text now | Problem | Replace with |
|---|---|---|---|
| `listing-strategy.md` §7 description | "Written by people, not generated." | New stories are written by AI under pen names; covers, voice and video are AI-made. False statement in metadata (2.3.1) and at odds with the EU disclosure line we plan to add. | "Original stories you will not find anywhere else." No claim about who wrote them. |
| `listing-strategy.md` §10 review note | "All 21 stories were written by people for Squeal and are owned by us" | Same. | "All stories are original to Squeal and owned by us; none is user-generated or scraped." (True only once rights to the 2018 texts are confirmed — parked.) |
| same | "We have also removed the old record from our account." | Not done; a record in the Rejected state cannot be removed. | "The 2018 record is a never-released predecessor; this is a ground-up rebuild." |
| same | "100 free taps", "21 stories" | Numbers will change. | Fill in from the build on the day. |
| `listing-strategy.md` §8 screenshots 1–3 | choice, voice + video, endings | Fine only if B1 and B4 are done. | If B4 is "no": screenshot 2 becomes the wallpaper or the fear scale. |

---

## 5. Rules for every team, in every update

Short enough to paste into each thread. "Interactive" = branching story in the Two Knocks format.

1. **No new linear stories.** Every story added from now on is interactive: at least 3 decisive choices and 4 named endings, at least one of them good (writers' room norm), with "Back to a choice" working at every decision.
2. **Every new story uses at least 3 of the distinctive mechanics:** (a) branching with named endings — mandatory; (b) ending-specific wallpaper doodles — mandatory; plus at least one of (c) a voice note, (d) a video message, (e) an approved phone-native beat (status line, deleted message, silence, missed call, haptic knock). A fear level set by reading the story is always required.
3. **Interactive share never falls.** At least one third of the catalogue at submission, at least one half as the goal; no update may lower the share.
4. **First screen rule.** The slider and the first four tiles of Home are interactive stories. A stranger must reach a choice within 2 taps and about 15 messages from launch.
5. **Claim only what a random story proves.** A feature goes into the name, subtitle, screenshots, description, site or review note only if it is in the shipped build and in at least 5 stories. No "hundreds of stories", no "new stories daily", no rankings or ratings that are not real.
6. **No statements about human authorship.** Never write "written by people" or "not AI". Authors are the fixed pen names Mara Quinn, Dex Harlan, Wren Ashby. Never "Claude" or any AI or company name as an author. Never the names of the 2018 authors on new work. Keep the line "some covers, voices and videos were made with AI tools" in About.
7. **No competitor or messenger names anywhere:** not in keywords, descriptions, the site, screenshots or story text. Do not use the words "chat stories" or "chat fiction" in the name or subtitle. Do not imitate another messenger: no green or blue bubbles, no foreign icons, sounds or product names.
8. **Content limits for 16+.** Fear through hint, sound and consequence. No torture, dismemberment or gore described in detail. No harm to children and no sexual abuse, shown or alluded to. Nothing sexual beyond implication. No slurs. No real brands, real people, real addresses or current tragedies.
9. **No romance with the reader.** No story in which a character flirts with, dates or is intimate with the reader's own role; that alone forces 18+ for the whole app.
10. **Covers:** one style for the whole shelf; documented origin for every file; no likeness of a real person, no film stills, no logos; safe for all ages because covers appear in screenshots.
11. **The icon is never the 2018 picture again.** Icon, screenshots and preview must be suitable for a 4+ audience: no blood, no weapons, no frightening faces.
12. **Screenshots and video come from the submitted Swift build only,** in the language of the listing, with no mock-ups and no web-prototype frames.
13. **Nothing temporary in a build:** no test buttons, demo switches, placeholder toasts, red-cross or NEW badges, launch-argument hooks, hidden or switched-off features. If it is in the binary, it works and is described in the review note.
14. **The owner's fixed decisions stay fixed:** original design skeleton (no glass), indigo palette, owl, doodle wallpapers, easter eggs, no jumps or jerks of text. Uniqueness is added inside them, never by replacing them.
15. **Variety is checked.** Before a story is accepted, compare it with the existing ones: different reader role, place, threat mechanics, length and fear level. No two stories with the same skeleton.
16. **Five languages, same structure.** Every story ships in en, de, fr, es and ru with identical branches, message for message.
17. **One app, one record.** Never submit this product under another bundle ID or account. After a rejection: one factual reply with the recording, then one appeal; no resubmission while an appeal is open.
18. **Paid generation only after the owner's yes** for that exact item (what, which service, how many takes, price).
19. **AI characters are not shipped quietly.** Only in a reviewed version with consent naming the provider, an "AI" notice, a filter, per-message report and an age check.
20. **Tell the App Store thread about any change that touches a claim** (a mechanic added or removed, story counts, authors, monetisation, languages), so the note, the listing and this table stay true.

---

## 6. Open decisions for the owner (one line each, when he is ready)

1. Icon: pick from a sheet of new owl variants (A1).
2. The 7 plain-romance stories of 2018: shelve for launch, keep in a lower "Classics" row, or keep as is (B2).
3. Voice notes: allow one per new interactive story as a batch, or drop voice and video from the listing (B4).
4. Which 3–5 old horror stories to rebuild as interactive (B3).
5. Fear level: stay an easter egg, or show it on the story page (B7).
6. Phone-native beats: look at 3 short clips and say yes or no to each (B5).
