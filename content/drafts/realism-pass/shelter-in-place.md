# Realism pass — shelter-in-place

Rule: STORY_NOTES.md «Никто не пишет, когда есть дело важнее» (Pavel, 2026-12-19).

**Fixes:** 19 changed messages. Message counts per node are unchanged, and the same changes are in de/fr/es/ru. The flattened `messages` list was rebuilt along the same longest path.

**Why:** Nico was texting with his hands up, in cuffs, with a knee in his back, held at gunpoint, and standing next to an armed man in the restroom. Now there are silences and Joelle's unanswered messages, and the facts arrive after the action. The ending still lands: in Green Jacket, Joelle relays from dispatch that the man in the green jacket has his hands up while someone stands behind him. In One More Inch the phone in his hand still almost gets him shot, since he typed "moving" before he moved. Phone tricks: 5 (one silence moved within green_jacket; room_14 uses a Joelle line instead of a silence to stay at 5 or fewer).

| node | idx | old | new |
|---|---|---|---|
| follow | 0 | {"from": "Nico", "text": "going. Kurt's ahead of me. back hallway: restrooms, a fire door. he's in the men's room"} | back hallway. he went in the men's room. Kurt's at the door, I'm right behind him |
| follow | 4 | {"from": "Nico", "text": "he came in behind me. reached past me into the paper towels"} | {"silence": 5} |
| follow | 6 | {"from": "Nico", "text": "he smiled at me. walked back out to the bar. hand under his shirt. Kurt didn't see"} | he came in behind me. reached past me into the paper towels. smiled at me and walked back out to the bar. hand under his shirt. Kurt didn't see |
| quiet | 6 | {"from": "Nico", "text": "he's watching me type. coming over. \"who you texting, buddy?\""} | he saw me typing. he's coming over |
| quiet | 7 | {"from": "Nico", "text": "Kurt says show him or he takes it"} | "who you texting, buddy?" Kurt says show him or he takes it |
| open_hands | 0 | {"from": "Nico", "text": "they're in. hands up"} | {"silence": 6} |
| open_hands | 2 | {"from": "Nico", "text": "cuffed. on the floor. ok"} | {"text": "Nico. answer me when you can.", "from": "(right speaker)"} |
| open_hands | 3 | {"from": "Nico", "text": "they got him. gun in his waistband"} | cuffs are off. they got him. gun in his waistband |
| open_hands | 4 | {"from": "Nico", "text": "cuffs came off at 10:15. Benny pulled up the door camera for the detective"} | it's 10:15. Benny pulled up the door camera for the detective |
| inch | 1 | {"from": "Nico", "text": "they're in"} | {"silence": 4} |
| inch | 4 | {"from": "Nico", "text": "floor. knee in my back. ribs"} | {"text": "Nico please", "from": "(right speaker)"} |
| inch | 5 | {"from": "Nico", "text": "they got him too. a minute later. the trooper who took me down came back to check on me"} | they took me down. knee in my back, ribs. they got him too, a minute later. the trooper who took me down came back to check on me |
| green_jacket | 1 | {"from": "Nico", "text": "he has me"} | {"silence": 6} |
| green_jacket | 2 | {"from": "Nico", "text": "gun in my back"} | {"text": "Nico??", "from": "(right speaker)"} |
| green_jacket | 3 | {"from": "Joelle", "text": "Nico??"} | I called it in. dispatch says they see two men at the fire door. they see the jacket |
| green_jacket | 4 | {"from": "Nico", "silence": 5} | {"text": "Nico, answer me", "from": "(right speaker)"} |
| green_jacket | 5 | {"from": "Joelle", "text": "I called it in. dispatch says they see two men at the fire door. they see the jacket"} | {"text": "he has me", "from": "(left speaker)"} |
| green_jacket | 6 | {"from": "Nico", "text": "he wants my hands up. so they look at the jacket"} | {"text": "dispatch says the man in the green jacket is at the fire door with his hands up. somebody's right behind him. they're only looking at the jacket", "from": "(right speaker)"} |
| room_14 | 0 | {"from": "Nico", "text": "they're in. hands up. cuffed"} | {"text": "Nico? they're in, aren't they", "from": "(right speaker)"} |


## Round 2 (critic)

Critic: "he has me" during the takedown. Now a Joelle line; first line reads "yelled it. they're in" (minor). No new silence (stays at 5 tricks). Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| green_jacket | 1 | {"from": "Nico", "text": "they're in"} | {"from": "Nico", "text": "yelled it. they're in"} |
| green_jacket | 6 | {"from": "Nico", "text": "he has me"} | {"from": "Joelle", "text": "Nico. is that you at the door?"} |

## Round 3 (critic reading)

- [green_jacket] is reached from [follow] ("Yell it") and [shown] ("Stay still"); the opening "yelled it. they're in" only fit one route. Now just "they're in" (de «sie sind drin», fr «ils sont entrés», es «han entrado», ru «они вошли»).
