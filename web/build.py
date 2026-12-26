"""Build web/squeal-preview.html from web/template.html and content/stories/<lang> (en, de, fr, es, ru)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "content" / "stories" / "en"
# One file per story, all in the same shape (see content/STORY_FORMAT.md):
# id, title, author, genre, fear, description (preview), [interactive, featured],
# parts: [{prologue (chat intro), left, right, wallpaper, messages | start + nodes + messages}]
import re as _re, sys as _sys
LANGS = ["en", "de", "fr", "es", "ru"]
# `python3 web/build.py --check some-story.json`: one story file goes through the same guards as the catalogue (no
# cover, no translations needed) and, if it is sound, is printed in the app's shape — nothing is written. The tests use
# it for a story that is not in the catalogue (web/tests/fixtures/phone-tricks.json).
CHECK = Path(_sys.argv[2]).resolve() if len(_sys.argv) > 2 and _sys.argv[1] == "--check" else None
# Phone tricks (2026-12-19, content/STORY_FORMAT.md): a message that is a missed call or a silence has no words of its
# own — the app gets an empty text, so everything that measures a message keeps working.
def _norm(msgs):
  return [dict(m, text=m.get("text", "")) if ("call" in m or "silence" in m or "deleted" in m or "later" in m) else m for m in msgs]
# covers that must be replaced before release (checked 2026-11-09). Until 2026-12-19 the prototype showed them as a
# red cross on the tile; the crosses are gone (App Store re-audit #11), the list stays as the to-do for covers and
# puts these stories at the end of their group on Home. Remove an entry once replaced.
COVER_FIX = {
    "clinical-love": "a recognisable real person in a professional (magazine/film-style) photo, not free stock: likeness and copyright",
    "perfect-match": "same photo as First Impressions",
    "under-wrong-hands": "same photo as Unwanted Guest",
    "odd-sock": "temporary photo; all covers get one new style later (owner, 2026-12-17)",
    "grounded": "temporary photo; all covers get one new style later (owner, 2026-12-17)",
    "letting-go": "temporary photo (same as The Doctor); needs its own cover",
    "shelter-in-place": "temporary photo; needs its own cover",
    "ten-after-six": "temporary photo (same as The Grave); needs its own cover",
    "tonic": "temporary photo (same as Love Till Death); needs its own cover",
    "something-borrowed": "temporary photo; needs its own cover",
    "no-photography": "temporary photo (same as Reunion); needs its own cover",
    "one-l": "temporary photo (same as Slice); needs its own cover",
    "stand-in": "temporary photo (same as Nobody's Home); needs its own cover",
    "tell-the-bees": "temporary photo (same as Haunted); needs its own cover",
    "cut-in": "temporary photo (same as Shelter in Place); needs its own cover",
    "blue-hour": "temporary photo (same as The Crossroad); needs its own cover",
    "held-momentarily": "temporary photo (same as Last Train Out); needs its own cover",
    "asked-nothing": "temporary photo (same as Haunted); needs its own cover",
    "half-the-rent": "temporary photo (same as Unwanted Guest); needs its own cover",
    "pilot-light": "temporary photo (same as Shelter in Place); needs its own cover",
    "room-of-origin": "temporary photo (same as Nobody's Home); needs its own cover",
    "still-awake": "temporary photo (same as Unwanted Guest); needs its own cover",
    "one-thousand-souls": "temporary photo (same as Reunion); needs its own cover",
    "no-shade": "temporary photo (same as Shelter in Place); needs its own cover",
    "sold-as-is": "temporary photo (same as Something Borrowed); needs its own cover",
    "forty-yards": "temporary photo (same as Shelter in Place); needs its own cover",
    "curtain-bangs": "temporary photo (same as Haunted); needs its own cover",
    "unclaimed": "temporary photo (same as Last Train Out); needs its own cover",
    "two-cents": "temporary photo (same as The Grave); needs its own cover",
    "sitting-up": "temporary photo (same as Haunted); needs its own cover",
    "tuesday-pickup": "temporary photo (same as Something Borrowed); needs its own cover",
    "quiet-car": "temporary photo (same as Last Train Out); needs its own cover",
    "long-life": "temporary photo (same as The Doctor); needs its own cover",
    "drop-line": "temporary photo (same as The Grave); needs its own cover",
    "you-two": "temporary photo (same as Slice); needs its own cover",
    "crow-court": "temporary photo (same as Haunted); needs its own cover",
    "porcupine": "temporary photo (same as Something Borrowed); needs its own cover",
    "catch-trial": "temporary photo (same as Love Till Death); needs its own cover",
    "toothache-tree": "temporary photo (same as The Doctor); needs its own cover",
    "pin-deck": "temporary photo (same as Something Borrowed); needs its own cover",
    "paraffin": "temporary photo (same as Slice); needs its own cover",
    "wandering-foot": "temporary photo (same as The Doctor); needs its own cover",
    "thirty-six-steps": "temporary photo (same as Shelter in Place); needs its own cover",
    "sit-pretty": "temporary photo (same as Unwanted Guest); needs its own cover",
    "clear-mile": "temporary photo (same as The Grave); needs its own cover",
}
# Home grid order (2026-12-19, App Store re-audit #3): the stories where the reader chooses come first, then the rest;
# in each group, stories whose cover is still temporary (COVER_FIX below) go to the end; otherwise by file name. Nothing
# is pinned first any more (Nobody's Home, 2018, used to be). Every language is put in the English order.
def order_key(f):
  d = json.loads((ROOT / "content" / "stories" / "en" / f.name).read_text()) if (ROOT / "content" / "stories" / "en" / f.name).exists() else json.loads(f.read_text())
  return (not d.get("interactive"), f.stem in COVER_FIX, f.stem)
def endings(d):   # how many endings an interactive story has (every part's ending nodes)
  return sum(1 for p in d["parts"] for n in (p.get("nodes") or {}).values() if n.get("ending"))
# The first tile (BUGS #204, 2026-12-19 — chosen by Claude, Pavel may change): a short interactive story whose every
# route reaches a choice AND an ending well inside the 100 free taps (template.html FREE_TAPS: one tap per message), so a
# new reader sees "Ending 1 of N" before any paywall. Do Not Disturb: 73–75 messages on every route (34–36 taps — messages
# that come together take one tap — so 64–66 of 100 are left), 3 choices, its own cover (not a temporary one), and not the
# slider's first story (Two Knocks), so the top of Home never shows one story twice. Checked below by messages (more than
# taps, so on the safe side); regress.js "first tile" reads it through as a new reader.
FIRST_TILE, FREE_TAPS = "do-not-disturb", 100
def taps_to_ending(d):   # (fewest, most) taps from the first message to the first part's ending, over every route
  p = d["parts"][0]; nodes = p.get("nodes") or {}
  def walk(n):
    nd = nodes[n]; m = len(nd["messages"])
    if nd.get("ending"): return [m]
    return [m + x for c in nd.get("choices", []) for x in walk(c["next"])]
  r = [len(p["messages"]) + x for x in walk(p["start"])] if nodes else [len(p["messages"])]
  return min(r), max(r)
# Stories built on a similar skeleton never stand side by side on Home (2026-12-19, design team — chosen by Claude, Pavel
# may change): not next to each other in reading order, not one above the other in the 2-column grid — on "All" and on
# each genre's page. Clashes are undone by the nearest swap inside the same group (interactive first, temporary covers last).
APART = [("tell-the-bees", "ten-after-six"), ("cut-in", "blue-sky"), ("cut-in", "roof-access"), ("one-l", "call-light"),
         ("tonic", "letting-go")]
def _clash(a, b): return (a, b) in APART or (b, a) in APART
def home_order(files):
  files = sorted(files, key=order_key)
  first = [f for f in files if f.stem == FIRST_TILE]; files = first + [f for f in files if f.stem != FIRST_TILE]
  grp = lambda f: order_key(f)[:2] if f.stem != FIRST_TILE else (False, False)
  genre = {f.stem: json.loads(((ROOT / "content" / "stories" / "en" / f.name) if (ROOT / "content" / "stories" / "en" / f.name).exists() else f).read_text())["genre"] for f in files}
  def clashes(L):   # on the "All" page and on every genre's own page
    out = 0
    for g in [None] + sorted(set(genre.values())):
      M = [f.stem for f in L if g is None or genre[f.stem] == g]
      out += sum(_clash(M[j], M[k]) for j in range(len(M)) for k in (j + 1, j + 2) if k < len(M))
    return out
  while clashes(files):   # the swap inside one group that leaves the fewest clashes (ties: the shortest move, then the earliest)
    n, best = clashes(files), None
    for a in range(len(files)):
      for b in range(a + 1, len(files)):
        if grp(files[a]) != grp(files[b]): continue
        files[a], files[b] = files[b], files[a]; m = clashes(files); files[a], files[b] = files[b], files[a]
        if m < n and (best is None or (m, b - a, a) < best[0]): best = ((m, b - a, a), a, b)
    if not best: break
    _, a, b = best; files[a], files[b] = files[b], files[a]
  if clashes(files): _sys.exit("build.py: two stories of APART stand side by side on Home (or on a genre's page)")
  return files
def load(lang):
  out = []
  for _f in ([CHECK] if CHECK else home_order((ROOT / "content" / "stories" / lang).glob("*.json"))):
    d = json.loads(_f.read_text())
    for p in d["parts"]:
      p["messages"] = _norm(p["messages"])
      for nd in (p.get("nodes") or {}).values(): nd["messages"] = _norm(nd["messages"])
    out.append({"id": d["id"], "title": d["title"], "description": d["description"], "genre": d["genre"],
                    "author": d.get("author", ""), "fear": d["fear"], **{k: True for k in ("interactive", "featured") if d.get(k)},
                    **({"endings": endings(d)} if d.get("interactive") else {}),
                    "episodes": [{"left": p["left"], "right": p["right"], "prologue": p["prologue"], "messages": p["messages"],
                                  "wallpaper": p["wallpaper"], **({"nodes": p["nodes"], "start": p["start"]} if p.get("nodes") else {}),
                                  **({"wallpaperEndings": p["wallpaperEndings"]} if p.get("wallpaperEndings") else {})}
                                 for p in d["parts"]]})
  return out
stories = load("en")
if not CHECK:   # the first tile must keep its promise (#204): a story's edit that makes it longer fails the build here
  _ft = json.loads((ROOT / "content" / "stories" / "en" / (FIRST_TILE + ".json")).read_text())
  if not _ft.get("interactive") or taps_to_ending(_ft)[1] > FREE_TAPS - 10 or stories[0]["id"] != FIRST_TILE:
    _sys.exit("build.py: the first tile %s must be interactive and reach an ending in <= %d taps on every route (now %s)" % (FIRST_TILE, FREE_TAPS - 10, taps_to_ending(_ft)))
COVERS = {  # web/covers/*.jpg from the owner's "Messed images" folder
    "nobodys-home": "legs-doorway", "first-impressions": "laptop-dark", "the-doctor": "forest-path",
    "skinless": "dark-body", "last-train-out": "night-train", "clown": "clown-hush", "grave": "rising-hand",
    "haunted": "foggy-cabin", "reunion": "streetlight-man", "slice": "half-lit-face",
    "unwanted-guest": "behind-blinds", "the-crossroad": "night-couple", "love-till-death": "teal-face",
    # added 2026-11-08 from the owner's Drive (app covers of the 2018 app)
    "clinical-love": "clinical-love", "frenemy": "frenemy", "perfect-match": "perfect-match",
    "the-crushing-love": "the-crushing-love", "mystery-girlfriend": "mystery-girlfriend",
    "the-reunion-affair": "the-reunion-affair", "under-wrong-hands": "under-wrong-hands",
    # new stories (content/WRITERS_ROOM.md): covers v2 (design/covers/v2/final, approved by the owner 2026-12-17); grounded and odd-sock still temporary
    "seventy-six": "seventy-six", "pull-to-the-right": "pull-to-the-right", "tally-ridge": "tally-ridge",
    "sublet": "sublet", "do-not-disturb": "do-not-disturb", "call-light": "call-light",
    "birdie": "birdie", "lake-talks": "lake-talks",
    "pink-boots": "pink-boots", "prodigal": "prodigal", "blue-sky": "blue-sky", "odd-sock": "clown-hands",
    "grounded": "laptop-dark", "roof-access": "roof-access",
    "letting-go": "forest-path", "shelter-in-place": "smoke-head",   # temporary (2026-12-18), no own cover yet
    "ten-after-six": "rising-hand",   # temporary (2026-12-18), dusk/grass mood; no own cover yet
    "two-knocks": "two-knocks",   # OpenAI photo, two doors (design/covers/openai-clean/two-knocks-2-two-doors-openai.png)
    "tonic": "teal-face",   # temporary (2026-12-19), cold light / dark water mood; no own cover yet
    "something-borrowed": "parking-garage",   # temporary (2026-12-19), dark lot behind the hall; no own cover yet
    "no-photography": "streetlight-man",   # temporary (2026-12-19), lone figure in the dark; no own cover yet
    "one-l": "half-lit-face",   # temporary (2026-12-19), half-lit face, sedated mood; no own cover yet
    "stand-in": "legs-doorway",   # temporary (2026-12-19), someone standing in a doorway; no own cover yet
    "tell-the-bees": "foggy-cabin",   # temporary (2026-12-19), lonely farmhouse mood; no own cover yet
    "cut-in": "smoke-head",   # temporary (2026-12-19), dust wall / smoke mood; no own cover yet
    "blue-hour": "night-couple",   # temporary (2026-12-19), two figures in the dark, the sisters; no own cover yet
    "held-momentarily": "night-train",   # temporary (2026-12-19), train in the dark / tunnel mood; no own cover yet
    "asked-nothing": "foggy-cabin",   # temporary (2026-12-19), lonely snowed-in hall mood; no own cover yet
    "half-the-rent": "behind-blinds",   # temporary (2026-12-19), someone watching from behind blinds; no own cover yet
    "pilot-light": "smoke-head",   # temporary (2026-12-19), gas / smoke mood; no own cover yet
    "room-of-origin": "legs-doorway",   # temporary (2026-12-19), a doorway in a dark house; no own cover yet
    "still-awake": "behind-blinds",   # temporary (2026-12-19), someone in a window at night; no own cover yet
    "one-thousand-souls": "streetlight-man",   # temporary (2026-12-19), a lone figure on a small-town street at night; no own cover yet
    "no-shade": "smoke-head",   # temporary (2026-12-19), heat shimmer / haze mood; no own cover yet
    "sold-as-is": "parking-garage",   # temporary (2026-12-19), dark lot at night, the back row of a storage yard; no own cover yet
    "forty-yards": "smoke-head",   # temporary (2026-12-19), powder smoke over the field mood; no own cover yet
    "curtain-bangs": "foggy-cabin",   # temporary (2026-12-19), lonely cottage at the end of a country lane; no own cover yet
    "unclaimed": "night-train",   # temporary (2026-12-19), a station after dark, the terminal; no own cover yet
    "two-cents": "rising-hand",   # temporary (2026-12-19), the dead getting up, grass at dusk; no own cover yet
    "sitting-up": "foggy-cabin",   # temporary (2026-12-19), lonely house up a hollow at night; no own cover yet
    "tuesday-pickup": "parking-garage",   # temporary (2026-12-19), dark back lot of a strip mall before dawn; no own cover yet
    "quiet-car": "night-train",   # temporary (2026-12-19), a passenger train in the dark; no own cover yet
    "long-life": "forest-path",   # temporary (2026-12-19), a figure on a foggy path through the woods; no own cover yet
    "drop-line": "rising-hand",   # temporary (2026-12-19), a hand reaching up out of a field at dawn; no own cover yet
    "you-two": "half-lit-face",   # temporary (2026-12-19), a face half in shadow, someone only half seen; no own cover yet
    "crow-court": "foggy-cabin",   # temporary (2026-12-19), a lonely barn on a grey dawn, the maintenance barn; no own cover yet
    "porcupine": "parking-garage",   # temporary (2026-12-19), a dark back lot, the lot behind the old bank; no own cover yet
    "catch-trial": "teal-face",   # temporary (2026-12-19), a face in cold clinical light, the sound booth; no own cover yet
    "toothache-tree": "forest-path",   # temporary (2026-12-19), woods in fog, the coulee at dusk; no own cover yet
    "pin-deck": "parking-garage",   # temporary (2026-12-19), dark lot at night, the bowling alley lot off Highway 30; no own cover yet
    "paraffin": "half-lit-face",   # temporary (2026-12-19), a face half in shadow, the client who never looks up; no own cover yet
    "wandering-foot": "forest-path",   # temporary (2026-12-19), a lone figure walking a misty path, feet that won't stop; no own cover yet
    "thirty-six-steps": "smoke-head",   # temporary (2026-12-19), smoke filling the stairwell; no own cover yet
    "sit-pretty": "behind-blinds",   # temporary (2026-12-19), someone watching from behind blinds, the camera that's always running; no own cover yet
    "clear-mile": "rising-hand",   # temporary (2026-12-19), grass at dusk, the ridge-top cemetery; no own cover yet
}
# content version: a short fingerprint of what the reader actually reads (messages, branches). When a story's
# text changes, its version changes, and saved progress for the old text is reset (see prog() in the app).
import hashlib
for st in stories:
    body = json.dumps([[e["messages"], e.get("nodes")] for e in st["episodes"]], ensure_ascii=False, sort_keys=True)
    st["v"] = hashlib.sha1(body.encode()).hexdigest()[:10]
# TEMPORARY — NEW BADGE (the one switch): stories added by the writers' room without the owner get a red "NEW" on their
# tile until he has read them. To take every NEW badge away at once, make this line  NEW = set()  (or empty the list in
# content/new-stories.json); nothing else needs to change. (template.html: search "TEMPORARY — NEW BADGE".)
# Only the newest few carry it (#206, 2026-12-19 — chosen by Claude, Pavel may change): on almost every tile it meant
# nothing. The list is kept in the order the stories came in; its last NEW_SHOW are shown as new.
NEW_SHOW = 4
NEW = set(json.loads((ROOT / "content" / "new-stories.json").read_text())[-NEW_SHOW:])
# each cover's own colour (polish 2026-12-17, P3): the average of the picture (8 x 8), kept to at most 25 % lightness.
# The card shows it while its photo loads, and the photo fades in over it — no empty dark boxes, no pop.
import colorsys
_TINTS = {}
def tint(name):
    if name in _TINTS: return _TINTS[name]
    try:
        from PIL import Image, ImageStat
        im = Image.open(ROOT / "web" / "covers" / ("%s.jpg" % name)).convert("RGB").resize((8, 8), Image.BOX)
        r, g, b = (v / 255 for v in ImageStat.Stat(im).mean)
        h, l, sat = colorsys.rgb_to_hls(r, g, b); l = min(l, .25); sat = min(sat, .6)
        out = "#%02x%02x%02x" % tuple(round(v * 255) for v in colorsys.hls_to_rgb(h, l, sat))
    except Exception:
        out = None   # no Pillow: the cards keep the plain dark shade
    _TINTS[name] = out; return out
SAFE = {k: v for k, v in json.loads((ROOT / "web" / "covers" / "safe.json").read_text()).items() if not k.startswith("_")}
for st in stories:
    if st["id"] in COVERS:
        st["cover"] = "covers/%s.jpg" % COVERS[st["id"]]
        t = tint(COVERS[st["id"]])
        if t: st["tint"] = t
        z = SAFE.get(COVERS[st["id"]])   # the cover's important zone, kept whole in every frame (BUGS 172)
        if z: st["safe"] = z
    if st["id"] in NEW:
        st["isNew"] = True
# the other languages: same stories one for one (content/check_translations.py checks that); progress belongs
# to the story, not the language, so the version, cover and cover note come from the English original
import subprocess, sys
ALL = {"en": stories}
for lang in ([] if CHECK else LANGS[1:]):
    if not (ROOT / "content" / "stories" / lang).exists(): continue
    r = subprocess.run([sys.executable, str(ROOT / "content" / "check_translations.py"), lang], capture_output=True, text=True)
    bad = [l for l in r.stdout.splitlines() if r.returncode and not l.endswith(": missing")]   # not translated yet: English is shown
    if bad: raise SystemExit("Translation %s does not match the English stories:\n%s" % (lang, "\n".join(bad)))
    en_by = {s["id"]: s for s in stories}
    ALL[lang] = [dict(s, **{k: en_by[s["id"]][k] for k in ("v", "cover", "tint", "isNew", "safe") if k in en_by[s["id"]]}) for s in load(lang)]
# Guard: no story may reach the app with broken chat text (table pipes, Markdown escapes, a speaker's
# name glued to the message, unknown speakers, empty lines). The build stops and says where.
import re
problems = []
# Phone tricks (2026-12-19): the four message kinds that only a phone can play — see content/STORY_FORMAT.md
def trick_problems(m, ep):
    out = []
    known = {"from", "text", "voice", "video", "dur", "deleted", "call", "haptic", "silence", "knock", "receipt", "status", "later"}
    if set(m) - known: out.append("unknown fields %s" % sorted(set(m) - known))
    whole = lambda v: isinstance(v, int) and not isinstance(v, bool)
    kinds = [k for k in ("voice", "video", "call", "silence", "deleted", "later") if m.get(k) or k in m]
    if len(kinds) > 1: out.append("a message can be only one of %s" % ", ".join(kinds))
    if "deleted" in m:
        d = m["deleted"]
        if not (d is True or (isinstance(d, (int, float)) and not isinstance(d, bool) and 1 <= d <= 10)):
            out.append("deleted must be true or the seconds the message stays readable, 1-10 (%r)" % (d,))
        if not str(m.get("text", "")).strip(): out.append("a deleted message needs the text that is shown before it goes")
        elif len(m["text"]) > 80: out.append("a deleted message is short, 80 letters at most (%d): the reader must manage to read it" % len(m["text"]))
    if "call" in m:
        if m["call"] != "missed": out.append("call must be \"missed\" (%r)" % (m["call"],))
        if str(m.get("text", "")).strip(): out.append("a missed call has no text: the app writes the line itself, in the reader's language")
    if "haptic" in m and not (m.get("call") and isinstance(m["haptic"], bool)): out.append("haptic (true/false) belongs to a missed call only")
    if "silence" in m:
        if not (whole(m["silence"]) and 1 <= m["silence"] <= 10): out.append("silence must be whole seconds, 1-10 (%r)" % (m["silence"],))
        if m.get("from") != ep["left"]: out.append("a silence is the other side's (from must be %r): it is their \"typing…\" that stops" % ep["left"])
        if str(m.get("text", "")).strip(): out.append("a silence has no text")
    if "knock" in m:
        if not (whole(m["knock"]) and 1 <= m["knock"] <= 5): out.append("knock must be the number of knocks, 1-5 (%r)" % (m["knock"],))
        if m.get("voice") or m.get("video") or m.get("call"): out.append("a knock goes with a text message or a silence")
    # chat round 2 (2026-12-26, R7): "Delivered / Read" under the reader's message, and the header's word after a message
    if "receipt" in m:
        if m["receipt"] not in ("read", "delivered", "none"): out.append("receipt must be \"read\", \"delivered\" or \"none\" (%r)" % (m["receipt"],))
        if m.get("from") != ep["right"]: out.append("a receipt belongs to the reader's own message (from must be %r)" % ep["right"])
    # round 3 (2026-12-26, R20): a time skip — "20 MINUTES LATER", written by the app in the reader's language
    if "later" in m:
        if not (isinstance(m["later"], str) and _re.fullmatch(r"[1-9][0-9]?[mhdw]", m["later"])): out.append("later must be a number 1-99 and m / h / d / w, like \"20m\", \"3h\", \"2d\", \"1w\" (%r)" % (m["later"],))
        if str(m.get("text", "")).strip(): out.append("a time skip has no text: the app writes the line itself, in the reader's language")
        if "knock" in m or "receipt" in m: out.append("a time skip is a line, not a message: no knock, no receipt")
    if "status" in m and not (isinstance(m["status"], str) and len(m["status"]) <= 30): out.append("status is the header's short word, 30 letters at most (%r)" % (m["status"],))
    return out
# doodle names must exist in the app's library (DOODLE in template.html)
_doodles = set(_re.findall(r"^  ([a-z]+): '", (ROOT / "web" / "template.html").read_text().split("const DOODLE")[1].split("};")[0], _re.M))
for st in stories:
    for k, ep in enumerate(st["episodes"]):
        we = ep.get("wallpaperEndings")
        for n in ep["wallpaper"] + [n for v in (we or {}).values() for n in v]:
            if n not in _doodles: problems.append("%s part %d: unknown doodle %r" % (st["id"], k + 1, n))
        if we:   # interactive: every ending has its own doodles (at least one), and only endings are listed
            ends = {i for i, n in (ep.get("nodes") or {}).items() if n.get("ending")}
            for i in ends - set(we): problems.append("%s part %d: ending %r has no doodles in wallpaperEndings" % (st["id"], k + 1, i))
            for i in set(we) - ends: problems.append("%s part %d: wallpaperEndings names %r, which is not an ending" % (st["id"], k + 1, i))
            for i, v in we.items():
                if not v: problems.append("%s part %d: ending %r has an empty doodle list" % (st["id"], k + 1, i))
for st in [s for l in ALL.values() for s in l]:
    for k, ep in enumerate(st["episodes"]):
        who = {ep["left"], ep["right"]}
        every = ep["messages"] + [m for node in (ep.get("nodes") or {}).values() for m in node["messages"]]   # all branches too
        for n, m in enumerate(every):
            t, at = m["text"], "%s part %d message %d" % (st["id"], k + 1, n + 1)
            if m["from"] not in who:
                problems.append("%s: unknown speaker %r" % (at, m["from"]))
            problems += ["%s: %s" % (at, x) for x in trick_problems(m, ep)]
            if not t.strip() and not ("call" in m or "silence" in m or "deleted" in m or "later" in m):   # (those three say it in their own words, above)
                problems.append("%s: empty text" % at)
            if m.get("video") and not (0 < m.get("dur", 0) <= 10):
                problems.append("%s: video message must be 1-10 s long (dur=%r)" % (at, m.get("dur")))
            if m.get("video") and not (ROOT / "web" / m["video"]).exists():
                problems.append("%s: video file missing %s" % (at, m["video"]))
            if m.get("voice") and not (0 < m.get("dur", 0) <= 10):
                problems.append("%s: voice message must be 1-10 s long (dur=%r)" % (at, m.get("dur")))
            if m.get("voice") and not (ROOT / "web" / m["voice"]).exists():
                problems.append("%s: voice file missing %s" % (at, m["voice"]))
            if re.search(r"[\ue000-\uf8ff]", t):
                problems.append("%s: hidden Word symbol in text %r" % (at, t[:60]))
            if "|" in t or ":-:" in t or re.search(r"\\[!.()\[\]*_#+-]", t):
                problems.append("%s: markup in text %r" % (at, t[:60]))
            if re.match(r"^(%s)\s*:" % "|".join(map(re.escape, who)), t):
                problems.append("%s: speaker name inside text %r" % (at, t[:60]))
        for field in ("left", "right"):
            if not ep[field] or "|" in ep[field] or ":" in ep[field]:
                problems.append("%s part %d: bad %s speaker %r" % (st["id"], k + 1, field, ep[field]))
    if "\\" in st["description"] or "|" in st["description"]:
        problems.append("%s: markup in description" % st["id"])
# Guard (2026-11-13): the story's shape — anything here would crash or silently misbehave in the app
_ids = [st["id"] for st in stories]
for i in set(x for x in _ids if _ids.count(x) > 1): problems.append("duplicate story id %r" % i)
for _f in ([] if CHECK else (ROOT / "content" / "stories" / "en").glob("*.json")):
    if json.loads(_f.read_text())["id"] != _f.stem: problems.append("%s: id does not match the file name" % _f.name)
for st in stories:
    if st["genre"] not in ("horror", "thriller", "romance"): problems.append("%s: unknown genre %r" % (st["id"], st["genre"]))
    if not (isinstance(st["fear"], int) and 1 <= st["fear"] <= 5): problems.append("%s: fear must be a whole number 1-5 (%r)" % (st["id"], st["fear"]))
    if CHECK: pass
    elif st["id"] not in COVERS: problems.append("%s: no cover in COVERS" % st["id"])
    elif not (ROOT / "web" / "covers" / ("%s.jpg" % COVERS[st["id"]])).exists(): problems.append("%s: cover file missing" % st["id"])
    elif COVERS[st["id"]] not in SAFE or not (ROOT / "web" / "covers" / "bg" / ("%s.jpg" % COVERS[st["id"]])).exists(): problems.append("%s: no safe zone or blurred edge for its cover (web/covers/safe.json, design/covers/crop/make_bg.py)" % st["id"])
    if not st["episodes"]: problems.append("%s: no parts" % st["id"])
    for k, ep in enumerate(st["episodes"]):
        at = "%s part %d" % (st["id"], k + 1)
        if ep["left"] == ep["right"]: problems.append("%s: left and right are the same speaker" % at)
        if not ep["messages"]: problems.append("%s: no messages" % at)
        for _nm, _ms in [("part", ep["messages"])] + [("branch %r" % _k, _nd["messages"]) for _k, _nd in (ep.get("nodes") or {}).items()]:
            for _a, _b in zip(_ms, _ms[1:]):
                if _a.get("silence") and _b.get("silence"): problems.append("%s %s: two silences in a row — make it one longer silence" % (at, _nm))
        for m in ep["messages"] + [m for nd in (ep.get("nodes") or {}).values() for m in nd["messages"]]:
            if "dur" in m and not isinstance(m["dur"], int): problems.append("%s: dur must be whole seconds (%r)" % (at, m["dur"]))
            if m.get("voice") and m.get("video"): problems.append("%s: a message is both voice and video" % at)
        N = ep.get("nodes")
        if not N: continue
        if ep.get("start") not in N: problems.append("%s: start %r is not a node" % (at, ep.get("start"))); continue
        seen, todo, reported = set(), [ep["start"]], set()
        while todo:   # reachability and each node's own shape
            n = todo.pop()
            if n in seen: continue
            node = N.get(n)
            if node is None:
                if n not in reported: problems.append("%s: a choice leads to a missing node %r" % (at, n)); reported.add(n)
                continue
            seen.add(n); ch = node.get("choices") or []
            if node.get("ending") and ch: problems.append("%s: node %r is an ending and has choices" % (at, n))
            if not node.get("ending") and not ch: problems.append("%s: node %r is a dead end (no choices, not an ending)" % (at, n))
            todo += [c.get("next") for c in ch]
        memo = {}
        def far(n, stack=()):   # the most messages from this node to an ending (branches that merge are counted on every path)
            if n in memo: return memo[n]
            if n in stack or n not in N: return 0
            node = N[n]; ch = node.get("choices") or []
            best = len(node["messages"]) + max([1 + far(c.get("next"), stack + (n,)) for c in ch] or [0])
            memo[n] = best; return best
        longest = far(ep["start"])
        for n in set(N) - seen: problems.append("%s: node %r can never be reached" % (at, n))
        if longest and len(ep["messages"]) != longest: problems.append("%s: messages must be the longest path (%d), not %d" % (at, longest, len(ep["messages"])))
if problems:
    raise SystemExit("Broken story text, fix content/ first:\n  " + "\n  ".join(problems[:40]))

# Typography (polish 2026-12-17, P10): real quotes, apostrophes and ellipses in what is read — descriptions, chat
# intros, messages and answers — each language its own way. Done here, after the content versions above, so saved
# progress is kept; content/ itself is not changed. Titles are already typeset by hand.
NBSP = "\u00a0"
QUOTES = {  # (double open, double close, single open, single close)
    "en": ("\u201c", "\u201d", "\u2018", "\u2019"),
    "de": ("\u201e", "\u201c", "\u201a", "\u2018"),
    "fr": ("\u00ab" + NBSP, NBSP + "\u00bb", "\u201c", "\u201d"),
    "es": ("\u00ab", "\u00bb", "\u201c", "\u201d"),
    "ru": ("\u00ab", "\u00bb", "\u201e", "\u201c"),
}
OPENERS = set(" \t\n([{\u2014\u2013-/\u00ab\u201e\u201c\u2018\u201a\u00a0")
def typeset(t, lang):
    dq_o, dq_c, sq_o, sq_c = QUOTES[lang]
    t = t.replace("...", "\u2026")
    out, single_open = [], False
    for i, c in enumerate(t):
        prev = t[i - 1] if i else " "
        nxt = t[i + 1] if i + 1 < len(t) else " "
        if c == '"':
            out.append(dq_o if prev in OPENERS else dq_c)
        elif c == "'":
            if prev.isalnum() and nxt.isalnum():
                out.append("\u2019")                                   # it's, aujourd'hui
            elif prev in OPENERS and nxt.isdigit():
                out.append("\u2019")                                   # '91
            elif prev in OPENERS and (nxt.isalpha() or nxt in "\u00bf\u00a1"):
                out.append(sq_o); single_open = True                   # 'Mom, where is Josie'
            elif single_open and not nxt.isalnum():
                out.append(sq_c); single_open = False
            else:
                out.append("\u2019")                                   # boys' room
        else:
            out.append(c)
    s = "".join(out)
    if lang == "fr":   # a quote already set with « » keeps its own spacing; ours get a no-break space inside
        s = s.replace(NBSP + NBSP, NBSP).replace("\u00ab" + NBSP + " ", "\u00ab" + NBSP).replace(" " + NBSP + "\u00bb", NBSP + "\u00bb")
    return s
for lang, lst in ALL.items():
    for st in lst:
        st["description"] = typeset(st["description"], lang)
        for ep in st["episodes"]:
            ep["prologue"] = typeset(ep["prologue"], lang)
            ep["messages"] = [dict(m, text=typeset(m["text"], lang)) for m in ep["messages"]]
            for node in (ep.get("nodes") or {}).values():
                node["messages"] = [dict(m, text=typeset(m["text"], lang)) for m in node["messages"]]
                if node.get("choices"): node["choices"] = [dict(c, text=typeset(c["text"], lang)) for c in node["choices"]]
# BUGS 335: French puts a space before ? ! : ; » and after « — a plain one lets the mark wrap alone onto the next line.
# All of them become U+202F (narrow no-break space), in every string of the French stories. Only a space next to the mark
# is touched, so URLs and times ("3:04") stay as they are. The app's own French words: frSpaces in template.html.
def fr_spaces(x):
    if isinstance(x, str): return _re.sub("\u00ab[ \u00a0]", "\u00ab\u202f", _re.sub("[ \u00a0](?=[?!:;\u00bb])", "\u202f", x))
    if isinstance(x, list): return [fr_spaces(v) for v in x]
    if isinstance(x, dict): return {k: fr_spaces(v) for k, v in x.items()}
    return x
if "fr" in ALL: ALL["fr"] = fr_spaces(ALL["fr"])

if CHECK:
    print(json.dumps(ALL["en"][0], ensure_ascii=False)); raise SystemExit(0)
# #258: each language goes into the page as its own block of text (<script type="application/json" id="st-xx">), not as
# one JavaScript object: the app reads (JSON.parse) only the language it speaks and lets the old one go when the language
# changes. "<" is written as \u003c so that no story text can end the block early.
_tpl = (ROOT / "web" / "template.html").read_text()
if _tpl.count("<!--STORIES-->") != 1: _sys.exit("build.py: template.html must have exactly one <!--STORIES--> mark")
html = _tpl.replace("<!--STORIES-->", "\n".join('<script type="application/json" id="st-%s">%s</script>' % (l, json.dumps(v, ensure_ascii=False).replace("<", "\\u003c")) for l, v in ALL.items()))
(ROOT / "web" / "squeal-preview.html").write_text(html)
print(len(stories), "stories in", len(ALL), "languages (" + ", ".join(ALL) + "),", len(html) // 1024, "KB")
