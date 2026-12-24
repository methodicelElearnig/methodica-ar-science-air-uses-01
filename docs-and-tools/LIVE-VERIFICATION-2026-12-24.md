# Live verification on Kata - 2026-12-24

Package `deployments/2026-12-24` (commit `7411216`, 119 files) on `https://lomdot.education.gov.il/metodica/720/ar/science/air-uses/01/`.
The seven Arabic components are **draft** inside the Hebrew unit `methodica-science-air-uses-01`, before and after the rounds.
Played with `_test/kata-probe.mjs` (headless Chrome, a fresh launch link and a new pseudonymous learner per round) by
`_test/kata-rounds/run-rounds.mjs`. Outputs hold launch data and stay outside the repo: `../../kata-rounds/2026-12-24/`.

## Rounds - 21/21 PASS, every statement accepted (HTTP 200)

| Round | Component completed | Statements | Also checked |
|---|---|---|---|
| 01-RIGHT | true 1 | 34 | reload at s15 with the lab done |
| 01-WRONG | true 0 | 35 | no promise on the screen: success true |
| 02-RIGHT | true 1 | 25 | reload mid-way at s27 |
| 02-K | true 0.667 | 25 | on the line, 4 of 6 |
| 02-K1 | false 0.5 | 26 | one below |
| 03-RIGHT | true 1 | 22 | the harder pair answered |
| 03-K | true 0.75 | 23 | on the line, 3 of 4 |
| 03-K1 | false 0.5 | 18 | the stop at s35 |
| 03-STOP | false 0 | 19 | the stop at s35 |
| 04-RIGHT | true | 6 | no question, no score |
| 05-RIGHT | true 1 | 22 | S45 multi-select clicked in reverse order |
| 05-K | true 0.6 | 24 | on the line, 3 of 5 |
| 05-K1 | false 0.4 | 25 | one below |
| 06-RIGHT | true 1 | 10 | |
| 06-K | true 0.75 | 11 | item and component both true 0.75 (MOE Monday 13741397308) |
| 06-K1 | false 0.5 | 12 | item and component both false |
| 07-RIGHT | true 1 | 10 | |
| 07-K | true 0.75 | 10 | item and component both true 0.75 |
| 07-K1 | false 0.5 | 11 | item and component both false |
| 01-SLOW4G, 02-SLOW4G | - | 13, 8 | cache off, a wrong try, reload: same screen, same answers, nothing re-sent |

Every full round ends with the end (or stop) button shut, and a reload that lands on the same screen with nothing re-sent.
The completed results equal the Hebrew rounds of 29.11.2026. No Hebrew in any text of any page, hidden texts included.

## Answers - `check-responses.py --coverage`

129 `answered`, **75 correct answers, 75 equal to Kata's pattern**, 0 mismatch, 0 unknown id. All 35 questions were answered
correctly at least once. The 12 "not answered" and 2 "completed 0 times" rows are the two part-way Slow 4G rounds and the
two rounds that stop at s35 by design.

## MOE's checker - `Check-Unit720.ps1`, Hebrew key

1 critical, 0 high, 0 medium, 2 low, 2 to check. The critical one is the missing Arab sectors: expected, the Ministry adds
them. Low: components 06 and 07 share a title, in both languages. To check: the S45 click order, covered by 05-RIGHT here and in the Hebrew rounds.
Kata's record of the unit is the same before and after the rounds.

## Replays

- The first try of 04-RIGHT lost `xapiwrapper.min.js` to a connection reset. The CDN's IPv6 addresses reset about 40 % of
  the connections from this computer (Hebrew unit too), IPv4 none of 56. All counted rounds ran with
  `M720_HOST_RULES="MAP lomdot.education.gov.il <IPv4>"`.
- Five passed rounds were replayed by mistake with learners who had already finished: nothing was reported twice. They were
  played again with new learners, and those are the results above.

## Not verified here

- The two YouTube films: the players open, playback did not start in the automated browser. The film on s46 has Hebrew inside.
- The narrations of s52 and s58, by ear.
- A real issue report reaching the response sheet.
- Kata's routing after a fail (03 to 02): a test launch link has no platform.
