# Unit: methodica-ar-science-air-uses-01 (Arabic twin)

Arabic twin of `methodica-science-air-uses-01` (720 SCIENCE, יעד 21, "האוויר: הרכב, זיהוי ושימושים" / «الهواء: تركيب وتعرّف واستخدام»).
Same code, behaviour, screens (0-62) and seven components as Hebrew; every text a learner sees is Arabic. Seven folders
`methodica-ar-science-air-uses-01-01…07` + shared `unit-js/`, `unit-css/`, `unit-assets/`.

## Twin status (24.12.2026)
- **Source:** built from Hebrew `cd4bc23` (29.11.2026). Ported since: `85130a3`, `ee294af` (MOE fixes of 22.12), and the
  `mediaFormat` values of `9590a9b` (01-002, 006, 008 are `interactive-content` in Arabic since 28.12.2026, MOE). Not ported: the Hebrew-only respelling "הייתה".
- **Metadata:** supplied by the user on 24.12.2026; every change to it is in `docs-and-tools/METADATA-REVIEW.md`.
- State, open points and next steps: `../../STATUS.md`.

## Identity
| What | Value |
|---|---|
| `XAPI_ID_PREFIX` | `https://lomdot.education.gov.il/metodica/720/ar/science/air-uses/01/` |
| `XAPI_UNIT_ID` / slug | `methodica-ar-science-air-uses-01` (+ `-0N` per component) |
| storage keys | `methodica_ar_science_air_uses_01_*`, `airuses01_ar_*`, `au-ar-v46-seen`, `lomda_nav_edges::methodica-ar-science-air-uses-01` |
| CDN | `gs://dgt-gcp-moe-metodica/720/ar/science/air-uses/01/` = `$ContentBaseUrl` of the sender |
| library | unchanged: `…/720active/common/xapi-720-l.js` (resume ON) |
| Kata | the Arabic components are **drafts inside the Hebrew unit** `methodica-science-air-uses-01` (a `methodica-ar-…` unit key is a 404) |

## Pass rules (as Hebrew)
01, 04: no gate. 02: 4 of 6. 03: 3 of 4, below that the component ends on S35. 05: 3 of 5 (not promised on screen).
06, 07: 3 of 4, and the item reports the component's result.

## Rules for this repo
- **Arabic text, Hebrew code.** Hebrew needed by code is written as `\u` escapes, only where it never renders.
  `_test/verify-arabic.js` enforces it (source and every booted page, attributes included).
- **Kata:** `docs-and-tools/send-metadata.ps1` sends the 7 components + 31 items as DRAFTS into the Hebrew unit and never writes
  the unit; `-Publish` throws. Never add Arab sectors (MOE adds them). The unit's `ar` title is a separate title-only PATCH
  (full `{he, ar}` object), on the user's word. Key: only through `KATA_API_KEY`, for a single command; never copy it here.
- **Hebrew sender:** fixed in the Hebrew repo's PR #10 (24.12.2026): it sends the `ar` title, and an update no longer sends
  `targetSectors`. An older copy still deletes the Arabic title: pull its main and check `-DryRun` before a Hebrew re-send.
- **Metadata:** once sent, Kata is the source of truth. Patterns: `python -I docs-and-tools/patterns-by-rule.py check|write`.
- **Cache-busting:** one `?v=` on every code reference in all seven pages AND on `XAPI_METADATA_FILE`, bumped together with any
  code or metadata change. Media changed after the first deployment gets a new file name.
- Uploads, Kata sends and the unit title: only on the user's explicit word, each one separately.

## Known exceptions
- S46 picture: `extinguisher-test-ar2.jpg` since 28.12.2026 (MOE): GPT label with pictograms only + an Arabic title, no axis captions on the laptop. Arabic only; Hebrew keeps `extinguisher-test.jpg`.
- S46 film `TmylkZvKzfY`: the captions inside the film are still Hebrew (MOE, 27.12.2026). Needs an Arabic film id.
- Body font is Calibri (Carlito, Arial), as in the other Arabic twins, not Noto Sans Arabic.

## Inherited from Hebrew
Engine, platform layer, catalogue maps, resume, packaging tools. The documents in `docs-and-tools/` other than
`METADATA-REVIEW.md` were written for the Hebrew unit; their paths and dates name the Hebrew folders.

## Tests
`_test/README.md`: verify-assets, write-guard, verify-metadata, verify-report, resume-flow, mutations, verify-arabic.
