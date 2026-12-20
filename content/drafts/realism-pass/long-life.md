# Realism pass — long-life

Problem: Rae typed while wrapping the chain under the hung spruce and while holding a panicking horse's head. Fix: "going under" / "going out" before the action, a silence while she wraps the chain, and what happened is told afterwards; the chain is on her shoulder at first light, so her hands are free. Phone tricks: 5.

Changed messages (English; same changes mirrored in de/fr/es/ru, message counts per node unchanged, flattened `messages` regenerated):

- part 0, node `under`, [0] (Rae): "first light. I'm at the tree with the chain" → "first light. at the tree. chain's over my shoulder"
- part 0, node `hung_up`, [0] (Rae): "I'm under it" → "going under"
- part 0, node `hung_up`, [1] (Rae): "it took its hands out of its pockets. it's helping me with the chain" → [silence 5]
- part 0, node `hung_up`, [2] (Rae): "it has my face. I look so calm" → "chain's on. it took its hands out of its pockets and helped me wrap it. it has my face. I look so calm"
- part 0, node `face`, [0] (Rae): "I'm out. Dutch is cutting the rope. I've got Duke's head" → "going out"
- part 0, node `face`, [1] (Rae): "Duke quit fighting. he's staring past me at the trail" → "Duke's loose. Dutch cut the rope. Duke quit fighting. he's staring past me at the trail"

## Round 2 (critic)

Critic: "the beech just cracked" was typed at the moment of the crack. Now it is a warning before it. Same changes in de/fr/es/ru; message counts per node unchanged; flattened `messages` updated.

| node | idx (1-based) | old | new |
|---|---|---|---|
| under | 7 | {"from": "Rae", "text": "the beech just cracked"} | {"from": "Rae", "text": "the beech is groaning louder. it's leaning"} |
