/* ═══════════════════ verify-metadata - methodica-science-air-uses-01 ═══════════════════
   NOT DEPLOYED. The catalogue contract and the code's map onto it, per component (each page booted
   through harness.js so QUESTIONS and the script.js maps are the real ones). Copied from
   methodica-science-temp-volume-01 (2026-11-29) and re-derived for this unit's question types:
     - ids: metadata id = XAPI_ID_PREFIX + slug + '/', learningUnitId = XAPI_UNIT_ID = the unit file's
       id, every item id = component id + slug-NNN/, every questionId = item id + qN;
     - SCREEN_TO_SUBCONTENT has exactly the component's built screens (S47 has none: the S46 film is
       a popup); every catalogue item has a screen;
     - XAPI_QMAP: every catalogue question mapped exactly once, every mapped screen an engine question,
       XAPI_EVAL_ITEMS = the items that ask a question;
     - the answer shapes the response layer relies on:
         choice      - the options (q.options, or S30's points in the markup) in the catalogue's
                       answers order, the key = correctAnswers;
         matching    - a dropdown: blank i = answers.source[i], its key = that source's target, its
                       pool within answers.target; a drag (XAPI_DND): the bank = the catalogue pool
                       named by `tokens`, in order, and the code's right board = correctAnswers;
         performance - one dropdown per step, in step order, key = the step's response, pool holds it;
         sequencing  - the bank = answers in order, the right order = correctAnswers;
     - the right answer of every question, built from the CODE's key, equals Kata's pattern
       (kata-patterns.json).
   Differences in wording between the screen and the catalogue are printed as NOTES, not failures.
     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/verify-metadata.js */
'use strict';
const H = require('./harness');
const fs = require('fs');
const path = require('path');
const R = H.makeReporter('verify-metadata');
const KATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'kata-patterns.json'), 'utf8'));
const notes = [];
const NO_SCREEN = [47];   /* 05: the S46 film opens in a popup - no screen 47 is built */
const norm = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<span class="term-info">[\s\S]*?<\/span><\/span>/g, '')
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/[״]/g, '"').replace(/[׳]/g, "'").replace(/\s+/g, ' ').trim();
const SEP = '[,]', PAIR = '[.]';

(async () => {
  const unit = H.unitMetadata();
  for (const c of H.COMPONENTS) {
    const tag = c;
    const m = H.metadata(c);
    const p = H.boot(c);
    await p.ready;
    const prefix = p.val('XAPI_ID_PREFIX'), slug = H.PART_DIR(c);
    R.eq(tag, 'metadata id', m.id, prefix + slug + '/');
    R.eq(tag, 'XAPI_COMP_ID = metadata id', p.val('XAPI_COMP_ID'), m.id);
    R.eq(tag, 'learningUnitId = unit id = XAPI_UNIT_ID', [m.learningUnitId, unit.id], [p.val('window.XAPI_UNIT_ID'), p.val('window.XAPI_UNIT_ID')]);
    R.eq(tag, 'window.METADATA is this file', p.val('window.METADATA && window.METADATA.id'), m.id);
    const items = {};
    m.subContent.forEach((it, i) => {
      const suf = String(i + 1).padStart(3, '0');
      R.eq(tag, 'item ' + suf + ' id', it.id, m.id + slug + '-' + suf + '/');
      items[suf] = it;
      (it.questions || []).forEach((q, j) => R.eq(tag, suf + ' question ' + (j + 1) + ' id', q.questionId, it.id + 'q' + (j + 1)));
    });
    /* screens */
    const [a, b] = H.RANGE[c];
    const map = p.json('SCREEN_TO_SUBCONTENT');
    const built = p.json('[].map.call(document.querySelectorAll(".screen[data-screen]"), function (s) { return Number(s.dataset.screen); }).filter(function (n) { return inPart(n); }).sort(function (x, y) { return x - y; })');
    R.eq(tag, 'SCREEN_TO_SUBCONTENT keys = the built screens', Object.keys(map).map(Number).sort((x, y) => x - y), built);
    R.eq(tag, 'built screens = the range (less S47)', built, Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(n => !NO_SCREEN.includes(n)));
    Object.values(map).forEach(e => R.ok(tag, 'mapped item exists: ' + JSON.stringify(e), !e || !!items[e[0]]));
    Object.keys(items).forEach(s => R.ok(tag, 'item ' + s + ' has a screen', Object.values(map).some(e => e && e[0] === s)));
    /* questions */
    const qmap = p.json('XAPI_QMAP');
    const dndCfg = p.json('typeof XAPI_DND === "undefined" ? {} : XAPI_DND');
    const catQ = [];
    Object.keys(items).forEach(s => (items[s].questions || []).forEach((q, j) => catQ.push(s + '/q' + (j + 1))));
    const mapped = Object.values(qmap).map(e => e[0] + '/' + e[1]);
    R.eq(tag, 'every catalogue question mapped exactly once', mapped.slice().sort(), catQ.slice().sort());
    R.eq(tag, 'XAPI_EVAL_ITEMS = the items with questions', Object.keys(p.json('XAPI_EVAL_ITEMS')).sort(), Object.keys(items).filter(s => (items[s].questions || []).length).sort());
    R.eq(tag, 'XAPI_DND names only drag questions of the map', Object.keys(dndCfg).filter(n => !qmap[n] || p.val('QUESTIONS.find(function (x) { return x.screen === ' + n + '; }).type') !== 'dnd'), []);
    for (const n of Object.keys(qmap)) {
      const [it, qk] = qmap[n], key = it + '/' + qk, kq = items[it].questions[Number(qk.slice(1)) - 1];
      const q = p.json('(function () { var q = QUESTIONS.find(function (x) { return x.screen === ' + n + '; }); return q ? { type: q.type, options: q.options, correct: q.correct, correctSet: q.correctSet, blanks: q.blanks, tokens: q.tokens, zones: q.zones } : null; })()');
      R.ok(tag, n + ' is an engine question screen', !!q && p.val('!!document.getElementById("q' + n + '")'));
      R.eq(tag, n + ' map screen -> item agrees with SCREEN_TO_SUBCONTENT', map[n] && map[n][0], it);
      if (!q) continue;
      let right = null;
      const t = kq.questionType;
      if (t === 'choice') {
        R.ok(tag, n + ' choice on a single / multi question', q.type === 'single' || q.type === 'multi', q.type);
        const opts = (q.options && q.options.length) ? q.options
          : p.json('[].map.call(document.querySelectorAll("#q' + n + ' .scq-opt"), function (o) { return { id: o.dataset.id, text: o.getAttribute("aria-label") || o.textContent }; })');
        R.eq(tag, n + ' option count = answers', opts.length, kq.answers.length);
        opts.forEach((o, i) => {
          const tx = norm(o.text || o.label || o.html);
          if (tx !== norm(kq.answers[i])) notes.push(`${c} s${n} option ${o.id}: screen "${tx.slice(0, 70)}" / catalogue "${kq.answers[i]}"`);
        });
        const keyIds = q.type === 'multi' ? q.correctSet : [q.correct];
        const keyTexts = opts.map((o, i) => keyIds.includes(o.id) ? kq.answers[i] : null).filter(Boolean);
        R.eq(tag, n + ' key = correctAnswers', keyTexts, kq.correctAnswers);
        right = keyTexts.join(SEP);
      } else if (t === 'matching' && q.type === 'dropdown') {
        R.eq(tag, n + ' one blank per source', q.blanks.length, kq.answers.source.length);
        q.blanks.forEach((bl, i) => {
          const ca = kq.correctAnswers.find(x => x.source === kq.answers.source[i]);
          R.eq(tag, n + ' blank ' + i + ' key = its source\'s target', bl.correct, ca && ca.target);
          bl.pool.forEach(v => R.ok(tag, n + ' blank ' + i + ' option "' + v + '" is a catalogue target', kq.answers.target.includes(v)));
        });
        right = q.blanks.map((bl, i) => kq.answers.source[i] + PAIR + bl.correct).join(SEP);
      } else if (t === 'matching' && q.type === 'dnd') {
        const d = dndCfg[n];
        R.ok(tag, n + ' drag question has an XAPI_DND entry with zones', !!d && Array.isArray(d.zones), JSON.stringify(d));
        if (!d || !d.zones) continue;
        const tokPool = kq.answers[d.tokens], other = kq.answers[d.tokens === 'source' ? 'target' : 'source'];
        R.eq(tag, n + ' bank size = the "' + d.tokens + '" pool', q.tokens.length, tokPool.length);
        q.tokens.forEach((tk, i) => {
          const tx = norm(/<img/.test(tk) ? (tk.match(/alt="([^"]*)"/) || [])[1] : tk);
          if (tx !== norm(tokPool[i])) notes.push(`${c} s${n} card ${i}: screen "${tx.slice(0, 70)}" / catalogue "${tokPool[i]}"`);
        });
        R.eq(tag, n + ' one zone entry per zone, each inside the other pool', d.zones.length === q.zones.length && d.zones.every(z => z >= 0 && z < other.length), true);
        const pairs = q.zones.map((z, i) => d.tokens === 'source' ? [tokPool[z.correct], other[d.zones[i]]] : [other[d.zones[i]], tokPool[z.correct]]);
        const caPairs = kq.correctAnswers.map(x => [x.source, x.target]);
        R.eq(tag, n + ' the code\'s right board = correctAnswers', pairs.map(x => x.join(PAIR)).sort(), caPairs.map(x => x.join(PAIR)).sort());
        right = caPairs.filter(x => pairs.some(y => y[0] === x[0] && y[1] === x[1])).map(x => x.join(PAIR)).join(SEP);
      } else if (t === 'performance') {
        R.eq(tag, n + ' performance on a dropdown question', q.type, 'dropdown');
        R.eq(tag, n + ' one dropdown per step', q.blanks.length, kq.correctAnswers.length);
        q.blanks.forEach((bl, i) => {
          const st = kq.correctAnswers[i];
          R.eq(tag, n + ' step ' + (st && st.stepId) + ' key', bl.correct, st && st.response);
        });
        right = kq.correctAnswers.map((st, i) => st.stepId + PAIR + q.blanks[i].correct).join(SEP);
      } else if (t === 'sequencing') {
        R.eq(tag, n + ' sequencing on a drag question', q.type, 'dnd');
        R.eq(tag, n + ' bank = answers, in order', q.tokens.map(norm), kq.answers.map(norm));
        const order = q.zones.map(z => kq.answers[z.correct]);
        R.eq(tag, n + ' the code\'s right order = correctAnswers', order, kq.correctAnswers);
        right = order.join(SEP);
      } else R.ok(tag, n + ' known question type', false, t + ' on ' + q.type);
      R.eq(tag, n + ' the code\'s right answer = Kata pattern', right, KATA[c + '-' + key]);
    }
    R.eq(tag, 'no console error', p.errors, []);
    p.close();
  }
  if (notes.length) { console.log('\nNOTES (screen wording vs catalogue; the response is built from the catalogue by index):'); notes.forEach(n => console.log('  ' + n)); }
  R.done();
})();
