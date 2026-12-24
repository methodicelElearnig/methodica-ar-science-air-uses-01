'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01-02 - רכיב 3 מתוך 7 · זמן תרגול #2 · שקופיות 41-48

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 31, 40, 49,
   52, 63, 70), which name both the component and its folder.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html.
   start/end = KICKOFF.md screen map (63 screens, 0-62). */
window.PART_CONFIG = { start: 31, end: 38, next: "../methodica-ar-science-air-uses-01-04/", prev: "../methodica-ar-science-air-uses-01-02/" };

var COMPONENT_SLUG = 'methodica-ar-science-air-uses-01-03';
var COMPONENT_ID = 3;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-air-uses-01-03';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-air-uses-01-03.json?v=2026122402ar';   // ?v= = the pages' (guide §9)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-air-uses-01-03.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering), from the catalogue's own informationToBot screen maps. A component's opening belongs
   to its first item. */
var SCREEN_TO_SUBCONTENT = {
  31: ['001', 1],       // opening: 4 questions, 3 right
  32: ['001', 2],       // question 1
  33: ['002', 1],       // question 2
  34: ['003', 1],       // question 3
  35: ['004', 1],       // question 4 - XAPI_STOP
  36: ['005', 1],       // opening of the harder pair
  37: ['005', 2],       // harder 1
  38: ['006', 1]        // harder 2
};

/* engine question screen (QUESTIONS) -> [item, question key]. */
var XAPI_QMAP = {
  32: ['001', 'q1'],      // choice
  33: ['002', 'q1'],      // matching - pictures into columns
  34: ['003', 'q1'],      // matching - one blank
  35: ['004', 'q1'],      // choice
  37: ['005', 'q1'],      // matching - one card to the bag
  38: ['006', 'q1']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '003': 1, '004': 1, '005': 1, '006': 1 };

var XAPI_DND = {
  33: { tokens: 'target', zones: [0, 1, 2] },
  34: { tokens: 'target', zones: [0] },
  37: { tokens: 'target', zones: [0] }
};

/* s31: "4 שאלות ... ענו נכון על 3 שאלות ומעלה כדי להתקדם" - items 001-004. s36 then offers 2 harder
   questions (005-006): they report their own answers and never enter the component result. */
var PART_PASS = { need: 3, sets: [['001/q1'], ['002/q1'], ['003/q1'], ['004/q1']] };

/* Below 3 right, the forward click off the last basic question (35) ends the component there with
   success:false, and the harder pair is not shown (70-platform.js stopBlocks). Kata then
   recommends 02 (recommendedAfterFail). */
var XAPI_STOP = { at: 35, need: PART_PASS.need, sets: PART_PASS.sets };
