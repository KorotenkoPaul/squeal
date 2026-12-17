# Squeal website

Public site for the app (marketing + Support / Privacy / Terms pages that the App Store needs).

- Edit `src/index.html` → `python3 build.py` → result in `public/` (self-contained static site, no third-party requests).
- Owner preview with the A/B/C switch: `PREVIEW=/home/user/preview python3 build.py`, then publish that folder to the preview artifact https://claude.ai/artifact/AVixuHGXgBF5f4Sh2tQqxx
- Screenshots + checks: `node tests/shots.js /tmp/shots a,b,c`
- Research on Apple rules, examples and hosting: project files `website/research.md`.
- Design rule: the site looks like the app (colours, Nunito/Avenir, chat bubbles, covers with their lettering, owl eyes that blink exactly as in the app).
