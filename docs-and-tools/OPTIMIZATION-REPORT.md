# Optimization report — 2026-11-29

Done before reporting pins the paths (ADDING-REPORTING-AND-RESUME §15.4), one class of file per commit,
following methodica-science-temp-volume-01 (same engine family, same tools). Baseline:
[OPTIMIZATION-BASELINE.md](OPTIMIZATION-BASELINE.md).

| | Before | After |
|---|---|---|
| Shipped size | 21.16 MB (123 files) | 9.29 MB (113 files) |
| Clips | 10.67 MB (11) | 2.82 MB (10) |
| Images | 8.52 MB (67) | 4.67 MB (59) |
| `styles.css` | 523,241 bytes | 355,861 bytes |

Per folder: 01 = 13.25 → 4.21 MB · 02 = 0.86 → 0.55 · 03, 04, 05, 06, 07 unchanged (0.42 / 0.01 / 0.43 / 0.90 / 0.70;
their images were already within budget) · unit-assets = 3.62 → 1.26.

## Steps

| What |
|---|
| Hygiene: LF pinned (`.gitattributes`), `.gitignore`, three `.DS_Store` removed |
| Baseline and the asset-contract guard `_test/verify-assets.js` (whole-name matching added) |
| 9 unused media deleted (5.20 MB), all in 01 |
| `pause-bar-1.svg` = `pause-bar-2.svg`: one file |
| Ten clips re-encoded ≤ 500 kbps, companion clips at 2 × their box |
| Images at ≤ 2 × drawn box, types kept |
| No `?v=` on media (it takes a new name when it changes) |
| `loading="lazy"` off landing screens, `data-src` clips, `data-poster` posters, the swap in `goTo` |
| `styles.css` pruned |

## Clips

`libx264 -profile:v high -preset slow -crf 24 -maxrate 440k -bufsize 880k -pix_fmt yuv420p -movflags +faststart -an`.

| File | Before | After | Frame | SSIM |
|---|---|---|---|---|
| 01 `boy-toothpicks.mp4` (S12) | 512,189 | 307,583 | 1280×720 kept | 0.985 |
| 01 `cave-co2-sinking.mp4` (S16) | 1,185,439 | 306,638 | 1280×720 kept | 0.960 (0.973 at the drawn size) |
| 01 `cave-dog-show.mp4` (S14, S16) | 1,958,710 | 592,616 | 1280×720 kept | 0.948 (0.966 at the drawn size; checked by eye at 100 %) |
| 01 `climber-rest.mp4` (S18) | 850,516 | 453,114 | 1280×720 kept | 0.974 |
| `character-smart-happy.mp4` (S36) | 747,495 | 253,060 | 800×664 → 698×580 | 0.987 |
| `character-smart-reading.mp4` (S20, S39) | 660,295 | 166,894 | 586×800 → 424×580 | 0.983 |
| `character-smart-climbing.mp4` (S51, S57) | 592,175 | 203,609 | 714² → 580² | 0.986 |
| `character-smart-workout.mp4` (S41) | 448,959 | 233,254 | 800×630 kept | 0.992 |
| `character-smart-thinking.mp4` (S31) | 355,449 | 155,700 | 472×654 → 418×580 | 0.987 |
| `character-smart-writing.mp4` (S23) | 318,286 | 146,829 | 462×654 → 410×580 | 0.988 |

## Images

`docs-and-tools/reencode-media.py` (rows in `reencode-rows.md`), boxes in `media-display-boxes.json` measured on every
screen 0-62. Resized + quantized: `jar-{oxygen,co2,hydrogen}.png`, the four `sum-icon-*.png`, `character-smart.png`;
quantized: `extinguisher-co2.png`. Thirteen JPEGs gained < 10 % and stay as delivered; `altitude-pies-refined.jpg`
(the S17 zoom target, a chart with text) is left alone.

Names unchanged: never deployed to the MOE CDN. **After the first deployment a changed image or clip needs a new name.**

## Boot

Cold origin, Chrome, from a subpath: 01 fetches no media at boot (S0 is the YouTube film); 02, 03, 04, 05, 06, 07 fetch
only their landing clip (147–234 KB). Every screen 0-62 walked: every visible image loaded and drawn, every clip has a
`src`, no console errors. (A warm memory cache loads lazy images at once in Chrome — measure boots on a fresh origin.)

## `styles.css`

`docs-and-tools/prune-css.js`: 1,636 rules and 105 list selectors naming one of 691 classes or ids used nowhere,
1,254 declarations a later same-selector rule always overrides, 6 replaced `@keyframes`.
Proof: `_test/css-snapshot.js` in real Chrome, 146 states, 25,918 element records, **0 differences**; two snapshots of
the same code also differ by 0.

## Guard

`node _test/verify-assets.js`: 506/506. Mutations, each caught: an inline clip `src` / an inline `poster` / an eager
`<img>` off the landing screen, a case-wrong path, a stale `?v=` in one part, an eager template image, an orphan file.

## Not done

- **Fonts**: already two variable woff2 files (29 KB), byte-identical to temp-volume-01's. The Hebrew subset (7.3 KB,
  Google's) carries the 27 letters and ׳; it has no niqqud, so the one pointed word (S45 option b, `נְפַתֵּחַ`) takes
  its marks from the fallback font — as it did through client QA.
- **The two narration MP3s** (S52, S58; 411 + 405 KB) load only when their screen opens; left as delivered.
