'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01-02 - רכיב 5 מתוך 7 · בואו נאתגר את עצמנו · שקופיות 53-62

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 31, 40, 49,
   52, 63, 70), which name both the component and its folder.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html.
   start/end = KICKOFF.md screen map (63 screens, 0-62). */
window.PART_CONFIG = { start: 41, end: 50, next: "../methodica-ar-science-air-uses-01-06/", prev: "../methodica-ar-science-air-uses-01-04/" };

var COMPONENT_SLUG = 'methodica-ar-science-air-uses-01-05';
var COMPONENT_ID = 5;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-air-uses-01-05';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-air-uses-01-05.json?v=2026122801ar';   // ?v= = the pages' (guide §9)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-air-uses-01-05.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering), from the catalogue's own informationToBot screen maps. A component's opening belongs
   to its first item. */
var SCREEN_TO_SUBCONTENT = {
  41: ['001', 1],       // opening: 5 advanced questions
  42: ['001', 2],       // question 1
  43: ['002', 1],       // question 2
  44: ['003', 1],       // question 3
  45: ['004', 1],       // question 4 a
  46: ['004', 2],       // question 4 b - the film opens in a popup
  48: ['005', 1],       // question 5 a
  49: ['005', 2],       // question 5 b
  50: ['005', 3]        // question 5 c
};

/* engine question screen (QUESTIONS) -> [item, question key]. */
var XAPI_QMAP = {
  42: ['001', 'q1'],      // choice
  43: ['002', 'q1'],      // choice
  44: ['003', 'q1'],      // matching - two columns
  45: ['004', 'q1'],      // choice - multi-select, one attempt
  46: ['004', 'q2'],      // choice
  48: ['005', 'q1'],      // matching - one card to the jar
  49: ['005', 'q2'],      // choice
  50: ['005', 'q3']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '003': 1, '004': 1, '005': 1 };

/* the S46 explainer popup (YouTube) reports played / paused on this item */
var XAPI_POPUP_VIDEO_ITEM = '004';

var XAPI_DND = {
  44: { tokens: 'source', zones: [0, 0, 0, 1, 1] },
  48: { tokens: 'target', zones: [0] }
};

/* s41: "זמן ל-5 שאלות מתקדמות" names no pass mark: success at 60 % of the 5 questions (MOE
   2026-10-08, as temp-volume-01 04), a question = its item (004 a + b, 005 a + b + c). */
var PART_PASS = { need: 3, sets: [['001/q1'], ['002/q1'], ['003/q1'], ['004/q1', '004/q2'], ['005/q1', '005/q2', '005/q3']] };
