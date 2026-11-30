# Live verification on Kata — 2026-11-29

Package `deployments/2026-11-29` (commit `9039df5`, 119 files) on `https://lomdot.education.gov.il/metodica/720/science/air-uses/01/`,
Kata components **draft** during the rounds; published afterwards on the owner's word (7/7, 0 drift). Rounds with `Tools/kata-rounds/live-round.mjs` (headless Chrome, a fresh launch link and a new
pseudonymous learner `VADIM-QA-SAU01-HE<comp>-<round>-1129` per round, the unit's own `_test/drive.js` as the learner).
Round files, outputs and the check: `../kata-rounds/2026-11-29/` (next to the repo, not in it — the outputs hold launch data).

## Rounds — 18/18 PASS, every statement accepted (HTTP 200)

| Round | Component completed | Statements | Also checked |
|---|---|---|---|
| 01-RIGHT | true 1 | 34 | reload mid-way at s15 (lab done): lands on 15, nothing re-sent |
| 01-WRONG | true 0 | 35 | no promise on s20: success true |
| 02-RIGHT | true 1 | 25 | reload mid-way at s27: lands on 27, nothing re-sent |
| 02-K | true 0.667 | 25 | on the line, 4 of 6 |
| 02-K1 | false 0.5 | 26 | one below |
| 03-RIGHT | true 1 | 22 | the harder pair (005, 006) answered |
| 03-K | true 0.75 | 23 | on the line, 3 of 4 |
| 03-K1 | false 0.5 | 18 | the stop at s35 |
| 03-STOP | false 0 | 19 | the stop at s35 |
| 04-RIGHT | true | 6 | no question, no score |
| 05-RIGHT | true 1 | 22 | S45 multi-select clicked in reverse key order |
| 05-K | true 0.6 | 24 | on the line, 3 of 5 |
| 05-K1 | false 0.4 | 25 | one below |
| 06-RIGHT | true 1 | 12 | |
| 06-K1 | false 0.5 | 12 | |
| 07-RIGHT | true 1 | 10 | |
| 07-K | true 0.75 | 10 | |
| 07-K1 | false 0.5 | 11 | |

Every round ends with: the end (or stop) button disabled, a reload landing on the same screen with nothing re-sent and
the button still disabled. First state read on every fresh launch: 404 (`absent`).

## Runbook §3 — `check-responses.py --coverage`

18 rounds, 119 `answered`, **69 correct answers, 69 = Kata's `correctXapiResponsesPattern`**, 0 mismatch, 0 unknown id,
`completed` exactly once per round. The 4 "not answered" rows are 03-005/q1 and 03-006/q1 in the two stop rounds, which
end at s35 before the harder pair by design (guide §12.2: expected, not findings); the full 03 rounds answer both.

## Slow 4G (Chrome preset, cache off) — `_test/kata-probe.mjs`, 02

Answer s24, a wrong drag on s25, reload. Cold launch: library 1.4–4.6 s, first media 7.1 s (0 of 2 before the library),
cover dropped at 7.8 s on 23. Reload: first state request at 9 ms, media 0 of 4 before the library, **cover dropped at
8.7 s on screen 25** (the restore behind it), s25's three cards and its attempt back, nothing re-sent. PASS.

## MOE metadata checker — `Check-Unit720.ps1` (2026-11-29 21:53)

0 critical, 0 high, 0 medium. Low: 06 and 07 share the title "שאלת שיא" (the delivered metadata; the owner's call).
To check: S45 multi-select click order — covered by 05-RIGHT (reverse order, response = pattern).

## Not verified here

- Kata's routing after a fail (`recommendedAfterFail` 03 → 02): a test launch link has no platform.
- Multi-tab (R9) and a stale `?v=` (R8): never run in any unit.
- The issue report reaching the response sheet: needs someone with sheet access (one QA-marked report).
