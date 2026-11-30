# Unit: methodica-science-air-uses-01-main

720 SCIENCE unit, "האוויר: הרכב, זיהוי גזים ושימושים". Hebrew RTL, client `-main` shape: seven
component folders `methodica-science-air-uses-01-01…07` + shared `unit-js/`, `unit-css/`,
`unit-assets/`. Screens are numbered globally (0-62); each component's `script.js`
`PART_CONFIG` bounds its range.

## Facts

- **Working material moved out (04.11.26, Elad: unit too heavy):** `spec/` and `producer-assets/`
  now live in `/Users/elad/Desktop/projects/720-archive/air-uses-01-working/`. tools/build_assets_c0*.py
  read `spec/media`, so point them there (or copy it back) before re-running. Cave videos re-encoded
  CRF 26 (SSIM 0.98). Unit is 15MB.

- **Deck:** `spec/deck.pptx` (76 slides, none hidden) = byte-identical copy of the client folder deck
  `720/pptx/methodica-science-air-uses-01​.pptx` (the name carries a zero-width space before `.pptx`;
  md5 92eb8736, checked 03.11). If that file changes, re-copy it and re-run forensics. `spec/deck.pdf` = PowerPoint export,
  **page = slide**. `spec/pages/slideNN.png`. `spec/deck-forensics.txt` = the full dump.
  **Notes are NOT offset** (slide N = notesSlide N).
- **Build from the cards:** `docs/forensics/slides-*.md` + `KICKOFF.md` (screen map). All deck
  issues: `docs/DECK-ISSUES.md`. Popup breaks: `docs/forensics/popup-lines-*.md` (render with
  popup_variants.py in a scratch folder under the working dir, delete the renders after).
  Choices per component: `docs/OPEN-QUESTIONS-comp0N.md`.
- **Notes beat drawn chrome** (Elad 03.11): notes `אין רמז` = no hint button even if drawn.
- **Engine:** temp-volume-01's shared layer as of 03.11.26 + cm02's 02.11 engine fixes. Engine
  opt-in added here: dropdown `answerToggle: true` (התשובה הנכונה / מעבר לתשובה שלי).
  `styles.css` = temp-volume's minus every `.tv-` / screen-scoped rule; THIS unit's rules are the
  `au-` block at the end. unit.js screen code is `au*`; `auEnter(n)` is the per-screen hook.
- **SCIENCE theme:** `<body data-subject-theme="science">`.
- **Companion:** the smart monster (`ילד חכם`), `unit-assets/img/character-smart.png`, cut with
  `tools/cut_neutral_ground.py`. One pose; `POSE_FALLBACK` walks `gif` to standing. **Transition clips (Elad 03.11):**
  `unit-assets/video/character-smart-*.mp4` (cropped, no audio) replace the still on every
  transition, `<video id="sN-char">`, played once per entry from `auEnter`; screen -> clip map in
  KICKOFF.md "Companion clips" (all eight placed: S20, S23, S31, S36, S39, S41, S51, S57). The clips' outer 4%
  fades into the page (mask) so the floor shadow never ends in a hard edge.
- **Images:** the deck's own media (larger than `producer-assets/hq-03.11`), built by
  `tools/build_assets_c01.py` into each component's `assets/img`.
- **Component 01** (deck 3-30, screens 0-22) BUILT 03.11: roadmap (`auRoad*`), live air donut
  (`auPie*`), flip cards, scratch cards (`auScratch*`), the gas lab on 7-9 (`auLab*`: drag a tool
  to the jar, CSS reactions, table cells unlock per test), warm-up stepper `c01w` (2).

- **Component 02** (deck 32-39, screens 23-30) BUILT 03.11: transition S23, practice stepper `c02`
  (6 stations, 37+38 = station 5 א/ב), `.au-pq` layout (stem 790 wide at the deck's 450,130, pictures
  on the deck rects), S25 drag into the table header row, S30 point hotspot (`auPointMap`, points are
  `.scq-opt` in `content`). Assets: `tools/build_assets_c02.py`. Choices: `docs/OPEN-QUESTIONS-comp02.md`.

- **Component 03** (deck 41-48, screens 31-38) BUILT 03.11: transitions S31 (thinking clip) + S36
  (happy clip + bubble left), stepper `c03` (6), S33 image drag into the table's body row (white
  product tiles), S34 one-blank sentence, S37 zone beside the coffee bag + results table, S38 three
  results tables. Stems all on right 40 / top 122. Assets: `tools/build_assets_c03.py`. Choices:
  `docs/OPEN-QUESTIONS-comp03.md`.

- **Component 04** (deck 50-51, screens 39-40) BUILT 03.11: S39 transition (reading clip), S40
  class task (two static claim cards, companion widget with the question list above it).
  Choices: `docs/OPEN-QUESTIONS-comp04.md`.

- **Component 05** (deck 53-62, screens 41-50) BUILT 03.11: S41 transition (workout clip), stepper
  `c05` (5), S43 companion + reminder bubble (CSS bubble, above the retry panel), S44 two-region
  drag (`groups`), S45 multi, S46 feedback = link to S47, S47 video frame (NO video yet), S48 drop
  onto the jar, S49 rotated ember, S50 report pills over cards. Assets: `tools/build_assets_c05.py`.
  Choices: `docs/OPEN-QUESTIONS-comp05.md`.

- **Components 06 + 07** (deck 64-76, screens 51-62) BUILT 03.11 = the two peak questions: launch
  screens S51 / S57 (climbing clip), stories S52 / S58, no stepper, S56 + S62 end on סיימתי (S62 =
  the unit's last screen). S54 ordered drag (shuffled bank), S55 labelled-slot argument, S59 two
  dropdowns, S61 two-region drag. `auAltTable()` = the one altitude table. Assets:
  `tools/build_assets_c0607.py`. Choices: `docs/OPEN-QUESTIONS-comp06-07.md`.
  **ALL SEVEN COMPONENTS BUILT (screens 0-62).**

## Toolchain

Serve the unit root: `python3 -m http.server 8798` (8797 is held by percent-07). Gates take the
COMPONENT folder: `deck_coverage` (unit root, `.deckignore`) -> `verify_build` -> `check_structure`
-> `check_feedback` -> `check_persistence` -> `check_wide` (playwright venv in the scratchpad).

## DEV harness

`index_dev.html`: `LAST_VIEWABLE = 62` (the whole unit).
