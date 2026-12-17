#!/usr/bin/env python3
"""Blind test of 6 image models on our own cover prompts (approved by the owner 2026-12-17:
6 models x 2 scenes x 2 takes = 24 images). Same prompt text for every model.
Output: design/covers/v2/model-test/<scene>-<model>-<take>.(png|jpg)
"""
import base64, json, pathlib, subprocess, sys, time, concurrent.futures
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import generate as G

LOOK = sys.argv[2] if len(sys.argv) > 2 else "AC"   # "AC" = round 1 short prompts, "S" = detailed spec
TAKES = int(sys.argv[3]) if len(sys.argv) > 3 else 2
OUT = pathlib.Path(__file__).resolve().parent / (sys.argv[4] if len(sys.argv) > 4 else ("model-test" if LOOK == "AC" else "model-test-2"))
OUT.mkdir(exist_ok=True)
cards = {c["id"]: c for c in json.loads((G.HERE / "cards.json").read_text())}
SCENES = ({"haunted": G.prompt(cards["haunted"], "A", None),               # no face
           "unwanted-guest": G.prompt(cards["unwanted-guest"], "C", None)}  # with a face
          if LOOK == "AC" else
          {"haunted": G.prompt(cards["haunted"], "S", None),
           "unwanted-guest": G.prompt(cards["unwanted-guest"], "S", None)})


def curl(args, timeout=900):
    return subprocess.run(["curl", "-sS"] + args, capture_output=True, text=True, timeout=timeout).stdout


def openai(model, p, out):
    body = json.dumps({"model": model, "prompt": p, "size": "1536x1024", "quality": "high",
                       "n": 1, "stream": True, "partial_images": 1})
    r = curl(["https://api.openai.com/v1/images/generations", "-H", "Content-Type: application/json", "-d", body])
    ev = [json.loads(l[5:]) for l in r.splitlines() if l.startswith("data:")]
    done = [e for e in ev if e.get("type", "").endswith("completed")]
    if not done:
        raise RuntimeError(r[-500:])
    out.with_suffix(".png").write_bytes(base64.b64decode(done[-1]["b64_json"]))


def fal(endpoint, args, out):
    H = ["-H", "Authorization: Key dummy", "-H", "Content-Type: application/json"]
    r = json.loads(curl(["-X", "POST", f"https://queue.fal.run/{endpoint}"] + H + ["-d", json.dumps(args)]))
    if "status_url" not in r:
        raise RuntimeError(json.dumps(r)[:500])
    for _ in range(180):
        time.sleep(5)
        st = json.loads(curl([r["status_url"]] + H))
        if st.get("status") == "COMPLETED":
            break
    res = json.loads(curl([r["response_url"]] + H))
    imgs = res.get("images") or ([res["image"]] if res.get("image") else [])
    if not imgs:
        raise RuntimeError(json.dumps(res)[:500])
    url = imgs[0]["url"]
    ext = ".png" if ".png" in url else ".jpg"
    subprocess.run(["curl", "-sS", "-o", str(out.with_suffix(ext)), url], check=True)


MODELS = {
    "gpt26":    lambda p, o: openai("gpt-image-2.6-sunburst", p, o),
    "gpt25":    lambda p, o: openai("gpt-image-2.5-sunburst", p, o),
    "nb3":      lambda p, o: fal("google/nano-banana-3", {"prompt": p, "aspect_ratio": "3:2", "resolution": "2K",
                                                          "thinking_level": "minimal", "output_format": "png"}, o),
    "flux31":   lambda p, o: fal("blackforestlabs/flux-3.1/text-to-image", {"prompt": p, "aspect_ratio": "3:2",
                                                          "resolution": "2k", "output_format": "png"}, o),
    "seedream": lambda p, o: fal("bytedance/seedream/v5.5/text-to-image", {"prompt": p, "output_format": "png",
                                                          "image_size": {"width": 2304, "height": 1536}}, o),
    "mai27":    lambda p, o: fal("microsoft/mai-image-2.7/text-to-image", {"prompt": p, "image_size": "landscape_3_2",
                                                          "resolution": "1K", "output_format": "png"}, o),
}


def job(t):
    scene, model, take = t
    out = OUT / f"{scene}-{model}-{take}"
    if list(OUT.glob(out.name + ".*")):
        return t, "exists"
    try:
        MODELS[model](SCENES[scene], out)
        return t, "ok"
    except Exception as e:
        return t, "FAIL " + str(e)[:300]


if __name__ == "__main__":
    want = sys.argv[1].split(",") if len(sys.argv) > 1 and sys.argv[1] != "all" else list(MODELS)
    jobs = [(s, m, k) for m in want for s in SCENES for k in range(1, TAKES + 1)]
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        for res in ex.map(job, jobs):
            print(*res, flush=True)
