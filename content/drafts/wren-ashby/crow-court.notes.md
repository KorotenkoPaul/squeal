# Crow Court: notes (Wren Ashby, draft 2, 2026-12-19)

**Pitch.** It's the last week of June at Grindle Hill Golf Course, an invented nine-hole public course outside Brayfield, Indiana (also invented). It's 6:20 a.m., right at sunrise (late June sunrise in south-central Indiana is about 6:20 EDT). Lena Odell, 34, keeps the greens, and she's the only person there before the owner opens the pro shop at 7. For a year she has fed a crow with two toes on one foot ("Two-Toes"), and he pays her back with little gifts that she keeps in a coffee can in her cart. Two weeks ago the new owner, Fenske, started shooting the flock at dusk with a pellet rifle from his truck window, which is illegal: it's out of crow season (in the text: "it's not crow season, so it's not even legal"). Every dawn he makes Lena pick up the dead and bag them in a feed sack in the barn (there's a burn ban). That's fourteen birds, and she carried every one past the roost, with her face showing. This morning Two-Toes isn't there. Three hundred crows come down and sit in a silent ring around her cart: a **craa's court**.

- Genre: horror (folklore/uncanny). Fear 3. Interactive, 1 part, 3 choices on every path, 4 endings.
- **Folk shape:** the crow court, a real piece of Scottish and Shetland folklore in which crows gather in a silent ring around one of their own and then either fly off or kill it. It's grounded in real crow behavior: crows recognize human faces, remember a face for years, teach it to their young, and gather around their own dead. There's no entity, no curse, no omen, no double and no custom. They're just birds acting on what they've seen.
- **Left:** Lena. She types short, lowercase texts, practical and dry.
- **Right (reader):** **Kirsty Halcrow, the exchange student from Lerwick, Shetland, who spent a school year living with Lena's family on their farm** (school year 2009–10; Lena was 17 that fall, born early 1992, so 34 now). This reader role is new. **Source of what she knows:** her Nan's craa's court stories. She told Lena the name when they saw a ring of crows in Lena's dad's bean field. She knows Two-Toes from Lena's posts. She gives only two lines of lore ("a ring, no sound" and "they all lift and go, or they all go in"), says nobody ever told her what decides it, and gives no rulebook.
- **Why texting:** Lena won't make a sound in front of a silent flock ("phone's on silent. I'm not making a sound out here", `start` #6). She's among them in every node. Kirsty is 5 hours ahead (11:20 BST = 6:20 EDT) and at her desk. In *Gone In*, the one sound Lena makes is the missed call.

## The author's truth (shown through events, never stated as rules)
- The flock judges by what it has seen. It has seen Lena's face with its dead every morning, so the evidence points at her. It sees Fenske's face every morning on his way to the pro shop, but it has never seen him *with the rifle*: he shoots from the cab at dusk, window down, so all it sees is the truck (`start` #13), and it goes quiet when that truck comes up the drive.
- Showing them the shooter's face *with the rifle* turns the court on him.
- Handing their dead back without touching them again turns the court into a wake. The crows gather around their dead (real behavior), and she's let go.
- Handling the dead in front of them again repeats the exact act they convicted her on, so they "go in".
- Running doesn't end the court. They follow a face, so it just moves with her, unresolved.
- Every fact a choice uses comes before that choice: faces (`start` #12), the truck (#13), the sack in the barn (#10), Fenske at 7 (#4), the car 40 yards off and the cart with no sides (#15), and the two ways it can end (#14).

## Branch map (C1 after message 15)
- `start` → **C1** "Get to your car…" → `car` / "Stay in the cart…" → `cart`
- `cart`: the ring closes in. Two-Toes lands on the wheel, then goes and sits on the barn latch (the sack is inside). **C2** "Go get the sack…" → `sack` / "Don't move. Let them see who comes up that drive at seven." → `fenske`
- `car`: the ring walks with her. In the car, the windshield goes black with crows (**silence 5**). **C2** "Drive…" → `drive` / "Sit tight. Let them see who comes up that drive…" → `fenske`
- `fenske` (shared, neutral: it fits Lena in the cart or the car): the truck comes up the drive and the whole flock lifts onto the poles, all facing it. He parks across the gate and reaches behind the seat for the rifle. **C3** "Then let them see it…" → **Turned** / "Text him. Tell him to leave the rifle…" → **Marked**
- `drive`: the flock flies alongside her car like a black scarf. At home they're already on the wires and the roof, and the door is 20 ft away. **C3** "Stay in the car…" → **Marked** / "Go now…" → **Gone In**
- `sack`: they open a lane to the barn. She carries the sack out in front of them (**deleted 3**: "I'm holding their dead in front of them again"). **C3** "Set it down. Open it. Step back…" → **Laid Out** / "Lay them out… one at a time, gently…" → **Gone In**

## Endings
1. **Laid Out** (good; Lena is unharmed and free). The flock comes down around the sack and lays its dead out in a row. Nobody follows her to the car. Two-Toes drops a gift on her windshield: a lead pellet, "the kind that's in all fourteen of them". Fenske's truck is coming up the drive: "I'm not going to text him."
2. **Turned** (Lena unharmed; the cost is moral). Fenske lifts the rifle, every head turns, and he gets off one shot before they go in. He makes it into the cab. On Monday he's in the hospital and the course is for sale. On her windshield she finds his truck key.
3. **Marked** (Lena unharmed and haunted; neutral for both parent nodes). The court never ends. Eleven days later the crows sit in a ring around wherever she is, every morning at first light. Two-Toes sits in it and won't look at her. This year's young are in the ring now: "they're teaching them my face."
4. **Gone In** (bad; neutral for both routes, since she's on foot in both). The whole flock stands up and opens its wings, then they're all up at once. **Missed call** from Lena. Kirsty: "You rang me. You said you wouldn't make a sound." What happens to her is left open.

## Phone tricks (4 in total, at least 1 on every path)
- `start` #7 **knock 3**: crows landing on the cart roof, on every path. `car`: **silence 5** (the windshield goes black). `sack`: **deleted 3**. *Gone In*: Lena's **missed call**.

## Lengths (taps included)
car→drive→Marked 39, car→drive→Gone In 38, car→fenske→Turned 39, car→fenske→Marked 39, cart→sack→Laid Out 38, cart→sack→Gone In 37, cart→fenske→Turned 38, cart→fenske→Marked 38. `python3 web/build.py --check` passes.

## Wallpaper
Shared: tree, cup (the coffee can). Laid Out: flower, rock. Turned: key, bandage. Marked: hourglass, glasses. Gone In: shards, nostar.

## Where a video circle would help (paid, only with Pavel's yes; not done)
A 5 s circle from the cart in `start`: a low view over the gravel at a ring of black birds, all still, with no sound but a wing settling. Nothing attacks.

## Self-check against avoid-list.md
- No double or fetch, nobody with the hero's face, no death omen (the crows don't foretell anything; they judge what they saw), no entity with a rule or condition (they're animals, with no "can't unless" rule; the outcomes follow from what they've seen), no curse passed on, no town custom or festival, no house or place that keeps people, no records or officials, no water, snow or night road (it's a daytime county road at sunrise), no transit, and no figure in a window.
- Not a teacher, elder, coworker or relative handing over rules. The reader's lore is two lines, from childhood.
- Reader role is new: a former exchange student abroad. The setting is new (a golf course). Birds are new on the shelf (bees were Tell the Bees, and that was insects, not a figure).
- Names are new (`grep -rw` over content/stories/en and the drafts): Lena, Odell, Kirsty, Halcrow, Fenske, Two-Toes, Grindle Hill, Brayfield, Sumac Lane. None are on the rule-12 list. Bloomington is a real city, named only for the hospital. All businesses are invented.
- Content: the crows' attack is offscreen ("they went in"), with no gore. No children are harmed, there's nothing sexual, and there's no romance.
- Things to check: that "Grindle Hill Golf Course" isn't a real course in Indiana (low risk). The pellet rifle is the reason crows count as "a gun" here, and there are no firearms at an event.

## Revision after critic round 1 (2026-12-19)
- `start` #13: "they've never seen him with the rifle. he shoots from the cab, window down, so all they ever see is the truck." (Fenske's face alone is not the evidence; the face with the rifle is.)
- `start` #10–12: the fact dump is split by a Kirsty line ("He's shooting them on a golf course? What happens to the dead ones?", replacing "How many?"); "fourteen" moved into #12. The law line is now "it's not crow season, so it's not even legal" (true in late June).
- Month: late June, in the prologue. Sunrise about 6:20, so "it's dark in here" in `car` reads against daylight; "this summer's babies, still begging" fits early July in *Marked*.
- `start` #1: "kirsty it's lena" (no surname). Gift list: the earring is cut ("a dime").
- `drive` #6: at the house they're packed on the steps and the mat and don't move when she moves ("at work they moved when I moved. these aren't moving"); C3 option 2 is now "Slow. If they won't move, step through them." So *Gone In* follows from forcing through them, the same line the walk in `car` never crossed. `drive` #2 "doing ten", #3 "stop sign at the county road" (texting at a crawl).
- *Marked* rewritten to fit both routes: "they sat with me all day, everywhere I went" (no "till dark" on a working course); Fenske's fate on the page for both routes: "Fenske left the rifle behind the seat and never got it out again. he tells people the crows just quit the course. they didn't quit. they moved to me". Coffee can paid off: "the coffee can's empty. he took it all back, one thing a morning". Eleven-days lines merged to make room.
- *Laid Out* #8 "I'm not going to warn him". *Turned* #8 "his keys. he dropped them running for the cab". *Gone In* #6 "You rang me. You said you couldn't make a sound out there."
- Prologue no longer defines the court (that's `start` #2); it gives Kirsty's Nan and the bean field instead.
- Lengths unchanged (37–39): every fix replaced a line.

## Editor fix on acceptance (2026-12-19)
- *Gone In* #1 "ok. slow" → "ok. slow. one at a time." (the node is shared: on `drive` she steps through them slowly, on `sack` she lays the dead out one at a time). Replacement, no lines added.
