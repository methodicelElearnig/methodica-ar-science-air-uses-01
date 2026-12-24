'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01-01 - רכיב 1 מתוך 7 · ללמוד משהו חדש · שקופיות 3-30

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 31, 40, 49,
   52, 63, 70), which name both the component and its folder.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html.
   start/end = KICKOFF.md screen map (63 screens, 0-62). */
window.PART_CONFIG = { start: 0, end: 22, next: "../methodica-ar-science-air-uses-01-02/", prev: null };

var COMPONENT_SLUG = 'methodica-ar-science-air-uses-01-01';
var COMPONENT_ID = 1;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-air-uses-01-01';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-air-uses-01-01.json?v=2026122402ar';   // ?v= = the pages' (guide §9)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-air-uses-01-01.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering), from the catalogue's own informationToBot screen maps. A component's opening belongs
   to its first item. */
var SCREEN_TO_SUBCONTENT = {
  0: ['001', 1],        // S0 the Naples film (YouTube)
  1: ['001', 2],        // open hypothesis (not graded)
  2: ['002', 1],        // roadmap
  3: ['002', 2],        // the live air pie
  4: ['003', 1],        // flip cards
  5: ['004', 1],        // roadmap, station 2
  6: ['004', 2],        // the three tests
  7: ['004', 3],        // lab: oxygen
  8: ['004', 4],        // lab: carbon dioxide
  9: ['004', 5],        // lab: hydrogen
  10: ['005', 1],       // the results table
  11: ['006', 1],       // roadmap, station 3
  12: ['006', 2],       // repeat the test (clip)
  13: ['006', 3],       // scratch cards
  14: ['007', 1],       // back to the cave (clip)
  15: ['007', 2],       // the three samples
  16: ['007', 3],       // what happened in the cave
  17: ['008', 1],       // altitude: open hypothesis
  18: ['008', 2],       // the climber (clip)
  19: ['009', 1],       // what we found
  20: ['010', 1],       // warm-up opening
  21: ['010', 2],       // warm-up 1
  22: ['011', 1]        // warm-up 2
};

/* engine question screen (QUESTIONS) -> [item, question key]. */
var XAPI_QMAP = {
  7: ['004', 'q1'],       // performance - three dropdowns, step order
  8: ['004', 'q2'],       // performance
  9: ['004', 'q3'],       // performance
  15: ['007', 'q1'],      // performance - three dropdowns, step order
  21: ['010', 'q1'],      // choice
  22: ['011', 'q1']       // matching - one-blank word bank
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '004': 1, '007': 1, '010': 1, '011': 1 };

/* XAPI_DND: a drag question as the catalogue reads it. Token i is index i of the catalogue pool
   named by `tokens` (the bank order is the catalogue's, asserted by verify-metadata); zone z is
   index zones[z] of the other pool. `order` = a sequencing question (the tokens in zone order). */
var XAPI_DND = {
  22: { tokens: 'target', zones: [0] }
};

/* No promise on s20 ("שתי שאלות קלילות לחימום"): success true, scaled = right / 6. */
