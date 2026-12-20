# Realism pass: pull-to-the-right

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19). Same changes applied in de/fr/es/ru; message counts per node unchanged.

Prologue (all 5 languages): added one sentence — her phone is clipped to the dash and she dictates while driving ("behind the wheel she just talks and it types"). Her texts while driving are all short, so they now read as dictated, not typed. Lines that came in the middle of the chase are changed below.

- node `woods_s`, #2: [Nora] "he's behind me. lights back on" → [Nora] (silence 8) — she's flooring it with him on her bumper: silence (the car dying and the run are told in #3, after)
- node `real_badge`, #3: [Nora] "it cracked" → [Nora] (silence 6) — Cal told her to keep leaning on the horn and he's breaking the glass: no texting, silence
- node `real_badge`, #5: [Nora] "siren. blue lights. he ran back to his car. gone" → [Nora] "the window cracked. then siren, blue lights. he ran back to his car. gone" — the cracked window is told after the siren, once he's gone

## Round 2 (critic)

Critic: out of the car and hiding in the dark, so dictation no longer covers it. Now 1-2 compact Nora lines with the screen dimmed under her jacket, plus a silence (woods_d) and Cal lines. The flashlight and "shine" hint moved into Cal's line. Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| woods_d | 1 | {"from": "Nora", "text": "out. in the trees"} | {"from": "Nora", "text": "out. in the trees. screen dimmed, under my jacket"} |
| woods_d | 2 | {"from": "Nora", "text": "he stopped by my car"} | {"from": "Nora", "silence": 6} |
| woods_d | 3 | {"from": "Nora", "text": "he's inside it. he took my purse"} | {"from": "Cal", "text": "Nora?"} |
| woods_d | 4 | {"from": "Nora", "text": "he's calling my name. read it off my license"} | {"from": "Nora", "text": "he's in my car. took my purse. calling my name off my license. his flashlight's sweeping the trees. 3%"} |
| woods_d | 5 | {"from": "Nora", "text": "his flashlight's sweeping the trees. slow. like he's waiting for something to shine back"} | {"from": "Cal", "text": "stay down. keep that screen covered. he's looking for anything that shines"} |
| woods_d | 6 | {"from": "Nora", "text": "3%. it's so dark. they'll never find me here"} | {"from": "Cal", "text": "I'm right here. I'm not going anywhere"} |
| woods_s | 4 | {"from": "Nora", "text": "car died. 42. I ran. I'm in the trees"} | {"from": "Nora", "text": "car died. 42. I ran. I'm in the trees. screen dimmed, under my jacket"} |
| woods_s | 5 | {"from": "Nora", "text": "he's in my car. took my purse. now he's calling my name"} | {"from": "Nora", "text": "he's in my car. took my purse. calling my name. his flashlight's sweeping the trees. 3%"} |
| woods_s | 6 | {"from": "Nora", "text": "his flashlight's sweeping the trees. slow. like he's waiting for something to shine back"} | {"from": "Cal", "text": "stay down. keep that screen covered. he's looking for anything that shines"} |
| woods_s | 7 | {"from": "Nora", "text": "3%. it's so dark. they'll never find me here"} | {"from": "Cal", "text": "I'm right here. I'm not going anywhere"} |
