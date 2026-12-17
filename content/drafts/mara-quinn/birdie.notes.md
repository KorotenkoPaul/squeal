# Birdie — notes (Mara Quinn)

Genre: romance (dark). Fear 3. Interactive: 3 choices on every path, 4 endings.
Reader: **Jess** (right). She was Audrey's college best friend and lives in Austin (one hour behind). No relative, no romance with the reader.
Left: **Audrey**, three weeks before her wedding to **Nate Ellery**. They live in his old Victorian on North Willard St, Burlington, Vermont. It is March, 12:58 a.m., 18°F.
Not used, per batch 3: battery countdown, dead zone, fake police, the threat texting from the victim's phone, nurses or bartenders, cars at night, CO, a man in the walls.

## Threat rules (decided before writing)
- **Nate learns a woman through her messages.** He gave Audrey an iPad at Christmas and set up her Apple ID on it; **his own iPad is signed in to her Apple ID too** ("so we can share photos"). Her iMessages land on his iPad, and he reads them all. That is how he is "perfect": the yellow kitchen, Pine Street, "Birdie" (Jess's private nickname for her). He did the same for Lauren, the new girl at his office (planted in `start`).
- **He keeps notes on people.** These are in Notes on the iPad, passcode 0614, "the day we met". AUDREY: "Pine St: save for when she doubts". J: "reduce", meaning cut off the best friend (he deleted Jess's texts from Sunday). C: Corinne, four years old.
- **He can't let a woman leave him.** He says Corinne "left him three weeks before their wedding and moved to Oregon". The Burlington Free Press says she fell down the back stairs of a North Willard St home and "her fiancé found her". Audrey is also three weeks out. The reader puts it together: leaving him means the back stairs.
- **He never raises his voice and never does anything where anyone can see.** No witnesses with Corinne. In public he waves at the police from the porch. He never argues; he just gets her to drop people on her own (Reduce).
- **House:** the front stairs creak and wake him. The back stairs are silent, narrow and steep, and lead down to the kitchen. One old key opens every inside door, and it hangs in the kitchen (stated in `look`, before the pretend/lock choice).
- **Routine:** he sleeps like a rock until 5:10, then runs, makes coffee and reads the iPad. So by morning he will read everything sent before she switched to SMS ("green bubbles don't go to the iPad").
- **Why texting:** he is asleep next to her, then outside the bathroom door, then she is dressing in the dark. Jess is in Austin, so she calls the Burlington police for Audrey.

All of these are stated before the choices that use them: front/back stairs in `leave` (and in the option text on `pretend`), the key in `look`, Corinne's fall in `look` and `leave`.

## Branch map
- **start** (C1): the "Birdie / Pine Street" whisper, the yellow kitchen, Jess's deleted Sunday text, the Christmas iPad (and Lauren's), his iPad lighting up with Jess's text, green bubbles, the 5:10 routine.
  - "Get his iPad before 5:10…" → **look** (proof, but she has to reach across him)
  - "Leave it. Get dressed and get out…" → **leave** (safe, but no proof, and he reads everything at 5:10)
- **look** (C2): bathroom, passcode, the AUDREY / J "reduce" / C notes, Jess googles Corinne (back stairs, North Willard). He knocks: "Birdie?"
  - "Say it's your stomach. Hide the iPad…" → **pretend**
  - "Stay locked in… I'm calling Burlington police." → **lock**
- **leave** (C2): dressing in the dark; she has nobody left in town (isolation); Jess books Hotel Vermont (20 min walk); Corinne's fall; front stairs (creak) vs. back stairs (silent, steep).
  - "Front stairs. Let them creak." → **front**
  - "Back stairs. Quiet." → **back**
- **pretend** (C3): he's awake, "you were up late texting Jess" (she never said the name, so he saw the iPad light up). He goes down the back stairs to make tea.
  - "Grab the iPad and go out the front… I'm calling the police." → END **Blue Pot**
  - "Stay in bed and drink the tea… leave at 5:10." → END **Reduce**
- **lock** (C3): police 10 to 15 min out. He tells the "day we met" story through the door, then goes quiet down the silent stairs. The one key hangs in the kitchen.
  - "Stay locked in. The police are almost there." → END **Blue Pot**
  - "Out the window onto the porch roof. Leave the iPad." → END **Yellow Kitchen**
- **front** (C3): the creaks wake him. She's on the porch, 18°F, no coat. He's in the doorway with her coat: "Birdie, come inside."
  - "Keep walking… 20 minutes." → END **Yellow Kitchen**
  - "Take the coat. Stay on the porch under the light… and talk." → END **Reduce**
- **back** (C3): halfway down, the kitchen light comes on. He's at the table with the iPad ("I never checked if the bed was empty"). "careful, Birdie. those stairs."
  - "Turn around. Back up the stairs…" → END **Back Stairs**
  - "Don't move. Hold up your phone, record him…" → END **Yellow Kitchen** (a camera is a witness)

## Endings
1. **Blue Pot** (good): Audrey is in a police car with the iPad. Nate waved from the porch; an officer read the C note, talked to him and found the kitchen key in his robe pocket ("he never carries it"). The J note ends "Austin. lives alone. spare key under the blue pot". Final chill: Jess's February "birthday present" on her doormat, card "A & N", while Nate was "in Austin for work". "I never sent you a present."
2. **Yellow Kitchen** (relatively good, she survives): Opens on Lauren's engagement post: the photo is in his yellow kitchen, "he knows me better than I know myself". It's April 4, the would-be wedding day; Audrey is at her aunt's in Albany. "anything I had, he had an answer for." She keeps typing Lauren a warning and deleting it ("I know who reads it first"). Final: an iPad on the counter behind Lauren.
3. **Reduce** (dark): a normal morning (5:10 run, croissants), he never mentions last night. Audrey drops Jess herself in his word: "I think we should reduce how much we talk". Jess: "that's not even your word". Final: "he calls me Birdie now. I like it."
4. **Back Stairs** (bad): "he's behind me on the st", then silence. He called the ambulance himself. His post: her hand, a hospital bracelet, "pray for my Birdie".

## Per-path message counts (choice taps included; before revision 1, new counts below)
| Path | Ending | Msgs |
|---|---|---|
| look → pretend → grab | Blue Pot | 40 |
| look → pretend → tea | Reduce | 40 |
| look → lock → stay | Blue Pot | 40 |
| look → lock → window | Yellow Kitchen | 39 |
| leave → front → walk | Yellow Kitchen | 38 |
| leave → front → coat | Reduce | 39 |
| leave → back → up | Back Stairs | 39 |
| leave → back → record | Yellow Kitchen | 39 |

`messages` = the longest path (look → pretend → grab, 40). Validated by script: JSON loads, every `next` exists, 3 choices on every path, 4 ending nodes all keyed in `wallpaperEndings`, doodles exist in `DOODLE`.
Doodles: common `ring heart sms moon`; bluepot `key flower`; reduce `cup candle`; backstairs `stairs bandage`; yellow `cutlery camera`.
A video note could work in **back** (the kitchen light coming on at the bottom of the stairs). Not used, because it would be paid generation.

## Revision 1 (2026-12-17, after critic round 1)
1. **Less like Seventy-Six.** *Reduce* (was Just Us): no tears, no talking till sunrise, no Corinne excuse. The morning is normal (5:10 run, croissants), he never brings it up, and Audrey drops Jess herself in Nate's word: "I think we should reduce how much we talk". Jess: "that's not even your word". Works without the notes (leave route) too. Last line kept: "he calls me Birdie now. I like it". *Yellow Kitchen*: no "breakdown / he rewrote the story". It opens on Lauren's engagement photo in the yellow kitchen; Audrey is at her aunt's in Albany, she keeps typing Lauren a warning and deleting it ("I know who reads it first"); final image: the iPad on the counter.
2. **iPad:** `start` #10 now says it plainly: he set up her Apple ID on the gift iPad, and his own iPad is signed in to it too, "so we can share photos". Lauren stays.
3. **`lock`:** "he stopped talking. I didn't hear him leave. the back stairs don't creak" → "jess. the key". The "day we met" story merged into the first message.
4. **Key payoff:** the key fact moved into `look` (before the choice, covers both pretend and lock). `pretend` ends "to the kitchen". *Blue Pot* adds: an officer found the kitchen key in his robe pocket, "he never carries it". Works from both routes.
5. **Record route:** *Yellow Kitchen* has "I went to the police twice. anything I had, he had an answer for".
6. **`pretend`:** "I never said your name. jess. he was never asleep". Messages 2 and 3 were merged to stay within 40.
7. **`backstairs`:** "I called Burlington police. they just called me back. an ambulance was already there. he called it himself".
8. **Endings renamed:** Spare Key → **Blue Pot** (node `bluepot`), Just Us → **Reduce** (node `reduce`). Doodles: bluepot `key flower`, reduce `cup candle`.
9. **Genre:** left as `romance` (dark), because the brief asked for the romance shelf. Switching to `horror` is a one-word change if the owner wants it.

New path lengths (choice taps included): look→pretend→Blue Pot 40, →Reduce 40; look→lock→Blue Pot 40, →Yellow 40; leave→front→Yellow 39, →Reduce 39; leave→back→Back Stairs 39, →Yellow 40. `messages` = look→pretend→bluepot (40). Validated by script: every `next` exists, 3 choices per path, 4 endings all keyed in `wallpaperEndings`, every doodle is in `DOODLE`.
