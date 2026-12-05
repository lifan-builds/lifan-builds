# lifan-builds guidance

Standalone public repo (`github.com/lifan-builds/lifan-builds`, gitignored under `self-promoting/lifan-builds/`), powering the GitHub profile (`README.md`, `avatar/`) and `clifan.com` (`docs/`).

- **GitHub profile (`README.md`):** Preserve HTML alignment, 2-column build table, Shields badges, and exact `./avatar/` casing; never add `github-readme-stats` or private repo links.
- **Showcase assets (`docs/<slug>/`):** Each build ships `index.html`, unique `1500x600` `cover.jpg`, `1200x630` `og.jpg`, bespoke `BUILD_DATA.<slug>.diagram` SVG in `docs/site.js`, and optional 60fps `yuv420p` `broll-*.mp4` (`<= 3.5 MB`, enforced by `../tests/test_repo_invariants.py`). Visually inspect generated plates, `5:2` crops, posters, and keyframe strips via `read_file` to confirm zero baked-in AI text or clipping.
- **Verification & live-deploy gate:** Run `python3 ../scripts/sync_clifan.py` after journal/brief/essay edits and pass `python3 ../scripts/audit_clifan.py` before committing. Never commit secrets, private links (`close-snow`), or unapproved drafts. `git push` deploys live to GitHub and `clifan.com` and requires explicit action-time user confirmation.
