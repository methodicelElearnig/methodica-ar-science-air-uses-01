/* ═══════════════════ mutations - methodica-ar-science-air-uses-01 ═══════════════════
   NOT DEPLOYED. Negative tests (ADDING-REPORTING-AND-RESUME §10.4): each mutation breaks ONE thing
   in the real source, runs the suite that should notice, and requires it to FAIL with the expected
   tag. Every file is restored byte for byte afterwards (also on a crash). The runner is
   temp-volume-01's; the mutations are this unit's.

     NODE_PATH=%LOCALAPPDATA%/lomda-test-tf/node_modules node _test/mutations.js [reporting|resume] */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const C1 = 'methodica-ar-science-air-uses-01-';
const group = process.argv[2] || '';

const REPORTING = [
  { name: 'engine answers never reported', file: 'unit-js/70-platform.js',
    from: "  xapiAnswered(m[0], m[1], correct, isLast, quizAnswerSpec(q, st));", to: '',
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '[02:right]' },
  { name: 'the quizCheck hook removed', file: 'unit-js/quiz-engine.js',
    from: "    try { onQuizAnswered(screen, q, st, correct); }", to: "    try { void 0; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '05' }, expect: '[05:right]' },
  { name: 'S15 tagged matching again', file: 'metadata/methodica-ar-science-air-uses-01-01.json',
    from: '"questionType": "performance",\n          "questionText": "نعود إلى اللغز', to: '"questionType": "matching",\n          "questionText": "نعود إلى اللغز',
    run: ['verify-metadata.js'], expect: 'a dropdown question is performance' },
  { name: 'performance steps in the wrong order (the gas lab)', file: 'unit-js/70-platform.js',
    from: "               steps: vals.slice() };", to: "               steps: vals.slice().reverse() };",
    run: ['verify-report.js', 'walk'], env: { COMPS: '01' }, expect: '004/q1 response = Kata pattern' },
  { name: 'a drag zone map drifts (S25)', file: C1 + '02/script.js',
    from: "  25: { tokens: 'target', zones: [0, 1, 2] }", to: "  25: { tokens: 'target', zones: [1, 0, 2] }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '002/q1 response = Kata pattern' },
  { name: 'a drag bank read from the wrong pool (S44)', file: C1 + '05/script.js',
    from: "  44: { tokens: 'source', zones: [0, 0, 0, 1, 1] },", to: "  44: { tokens: 'target', zones: [0, 0, 0, 1, 1] },",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'a sequencing order reversed (S54)', file: 'unit-js/70-platform.js',
    from: "        order.push(Number(t));", to: "        order.unshift(Number(t));",
    run: ['verify-report.js', 'walk'], env: { COMPS: '06' }, expect: '001/q2 response = Kata pattern' },
  { name: 'the S30 points not read from the markup', file: 'unit-js/70-platform.js',
    from: "  if (q.options && q.options.length) return q.options;", to: "  if (q.options) return q.options;",
    run: ['verify-report.js', 'walk'], env: { COMPS: '02' }, expect: '006/q1 response = Kata pattern' },
  { name: 'two question screens swapped in the map', file: C1 + '02/script.js',
    from: "  24: ['001', 'q1'],", to: "  24: ['003', 'q1'],",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'a key drifts from the catalogue (S26)', file: 'unit-js/questions.js',
    from: "    ],\n    correct: 'b',\n    content: `<div class=\"au-jars-pic\">", to: "    ],\n    correct: 'a',\n    content: `<div class=\"au-jars-pic\">",
    run: ['verify-metadata.js'], expect: 'FAIL' },
  { name: 'the 02 pass line moved', file: C1 + '02/script.js',
    from: 'var PART_PASS = { need: 4,', to: 'var PART_PASS = { need: 3,',
    run: ['verify-report.js', 'pass'], expect: '[02:pass3]' },
  { name: 'the 05 pass line moved', file: C1 + '05/script.js',
    from: 'var PART_PASS = { need: 3,', to: 'var PART_PASS = { need: 4,',
    run: ['verify-report.js', 'pass'], expect: '[05:pass3]' },
  { name: 'the 07 pass line moved', file: C1 + '07/script.js',
    from: 'var PART_PASS = { need: 3,', to: 'var PART_PASS = { need: 2,',
    run: ['verify-report.js', 'pass'], expect: '[07:pass2]' },
  { name: 'the peak item reports all-right instead of the gate', file: 'unit-js/70-platform.js',
    from: "    if (_itemIsPartSet(item)) return partResult();", to: '',
    run: ['verify-report.js', 'pass'], expect: ':pass3] the item results' },
  { name: 'every item reports the gate', file: 'unit-js/70-platform.js',
    from: "    if (_itemIsPartSet(item)) return partResult();", to: '    return partResult();',
    run: ['verify-report.js', 'pass'], expect: '[05:pass3] the item results' },
  { name: 'the 03 stop removed', file: C1 + '03/script.js',
    from: 'var XAPI_STOP = { at: 35,', to: 'var XAPI_STOP_OFF = { at: 35,',
    run: ['verify-report.js', 'stop'], expect: '[03:stop-two]' },
  { name: 'hints never reported', file: 'unit-js/70-platform.js',
    from: "  if (m) xapiRequestedHint(m[0], m[1]);", to: '',
    run: ['verify-report.js', 'hint'], expect: ':hint]' },
  { name: 'Back closes an item (B-2 off)', file: 'unit-js/20-xapi.js',
    from: '  if (fromScreen != null && toScreen != null) return Number(toScreen) < Number(fromScreen);', to: '  return false;',
    run: ['verify-report.js', 'back'], expect: '[01:back]' },
  { name: 'the item scope never moves (engine goTo hook off)', file: 'unit-js/engine.js',
    from: "  if (typeof xapiOnScreen === 'function') { try", to: "  if (false) { try",
    run: ['verify-report.js', 'walk'], env: { COMPS: '03' }, expect: '[03:right]' },
  { name: 'the end click never reports the component', file: 'unit-js/70-platform.js',
    from: "  try { xapiEndComponent(res, lastScreenButton()); }", to: "  try { void res; }",
    run: ['verify-report.js', 'walk'], env: { COMPS: '06' }, expect: 'component completed once' },
  { name: 'the popup close leaves its played open (S46)', file: 'unit-js/70-platform.js',
    from: "    if (p.__xapiPlaying && window.YT && YT.PlayerState) xapiYouTubeState({ target: p, data: YT.PlayerState.PAUSED }, item);\n    p.__xapiPlaying = false;\n  } catch (e) { console.error('[youtube] popup close', e); }",
    to: "  } catch (e) { console.error('[youtube] popup close', e); }",
    run: ['verify-report.js', 'video'], expect: '[05:video]' },
  { name: 'the S0 film not wired', file: C1 + '01/index.html',
    from: 'data-yt-item="001"', to: 'data-yt-off="001"',
    run: ['verify-report.js', 'video'], expect: '[01:video]' },
  { name: 'a shared name declared twice', file: 'unit-js/70-platform.js',
    from: "function _copy(o)", to: "function quizCheck() {}\nfunction _copy(o)",
    run: ['verify-report.js', 'names'], expect: '[names]' },
  { name: 'the component id drifts from the metadata', file: C1 + '04/script.js',
    from: "var XAPI_COMP_SLUG     = 'methodica-ar-science-air-uses-01-04';", to: "var XAPI_COMP_SLUG     = 'methodica-air-uses-01-04';",
    run: ['verify-metadata.js'], expect: 'FAIL' },
];
const RESUME = [
  { name: 'resume switched off', file: 'unit-js/10-identity.js',
    from: 'var RESUME_ENABLED = true;', to: 'var RESUME_ENABLED = false;',
    run: ['resume-flow.js'], env: { TAGS: 'pending' }, expect: '[pending]' },
  { name: 'the engine Retry gate dropped from the payload', file: 'unit-js/70-platform.js',
    from: "'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops', 'dndHintDone'];", to: "'selected', 'selectedSet', 'tgl', 'drops', 'dndHintDone'];",
    run: ['resume-flow.js'], env: { TAGS: 'retry' }, expect: '[retry]' },
  { name: 'the drag board dropped from the payload', file: 'unit-js/70-platform.js',
    from: "'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'drops', 'dndHintDone'];", to: "'selected', 'selectedSet', 'lastWrongSig', 'tgl', 'dndHintDone'];",
    run: ['resume-flow.js'], env: { TAGS: 'dnd-pending' }, expect: '[dnd-pending]' },
  { name: 'the unit own screen state not saved', file: 'unit-js/70-platform.js',
    from: "if (c && Object.keys(c).length) p.au = c;", to: "void c;",
    run: ['resume-flow.js'], env: { TAGS: 'pie' }, expect: '[pie]' },
  { name: 'the hypothesis not restored', file: 'unit-js/70-platform.js',
    from: "    auHyp[n] = { text: typeof h.text === 'string' ? h.text : '', done: !!h.done };", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'hyp' }, expect: '[hyp]' },
  { name: 'the flips not restored', file: 'unit-js/70-platform.js',
    from: "c.flip.forEach(function (i) { auFlipSt.flipped[Number(i)] = true; });", to: "void 0;",
    run: ['resume-flow.js'], env: { TAGS: 'flip' }, expect: '[flip]' },
  { name: 'a revealed scratch card painted covered', file: 'unit-js/70-platform.js',
    from: "      card.classList.add('is-revealed');", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'scratch-part' }, expect: '[scratch-part]' },
  { name: 'the lab tests not restored', file: 'unit-js/70-platform.js',
    from: "    (src.tested || []).forEach(", to: "    ([]).forEach(",
    run: ['resume-flow.js'], env: { TAGS: 'lab-part' }, expect: '[lab-part]' },
  { name: 'the S46 film gate not restored', file: 'unit-js/70-platform.js',
    from: "  if (c.v46 && inPart(46)) auV46Seen = true;", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'v46' }, expect: '[v46]' },
  { name: 'S46 does not say the film must be watched', file: 'unit-js/questions.js',
    from: "      correct: { title: 'الإجابة صحيحة.', body: `<p><a href=\"#\" class=\"au-fb-link\" onclick=\"auVideoPopOpen(); return false;\">اضغطوا هنا</a> لمشاهدة فيديو توضيحي.</p><p><strong>للمتابعة، يجب مشاهدة الفيديو حتى نهايته.</strong></p>`", to: "      correct: { title: 'الإجابة صحيحة.', body: `<p><a href=\"#\" class=\"au-fb-link\" onclick=\"auVideoPopOpen(); return false;\">اضغطوا هنا</a> لمشاهدة فيديو توضيحي.</p>`",
    run: ['resume-flow.js'], env: { TAGS: 'v46-gate' }, expect: '[v46-gate]' },
  { name: 'the drag retry marks not repainted', file: 'unit-js/70-platform.js',
    from: "          quizMarkRetry(n, q);\n          quizShowFeedback(n, 'wrong', _retryTitle(q, quizIsPartial(q, st)));", to: "          quizShowFeedback(n, 'wrong', _retryTitle(q, quizIsPartial(q, st)));",
    run: ['resume-flow.js'], env: { TAGS: 'dnd-retry' }, expect: '[dnd-retry]' },
  { name: 'a dropdown painted empty', file: 'unit-js/70-platform.js',
    from: "      s.value = vals[i] || '';", to: "      s.value = '';",
    run: ['resume-flow.js'], env: { TAGS: 'dd-retry-edited' }, expect: '[dd-retry-edited]' },
  { name: 'the answer toggle not rebuilt', file: 'unit-js/70-platform.js',
    from: "    if (q.type === 'value-input' || q.type === 'dnd' || (q.type === 'dropdown' && q.answerToggle !== false)) quizAnswerToggleAdd(n, q);", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'lab-final' }, expect: '[lab-final]' },
  { name: 'the toggle side forgotten', file: 'unit-js/70-platform.js',
    from: "    if (st.tgl === 'answer' && tb) { tb.click(); st.tgl = 'answer'; }", to: '',
    run: ['resume-flow.js'], env: { TAGS: 'lab-final-mine' }, expect: '[lab-final-mine]' },
  { name: 'the ended button re-enabled after a reload', file: 'unit-js/20-xapi.js',
    from: "  var btn = typeof lastScreenButton === 'function' ? lastScreenButton() : null;", to: '  var btn = null;',
    run: ['resume-flow.js'], env: { TAGS: 'ended' }, expect: '[ended]' },
  { name: 'a failed read does not close the writes', file: 'unit-js/40-resume.js',
    from: 'if (_resumeReadFailed) {', to: 'if (false) {',
    run: ['write-guard.js'], expect: 'FAIL' },
  { name: 'the -l preload dropped from a page', file: C1 + '03/index.html',
    from: '<link rel="preload" as="script" fetchpriority="high" href="https://lomdot.education.gov.il/metodica/720active/common/xapi-720-l.js">', to: '',
    run: ['write-guard.js'], expect: 'FAIL' },
];
const M = group === 'reporting' ? REPORTING : group === 'resume' ? RESUME : REPORTING.concat(RESUME);

const originals = {};
function restore() { Object.keys(originals).forEach(f => fs.writeFileSync(path.join(ROOT, f), originals[f])); }
process.on('exit', restore);
process.on('SIGINT', () => { restore(); process.exit(2); });

let pass = 0, fail = 0;
for (const m of M) {
  const f = path.join(ROOT, m.file);
  const src = originals[m.file] || fs.readFileSync(f);
  originals[m.file] = src;
  const text = src.toString('utf8');
  if (text.split(m.from).length !== 2) { console.log('  BROKEN  ' + m.name + ': anchor not found once in ' + m.file); fail++; continue; }
  fs.writeFileSync(f, text.replace(m.from, m.to));
  const r = spawnSync(process.execPath, [path.join(__dirname, m.run[0])].concat(m.run.slice(1)), {
    cwd: ROOT, env: Object.assign({}, process.env, m.env || {}), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  fs.writeFileSync(f, src);
  const out = (r.stdout || '') + (r.stderr || '');
  const caught = r.status !== 0 && out.includes(m.expect);
  if (caught) { pass++; console.log('  caught  ' + m.name); }
  else { fail++; console.log('  MISSED  ' + m.name + ' (exit ' + r.status + ')'); }
}
restore();
console.log('\nmutations: ' + pass + ' caught, ' + fail + ' missed');
process.exitCode = fail ? 1 : 0;
