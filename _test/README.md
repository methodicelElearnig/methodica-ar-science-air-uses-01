# `_test/` — regression oracle (methodica-ar-science-air-uses-01)

**Not deployed.** The package allowlist leaves the whole folder out, including the stub library
(`xapi-720-l.js` shares its basename with the CDN library by design: the loader's gate reads the name).

| File | What it does |
|---|---|
| `verify-assets.js` | Static. Every reference resolves case-exact, one `?v=`, no byte-identical media, no unreferenced asset, lazy images, no hidden clip with an inline `src`, landing media ≤ 1 MB per component. |
| `verify-metadata.js` | jsdom. The catalogue contract and the code's map onto it: ids, screens ↔ items, every question mapped once, options in `answers` order, keys = `correctAnswers`, dropdown blanks = `answers.source`, the code's right answer = Kata's pattern. Prints screen / catalogue wording differences as NOTES. |
| `verify-report.js` | jsdom. Every component walked right / retry / wrong by the scripted learner: each `answered.last` response = Kata's pattern character for character, items opened and closed once in order, the component result from each promise, the 03 stop; the pass lines (02, 05, 06), hints once, Back, no identifier in two files. |
| `resume-flow.js` | jsdom. Across a reload (a second boot carrying the first one's sessionStorage): what each stateful screen SHOWS before and after - single / multi / dropdown / value box pending, on the retry (untouched and edited), finished right and wrong with the answer toggle on either side; the applets part-way and done, the s37 gate, the globe gate; the stop and the ended buttons; nothing reported twice, the item ledger, `?resetState`, the document's size. `TAGS=retry,globe` runs only those. |
| `write-guard.js` | jsdom + source. No write before the restore, a failed read closes every write, the leave save through `saveState720OnLeave` (-l) and its fallback (-k); every page's boot net, the two preloads = the loader's URLs, the Kata preconnect, lazy images, the deferred s29 clip (character-materials-02's, HARDENING §2.6). |
| `mutations.js` | Negative tests: mutations of the real source, each must make its suite fail. Restores every file. |
| `kata-probe.mjs` | A tool (character-materials-02's): `Tools/kata-rounds/live-round.mjs` plus `# net slow4g` (Slow 4G, cache off), `# expect none`, `@open <suffix>` and launch timings. Rounds in `../../kata-rounds/`. |
| `css-snapshot.js` | A tool: computed style of every element in every state, in Chrome, for a before / after diff. |
| `verify-arabic.js` | No Hebrew in the source or in any booted page (text and attributes), Arabic identity everywhere, metadata languages and ids. `HE_REPO=<Hebrew clone>` also compares the media. |
| `harness.js` | Shared jsdom boot through the REAL loader (character-materials-02's). |
| `drive.js` | The scripted learner (page handlers only). |
| `kata-patterns.json` | Kata's `correctXapiResponsesPattern` for the 35 questions, built by `docs-and-tools/patterns-by-rule.py` (24.12.2026). Refresh after a metadata re-send (`retrieve-metadata.ps1 -KeepRaw`). |
| `xapi-720-l.js`, `xapi-720-k.js` | Local stand-ins for the CDN library (sessionStorage). Browser: `?xapiLib=../_test/xapi-720-l.js` on localhost. |

## Running

jsdom 29, css-tree and puppeteer-core live OUTSIDE the OneDrive folder, in `%LOCALAPPDATA%\lomda-test-tf`
(elsewhere: `npm install jsdom@29 css-tree puppeteer-core` in an empty folder outside OneDrive).

```powershell
$env:NODE_PATH="$env:LOCALAPPDATA\lomda-test-tf\node_modules"
```

```powershell
node _test/verify-assets.js
```

```powershell
node _test/verify-metadata.js
```

```powershell
node _test/verify-report.js
```

```powershell
node _test/resume-flow.js
```

```powershell
node _test/write-guard.js
```

```powershell
node _test/mutations.js
```

```powershell
node _test/verify-arabic.js
```

A `TypeError ... activeElement` printed after a suite finishes is jsdom calling motion.js's observer on a
window the suite already closed; it is not a failure.
