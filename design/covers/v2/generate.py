#!/usr/bin/env python3
"""Story covers v2: one fixed style, one card per story (cards.json), GPT Image 2.6 Sunburst.

PAID. By default this only prints the prompts and the price estimate (dry run).
It calls the API only with --go, and --go may be used only after the owner said "yes"
to this exact run (which stories, how many takes, price) — rule in CLAUDE.md.

  python3 design/covers/v2/generate.py                       # dry run: all stories, look A
  python3 design/covers/v2/generate.py --ids haunted,clown --look B
  python3 design/covers/v2/generate.py --ids haunted --ref design/covers/v2/anchor.png --go

--ref: an approved cover used as a STYLE reference only (light, grade, grain), so the whole
shelf looks like one series. Without --ref the text style block alone is used.
Plan and rules: design/covers/PLAN.md
"""
import argparse, base64, json, pathlib, subprocess, sys, concurrent.futures

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "takes"
MODEL = "gpt-image-2.6-sunburst"
SIZE = "1536x1024"          # 3:2, every crop in the app is cut from the middle of it
QUALITY = "xhigh"
PRICE = {"high": 0.041, "xhigh": 0.074, "max": 0.165}   # $ per 1536x1024 image, Nov 2026 list price

PALETTE = {
    "horror":   "cold blue-grey night tones; the single warm light is the only warmth in the frame",
    "thriller": "muted teal shadows against sodium-amber light, like a city at night",
    "romance":  "warm amber light and deep wine-red shadows, intimate and dark",
}

LOOK = {
    # A — "quiet threat": the default direction
    "A": ("Low-key lighting: the scene is lit only by {light}; everything else falls off into deep, soft shadow. "
          "Colour: {palette}. Restrained, slightly desaturated colour, true blacks."),
    # B — "noir": darker, harder, more black
    "B": ("Hard low-key noir lighting: the scene is lit only by {light}, a hard pool of light with sharp shadow edges; "
          "about three quarters of the frame is near-black. Colour: {palette}, pushed colder and darker. Deep true blacks."),
    # C — like A, but with a person's face in the frame (uses card["scene_face"])
    "C": ("Low-key lighting: the scene is lit only by {light}; everything else falls off into deep, soft shadow. "
          "Colour: {palette}. Restrained, slightly desaturated colour, true blacks.\n\n"
          "People: ordinary, believable people, not models. Real skin texture with pores and small imperfections, "
          "no retouching, no makeup glamour. Natural, unposed expression caught mid-moment; looking at something "
          "in the scene, never into the camera. Part of the face falls into shadow."),
}

TEMPLATE = """Photorealistic 35mm film photograph: a still frame from a modern psychological thriller.

Scene: {scene}

{look}

Camera: eye level, 35mm lens at f/2.8, natural perspective, composition slightly asymmetrical rather than perfectly centred. Keep the main subject inside the middle half of the frame; the far left and right edges and the bottom quarter are quiet, dark background with nothing important in them.

Look: Kodak Vision3 500T motion-picture film, fine natural grain, gentle halation around light sources, soft lens vignetting, real materials with small natural imperfections. The place is clean, well kept and ordinary, not abandoned, no dirt, no decay.

Mood: the quiet second before something happens. Calm, still, unsettling.

Avoid: any text, letters, numbers, logos, watermarks or readable screens; {faces}; blood or gore; {avoid}; CGI or 3D-render look, glossy plastic surfaces, oversaturated colour, perfect symmetry, lens flares, smoke-machine fog, film borders or frame edge markings."""

REF_NOTE = ("\n\nImage 1 is a style reference only: match its lighting, colour grade, contrast and film grain. "
            "Do not copy its objects, place or layout.")


# ---- v3: shot spec (2026-12-17, owner: "maximally detailed, no room for the model's fantasy") ----
# A card with a "spec" object is rendered with SPEC_TEMPLATE: every element is pinned down
# (camera height/angle/distance/lens, what sits in each third of the frame, architecture and
# materials, the person's exact look and pose, the single light with position and colour
# temperature, the palette, and a list of things that must not appear).
SPEC_TEMPLATE = """A real, unretouched photograph: one frame of 35mm motion-picture film (Kodak Vision3 500T) from a modern psychological thriller. Not a render, not an illustration, not a poster: no text of any kind.

CAMERA: {camera}

FRAME, exactly as follows (3:2 landscape):
- Left third: {left}
- Centre third: {centre}
- Right third: {right}
- Top quarter: {top}
- Bottom quarter: {bottom}

PLACE AND MATERIALS: {setting}
{people}
LIGHT: {light} There is no other light source of any kind.

COLOUR: {palette}. Restrained, slightly desaturated, true blacks; shadows stay dark and are not lifted.

FILM LOOK: fine natural film grain over the whole frame, gentle halation around the light source, soft lens vignetting, no digital sharpening, no HDR, real materials with small natural imperfections.

MUST NOT CONTAIN: text, letters, numbers, logos, watermarks, film borders or frame markings, readable screens, blood or gore, recognisable real people, CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, lens flares, fog or smoke, {avoid}."""

PEOPLE_BLOCK = """
PERSON: {person}
EMOTION AND GAZE (exactly this, restrained, never overacted or theatrical; no wide-open eyes, no open mouth, no exaggerated fear): {emotion}
An ordinary, believable person, not a model: real skin texture with visible pores and small imperfections, no retouching, no glamour makeup, natural unposed expression caught mid-moment, never looking into the camera.
"""


def prompt_spec(card):
    sp = card["spec"]
    return SPEC_TEMPLATE.format(
        camera=sp["camera"], left=sp["left"], centre=sp["centre"], right=sp["right"],
        top=sp["top"], bottom=sp["bottom"], setting=sp["setting"],
        people=PEOPLE_BLOCK.format(person=sp["person"], emotion=sp.get("emotion", "calm, natural, true to the moment")) if sp.get("person") else "\nPEOPLE: nobody is in the frame.\n",
        light=sp["light"], palette=sp["palette"], avoid=sp["avoid"])


def prompt(card, look, ref):
    if card.get("spec") and look == "S":
        return prompt_spec(card) + (REF_NOTE if ref else "")
    face = look == "C"
    p = TEMPLATE.format(
        scene=card["scene_face"] if face else card["scene"],
        faces=("eye contact with the camera, beauty-retouched or waxy skin, perfectly symmetrical faces, posed expressions"
               if face else "faces turned to the camera"),
        look=LOOK[look].format(light=card["light"], palette=PALETTE[card["genre"]]),
        avoid=card.get("avoid", "nothing else"))
    return p + (REF_NOTE if ref else "")


def generate(card, look, ref, take):
    out = OUT / f"{card['id']}-{look}-{take}.png"
    p = prompt(card, look, ref)
    if ref:   # edits endpoint: the reference image steers the style
        cmd = ["curl", "-sS", "https://api.openai.com/v1/images/edits",
               "-F", f"model={MODEL}", "-F", f"image[]=@{ref}",
               "--form-string", "prompt=" + p, "-F", f"size={SIZE}", "-F", f"quality={QUALITY}",
               "-F", "stream=true", "-F", "partial_images=1"]
    else:
        body = json.dumps({"model": MODEL, "prompt": p, "size": SIZE, "quality": QUALITY,
                           "n": 1, "stream": True, "partial_images": 1})
        cmd = ["curl", "-sS", "https://api.openai.com/v1/images/generations",
               "-H", "Content-Type: application/json", "-d", body]
    # Streaming is required: a long high-quality request without it is cut by the proxy (502).
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=900)
    try:
        ev = [json.loads(l[5:]) for l in r.stdout.splitlines() if l.startswith("data:")]
        done = [e for e in ev if e.get("type", "").endswith("completed")][-1]
        out.write_bytes(base64.b64decode(done["b64_json"]))
        (out.with_suffix(".txt")).write_text(p)
        return card["id"], "ok", str(out)
    except Exception:
        return card["id"], "FAIL", (r.stdout[-400:] + r.stderr[-200:])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", help="comma-separated story ids (default: all without keep=true)")
    ap.add_argument("--look", default="S", choices=list(LOOK) + ["S"], help="S = detailed shot spec (v3, default); A/B/C = old short prompts")
    ap.add_argument("--ref", help="approved cover to use as a style reference")
    ap.add_argument("--take", default="1")
    ap.add_argument("--quality", default="xhigh", choices=list(PRICE))
    ap.add_argument("--go", action="store_true", help="really call the paid API (owner approved this run)")
    a = ap.parse_args()
    globals()["QUALITY"] = a.quality
    cards = json.loads((HERE / "cards.json").read_text())
    if a.ids:
        want = a.ids.split(",")
        cards = [c for c in cards if c["id"] in want]
    else:
        cards = [c for c in cards if not c.get("keep")]
    cost = len(cards) * PRICE[QUALITY]
    print(f"{len(cards)} image(s), {MODEL}, {QUALITY}, {SIZE}, look {a.look} ≈ ${cost:.2f}")
    if not a.go:
        for c in cards:
            print(f"\n===== {c['id']} =====\n{prompt(c, a.look, a.ref)}")
        print("\nDry run. Nothing was generated. Add --go only after the owner's yes.")
        return
    OUT.mkdir(exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(3) as ex:
        for res in ex.map(lambda c: generate(c, a.look, a.ref, a.take), cards):
            print(*res, flush=True)


if __name__ == "__main__":
    sys.exit(main())
