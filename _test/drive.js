/* ═══════════════════ the scripted learner - methodica-ar-science-air-uses-01 ═══════════════════
   NOT DEPLOYED. Injected into a booted page (harness.js exec) as a string. It answers through the
   page's OWN handlers only (quizSelect, the dropdown <select>s + their change event, quizDndPick /
   quizDndDrop, quizCheck) and moves on with each screen's own forward control, so the platform
   hooks fire exactly as they do for a learner. Written for this unit on temp-volume-01's
   _test/drive.js: no applets; drag questions (single slots, header rows, two-region tables, an
   ordered list); the S7-9 gas lab, whose table cells open once the learner has run a test; the
   gated custom screens (S1 / S17 hypotheses, S4 flips, S13 scratch cards), which the learner
   opens by doing them - here simply enabled.

     window.__drive.answer(n, mode)   mode: 'right' | 'wrong' | 'wrong2' (a second, different wrong)
     window.__drive.solve(n, plan)    plan: 'right' | 'retry' (wrong, then right) | 'wrong' (wrong
                                      until the attempts run out) | 'skip' (leave it unanswered)
     window.__drive.forward()         the active screen's own forward control
     window.__drive.walk(plans, opts) from the current screen to the end of the component:
                                      plans[n] = the plan for question n (default opts.plan)
   ═══════════════════════════════════════════════════════════════════ */
module.exports = String.raw`
(function () {
  var D = window.__drive = {};
  var Q = function (n) { return QUESTIONS.find(function (x) { return x.screen === n; }); };
  var sec = function (n) { return document.getElementById('q' + n); };
  var opt = function (n, id) { return sec(n).querySelector('.scq-opt[data-id="' + id + '"]'); };
  var optIds = function (n, q) {
    return (q.options && q.options.length ? q.options : Array.prototype.slice.call(sec(n).querySelectorAll('.scq-opt')).map(function (o) { return { id: o.dataset.id }; }))
      .map(function (o) { return o.id; });
  };

  /* the drag board a mode asks for: zone -> token */
  function dndBoard(q, mode) {
    var right = q.zones.map(function (z) { return z.correct; });
    if (mode === 'right') return right;
    var verdictOk = function (b) {
      var drops = {}; b.forEach(function (t, i) { if (t !== undefined) drops[i] = t; });
      return quizDndVerdicts(q, { drops: drops }).every(Boolean);
    };
    if (q.zones.length === 1) {
      var others = q.tokens.map(function (_, i) { return i; }).filter(function (i) { return i !== right[0]; });
      return [mode === 'wrong2' ? (others[1] != null ? others[1] : others[0]) : others[0]];
    }
    /* swap zone 0 (wrong) or the last zone (wrong2) with the first zone that makes the board wrong */
    var a = mode === 'wrong2' ? q.zones.length - 1 : 0;
    for (var j = 0; j < q.zones.length; j++) {
      if (j === a) continue;
      var b = right.slice(); var t = b[a]; b[a] = b[j]; b[j] = t;
      if (!verdictOk(b)) return b;
    }
    return right.slice().reverse();
  }
  function dndPlace(n, q, board) {
    var st = quizState[n];
    /* take out every card that is not the one wanted (a click on a filled box with nothing held) */
    q.zones.forEach(function (_, z) {
      var d = (st.drops || {})[z];
      if (d !== undefined && d !== board[z]) { st.heldToken = null; quizDndDrop(n, z); }
    });
    board.forEach(function (t, z) {
      if ((st.drops || {})[z] === t) return;
      quizDndPick(n, t);
      quizDndDrop(n, z);
    });
  }

  D.answer = function (n, mode) {
    var q = Q(n), st = quizState[n];
    if (q.type === 'single') {
      var ids = optIds(n, q);
      var wrongs = ids.filter(function (id) { return id !== q.correct; });
      quizSelect(n, opt(n, mode === 'right' ? q.correct : (mode === 'wrong2' ? (wrongs[1] || wrongs[0]) : wrongs[0])));
    } else if (q.type === 'multi') {
      var key = q.correctSet || [];
      var all = optIds(n, q), extra = all.filter(function (id) { return key.indexOf(id) === -1; });
      var want = mode === 'right' ? key : (mode === 'wrong2' ? key.slice(1, 2).concat(extra.slice(0, 1)) : key.slice(0, 1));
      sec(n).querySelectorAll('.scq-opt.selected').forEach(function (o) {
        if (want.indexOf(o.dataset.id) === -1 && !o.classList.contains('correct')) quizSelect(n, o);
      });
      want.forEach(function (id) { var o = opt(n, id); if (!o.classList.contains('selected')) quizSelect(n, o); });
    } else if (q.type === 'dropdown') {
      /* the gas lab: the learner runs the three tests first, which opens the table's cells */
      if (typeof auLab === 'function' && /au-gas-q/.test(q.secClass || '')) {
        var lab = auLab(n); ['flame', 'lime', 'ember'].forEach(function (t) { lab.tested[t] = true; });
        auLabLock(n);
      }
      var sels = Array.prototype.slice.call(sec(n).querySelectorAll('.dd-select'));
      sels.forEach(function (s, i) {
        var b = q.blanks[i];
        if (s.disabled) return;   /* a blank the retry kept as right */
        var others = b.pool.filter(function (v) { return v !== b.correct; });
        s.value = mode === 'right' ? b.correct : (mode === 'wrong2' ? (others[1] || others[0]) : others[0]);
        s.dispatchEvent(new Event('change', { bubbles: true }));
      });
      if (typeof quizDropdownChange === 'function') quizDropdownChange(n);
    } else if (q.type === 'dnd') {
      dndPlace(n, q, dndBoard(q, mode));
    }
    return st;
  };

  D.solve = function (n, plan) {
    var q = Q(n), st = quizState[n];
    if (!q || !st || st.done || plan === 'skip') return;
    if (plan === 'right') { D.answer(n, 'right'); quizCheck(n); return; }
    if (plan === 'retry') {
      D.answer(n, 'wrong'); quizCheck(n);
      if (!st.done) { D.answer(n, 'right'); quizCheck(n); }
      return;
    }
    var k = 0;
    while (!st.done && k < 5) { D.answer(n, k % 2 ? 'wrong2' : 'wrong'); quizCheck(n); k++; }
  };

  /* A gate the learner opens by doing the screen (a hypothesis, the flips, the scratch cards):
     here simply enabled. */
  D.unlock = function (sc) {
    sc.querySelectorAll('.btn-continue[disabled]').forEach(function (b) { b.disabled = false; });
  };
  D.forward = function () {
    var n = currentScreen, q = Q(n), sc = document.querySelector('.screen.active');
    if (q && sec(n)) { quizCheck(n); return; }      /* a finished question's button moves on */
    D.unlock(sc);
    var b = Array.prototype.slice.call(sc.querySelectorAll('.btn-continue')).filter(function (x) { return !x.hidden; })[0];
    if (b) b.click(); else goTo(n + 1);
  };

  D.walk = function (plans, opts) {
    plans = plans || {}; opts = opts || {};
    var guard = 0;
    while (guard++ < 120) {
      var n = currentScreen;
      var q = Q(n);
      if (q && sec(n) && inPart(n)) {
        D.solve(n, plans[n] || (XAPI_QMAP[n] ? (opts.plan || 'right') : 'right'));
        if (plans[n] === 'skip') return n;
      }
      var before = currentScreen;
      D.forward();
      /* S16 has two pages: its first press turns the page, the second moves on */
      if (currentScreen === before && before === 16) D.forward();
      if (currentScreen === before) return currentScreen;   /* the component ended (or stopped) here */
    }
    return currentScreen;
  };
})();
`;
