# Optimization baseline — 2026-11-29

Taken after hygiene (`2c2dadd`) and the metadata commit, before any optimization (ADDING-REPORTING-AND-RESUME §15.4
step 1), following methodica-science-temp-volume-01 (same engine family, same tools). "Shipped" = the seven component
folders, `unit-assets/`, `unit-css/`, `unit-js/` and `metadata/`.

| | Bytes | Files |
|---|---|---|
| Shipped | 21,156,138 | 123 |
| Clips (MP4) | 10,672,252 | 11 |
| Images (PNG 4,650,124 / 26 + JPEG 3,873,374 / 41) | 8,523,498 | 67 |
| Audio (two narration MP3s, S52 / S58) | 816,361 | 2 |
| `unit-css/styles.css` (+ `fonts.css`) | 523,939 | 2 |
| `unit-js/` | 309,888 | 7 |
| HTML (seven pages) | 119,538 | 7 |
| `metadata/` | 139,506 | 8 |

Per folder: 01 = 13,246,717 · 02 = 855,748 · 03 = 416,646 · 04 = 14,354 · 05 = 425,881 · 06 = 900,931 ·
07 = 701,651 · unit-assets = 3,621,575.

## Clips

| File | Size | Frame | kbps | Box drawn (design px) |
|---|---|---|---|---|
| 01 `cave-dog-show-narrated.mp4` (+ audio) | 3,042,739 | 1280×720 | 828 + 135 | — named by nothing |
| 01 `cave-dog-show.mp4` (S14) | 1,958,710 | 1280×720 | 1,564 | 660×371 |
| 01 `cave-co2-sinking.mp4` (S16) | 1,185,439 | 1280×720 | 1,832 | 690×388 |
| 01 `climber-rest.mp4` (S18) | 850,516 | 1280×720 | 847 | 640×360 |
| 01 `boy-toothpicks.mp4` (S12) | 512,189 | 1280×720 | 816 | 709×399 |
| `character-smart-happy.mp4` (S36) | 747,495 | 800×664 | 1,491 | 349×290 |
| `character-smart-reading.mp4` (S20, S39) | 660,295 | 586×800 | 1,756 | 212×290 |
| `character-smart-climbing.mp4` (S51, S57) | 592,175 | 714×714 | 1,180 | 290×290 |
| `character-smart-workout.mp4` (S41) | 448,959 | 800×630 | 893 | 521×410 |
| `character-smart-thinking.mp4` (S31) | 355,449 | 472×654 | 689 | 209×290 |
| `character-smart-writing.mp4` (S23) | 318,286 | 462×654 | 622 | 205×290 |

All but `-narrated` are silent.

## Images

Drawn boxes: `media-display-boxes.json`. Over 2 × box: `character-smart.png` 473×640 for 155×210,
`sum-icon-*.png` 360 for 120, `jar-{oxygen,co2,hydrogen}.png` 420 wide for 162–186.
`altitude-pies-refined.jpg` (1718×916) is a zoom target and keeps its size.

Dead (named by nothing, 01): `cave-dog-show-narrated.mp4` + `-poster.jpg`, `clouds.png` (only a CSS rule
`.au-clouds` that nothing uses), `climber.png`, `icon-places.png` (hidden by `sum-icon-places.png`: the donor's
substring check counted it as named), `teen-jars.jpg`, `scratch-{repeat,unique,control}.jpg` (the `.png`s are drawn).

Versioned media (should be renamed instead, §15.2 rule 6): `cave-co2-sinking.mp4?v=2`, `jar-*.png?v=4`,
`tool-*.png?v=2`, `sum-icon-*.png?v=2`.

## Boot

No `<img>` carries `loading="lazy"`; every companion clip has an inline `src` with `preload="auto"`, so 01 fetches
the S20 clip at boot, 03 two clips. Landing-screen media is within 1 MB in every component.

## styles.css

10,135 lines, 523 KB: temp-volume's sheet of 03.11 (343 `.cm-` rules from cm02 inside it) + this unit's `au-` block.

## Guard

`node _test/verify-assets.js` (ported from temp-volume-01, whole-name matching added): 451/518 on this baseline;
the 67 failures are the work list above.
