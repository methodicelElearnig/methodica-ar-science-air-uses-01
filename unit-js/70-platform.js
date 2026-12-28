'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01 - platform glue: xAPI reporting + resume on the 720-core engine.

   The platform files (10-identity / 20-xapi / 40-resume / 50-loader / 90-boot, report-modal) are
   methodica-science-temp-volume-01's (2026-11-29; itself character-materials-02's), the same engine
   family. This file is the unit's own glue, written on temp-volume-01's 70-platform.js: the generic
   core (the typed answer specs, partResult, the stop, partExit, the engine-question painters) is
   that file's; re-derived for this unit:
     - every graded question is an ENGINE question (QUESTIONS), reported through XAPI_QMAP. The
       open hypotheses (S1, S17) have no Kata question and report nothing (guide §6.3c rule 8);
     - a DRAG question (10) is a Kata `matching` or `sequencing` read through XAPI_DND (script.js):
       token i = index i of the catalogue pool the bank stands in, zone z = index zones[z] of the
       other pool - indexes, so the S61 card's tooltip markup never meets a text compare
       (drag painters from character-materials-02, on this unit's Retry gate);
     - a DROPDOWN question is a Kata `performance` (the S7-9 gas lab, S15 since 22.12.26 (MOE), S59:
       the values in step order); the `matching` shape is still handed over, the catalogue's
       questionType picks one;
     - the S30 point hotspot is a `choice` whose options are the .scq-opt points in the markup;
     - the clips are muted illustrations and report nothing; the two YouTube films (S0, the S46
       popup) report played / paused on their item (the YouTube section below);
     - this unit keeps its own Retry gate (quiz-engine.js quizSetCheck / st.lastWrongSig).

   Definition-only. Seams it reads (each component's script.js):
     PART_CONFIG, SCREEN_TO_SUBCONTENT, XAPI_QMAP, XAPI_EVAL_ITEMS, XAPI_DND, PART_PASS, XAPI_STOP (03)
   Seams it provides: partExit, partResult, stopBlocks, endComponentAtStop, stopButton,
     lastScreenButton, capturePartPayload, applyResumeVars, applyResumeDom, restoreScreenUI,
     repaintScreen, applyExecutionState, onQuizAnswered, onQuizCommitted, onQuizHint,
     initQuizFieldSaves, onCustomState, ytLeave, ytPopupSrc, onExplainerOpen,
     onExplainerClose, partBoot.
   Design: Documentation/reporting-and-resume/ADDING-REPORTING-AND-RESUME.md; unit notes in
   docs-and-tools/REPORTING-RESUME.md.
   ═══════════════════════════════════════════════════════════════════ */

var PART_FIRST = (window.PART_CONFIG && typeof window.PART_CONFIG.start === 'number') ? window.PART_CONFIG.start : 0;
var PART_LAST  = (window.PART_CONFIG && typeof window.PART_CONFIG.end === 'number') ? window.PART_CONFIG.end : TOTAL_SCREENS - 1;
var PART_PREV  = (window.PART_CONFIG && window.PART_CONFIG.prev) || null;

/* The screen whose forward click ends the component: in this unit always the last one. */
function partEndScreen() { return (typeof PART_END_SCREEN === 'number') ? PART_END_SCREEN : PART_LAST; }

/* No field ids to watch - initQuizFieldSaves() covers picking instead (40-resume.js O-2 hook). */
var RESUME_INPUT_IDS = [];
var RESUME_TEXT_IDS  = [];

function _pq(n) { return QUESTIONS.find(function (x) { return x.screen === n; }) || null; }
/* An ENGINE question screen: a QUESTIONS entry the engine built markup for (not `custom`). */
function _eq(n) { var q = _pq(n); return (q && !q.custom && document.getElementById('q' + n)) ? q : null; }
function _partQuestions() { return QUESTIONS.filter(function (q) { return inPart(q.screen) && quizState[q.screen]; }); }
function _qmap(n) { return (typeof XAPI_QMAP !== 'undefined' && XAPI_QMAP[n]) || null; }

/* Every '<item>/<qKey>' this component answers; with scoredOnly, only the graded items' questions. */
function _partQKeys(scoredOnly) {
  var out = [], map = (typeof XAPI_QMAP !== 'undefined') ? XAPI_QMAP : {};
  Object.keys(map).forEach(function (s) {
    var key = map[s][0] + '/' + map[s][1];
    if (scoredOnly && !_xapiIsEval(map[s][0])) return;
    if (out.indexOf(key) === -1) out.push(key);
  });
  return out;
}

/* ═══════════════════ Reporting call sites ═══════════════════ */

/* the options of a choice question: q.options, or - the S30 point hotspot (options: []) - the
   .scq-opt points its content puts on the picture, in markup order */
function _options(q) {
  if (q.options && q.options.length) return q.options;
  var sec = document.getElementById('q' + q.screen);
  return sec ? Array.prototype.slice.call(sec.querySelectorAll('.scq-opt')).map(function (o) { return { id: o.dataset.id }; }) : [];
}
function _optIndex(q, id) {
  var opts = _options(q);
  for (var i = 0; i < opts.length; i++) if (opts[i].id === id) return i;
  return -1;
}
function _dnd(n) { return (typeof XAPI_DND !== 'undefined' && XAPI_DND[n]) || null; }

/* The typed spec xapiResponse() takes (20-xapi.js) - never a string joined here. A choice is an
   INDEX into the catalogue's answers (the option order is the catalogue's, asserted by
   _test/verify-metadata.js); a drag hands over indexes through XAPI_DND; a dropdown hands over
   both `pairs` (matching: blank i = answers.source[i], its value a target text) and `steps`
   (performance: the values in step order). The catalogue's questionType decides which is read. */
function quizAnswerSpec(q, st) {
  try {
    if (q.type === 'single') return { choices: st.selected ? [_optIndex(q, st.selected)] : [] };
    if (q.type === 'multi') return { choices: (st.selectedSet || []).map(function (id) { return _optIndex(q, id); }) };
    if (q.type === 'dropdown') {
      var vals = st.selectedSet || [];
      return { pairs: vals.map(function (v, i) { return { source: i, target: v }; })
                          .filter(function (p) { return !!p.target; }),
               steps: vals.slice() };
    }
    if (q.type === 'dnd') {
      var d = _dnd(q.screen) || {}, drops = st.drops || {}, pairs = [], order = [];
      q.zones.forEach(function (_, z) {
        var t = drops[z];
        if (t === undefined) return;
        order.push(Number(t));
        if (!d.zones) return;
        var other = d.zones[z];
        pairs.push(d.tokens === 'source' ? { source: Number(t), target: other } : { source: other, target: Number(t) });
      });
      return { pairs: pairs, order: order };
    }
    return { text: JSON.stringify(st.selectedSet || st.selected || '') };
  } catch (e) { console.error('[xAPI] answer spec', q && q.screen, e); return { text: '' }; }
}

/* quizCheck(), after the verdict and BEFORE any marking, on every submit. isLast = correct ||
   attempts exhausted; the Retry gate makes attempt 2 a real second attempt. A question without
   an XAPI_QMAP entry (an applet reading) reports nothing. */
function onQuizAnswered(screen, q, st, correct) {
  var m = _qmap(screen);
  if (!m) return;
  var isLast = correct || st.attempts >= q.maxAttempts;
  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));
}
/* quizCheck()'s tail, after the last commitment on every path (§8.3, D-13). */
function onQuizCommitted(screen) { flushResumeSave(); }
/* quizOpenHint(), after its done-guard: reported once per question (the hints ledger). */
function onQuizHint(screen) {
  var m = _qmap(screen);
  if (m) xapiRequestedHint(m[0], m[1]);
}

/* An explicit result for every graded item's 'completed' (xapiItemResult, 20-xapi.js), from
   XAPI_Q_RESULTS: success = all its questions right, scaled = right / count - except an item that
   IS its component's whole promised set (06 and 07: one item, PART_PASS "3 of 4"), whose result is
   the gate's, the same as the component's (MOE Monday 13741397308, 22.12.26; the rule of
   materials-uses-01, materials-climate-01 and proportion-01). */
function _itemIsPartSet(item) {
  var pass = (typeof PART_PASS !== 'undefined') ? PART_PASS : null;
  if (!pass || !pass.sets) return false;
  var setKeys = [].concat.apply([], pass.sets);
  var own = _partQKeys(true).filter(function (k) { return k.split('/')[0] === item; });
  return own.length > 0 && setKeys.length === own.length &&
         setKeys.every(function (k) { return own.indexOf(k) !== -1; });
}
var XAPI_ITEM_RESULT = {};
Object.keys((typeof XAPI_EVAL_ITEMS !== 'undefined') ? XAPI_EVAL_ITEMS : {}).forEach(function (item) {
  XAPI_ITEM_RESULT[item] = function () {
    if (_itemIsPartSet(item)) return partResult();
    var keys = _partQKeys(true).filter(function (k) { return k.split('/')[0] === item; });
    var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
    return { success: keys.length > 0 && n === keys.length, score: { scaled: keys.length ? n / keys.length : 0 } };
  };
});

/* ═══════════════════ The end of the component ═══════════════════ */

/* The button whose click ends this component: the last question's own button (01: q22, 02: q30,
   03: q38, 05: q50, 06: q56 / 07: q62 סיימתי) or the end screen's continue (04: s40 המשך). */
function lastScreenButton() {
  var e = partEndScreen();
  if (_eq(e)) return document.getElementById('q' + e + '-check');
  return document.getElementById('s' + e + '-continue') ||
         document.querySelector('.screen[data-screen="' + e + '"] .btn-continue');
}

/* The component result, from XAPI_Q_RESULTS (the same truth the 'answered' statements carried).
   Unanswered questions count as not correct.
   • PART_PASS (the first screen promises "K of N": 02 = 4 of 6, 03 = 3 of 4, 06 / 07 = 3 of 4;
     05 names none: 60 % of its 5 = 3, MOE 2026-10-08): success = passed >= need, scaled = passed / N.
     A set is one promised question; it passes when every catalogue question in it is right
     (02's fifth question is 005/q1 + q2).
   • no promise: 01 = success true, scaled = right / its 6 questions; 04 (no question) = success
     true, no score. */
function _setsPassed(sets) {
  return sets.filter(function (set) {
    return set.every(function (k) { return XAPI_Q_RESULTS[k] === true; });
  }).length;
}
function partResult() {
  var pass = (typeof PART_PASS !== 'undefined') ? PART_PASS : null;
  if (pass && pass.sets) {
    var passed = _setsPassed(pass.sets);
    return { success: passed >= pass.need, score: { scaled: passed / pass.sets.length } };
  }
  var keys = _partQKeys(true);
  if (!keys.length) return { success: true };
  var n = keys.filter(function (k) { return !!XAPI_Q_RESULTS[k]; }).length;
  var scaled = n / keys.length;
  var share = (typeof XAPI_PART_PASS === 'number') ? XAPI_PART_PASS : null;
  return { success: share === null ? true : scaled >= share, score: { scaled: scaled } };
}

/* ── A mid-component stop (XAPI_STOP; only 03 declares one, at 35) ──
   s31 promises "4 שאלות ... ענו נכון על 3 שאלות ומעלה כדי להתקדם". Below that, the forward click off
   the last of them ends the component there ('completed', success:false) and the harder questions
   (c03b, s36-38) are not shown. FAILS OPEN: every question of every set must have a recorded
   result before the verdict counts. */
function _stop() { return (typeof XAPI_STOP !== 'undefined' && XAPI_STOP) ? XAPI_STOP : null; }
function _stopFailed() {
  var s = _stop();
  if (!s || !s.sets) return false;
  var complete = s.sets.every(function (set) {
    return set.every(function (k) { return typeof XAPI_Q_RESULTS[k] === 'boolean'; });
  });
  if (!complete) return false;
  return _setsPassed(s.sets) < s.need;
}
function stopBlocks(n) { var s = _stop(); return !!s && n === s.at && inPart(n) && _stopFailed(); }
function stopButton() { var s = _stop(); return s ? document.getElementById('q' + s.at + '-check') : null; }

/* End the component HERE, on the stop screen. Idempotent (ledger-guarded); navigates nowhere. */
function endComponentAtStop() {
  var res = partResult();
  try { xapiEndComponent(res, stopButton()); } catch (e) { console.error('[xAPI] end at stop', e); }
  try { setUnitResult(partResultKey(), 'fail'); } catch (e) { console.error('[resume] result', e); }
  flushResumeSave();
}

function partResultKey() { return 'methodica_ar_science_air_uses_01_c' + currentPartSlug().slice(-2) + '_result'; }

/* engine.js goTo() calls this instead of hopping when n leaves [PART_FIRST, PART_LAST].
   Forward off the end screen = the learner's last click: report the component, disable the button,
   record the verdict, flush - and navigate NOWHERE (the platform owns routing, §8.12). Only a
   DEV_NAV walkthrough (?dev=1 without ?registration) goes on to the next component. */
function partExit(dir, n) {
  if (_restoring) return;
  if (dir < 0) {
    if (DEV_NAV) goToPrevPart();
    return;
  }
  var e = partEndScreen();
  if (currentScreen !== e) return;
  /* an engine question on the end screen must be answered */
  if (_eq(e) && !(quizState[e] && quizState[e].done)) return;
  var res = partResult();
  try { xapiEndComponent(res, lastScreenButton()); } catch (err) { console.error('[xAPI] end component', err); }
  try { setUnitResult(partResultKey(), res.success ? 'pass' : 'fail'); } catch (err) { console.error('[resume] result', err); }
  flushResumeSave();
  if (DEV_NAV && window.PART_CONFIG && window.PART_CONFIG.next) goToNextPart();
}

/* The keyboard is engine.js navArrow (QA 10.11.26): an arrow presses the screen's own forward / back
   control, never past an unanswered question or a locked gate; under DEV_NAV the raw walk. */

/* ═══════════════════ Resume hooks ═══════════════════
   RESUME_ENABLED decides (10-identity.js). One state document per component (40-resume.js v6):
   where the learner is, the verdicts, every engine question's state (submitted AND pending, §8.8
   rule 4), and the unit's own screen state (AU_CUSTOM, unit.js), restored before the screen
   repaints. */

/* What an engine question needs to come back. lastWrongSig is this unit's Retry gate (it also
   carries the submitted wrong answer, which the pending painter reads back); tgl is the side of the
   answer toggle that shows; dndHintDone = the drag gesture was already shown. retryOk / retryVals /
   dndOk are NOT stored: the painters re-derive them through the engine's own markers. */
var RESUME_Q_FIELDS = ['attempts', 'done', 'wasCorrect', 'hintUsed', 'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops', 'dndHintDone'];

function _copy(o) { return JSON.parse(JSON.stringify(o == null ? null : o)); }
function _pick(src, fields) {
  var o = {};
  fields.forEach(function (k) {
    if (src[k] === undefined) return;
    o[k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
  });
  return o;
}

/* This component's payload. */
function capturePartPayload() {
  var qs = {};
  _partQuestions().forEach(function (q) { qs[q.screen] = _pick(quizState[q.screen], RESUME_Q_FIELDS); });
  var p = { currentScreen: currentScreen, qResults: _copy(XAPI_Q_RESULTS), q: qs };
  if (typeof auCaptureCustom === 'function') {
    try { var c = auCaptureCustom(); if (c && Object.keys(c).length) p.au = c; } catch (e) { console.error('[resume] capture custom', e); }
  }
  return p;
}

/* Refill an object in place - other files hold the reference. */
function _refill(target, src) {
  Object.keys(target).forEach(function (k) { delete target[k]; });
  Object.keys(src || {}).forEach(function (k) { target[k] = src[k]; });
}

/* Restores the variables. Idempotent - applyExecutionState runs it twice. Runs BEFORE goTo, so
   the entry hooks (auEnter) already find the restored state. */
function applyResumeVars(st) {
  if (!st) return;
  if (st.qResults && typeof st.qResults === 'object') {
    _refill(XAPI_Q_RESULTS, {});
    Object.keys(st.qResults).forEach(function (k) { XAPI_Q_RESULTS[k] = !!st.qResults[k]; });
  }
  var qs = st.q || {};
  Object.keys(qs).forEach(function (key) {
    var n = Number(key), q = _pq(n);
    if (!q || !inPart(q.screen) || !quizState[n]) return;
    var src = qs[key] || {};
    RESUME_Q_FIELDS.forEach(function (k) {
      if (src[k] === undefined) return;
      quizState[n][k] = (src[k] && typeof src[k] === 'object') ? _copy(src[k]) : src[k];
    });
  });
  if (st.au && typeof auApplyCustom === 'function') {
    try { auApplyCustom(st.au); } catch (e) { console.error('[resume] apply custom', e); }
  }
}

/* Nothing here lives only in the DOM once the painters have run. */
function applyResumeDom(st) { /* intentionally empty - see restoreScreenUI */ }

/* The dispatch - a branch for every stateful screen type (§8.8 rule 11). Every painter repaints
   from state, never resets it, never reports, is idempotent and safe on a clean screen. */
function restoreScreenUI(n) {
  if (!inPart(n)) return;
  if (typeof auRestoreCustom === 'function') {
    try { auRestoreCustom(n); } catch (e) { console.error('[resume] custom painter', n, e); }
  }
  var q = _eq(n);
  if (q) paintQuestion(n, q);
}

/* ── this unit's own screen state (unit.js), per component ──
     hyp    S1 / S17 open hypotheses: the text and whether S1's סיימתי was pressed (auHyp; the
            gate of S1's המשך) - also kept in localStorage by unit.js, as before
     pie    S3: the slices already opened (auPieSt.seen; the gate of המשך)
     flip   S4: the cards already flipped (auFlipSt.flipped; the gate)
     sc     S13: the scratch cards already revealed (AU_SC.revealed; the gate)
     lab    S7-9: the tests already run and the liquid in the jar (auLabSt; the table cells open
            per test)
     v46    S46: the explainer film was watched to its end (auV46Seen; the gate of המשך)
   Transient by design: the staged entrances (p3Seen), S16's page, the narration, the hints shown. */
function auCaptureCustom() {
  var o = {};
  var hyp = {};
  [1, 17].forEach(function (n) {
    if (inPart(n) && auHyp[n]) hyp[n] = { text: auHyp[n].text != null ? String(auHyp[n].text) : '', done: !!auHyp[n].done };
  });
  if (Object.keys(hyp).length) o.hyp = hyp;
  if (inPart(3) && Object.keys(auPieSt.seen).length) o.pie = Object.keys(auPieSt.seen);
  if (inPart(4) && Object.keys(auFlipSt.flipped).length) o.flip = Object.keys(auFlipSt.flipped).map(Number);
  if (inPart(13) && AU_SC.revealed.some(Boolean)) o.sc = AU_SC.revealed.slice();
  var lab = {};
  [7, 8, 9].forEach(function (n) {
    var st = auLabSt[n];
    if (!inPart(n) || !st || !Object.keys(st.tested).length) return;
    lab[n] = { tested: Object.keys(st.tested).filter(function (k) { return st.tested[k]; }), liquid: st.liquid || null };
  });
  if (Object.keys(lab).length) o.lab = lab;
  if (inPart(46) && auV46Seen) o.v46 = true;
  return o;
}
function auApplyCustom(c) {
  if (!c || typeof c !== 'object') return;
  if (c.hyp && typeof c.hyp === 'object') Object.keys(c.hyp).forEach(function (k) {
    var n = Number(k), h = c.hyp[k] || {};
    if (!inPart(n)) return;
    auHyp[n] = { text: typeof h.text === 'string' ? h.text : '', done: !!h.done };
  });
  if (Array.isArray(c.pie) && inPart(3)) c.pie.forEach(function (id) { auPieSt.seen[id] = true; });
  if (Array.isArray(c.flip) && inPart(4)) c.flip.forEach(function (i) { auFlipSt.flipped[Number(i)] = true; });
  if (Array.isArray(c.sc) && inPart(13)) c.sc.forEach(function (v, i) { if (v && i < AU_SC.revealed.length) AU_SC.revealed[i] = true; });
  if (c.lab && typeof c.lab === 'object') Object.keys(c.lab).forEach(function (k) {
    var n = Number(k), src = c.lab[k] || {};
    if (!inPart(n)) return;
    var st = auLab(n);
    (src.tested || []).forEach(function (t) { if (AU_COL[t] !== undefined) st.tested[t] = true; });
    if (src.liquid) st.liquid = src.liquid;
    st.busy = false;
  });
  if (c.v46 && inPart(46)) auV46Seen = true;
}
/* The painters for what the screens' own entry (auEnter) does not draw from state. */
function auRestoreCustom(n) {
  if (n === 1 || n === 17) auHookEnter(n);
  else if (n === 4) auFlipGate();
  else if (n === 13) {
    document.querySelectorAll('#s13 .au-scratch').forEach(function (card) {
      if (!AU_SC.revealed[Number(card.dataset.index)]) return;
      var cv = card.querySelector('.au-scratch-cover');
      if (cv) { var x = cv.getContext && cv.getContext('2d'); if (x) { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.restore(); } }
      card.classList.remove('is-scratching');
      card.classList.add('is-revealed');
      card.setAttribute('aria-expanded', 'true');
    });
    var c13 = document.getElementById('s13-continue');
    if (c13) c13.disabled = !AU_SC.revealed.every(Boolean);
  } else if (n >= 7 && n <= 9 && document.getElementById('q' + n)) auLabLock(n);
  else if (n === 46) auV46Sync();
}

/* ── engine questions: single, multi, dropdown, dnd (the four types of this unit) ── */
function _hintBtn(n) { return document.getElementById('q' + n + '-hint'); }
function _retryTitle(q, partial) {
  return q.fb ? { title: partial ? (q.fb.retryPartial || FB_PARTIAL_RETRY) : q.fb.retry, body: '' } : null;
}
/* the answer the last wrong check was given: [selected, selectedSet, drops, tailValue] (quizAnswerSig) */
function _lastWrong(st) {
  try { var a = JSON.parse(st.lastWrongSig); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function _viInputs(n) { return Array.prototype.slice.call(document.querySelectorAll('#q' + n + ' .vi-input')); }
function _ddSelects(n) { return Array.prototype.slice.call(document.querySelectorAll('#q' + n + ' .dd-select')); }
function _clearSlot(inp) {
  inp.classList.remove('wrong', 'correct', 'mark-ok', 'mark-bad');
  var slot = inp.parentNode;
  if (slot && slot.classList && slot.classList.contains('vi-slot')) delete slot.dataset.mark;
}

/* Put the learner's own answer back on the screen with no verdict marks: the state every marker
   of the engine starts from. A value box's `disabled` is left to the applet gate / the marker. */
function _paintAnswer(n, q, st) {
  var sec = document.getElementById('q' + n);
  sec.classList.remove('is-solved');
  var vals = st.selectedSet || [];
  if (q.type === 'single' || q.type === 'multi') {
    var picked = q.type === 'multi' ? vals : (st.selected ? [st.selected] : []);
    sec.querySelectorAll('.scq-opt').forEach(function (o) {
      o.classList.remove('selected', 'correct', 'wrong', 'locked');
      var on = picked.indexOf(o.dataset.id) !== -1;
      if (on) o.classList.add('selected');
      o.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  } else if (q.type === 'dropdown') {
    _ddSelects(n).forEach(function (s, i) {
      s.value = vals[i] || '';
      if (!vals[i]) s.selectedIndex = 0;
      s.classList.remove('wrong', 'correct');
      s.disabled = false;
    });
    try { quizFitSelects(n); } catch (e) {}
  } else if (q.type === 'dnd') {
    st.heldToken = null;
    q.zones.forEach(function (_, i) {
      var box = document.getElementById('q' + n + '-zone-' + i);
      if (box) box.classList.remove('mark-ok', 'mark-bad');
    });
    sec.querySelectorAll('.dnd-bank .dnd-token').forEach(function (t) { t.disabled = false; });
    quizDndRender(n, q);
  } else if (q.type === 'value-input') {
    _viInputs(n).forEach(function (inp, i) { inp.value = vals[i] || ''; _clearSlot(inp); });
  }
}
function _hasAnswer(q, st) {
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length > 0;
  return (st.selectedSet || []).some(function (v) { return !!v; });
}
/* what live play requires before צדקתי? opens (quizSelect / quizDropdownChange / quizInputChange) */
function _answerReady(q, st) {
  var vals = st.selectedSet || [];
  if (q.type === 'single') return !!st.selected;
  if (q.type === 'multi') return vals.length > 0;
  if (q.type === 'dnd') return Object.keys(st.drops || {}).length >= (q.minDrops || q.zones.length);
  if (q.type === 'value-input' && q.allowEmpty) return vals.some(function (v) { return !!v; });
  var need = q.type === 'dropdown' ? q.blanks.length : _viInputs(q.screen).length;
  return vals.length >= need && !vals.some(function (v) { return !v; });
}

/* The finished look: exactly what quizCheck's correct / final-wrong branches leave, in their
   order. `partial` is read BEFORE quizMarkOutcome, as quizCheck does. */
function _paintDone(n, q, st) {
  var hb = _hintBtn(n);
  if (hb) hb.style.display = 'none';
  if (st.wasCorrect) {
    quizMarkOutcome(n, q, true);
    quizShowFeedback(n, 'correct', q.fb && q.fb.correct);
  } else {
    var partial = quizIsPartial(q, st);
    quizMarkOutcome(n, q, false);
    var fb = q.fb ? Object.assign({}, q.fb.wrong) : null;
    if (fb && partial) fb.title = q.fb.finalPartial || FB_PARTIAL_FINAL;
    quizShowFeedback(n, 'wrong', fb);
    if (q.type === 'value-input' || q.type === 'dnd' || (q.type === 'dropdown' && q.answerToggle !== false)) quizAnswerToggleAdd(n, q);
    /* §8.10 - the toggle opens on the solution, exactly as live; "my answer" is re-applied by
       pressing it once (st.tgl is kept by initQuizFieldSaves' click listener) */
    var tb = document.querySelector('#q' + n + '-feedbox .fb-answer-toggle');
    if (st.tgl === 'answer' && tb) { tb.click(); st.tgl = 'answer'; }
  }
  quizFinish(n);   // stepper, locked options, the finished button; st.done is already true
}

/* The first-wrong look, or a plain pending answer. Each type keeps what live play keeps: the ✓ on
   what was right and is unchanged, the ✗ and the retry line only while nothing changed. */
function _paintPending(n, q, st) {
  var sec = document.getElementById('q' + n);
  var check = document.getElementById('q' + n + '-check');
  if (check) navLabel(check, 'هل إجابتي صحيحة؟');
  quizHideFeedback(n);
  var untouched = false;
  if (st.attempts > 0) {
    var hb = _hintBtn(n);
    if (hb && q.hintPolicy === 'after-wrong') hb.style.visibility = 'visible';
    if (st.lastWrongSig) {
      var lw = _lastWrong(st), lwSel = lw[0], lwSet = Array.isArray(lw[1]) ? lw[1] : [];
      if (q.type === 'single') {
        /* the retry took the wrong pick off: untouched while nothing is picked */
        if (!st.selected) {
          var w = lwSel ? sec.querySelector('.scq-opt[data-id="' + lwSel + '"]') : null;
          if (w) w.classList.add('wrong');
          quizShowFeedback(n, 'wrong', _retryTitle(q, false));
          untouched = true;
        }
      } else if (q.type === 'multi') {
        var picked = st.selectedSet || [];
        var kept = lwSet.filter(function (id) { return (q.correctSet || []).indexOf(id) !== -1; });
        kept.forEach(function (id) {
          if (picked.indexOf(id) === -1) return;
          var k = sec.querySelector('.scq-opt[data-id="' + id + '"]');
          if (k) k.classList.add('correct');
        });
        untouched = kept.length === picked.length && kept.every(function (id) { return picked.indexOf(id) !== -1; });
        if (untouched) {
          lwSet.forEach(function (id) {
            if (kept.indexOf(id) !== -1) return;
            var o = sec.querySelector('.scq-opt[data-id="' + id + '"]');
            if (o) o.classList.add('wrong');
          });
          quizShowFeedback(n, 'wrong', _retryTitle(q, kept.length > 0));
        }
      } else if (q.type === 'dnd') {
        /* live, every card stays after a wrong check (✓ locked, ✗ in place) until the learner
           touches one (quiz-engine.js quizMarkRetry, client 11.11.26) */
        if (quizAnswerSig(st) === st.lastWrongSig) {
          quizMarkRetry(n, q);
          quizShowFeedback(n, 'wrong', _retryTitle(q, quizIsPartial(q, st)));
          untouched = true;
        } else {
          /* edited since: live, the first touch takes every ✗ off (quizDndClearBad), the ✓ boxes and
             the retry line stay */
          var lwDrops = (lw[2] && typeof lw[2] === 'object') ? lw[2] : {};
          var wasOk = quizDndVerdicts(q, { drops: lwDrops });
          q.zones.forEach(function (_, i) {
            var box = document.getElementById('q' + n + '-zone-' + i);
            if (box) { box.classList.toggle('mark-ok', !!wasOk[i] && lwDrops[i] !== undefined); box.classList.remove('mark-bad'); }
          });
          quizShowFeedback(n, 'wrong', _retryTitle(q, wasOk.some(function (v, i) { return v && lwDrops[i] !== undefined; })));
        }
      } else if (q.type === 'dropdown' || q.type === 'value-input') {
        if (quizAnswerSig(st) === st.lastWrongSig) {
          /* still the submitted answer: the retry marks and line, through the engine's own marker
             (it also sets retryOk / retryVals for the next edit) */
          var partial = quizIsPartial(q, st);
          quizMarkRetry(n, q);
          quizShowFeedback(n, 'wrong', _retryTitle(q, partial));
          untouched = true;
        } else if (q.type === 'dropdown') {
          st.retryVals = lwSet.slice();
          st.retryOk = lwSet.map(function (v, i) { return !!q.blanks[i] && v === q.blanks[i].correct; });
          _ddSelects(n).forEach(function (s, i) { s.classList.toggle('correct', !!st.retryOk[i] && s.value === st.retryVals[i]); });
        } else {
          st.retryVals = lwSet.slice();
          st.retryOk = quizSlotVerdicts(q, { selectedSet: lwSet }).slotOk.slice();
          _viInputs(n).forEach(function (inp, i) { if (st.retryOk[i] && inp.value === st.retryVals[i]) quizPaintSlot(inp, true); });
        }
      }
    }
  }
  /* live, the check stays shut after a retry "until a new selection"; quizSetCheck adds the
     Retry gate (the same answer as the last wrong one) */
  quizSetCheck(n, untouched || !_answerReady(q, st));
}

function paintQuestion(n, q) {
  var st = quizState[n];
  if (!st || !document.getElementById('q' + n)) return;
  if (!st.done && !st.attempts && !_hasAnswer(q, st)) return;      // clean screen - leave untouched
  _paintAnswer(n, q, st);
  if (st.done) _paintDone(n, q, st);
  else _paintPending(n, q, st);
  try { quizStepperUpdate(n); } catch (e) {}
  if (st.dndHintDone) { var h = document.querySelector('#q' + n + ' .drag-hint'); if (h) h.classList.add('hidden'); }
}

/* Every navigation repaints the target screen from state (engine.js goTo, after
   resetScreenState). Skipped while restoring - applyExecutionState paints explicitly. */
function repaintScreen(n) {
  if (_restoring) return;
  beginRepaint();
  try {
    restoreScreenUI(n);
    restoreEndedButton();
  } catch (e) { console.error('[resume] repaintScreen', e); }
  finally { endRepaint(); }
}

/* Replay a saved payload onto this component (character-materials-02's). */
function applyExecutionState(st, screenOverride) {
  if (!st) return;
  _restoring = true;
  var _origSend = window.sendStatement720;
  window.sendStatement720 = function () {};
  var _inRange = function (v) {
    return typeof v === 'number' && v >= PART_FIRST && v <= PART_LAST &&
      !!document.querySelector('.screen[data-screen="' + v + '"]');
  };
  try {
    applyResumeVars(st);
    var _n = _inRange(screenOverride) ? screenOverride
           : (_inRange(st.currentScreen) ? st.currentScreen : PART_FIRST);
    goTo(_n);
    applyResumeVars(st);
    applyResumeDom(st);
    restoreScreenUI(currentScreen);
    restoreEndedButton();
  } catch (e) {
    console.error('[resume] apply', e);
  } finally {
    window.sendStatement720 = _origSend;
    _restoring = false;
  }
  try { xapiSeedAnsweredFromResume(); } catch (e) {}
  xapiCurrentItem = null;
}

/* Pending answers are saved as they are made (O-2): a pick, a drop or a typed value arms the
   debounced save. Bubble phase on document, so the element's own handler has already updated its
   state. */
function initQuizFieldSaves() {
  var arm = function (e) {
    var t = e && e.target;
    if (t && t.closest && t.closest('.quiz-screen, .screen')) scheduleResumeSave();
  };
  document.addEventListener('input', arm);
  document.addEventListener('change', arm);
  document.addEventListener('click', function (e) {
    var t = e && e.target, tg = t && t.closest ? t.closest('.fb-answer-toggle') : null;
    if (tg && !resumeIsPainting()) {
      var sec = tg.closest('.quiz-screen');
      var st = sec ? quizState[Number(sec.dataset.screen)] : null;
      if (st) st.tgl = tg.dataset.mode;
    }
    arm(e);
  });
  document.addEventListener('pointerup', arm);
}
function onCustomState() { scheduleResumeSave(); }

/* ═══════════════════ YouTube: played / paused (MOE, 27.12.26) ═══════════════════
   Ported from methodica-ar-math-intro-func-03 (guide §6.9.1-2), the same engine family.
   S0 (component 01, item 001): the iframe is in the markup with a fixed youtube-nocookie URL,
   enablejsapi=1 and data-yt-item="001". ytApplyOrigin adds origin=location.ORIGIN only (never
   location.href: the launch URL carries the reporting token). ytWirePlayers attaches YT.Player to the
   FINISHED element with no videoId / playerVars, so the API never rebuilds it or appends `forigin`.
   unit.js auYtStop stops it on leaving the screen (ytLeave closes an open 'played' first).
   S46 (component 05, item XAPI_POPUP_VIDEO_ITEM = '004'): the explainer popup. unit.js sets its src
   on open; onExplainerOpen attaches the player; onExplainerClose closes an open 'played' and swaps in
   a clean iframe, so every opening gets a fresh player. The watch gate (auV46*) stays in unit.js. */
var YT_API_SRC = 'https://www.youtube.com/iframe_api';
function _ytOrigin() {
  return /^https?:$/.test(window.location.protocol) ? 'origin=' + encodeURIComponent(window.location.origin) : '';
}
function _ytWire(f, item) {
  if (f.__ytPlayer || !window.YT || !YT.Player) return;
  var title = f.getAttribute('title');
  try {
    f.__ytPlayer = new YT.Player(f, { events: {
      onReady: function () { try { if (title) f.setAttribute('title', title); } catch (_) {} },
      onStateChange: function (e) {
        try { xapiYouTubeState(e, item); } catch (_) {}
        try { if (title && f.getAttribute('title') !== title) f.setAttribute('title', title); } catch (_) {}
      } } });
  } catch (e) { console.error('[youtube] attach', e); }
}
/* Load the IFrame API once; run cb when it is ready (at once if it already is). */
function _ytApi(cb) {
  if (window.YT && YT.Player) { cb(); return; }
  var prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = function () {
    if (typeof prev === 'function') { try { prev(); } catch (e) {} }
    cb();
  };
  if (!document.querySelector('script[src="' + YT_API_SRC + '"]')) {
    var s = document.createElement('script');
    s.src = YT_API_SRC;
    s.onerror = function () { console.warn('[youtube] iframe API unavailable - the video plays, not reported'); };
    document.head.appendChild(s);
  }
}
function ytWirePlayers() {
  var frames = document.querySelectorAll('iframe[data-yt-item]');
  /* component 05: the API is fetched at boot, so S46's popup player is wired before its frame loads */
  if (!frames.length && !_popupItem()) return;
  _ytApi(function () { frames.forEach(function (f) { _ytWire(f, f.getAttribute('data-yt-item')); }); });
}
/* Stop a WIRED player on leaving its screen. */
function ytLeave(f) {
  var p = f && f.__ytPlayer;
  if (!p) return false;
  if (typeof p.stopVideo !== 'function') {
    try {
      if (f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), 'https://www.youtube-nocookie.com');
    } catch (e) {}
    return true;
  }
  try {
    if (p.__xapiPlaying && window.YT && YT.PlayerState) xapiYouTubeState({ target: p, data: YT.PlayerState.PAUSED }, f.getAttribute('data-yt-item'));
    p.__xapiPlaying = false;
    p.stopVideo();
  } catch (e) { console.error('[youtube] leave', e); }
  return true;
}
function ytApplyOrigin() {
  var o = _ytOrigin();
  if (!o) return;   // file:// has origin "null" - YouTube rejects it
  document.querySelectorAll('iframe[data-yt-item]').forEach(function (f) {
    var s = f.getAttribute('src');
    if (!s || /[?&]origin=/.test(s) || !/youtube-nocookie\.com\/embed\//.test(s)) return;
    f.setAttribute('src', s + (s.indexOf('?') < 0 ? '?' : '&') + o);
  });
}

/* the popup's URL (unit.js AU_VIDEO_SRC) with the API parameters - only where it is reported */
function _popupItem() { return (typeof XAPI_POPUP_VIDEO_ITEM !== 'undefined' && XAPI_POPUP_VIDEO_ITEM) || null; }
function ytPopupSrc(src) {
  var o = _ytOrigin();   /* AU_VIDEO_SRC already carries enablejsapi=1 */
  if (!_popupItem() || !src || !o || /[?&]origin=/.test(src)) return src;
  return src + (src.indexOf('?') < 0 ? '?' : '&') + o;
}
function onExplainerOpen(f) {
  var item = _popupItem();
  if (!item || !f) return;
  f.setAttribute('data-yt-popup', item);
  _ytApi(function () { if (f.isConnected && f.getAttribute('src')) _ytWire(f, item); });
}
function onExplainerClose(f) {
  if (!f || !f.__ytPlayer) return;
  var p = f.__ytPlayer, item = f.getAttribute('data-yt-popup');
  try {
    if (p.__xapiPlaying && window.YT && YT.PlayerState) xapiYouTubeState({ target: p, data: YT.PlayerState.PAUSED }, item);
    p.__xapiPlaying = false;
  } catch (e) { console.error('[youtube] popup close', e); }
  /* a clean element for the next opening; unit.js then clears the old one's src (it is detached) */
  try {
    var fresh = document.createElement('iframe');
    ['id', 'title', 'allowfullscreen', 'allow', 'referrerpolicy', 'class'].forEach(function (a) {
      if (f.hasAttribute(a)) fresh.setAttribute(a, f.getAttribute(a));
    });
    if (f.parentNode) f.parentNode.replaceChild(fresh, f);
  } catch (e) { console.error('[youtube] popup swap', e); }
}

/* The part's own boot, called once from 90-boot.js (was engine.js's DOMContentLoaded block):
   build the question screens, scale, land. */
function partBoot() {
  if (typeof quizBuildScreens === 'function') quizBuildScreens();
  scaleApp();
  try { ytApplyOrigin(); } catch (e) { console.error('[boot] ytApplyOrigin', e); }
  /* NOT a hard goTo(0): goTo() treats n < PART_FIRST as leaving the component. */
  goTo(firstScreen());
  try { ytWirePlayers(); } catch (e) { console.error('[boot] ytWirePlayers', e); }
}
