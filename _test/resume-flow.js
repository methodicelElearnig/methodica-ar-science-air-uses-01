/* ═══════════════════ resume-flow - methodica-ar-science-air-uses-01 ═══════════════════
   NOT DEPLOYED. Across a reload (a second boot carrying the first one's sessionStorage, where the
   stub keeps the state document and the statement log): what every kind of stateful screen SHOWS
   before and after - pending picks, the first-wrong look (single, the S30 points, multi, dropdown,
   drag, the ordered list), the edited retry, finished right and wrong with the answer toggle on
   either side, the gas lab part-way, the S1 hypothesis, the S3 / S4 / S13 / S46 gates, the stop,
   the ended button (which way an S4 card faces is transient: its gate is what resumes) - plus: nothing reported twice, the item ledger across a reload, ?resetState,
   the document's size. The runner is temp-volume-01's; the scenarios are this unit's.

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/resume-flow.js   (TAGS=dnd-retry,hyp: only those) */
'use strict';
const H = require('./harness');
const DRIVE = require('./drive');
const R = H.makeReporter('resume-flow');
const ONLY = process.env.TAGS ? process.env.TAGS.split(',') : null;
const want = tag => !ONLY || ONLY.indexOf(tag) !== -1;

/* What the active screen shows: every mark a learner can see, in document order. */
const LOOK = `(function () {
  var sc = document.querySelector('.screen.active'); if (!sc) return null;
  var out = [];
  sc.querySelectorAll('.scq-opt, .dd-select, .dnd-zone, .dnd-bank .dnd-token, button, .quiz-feedbox, textarea, .au-scratch, td').forEach(function (e) {
    var cls = ['selected','correct','wrong','locked','is-solved','mark-ok','mark-bad','is-filled','is-revealed','is-locked']
      .filter(function (c) { return e.classList.contains(c); }).join('.');
    var v = (e.tagName === 'SELECT' || e.tagName === 'TEXTAREA') ? '=' + e.value : '';
    var d = (e.tagName === 'BUTTON' || e.tagName === 'SELECT') ? (e.disabled ? '#off' : '#on') + (e.hidden || e.style.display === 'none' || e.style.visibility === 'hidden' ? '#hid' : '') : '';
    var hid = e.classList.contains('dnd-token') ? (e.style.visibility === 'hidden' ? '#used' : '#free') : '';
    var t = /feedbox/.test(e.className) ? '"' + e.textContent.replace(/\\s+/g, ' ').trim().slice(0, 50) + '"' : '';
    var tok = e.classList.contains('dnd-zone') ? '@' + (e.dataset.tok || '') : '';
    var m = e.dataset && e.dataset.mode ? '@' + e.dataset.mode : '';
    if (e.tagName === 'TD' && !cls) return;
    out.push((e.id || String(e.className).split(' ')[0]) + ':' + cls + v + d + hid + t + tok + m);
  });
  return { screen: currentScreen, marks: out };
})()`;

async function boot(c, session, extra) {
  const p = H.boot(c, Object.assign({ session }, extra || {}));
  await p.ready;
  await H.sleep(80);
  p.exec(DRIVE);
  return p;
}
const answered = st => st.filter(s => /^answered/.test(s.verb)).length;
const compDone = st => st.filter(s => s.verb === 'completed' && s.objectType === 'onlinelesson');
const itemDone = (st, suf) => st.filter(s => s.verb === 'completed' && s.objectType !== 'onlinelesson' && new RegExp('-' + suf + '/?$').test(s.objectId || '')).length;

/* One scenario: act, read the look, reload, read it again. */
async function scenario(tag, c, act, check) {
  if (!want(tag)) return;
  const a = await boot(c);
  a.exec(act);
  await H.sleep(60);
  a.exec('flushResumeSave();');
  const before = a.json(LOOK), stBefore = a.stmts();
  const sess = a.session();
  a.close();
  const b = await boot(c, sess);
  const after = b.json(LOOK), stAfter = b.stmts();
  R.ok(tag, 'lands on the saved screen', after && before && after.screen === before.screen, (before && before.screen) + ' -> ' + (after && after.screen));
  R.eq(tag, 'the screen shows the same', after && after.marks, before && before.marks);
  R.eq(tag, 'no answer re-reported', answered(stAfter), answered(stBefore));
  R.eq(tag, 'no hint re-reported', stAfter.filter(s => s.verb === 'requested.1').length, stBefore.filter(s => s.verb === 'requested.1').length);
  R.ok(tag, 'no console error', a.errors.length === 0 && b.errors.length === 0, a.errors.concat(b.errors).slice(0, 2).join(' | '));
  if (check) await check(b, stBefore, stAfter);
  b.close();
}
/* the drag pick of a token, as a learner does it */
const place = (n, t, z) => `quizDndPick(${n}, ${t}); quizDndDrop(${n}, ${z});`;

(async () => {
  /* ── single choice (02) ── */
  await scenario('pending', '02', `goTo(24); __drive.solve(24,'right'); quizCheck(24);
    goTo(26); quizSelect(26, document.querySelector('#q26 .scq-opt'));`, async (b) => {
    R.ok('pending', 'the pending pick is back in state', !!b.val('quizState[26].selected'));
    R.ok('pending', 'צדקתי? open on the pending pick', b.val('document.getElementById("q26-check").disabled') === false);
    b.exec('goTo(24)');
    R.ok('pending', 'q24 still finished after Back', b.val('quizState[24].done') === true);
  });
  await scenario('retry', '02', `goTo(27); __drive.answer(27,'wrong'); quizCheck(27);`, async (b) => {
    const lw = b.json('JSON.parse(quizState[27].lastWrongSig)')[0];
    b.exec('quizSelect(27, document.querySelector(\'#q27 .scq-opt[data-id="' + lw + '"]\'))');
    R.ok('retry', 'the Retry gate survives: the same wrong pick keeps צדקתי? shut', b.val('document.getElementById("q27-check").disabled') === true);
    b.exec("__drive.answer(27,'right');");
    R.ok('retry', 'another pick opens it', b.val('document.getElementById("q27-check").disabled') === false);
  });
  await scenario('final-wrong', '02', `goTo(26); __drive.solve(26,'wrong');`);
  await scenario('points-retry', '02', `goTo(30); __drive.answer(30,'wrong'); quizCheck(30);`);
  await scenario('points-right', '02', `goTo(30); __drive.solve(30,'right');`);
  /* ── multi (05 s45, one attempt) ── */
  await scenario('multi-final', '05', `goTo(45); __drive.answer(45,'wrong'); quizCheck(45);`, async (b) => {
    R.ok('multi-final', 's45 finished wrong', b.val('quizState[45].done') === true && b.val('quizState[45].wasCorrect') === false);
  });
  /* ── dropdowns: 01 s15 (two attempts), the gas lab s7-9 (one attempt) ── */
  await scenario('dd-retry', '01', `goTo(15); __drive.answer(15,'wrong'); quizCheck(15);`, async (b) => {
    R.ok('dd-retry', 's15 is on its retry', b.val('quizState[15].attempts') === 1 && b.val('quizState[15].done') === false);
    R.ok('dd-retry', 'the same answer keeps צדקתי? shut', b.val('document.getElementById("q15-check").disabled') === true);
    b.exec("__drive.answer(15,'right');");
    R.ok('dd-retry', 'the right answer opens it', b.val('document.getElementById("q15-check").disabled') === false);
  });
  await scenario('dd-retry-edited', '01', `goTo(15); __drive.answer(15,'wrong'); quizCheck(15);
    (function () { var s = document.querySelector('#q15 .dd-select'); var q = QUESTIONS.find(function (x) { return x.screen === 15; });
      s.value = q.blanks[0].correct; s.dispatchEvent(new Event('change', { bubbles: true })); })();`);
  await scenario('lab-part', '01', `goTo(8); auLab(8).tested.flame = true; auLab(8).liquid = null; auLabLock(8); onCustomState();`, async (b) => {
    R.ok('lab-part', 'the flame cell is open, the other two still locked',
      b.val('auLabSelects(8)[0].disabled') === false && b.val('auLabSelects(8)[1].disabled') === true && b.val('auLabSelects(8)[2].disabled') === true);
  });
  await scenario('lab-final', '01', `goTo(7); __drive.solve(7,'wrong');`);
  await scenario('lab-final-mine', '01', `goTo(9); __drive.solve(9,'wrong'); document.querySelector('#q9-feedbox .fb-answer-toggle').click();`, async (b) => {
    R.eq('lab-final-mine', 'the toggle stays on "my answer"', b.val('document.querySelector("#q9-feedbox .fb-answer-toggle").dataset.mode'), 'answer');
  });
  await scenario('lab-right', '01', `goTo(8); __drive.solve(8,'right');`);
  /* ── drag: 02 s25 (two attempts), 03 s34 (one), 05 s44 (two regions), 06 s54 (order) ── */
  await scenario('dnd-pending', '02', `goTo(25); ${place(25, 2, 0)}`, async (b) => {
    R.eq('dnd-pending', 'the card is back in its box', b.json('quizState[25].drops'), { 0: 2 });
  });
  await scenario('dnd-retry', '02', `goTo(25); __drive.answer(25,'wrong'); quizCheck(25);`, async (b) => {
    R.ok('dnd-retry', 'the same board keeps צדקתי? shut', b.val('document.getElementById("q25-check").disabled') === true);
    b.exec("__drive.answer(25,'right');");
    R.ok('dnd-retry', 'the right board opens it', b.val('document.getElementById("q25-check").disabled') === false);
  });
  await scenario('dnd-retry-edited', '02', `goTo(25); __drive.answer(25,'wrong'); quizCheck(25); ${place(25, 0, 1)}`);
  await scenario('dnd-final', '03', `goTo(34); __drive.solve(34,'wrong');`);
  await scenario('dnd-final-mine', '03', `goTo(34); __drive.solve(34,'wrong'); document.querySelector('#q34-feedbox .fb-answer-toggle').click();`);
  await scenario('dnd-right', '05', `goTo(44); __drive.solve(44,'right');`);
  await scenario('seq-retry', '06', `goTo(54); __drive.answer(54,'wrong'); quizCheck(54);`);
  /* ── this unit's own screens ── */
  await scenario('hyp', '01', `goTo(1); var t = document.getElementById('s1-text'); t.value = 'השערה לבדיקה'; auHookInput(1); auHookDone(1);`, async (b) => {
    R.eq('hyp', 'the hypothesis text is back', b.val('document.getElementById("s1-text").value'), 'השערה לבדיקה');
    R.ok('hyp', 'S1 המשך open (סיימתי was pressed)', b.val('document.getElementById("s1-continue").disabled') === false);
  });
  await scenario('pie', '01', `goTo(3); AU_SEGS.forEach(function (s) { auPieOpen(s.id); });`, async (b) => {
    R.ok('pie', 'S3 המשך open after the reload', b.val('document.querySelector(".screen.active .btn-continue").disabled') === false);
  });
  await scenario('flip', '01', `goTo(4); document.querySelectorAll('#s4 .au-frc').forEach(function (c) { auFlip(c); });`, async (b) => {
    R.ok('flip', 'S4 המשך open after the reload', b.val('document.getElementById("s4-continue").disabled') === false);
  });
  await scenario('scratch-part', '01', `goTo(13); auScratchReveal(document.querySelector('#s13 .au-scratch[data-index="1"]'));`, async (b) => {
    R.eq('scratch-part', 'card 1 revealed, 0 and 2 not', b.json('AU_SC.revealed'), [false, true, false]);
    R.ok('scratch-part', 'S13 המשך still shut', b.val('document.getElementById("s13-continue").disabled') === true);
  });
  await scenario('scratch-all', '01', `goTo(13); document.querySelectorAll('#s13 .au-scratch').forEach(function (c) { auScratchReveal(c); });`, async (b) => {
    R.ok('scratch-all', 'S13 המשך open after the reload', b.val('document.getElementById("s13-continue").disabled') === false);
  });
  /* a relaunch is a new tab: the page's own sessionStorage flag is gone, only the document can open the gate */
  await scenario('v46', '05', `goTo(46); __drive.solve(46,'right'); auV46Done(); sessionStorage.removeItem('au-ar-v46-seen');`, async (b) => {
    R.ok('v46', 'the film counts as watched: S46 המשך open', b.val('auV46Seen') === true && b.val('document.getElementById("q46-check").disabled') === false);
  });
  /* MOE 08.12.26 (13741455249): the locked המשך says why, on a right and on a wrong final answer */
  for (const plan of ['right', 'wrong']) await scenario('v46-gate', '05', `sessionStorage.removeItem('au-ar-v46-seen'); goTo(46); __drive.solve(46,'${plan}');`, async (b) => {
    R.ok('v46-gate', plan + ': המשך shut before the film', b.val('document.getElementById("q46-check").disabled') === true);
    R.ok('v46-gate', plan + ': the feedback says to watch it to the end', b.val('document.getElementById("q46-feedbox").textContent').includes('للمتابعة، يجب مشاهدة الفيديو حتى نهايته.'));
  });
  /* ── hints ── */
  await scenario('hint', '02', `goTo(27); __drive.answer(27,'wrong'); quizCheck(27); quizOpenHint(27); quizCloseHint();`, async (b) => {
    b.exec('quizOpenHint(27); quizCloseHint();');
    R.eq('hint', 'the hint is not reported again after a reload', b.stmts().filter(s => s.verb === 'requested.1').length, 1);
  });
  /* ── the end, and the stop ── */
  await scenario('ended', '06', `__drive.walk({}, { plan: 'right' });`, async (b, s0, s1) => {
    R.eq('ended', 'one component completed in all', compDone(s1).length, 1);
    R.ok('ended', 'the last button stays disabled', b.val('lastScreenButton().disabled') === true);
    b.exec('lastScreenButton().click(); goTo(55); goTo(56);');
    R.eq('ended', 'a second click sends nothing', compDone(b.stmts()).length, 1);
  });
  await scenario('ended-04', '04', `__drive.walk();`, async (b, s0, s1) => {
    R.eq('ended-04', 'one component completed, success true', compDone(s1).map(s => s.result && s.result.success), [true]);
    R.ok('ended-04', 'the last button stays disabled', b.val('lastScreenButton().disabled') === true);
  });
  await scenario('stop', '03', `__drive.walk({}, { plan: 'wrong' });`, async (b, s0, s1) => {
    R.eq('stop', 'lands on 35', b.val('currentScreen'), 35);
    R.eq('stop', 'one component completed, success false', compDone(s1).map(s => s.result.success), [false]);
    R.ok('stop', 'the stop button stays disabled', b.val('stopButton().disabled') === true);
    b.exec('stopButton().click();');
    R.eq('stop', 'a click after the reload sends nothing', compDone(b.stmts()).length, 1);
  });
  /* ── item ledger: an item closed before the reload is not closed again after it (§6.2) ── */
  await scenario('items', '01', `goTo(1); goTo(2);`, async (b, s0) => {
    R.eq('items', 'lands on 2', b.val('currentScreen'), 2);
    R.eq('items', '001 completed once before the reload', itemDone(s0, '001'), 1);
    b.exec('goTo(1); goTo(2); goTo(1); goTo(2);');
    R.eq('items', '001 still completed once after Back / forward', itemDone(b.stmts(), '001'), 1);
  });
  /* ── ?resetState ── */
  if (want('reset')) {
    const a = await boot('02');
    a.exec(`goTo(24); __drive.solve(24,'right'); flushResumeSave();`);
    const sess = a.session(); a.close();
    const b = H.boot('02', { session: sess, search: '?slxapi=1&registration=REG-02&xapiLib=../_test/xapi-720-l.js&resetState' });
    await b.ready; await H.sleep(60);
    R.eq('reset', '?resetState lands on the first screen', b.val('currentScreen'), 23);
    R.eq('reset', '?resetState forgets the answers', b.val('quizState[24].done'), false);
    R.ok('reset', '?resetState is stripped from the URL', !/resetState/.test(b.val('location.search')));
    b.close();
  }
  /* ── the document stays small: a full 01 walk with retries and every custom screen done ── */
  if (want('size')) {
    const a = await boot('01');
    a.exec("goTo(3); AU_SEGS.forEach(function (s) { auPieOpen(s.id); }); goTo(4); document.querySelectorAll('#s4 .au-frc').forEach(function (c) { auFlip(c); }); goTo(13); document.querySelectorAll('#s13 .au-scratch').forEach(function (c) { auScratchReveal(c); }); goTo(0); __drive.walk({}, { plan: 'retry' }); flushResumeSave();");
    const st = a.state() || {}, size = JSON.stringify(st).length;
    R.ok('size', 'a full 01 document is small (' + size + ' bytes)', size > 0 && size < 20000);
    const au = (st.payload && st.payload.au) || {};
    R.ok('size', 'it holds the pie, the flips, the scratch cards and the lab', !!au.pie && !!au.flip && !!au.sc && Object.keys(au.lab || {}).length === 3, JSON.stringify(au).slice(0, 200));
    a.close();
  }
  R.done();
})().catch(e => { console.error(e); process.exitCode = 2; });
