# Shelter in Place — notes (Dex Harlan, draft 1, 2026-12-18)

**Setting:** Fairhaven, Ohio (invented town). It's an October Tuesday, raining, about 9:10 p.m., at Holloway Lanes (an invented bowling alley) on league night. The motel is across Delmar Pike (an invented road). All business and place names are invented, and there are no brands.
**Protagonist (left):** Nico, 30s, beard, in town for three days of work. He walked over from the motel in a green jacket and a ball cap.
**Reader (right):** Joelle, his friend since college, a public defender 70 miles away in Columbus. A lawyer friend is new to the catalog (it is not a relative, neighbor, coworker, dispatcher, stranger or online friend), and there is no romance. She can't get there. All she can do is advise him and call the police.
**Fear:** 3. A gun is mentioned, but no shot is fired anywhere in the story; the trooper shooting happened offscreen before it starts. The worst physical harm is bruised ribs in one ending. No children are involved and nothing is sexual.

**How it differs from my five earlier stories:** this is no chase, no siege of a door, no hiding from robbers, no nature and no child. The skeleton is mistaken identity in a crowd, and the real threat is the calm man who pointed at him. The danger comes from three directions at once: an armed civilian, police coming in hot for "an armed man in a green jacket", and the real fugitive standing three feet away.

**Why he texts:** Kurt, a league bowler who carries a gun, made him put everything on the table, and the phone has to stay flat where Kurt can see it. A call would be taken from him, and the man in the gray shirt would hear every word.

## Rules (each one set up by facts before the choice that uses it)
1. **Joelle's rule (start):** when the police walk in, hands up, open and empty. Say "I'm unarmed" and nothing else. Don't reach for anything, not even the phone. It pays off in all four endings: following it is safe when the police know, being still is fatal when the gunman is behind you, and moving gets you One More Inch.
2. **The real gunman:** gray T-shirt, came in a minute after Nico, soaked (start). He says his wallet is "in his truck", but he walked (tell). His left hand is wrapped in napkins (tell/quiet) right as the news update says the suspect cut his left hand (tell/quiet).
3. **The table:** Nico's wallet and motel key are on the table, and the gray shirt stood right over it (start, facedown). This pays off in Room 14.
4. **The back of the building:** the STAFF door leads to the machines behind the pins, and the loading door back there is chained at night. Benny's keys are on the counter (letgo). The men's room has hiding places for a gun (follow).
5. **What the police know:** Joelle gives dispatch everything, but "couldn't say if it gets to the guys walking in" (quiet, facedown). In letgo, Benny, the man who called 911, watched him go through STAFF.

## Branch map
```
start  C1: tell Kurt about the gray shirt / say nothing, Joelle calls the police
├─ tell (ID "in his truck", the hand, he walks to the back, Kurt follows)  C2: call Kurt back / go with Kurt
│   ├─ letgo  (he's behind the pins, Benny saw him)   C3: stay put, say nothing → OPEN HANDS · chain the staff door → ONE MORE INCH
│   └─ follow (he lifts his shirt, no gun, Kurt now doubts Nico) C3: back to the lanes → ROOM 14 · search the men's room → GREEN JACKET
└─ quiet (Joelle calls dispatch, "who you texting, buddy?")  C2: show him / refuse, "privileged"
    ├─ shown    (he scrolled up and now stands behind the chair) C3: stay still → GREEN JACKET · walk away → ONE MORE INCH
    └─ facedown (he never saw it, he's at the bar)            C3: say nothing, trust the call → ROOM 14 · say it once: gray shirt, at the bar → OPEN HANDS
```
Each ending is reached from 2 routes, and its text reads correctly from both.
**C2 changes the outcome:** the same move, "hands up, say nothing", gives Open Hands after letgo (Benny tells the police himself), Room 14 after facedown (the dispatch message didn't reach the team), and Green Jacket after shown (the gunman is behind the chair).

| Ending | Nico | Gunman | Last beat |
|---|---|---|---|
| **Open Hands** (good) | unhurt, cuffs off at 10:15 | caught, gun in his waistband | The door camera: at 8:59 he walked in behind Nico *in the green jacket and cap*, went to the men's room and came out in a T-shirt. "he followed me in so I could be him". |
| **One More Inch** | ribs, a knee in his back | caught | The trooper saw "something black in my hand. my phone. he said one more inch". This pays off Joelle's rule. |
| **Green Jacket** | hostage, gun in his back, walked to the fire door | free | "he says keep my hands up. so they look at the jacket". |
| **Room 14** | arrested, released at 1:40 | walked out with the witnesses at 10:30 | Nico's key opened his room at 10:41. His clothes are gone and his razor is in the sink: "he doesn't match the description anymore". |

**Costs**
- C1: *Tell Kurt* turns an armed man the right way, but it tells the gunman he's been spotted. *Say nothing* doesn't spook anyone, but Nico stays the target and has to trust dispatch.
- C2 (tell): *Call him back* avoids a fight in the hallway, but the gunman is out of sight. *Go with Kurt* means walking at an armed man, away from the hands-up spot.
- C2 (quiet): *Show him* keeps the phone, but he may scroll up. *Refuse* means Kurt may take the phone, and the crowd hates him more.
- C3: chaining the door or walking away means moving in the green jacket as the police come in. Staying still is a bet on what the police know and where the gunman is standing. Searching the men's room means being alone in a small room with the gun. Saying "gray shirt" out loud names an armed man who is standing right there.

## Phone-native beats
- **start:** every phone in the alley goes off at once with the emergency alert. Nico pastes its text, then the whole room's phones buzz again with the news update (tell/quiet). The app could show the alert as a system banner with a vibration.
- **shown:** a typing indicator that starts and stops. Joelle: "you started typing. then stopped". The man is reading over Nico's shoulder.
- **One More Inch:** the phone itself is the black object in his hand.
- No voice notes or video circles are needed. If the owner ever approves one: a 3-second clip in `start` where every phone in the room shrieks the alert tone at once.

## Format
Paths are 39–40 messages including the choice taps, with 13 before C1 and 3 choices on every path. There are 4 ending nodes, and each has wallpaper items. The doodles were checked against `DOODLE` by script. `messages` is the longest path (tell → letgo → open_hands, 40). A grep of content/stories/en and content/drafts found no clashes for Nico, Joelle, Kurt, Benny, Holloway, Fairhaven or Delmar, or for the title and ending titles.

## Round 2 changes (2026-12-18, per review round 1)
1. Venue and month changed (rule 8, away from the 2023 bowling-alley shooting): Holloway Lanes → **Holloway Billiards**, a pool hall on league night, in **March** (prologue). All lanes/pins/bowler wording removed; Benny's back room is now the storeroom (ice machine, kegs); `letgo` 6 is "the ice machine back there just dumped. nobody works back there tonight". Description updated.
2. `start`: Nico never saw the gray shirt come in. "Benny the manager says he came in right after me. I didn't see him till he came out of the restroom, hair soaked" — fits the door-camera reveal in Open Hands.
3. Beard planted in `start`: Joelle "does he have a beard?" / Nico "yeah. half the guys in here do. I'm the one in the jacket".
4. `shown`: nobody types while the gunman holds the phone. "showing him" / Joelle "Nico?" / "you started typing. then stopped" / Nico "that was me. he took it out of my hand. scrolled all the way up…" — the stopped typing is clearly Nico's.
5. `green_jacket`: no texting with hands up. "he has me" / "gun in my back" / "Nico??" / Joelle "dispatch says they see two men at the fire door. they see the jacket" / "he wants my hands up. so they look at the jacket", then silence.
6. Minutes dropped from the police clock ("told them they've got the guy"); `tell` choice now "The cops are coming."
7. `room_14`: "they gave me back my wallet. no motel key. it was on the table"; the motel desk reports the key opening room 14 at 10:41. The gray shirt is now "standing over my table" in `start`, so both routes plant it.
8. `follow`: Kurt sends Nico into the men's room; "he came in behind me. reached past me into the paper towels", then walks back to the bar with a hand under his shirt. The reader knows he has the gun again before C3. Because the search now happens before the fork, the C3 option to Green Jacket became "Yell it. Tell the whole room he's armed before the cops walk in." (cost: a cornered armed man), and Green Jacket's text reads from both `follow` and `shown`.
To fit 40: merged a few lines (Kurt + "can't call", the news buzz, "who's Benny" cut, "watching me type" + "coming over"). Paths 38–40; `messages` rebuilt = start→tell→follow→room_14 (40).
