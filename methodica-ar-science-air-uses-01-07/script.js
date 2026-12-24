'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01-02 - רכיב 7 מתוך 7 · שאלת הערכה · שקופיות 71-76

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   The split follows the deck's own "רכיב N" marker slides (2, 31, 40, 49,
   52, 63, 70), which name both the component and its folder.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html.
   start/end = KICKOFF.md screen map (63 screens, 0-62). */
window.PART_CONFIG = { start: 57, end: 62, next: null, prev: "../methodica-ar-science-air-uses-01-06/" };

var COMPONENT_SLUG = 'methodica-ar-science-air-uses-01-07';
var COMPONENT_ID = 7;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-science-air-uses-01-07';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-science-air-uses-01-07.json?v=2026122402ar';   // ?v= = the pages' (guide §9)

/* ═══════════════════ the catalogue map (metadata/methodica-ar-science-air-uses-01-07.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never
   const/let: the shared layer reads these through typeof guards. docs-and-tools/CATALOGUE-MAP.md;
   _test/verify-metadata.js holds every entry against the catalogue. */

/* screen -> [item suffix, page within the item]. Exactly this component's built screens (global
   numbering), from the catalogue's own informationToBot screen maps. A component's opening belongs
   to its first item. */
var SCREEN_TO_SUBCONTENT = {
  57: ['001', 1],       // opening: 4 parts, 3 right
  58: ['001', 2],       // the story
  59: ['001', 3],       // part a
  60: ['001', 4],       // part b
  61: ['001', 5],       // part c
  62: ['001', 6]        // part d - סיימתי
};

/* engine question screen (QUESTIONS) -> [item, question key]. */
var XAPI_QMAP = {
  59: ['001', 'q1'],      // performance - two dropdowns, one attempt
  60: ['001', 'q2'],      // choice
  61: ['001', 'q3'],      // matching - two columns, one attempt
  62: ['001', 'q4']       // choice
};

/* the items that ask a graded question */
var XAPI_EVAL_ITEMS = { '001': 1 };

var XAPI_DND = {
  61: { tokens: 'source', zones: [0, 0, 1] }
};

/* s57: "יש בה 4 סעיפים. עליכם להצליח ב-3 לפחות." */
var PART_PASS = { need: 3, sets: [['001/q1'], ['001/q2'], ['001/q3'], ['001/q4']] };
