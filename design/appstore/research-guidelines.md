# Squeal Stories: App Review rules research (state as of 2026-12-17)

Scope: the current Apple rules that apply to submitting **Squeal Stories** (bundle `app.squeal.Squeal`, iPhone-only, horror/thriller chat-fiction, branching choices, voice notes, video bubbles, 21 stories × 5 languages, free taps then an auto-renewable subscription, AI-made cover art, possible AI voice/video and AI characters later). The earlier 2018–2019 app (different record "Squeal – Chat…", bundle `com.pauldevelopers.ios`) was rejected under 4.3.

**How to read the labels**
- **[APPLE]**: verified today on an official Apple page (developer.apple.com / apps.apple.com). Quotes are verbatim. The guidelines page says "Last Updated: October 16, 2026".
- **[SECONDARY]**: law firms, press, or developer blogs. Reliable context, but not Apple's own words.
- **[FORUM]**: Apple Developer Forums or developer anecdotes. These are real cases, but each one is a single data point.
- **[INFERENCE]**: my own reading of how a rule applies to Squeal.

Companion files in this folder: `audit-app.md` (code audit with file:line findings) and `listing-strategy.md` (ASO, competitors). This file covers the **rules** only and avoids repeating them.

---

## 0. Guideline changes since 2025 that matter to Squeal [APPLE]

| Date | Change | Relevance |
|---|---|---|
| 2025-07-24 | New age-rating system with 13+, 16+ and 18+, and new required questions on in-app controls, capabilities, medical/wellness and violent themes. Answers were due **2026-01-31**. Apple's reminder: "you must consider how all app features, including AI assistants and chatbot functionality, impact the frequency of sensitive content" ([news ks775ehf](https://developer.apple.com/news/?id=ks775ehf)) | Age rating, §5 |
| 2025-11-13 | **5.1.2(i)**: data shared "with third-party AI" must be disclosed, with explicit permission. **4.1(c)**: no other developer's icon, brand or name. 4.7 and 4.7.5 cover chatbots and age gating. 1.2.1(a) covers creator apps ([news ey6d8onl](https://developer.apple.com/news/?id=ey6d8onl)) | AI characters, §2 |
| 2026-02-06 | 1.2 now explicitly covers random/anonymous chat ([news d75yllv4](https://developer.apple.com/news/?id=d75yllv4)) | AI chat, §2 |
| 2026-04-28 | Uploads must be built with **Xcode 26+ and the iOS 26 SDK** ([upcoming requirements](https://developer.apple.com/news/upcoming-requirements/)) | §6 |
| 2026-06-08 | **4.3(a) and 4.3(b) rewritten** ("clarifies the basis… adds examples"). New 1.2 paragraph on developer responsibility. Kid/teen safety intro. DPLA AI terms ([news a233fmpw](https://developer.apple.com/news/?id=a233fmpw)) | **Main 4.3 risk**, §1 |
| 2026-09-09 | Uploads must target iOS 13 or later (Squeal targets 17; no issue) | none |
| 2026-10-16 | 1.2 clarified (covers "AI content creation apps"; possible Code of Conduct violation). **2.3.14** creative assets. **2.5.19** hidden/dormant/undocumented features ([news 92th7e5i](https://developer.apple.com/news/?id=92th7e5i)) | Test buttons, AI rollout, §6 |
| 2026-11-02 / 11-16 | New age-rating descriptors: **Dating and Relationships** (minimum **18+**) and Shared Location. Every app must answer them by **2027-01-12** ([news yxkh08us](https://developer.apple.com/news/?id=yxkh08us)) | Romance stories and AI characters, §5 |

---

## 1. Spam / duplicates (4.3), minimum functionality (4.2), copycats (4.1)

### 1.1 Current rule text [APPLE] ([guidelines](https://developer.apple.com/app-store/review/guidelines/))

- **4.3(a)**: "Don't create multiple Bundle IDs of the same app (for example, submitting a separate map app for every city…)… consider submitting a single app and providing the variations using in-app purchase."
- **4.3(b)**: "Don't submit apps that are indistinguishable from what's already widely available. Opportunistically creating variants of existing app categories or popular apps degrades App Store discovery… Certain kinds of apps, such as dating, flashlight, sound effects, wallpaper, simple timers, and fortune telling, are well established on the App Store and we will not accept new submissions unless they offer a **meaningfully different or improved experience**. We may remove these apps from the App Store going forward if they are not updated, improved, or do not attract customers… Repeated submissions of this kind may lead to removal from the Apple Developer Program."
- **4.2**: "If your app is not particularly useful, unique, or 'app-like,' it doesn't belong on the App Store… **Apps that are simply a book or game guide should be submitted to the Apple Books Store.**"
- **4.1(a)**: "Don't simply copy the latest popular app… or make some minor changes to another app's name or UI and pass it off as your own." **4.1(c)**: "You cannot use another developer's icon, brand, or product name in your app's icon or name, without approval."
- **After You Submit**: "if your app is repeatedly rejected for the same guideline violation or you've attempted to manipulate the review process, review of your app will take longer to complete."

### 1.2 How Apple applies it to story and chat-fiction apps

- **Squeal's 2019 rejection is the classic 4.3 template.** It read: "your app provides the same feature set as other apps submitted to the App Store; it simply varies in content or language". The same wording appears in other rejections ([forum 112848](https://developer.apple.com/forums/thread/112848), 2019–2025). **[FORUM]**
- **Current template (2024–2025)**: "shares a similar binary, metadata, and/or concept as apps submitted to the App Store by other developers, with only minor differences… submit a unique app with distinct content and functionality." **[FORUM]**
  - A **visual-novel / interactive-story app** got this rejection twice, even after adding voice-over, collectibles and a new story-access UI. The second rejection was a one-line "issues still need your attention", and the developer saw no evidence the new build was opened. Apple's only advice was an App Review Board appeal ([forum 765178](https://forums.developer.apple.com/forums/thread/765178), Oct 2024).
  - Travel apps got the same template; Apple pointed the developer to an App Review appointment ([forum 799394](https://developer.apple.com/forums/thread/799394), Sep 2025).
- **Content-only story apps also face 4.2 "primarily a book".** An interactive picture-book app with 3D, music and voice-over was told "Your app is primarily a book and is therefore not appropriate for the App Store" ([forum 747299](https://developer.apple.com/forums/thread/747299), Feb 2024). **[FORUM]** For Squeal, "linear chat stories you tap through" is exactly the shape that triggers both 4.2 and 4.3.
- **Chat fiction is not on Apple's named list** (dating, flashlight, wallpaper…), but the June 2026 text explicitly reaches "variants of existing app categories". Many horror chat-story apps are live, some updated in 2026. **[APPLE app pages]**
  - *Scary Chat Stories: Addicted* (13+, frequent horror) now has an **AI interactive mode** in which an AI plays the characters ([App Store](https://apps.apple.com/us/app/scary-chat-stories-addicted/id1344484784)).
  - *Horror Games & Chat Stories* (9+, UGC, typed chat with "an assistant") ([App Store](https://apps.apple.com/US/app/id1382123330)).
  - *Static: Anthology*, a 2026 app in **Games** where you type free-text actions, with multiple endings ([App Store](https://apps.apple.com/us/app/id6757466359)).
  - *Yarn* (16+, last update 2021).
  - **[INFERENCE]** Apple still approves new entrants in 2026, but the ones that get through position themselves as *interactive games*, not readers.
- **Scale.** Apple's fraud-prevention reports count 371k "spam/copycat/misleading" rejections in 2025 (~18% of all rejections). Apple attributes 2026's rise to AI-built submissions ([Appaloma summary](https://www.appaloma.com/research/guideline-4-3-spam-rejection), citing Apple's May reports). **[SECONDARY]**

### 1.3 Does the account's 2019 rejection matter?

- **Official position [APPLE]**:
  - Repeated rejections for the same guideline slow down review ("will take longer").
  - Repeated spam submissions "may lead to removal from the Apple Developer Program" (4.3(b)).
  - Apple does not publish any rule that an old rejection on another record taints a new app.
- **In practice [FORUM/SECONDARY]**:
  - Reviewers compare the binary, metadata and concept against everything submitted, which can include your own earlier submissions. One 2026 case got a 4.3(a) match against a *terminated account's* app; the developer won by proving authorship with git history, approved builds and dated design files ([Josh Dance essay](https://www.joshdance.com/essays/what-to-do-if-your-app-gets-rejected-for-4-3a-spam), Sep–Nov 2026).
  - Some developers report "extended review" that covers the whole account, not just the app.
- **Bundle ID**:
  - Do **not** resubmit the same concept under yet another bundle ID or a second account. 4.3(a) explicitly targets multiple bundle IDs, and secondary guides warn this escalates to account action ([dev.to letsdeploy](https://dev.to/letsdeployit/app-rejected-under-apple-guideline-43-spam-how-to-fix-it-4caj), Oct 2026). **[SECONDARY]**
  - Keep the single new record (`app.squeal.Squeal`) and fight any 4.3 there: reply, then one appeal.
- **Removing the old "Squeal – Chat…" record [APPLE]** ([Remove an app](https://developer.apple.com/help/app-store-connect/create-an-app-record/remove-an-app/)):
  - "You can't remove apps that are in the following states: Ready for Review, Waiting for Review, In Review, Metadata Rejected, or **Rejected**."
  - Removal costs ownership of the old app name. "if you've uploaded a build, your bundle ID can't be reused" (fine: the old bundle `com.pauldevelopers.ios` is not needed).
  - **Action:** Pavel checks the old record's state in App Store Connect.
    - If it is removable (e.g. "Developer Rejected" or "Prepare for Submission" with availability set to none), remove it.
    - If it is stuck in "Rejected", it cannot be removed from the UI. Leave it. It is not on sale and does no harm. Mention it in review notes as "the 2019 predecessor, never released; this is a ground-up rebuild" (transparency beats looking like a duplicate). Optionally ask Apple via Contact Us.
  - **[INFERENCE]** Removing it is nice-to-have, not a blocker. What matters is that the new binary looks and behaves differently.

### 1.4 Concrete risks for Squeal (from the repo audit + rules)

1. The icon is pixel-identical to the rejected 2018 icon, and 20 of 21 stories are the same 2018 stories. The same tabs, menu items and "100 free taps" make it a near-duplicate of the *rejected* binary concept (see `audit-app.md` #8, #9).
2. The differentiators (choices, endings, voice notes, video bubbles) exist in **one** story (Two Knocks). A reviewer who opens a random tile sees a plain "tap → message" reader, which is the exact 4.3 / 4.2 pattern.
3. "Romance" genre plus chat format plus a subscription paywall is the Hooked/Yarn shape.

### 1.5 Fixes (prioritised)

1. **Make the interactive layer the core, not a demo.**
   - Before submission, have several interactive stories (≥5 is a reasonable floor; ideally interactive is the default) with branching, multiple endings, voice notes and video bubbles. Put them first on Home with an "Interactive" badge.
   - Unique mechanics that a book cannot have help with both 4.2 and 4.3: the fear scale, choices that change endings, timed or real-time messages, notifications from characters (if added, they must be opt-in), and audio/video.
2. **New visual identity.** New icon (keep the owl brand, new artwork) and new covers (v2 plan). The app name should not reuse "chat stories" phrasing the way competitors do (listing-strategy suggests "Squeal: Interactive Horror").
3. **Consider category Games › Adventure / Interactive Fiction** once interactivity dominates. Precedent: *Static: Anthology* in Games. **[INFERENCE]**
4. **Review notes (App Review Information → Notes)**, specific per 2.3.1(a) ("generic descriptions will be rejected"):
   - what is unique, and where to see it ("Open *Two Knocks* → make a choice at message 12 → hear the voice note…");
   - that the stories, design and code are original and owned;
   - that the 2019 record is a predecessor that was never released;
   - a link to a 60–90 s screen recording.
   - No demo account is needed (no login).
5. **If rejected under 4.3:**
   - Reply in App Store Connect with specifics plus the video.
   - Then file **one** App Review Board appeal that "point[s] to the specific requirements involved and explain[s] how your app satisfies them" ([appeal help](https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board)). Only one appeal per rejected app.
   - Don't resubmit while an appeal is open.
6. **Optional pre-check:** book a free 30-min **App Review appointment** (Meet with Apple, Tue/Thu, Webex). Apple says it "cannot preapprove apps", but you can ask how a chat-fiction app with interactive features is assessed ([appointment help](https://developer.apple.com/help/app-review/before-submitting-for-review/app-review-appointment/)). **[APPLE]**

---

## 2. AI-generated content and future AI characters

### 2.1 What Apple requires today [APPLE]

- **No App Review guideline requires labelling AI-generated images, voice or video** in an app or its metadata (checked across the full guidelines text dated 2026-10-16). AI art is treated like any other asset:
  - **5.2.1**: "Don't use protected third-party material… Apps should be submitted by the person or legal entity that owns or has licensed the intellectual property". The art must not reproduce real people, brands or film stills.
  - **2.3 / 2.3.3**: screenshots must "not… misrepresent the app's actual interface".
  - **2.3.8**: icons, screenshots and previews must suit a **4+** audience "even if your app is rated higher".
- **1.2 (Oct 2026)** now names "AI content creation apps" as UGC. That applies only if **users** generate content (e.g. readers chatting with AI characters), not to art the developer generated offline.
- **China mainland only**: App Store Connect has an "App Compliance" page with declarations for "Artificial Intelligence-generated or Synthetic content (AIGC)" ([release notes 2026-11-16](https://developer.apple.com/help/app-store-connect/release-notes/)). **[INFERENCE]** Simplest path: don't distribute in China mainland at launch, which also avoids ICP filing.
- Secondary sites claim broad Apple "AI disclosure rules"; I found **no Apple text** backing that beyond 5.1.2(i) and 1.2 ([example](https://jonathansblog.co.uk/app-store-ai-disclosure-rules)). **[SECONDARY]**

### 2.2 Law and vendor terms (outside Apple)

- **EU AI Act Art. 50** has applied since **2026-08-02** ([AI Act text, Art. 50](https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-50/); [Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/)). **[SECONDARY]**
  - **50(1)**: systems that interact directly with people must tell them they are dealing with AI, unless obvious. **This would apply to AI characters.** The disclosure should come at first interaction, e.g. "Characters in this mode are AI".
  - **50(4)**: deployers must disclose AI deep-fake image/audio/video. For "evidently artistic, creative, satirical, fictional or analogous work", the duty is "limited to disclosure of the existence of such generated or manipulated content in an appropriate manner that does not hamper the display or enjoyment of the work".
  - **[INFERENCE] For Squeal:** a one-line credit is enough, e.g. "Cover art, some voices and videos created with AI tools" on the About/Credits screen or the story page. It is cheap and also covers OpenAI/ElevenLabs usage-policy expectations about disclosing synthetic voices (noted in `audit-app.md` #15).
- **Story author "Claude"** on Two Knocks: Claude is a third-party trademark (5.2.1 / 4.1(c) spirit). Use a pen name or "Squeal Originals". **[INFERENCE]**

### 2.3 If AI characters are added (reader types, an LLM replies)

These are **[APPLE]** rules plus inference.

- **5.1.2(i)**: "You must clearly disclose where personal data will be shared with third parties, **including with third-party AI**, and obtain explicit permission before doing so."
  - A first-use consent sheet must name the provider and purpose (e.g. "Your messages in AI mode are sent to Anthropic to generate replies").
  - Add an opt-out (AI mode stays optional; the regular stories still work), plus privacy policy and App Privacy label updates ("User Content", linked or not).
  - Practical guidance on naming the provider: [dev.to 5.1.2(i)](https://dev.to/arshtechpro/apples-guideline-512i-the-ai-data-sharing-rule-that-will-impact-every-ios-developer-1b0p). **[SECONDARY]**
- **1.2 / 4.7.1** (chatbots are named in 4.7). The app must include:
  - "A method for filtering objectionable material"
  - "A mechanism to report offensive content and timely responses to concerns"
  - "The ability to block abusive users"
  - "Published contact information"
  - Forum and secondary reports say reviewers expect a **per-message Report** action (long-press), your **own** filter (the model vendor's filter is not enough), a way to block or end the persona, and EULA terms forbidding objectionable content. AI-chat 1.2 rejections rose sharply in Mar–Apr 2026 ([ptkd](https://ptkd.com/journal/guideline-1-2-user-generated-content-ugc-ai-chat)). **[SECONDARY]**
- **4.7.5**: "provide a way for users to identify software that exceeds the app's age rating, and use an age restriction mechanism based on verified or declared age". Use the Declared Age Range API (§5).
- **Age rating impact**:
  - Apple's age-rating notice says to account for "AI assistants and chatbot functionality" when judging frequency.
  - The new **Dating and Relationships** descriptor covers a "persistent character, avatar, or conversational companion that engages the user in sexual or romantic exchanges, **whether scripted or generated**". That forces **18+**. **AI characters in romance stories would make the whole app 18+.**
  - "Messaging and Chat" is defined as users communicating *with one another*, so chatting with an AI is not that capability. **[INFERENCE]**
- **2.5.19 / 2.3.1(a)**:
  - Don't ship the AI mode dormant or behind a remote flag before review ("Don't include any hidden, dormant, or undocumented features").
  - Ship it in a version whose review notes describe it with specifics.
- **Licence check:** 1.2 says "It is your responsibility to remove content that violates this guideline". The server needs logging, moderation and a takedown path.

---

## 3. Subscriptions and paywall

### 3.1 Rule text [APPLE]

- **3.1.1**: unlocking "access to premium content" requires in-app purchase. "you should make sure you have a restore mechanism for any restorable in-app purchases."
- **3.1.2(a)**:
  - "you must provide ongoing value… the subscription period must last at least seven days and be available across all of the user's devices."
  - Episodic content and "access to large collections of, or continually updated, media content" are listed as appropriate. **[INFERENCE]** Squeal must keep adding stories to justify a subscription; a one-off library is weaker.
  - "Apps that attempt to trick users into purchasing a subscription under false pretenses or engage in bait-and-switch… will be removed".
- **3.1.2(c)**: "Before asking a customer to subscribe, you should clearly describe what the user will get for the price… Ensure you clearly communicate the requirements described in Schedule 2" of the DPLA.
- **Schedule 2 §3.8(b)** (Aug 2024 wording, quoted by [RevenueCat](https://www.revenuecat.com/blog/engineering/schedule-2-section-3-8-b); Apple's DPLA page would not render that section today) requires disclosing:
  - title of the subscription;
  - length;
  - price, and price per unit if appropriate;
  - "Links to Your Privacy Policy and Terms of Use must be accessible within Your Licensed Application."
- **Apple subscriptions page** ([link](https://developer.apple.com/app-store/subscriptions/)). The sign-up screen must include:
  - "Subscription name and duration, and the content or services provided during the subscription period"
  - "Full renewal price, shown clearly and prominently, and localized"
  - "A way for current subscribers to sign in or restore purchases"
  - "your app **and App Store metadata** must include links to your Terms of Use and Privacy Policy."
  - "the amount that will be billed must be the most prominent pricing element"; per-week breakdowns must be "subordinate".
  - For free trials: "clearly indicate how long the free trial lasts and the price billed once the free trial is over."
- **5.6 Code of Conduct**: no tricking users into "unwanted purchases".
- **App Store Connect (release notes 2026-08-19)**: "The first… auto-renewable subscription… must be submitted with a new app version." **2.1(b)**: in-app purchases must be "complete, up-to-date, visible to the reviewer and functional."

### 3.2 Common rejections [FORUM/SECONDARY]

- **2.1(b): "In-app purchase products… could not be found in the submitted binary."**
  - Happens when products exist in App Store Connect but the paywall isn't reachable, or when stale draft products are attached.
  - Stale drafts can be **undeletable** and cause repeated rejections ([forum 844219](https://developer.apple.com/forums/thread/844219)). Create **only** the products the binary really sells.
  - Another reviewer missed products below the fold ([forum 812196](https://developer.apple.com/forums/thread/812196), Jan 2026).
- **3.1.2 for missing Terms/Privacy links in the app *or* in the description**, even when the paywall itself is correct ([AngularCorp, 2026](https://www.angularcorp.com/insights/apple-guideline-3-1-2-subscription-rejection-missing-links/)).
- **Misleading pricing**: a weekly price shown larger than the billed annual amount, or a "Continue" button that hides the trial terms.

### 3.3 What Squeal's paywall must show (checklist)

Today none of this exists: the "subscription" is a demo toggle and `premium` defaults to true (see `audit-app.md` #1–4).

- [ ] StoreKit 2:
  - `Product.products(for:)`, `purchase()`, a `Transaction.updates` listener at launch, and `Transaction.currentEntitlements` as the only source of `premium` (default false).
  - **Restore Purchases** → `AppStore.sync()`.
  - `SubscriptionStoreView` (iOS 17+) gives a compliant layout, including the policy links.
  - **[APPLE docs; StoreKit 2 is not "required", but the original API is legacy.]**
- [ ] On the paywall:
  - plan name;
  - period (≥7 days; weekly/monthly/yearly);
  - **billed price as the most prominent number** (localized `displayPrice`);
  - trial length and the price after the trial;
  - "renews automatically unless cancelled at least 24 hours before the end of the period; manage in Settings";
  - what is unlocked ("all stories, unlimited messages");
  - Restore;
  - Terms of Use (EULA) and Privacy Policy links.
- [ ] **Free taps / metered access** is allowed. Apple itself recommends prompts "when they near their monthly limit of free articles".
  - **[INFERENCE]** Show the meter ("23 free messages left") and say "Free to start" in metadata, not "free stories". A silent lifetime meter that cuts off mid-scene invites 3.1.2 / 5.6 "bait" complaints.
- [ ] App Store Connect:
  - Privacy Policy URL;
  - EULA: Apple standard EULA (`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`) or a custom one;
  - **put the Terms of Use link in the description of every localization**;
  - subscription group with display names and descriptions in all 5 languages;
  - a review screenshot of the paywall;
  - submit the subscription **together with the 1.0 version**.
- [ ] **Paid Apps Agreement active**, plus banking and tax forms. Owner notes say it has **expired**, and products can't be sold without it.
- [ ] Menu has a "Manage subscription" entry (`showManageSubscriptions`). Recommended by Apple, not mandatory.
- [ ] Review notes: "Paywall appears after N free messages. To reach it quickly: …". Sandbox purchases work without a demo account.

---

## 4. Privacy

### 4.1 Rules [APPLE]

- **5.1.1(i)**: "All apps must include a link to their privacy policy in the App Store Connect metadata field **and within the app** in an easily accessible manner." This applies even to apps that collect nothing. The policy must state what is collected (here: nothing by the developer; purchases handled by Apple), the policy for third parties/SDKs, retention/deletion, and how to revoke consent.
- **5.1.1(v)**: no login is needed if there are no account features. Account deletion inside the app is required **only if accounts exist** ([account deletion help](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion)). If accounts are added later (e.g. for AI mode or sync), deletion must be in-app, cover all associated data, and warn that the Apple subscription continues and must be cancelled separately.
- **5.1.2(i)**: ATT permission is needed only for tracking. Squeal has no SDKs and no tracking, so no ATT prompt (do **not** show one needlessly).
- **Privacy manifest**: required-reason APIs must be declared ([privacy manifest docs](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files); enforced since 2024-05-01).
  - Squeal's `ios/Squeal/PrivacyInfo.xcprivacy` declares UserDefaults `CA92.1`, tracking false and no collected data. **That is correct** for the current app.
  - Re-check if any file-timestamp, disk-space or boot-time APIs or any SDK get added.
- **App Privacy label**: "Data Not Collected" is truthful today. **[INFERENCE]** Apple's purchase processing doesn't count as developer collection. If a crash reporter or analytics is added later, update the label.
- **EU DSA trader status** ([help](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/)):
  - Mandatory to declare. Selling subscriptions is a listed factor for being a "trader".
  - For individuals, the **address (or P.O. Box with proof), phone and e-mail are published** on EU product pages.
  - Non-traders: "consumers in the EU will be informed that consumer rights… won't apply". Apps without verified trader status were removed from the EU store from 2025-02-17.
  - **Pavel must decide.** Realistically he is a trader. Consider a P.O. Box or a business address and a dedicated phone and e-mail.

### 4.2 Squeal actions

- [ ] Publish a website with a Privacy Policy, Terms/EULA and a Support page with a monitored e-mail. The Support URL is mandatory in App Store Connect.
- [ ] Menu: Privacy Policy and Terms of Use rows. Make "E-mail Support" open `mailto:` (currently a placeholder toast: `audit-app.md` #5, #6).
- [ ] If AI mode is added: consent sheet, policy section naming the provider, new label entries, retention period, and a server-side deletion path.

---

## 5. Age rating and age-assurance laws

### 5.1 The new questionnaire [APPLE] ([values & definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions))

Tiers on iOS 26+ (rows quoted from Apple's table):

| Descriptor | Infrequent → | Frequent → |
|---|---|---|
| Horror/Fear Themes ("anxiety, dread, or terror… supernatural or psychological elements; body horror…") | 9+ | **13+** |
| Profanity or Crude Humor | 9+ | 13+ |
| Mature or Suggestive Themes ("…real-world crimes, **psychological trauma or abuse**, moral or ethical dilemmas…") | 9+ | **16+** |
| Realistic Violence ("Aggressive physical conflict or harm involving humans in lifelike situations") | 13+ | **18+** |
| Prolonged Graphic or Sadistic Realistic Violence ("realistic and/or extreme depictions of gore, human injury, or death") | **Unrated: cannot be published** | Unrated |
| Sexual Content or Nudity ("mild romantic intimacy, implied sexual activity…") | 13+ | 18+ |
| Medical or Treatment Information | 13+ | 16+ |
| Alcohol/Tobacco/Drugs | 13+ | 18+ |
| **Dating and Relationships** (incl. "persistent character… conversational companion that engages the user in sexual or romantic exchanges, whether scripted or generated") | **18+** (no frequency) | 18+ |

Other points from Apple:
- The developer may also **raise** the rating voluntarily.
- 2.3.8 still requires **4+-appropriate icon, screenshots and previews** whatever the rating.
- **1.1.2** forbids "Realistic portrayals of people or animals being killed, maimed, tortured, or abused".
- **1.1.7** forbids capitalising on current tragedies.

### 5.2 What horror chat apps get [APPLE app pages]

| App | Rating | Descriptors |
|---|---|---|
| Scary Chat Stories: Addicted | 13+ | frequent horror; infrequent profanity, sexual content, weapons |
| Static: Anthology | 13+ | frequent horror and cartoon violence; infrequent realistic violence, mature themes, drugs, weapons |
| Yarn | 16+ | frequent mature/suggestive |
| Horror Games & Chat Stories | 9+ | infrequent horror (low; probably under-declared) |

### 5.3 Squeal mapping [INFERENCE]

- Murders, cannibalism, a serial killer, and a child-harassment/child-suicide reference (`audit-stories.md`, `audit-app.md` #14) mean:
  - **frequent horror** → 13+;
  - **frequent mature themes** (crimes, trauma) → **16+**;
  - if killings are described in lifelike detail across many stories → "Frequent realistic violence" → **18+**.
  - Detailed gore (skinning, cannibalism described graphically) risks the **"Prolonged graphic or sadistic"** bucket, which is unpublishable. Keep violence implied or off-page, not described.
- **Target 16+.** It is honest for a horror anthology and avoids 18+ consequences:
  - Since 2026-02-24, Apple **blocks 18+ downloads in Australia, Brazil and Singapore** unless the user is confirmed adult ([news f5zj08ey](https://developer.apple.com/news/?id=f5zj08ey));
  - 18+ apps get less exposure overall.
- **Romance stories:** if the *reader* is the romantic counterpart exchanging flirtatious or sexual messages with a character (scripted counts), the new **Dating and Relationships** descriptor applies → **18+**.
  - Stories where the reader *watches* two characters chat are not "engaging the user". Romance between characters falls under Sexual Content / Mature Themes.
  - Audit "Clinical Love", "Perfect Match" and "First Impressions" for second-person romantic exchanges. Answer the new question by **2027-01-12** or with the first submission, whichever comes first.
- In-App Controls → **Age Assurance**: declare it only if the Declared Age Range API is really used.

### 5.4 Age-assurance laws (US states, other countries)

- **Apple's position [APPLE]** ([age-assurance Q&A](https://developer.apple.com/support/age-assurance/)): "In regions where legally required, you need to check the age of the people using your app with the Declared Age Range API… developers are responsible for their own age restrictions."
  - Significant updates for minors need parental re-consent (PermissionKit).
  - Revoked consent arrives as `RESCIND_CONSENT` in App Store Server Notifications.
  - Requires the iOS 26.2+ SDK; rebuild against 26.5+ for the simplified `confirmed` signal.
  - "There are no changes to the App Review process."
- **Status by jurisdiction [SECONDARY]** ([Squire Patton Boggs / PrivacyWorld, updated 2026-11-19](https://www.privacyworld.blog/2026/11/app-store-age-verification-laws-your-questions-answered-updated/); [Security Boulevard, Dec 2026](https://securityboulevard.com/2026/12/app-store-age-laws-what-changes-on-january-1-2027/); [AppleInsider 2026-06-03](https://appleinsider.com/articles/26/06/03/age-verification-now-mandatory-for-app-store-users-in-texas)):
  - **Texas SB 2420: enforceable since 2026-06-04.** The Fifth Circuit stayed the Dec-2025 injunction, SCOTUS declined to vacate on 2026-07-06, and a merits decision is pending. Developers must use store age and consent signals, rate the app and its IAPs, and delete age data after use.
  - **Utah**: Apple began sharing age categories for new Utah accounts from 2026-05-06. After amendment (HB 498), statutory obligations start **2027-05-06**.
  - **Louisiana**: obligations from **2027-07-01**. Apple's Feb-2026 news said 2026-07-01, before the law was amended; the law firm's date is newer.
  - **California AB 1043**: **2027-01-01**. Request the age signal at download/launch; it counts as actual knowledge. Apps installed before then have until 2027-07-01.
  - **Alabama**: 2027-01-01, under challenge.
  - Australia, Brazil and Singapore: 18+ gating, done by Apple.
- **Does it affect Squeal? Yes, modestly.** **[INFERENCE]**
  - It is a paid horror app rated 13+/16+ with users in Texas now and California from 2027-01-01.
  - Minimum work:
    - call the Declared Age Range API on launch where required;
    - for users under 16 (or under the rating), hide content above the rating or block, and don't let them buy without the Apple-side consent;
    - handle `RESCIND_CONSENT`;
    - decide what a "significant change" is (adding AI chat would be one);
    - don't store age data beyond use.
  - Get legal advice for anything beyond this. The deployment target is iOS 17 and the API needs iOS 26+, so gate with `#available` and treat older OS users as "unknown" (Apple does not provide signals there).

---

## 6. Other submission requirements (late 2026)

| Item | Current rule | Source | Squeal status / action |
|---|---|---|---|
| Xcode/SDK | "Apps uploaded… must be built with **Xcode 26 or later** using an SDK for iOS 26" (since 2026-04-28). Xcode 27 / iOS 27 SDK uploads accepted since 2026-09-14, and 27.3 since 2026-12-14. **[INFERENCE]** By Apple's yearly pattern, expect Xcode 27 to become mandatory around **April 2027** | [APPLE requirements](https://developer.apple.com/news/upcoming-requirements/), [release notes](https://developer.apple.com/help/app-store-connect/release-notes/) | CI uses Xcode 26: OK. Plan for Xcode 27 |
| Min OS target | iOS 13+ (since 2026-09-09) | [APPLE] | 17.0: OK |
| iPhone screenshots | "To submit your app, you must provide screenshots for… **iPhone: At least one screenshot for iPhone with Dynamic Island (medium display)**", i.e. 1206×2622 or 1179×2556. Large 6.9" (1320×2868 etc.) is optional and scales down. Up to 10 per size; JPEG/PNG, **no alpha** (since 2026-07-08) | [APPLE screenshot specs](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) | Provide **both** 6.3" (1206×2622) and 6.9" (1320×2868) sets per locale. Wording changed from the older "6.9" required" rule, so supplying both is safest |
| iPad | 13" screenshots required **only if the app supports iPad** | [APPLE] | `TARGETED_DEVICE_FAMILY: 1`: none needed. **[FORUM]** Reviewers may still launch iPhone-only apps on iPad in compatibility mode, so test that it doesn't break |
| "iPhone Duo" | "Starting April 2027, any apps or games submitted will need to include screenshots for iPhone Duo" | [APPLE release notes 2026-10-05] | Not needed now; plan for spring 2027 |
| Screenshot content (2.3.3) | "approve only those submissions where **more than half** of screenshots show the app in use"; no misleading marketing; 4+-appropriate (2.3.8) | [APPLE 2.3.3 help](https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots) | Show the chat with a choice, voice bubble and video bubble. No gore on covers in screenshots |
| App previews | Optional (≤30 s, captured from the app) | [APPLE] | Recommended: a preview showing choices, voice and video proves "not a clone" |
| Creative assets (2.3.14, new Oct 2026) | Must "pertain to your app's content…, be appropriate for all audiences… no… specific or discounted pricing" | [APPLE] | Optional |
| Name / keywords (2.3.7, 4.1) | Name ≤30 chars; no "trademarked terms, popular app names" in metadata. 4.1 help: "Don't include references to popular app names or trademarked terms in **any** metadata field" | [APPLE](https://developer.apple.com/help/app-review/guideline-reference/4-1-prevent-copycat-rejection) | **Never use** Hooked, Yarn, Wattpad, Tap, Duskwood, etc. in keywords, subtitle or description. Use "chat stories" and "text stories" only as generic words |
| Metadata localization | Each locale's name, subtitle, description, keywords, and Terms link in the description | [APPLE] | 5 locales; each description needs the EULA link. **[INFERENCE]** Russia storefront: Apple IAP has been unavailable since 2022 (not re-verified today), so decide whether to list there |
| Accessibility Nutrition Labels | "voluntary to start"; will become mandatory later, with no date given | [APPLE](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels) | Claim only verified features (Dark Interface, Reduced Motion, VoiceOver after a device test). Not Larger Text until Dynamic Type works |
| Export compliance | `ITSAppUsesNonExemptEncryption = NO` if only OS-provided/exempt encryption | [APPLE](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations.md) | Already set to NO: correct. If a server with HTTPS is added later, it stays NO (OS TLS is exempt) |
| Sign in with Apple (4.8) | Needed only if a third-party/social login is offered | [APPLE] | No login: N/A |
| Demo account (2.1(a)) | "include demo account info… if your app includes a login" | [APPLE] | N/A. Give paywall/interactive navigation steps in notes |
| App Review contact | Phone in international format (since 2026-08-19) | [APPLE release notes] | e.g. +7… / +… |
| 2.1 completeness | "placeholder text, empty websites, and other temporary content should be scrubbed"; no crashes | [APPLE] | Remove the "{x} — in the iPhone app" toasts, demo subscription and TEST-UNDO "↶" |
| **2.5.19 (new)** | "Don't include any hidden, dormant, or undocumented features… grounds for removal… and termination" | [APPLE] | No hidden debug toggles, demo switches or remote-enabled AI mode in the release build |
| 5.2 IP | Own or license everything: stories (incl. translations), covers, fonts, music, voice | [APPLE] | Covers of unknown origin, one with a recognisable person: **replace** (v2 plan). Proof of rights to the 2018 freelance stories and translations. Bundled fonts must be licensed for app embedding (Avenir Next is a system font: OK) |
| 5.2.5 | Don't look "confusingly similar to… Messages" | [APPLE] | **[INFERENCE]** A chat UI is fine, but avoid Apple's exact iMessage bubble blue/green, "iMessage" text, and Apple-style status bars inside stories |
| 2.3.10 | No other platforms' names or imagery in the app or metadata | [APPLE] | Stories that mention "WhatsApp", "Android" etc. in-story are probably OK as fiction. Never in metadata/screenshots |
| China mainland | ICP and AIGC declarations on the App Compliance page | [APPLE release notes 2026-11-16] | Exclude China mainland at launch |

---

## 7. MUST DO before submission (prioritised)

**Blockers (will be rejected or can't sell)**
1. **Real StoreKit 2 subscription** with Restore. `premium` comes from entitlements only (default false). The subscription is created in App Store Connect and **submitted with version 1.0**. Don't leave extra draft products. (3.1.1, 3.1.2, 2.1(b))
2. **Compliant paywall**: plan, period, billed price most prominent, trial and after-trial price, auto-renew/cancel wording, what's unlocked, Restore, **Terms of Use + Privacy Policy links**. (3.1.2(c), Schedule 2 §3.8(b))
3. **Website**: Privacy Policy, Terms/EULA, Support page with a monitored e-mail. URLs go in App Store Connect. **Terms link in every localized description.** Menu rows for Privacy/Terms; working e-mail support. (5.1.1(i), 3.1.2, 2.1)
4. **Paid Apps Agreement renewed**, plus banking and tax. **DSA trader status** declared (decide what contact info becomes public).
5. **Remove all placeholders and debug features**: demo subscription toggle, "in the iPhone app" toasts, TEST-UNDO "↶". (2.1, 2.5.19)
6. **Replace covers without documented rights**, especially the recognisable-person cover. Have written proof of rights to the 2018 stories and their translations. (5.2.1)
7. **Age-rating questionnaire** answered honestly, including the **new Dating & Relationships and Shared Location questions** (all apps by 2027-01-12). Edit stories so violence is not "prolonged graphic/sadistic" (unpublishable). Target **16+**. Check romance stories for second-person romantic exchanges (→ 18+).

**High (main 4.3 / 4.2 risk)**

8. **Make interactivity the core**: several interactive stories with choices, endings, voice and video at launch, surfaced first and badged. A random tile should not look like a 2018 reader.
9. **New icon and visual identity**. The current icon equals the rejected 2018 icon.
10. **Specific review notes**: what is unique and the exact taps to see it; content is original and owned; the 2019 record is a never-released predecessor and this is a full rewrite; link to a screen recording; how to reach the paywall.
11. **Old "Squeal – Chat…" record**: remove it if its state allows. If it is stuck in "Rejected", leave it and explain in the notes. **Never** submit the same concept under another bundle ID or account.
12. Prepare a **4.3 response kit** in advance: video, feature list, git history, dated design files. Reply first, then one App Review Board appeal. Optionally book an App Review appointment before submitting.

**Medium**

13. **Screenshots**: 6.3" (1206×2622) and 6.9" (1320×2868), no alpha, over half showing the app in use (choice, voice, video), 4+-safe imagery. Optional app preview video.
14. **Metadata in 5 languages**, no competitor names in keywords or subtitle (4.1, 2.3.7). Exclude China mainland. Decide on the Russia storefront.
15. **Declared Age Range API** (iOS 26+, `#available`) for Texas now and California from 2027-01-01, plus `RESCIND_CONSENT` handling. Gate content above the user's age band. Get a short legal check.
16. **AI disclosure credit** ("Some cover art, voices and videos created with AI tools") on an About/Credits screen (EU AI Act Art. 50(4), vendor terms). Replace the author "Claude" with a pen name.
17. **Accessibility labels**: claim only what is verified.
18. Visible free-message meter, and "Free to start" wording in metadata.

**Later: only if AI characters are built**

19. Ship AI mode only in a reviewed version (2.5.19, 2.3.1(a)) with:
    - consent naming the AI provider (5.1.2(i));
    - in-app "characters are AI" notice (AI Act 50(1));
    - own content filter, per-message Report, block/end persona, published contact, EULA ban on objectionable content (1.2 / 4.7.1);
    - age gating via declared age (4.7.5);
    - updated privacy policy and labels;
    - no romantic or sexual AI companions unless accepting 18+.

---

## Sources

**Apple (official)**
- App Review Guidelines (Last Updated 2026-10-16): https://developer.apple.com/app-store/review/guidelines/
- Guideline news:
  - 2026-10-16: https://developer.apple.com/news/?id=92th7e5i
  - 2026-06-08: https://developer.apple.com/news/?id=a233fmpw
  - 2026-02-06: https://developer.apple.com/news/?id=d75yllv4
  - 2025-11-13: https://developer.apple.com/news/?id=ey6d8onl
- Age ratings:
  - 2025-07-24: https://developer.apple.com/news/?id=ks775ehf
  - New descriptors 2026-11-02: https://developer.apple.com/news/?id=yxkh08us
  - Values and definitions: https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions
- Age assurance:
  - 2026-02-24: https://developer.apple.com/news/?id=f5zj08ey
  - Texas 2025-10-08: https://developer.apple.com/news/?id=btkirlj8
  - Q&A: https://developer.apple.com/support/age-assurance/
- Upcoming requirements: https://developer.apple.com/news/upcoming-requirements/
- App Store Connect release notes: https://developer.apple.com/help/app-store-connect/release-notes/
- Screenshot specs: https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/
- 2.3.3 help: https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots
- 4.1 help: https://developer.apple.com/help/app-review/guideline-reference/4-1-prevent-copycat-rejection
- Account deletion: https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion
- Appeals: https://developer.apple.com/help/app-review/after-submitting-for-review/appeal-to-the-app-review-board
- App Review appointment: https://developer.apple.com/help/app-review/before-submitting-for-review/app-review-appointment/
- Remove an app: https://developer.apple.com/help/app-store-connect/create-an-app-record/remove-an-app/
- Subscriptions guidance: https://developer.apple.com/app-store/subscriptions/
- DSA trader: https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/
- Privacy manifest: https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
- Encryption export: https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations.md
- Accessibility Nutrition Labels: https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels
- Competitor pages (fetched Oct–Nov 2026):
  - https://apps.apple.com/us/app/scary-chat-stories-addicted/id1344484784
  - https://apps.apple.com/us/app/-/id1195233335
  - https://apps.apple.com/US/app/id1382123330
  - https://apps.apple.com/us/app/id6757466359

**Forums / developer cases**
- https://forums.developer.apple.com/forums/thread/765178 (visual novel, 4.3(a), 2024)
- https://developer.apple.com/forums/thread/112848 (2019 "varies in content or language" template)
- https://developer.apple.com/forums/thread/799394 (4.3(a), 2025)
- https://developer.apple.com/forums/thread/812196 (4.3(b) + 2.1(b), 2026)
- https://developer.apple.com/forums/thread/774834 and https://developer.apple.com/forums/thread/757374 (4.3 on updates, 2025)
- https://developer.apple.com/forums/thread/747299 ("primarily a book", 4.2, 2024)
- https://developer.apple.com/forums/thread/844219 (undeletable draft subscription → 2.1(b))
- https://developer.apple.com/forums/thread/50717 (can't delete never-approved app)
- https://www.joshdance.com/essays/what-to-do-if-your-app-gets-rejected-for-4-3a-spam (2026 case log)

**Secondary**
- MacObserver 2026 changes: https://www.macobserver.com/news/apple-app-review-guidelines-2026-changes-explained/
- AppCompliance: https://appcompliance.io/blog/apple-2026-app-review-guideline-changes/
- Appaloma 4.3 stats: https://www.appaloma.com/research/guideline-4-3-spam-rejection
- dev.to (4.3 fixes): https://dev.to/letsdeployit/app-rejected-under-apple-guideline-43-spam-how-to-fix-it-4caj
- dev.to (5.1.2(i)): https://dev.to/arshtechpro/apples-guideline-512i-the-ai-data-sharing-rule-that-will-impact-every-ios-developer-1b0p
- ptkd (1.2 for AI chat): https://ptkd.com/journal/guideline-1-2-user-generated-content-ugc-ai-chat
- RevenueCat (Schedule 2 §3.8(b)): https://www.revenuecat.com/blog/engineering/schedule-2-section-3-8-b
- AngularCorp (3.1.2 links): https://www.angularcorp.com/insights/apple-guideline-3-1-2-subscription-rejection-missing-links/
- PrivacyWorld age laws (2026-11-19): https://www.privacyworld.blog/2026/11/app-store-age-verification-laws-your-questions-answered-updated/
- Security Boulevard (Dec 2026): https://securityboulevard.com/2026/12/app-store-age-laws-what-changes-on-january-1-2027/
- AppleInsider (Texas): https://appleinsider.com/articles/26/06/03/age-verification-now-mandatory-for-app-store-users-in-texas
- EU AI Act Art. 50: https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-50/
- Usercentrics (Art. 50 dates): https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/

**Could not verify**
- Apple news `vvzx6cul` ("nonconsensual intimate imagery and bait-and-switch") returned a server error.
- DPLA Schedule 2 §3.8(b) body text did not render (quoted via RevenueCat).
- No Apple-published statistic or rule on how old rejections on the same account weigh in later reviews.
