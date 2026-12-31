# do-not-touch/

Everything the site needs but nobody edits by hand.

- `source/` — the single editable design source (design system, shared static
  components, per-section dynamic design, page masters, and `database/` data).
  **This is the only tree a designer edits.**
- `engine/` — the build pipeline (`site_builder/`, `renderer/`): page composers
  and component renderers that turn `source/` into the generated `public/` site.
- `contracts/` — content and spec schemas, `master.spec.json`.
- `docs/` — editing guide, component ownership, page routes.

The build output (`public/`, or `_build/` locally) is generated. Never hand-edit
it — edit `source/` and rebuild with `python3 tools/build.py`.
