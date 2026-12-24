# Catalogue map — methodica-science-air-uses-01

Screens → Kata items → questions, as each component's `script.js` declares them (`SCREEN_TO_SUBCONTENT`,
`XAPI_QMAP`). `_test/verify-metadata.js` holds every line against `metadata/` and Kata's patterns
(`_test/kata-patterns.json`). Kata: registered as **drafts** 2026-11-29 on the owner's word (1 unit, 7 components,
31 items, 39 questions; 03 `recommendedAfterFail` → 02); retrieve with `-FailOnDrift`: 0 warnings. **Published 2026-11-29** on the owner's word, after the live rounds (all seven
read back `published`, retrieve 0 drift). One-way: the component and item ids are frozen.

Each item's screens follow the catalogue's own `informationToBot` "מפת המסכים" (the metadata was authored from
the built unit). A component's opening screen belongs to its first item. S47 has no screen: the S46 feedback
opens the explainer film in a popup.

| Comp | Screens | Item | Questions (screen → key, Kata type) |
|---|---|---|---|
| 01 | 0, 1 | 001 the Naples mystery (S1 open hypothesis, not graded) | — |
| 01 | 2, 3 | 002 what is air made of (roadmap, live pie) | — |
| 01 | 4 | 003 uses of gases (flip cards) | — |
| 01 | 5-9 | 004 the gas lab | 7 → q1, 8 → q2, 9 → q3 performance (three dropdowns each: `step[.]response`) |
| 01 | 10 | 005 the results table | — |
| 01 | 11-13 | 006 when to trust a test (roadmap, video, scratch cards) | — |
| 01 | 14-16 | 007 back to the cave | 15 → q1 performance (three dropdowns; was matching until 2026-12-22, MOE) |
| 01 | 17, 18 | 008 air at altitude (S17 open hypothesis, not graded) | — |
| 01 | 19 | 009 what we found | — |
| 01 | 20, 21 | 010 warm-up 1 | 21 → q1 choice |
| 01 | 22 | 011 warm-up 2 | 22 → q1 matching (one-blank word bank) |
| 02 | 23, 24 | 001 the air pie | 24 → q1 choice |
| 02 | 25 | 002 gas to test result | 25 → q1 matching (drag into the header row) |
| 02 | 26 | 003 two jars and an ember | 26 → q1 choice |
| 02 | 27 | 004 who founded the conclusion best | 27 → q1 choice |
| 02 | 28, 29 | 005 extinguisher in the computer lab | 28 → q1, 29 → q2 choice |
| 02 | 30 | 006 farm storage pit | 30 → q1 choice (point on the picture) |
| 03 | 31, 32 | 001 what air is made of | 32 → q1 choice |
| 03 | 33 | 002 products and gases | 33 → q1 matching (pictures into columns) |
| 03 | 34 | 003 oxygen and the campfire | 34 → q1 matching (one blank, one attempt) |
| 03 | 35 | 004 hiker at altitude | 35 → q1 choice |
| 03 | 36, 37 | 005 gas for fresh coffee | 37 → q1 matching (one card to the bag) |
| 03 | 38 | 006 argument about an unknown gas | 38 → q1 choice |
| 04 | 39, 40 | 001 strengthening a claim (notebook task) | — |
| 05 | 41, 42 | 001 ember in air and in nitrogen | 42 → q1 choice |
| 05 | 43 | 002 where to hold the splint | 43 → q1 choice |
| 05 | 44 | 003 what makes a result evidence | 44 → q1 matching (two columns, order inside free) |
| 05 | 45, 46 | 004 science or technology | 45 → q1 choice (multi-select, one attempt), 46 → q2 choice |
| 05 | 48-50 | 005 the old well, the unlabelled tank | 48 → q1 matching (one card to the jar), 49 → q2, 50 → q3 choice |
| 06 | 51-56 | 001 the snack factory (peak) | 53 → q1 choice, 54 → q2 sequencing, 55 → q3 matching (labelled slots), 56 → q4 choice |
| 07 | 57-62 | 001 the 5,000 m station (peak) | 59 → q1 performance (two dropdowns, one attempt), 60 → q2 choice, 61 → q3 matching (two regions, one attempt), 62 → q4 choice |

## Component results (`PART_PASS`, `XAPI_STOP`)

Each from the promise on the component's first screen (guide §6.4: a promised gate is enforced in code).

| Comp | Promise on screen | Result |
|---|---|---|
| 01 | — (warm-up, no gate) | success true, no score |
| 02 | s23 "נענה על 6 שאלות. צריך לענות נכון על 4 שאלות לפחות" | success = 4 of 6 right (005 a + b count as one); scaled = right / 6 |
| 03 | s31 "4 שאלות ... ענו נכון על 3 שאלות ומעלה כדי להתקדם" | success = 3 of 4 (001-004). **Stop:** below that, the forward click off s35 ends the component there (`completed`, success false) and the harder pair (s36-38) is not shown. Kata then recommends 02. The harder pair reports its answers but stays out of the result. |
| 04 | — (notebook task) | success true, no score |
| 05 | s41 "5 שאלות מתקדמות" (no pass mark) | success at 60 % of 5 (MOE 2026-10-08, as temp-volume-01 04) |
| 06 | s51 "יש בה 4 סעיפים. עליכם להצליח ב-3 לפחות." | success = 3 of 4 |
| 07 | s57, same | success = 3 of 4 |

An item's own `completed` is success true only when all its questions are right. The exception is 06 and 07, where the
one item holds the component's whole promised set: it sends the component's result (`_itemIsPartSet`, MOE 2026-12-22).

## Response shapes

- choice → the catalogue's `answers` text by option INDEX (multi-select joined `[,]` in `answers` order);
- matching → `source[.]target[,]…` in the catalogue's `correctAnswers` order (dropdowns: blank i; drag: card / slot);
- sequencing → the cards in the learner's order, joined `[,]`;
- performance → `step[.]response[,]…` in the catalogue's step order.
