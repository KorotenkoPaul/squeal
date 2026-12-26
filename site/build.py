"""Build the Squeal website: site/src/*.html -> site/public/ (story text from content/stories)."""
import json, os, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent
# CONTENT=<dir> builds from another copy of content/stories (e.g. the design branch's stories)
STORIES = pathlib.Path(os.environ.get("CONTENT") or ROOT.parent / "content/stories")
d = json.load(open(STORIES / "en/two-knocks.json"))
n = d["parts"][0]["nodes"]
story = {"start": n["start"]["messages"], "choices": [c["text"] for c in n["start"]["choices"]],
         "open": n["open"]["messages"][:8], "stay": n["stay"]["messages"][:7]}
for m in story["start"]:
    if "voice" in m: m["voice"] = "img/two-knocks-door.mp3"
def count_label():   # rounded down with room to spare, so a few stories leaving before launch keep it true (75 -> "70+")
    n = len(list((STORIES / 'en').glob('*.json'))); return f"{n // 10 * 10 if n >= 50 else n // 5 * 5}+"
src = (ROOT / "src/index.html").read_text()
(ROOT / "public/index.html").write_text(src.replace("__STORY__", json.dumps(story, ensure_ascii=False)).replace("__COUNT__", count_label()))
print("built", ROOT / "public/index.html")
# Support / Privacy / Terms: one shared frame (src/page.html), each page at /<name>/index.html
frame = (ROOT / "src/page.html").read_text()
PAGES = [("support", "Support"), ("privacy", "Privacy"), ("terms", "Terms")]
for name, _ in PAGES:
    body = (ROOT / f"src/pages/{name}.html").read_text()
    meta = dict(re.findall(r"<!--(\w+): (.*?)-->", body))
    nav = "".join(f'<a href="../{n}/"{" aria-current=\"page\"" if n == name else ""}>{t}</a>' for n, t in PAGES)
    out = ROOT / "public" / name; out.mkdir(exist_ok=True)
    (out / "index.html").write_text(frame.replace("{title}", meta["title"]).replace("{desc}", meta["desc"]).replace("{nav}", nav).replace("{body}", re.sub(r"<!--.*?-->\n", "", body)))
print("pages", [p for p, _ in PAGES])
# preview copy for the owner's artifact (same site, plus the artifact's search note)
import os, shutil
if os.environ.get("PREVIEW"):
    pv = pathlib.Path(os.environ["PREVIEW"]); shutil.rmtree(pv, ignore_errors=True); shutil.copytree(ROOT / "public", pv)
    note = '<meta name="claude:search" content="Draft of the Squeal app website: a dark indigo landing page with blinking owl eyes, a tappable text-message horror story and story covers.">'
    html = (pv / "index.html").read_text().replace("</title>", "</title>\n" + note, 1)
    opts = os.environ.get("OPTIONS", "")
    if opts:   # a small lettered switch for showing the owner detail options
        sw = ('<div style="position:fixed;z-index:99;left:50%;bottom:calc(70px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:999px;background:#000c;font:700 15px sans-serif">'
              + "".join(f'<a href="#{v}" onclick="setTimeout(()=>location.reload(),0)" style="color:#fff;text-decoration:none;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:#7b57c9">{L.upper()}</a>' for v, L in [(o.split(':') + [o])[:2] for o in opts.split(',')]) + '</div>')
        html = html.replace("</body>", sw + "</body>")
    (pv / "index.html").write_text(html); print("preview", pv)
# the page a lost link lands on
(ROOT / "public/404.html").write_text((ROOT / "src/404.html").read_text())
