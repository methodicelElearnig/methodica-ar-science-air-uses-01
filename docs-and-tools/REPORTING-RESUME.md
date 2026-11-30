# Reporting and resume — methodica-science-air-uses-01

Following `Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md` and
`BOOT-AND-RESUME-HARDENING-2026-11-03.md` (Documentation `a31b5d9`, 2026-11-29), in the guide's order:
hygiene → optimization → catalogue → reporting (resume off) → issue report → resume → packaging → live.

| Phase | State |
|---|---|
| Hygiene, optimization (21.16 → 9.29 MB) | done 2026-11-29, `OPTIMIZATION-REPORT.md` (PR #1, #2) |
| Metadata, Kata drafts (39 records, 0 drift) | done 2026-11-29, `CATALOGUE-MAP.md` (PR #3) |
| xAPI reporting, resume OFF (`RESUME_ENABLED = false`, library `-i`) | done 2026-11-29 (PR #4) |
| Issue report (`report-modal.js`, identity from `METADATA`) | done 2026-11-29 (PR #4) |
| Resume ON (`RESUME_ENABLED = true`, library `-l`, painters, the unit's own screen state) | done 2026-11-29 |
| Packaging (119 files, 9.45 MB), CDN upload `720/science/air-uses/01/` | done 2026-11-29 (PR #6), `deployments/2026-11-29/DEPLOY.md`: a foreign 14-15.09 lomda of 294 objects removed first (owner's word), bucket MD5 + CDN size 119/119 |
| Live rounds 18/18, 69/69 responses = Kata, Slow 4G, MOE checker 0 critical | done 2026-11-29, `LIVE-VERIFICATION-2026-11-29.md` |
| Publish in Kata | done 2026-11-29 (owner): 7/7 `published`, retrieve 0 drift |
| Records in Documentation | proposed, awaiting the owner |

## Where each piece came from

| Piece | Source |
|---|---|
| `10-identity` / `20-xapi` / `40-resume` / `50-loader` / `90-boot` | methodica-science-temp-volume-01 (live and published 26.11; itself character-materials-02's), with this unit's ids and keys |
| Engine hooks (`engine.js`) | temp-volume-01's `engine.js` (this unit's was temp-volume's of 03.11; the only other difference was two stray dev hooks, `carGoToStep` / `gGoToStep`, that name functions no unit defines), plus this unit's poster swap |
| Engine hooks (`quiz-engine.js`) | `onQuizAnswered` / `onQuizCommitted` / `onQuizHint` re-applied by hand; this unit's QA fixes kept |
| `report-modal.js` | temp-volume-01's, unchanged |
| `70-platform.js` | written for this unit on temp-volume-01's (drag painters from character-materials-02) |
| Pages | temp-volume-01's head (preloads, Kata preconnect), boot cover and inline net, script order |
| Tests | `harness.js`, the stubs: temp-volume-01's; `drive.js`, `verify-report.js`, `verify-metadata.js`, the mutation list: written for this unit |

Nothing in any sibling project was changed.

## Decisions

- **Drag questions are read by index** (`XAPI_DND` in each `script.js`): card i is index i of the catalogue pool the
  bank stands in, zone z is `zones[z]` of the other pool. No on-screen text is compared, so the S61 card whose
  phrase carries a tooltip, and the S33 picture cards, report the catalogue's strings byte for byte.
  `verify-metadata.js` holds each bank to its pool and the code's right board to `correctAnswers`.
- **Dropdowns** hand over both shapes; the catalogue's type picks: S15 `matching` (blank i = `answers.source[i]`),
  the S7-9 gas lab and S59 `performance` (the values in step order).
- **S30** (point on the picture) is a `choice` whose options are the points in the markup, in order.
- **The open hypotheses** (S1, S17) have no Kata question and report nothing (§6.3c rule 8).
- **Video**: the content clips are muted illustrations (`role="img"`), the companion clips decorative, and the two
  films (S0, the S46 popup) static YouTube embeds without the IFrame API — nothing reports `played` / `paused`
  and no launch URL can reach YouTube (§6.9.1).
- **Component results and the 03 stop**: `CATALOGUE-MAP.md`, from the promises on the screens. 05 names no pass
  mark: 60 % of its 5 questions (MOE 2026-10-08, as temp-volume-01 04).
- **The Retry gate** stays this unit's own (`quizSetCheck` / `st.lastWrongSig`, QA 10.11.26).
- **Dev reach**: `?screen=N`, the raw arrow walk and the hop to the next component only under `?dev=1` without
  `?registration` (`DEV_NAV`).

## Resume (2026-11-29)

One state document per component (`40-resume.js` v6, temp-volume-01's), addressed by `?registration`. The
library is `xapi-720-l.js` (preloaded with the wrapper on every page, preconnect to Kata), so the leave save goes
through `saveState720OnLeave`. The payload (`70-platform.js` `capturePartPayload`):

| Key | What | Painter |
|---|---|---|
| `currentScreen`, `qResults` | where the learner is, the per-question verdicts | the loader lands; `partResult` reads the verdicts |
| `q[screen]` | every engine question, submitted and pending: `attempts done wasCorrect hintUsed selected selectedSet lastWrongSig tgl drops dndHintDone` | `paintQuestion`: single (and the S30 points), multi, dropdown, drag; the first-wrong look while the answer is still the submitted one (read back from `lastWrongSig`); after an edit the ✓ boxes and the retry line, as live; the finished look with the answer toggle on the side the learner left it |
| `au.hyp` | S1 / S17 hypotheses: text, S1's סיימתי | `auHookEnter` (S1's המשך opens) |
| `au.pie`, `au.flip`, `au.sc` | S3 slices opened, S4 cards flipped, S13 cards revealed | the screens' own gates; S13's revealed cards painted uncovered |
| `au.lab` | S7-9: tests run, the liquid in the jar | `auLabLock` opens the cells of the tests already run |
| `au.v46` | S46: the explainer film watched to its end | `auV46Sync` (המשך opens) |

Not saved, by design: the staged entrances, S16's page, which way an S4 card faces, the narration, the gesture
hints. `unit.js` calls `onCustomState()` where state changes without a click or a keystroke in a field: a lab test
finishing, a scratch card revealed from the keyboard or mid-stroke, the S46 film ending. The S1 / S17 hypotheses
also stay in `localStorage` as before (unit.js), and S46's flag in `sessionStorage`; the document is what a
relaunch (a new tab) reads.

## Tests (jsdom 29 in `%LOCALAPPDATA%\lomda-test-tf`)

| Suite | Result |
|---|---|
| `verify-assets.js` | 590/590 |
| `verify-metadata.js` | 468/0, no wording notes |
| `verify-report.js` | 987/0 (resume on; 984/0 with resume off) |
| `resume-flow.js` | 190/0 |
| `write-guard.js` | 99/0 |
| `mutations.js` | 36 mutations (20 reporting, 16 resume), all caught |

Real Chrome, local stub: a wrong drag on S25 and a reload land on S25 with the cards, ✗ / ✓ and the retry line,
צדקתי? shut, nothing reported twice.

## Running locally

Serve the folder above the unit (`python -m http.server 5591 --directory ..`), then
`/methodica-science-air-uses-01/methodica-science-air-uses-01-02/index.html?slxapi=1&registration=X&xapiLib=../_test/xapi-720-l.js`
— `__stmts()` in the console lists what was sent; the stub keeps the state document in sessionStorage, so a
reload resumes (`&resetState` starts over). `?dev=1` (without `registration`) for a walkthrough across
components.
