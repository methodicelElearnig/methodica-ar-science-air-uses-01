'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01-02 - רכיב 2 מתוך 7 · זמן תרגול · שקופיות 32-39

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 31, 40, 49,
   52, 63, 70), which name both the component and its folder.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html.
   start/end = KICKOFF.md screen map (63 screens, 0-62). */
window.PART_CONFIG = { start: 23, end: 30, next: "../methodica-ar-science-air-uses-01-03/", prev: "../methodica-ar-science-air-uses-01-01/" };

var COMPONENT_SLUG = 'methodica-ar-science-air-uses-01-02';
var COMPONENT_ID = 2;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-air-uses-01-02';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-air-uses-01-02.json?v=2026122401ar';   // ?v= = the pages' (guide §9)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-air-uses-01-02.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering), from the catalogue's own informationToBot screen maps. A component's opening belongs
   to its first item. */
var SCREEN_TO_SUBCONTENT = {
  23: ['001', 1],       // opening: 6 questions, 4 right
  24: ['001', 2],       // question 1
  25: ['002', 1],       // question 2
  26: ['003', 1],       // question 3
  27: ['004', 1],       // question 4
  28: ['005', 1],       // question 5 a
  29: ['005', 2],       // question 5 b
  30: ['006', 1]        // question 6
};

/* engine question screen (QUESTIONS) -> [item, question key]. */
var XAPI_QMAP = {
  24: ['001', 'q1'],      // choice
  25: ['002', 'q1'],      // matching - drag into the header row
  26: ['003', 'q1'],      // choice
  27: ['004', 'q1'],      // choice
  28: ['005', 'q1'],      // choice
  29: ['005', 'q2'],      // choice
  30: ['006', 'q1']       // choice - point on the picture
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '003': 1, '004': 1, '005': 1, '006': 1 };

var XAPI_DND = {
  25: { tokens: 'target', zones: [0, 1, 2] }
};

/* s23: "נענה על 6 שאלות. צריך לענות נכון על 4 שאלות לפחות" (question 5 = 005 a + b, one question).
   Below 4 the end click reports completed with success:false. */
var PART_PASS = { need: 4, sets: [['001/q1'], ['002/q1'], ['003/q1'], ['004/q1'], ['005/q1', '005/q2'], ['006/q1']] };
