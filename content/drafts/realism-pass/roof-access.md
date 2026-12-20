# Realism pass: roof-access

Rule: nobody texts while doing something more urgent (STORY_NOTES.md, 2026-12-19). Same changes applied in de/fr/es/ru; message counts per node unchanged.

- node `stay`, #0: [Luis] "behind the cooler" → [Luis] "behind the cooler. back edge right behind me, 14 ft drop. dumpster under it, lid half open" — the 14-ft edge and dumpster are now told while he's alone, before the man climbs up
- node `stay`, #1: [Luis] "he's up. I can hear him on the gravel" → [Luis] "he's up" — the gunman is on the same roof: two words
- node `stay`, #5: [Luis] "he's checking behind every unit. two more before mine" → [Luis] "two units from mine" — searcher two units away: shortened to the bare count
- node `stay`, #6: [Luis] "back edge is right behind me. 14 ft. dumpster under it, lid half open" → [Dee] "Luis I'm here. one word if you can" — Luis's long text about the edge (moved to #0) is replaced by Dee asking for one word only
- node `fourteen_feet`, #8: [Luis] "he's crouched next to me" → [Luis] "he's walking over. van keys are in my pocket" — sent while the robber is still walking over; Luis can't move anyway
- node `fourteen_feet`, #9: [Luis] "asking which pocket my van keys are in" → [Luis] (silence 8) — he wouldn't text with the robber crouched beside him asking for the keys: the story ends on silence

## Round 2 (critic)

Critic: two planning texts while the short one climbs to the hatch. Now one short line plus a silence. Minor fix in fourteen_feet 9. Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| ring | 6 | {"from": "Luis", "text": "9:40. back door opens out. van's right by it. keys in my pocket"} | {"from": "Luis", "text": "back edge is 14 ft. dumpster under it. van's right there, keys on me"} |
| ring | 7 | {"from": "Luis", "text": "no time to set the ladder. back edge is 14 ft. dumpster under it"} | {"from": "Luis", "silence": 5} |
| fourteen_feet | 9 | {"from": "Luis", "text": "he's walking over. van keys are in my pocket"} | {"from": "Luis", "text": "he's walking over. he wants the van"} |
