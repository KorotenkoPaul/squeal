# Two Cents: notes (Wren Ashby), draft 2, 2026-12-19

**Draft 2 = a change of shape after the round-1 review.** The engine is no longer "solve the creature's rules" but **who pays the debt**: a stranger, Lottie herself, or the reader, who passed the curse to her and can turn around and buy it back. The walking dead man is the scenery; the engine is guilt.

**Pitch.** A gravedigger at Mt. Gilead kept the pennies off the eyes of the dead in a jar for forty years. Last week his grandson Arliss Vick, sorting the jar for a coin man and holding the coins up to the light, was found in his recliner with a penny on each eye. The nephew took those two off, put them in with the rest and cashed the whole jar at Pettibone's Gas & Grocery. Emmett got the two in his change, spent a night seeing a dead man walk toward his motel, and got loose the only way he found: he paid with them, in the honor box at Lottie Mabry's peach stand in north Georgia, with a note and his number.

- **Left:** Lottie Mabry, roadside peach stand (shed with a roll-up shutter, honor box). July, late morning.
- **Right (reader):** Emmett (renamed from Doyle so he isn't a second short D-name next to Del in Unclaimed), **the stranger who passed the curse on purpose**. He's almost to Spartanburg, 1.5 hours away. He can turn around and buy them back: that's his cost, and the C1 fork.
- **Why texting:** she's angry and has customers ("I've got customers. type."). She deletes "you did this to me on purpose."
- **Why he left a number:** "I couldn't look you in the face. I could leave a number." The note now says what it means: "SPEND THESE. DON'T KEEP THEM."

## Who knows what (no rules speech)
Emmett only reports his own night: the gray view when he shut his eyes, a man walking a road toward his motel, driving till 3 and finding him closer at every stop, the pennies coming back out of the dumpster, and that paying with them was the only thing that worked ("the minute you emptied that box": that is "taken fair", which answers the honor-box question). Everything else Lottie learns from events:
- what happens when he reaches you, the jar, why now after all these years (the coin man, held up to the light): **gossip from a customer at the stand** (a peach stand runs on gossip), split by Emmett's "Where's the jar now?";
- don't look into his eyes: **Lottie sees the deer herself** through his eyes, before C1;
- the fix (lay them on his eyes, and do it blind by looking out of his eyes): Lottie's own folk reasoning in `start` and her own idea in `rows`, `stand` and the good ending. Emmett never hands her a recipe.
No years named (no "1931", no "ninety years").

## Clock
`start`: the dead man is 1.5 miles east, "forty minutes, maybe" (a slow walk, ~2.25 mph). Emmett is 90 minutes out. So on his route the dead man arrives most of an hour before he does: a real race he can't win, which is why C2 is "don't wait for me" vs "hold out behind the shutter". `customer` opens with "half an hour. nobody. then a van", and the man is a quarter mile off. Height ("he's tall, everything looks too low") is in `customer` and `coming`, before every C3.

## Branch map (3 choices on every path; 39–40 messages incl. taps)
```
start ─┬─ "Spend them. First customer…"  ─► customer ─┬─ "Give him the two cents"         ─► given ─┬─ "Stay where you are"           ─► EXACT CHANGE
       │                                                │                                           └─ "Run, buy them back, shut his" ─► PAID IN FULL (good)
       │                                                └─ "Not him. Shutter. I'm turning around" ─► stand ─┐
       └─ "I'm turning around. Sell them back" ─► coming ─┬─ "Don't wait on me. The rows"   ─► rows ─┬─ "Shut your eyes, use his"     ─► PAID IN FULL
                                                           │                                         └─ "Eyes open, look at his chin" ─► A PENNY EACH
                                                           └─ "Shutter, hold on till I get there" ─► stand ─┬─ "Roll it up, use his eyes" ─► PAID IN FULL
                                                                                                            └─ "Hold on, sell them to me" ─► KEEP THE CHANGE
```
Who pays at each fork: C1 a stranger vs the reader. C2 (customer) the boy vs the reader; (coming) Lottie alone now vs waiting an hour with him at the shutter so the reader can pay. C3 method, or the boy vs Lottie.

## Endings
- **Paid in Full** (good): she shuts her eyes, sees herself through his, lays both on. He lies down "laid out proper". Chill: the jar was forty years of graves, and the nephew spent every penny of it at Pettibone's. Route-neutral (rows / stand / the mailbox after buying them back).
- **Exact Change** (the stranger pays): the florist-van boy is held, sat in his van, pennies on his eyes; a passing pickup driver is about to take them off.
- **Keep the Change** (the reader pays): Emmett pulls in, slides four ones under the shutter, gets two cents change ("half peck's $3.98"). Lottie's dark is her own again; he shuts his eyes at her mailbox and the dead man turns toward his truck. Chill: "every time you stop he's closer. and there's an honor box on every back road between here and spartanburg."
- **A Penny Each** (was "Eyes Shut"): she looks at his collar, his chin, then his eyes ("like the skin on milk"). "his thumbs are so cold." Silence.

## Phone tricks (4 in total, at least 1 on every path)
- `start`: **deleted message**, "you did this to me on purpose" (3 s), on all paths.
- `stand`: **knock**, 3 raps: "he knocked. like a customer."
- `exact_change`: **silence**, 5 s, after "he's bending in the window."
- `a_penny_each`: **silence**, 8 s, after "his thumbs are so cold."
- Where a video circle would help (only if the owner says yes): the gray, slow view over the peach rows, with a small figure on a crate.

## Wallpaper
Shared: apple, dollar, cart. Paid in Full: cross, flower. Exact Change: car, receipt. Keep the Change: road, mailbox. A Penny Each: moon, nostar.

## Self-check
- Names grep-checked in content/stories and content/drafts: Lottie, Mabry, Emmett, Arliss, Vick, Mt. Gilead, Pettibone's, Sweetgum & Sons, Hightower: not used. "Magnolia & Moss" (a common real business name) is gone, and so is "Shug's" (too close to real shops). "Sweetgum & Sons" also gave no florist in a web search. Toccoa and Spartanburg are only regions.
- No children (the "boy" is a 22-year-old driver). Nothing sexual, no romance with the reader. `python3 web/build.py --check` is clean.
