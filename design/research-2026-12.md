# Squeal: trend research and design critique (December 2026)

Branch `claude/project-thread-v4m9ny`, build of 2026-12-22 (Motion 14). Written 2026-12-26.
Squeal screenshots (393×852): `research-2026-12/squeal/`. Competitor App Store screenshots: `research-2026-12/refs/`. Recent App Store reviews (100 per app): `research-2026-12/refs/reviews/`.

## Executive summary

1. The chat-fiction category is badly served. Of the 100 most recent US App Store reviews, 78 for Hooked and 89 for Yarn are 1–2 stars, almost all about paying; Hooked now charges $9.99 a week and readers call the content "AI slop".
2. Squeal already beats every chat-fiction competitor on craft: none shows a transition, a wallpaper, endings dots or a fear dial in its store screenshots or reviews.
3. The biggest gap is not visual. There is no "Continue" row: a started story is only a thin line on a tile somewhere in a 38-row grid. Apple Books, Kindle and even Scary Chat Stories put it first.
4. The second gap is the ending. It is the emotional peak, and ours is two lines of small grey text with no next story. Hooked rolls straight into another story.
5. The paywall is the main risk. It appears mid-conversation with no price and no terms. This is exactly what the 1-star reviews describe, and Blinkist's "honest paywall" raised conversion 23% while cutting complaints 55%.
6. The owner's three motion complaints (answer blinks, incoming bubbles grow unnaturally, sent bubble overlaps) have one cure used by iMessage, WhatsApp and Telegram: a bubble is never created at its final place; it is the typing bubble or the draft, changing shape.
7. Home shows 75 near-identical tiles. 59 carry the same purple "Interactive" pill, so the pill no longer marks anything, and the selected genre chip is hard to tell from the others.
8. Phone-realism devices are cheap and unused by rivals: "Delivered / Read" under the reader's message, "last seen", time-skip lines. For horror, "Read" with no answer is a scare that costs nothing.
9. Streaks work (Duolingo: 7-day streak users are 3.6× more likely to finish), but loss-framed streaks are what a 859-design study calls the problem. If we add one, it must be gentle and optional.
10. 32 proposals follow; 22 are "default-safe" (keep the owner's look). None touches the logo, the doodle wallpaper, the easter eggs or the random story at the bottom of home.

## How this was done, and its limits

- Squeal: 29 screenshots from the current build with Playwright (`web/tests/shots.js` plus an extra script for the falling doodles, the ending, the end of a part and the reel).
- Competitors: App Store pages, the public iTunes lookup and review feeds (fetched 2026-12-26), press and design write-ups, Apple's own award pages. I looked at every screenshot sheet in `refs/`.
- Limits. I could not install or run the competitor apps, so their motion and haptics are known only from write-ups. Statements about how iMessage and Telegram animate bubbles that are marked "own knowledge" are not from a fetched source. Store screenshots are marketing images, and Hooked's and Yarn's still show old phone frames. Review counts use simple keyword matching and are approximate. Tap by Wattpad, Novelize and Dreame's chat stories returned nothing current; I treat them as historical.

## Per-app notes

### (a) Chat fiction

**Hooked** — v5.0.0, 2026-03-10, 4.2★ lifetime ([App Store](https://apps.apple.com/us/app/hooked/id1024818709)).
- Origin of the format: 15,000 readers tested; 65% dropped ordinary prose in five minutes, 85% finished a text-message story; stories about 1,000 words, five minutes ([Fast Company](https://fastcompany.com/3060555/how-hookeds-clever-ui-turns-teens-into-voracious-readers)).
- Reading: a bare interface, tap for the next message, each message a small cliffhanger. Bubbles are light grey and pale blue with the sender's name under each (screenshot sheet `refs/hooked.jpg`).
- Home: a two-column wall of tall portrait covers with the title set in a different display face per story, "Ep. 1 of 5" and a red "AUDIO" badge. A new story starts by itself when one ends ([Common Sense Media](https://www.commonsensemedia.org/app-reviews/hooked-chat-stories)).
- Pay: free stories "pause at cliffhangers"; now "HOOKED Unlimited" at $9.99 a week, and the listing calls the catalogue "webcomics".
- Reviews (last 100, Sep 2024 – Nov 2026): 78 are 1–2★. About 51 mention paying, 28 coins or points, 25 login or loading, 14 "it used to be…", 6 "AI". Quotes: "opened the app today and it's changed to subscription $9.99 a week"; "it's all AI slop now"; "Back when I was young this was free".
- Common Sense also notes "hidden or tiny, overly sensitive buttons" and no help.

**Yarn** — v11.0.1, 2026-12-22, 3.3★ ([App Store](https://apps.apple.com/us/app/yarn-chat-text-stories/id1195233335)).
- No onboarding: it opens straight into a story with "tap anywhere to continue reading"; a "someone is typing…" line builds suspense; an episode is about a minute ([UX teardown](https://medium.com/@ericyi/ux-teardown-series-1-yarn-42ea1aeaf459)).
- Home: search field, a row of text tabs (Featured, Recent, Comedy, Love…), dark two-column tiles with view counts and "Contains video" (`refs/yarn.jpg`). Photos and video sit inside the chat; bubbles are white-theme blue and green with initials avatars.
- Choices (2019): two free answers and a third that costs gems ([TechCrunch](https://techcrunch.com/2019/08/19/mammoth-media-introduces-choose-your-own-adventure-style-storytelling-to-its-chat-fiction-app-yarn)).
- Pay: a 25-minute wait between one-minute episodes for free readers; weekly $4.99, yearly $69.99 after a free week.
- Reviews (last 100, 2022–2026): 89 are 1–2★; about 75 mention paying, 29 a stuck loading screen. "Literally ALL of the stories were behind a paywall"; "you literally can't do anything without the page popping up about the subscription"; "it charges people for a year long $70 subscription after a free week trial".

**Tap by Wattpad** — launched 2017, no current listing found.
- Tap Originals mixed video, sound, images, voice notes and a FaceTime-style incoming call into the chat; stories paused at cliffhangers without a subscription ($2.99 a week) ([TechCrunch](https://techcrunch.com/2017/07/28/wattpad-takes-chat-fiction-beyond-text-with-launch-of-tap-originals)). Squeal already has voice, video circles and a missed call.

**Lure** — v3.7.8, 4.5★ ([App Store](https://apps.apple.com/us/app/lure-interactive-chat-stories/id1248062869)).
- The closest in look: dark navy, purple and pink. Choices are a panel that rises from the bottom, "Choose what happens next", with two full-width buttons; time skips are a centred caps line, "1 WEEK LATER" (`refs/lure.jpg`).
- Home: one hero card with a "READ" button, then horizontal shelves ("Popular Stories", "New Releases", "Show All →") with like and view counts on each cover.
- Reviews: 36 of 100 low. Gem prices rise as a story goes on; stories abandoned for years; "if i delete it i have to restart over again" (no progress sync).

**Scary Chat Stories – Addicted** — v4.3.5, 2026-12-19, 4.75★ ([App Store](https://apps.apple.com/us/app/scary-chat-stories-addicted/id1344484784)).
- The best-liked of the group: only 5 of the last 100 reviews are low, and those are about adverts.
- Its store screenshots sell exactly what readers ask for: "NO BREAKS! READ AS MUCH AS YOU WANT", "KEEP READING! NO HIDDEN FEES!" (`refs/scary-chat-addicted.jpg`).
- Home has a "Continue Reading" strip at the top, and each tile shows a progress ring with a percentage, a download mark and a bookmark. In chat: "5 minutes later" lines, "Tyler is offline…", a restart button in the header.
- Visually plain (flat green bubbles, tiny type). It wins on generosity, not design.

**Horror Games & Chat Stories** — v5.1, 4.5★ ([App Store](https://apps.apple.com/us/app/horror-games-chat-stories/id1382123330)).
- Story page: cover, author, "Thriller • 8 min • 22% read", a three-line hook, one "Start reading" button, an episode list below. Chat: a progress line under the header, a text-size "AA" button, full-screen "Unknown Number" incoming call (`refs/horror-chat-stories.jpg`).
- Reviews: 56 of 100 low; $9.99 a week; "after 5–10 messages it shows an advert and then says come back tomorrow".

**Chapters** (4.4★) and **Episode** (4.65★) — visual novels, not chat ([Chapters](https://apps.apple.com/us/app/chapters-interactive-stories/id1277029359), [Episode](https://apps.apple.com/us/app/episode-choose-your-story/id656971078)).
- The lesson is what not to do. A 25-chapter story costs about $7 in tickets and up to $75 with paid choices; "paying for 'not a jerk' choices is frustrating"; choices barely change the plot ([All About Romance](https://allaboutromance.com/when-reading-gets-greedy-reviewing-the-chapters-romance-app/)).
- Recent reviews: "Free responses lead the story to a negative response… forcing people to pay for a good story feels unethical"; "90% of the 'choices' are: anything remotely interesting (20 gems) / miss out (free)".

**Bury me, my Love** — a praised text-message game: 19 endings, replies that take minutes or hours, a kiss emoji before the phone is switched off to save battery ([Kotaku](https://kotaku.com/bury-me-my-love-tells-a-moving-story-with-text-message-1820228225)). The realism comes from phone behaviour, not from decoration.

**Complaints to avoid (all apps):** weekly prices near $10; wait timers; paid or "good" answers; a paywall after a handful of messages; prices that changed for old users; no way to see the price before the wall; progress lost on reinstall; stories never finished; adverts to see a photo; loading screens; AI-written filler.

### (b) Reading apps

**Apple Books** — ([App Store](https://apps.apple.com/us/app/apple-books/id364709193), `refs/apple-books.jpg`).
- Home starts with "Continue": small cards with cover, title and percent. Then "Top Picks", "Want to Read".
- Reading Goals: minutes today in a ring, a seven-day row of dots, "Extend your 4-day reading streak. Record is 9 days", and a row of empty numbered slots for books still to finish this year. Can be switched off entirely ([Apple support](https://support.apple.com/guide/books/ibks7c41beea/mac)).
- Year in Review on the Home tab: books finished, top genres, month-by-month ([MacRumors](https://www.macrumors.com/2025/12/03/apple-books-launches-2025-year-in-review/)).

**Kindle** — own knowledge, not a fetched source: the last-read book sits first with its percent, and Reading Insights counts days and weeks in a row (`refs/kindle.jpg`).

**Wattpad** — ([App Store](https://apps.apple.com/us/app/wattpad-read-write-stories/id306310789), `refs/wattpad.jpg`).
- Story page: cover, "261M reads · 73 parts", status line "Ongoing · 14h 19m", tag chips, a three-line summary with "Read more", one black "Start reading" button with a "+" beside it.
- Lists are numbered rankings with tags; chips across the top for genre.

**Libby** — 4.85★ from 4.7 million ratings ([App Store](https://apps.apple.com/us/app/libby-the-library-app/id1076402606), `refs/libby.jpg`).
- Filter chips in plain lower-case words with counts ("romance 45k", "available now"), a "random" sort chip, a "Shelf" with a timeline of everything read. Selected navigation icon lights up; critics fault its icon order and a progress bar far from the controls ([Pratt critique](https://ixd.prattsi.org/2025/02/design-critique-libby/)).

**Medium, Readwise Reader** — store screenshots only (`refs/medium.jpg`, `refs/readwise-reader.jpg`); no useful public write-up found, so no patterns are taken from them here.

### (c) Messengers

**iMessage, iOS 26** — per-chat backgrounds (sky, water, aurora, photo), typing indicators that name who is typing in groups, polls; bubbles stay one colour whatever the background ([MacRumors guide](https://macrumors.com/guide/ios-26-messages-app)). Own knowledge: the typing bubble sits where the next message will be and is replaced by it in place; a sent message rises out of the text field; "Delivered" then "Read" appears under the last sent bubble only.

**Telegram** — "your input text transforms into the message bubble as it flies into the chat"; the wallpaper gradient shifts each time a message is sent; patterns can lie over the gradient ([Telegram blog](https://telegram.org/blog/animated-backgrounds)). Message effects play once over the chat when a message is opened ([Telegram blog](https://telegram.org/blog/message-effects-and-more)).

**WhatsApp** — typing and "recording" indicators moved into the chat as a bubble ([WABetaInfo](https://wabetainfo.com/whatsapp-news-of-the-week-redesigned-typing-and-recording-indicator-for-ios-and-android/)); rounder bubbles and borderless media in 2026 ([MacRumors](https://www.macrumors.com/2026/07/28/whatsapp-redesigned-message-bubbles-ios/)); chat themes pair a bubble colour with one of 30 wallpapers ([WhatsApp blog](https://blog.whatsapp.com/chat-themes-to-reflect-your-style)).

**Signal, Threads DMs, Discord** — Signal: per-chat colour and wallpaper with a dimming option. Threads: plain inbox plus requests ([Meta](https://about.fb.com/news/2025/07/introducing-messaging-highlighted-perspectives-threads/)). Discord: people are circles, things are rounded squares; dark theme re-tuned for contrast ([Discord blog](https://discord.com/blog/improving-mobile-with-squircles-styles-and-spacing)).

### (d) Apps praised for craft

- **Apple Design Awards 2026**: Interaction went to Moonlitt for "easy onboarding"; Delight to grug, "each prompt delivered thoughtfully for a moment of reflection"; finalists include Structured (Inclusivity) and (Not Boring) Camera, also iPhone App of the Year ([Apple](https://www.apple.com/newsroom/2026/06/apple-reveals-winners-of-the-2026-apple-design-awards/)). 2025: CapWords, Play, Speechify, Watch Duty; finalists iA Writer, Mela, Opal, Vocabulary ([Apple](https://www.apple.com/newsroom/2025/06/apple-unveils-winners-and-finalists-of-the-2025-apple-design-awards/)).
- **Flighty**: "work so well that it feels almost boringly obvious"; one line per flight like an airport board; twenty sketches before choosing; shareable "Passport" art ([Apple, Behind the Design](https://developer.apple.com/news/?id=970ncww4)).
- **(Not Boring)**: one interaction layered with animation, custom sound and haptics ("six or seven things in the checkbox"); standard controls left standard; a habit as a 66-level journey ([Apple, Behind the Design](https://developer.apple.com/news/?id=9ab1g4r3)).
- **Things 3**: a tapped task "pops out as a card while the rest fades"; haptics on pick-up and on pull-to-search; a progress pie per project ([MacStories](https://www.macstories.net/reviews/things-3-beauty-and-delight-in-a-task-manager/)).
- **Duolingo**: one lesson keeps the streak (+3.3% day-14 retention; 40% more 7-day streaks) ([Duolingo](https://blog.duolingo.com/improving-the-streak)); milestone animation +1.7% day-7 retention; two freezes ([Duolingo](https://blog.duolingo.com/how-duolingo-streak-builds-habit)); a share card at milestones ([Duolingo](https://blog.duolingo.com/streak-milestone-design-animation)).
- **Streak study (859 designs)**: streaks count days and so teach people to protect a number; fear-based reminders and "you lose everything" are the bad pattern; freezes, pauses and repairable misses are the good one ([Mobbin](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs)).
- **Airbnb 2025**: "fun, alive, and simple"; softer shapes; small animated icons ([It's Nice That](https://www.itsnicethat.com/articles/airbnb-app-redesign-140525)).
- **Opal, Headspace, Partiful, Arc Search** (`refs/`): Opal — dark, one glowing object per screen, one number per screen. Headspace — every card says type and minutes ("Course · 10–20 min"). Partiful — the button changes after you answer. Arc Search — the keyboard is up the moment the app opens ([Inverse](https://www.inverse.com/tech/arc-search-ios-app-interview-lead-designer-engineer)).
- **Haptics (Apple)**: use system patterns for their meanings, keep each haptic tied to one cause, don't overuse, make them optional ([HIG](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)).
- **Paywalls**: Blinkist's timeline paywall, +23% conversion and −55% complaints; three slides of context before the wall lifted trial starts from 8% to 15%; 20–30% of subscribers cancel within three hours, so judge by refunds too ([RevenueCat](https://www.revenuecat.com/blog/growth/how-top-apps-approach-paywalls/)). Apple expects trial length, renewal price and how to cancel to be stated ([RevenueCat guide](https://www.revenuecat.com/blog/growth/guide-to-mobile-paywalls-subscription-apps)). Hard paywalls convert 12% against 2% for soft ones, with more refunds ([Adapty](https://adapty.io/blog/how-to-design-ios-paywall/)).

## Squeal, screen by screen

### First run
- Now: the app opens on Home with a staggered reveal. Nothing says what to do or that reading starts free.
- Weaker than: Yarn (opens in a story), Moonlitt (award for onboarding).
- Proposal R19: on the very first launch the first slider card carries a small line "Start here · 5 min"; R14 covers the in-chat hint.

### Home
- Good: the slider with per-story title lettering, the owl refresh, the reel at the bottom, tile progress lines.
- Weaker:
  - No "Continue" (R1). A reader who left Nobody's Home at part 1 sees nothing about it without scrolling.
  - The selected genre chip ("All") differs from the others only by a slightly darker fill (R8).
  - Every tile has three pills and 59 of 75 say "Interactive · N endings" in the accent colour, so the accent marks nothing; with a genre selected the genre pill repeats the chip (R9).
  - One grid of 38 rows; nothing says what is new, short or popular (R10, R25). Lure, Apple Books and Wattpad all break the wall into named shelves.
  - The slider card has the title only: no minutes, no endings, no progress (R24).
  - The reel is found only by reaching the very bottom (R28).

### Story page
- Good: the cover grows from the card; endings dots; "Continue" on a started part.
- Weaker: seven lines of description before the button at 393 px; no one-line hook; nothing says the story has voice or video; nothing follows the reader's eye from the meta line to the button (R11). Horror Chat Stories and Wattpad show three lines and "more".

### Chat
- Good: the wallpaper and falling doodles, typing rhythm, voice and video messages, the "↓" for new messages, part progress line. Nothing in the category comes close.
- Weaker:
  - The three motion complaints from the owner (R2, R3, R4).
  - "TAP TO CONTINUE" stays on screen for the whole story (R14).
  - No phone-state storytelling: receipts, "last seen", time skips (R7, R20).
  - Haptics exist only where the web allows; the Swift app needs one agreed map and an off switch (R15, R21).
  - Text size cannot be changed (R21).

### End of a part, ending
- Good: endings dots with a small celebration, "Back to a choice".
- Weaker: the ending's name is small grey text; found endings have no names to collect; nothing proposes the next story; nothing to share (R5, R6-b, R22). After the last message the reader's only large button is "START OVER".

### Paywall
- Now: "You've used your free taps" and a red "Subscribe to keep reading", mid-conversation.
- Weaker: no price, no period, no "cancel any time", no visible Restore, no word on what is unlocked; the cut comes without warning at a random message (R6, R27). This is the pattern the category's 1-star reviews describe.

### Favourites
- Good: grouped by genre, swipe to remove with undo (in the switcher), a friendly empty state.
- Weaker: it is the only "library", yet it shows neither what is started nor what is finished, and rows say "4 ENDINGS" rather than how many were found (R13, R30).

### Search
- Good: the fear dial is unique.
- Weaker: the dial has no label and its side words are very faint, so a new reader does not know it is a control (R17); no way to filter by length or "interactive" (R18); an empty field offers nothing.

### Menu, languages
- Good: tiles with the owl; clear.
- Weaker: no settings for vibration or text size (R21); "Design test" must be hidden before release.

## Fundamental gaps

| Gap | Have now | Proposal |
|---|---|---|
| Continue reading | line on a tile | R1, R13 |
| Next story after an ending | none | R5 |
| Honest price before paying | none | R6 |
| Progress kept across devices and reinstalls | local only | R12 |
| Story length | minutes on tiles; parts only on the page | R9, R11 |
| Endings as a collection | dots | R5-b |
| Reading streak | none | R16 (optional, gentle) |
| "What is new" | badge switched off | R25 |
| First run | none | R19, R14 |
| Text size, vibration switch | none | R21 |
| Reader feedback on a story | none | R26 |
| Sound design | voices only | R32 (needs paid generation: ask the owner first) |

## Ranked proposals (impact ÷ effort, best first)

| id | Screen | Proposal | Why | Source app | Tag | Effort |
|---|---|---|---|---|---|---|
| R1 | Home | "Continue" strip between the slider dots and the genre chips, only when a story is started: round cover 44 px, title, "Part 2 · 60%", play mark; tap opens the chat where the reader stopped. Two started stories: the strip scrolls sideways. | The most-used action in every reading app has no place here | Apple Books, Kindle, Scary Chat Stories | default-safe | S |
| R4 | Chat | The chosen draft never leaves the screen: the same element becomes the sent bubble. Add a frame-by-frame test that fails if its opacity is below 1 on any frame between tap and rest. | Owner sees it blink; Motion 11 describes this as done, so a regression or a path not covered (check each answer variant and a choice straight after a voice message) | Telegram | default-safe | S |
| R6 | Paywall | Same place and button, plus three small lines: what opens ("All 75 stories. No timers. No ads."), the price and period from the store, "Cancel any time · Restore". | No price before the system sheet is the category's top complaint; honest paywalls convert better | Blinkist, Headspace | default-safe | S |
| R3 | Chat | Sent bubble: first the conversation moves up by the bubble's full height (0.2 s), then the bubble settles; it starts from the draft's or input's position, never over the last received bubble. Test: bounding boxes of the new bubble and the one above never intersect on any frame. | Owner sees an overlap for a fraction of a second | Telegram, iMessage | default-safe | S |
| R2 | Chat | Incoming message: the typing bubble itself widens and grows to the message's size from its tail corner (spring, about 0.35 s), dots fade out in the first 0.1 s, words fade in over the last 0.15 s; messages above move in the same spring. No separate "grow from 60%". | "They should grow by the laws of physics": one object changing shape, anchored at its tail | iMessage, WhatsApp | default-safe | M |
| R5 | Ending | Under the ending line add one "Next story" card (cover, title, minutes; same genre, not yet read) as the main button; "Start over" becomes secondary. | The peak moment currently leads nowhere | Hooked | default-safe | S |
| R8 | Home | Selected genre chip: text white at full strength, fill one step lighter, others stay as now. Contrast between selected and not at least 3 : 1. | Selected state is barely visible | Libby, Wattpad | default-safe | S |
| R14 | Chat | "Tap to continue" fades out after the fifth tap in a story and returns after 10 s without a tap (the existing "breathing"). | Frees the bottom of the chat; the reader has learned it | Yarn | default-safe | S |
| R12 | App (Swift) | Keep progress, favourites and found endings in iCloud key-value storage. | "If I delete it I have to restart over again" | Lure reviews | default-safe | S |
| R7 | Chat | "Delivered" / "Read" in small grey under the reader's last sent bubble, set by the story (`receipt`), and a header status the story can change ("last seen 3:04", "offline"). | Free, phone-true suspense; "Read" and silence is a scare | iMessage, Bury me, my Love | default-safe | S |
| R11 | Story page | One hook sentence in white above the description; description three lines then "more" at every size; a small row of marks for what is inside (voice, video, parts). | Seven lines of grey text delay the button | Wattpad, Horror Chat Stories, Headspace | default-safe | S |
| R9 | Home | Calmer tiles: with a genre selected, drop the genre pill; "Interactive · 4 endings" in the neutral pill style, and the accent kept for endings found. | The accent is on 59 of 75 tiles and marks nothing | Opal, Flighty | default-safe | S |
| R15 | Chat (Swift) | One haptics map: selection tick on choosing an answer, soft impact when the reader's message lands, success on a new ending, heavy impact for a knock, nothing on ordinary incoming messages. | Apple: consistent, sparse, tied to causes | HIG, Things 3, (Not Boring) | default-safe | S |
| R21 | Menu (Swift) | Two switches in Menu: vibration, larger text (follows the system text size by default). | Apple asks for haptics to be optional; competitor has "AA" | Horror Chat Stories, HIG | default-safe | S |
| R17 | Search | A small caption above the dial the first three visits ("How scary?"); side words one step brighter than now. | The dial is not recognised as a control | Libby | default-safe | S |
| R20 | Chat | A styled time-skip line (centred small caps, thin rules either side): "20 MINUTES LATER". | Lets stories jump without narration paragraphs | Lure, Scary Chat Stories | default-safe | S |
| R24 | Home | Slider card: one meta line under the title lettering ("Horror · 5 min · 4 endings") and the progress line if started. | The largest card says the least | Lure, Hooked | default-safe | S |
| R19 | First run | First launch only: the first slider card is a short free story with a "Start here" line. | No guidance today | Yarn, Moonlitt | default-safe | S |
| R30 | Favourites, Search | Rows show endings dots (found of total) instead of "4 ENDINGS". | The collection is visible where the reader returns | Apple Books | default-safe | S |
| R28 | Home | After the third visit without using the reel, one toast: "Pull up at the bottom for a random story". | The owner's favourite feature is hidden under 38 rows | — | default-safe | S |
| R18 | Search | Three filter chips under the field: "Under 5 min", "Interactive", "With voice"; with an empty field, show these and the dial only. | Length and type are what readers choose by | Libby, Headspace | default-safe | M |
| R22 | Ending | A small share button that makes an image: cover, title, "Ending 2 of 4 · Invited In". | Free word of mouth | Flighty, Duolingo | default-safe | M |
| R5-b | Ending, story page | Endings as a list of names: found ones named, others "? ? ?". | Turns dots into something to collect | Bury me, my Love, (Not Boring) | behind switcher | M |
| R13 | Favourites | Sections: "Continue", then saved by genre as now, then "Finished" with endings dots. | Makes the tab a real library | Apple Books, Libby | behind switcher | M |
| R10 | Home | Every sixth row of the grid, one sideways shelf with a small heading: "Under 5 minutes", "New", "More like the last one you finished". | Breaks the wall, aids choice; grid and reel stay | Lure, Apple Books | behind switcher | M |
| R27 | Paywall | Free taps end only at a pause (end of a scene or part), with the first story free to the end; a quiet "last free part" line before it. | Cutting mid-sentence is the most hated pattern; a business decision for the owner | Scary Chat Stories vs Hooked reviews | behind switcher | M |
| R16 | Menu / ending | "Nights read": a row of seven small moons, filled for nights with at least one part read; no number lost, no reminders unless switched on; a missed night just stays empty. | Streaks help, loss-framed ones harm | Apple Books, Mobbin study | behind switcher | M |
| R25 | Home | "NEW" mark for two weeks on added stories, in the muted pill style. | Shows the catalogue is alive ("nothing new" is a Lure complaint) | Lure, Wattpad | default-safe | S |
| R29 | Covers | One colour grade for all covers (earlier proposal P4). | The grid reads as one catalogue | Hooked | behind switcher | M |
| R26 | Ending | Two small marks, liked or not, stored locally now and sent later. | Needed to rank stories honestly | Hooked | behind switcher | L |
| R31 | iPhone | Lock-screen widget "Continue: Nobody's Home · Part 2". | Return path without notifications | Flighty, Duolingo | default-safe | L |
| R32 | Chat | Quiet sound effects where the story calls for them. | Immersion; needs paid generation and the owner's yes | Tap Originals, (Not Boring) | behind switcher | L |

## Reference sheets

`refs/<app>.jpg` — the first screenshots from each App Store listing, fetched 2026-12-26 through Apple's public lookup; they belong to their publishers and are kept for internal reference only. `refs/_meta.json` has version, date, rating and the original image addresses for all 25 apps: Hooked, Yarn, Lure, Scary Chat Stories, Horror Games & Chat Stories, Chapters, Episode, Wattpad, Apple Books, Kindle, Libby, Medium, Readwise Reader, Telegram, WhatsApp, Signal, Duolingo, Flighty, Opal, Airbnb, Headspace, Things 3, Partiful, Structured, Arc Search.
