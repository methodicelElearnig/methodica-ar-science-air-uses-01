/* NOT DEPLOYED. Writes the live Kata round files of methodica-ar-science-air-uses-01 (24.12.2026): the Hebrew unit's
   round set of 29.11.2026 with Arabic ids and new learners, plus 06-K (MOE Monday 13741397308) and two Slow 4G rounds.
   The learner is the unit's own _test/drive.js (page handlers only), embedded as base64.
     node _test/kata-rounds/make-rounds.js [day, default 1224]   -> rounds/*.txt
     M720_LINK_TOOL=<New-KataLaunchLinks.ps1> M720_KATA_KEYFILE=<key file> node _test/kata-probe.mjs <round.txt> <out.json>
   A re-run needs a new day (new learner ids), otherwise the learner has already finished. */
'use strict';
const fs = require('fs'), path = require('path');
const B64 = Buffer.from(require('../drive.js'), 'utf8').toString('base64');
const LOAD = `eval(decodeURIComponent(escape(atob("${B64}"))))`;
const BASE = 'https://lomdot.education.gov.il/metodica/720/ar/science/air-uses/01/methodica-ar-science-air-uses-01-';
const DAY = process.argv[2] || '1224';
const OUT = path.join(__dirname, 'rounds'); fs.mkdirSync(OUT, { recursive: true });
const END = (screen, btn) => { const b = btn || 'lastScreenButton()'; const e = `@expect currentScreen === ${screen} && ${b}.disabled === true`; return ['@wait 1500', e, '@mark', '@reload', '@nonew', e]; };
const walk = (plans, plan) => `window.__t = __drive.walk(${JSON.stringify(plans || {})}, { plan: ${JSON.stringify(plan || 'right')} })`;
const wrong = (...n) => walk(Object.fromEntries(n.map(x => [x, 'wrong'])));
/* the multi-select key clicked in REVERSE order: the response must not change */
const REV = n => `(function () { var q = QUESTIONS.find(function (x) { return x.screen === ${n}; }); q.correctSet.slice().reverse().forEach(function (id) { quizSelect(${n}, document.querySelector('#q${n} .scq-opt[data-id="' + id + '"]')); }); quizCheck(${n}); })()`;
/* what the learner sees on the screen, for a before / after reload comparison */
const LOOK = `window.__look = function () { var o = []; document.querySelectorAll('.screen.active .scq-opt, .screen.active .dd-select, .screen.active .dnd-token, .screen.active .dnd-zone, .screen.active .quiz-feedbox').forEach(function (e) { o.push([e.className.replace(/ ?(anim|enter|reveal|is-in|hint)[\\w-]*/g, ''), e.value || '', e.textContent.trim().slice(0, 60), !!e.disabled].join('|')); }); return o.join('\\n'); }`;
const R = {
  '01-RIGHT': { c: '01', expect: 'true 1', steps: ['@expect currentScreen === 0', LOAD, walk({ 15: 'skip' }), '@wait 1200', '@expect currentScreen === 15 && quizState[9].done === true',
    '@mark', '@reload', '@nonew', '@expect currentScreen === 15 && quizState[9].done === true && quizState[15].done === false', LOAD, walk(), ...END(22)] },
  '01-WRONG': { c: '01', expect: 'true 0', steps: [LOAD, walk({}, 'wrong'), ...END(22)] },
  '02-RIGHT': { c: '02', expect: 'true 1', steps: ['@expect currentScreen === 23', LOAD, walk({ 27: 'skip' }), '@wait 1200', '@expect currentScreen === 27',
    '@mark', '@reload', '@nonew', '@expect currentScreen === 27 && quizState[26].done === true && quizState[27].done === false', LOAD, walk(), ...END(30)] },
  '02-K': { c: '02', expect: 'true 0.667', steps: [LOAD, wrong(24, 25), ...END(30)] },
  '02-K1': { c: '02', expect: 'false 0.5', steps: [LOAD, wrong(24, 25, 26), ...END(30)] },
  '03-RIGHT': { c: '03', expect: 'true 1', steps: [LOAD, walk(), ...END(38)] },
  '03-K': { c: '03', expect: 'true 0.75', steps: [LOAD, wrong(32), ...END(38)] },
  '03-K1': { c: '03', expect: 'false 0.5', steps: [LOAD, wrong(32, 33), ...END(35, 'stopButton()')] },
  '03-STOP': { c: '03', expect: 'false 0', steps: [LOAD, walk({}, 'wrong'), ...END(35, 'stopButton()')] },
  '04-RIGHT': { c: '04', expect: 'true', steps: [LOAD, walk(), ...END(40)] },
  '05-RIGHT': { c: '05', expect: 'true 1', steps: [LOAD, walk({ 45: 'skip' }), '@expect currentScreen === 45', REV(45), '@wait 600', '@expect quizState[45].done === true', walk(), ...END(50)] },
  '05-K': { c: '05', expect: 'true 0.6', steps: [LOAD, wrong(42, 43), ...END(50)] },
  '05-K1': { c: '05', expect: 'false 0.4', steps: [LOAD, wrong(42, 43, 44), ...END(50)] },
  '06-RIGHT': { c: '06', expect: 'true 1', steps: [LOAD, walk(), ...END(56)] },
  '06-K': { c: '06', expect: 'true 0.75', steps: [LOAD, wrong(53), ...END(56)] },
  '06-K1': { c: '06', expect: 'false 0.5', steps: [LOAD, wrong(53, 54), ...END(56)] },
  '07-RIGHT': { c: '07', expect: 'true 1', steps: [LOAD, walk(), ...END(62)] },
  '07-K': { c: '07', expect: 'true 0.75', steps: [LOAD, wrong(59), ...END(62)] },
  '07-K1': { c: '07', expect: 'false 0.5', steps: [LOAD, wrong(59, 60), ...END(62)] },
  '01-SLOW4G': { c: '01', net: 1, expect: 'none', steps: [LOAD, walk({ 9: 'skip' }), LOOK, `__drive.answer(9, 'wrong'); quizCheck(9)`, '@wait 1500', `sessionStorage.setItem('snap', __look())`, '@wait 6000',
    '@mark', '@reload', '@expect currentScreen === 9 && quizState[8].done === true', LOOK, `@expect __look() === sessionStorage.getItem('snap')`, '@nonew'] },
  '02-SLOW4G': { c: '02', net: 1, expect: 'none', steps: [LOAD, walk({ 25: 'skip' }), LOOK, `__drive.answer(25, 'wrong'); quizCheck(25)`, '@wait 1500', `sessionStorage.setItem('snap', __look())`, '@wait 6000',
    '@mark', '@reload', '@expect currentScreen === 25 && quizState[24].done === true', LOOK, `@expect __look() === sessionStorage.getItem('snap')`, '@nonew'] },
};
for (const k of Object.keys(R)) { const r = R[k];
  fs.writeFileSync(path.join(OUT, `ar-sau01-${k}.txt`), [`# comp ${BASE}${r.c}/`, `# student M720-QA-SAU01-AR${k.replace('-', '')}-${DAY}`, `# expect ${r.expect}`, ...(r.net ? ['# net slow4g'] : []), ...r.steps].join('\n') + '\n'); }
console.log(Object.keys(R).length + ' rounds, learners …-' + DAY);
