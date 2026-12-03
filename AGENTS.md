# lifan-builds guidance

Standalone public repository (`github.com/lifan-builds/lifan-builds`), nested locally under `self-promoting/lifan-builds/` (ignored by `self-promoting/.gitignore`). Owns two live public surfaces:

1. **GitHub `<user>/<user>` profile (`README.md`, `avatar/`):** Preserve intentional HTML alignment, 2-column build table, Shields badges, and exact `./avatar/` paths and casing. Never add unstable third-party stat-card renderers (`github-readme-stats`) or private repository links.
2. **`clifan.com` GitHub Pages (`docs/`, `docs/CNAME`):** Static vanilla HTML/CSS/JS site featuring dual-mode home (`#cover-portal` ↔ `#full-workbench`), flagship showcase subpages under `docs/<slug>/` (canonical list in `docs/site.js`), and the 3-track Builder Journal (`docs/journal/index.html`: `Quick Thoughts`, `Essays`, `Daily AI Builder Briefs`).

## Per-release asset contract (`docs/<slug>/`)

Every hosted showcase build requires:

- `docs/<slug>/index.html` with synced `clifan-theme` `localStorage` light/dark support, `<kbd>T</kbd>` toggle, canonical/OG/Twitter meta tags, and `audit_clifan.py` budget compliance.
- Unique `1500x600` `cover.jpg`, `1200x630` `og.jpg`, bespoke `BUILD_DATA.<slug>.diagram` SVG in `docs/site.js`, and optional 60fps `yuv420p` B-roll loop (`<= 3.5 MB`) — visually inspect every generated plate, `5:2` crop, poster, and keyframe strip directly (`read_file`) to confirm zero baked-in AI text, zero AI slop, and unclipped framing.

## Mandatory verification & push gate

- Run `python3 ../scripts/sync_clifan.py` whenever briefs, essays, or Quick Thoughts change, and run `python3 ../scripts/audit_clifan.py` (`0` broken links/anchors, `0` public hygiene/404 leaks, `0` `impeccable` findings, `0px` desktop/mobile overflow) before proposing any commit or push.
- Never store secrets, private repo links (`close-snow` GitHub URL), or unapproved drafts in this public repository.
- Running `git push` to `lifan-builds/lifan-builds` deploys live to GitHub and `clifan.com` and requires explicit action-time user confirmation.
