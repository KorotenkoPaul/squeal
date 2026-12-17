"""Build the Squeal website: site/src/*.html -> site/public/ (story text from content/stories)."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent
d = json.load(open(ROOT.parent / "content/stories/en/two-knocks.json"))
n = d["parts"][0]["nodes"]
story = {"start": n["start"]["messages"], "choices": [c["text"] for c in n["start"]["choices"]],
         "open": n["open"]["messages"][:8], "stay": n["stay"]["messages"][:7]}
for m in story["start"]:
    if "voice" in m: m["voice"] = "img/two-knocks-door.mp3"
src = (ROOT / "src/index.html").read_text()
(ROOT / "public/index.html").write_text(src.replace("__STORY__", json.dumps(story, ensure_ascii=False)))
print("built", ROOT / "public/index.html")
# preview copy for the owner: a small A/B/C switch on top (never in the real site)
import os, shutil
if os.environ.get("PREVIEW"):
    pv = pathlib.Path(os.environ["PREVIEW"]); shutil.rmtree(pv, ignore_errors=True); shutil.copytree(ROOT / "public", pv)
    sw = ('<div style="position:fixed;z-index:99;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:999px;background:#000c;font:700 15px sans-serif">'
          + "".join(f'<a href="#{v}" onclick="setTimeout(()=>location.reload(),0)" style="color:#fff;text-decoration:none;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:#7b57c9">{v.upper()}</a>' for v in "abc") + '</div>')
    html = (pv / "index.html").read_text().replace("</body>", sw + "</body>")
    (pv / "index.html").write_text(html); print("preview", pv)
