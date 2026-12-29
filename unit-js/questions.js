'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01 - question configs (SCIENCE, האוויר)
   ONE array for the whole unit; each component builds only its own range
   (window.PART_CONFIG in script.js). Copy, keys and feedback come from
   docs/forensics/slides-*.md - read from the deck XML + render, not inferred.
   Feedback / hint line breaks = the deck's own popups rendered on-canvas
   (docs/forensics/popup-lines-*.md).
   Hint policy and attempts = the slide NOTES; a hint button the notes contradict is a
   leftover (Elad 03.11: "if the notes say no hint ... someone didnt remove the button").
   Unstated attempts = 2, 1 on a drag (house defaults).
   ═══════════════════════════════════════════════════════════════════ */

/* the approved Tooltip (Figma 2045:20271, temp-volume tvTip): an info button beside the
   word, the panel opens on hover / focus / tap */
const AU_INFO_ICON = '<svg class="term-info-icon" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><rect width="15" height="15" rx="7.5" fill="#019DE5"/><path d="M7.12219 12.327C6.89019 12.327 6.69419 12.293 6.53419 12.225C6.37819 12.157 6.26419 12.063 6.19219 11.943C6.12019 11.819 6.09419 11.673 6.11419 11.505C6.13419 11.325 6.16219 11.105 6.19819 10.845C6.23819 10.585 6.28019 10.293 6.32419 9.969C6.37219 9.645 6.42419 9.295 6.48019 8.919C6.53619 8.543 6.59019 8.151 6.64219 7.743C6.69819 7.335 6.75419 6.919 6.81019 6.495L6.11419 6.165L6.19819 5.691L8.28019 5.397L8.57419 5.535L7.78219 10.995C7.76219 11.139 7.77019 11.249 7.80619 11.325C7.84219 11.397 7.90019 11.433 7.98019 11.433C8.05219 11.433 8.13019 11.411 8.21419 11.367C8.30219 11.319 8.41419 11.239 8.55019 11.127L8.70619 11.493C8.66219 11.553 8.57219 11.649 8.43619 11.781C8.30419 11.913 8.12819 12.037 7.90819 12.153C7.68819 12.269 7.42619 12.327 7.12219 12.327ZM7.84219 4.593C7.60619 4.593 7.40419 4.505 7.23619 4.329C7.07219 4.153 6.99619 3.947 7.00819 3.711C7.02019 3.419 7.11619 3.173 7.29619 2.973C7.48019 2.773 7.72619 2.673 8.03419 2.673C8.29819 2.673 8.50819 2.759 8.66419 2.931C8.82019 3.099 8.89619 3.293 8.89219 3.513C8.88819 3.817 8.79819 4.073 8.62219 4.281C8.44619 4.489 8.18619 4.593 7.84219 4.593Z" fill="white"/></svg>';
const auTip = (term, tip) =>
  `<span class="tooltip-word">${term}<button type="button" class="term-info" aria-label="${tip.replace(/<br>/g, ' ')}"` +
  ` onclick="event.stopPropagation()">${AU_INFO_ICON}<span class="term-tooltip">${tip}</span></button></span>`;

/* ═══ component 01 · deck 14-16 · the gas tests (MixedAnswerQuestion: dropdowns in a table).
   The experiment is the question's `content` (markup here, behaviour in unit.js auLab*):
   drag a tool onto the jar, watch the reaction, the matching table cell unlocks. Notes:
   any order, repeatable; צדקתי? after all 3 cells; one attempt. The deck draws a key and
   both popups, so the table IS checked (notes "report only" = flagged). ═══ */
const AU_TOOLS = [
  { id: 'flame', label: 'عود خشبي مشتعل', img: 'tool-flame.png', alt: 'عود خشبي مشتعل' },
  { id: 'lime', label: 'ماء الجير', img: 'tool-limewater.png', alt: 'أنبوب اختبار فيه ماء الجير' },
  { id: 'ember', label: 'عود خشبي بجمرة', img: 'tool-ember.png', alt: 'عود خشبي في طرفه جمرة متوهّجة' },
];
const AU_GAS = {
  o2: { name: 'أكسجين', flash: 'left:19.05%;top:42.38%;width:51.67%;height:25.29%', jar: 'jar-oxygen.png', jarAlt: 'وعاء زجاجي عليه ملصق «أكسجين (O₂)»' },
  co2: { name: 'ثاني أكسيد الكربون', flash: 'left:19.05%;top:42.53%;width:58.10%;height:25.34%', jar: 'jar-co2.png', jarAlt: 'وعاء زجاجي عليه ملصق «ثاني أكسيد الكربون (CO₂)»' },
  h2: { name: 'هيدروجين', flash: 'left:26.90%;top:42.04%;width:49.52%;height:25.26%', jar: 'jar-hydrogen.png', jarAlt: 'وعاء زجاجي عليه ملصق «هيدروجين (H₂)»' },
};
/* the option lists in the deck's order (14/15); 16 types להבה נכבית / גחלת נכבית and the
   option `כפי שהיה` - unified to one wording, flagged in OPEN-QUESTIONS-comp01 */
const AU_POOLS = [
  ['يُسمع صوت فرقعة صغير', 'يشتدّ اللهب ويشتعل بقوة', 'انطفأ اللهب'],
  ['يبقى الماء صافيًا', 'يصبح الماء عكرًا'],
  ['انطفأت الجمرة', 'تشتعل الجمرة', 'تبقى الجمرة كما كانت'],
];
const auToolImg = (t, h) => `<img loading="lazy" src="assets/img/${t.img}" alt="${t.alt}" style="height:${h}px" data-no-zoom>`;
function auGasTable(gas) {
  return `<table class="car-table au-gas-table">
    <colgroup><col style="width:100px"><col style="width:218px"><col style="width:250px"><col style="width:214px"></colgroup>
    <thead><tr><th colspan="4">جدول النتائج</th></tr></thead>
    <tbody>
      <tr class="au-gas-pics"><td></td>${AU_TOOLS.map(t => `<td>${auToolImg(t, t.id === 'lime' ? 70 : 74)}<span class="au-pic-cap">${t.label}</span></td>`).join('')}</tr>
      <tr><th scope="row">${AU_GAS[gas].name}</th><td>{{0}}</td><td>{{1}}</td><td>{{2}}</td></tr>
    </tbody>
  </table>`;
}
/* QA 03.11: the limewater is drawn in the jar PICTURE's own pixel space (same viewBox, same
   contain fit as the img), between its inner walls and on its floor ellipse - the jars are seen
   slightly from above, so the floor and the surface are ellipses, not a flat box.
   w,h = image size; l,r = inner walls; cy,ry = floor ellipse; rise = full level above the floor. */
const AU_LIQ = {
  o2: { w: 420, h: 597, l: 48, r: 333, cy: 512, ry: 18, rise: 95 },
  co2: { w: 420, h: 663, l: 46, r: 361, cy: 568, ry: 18, rise: 106 },
  h2: { w: 420, h: 578, l: 80, r: 356, cy: 496, ry: 17, rise: 93 },
};
function auLiqSvg(gas) {
  const g = AU_LIQ[gas];
  return `<svg class="au-liq" viewBox="0 0 ${g.w} ${g.h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="auLiqC-${gas}" x1="0" x2="1"><stop offset="0" stop-color="#7FB8DD" stop-opacity=".55"/><stop offset=".3" stop-color="#BFE0F4" stop-opacity=".42"/><stop offset=".7" stop-color="#C8E5F6" stop-opacity=".42"/><stop offset="1" stop-color="#7FB8DD" stop-opacity=".55"/></linearGradient>
      <linearGradient id="auLiqM-${gas}" x1="0" x2="1"><stop offset="0" stop-color="#C9C9C2"/><stop offset=".3" stop-color="#EDEDE8"/><stop offset=".7" stop-color="#F2F2EE"/><stop offset="1" stop-color="#C9C9C2"/></linearGradient>
    </defs>
    <path class="au-liq-body" fill="url(#auLiqC-${gas})"/>
    <path class="au-liq-body au-liq-milk" fill="url(#auLiqM-${gas})"/>
    <ellipse class="au-liq-top" cx="${(g.l + g.r) / 2}" rx="${(g.r - g.l) / 2}"/>
  </svg>`;
}
function auGasLab(gas) {
  const g = AU_GAS[gas];
  return `<div class="au-lab" id="au-lab-${gas}" data-gas="${gas}">
    <div class="au-jar" data-drop="jar">
      <img loading="lazy" class="au-jar-img" src="assets/img/${g.jar}" alt="${g.jarAlt}" data-no-zoom>
      ${auLiqSvg(gas)}
      <span class="au-jar-flash" style="${g.flash}" aria-hidden="true"></span>
    </div>
    <div class="au-tools">
      ${AU_TOOLS.map(t => `<div class="au-tool-slot" data-tool="${t.id}">
        <button type="button" class="au-tool" data-tool="${t.id}" aria-label="${t.label}: جرّوه إلى الوعاء">
          <img loading="lazy" src="assets/img/${t.img}" alt="" data-no-zoom>
          <span class="au-flame" aria-hidden="true"></span><span class="au-glow" aria-hidden="true"></span><span class="au-smoke" aria-hidden="true"></span>
        </button>
        <span class="au-tool-label">${t.id === 'ember' ? auTip(t.label, 'أُشعل عود خشبي ثم<br>أُطفئ، وما زال<br>طرفه متوهّجًا.') : t.label}</span>
      </div>`).join('')}
    </div>
    <p class="au-lab-status" aria-live="polite"></p>
  </div>`;
}
function auGasQ(screen, gas, lead, key) {
  const g = AU_GAS[gas];
  return {
    screen, type: 'dropdown', secClass: 'au-gas-q', gas,
    stem: `<h2 class="au-title">كيف نتعرّف على نوع الغاز؟</h2>
      <p class="au-instr"><strong>${lead}. جرّوا أداة الاختبار إلى الوعاء، وراقبوا التفاعل، ثم املأوا جدول النتائج.</strong></p>`,
    layout: auGasTable(gas),
    blanks: AU_POOLS.map((pool, i) => ({ pool, correct: key[i], placeholder: 'اختاروا إجابة' })),
    content: auGasLab(gas),
    maxAttempts: 1, hintPolicy: 'none', answerToggle: true,
    fb: {
      correct: { title: 'ممتاز!', body: `<p>ملأتم جدول النتائج الخاص ب${gas === 'co2' ? 'ثاني أكسيد الكربون بشكل صحيح.' : 'ال' + g.name + ' بشكل صحيح.'}</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>يمكن مشاهدة الحل الصحيح في الجدول.</p>` },
    },
  };
}

/* the warm-up pair (deck 28 "שתי שאלות קלילות לחימום"): a 2-station stepper, as
   character-materials-02's warm-up. The deck's frozen 6-station picture is a leftover. */
const AU_WARM = i => ({ group: 'c01w', index: i, total: 2 });

/* component 02 stepper: 6 questions (deck 32 "נענה על 6 שאלות") */
const AU_PRAC = i => ({ group: 'c02', index: i, total: 6 });
/* component 03 (deck 41-48): the deck's own 6-station stepper - 4 questions, the deck 46 break,
   then 2 harder ones (41 says "4 שאלות", 46 "עוד 2") */
/* 25.11 (producer): the bar showed 6 on both runs. Two bars now: the basic practice = 4 questions (deck 42-45),
   after the break 'סטנדרטי ב' = 2 questions (deck 47-48). */
const AU_PRAC3 = i => ({ group: 'c03a', index: i, total: 4 });
const AU_PRAC3B = i => ({ group: 'c03b', index: i, total: 2 });
/* component 05 (deck 53-62): "5 שאלות מתקדמות" - 57+58 = question 4 א/ב, 60-62 = question 5
   א/ב/ג (62's notes: "שאלה 5 סעיף ג מתוך 5"); the video 59 carries none */
const AU_CH = i => ({ group: 'c05', index: i, total: 5 });
/* components 06-07 (deck 64-76): the two peak questions - no stepper (notes "שאלת שיא: אין סרגל
   שאלות"), the last part of each ends on סיימתי. The altitude table is ONE source (deck 73 / 76);
   deck 75 shows its own variant with the added ** row. */
const AU_ALT_ROWS = [['0 (شاطئ البحر)', '20.9%', '1.23'], ['2,000', '20.9%', '1.01'], ['3,500', '20.9%', '0.86'], ['5,000', '20.9%', '0.74']];
const auAltTable = (cls, head0 = 'الارتفاع <br>(متر)', rows = AU_ALT_ROWS) => `<table class="car-table au-alt-table ${cls}">
      <thead><tr><th>${head0}</th><th>الأكسجين <br>(بالنسبة المئوية)</th><th>كثافة الهواء <br>(غرام لكل لتر)</th></tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
/* the term's explanation inside a drag card: a span (a card is a button - no button inside it), opens on hover */
const AU_TENT_TIP = `<span class="tooltip-word au-card-tip">خيمة الأكسجين<span class="term-info">${AU_INFO_ICON}<span class="term-tooltip">خيمة الأكسجين في محطة بحث جبلية هي حجرة مغلقة شبه محكمة، مخصّصة لضبط مستوى الأكسجين أو ضغط الهواء لمن يمكثون فيها</span></span></span>`;
const AU_VALID = [`<span class="au-card-txt">5,000 م: ‎34% أكسجين، عينة<br>أُخذت عند فتحة ${AU_TENT_TIP}</span>`, '5,000 م: ‎20.9% أكسجين،<br>عينة أُخذت في منطقة مفتوحة', '3,500 م: ‎20.9% أكسجين،<br>عينة أُخذت في منطقة مفتوحة'];
/* deck 56 bank cards - the zones' `groups` compare these exact strings */
const AU_EV = [
  /* QA 26.11 (ds 44): the bank is mixed - it stood in key order (3 strong, then 2 weak) */
  'كان التغيير واضحًا جدًا للعين',
  'ظهرت العكارة مع<br>ثاني أكسيد الكربون وليس<br>مع الغازات الأخرى',
  'أُجري الاختبار<br>بدقة وفق التعليمات',
  'ظهرت النتيجة نفسها<br>مرارًا وتكرارًا',
  'بقي ماء الجير صافيًا<br>في اختبار الضبط بالهواء العادي',
];
/* a point-selection picture: points are .scq-opt (engine marks them); x/y = the point's
   centre in the picture's own px (the picture is 659 wide on the stage); label chip to its left */
function auPointMap(screen, src, alt, pts) {
  return `<div class="au-pmap"><img class="au-pmap-img" src="${src}" alt="${alt}" data-no-zoom>` + pts.map(p =>
    `<span class="scq-opt au-pt" role="radio" aria-checked="false" tabindex="0" data-id="${p.id}" style="top:${p.y}px"
       aria-label="${p.label}" onclick="quizSelect(${screen}, this)"
       onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();quizSelect(${screen}, this);}">
       <span class="scq-opt-text au-pt-label">${p.label}</span><span class="au-pt-dot" aria-hidden="true"></span></span>`).join('') + `</div>`;
}
const QUESTIONS = [
  /* ── screens 7-9 · deck 14-16 · the three gas tests ── */
  auGasQ(7, 'o2', 'نبدأ بالأكسجين', ['يشتدّ اللهب ويشتعل بقوة', 'يبقى الماء صافيًا', 'تشتعل الجمرة']),
  auGasQ(8, 'co2', 'ننتقل إلى ثاني أكسيد الكربون', ['انطفأ اللهب', 'يصبح الماء عكرًا', 'انطفأت الجمرة']),
  /* Elad 25.11 (ds 9, איציק): in hydrogen the ember goes OUT - key 'גחלת כבתה' (was 'נשארת כפי שהיתה') */
  auGasQ(9, 'h2', 'ننتقل إلى الهيدروجين', ['يُسمع صوت فرقعة صغير', 'يبقى الماء صافيًا', 'انطفأت الجمرة']),

  /* ── screen 15 · deck 23 · back to the cave: one `זוהה:` select per sample card.
     Notes: hint always. Attempts not stated: 2. Key = the green highlights (CO2 / air / air),
     agrees with both popups. The deck lists the options in two orders - card 1's order is
     used on all three (flagged). ── */
  {
    screen: 15, type: 'dropdown', secClass: 'au-cave-q',
    stem: `<h2 class="au-title">نعود إلى اللغز في المغارة:</h2>
      <p>لفهم ما حدث في المغارة، أخذوا 3 عينات غاز من 3 مناطق مختلفة:<br>قرب الأرض (بارتفاع الكلب)، وعلى ارتفاع متوسط (بارتفاع المرشد)، وخارج المغارة.<br> وأجروا على كل عينة الاختبارات الثلاثة لمعرفة نوع الغاز فيها.<br> <strong>استعينوا بما تعلّمتم، وتأمّلوا النتائج، وحدّدوا الغاز الموجود في كل عينة. هل تحتاجون إلى مساعدة؟ اضغطوا على التلميح.</strong></p>`,
    layout: `<div class="au-samples">
      <div class="au-sample"><p><strong>العينة 1:</strong><br>قرب الأرض (بارتفاع الكلب)</p>
        <p class="au-sample-res">ماء الجير: أصبح عكرًا<br>عود خشبي مشتعل: انطفأ<br>عود خشبي بجمرة: انطفأت الجمرة</p>
        <label class="au-sample-pick"><span>تم التعرّف على:</span>{{0}}</label></div>
      <div class="au-sample"><p><strong>العينة 2:</strong><br>ارتفاع متوسط (بارتفاع المرشد)</p>
        <p class="au-sample-res">ماء الجير: بقي صافيًا<br>عود خشبي مشتعل: لم يحدث تغيير<br>عود خشبي بجمرة: لم يشتعل من جديد</p>
        <label class="au-sample-pick"><span>تم التعرّف على:</span>{{1}}</label></div>
      <div class="au-sample"><p><strong>العينة 3:</strong><br>خارج المغارة (عينة الضبط)</p>
        <p class="au-sample-res">ماء الجير: بقي صافيًا<br>عود خشبي مشتعل: لم يحدث تغيير<br>عود خشبي بجمرة: لم يشتعل من جديد</p>
        <label class="au-sample-pick"><span>تم التعرّف على:</span>{{2}}</label></div>
    </div>`,
    blanks: [
      { pool: ['ثاني أكسيد الكربون', 'الأكسجين', 'الهيدروجين', 'الهواء'], correct: 'ثاني أكسيد الكربون' },
      { pool: ['ثاني أكسيد الكربون', 'الأكسجين', 'الهيدروجين', 'الهواء'], correct: 'الهواء' },
      { pool: ['ثاني أكسيد الكربون', 'الأكسجين', 'الهيدروجين', 'الهواء'], correct: 'الهواء' },
    ],
    maxAttempts: 2, hintPolicy: 'always',
    hint: { body: `<p>كيف نحدّد الغاز الذي تحتويه كل عينة؟</p><p class="au-gap">الأكسجين: العود الخشبي ذو الجمرة يشتعل من جديد.<br>ثاني أكسيد الكربون: ماء الجير يتعكّر واللهب ينطفئ.<br>الهيدروجين: يُسمع صوت فرقعة صغير عند تقريب لهب.<br>الهواء: لا تظهر هذه التفاعلات المميِّزة.</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>ظهرت في العينة 1 علامات تدلّ على ثاني أكسيد الكربون، بينما أعطت العينتان 2 و3 نتائج مشابهة لنتائج الهواء العادي.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>ظهرت في العينة 1 علامات تدلّ على ثاني أكسيد الكربون، بينما أعطت العينتان 2 و3 نتائج مشابهة لنتائج الهواء العادي.</p>` },
    },
  },

  /* ── screen 21 · deck 29 · warm-up 1 (SingleChoiceQuestion + picture). Notes: hint after
     the first attempt -> 2 attempts. Key = option 2 חנקן (green pill), agrees with feedback. ── */
  {
    screen: 21, step: AU_WARM(1), type: 'single', secClass: 'au-img-q au-q21',
    stem: `<p><strong>ما الغاز الذي يشكّل معظم الهواء الذي نتنفّسه؟</strong></p>`,
    options: [
      { id: 'a', html: 'أكسجين' },
      { id: 'b', html: 'نيتروجين' },
      { id: 'c', html: 'ثاني أكسيد الكربون' },
      { id: 'd', html: 'هيدروجين' },
    ],
    correct: 'b',
    /* Elad 25.11 (ds 21): the feedback shows the air chart from the start of the unit - small, inside the panel
       (a plain ring, no labels: they would be under 18px), with the zoom chip in its middle. The chip opens the
       full chart (.au-q21-pie below, the hidden source the zoom overlay clones). The photo stays. auQ21Sync */
    content: `<img loading="lazy" class="au-q-img" src="assets/img/teen-breathing.jpg" alt="فتى مغمض العينين يستنشق الهواء أمام سماء زرقاء." data-no-zoom>
      <div class="au-q21-pie" role="img" aria-label="مخطط تركيب الهواء: نيتروجين ‎78%، أكسجين ‎21%، غازات أخرى ‎1%." hidden>
        <div class="au-donut-ro" id="s21-pie"></div>
        <ul class="au-q21-legend" aria-hidden="true"><li><i style="background:#14112A"></i>النيتروجين</li><li><i style="background:#7326D1"></i>الأكسجين</li><li><i style="background:#9313AB"></i>غازات أخرى</li></ul>
      </div>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>تذكّروا المخطط الدائري الذي رأيتموه.<br>أيّ غاز كان المكوّن الأكبر في الهواء؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح!', body: `<div class="au-fb-row"><p>النيتروجين هو الغاز الأكثر شيوعًا في الهواء، ويشكّل نحو ‎78% منه.<br>أما الأكسجين، الضروري للتنفّس، فيشكّل نحو ‎21% فقط، وتوجد باقي الغازات بكميات قليلة جدًا.</p><span class="au-fb-pie" data-air-pie></span></div>` },
      wrong: { title: 'أخطأتم، لا تيأسوا، ففي كل تعلّم توجد أخطاء أيضًا.', body: `<div class="au-fb-row"><p>النيتروجين هو الغاز الأكثر شيوعًا في الهواء، ويشكّل نحو ‎78% منه.<br>أما الأكسجين، الضروري للتنفّس، فيشكّل نحو ‎21% فقط، وتوجد باقي الغازات بكميات قليلة جدًا.</p><span class="au-fb-pie" data-air-pie></span></div>` },
    },
  },

  /* ── screen 22 · deck 30 · warm-up 2 (drag from a word bank). Notes: no hint (the drawn
     button is a leftover). 2 attempts (Elad 19.11). Key = מתלקח מחדש. ── */
  {
    screen: 22, step: AU_WARM(2), type: 'dnd', secClass: 'au-img-q au-dnd-q au-q22',
    reusable: false, bankFirst: false,
    stem: `<p><strong>أكملوا الجملة من بنك الكلمات:</strong></p>`,
    layout: `<p class="au-dnd-sentence">عندما نُدخل عودًا خشبيًا بجمرة إلى وعاء مملوء بالأكسجين،<br>فإنّ العود {{0}}</p>`,
    tokens: ['يشتعل من جديد', 'ينطفئ فورًا', 'يتغيّر لونه', 'يبرد'],
    zones: [{ correct: 0 }],
    content: `<img loading="lazy" class="au-q-img" src="assets/img/jar-ember.jpg" alt="وعاء زجاجي عليه ملصق «أكسجين»، وبجانبه عود خشبي طرفه متوهّج." data-no-zoom>`,
    /* Elad 19.11 (dslide 22): 2 attempts */
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>يشتعل العود الخشبي ذو الجمرة من جديد في الأكسجين، وهذه هي العلامة المميِّزة للتعرّف على الأكسجين.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>يشتعل العود الخشبي ذو الجمرة من جديد في الأكسجين، وهذه هي العلامة المميِّزة للتعرّف على الأكسجين.</p>` },
    },
  },

  /* ══ component 02 · זמן תרגול · deck 32-39 -> screens 24-30 (03.11.26) ══
     Stepper c02 = the deck's "נענה על 6 שאלות": 37 + 38 are parts א / ב of question 5 (one
     station, it resolves when both are answered). Pictures sit on the deck's own rects
     (.au-pq layout; stem 790 wide at the deck's 450,130). Notes decide hints (33, 34, 35, 38
     "אין רמז"; 36, 37, 39 after the first attempt). Attempts not stated: choice = 2 (house),
     drag = 1 (standing). Popup lines = docs/forensics/popup-lines-33-39.md. */
  {
    screen: 24, step: AU_PRAC(1), type: 'single', secClass: 'au-pq au-pq-24',
    stem: `<p>أمامكم مخطط دائري لتركيب الهواء: قطاع كبير (نحو ‎78%)، وقطاع متوسط (نحو ‎21%)،<br>وقطاع صغير جدًا (نحو ‎1%، وفيه الأرغون وثاني أكسيد الكربون).</p>
      <p class="au-gap"><strong>أيّ جملة صحيحة وفق ما تعلّمنا؟</strong></p>`,
    options: [
      { id: 'a', html: 'القطاع المتوسط هو الأكسجين، أي أنّ نحو خُمس الهواء أكسجين' },
      { id: 'b', html: 'القطاع الكبير هو الأكسجين، ولذلك نتمكّن من التنفّس بسهولة' },
      { id: 'c', html: 'القطاع الصغير جدًا هو الأكسجين، ولذلك يجب أن نتنفّس بعمق شديد' },
      { id: 'd', html: 'تختلف القطاعات الثلاثة في حجمها، لأن الهواء خليط متجانس' },
    ],
    correct: 'a',
    content: `<div class="au-pq-img au-donut-ro" id="s24-pie" role="img" aria-label="مخطط دائري بثلاثة قطاعات: ‎78% و‎21% و‎1%، دون أسماء الغازات."></div>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة!', body: `<p>الأكسجين يشكّل نحو ‎21% من الهواء، أي:<br>نحو خُمسه.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.<br>الإجابة الصحيحة معروضة.', body: `<p>الأكسجين يشكّل نحو ‎21% من الهواء، أي:<br>نحو خُمسه.</p>` },
    },
  },
  {
    screen: 25, step: AU_PRAC(2), type: 'dnd', secClass: 'au-pq-dnd',
    reusable: false, bankFirst: false,
    stem: `<p><strong>جرّوا كل غاز إلى نتيجة الاختبار المميِّزة له:</strong></p>`,
    layout: `<table class="car-table au-match-table">
      <thead><tr><th>{{0}}</th><th>{{1}}</th><th>{{2}}</th></tr></thead>
      <tbody><tr><td>العود الخشبي ذو الجمرة يشتعل من جديد</td><td>ماء الجير الصافي يصبح عكرًا</td><td>صوت فرقعة قصير عند تقريب لهب<br>من فوهة أنبوب الاختبار</td></tr></tbody>
    </table>`,
    tokens: ['هيدروجين', 'ثاني أكسيد الكربون', 'أكسجين'],
    zones: [{ correct: 2 }, { correct: 1 }, { correct: 0 }],
    maxAttempts: 2, hintPolicy: 'none',   /* QA 12.11 (Elad, dslide 25): two attempts */
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'أحسنتم!', body: `<p>طابقتم بشكل صحيح بين كل غاز ونتيجة الاختبار المميِّزة له:<br>الأكسجين: العود الخشبي ذو الجمرة يشتعل من جديد.<br>ثاني أكسيد الكربون: ماء الجير يتعكّر.<br>الهيدروجين: صوت فرقعة قصير عند فوهة أنبوب الاختبار.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>هذه هي النتائج المميِّزة التي نلاحظها في الاختبارات:<br>الأكسجين: العود الخشبي ذو الجمرة يشتعل من جديد.<br>ثاني أكسيد الكربون: ماء الجير يتعكّر.<br>الهيدروجين: صوت فرقعة قصير عند فوهة أنبوب الاختبار.</p>` },
    },
  },
  {
    /* QA 03.11.26: every answer on one line (the deck's two <br>s dropped) */
    screen: 26, step: AU_PRAC(3), type: 'single', secClass: 'au-pq au-pq-26',
    stem: `<p>خلال تجربة في المختبر، أُدخِل عود خشبي بجمرة إلى الوعاء أ، فاشتعل العود بلهب.<br>بعد ذلك أُدخِل عود خشبي بجمرة إلى الوعاء ب، فانطفأ العود.</p>
      <p class="au-gap"><strong>بناءً على الغازات التي اختبرتموها في التجربة، أيّ استنتاج يستند إلى نتائج الاختبار؟</strong></p>`,
    options: [
      { id: 'a', html: `يوجد أكسجين في الوعاء ب ولا يوجد في الوعاء أ، فاللهب يدلّ على أن الأكسجين نفد` },
      { id: 'b', html: `يوجد أكسجين في الوعاء أ، ويوجد في الوعاء ب غاز لا يسمح بالاحتراق` },
      { id: 'c', html: `يوجد أكسجين في كلا الوعاءين، والفرق ناتج عن أن العود برد في هذه الأثناء` },
      { id: 'd', html: `لا يمكن استنتاج شيء، فالعود الخشبي ذو الجمرة ليس أداة قياس علمية` },
    ],
    correct: 'b',
    content: `<div class="au-jars-pic"><img loading="lazy" class="au-pq-img" src="assets/img/jars-ember-test.jpg" alt="وعاءان زجاجيان في كل منهما عود خشبي: يحترق العود في الأيمن بلهب، أما في الأيسر فهو منطفئ ويتصاعد منه دخان رفيع." data-no-zoom><span class="au-jar-tag au-jar-tag--a">الوعاء أ</span><span class="au-jar-tag au-jar-tag--b">الوعاء ب</span></div>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح جدًا!', body: `<p>اشتعل العود الخشبي ذو الجمرة من جديد في الوعاء أ، ولذلك يمكن الاستنتاج أنه يحتوي على أكسجين.<br>أما في الوعاء ب فقد انطفأ العود، أي أنه يحتوي على غاز لا يدعم الاحتراق. ولتحديد هذا الغاز بالضبط، يجب إجراء اختبارات إضافية.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>اشتعل العود الخشبي ذو الجمرة من جديد في الوعاء أ، ولذلك يمكن الاستنتاج أنه يحتوي على أكسجين.<br>أما في الوعاء ب فقد انطفأ العود، أي أنه يحتوي على غاز لا يدعم الاحتراق. ولتحديد هذا الغاز بالضبط، يجب إجراء اختبارات إضافية.</p>` },
    },
  },
  {
    screen: 27, step: AU_PRAC(4), type: 'single', secClass: 'au-pq au-pq-27',
    stem: `<p>اختبر أربعة طلاب وعاءً يحتوي على غاز مجهول. بعد الاختبار،<br>شرح كل واحد منهم كيف توصّل إلى أن الوعاء يحتوي على أكسجين.</p>
      <p class="au-gap"><strong>أيّ الطلاب بنى استنتاجه على الأدلة العلمية الأكثر إقناعًا؟</strong></p>`,
    options: [
      { id: 'a', html: 'دانا: أدخلت عودًا خشبيًا بجمرة إلى الوعاء، فاشتعل العود من جديد،<br>ولذلك استنتجت أن في الوعاء أكسجينًا' },
      { id: 'b', html: 'نورا: كرّرت اختبار العود الخشبي ذي الجمرة مرتين، فاشتعل العود من جديد،<br>ولذلك استنتجت أن هناك أكسجينًا' },
      { id: 'c', html: 'يزن: كرّر الاختبار وحصل على النتيجة نفسها، أما في وعاء الضبط<br>فلم يشتعل العود من جديد' },
      { id: 'd', html: 'يوسف: أضاف ماء الجير إلى الوعاء، فبقي صافيًا، ولذلك استنتج<br>أن في الوعاء أكسجينًا' },
    ],
    correct: 'c',
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>فكّروا فيما يمكن أن يعزّز الاستنتاج: هل يكفي الحصول على النتيجة مرة واحدة، أم من الأفضل التأكّد من أنها تتكرّر ومقارنتها باختبار إضافي؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>بنى يزن استنتاجه بأفضل طريقة.<br>فقد كرّر الاختبار، وقارن النتيجة باختبار في الهواء العادي قبل أن يستنتج أن في الوعاء أكسجينًا.<br>وبذلك عزّز الأدلة التي استند إليها.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>بنى يزن استنتاجه بأفضل طريقة.<br>فقد كرّر الاختبار، وقارن النتيجة باختبار في الهواء العادي قبل أن يستنتج أن في الوعاء أكسجينًا.<br>وبذلك عزّز الأدلة التي استند إليها.</p>` },
    },
  },
  {
    screen: 28, step: AU_PRAC(5), type: 'single', secClass: 'au-pq au-pq-28',
    stem: `<p>توجد في مختبر الحاسوب طفّاية خاصة معلّقة لإطفاء الحرائق في الأجهزة الكهربائية.<br>عند تشغيلها، يخرج منها غاز لا يترك بقايا.</p>
      <p class="au-gap"><strong>أ. أيّ غاز برأيكم ترشّه الطفّاية؟</strong></p>`,
    options: [
      { id: 'a', html: 'أكسجين' },
      { id: 'b', html: 'هواء مضغوط' },
      { id: 'c', html: 'هيدروجين' },
      { id: 'd', html: 'ثاني أكسيد الكربون' },
    ],
    correct: 'd',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/lab-extinguisher.jpg" alt="مختبر حاسوب، وعلى الجدار طفّاية حريق حمراء ولافتة «طفّاية لإطفاء الحرائق في الأجهزة الكهربائية»." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>أيّ غاز من الغازات التي تعلّمنا عنها لا يدعم الاحتراق ويمكنه إطفاء النار؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>ثاني أكسيد الكربون لا يدعم الاحتراق، ولذلك يمكنه إطفاء النار.<br>ولهذا السبب يُستخدم في بعض طفّايات الحريق.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>ثاني أكسيد الكربون لا يدعم الاحتراق، ولذلك يمكنه إطفاء النار.<br>ولهذا السبب يُستخدم في بعض طفّايات الحريق.</p>` },
    },
  },
  {
    screen: 29, step: AU_PRAC(5), type: 'single', secClass: 'au-pq au-pq-29',
    stem: `<p><strong>ب. برأيكم، كيف يساعد ثاني أكسيد الكربون في إطفاء النار؟</strong></p>`,
    options: [
      { id: 'a', html: 'يحوّل المادة المشتعلة إلى مادة غير قابلة للاشتعال' },   /* 25.11 (איציק): the cooling distractor was partly true */
      { id: 'b', html: 'لا يدعم الاحتراق ويُبعد عن اللهب الأكسجين الذي يحتاج إليه' },
      { id: 'c', html: 'يبلّل المادة المشتعلة ويطفئ اللهب' },
      { id: 'd', html: 'يحوّل الأكسجين إلى نيتروجين، وهو غاز لا يدعم الاحتراق' },
    ],
    correct: 'b',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/extinguisher-co2.png" alt="طفّاية حريق حمراء بفوهة سوداء وملصق «CO₂ طفّاية لإطفاء الحرائق»." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>ثاني أكسيد الكربون لا يدعم الاحتراق وهو أكثف من الهواء، ولذلك يشكّل طبقة غازية تُبعد الأكسجين عن اللهب.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>ثاني أكسيد الكربون لا يدعم الاحتراق وهو أكثف من الهواء، ولذلك يشكّل طبقة غازية تُبعد الأكسجين عن اللهب.</p>` },
    },
  },
  {
    /* PointSelectionHotspot (Figma 196:3349): the three points are .scq-opt, so selection,
       retry and the final marks are the single-choice engine's own; they live in `content`
       on the picture (the engine finds .scq-opt section-wide). */
    screen: 30, step: AU_PRAC(6), type: 'single', secClass: 'au-pq au-pq-30',
    stem: `<p>أمامكم رسم مقطعي لحفرة تخزين زراعية عميقة وجافة.<br>تتراكم في قاع الحفرة بقايا خضروات متعفّنة،<br>وينطلق منها ثاني أكسيد الكربون.</p>
      <p class="au-gap"><strong>حدّدوا على الرسم المنطقة التي سيكون فيها أعلى تركيز<br>لثاني أكسيد الكربون، ولذلك يكون البقاء فيها خطيرًا.</strong></p>`,
    options: [],
    correct: 'c',
    content: auPointMap(30, 'assets/img/storage-pit.jpg', 'مقطع لحفرة عميقة في الأرض، وفي قاعها بقايا خضروات.', [
      { id: 'a', label: 'فتحة الحفرة', y: 80 },
      { id: 'b', label: 'وسط الحفرة', y: 212 },
      { id: 'c', label: 'قاع الحفرة', y: 350 },
    ]),
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>هل تتذكّرون المغارة؟ فكّروا فيما تعلّمناه هناك عن سلوك ثاني أكسيد الكربون مقارنةً بالهواء في الأماكن التي لا يتجدّد فيها الهواء مدةً طويلة.</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح!', body: `<p>سيكون تركيز ثاني أكسيد الكربون في أعلى قيمه عند قاع الحفرة، قرب الخضروات المتعفّنة التي تُطلقه.<br>ثاني أكسيد الكربون أكثف من الهواء، لذلك قد يتراكم في الأماكن المنخفضة فيصبح البقاء فيها خطرًا على البشر والحيوانات.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>سيكون تركيز ثاني أكسيد الكربون في أعلى قيمه عند قاع الحفرة، قرب الخضروات المتعفّنة التي تُطلقه.<br>ثاني أكسيد الكربون أكثف من الهواء، لذلك قد يتراكم في الأماكن المنخفضة فيصبح البقاء فيها خطرًا على البشر والحيوانات.</p>` },
    },
  },

  /* ══ component 03 · זמן תרגול #2 · deck 41-48 -> screens 32-38 (03.11.26) ══
     Stepper c03 (6 stations: 42-45, then 47-48 after the deck 46 break). Notes decide hints:
     42 + 44 "אין רמז"; 43 + 45 from the start; 47 + 48 after the first attempt. Attempts not
     stated: choice = 2, drag = 1 (standing) - except deck 47, whose hint "after the first
     attempt" needs a second one. Popup lines = docs/forensics/popup-lines-42-48.md. The deck's
     "תרכובת" in the 42 / 45 feedback is kept verbatim, as on S3 (flagged, OPEN-QUESTIONS). */
  {
    screen: 32, step: AU_PRAC3(1), type: 'single', secClass: 'au-pq au-pq-32',
    stem: `<p><strong class="au-blue">مِمّ يتكوّن الهواء الذي نتنفّسه؟</strong></p>`,
    options: [
      { id: 'a', html: 'غاز واحد فقط' },
      { id: 'b', html: 'خليط من عدة غازات' },
      { id: 'c', html: 'غبار فقط' },
      { id: 'd', html: 'ثاني أكسيد الكربون' },
    ],
    correct: 'b',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/boy-breathing.jpg" alt="فتى مغمض العينين يتنفس الهواء في الخارج، وفي الخلفية أشجار ومنظر مدينة." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح جدًا!', body: `<p>الهواء ليس مادة واحدة، بل خليط من عدة غازات.</p><p>الغاز الرئيسي في خليط الهواء هو النيتروجين، يليه الأكسجين، وتوجد أيضًا كميات صغيرة من غازات أخرى.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>الهواء ليس مادة واحدة، بل خليط من عدة غازات.</p><p>الغاز الرئيسي في خليط الهواء هو النيتروجين، يليه الأكسجين، وتوجد أيضًا كميات صغيرة من غازات أخرى.</p>` },
    },
  },
  {
    /* ImageOnlyDragAndDrop: the zones are the table's body row (rtl: חמצן is the rightmost
       column); the bank = the deck's right-to-left order soda, chips, mask */
    screen: 33, step: AU_PRAC3(2), type: 'dnd', secClass: 'au-pq-dnd au-pq-33',
    reusable: false, bankFirst: false,
    stem: `<p>بناءً على ما تعلّمناه، يمكننا معرفة الغاز الذي يُستخدم في كل منتج من المنتجات التي في الصور.</p>
      <p><strong>جرّوا كل منتج إلى الغاز المناسب له:</strong></p>`,
    layout: `<table class="car-table au-prod-table">
      <thead><tr><th>أكسجين</th><th>ثاني أكسيد الكربون</th><th>نيتروجين</th></tr></thead>
      <tbody><tr><td>{{0}}</td><td>{{1}}</td><td>{{2}}</td></tr></tbody>
    </table>`,
    tokens: [
      `<img loading="lazy" class="au-prod" src="assets/img/product-soda.jpg" alt="كوب مشروب غازي داكن مع مكعبات ثلج" data-no-zoom>`,
      `<img loading="lazy" class="au-prod" src="assets/img/product-chips.jpg" alt="كيس رقائق بطاطس" data-no-zoom>`,
      `<img loading="lazy" class="au-prod" src="assets/img/product-oxygen-mask.jpg" alt="قناع أكسجين شفاف" data-no-zoom>`,
    ],
    zones: [{ correct: 2 }, { correct: 0 }, { correct: 1 }],
    maxAttempts: 2,   /* QA 12.11 (Elad, dslide 33): two attempts */ hintPolicy: 'always',
    hint: { body: `<p>فكّروا: أيّ غاز يُعطى لمن يجد صعوبة في التنفّس؟<br>وأيّ غاز يكوّن الفقاعات في المشروب؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<ul class="au-fb-list"><li><strong>الأكسجين</strong> يُستخدم في أقنعة الأكسجين.</li><li><strong>ثاني أكسيد الكربون</strong> يكوّن الفقاعات في المشروبات الغازية.</li><li><strong>النيتروجين</strong> يُستخدم لملء أكياس الوجبات الخفيفة ويساعد على الحفاظ على طزاجة الطعام.</li></ul>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<ul class="au-fb-list"><li><strong>الأكسجين</strong> يُستخدم في أقنعة الأكسجين.</li><li><strong>ثاني أكسيد الكربون</strong> يكوّن الفقاعات في المشروبات الغازية.</li><li><strong>النيتروجين</strong> يُستخدم لملء أكياس الوجبات الخفيفة ويساعد على الحفاظ على طزاجة الطعام.</li></ul>` },
    },
  },
  {
    screen: 34, step: AU_PRAC3(3), type: 'dnd', secClass: 'au-pq-dnd au-pq-34',
    reusable: false, bankFirst: false,
    stem: `<p><strong class="au-blue">أكملوا:</strong></p>`,
    layout: `<p class="au-dnd-sentence au-s34-sentence">الأكسجين {{0}} احتراق نار المخيم.</p>`,
    tokens: ['يدعم ويزيد', 'يُطفئ', 'يبرّد'],
    zones: [{ correct: 0 }],
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/campfire.jpg" alt="يجلس المراهقون ليلًا حول نار المخيم." data-no-zoom>`,
    maxAttempts: 1, hintPolicy: 'none',
    fb: {
      correct: { title: 'إجابة دقيقة!', body: `<p>الأكسجين يدعم الاحتراق ويزيده.<br>الأكسجين ليس الوقود نفسه، لكنه يشارك في الاحتراق ويُستهلك فيه. ومن دونه لا تستطيع النار أن تشتعل.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>الأكسجين يدعم الاحتراق ويزيده.<br>الأكسجين ليس الوقود نفسه، لكنه يشارك في الاحتراق ويُستهلك فيه. ومن دونه لا تستطيع النار أن تشتعل.</p>` },
    },
  },
  {
    screen: 35, step: AU_PRAC3(4), type: 'single', secClass: 'au-pq au-pq-35',
    stem: `<p>وصلت متنزِّهة إلى ارتفاع كبير وقالت:</p>
      <p>«إذا كان الأكسجين ما زال يشكّل نحو ‎21% من الهواء، فلماذا يصعب عليّ التنفّس أكثر؟»</p>
      <p class="au-gap"><strong>اختاروا الإجابة الصحيحة:</strong></p>`,
    options: [
      { id: 'a', html: 'الهواء أقل كثافة، ولذلك يدخل مع كل نفَس عدد أقل من جسيمات الأكسجين' },
      { id: 'b', html: 'نسبة الأكسجين أقل، ولذلك يدخل مع كل نفَس عدد أقل من جسيمات الأكسجين' },
      { id: 'c', html: 'الهواء أقل كثافة، ولذلك تصبح نسبة الأكسجين في الهواء أقل' },
      { id: 'd', html: 'نسبة الأكسجين تبقى على حالها تقريبًا، ولذلك يدخل مع كل نفَس المقدار نفسه من الأكسجين' },
    ],
    correct: 'a',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/hiker-altitude.jpg" alt="متنزِّهة بحقيبة ظهر وعصا مشي تتسلّق حافة جبل مغطاة بالثلوج فوق الغيوم." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'always',
    hint: { body: `<p>تذكّروا:<br>ماذا يحدث لكثافة الهواء كلما ارتفعنا؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'ممتاز!', body: `<p>حتى في الارتفاعات العالية، يشكّل الأكسجين حوالي ‎21% من الهواء.<br>لكن الهواء أقل كثافة، أي أن هناك عددًا أقل من جسيمات الهواء في الحجم نفسه.</p><p>لذلك يدخل مع كل نفَس أيضًا عدد أقل من جسيمات الأكسجين، ويصبح التنفّس أصعب.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>حتى في الارتفاعات العالية، يشكّل الأكسجين حوالي ‎21% من الهواء.<br>لكن الهواء أقل كثافة، أي أن هناك عددًا أقل من جسيمات الهواء في الحجم نفسه.</p><p>لذلك يدخل مع كل نفَس أيضًا عدد أقل من جسيمات الأكسجين، ويصبح التنفّس أصعب.</p>` },
    },
  },
  {
    /* one drop zone beside the coffee bag; the results table on the left (rtl: the gas column
       is the rightmost). Geresh ׳ everywhere (the deck's tokens type ASCII '). */
    screen: 37, step: AU_PRAC3B(1), type: 'dnd', secClass: 'au-pq-dnd au-pq-37',
    reusable: false, bankFirst: false,
    /* 25.11 (producer): new stem, hint and feedback wording */
    stem: `<p>يريد مصنع قهوة اختيار غاز يساعد على الحفاظ على جودة القهوة ونكهتها دون أن يتفاعل معها كيميائيًا.</p>
      <p>تم اختبار 3 غازات محتملة، والنتائج معروضة في الجدول.</p>
      <p class="au-gap"><strong>تأمّلوا النتائج، وفكّروا في الغاز الأنسب للحفاظ على جودة القهوة ونكهتها دون تفاعل كيميائي.</strong></p>`,
    layout: `<div class="au-coffee"><div class="au-coffee-slot">{{0}}</div><img loading="lazy" class="au-coffee-img" src="assets/img/coffee-bag.jpg" alt="كيس قهوة مكتوب عليه «قهوة»، وبجانبه حبوب بن." data-no-zoom></div>`,
    tokens: ['الغاز أ', 'الغاز ب', 'الغاز ج'],
    zones: [{ correct: 2 }],
    content: `<table class="car-table au-coffee-table">
      <thead><tr><th></th><th>الاختبار الذي تم إجراؤه</th><th>النتيجة</th></tr></thead>
      <tbody>
        <tr><th scope="row">الغاز أ</th><td>عود خشبي بجمرة</td><td>اشتعل العود من جديد</td></tr>
        <tr><th scope="row">الغاز ب</th><td>ماء الجير</td><td>أصبح ماء الجير عكرًا</td></tr>
        <tr><th scope="row">الغاز ج</th><td>عود خشبي بجمرة + ماء الجير</td><td>لم يشتعل العود، وبقي ماء الجير<br>صافيًا</td></tr>
      </tbody>
    </table>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>الغاز الذي لم يتفاعل في أي اختبار لن يتفاعل على الأرجح مع القهوة أيضًا.</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p>لم يُظهر الغاز ج أي تفاعل خاص في أي من الاختبارات.<br>وهو الغاز المناسب من بين الغازات الثلاثة في المختبر.</p><p>هذا الغاز هو النيتروجين، وهو لا يكاد يتفاعل عند ملامسة الطعام، ولذلك يُستخدم للحفاظ على جودة الطعام في العبوات.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>لم يُظهر الغاز ج أي تفاعل خاص في أي من الاختبارات.<br>وهو الغاز المناسب من بين الغازات الثلاثة في المختبر.</p><p>هذا الغاز هو النيتروجين، وهو لا يكاد يتفاعل عند ملامسة الطعام، ولذلك يُستخدم للحفاظ على جودة الطعام في العبوات.</p>` },
    },
  },
  {
    /* three results tables on the left (rtl, 2 columns); the options keep the deck's own
       two-line breaks (each is longer than the 790px column) */
    screen: 38, step: AU_PRAC3B(2), type: 'single', secClass: 'au-pq au-pq-38',
    stem: `<p>اختبرت باحثة غازًا غير معروف، والنتائج معروضة أمامكم على اليسار.</p>
      <p class="au-gap"><strong>أيّ صياغة تُعدّ حجةً علمية (ادعاء + دليل + تبرير)؟</strong></p>`,
    options: [
      { id: 'a', html: 'الغاز هو ثاني أكسيد الكربون، لأن التكرارين أعطيا النتائج نفسها،<br>ولذلك يمكن أن نكون واثقين من التعرّف عليه' },
      { id: 'b', html: 'الغاز هو ثاني أكسيد الكربون: أطفأ عودًا خشبيًا مشتعلًا وعكّر ماء الجير،<br>بخلاف عينة الضبط. النتائج مجتمعةً تتوافق مع ثاني أكسيد الكربون' },
      { id: 'c', html: 'الغاز هو ثاني أكسيد الكربون، لأنه أطفأ العود المشتعل،<br>وهي نتيجة تثبت أن الغاز ثاني أكسيد الكربون' },
    ],
    correct: 'b',
    content: `<div class="au-tests">
      <table class="car-table au-test-table">
        <thead><tr><th>اختبار 1</th><th>غاز غير معروف</th></tr></thead>
        <tbody><tr><td rowspan="2">عود خشبي مشتعل</td><td>انطفأ</td></tr><tr><td>انطفأ</td></tr></tbody>
      </table>
      <table class="car-table au-test-table">
        <thead><tr><th>اختبار 2</th><th>غاز غير معروف</th></tr></thead>
        <tbody><tr><td rowspan="2">ماء الجير</td><td>أصبح عكرًا</td></tr><tr><td>أصبح عكرًا</td></tr></tbody>
      </table>
      <table class="car-table au-test-table">
        <thead><tr><th>اختبار 3</th><th>هواء عادي (عينة الضبط)</th></tr></thead>
        <tbody><tr><td>عود خشبي مشتعل</td><td>استمرّ في الاشتعال</td></tr><tr><td>ماء الجير</td><td>بقي صافيًا</td></tr></tbody>
      </table>
    </div>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>ابحثوا عن إجابة لا تكتفي بتحديد نوع الغاز، بل تستخدم أيضًا نتائج الاختبارات لتشرح سبب هذا الاستنتاج.</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p>يمكن أن نحدّد أن العينة تحتوي على ثاني أكسيد الكربون: انطفأ العود وأصبح ماء الجير عكرًا، بخلاف عينة الضبط التي ظلّ فيها العود مشتعلًا وبقي ماء الجير صافيًا.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>يمكن أن نحدّد أن العينة تحتوي على ثاني أكسيد الكربون: انطفأ العود وأصبح ماء الجير عكرًا، بخلاف عينة الضبط التي ظلّ فيها العود مشتعلًا وبقي ماء الجير صافيًا.</p>` },
    },
  },

  /* ══ component 05 · בואו נאתגר את עצמנו · deck 53-62 -> screens 42-50 (03.11.26) ══
     Stepper c05 (5 questions). Notes decide hints: 54, 57, 58, 60, 61 "אין רמז" (the bulbs drawn
     on 58 and 60 are leftovers); 55 + 56 after the first attempt; 62 unstated -> after the first
     attempt (its hint card is drawn). Attempts not stated: choice = 2, drag = 1 (standing) - but
     56's hint "after the first attempt" needs a second one. Wrong titles are the deck's own.
     Popup lines = docs/forensics/popup-lines-54-62.md. */
  {
    screen: 42, step: AU_CH(1), type: 'single', secClass: 'au-pq au-pq-42',
    stem: `<p>نُدخل عودًا خشبيًا بجمرة إلى وعاءين:</p>
      <p>يحتوي الوعاء أ على هواء عادي، ويحتوي الوعاء ب على نيتروجين نقي.</p>
      <p>تبقى جمرة العود متّقدة في الوعاء أ، بينما يخبو العود وينطفئ في الوعاء ب.</p>
      <p class="au-gap"><strong>أيّ تفسير يصف بشكل صحيح الفرق بين النتيجتين؟</strong></p>`,
    options: [
      { id: 'a', html: 'انطفأ العود لأن النيتروجين يُطفئ الاحتراق' },
      { id: 'b', html: 'انطفأ العود لأن النيتروجين النقي لا يحتوي على أكسجين يدعم الاحتراق' },
      { id: 'c', html: 'انطفأ العود لأن تركيز النيتروجين في الوعاء مرتفع جدًا' },
      { id: 'd', html: 'يحترق العود لأن النيتروجين نفسه يدعم عملية الاحتراق' },
    ],
    correct: 'b',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/jars-air-nitrogen.jpg" alt="وعاءان زجاجيان مغلقان: «الوعاء أ: هواء عادي» و«الوعاء ب: نيتروجين نقي»." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>يحتوي الهواء العادي على أكسجين يدعم الاحتراق. أما وعاء النيتروجين النقي فلا أكسجين فيه، ولذلك يخبو العود وينطفئ.</p><p>لا يملك النيتروجين خاصية فريدة تُطفئ النار. انطفأ العود لأن الوعاء يخلو من الأكسجين اللازم لاستمرار الاحتراق.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>يحتوي الهواء العادي على أكسجين يدعم الاحتراق. أما وعاء النيتروجين النقي فلا أكسجين فيه، ولذلك يخبو العود وينطفئ.</p><p>لا يملك النيتروجين خاصية فريدة تُطفئ النار. انطفأ العود لأن الوعاء يخلو من الأكسجين اللازم لاستمرار الاحتراق.</p>` },
    },
  },
  {
    /* the companion + its density reminder stand bottom-left from the start (deck: bubble to
       its RIGHT, tail at the head - there is no room above it under the test tubes) */
    screen: 43, step: AU_CH(2), type: 'single', secClass: 'au-pq au-pq-43',
    stem: `<p>يوجد في المختبر أنبوبا اختبار مفتوحان: أحدهما يحتوي على ثاني أكسيد الكربون، والآخر على الهيدروجين.</p>
      <p>نريد التعرّف على كل غاز بعود خشبي مشتعل: يحترق الهيدروجين محدثًا «فرقعة»،<br>ويُطفئ ثاني أكسيد الكربون اللهب.</p>
      <p class="au-gap"><strong>إلى أيّ جزء من أنبوب الاختبار يجب تقريب العود لإجراء الاختبارين كما ينبغي؟</strong></p>`,
    options: [
      { id: 'a', html: 'يبقى ثاني أكسيد الكربون والهيدروجين في قاع أنبوبَي الاختبار،<br>ولذلك يجب إجراء الاختبارين داخل أنبوب الاختبار' },
      { id: 'b', html: 'يميل ثاني أكسيد الكربون إلى البقاء في الأسفل، بينما يميل الهيدروجين إلى الصعود فورًا.<br>لذلك يُجرى اختبار الهيدروجين قرب فوهة أنبوب الاختبار' },
      { id: 'c', html: 'يميل الهيدروجين إلى البقاء في الأسفل، بينما يميل ثاني أكسيد الكربون إلى الصعود.<br>لذلك يُجرى اختبار الهيدروجين داخل أنبوب الاختبار' },
      { id: 'd', html: 'يميل الغازان إلى الصعود والخروج من أنبوبَي الاختبار، ولذلك يجب<br>إجراء الاختبارين قرب فوهتيهما' },
    ],
    correct: 'b',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/tubes-co2-hydrogen.jpg" alt="أنبوبا اختبار مفتوحان: الأيسر فيه غاز مزرقّ في الأسفل وسهم يشير إلى أسفل، والأيمن فيه غاز مصفرّ في الأعلى وسهم يشير إلى أعلى." data-no-zoom>
      <div class="character-widget au-s43-widget">
        <div class="speech-bubble au-s43-bubble">هل تتذكرون؟ تميل المادة الأكثف إلى الهبوط<br>في المادة الأقل كثافة. وللغازات أيضًا<br>كثافات مختلفة. هذا ترتيبها<br>من الأكثف إلى الأقل كثافة:<br>ثاني أكسيد الكربون ← الهواء ← الهيدروجين</div>
        <img loading="lazy" src="../unit-assets/img/character-smart.png" alt="الشخصية المرافقة، وحش فروي بلون فيروزي يرتدي نظارة مستديرة" data-char-pose="standing" data-no-zoom>
      </div>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>تخيّلوا أننا أطلقنا كلًّا من الغازين في الهواء: في أيّ اتجاه سيتحرك الغاز الأكثف من الهواء، وفي أيّ اتجاه سيتحرك الغاز الأقل كثافة منه؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>كثافة ثاني أكسيد الكربون أكبر من كثافة الهواء، ولذلك يميل إلى البقاء في المناطق المنخفضة.</p><p>أما الهيدروجين فهو أقل كثافة من الهواء بكثير، ولذلك يميل إلى الصعود.</p><p>لذلك نقرّب اللهب في اختبار الهيدروجين من فوهة أنبوب الاختبار، أي إلى المكان الذي يصعد إليه الغاز.</p>` },
      wrong: { title: 'أخطأتم، كل خطأ هو خطوة إلى الأمام في الطريق.', body: `<p>كثافة ثاني أكسيد الكربون أكبر من كثافة الهواء، ولذلك يميل إلى البقاء في المناطق المنخفضة.</p><p>أما الهيدروجين فهو أقل كثافة من الهواء بكثير، ولذلك يميل إلى الصعود.</p><p>لذلك نقرّب اللهب في اختبار الهيدروجين من فوهة أنبوب الاختبار، أي إلى المكان الذي يصعد إليه الغاز.</p>` },
    },
  },
  {
    /* five cards into two REGIONS of the rtl table (right = מחזק, 3 slots; left = לא מספיק,
       2 slots) - `groups` take the cards in any order within their region */
    screen: 44, step: AU_CH(3), type: 'dnd', secClass: 'au-pq-dnd au-pq-44',
    reusable: false, bankFirst: false,
    stem: `<p>أيّ الجمل التالية تجعل نتيجة الاختبار دليلًا علميًا؟</p>
      <p><strong>جرّوا كل جملة إلى المكان المناسب:</strong></p>`,
    layout: `<table class="car-table au-ev-table">
      <thead><tr><th>✓ تعزّز الدليل</th><th>✕ غير كافية بذاتها</th></tr></thead>
      <tbody><tr><td><div class="au-zstack">{{0}}{{1}}{{2}}</div></td><td><div class="au-zstack">{{3}}{{4}}</div></td></tr></tbody>
    </table>`,
    tokens: AU_EV,
    zones: [{ correct: 1 }, { correct: 4 }, { correct: 3 }, { correct: 0 }, { correct: 2 }],
    groups: [
      { zones: [0, 1, 2], want: [AU_EV[1], AU_EV[3], AU_EV[4]] },
      { zones: [3, 4], want: [AU_EV[0], AU_EV[2]] },
    ],
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>ابحثوا عن أدلة تجيب عن ثلاثة أسئلة: هل تكررت النتيجة؟ وهل تميّز النتيجة غازًا معيّنًا؟ وماذا حدث في اختبار المقارنة؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>كي نبني استنتاجًا علميًا، من المهم أن تتكرر النتيجة، وأن تكون هناك مقارنة مع عينة الضبط، وأن يكون التفاعل مميِّزًا للغاز الذي نختبره.</p><p>النتيجة الواضحة للعيان أو التنفيذ الدقيق للاختبار لا يكفيان وحدهما لبناء استنتاج صالح.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>كي نبني استنتاجًا علميًا، من المهم أن تتكرر النتيجة، وأن تكون هناك مقارنة مع عينة الضبط، وأن يكون التفاعل مميِّزًا للغاز الذي نختبره.</p><p>النتيجة الواضحة للعيان أو التنفيذ الدقيق للاختبار لا يكفيان وحدهما لبناء استنتاج صالح.</p>` },
    },
  },
  {
    screen: 45, step: AU_CH(4), type: 'multi', secClass: 'au-pq au-pq-45',
    stem: `<p>يقترح أربعة من أعضاء الفريق في مصنع لإنتاج طفّايات الحريق ما يُستحسن فحصه أو تحسينه.</p>
      <p>يهدف بعض الاقتراحات إلى فهم ظاهرة علمية، ويهدف بعضها الآخر إلى تطوير حلّ لحاجة إنسانية.</p>
      <p class="au-gap"><strong>أ. أيّ الاقتراحات تصوغ سؤالًا علميًا؟</strong></p>
      <p><strong>حدّدوا جميع الإجابات الصحيحة.</strong></p>`,
    options: [
      { id: 'a', html: 'نفحص لماذا يُطفئ ثاني أكسيد الكربون الاحتراق' },
      { id: 'b', html: 'نطوّر طفّاية أخفّ وزنًا يستطيع الأطفال رفعها' },
      { id: 'c', html: 'نحسّن الأنبوب بحيث يخرج الغاز بضغط منتظم' },
      { id: 'd', html: 'نفحص ما إذا كان تعكّر ماء الجير يعتمد على كمية الغاز' },
    ],
    correctSet: ['a', 'd'],
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/extinguisher-team.jpg" alt="أربعة من أعضاء الفريق بملابس العمل يتشاورون في المصنع، وبجانبهم طفّايات حريق." data-no-zoom>`,
    maxAttempts: 1,   /* QA 26.11 (ds 45): the marks show what is right, so one attempt only */ hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'ممتاز!', body: `<p>لا نحاول في البحث العلمي تحسين المنتج فورًا، بل نحاول أولًا أن نفهم ما يحدث ولماذا.</p><p>لذلك فإن «لماذا يُطفئ ثاني أكسيد الكربون الاحتراق؟» و«هل يعتمد تعكّر ماء الجير على كمية الغاز؟» سؤالان علميان يمكن البحث فيهما.</p><p>أما الطفّاية الأخفّ وزنًا أو الأنبوب المحسَّن فهما حلّان تكنولوجيان لحاجة إنسانية.</p>` },
      wrong: { title: 'هذا خطأ. الإجابات الصحيحة معروضة.', body: `<p>لا نحاول في البحث العلمي تحسين المنتج فورًا، بل نحاول أولًا أن نفهم ما يحدث ولماذا.</p><p>لذلك فإن «لماذا يُطفئ ثاني أكسيد الكربون الاحتراق؟» و«هل يعتمد تعكّر ماء الجير على كمية الغاز؟» سؤالان علميان يمكن البحث فيهما.</p><p>أما الطفّاية الأخفّ وزنًا أو الأنبوب المحسَّن فهما حلّان تكنولوجيان لحاجة إنسانية.</p>` },
    },
  },
  {
    /* the feedback is a LINK to the explanation video on the next screen (notes + the 58
       thread); the options keep the deck's own two-line breaks (longer than the column) */
    screen: 46, step: AU_CH(4), type: 'single', secClass: 'au-pq au-pq-46',
    stem: `<p>ميّزتم في البند أ بين الاقتراحات التي هدفها البحث في ظاهرة والاقتراحات التي هدفها تحسين الطفّاية.</p>
      <p class="au-gap"><strong>ب. ماذا يمكن أن نستنتج من ذلك عن الفرق بين العلم والتكنولوجيا؟</strong></p>`,
    options: [
      { id: 'a', html: 'يسعى العلم إلى فهم الظواهر وتفسيرها، وتسعى التكنولوجيا<br>إلى تطوير الحلول وتحسينها لتلبية الاحتياجات' },
      { id: 'b', html: 'يسعى العلم إلى البحث في المواد والظواهر، وتسعى التكنولوجيا<br>إلى البحث في الأجهزة والمنتجات التي يصنعها الإنسان' },
      { id: 'c', html: 'يسعى العلم إلى إيجاد حلول للمشكلات اليومية، وتسعى التكنولوجيا<br>إلى فهم ظواهر الطبيعة وتفسيرها' },
      { id: 'd', html: 'يسعى العلم إلى إنتاج معرفة جديدة عن العالم، وتسعى التكنولوجيا<br>إلى فحص ما إذا كانت هذه المعرفة صحيحة فعلًا' },
    ],
    correct: 'a',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/extinguisher-test-ar2.jpg" alt="طفّاية مكتوب عليها «طفّاية حريق» ترشّ على نار في منشأة اختبار؛ بجانبها شاشة تعرض 14.2، ولوح كتابة وحاسوب محمول عليه رسوم بيانية." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p><a href="#" class="au-fb-link" onclick="auVideoPopOpen(); return false;">اضغطوا هنا</a> لمشاهدة فيديو توضيحي.</p><p><strong>للمتابعة، يجب مشاهدة الفيديو حتى نهايته.</strong></p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p><a href="#" class="au-fb-link" onclick="auVideoPopOpen(); return false;">اضغطوا هنا</a> لمشاهدة فيديو توضيحي.</p><p><strong>للمتابعة، يجب مشاهدة الفيديو حتى نهايته.</strong></p>` },
    },
  },
  {
    /* the drop target is the jar picture itself (one slot on it, under its "?" label); bank 2x2
       on the right, read right -> left, top -> bottom */
    screen: 48, step: AU_CH(5), type: 'dnd', secClass: 'au-pq-dnd au-pq-48',
    reusable: false, bankFirst: false,
    stem: `<p>يريد مزارع النزول إلى بئر ماء قديمة وجافة.</p>
      <p>خوفًا من أن يكون ثاني أكسيد الكربون قد تراكم في البئر، أنزل أولًا حبلًا مربوطًا بشمعة مشتعلة. انطفأت الشمعة قرب القاع.</p>
      <p>دعاكم إلى التعرّف على عينة من الغاز الذي جُمع من البئر.</p>
      <p class="au-gap"><strong>أ. أيّ زوج من الاختبارات يتضمّن اختبارًا خاصًا بالأكسجين واختبارًا خاصًا بثاني أكسيد الكربون؟</strong></p>
      <p><strong>جرّوا زوج الاختبارات المناسب إلى الوعاء.</strong></p>`,
    layout: `<div class="au-jar-drop"><img loading="lazy" class="au-jar-img" src="assets/img/jar-unknown.jpg" alt="وعاء زجاجي عليه ملصق يحمل علامة استفهام." data-no-zoom><div class="au-jar-slot">{{0}}</div></div>`,
    /* QA 03.11.26: two lines per card so card = slot = 240 wide fits INSIDE the jar's glass */
    tokens: ['عود خشبي بجمرة +<br>ماء الجير', 'عود خشبي بجمرة +<br>عود خشبي مشتعل', 'عود خشبي بجمرة +<br>لهب عند فوهة الوعاء', 'ماء الجير +<br>لهب عند فوهة الوعاء'],
    zones: [{ correct: 0 }],
    maxAttempts: 2, hintPolicy: 'none',   /* Elad 19.11 (dslide 48): two attempts */
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>يتيح ماء الجير اختبار ما إذا كان الغاز ثاني أكسيد الكربون، ويتيح العود الخشبي ذو الجمرة اختبار ما إذا كان أكسجينًا.</p><p>الجمع بين الاختبارين سيساعد على التعرف على الغاز المجهول.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>يتيح ماء الجير اختبار ما إذا كان الغاز ثاني أكسيد الكربون، ويتيح العود الخشبي ذو الجمرة اختبار ما إذا كان أكسجينًا.</p><p>الجمع بين الاختبارين سيساعد على التعرف على الغاز المجهول.</p>` },
    },
  },
  {
    /* two pictures on the deck's rects: the jar + limewater tube, and the ember splint the deck
       draws rotated 72.6° pointing at the jar (white made transparent, as the deck's clrChange) */
    screen: 49, step: AU_CH(5), type: 'single', secClass: 'au-pq au-pq-49',
    stem: `<p>اخترتم في البند أ اختبارين للتعرّف على الغاز.</p>
      <p class="au-gap"><strong>ب. لماذا يمكن أن يوفّر الجمع بين اختبارين دليلًا أقوى من اختبار واحد؟</strong></p>`,
    options: [
      { id: 'a', html: 'لأن الاختبارين يجعلان كل نتيجة أدق' },
      { id: 'b', html: 'لأن الاختبارين يوفّران أدلة أكثر للتعرّف على الغاز' },
      { id: 'c', html: 'لأن الاختبارين يمنعان احتمال الخطأ في النتيجة' },
      { id: 'd', html: 'لأن الاختبارين يجب أن يُظهرا دائمًا النتيجة نفسها' },
    ],
    correct: 'b',
    content: `<img loading="lazy" class="au-pq-img au-s49-jar" src="assets/img/jar-limewater.jpg" alt="وعاء عليه ملصق يحمل علامة استفهام، وبجانبه أنبوب اختبار فيه سائل أبيض عكر." data-no-zoom>
      <img loading="lazy" class="au-pq-img au-s49-ember" src="assets/img/ember-splint.png" alt="عود خشبي في طرفه جمرة متوهّجة." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح جدًا!', body: `<p>يفحص كل اختبار خاصية مختلفة للغاز.<br>وعندما يدعم اختباران مختلفان التعرّف نفسه، يستند الاستنتاج إلى أكثر من دليل واحد، ولذلك يكون أكثر رسوخًا.</p>` },
      wrong: { title: 'أخطأتم، وهذا أمر طبيعي تمامًا، فهكذا بالضبط نتعلّم.', body: `<p>يفحص كل اختبار خاصية مختلفة للغاز.<br>وعندما يدعم اختباران مختلفان التعرّف نفسه، يستند الاستنتاج إلى أكثر من دليل واحد، ولذلك يكون أكثر رسوخًا.</p>` },
    },
  },
  {
    /* three report pills side by side, each over its report card (deck columns 295 wide,
       right -> left = דוח א׳, ב׳, ג׳) */
    screen: 50, step: AU_CH(5), type: 'single', secClass: 'au-pq au-pq-50',
    stem: `<p>وُجدت في المختبر أسطوانة غاز مُحي ملصقها، ويجب التعرّف على ما بداخلها.</p>
      <p>أعطت الاختبارات النتائج نفسها مرتين:</p>
      <ul class="au-stem-list"><li>عود خشبي بجمرة: لم يشتعل من جديد.</li><li>لهب عند فوهة الأسطوانة: يُسمع صوت فرقعة صغير.</li></ul>
      <p class="au-gap"><strong>ج. أيّ تقرير يعرض الاستنتاج والقرار المناسبين للأدلة؟</strong></p>`,
    options: [
      { id: 'a', html: 'التقرير أ' },
      { id: 'b', html: 'التقرير ب' },
      { id: 'c', html: 'التقرير ج' },
    ],
    correct: 'a',
    content: `<div class="au-reports">
      <div class="au-report"><p><strong>هذا هيدروجين.</strong></p><p>يدعم صوت الفرقعة الصغير هذا التعرّف، ولذلك يجب وضع علامة على الأسطوانة وإبعادها عن مصدر النار.</p></div>
      <div class="au-report"><p><strong>هذا هيدروجين.</strong></p><p>يدعم صوت الفرقعة الصغير هذا التعرّف، ولذلك يمكن استخدام الأسطوانة كالمعتاد.</p></div>
      <div class="au-report"><p><strong>هذا أكسجين.</strong></p><p>لم يشتعل العود الخشبي ذو الجمرة من جديد، ولذلك يجب إبعاد الأسطوانة عن مصدر النار.</p></div>
    </div>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>راجعوا نتيجتي الاختبار: ما الذي تتيح لكم كل منهما استبعاده، وماذا يمكن أن تستنتجوا عند الربط بينهما؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p>تؤدي نتيجتا الاختبار معًا إلى استنتاج أن الغاز هو الهيدروجين. ولأنه قابل للاشتعال، يجب إبعاد الأسطوانة عن مصدر النار.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة مُشار إليها.', body: `<p>تؤدي نتيجتا الاختبار معًا إلى استنتاج أن الغاز هو الهيدروجين. ولأنه قابل للاشتعال، يجب إبعاد الأسطوانة عن مصدر النار.</p>` },
    },
  },

  /* ══ components 06-07 · שאלות הערכה · deck 66-69 -> screens 53-56, deck 73-76 -> 59-62 ══
     Notes decide hints: after the first attempt on 66, 68, 69, 74, 75; none on 67, 73, 76.
     Attempts not stated: choice / dropdown = 2, drag = 1 (67) - 68 and 75 get 2 (hint after the
     first attempt). Wrong titles are the deck's own. Popup lines = popup-lines-66-76.md. */
  {
    screen: 53, type: 'single', secClass: 'au-pq au-pq-53',
    stem: `<p><strong>أ. وفقًا للجدول، ما المشترك بين الكيسين اللذين فسدت فيهما الوجبة الخفيفة؟</strong></p>`,
    options: [
      { id: 'a', html: 'نسبة الأكسجين منخفضة مقارنةً ببقية الأكياس' },
      { id: 'b', html: 'كانا آخر كيسين فُحصا' },
      { id: 'c', html: 'نسبة الأكسجين مرتفعة جدًا مقارنةً ببقية الأكياس' },
      { id: 'd', html: 'لا شيء مشترك بينهما' },
    ],
    correct: 'c',
    content: `<table class="car-table au-bags-table">
      <thead><tr><th></th><th>نسبة الأكسجين (%)</th><th>حالة الوجبة الخفيفة: فاسدة/سليمة</th></tr></thead>
      <tbody>
        <tr><td>الكيس 1</td><td>0.5</td><td>سليمة</td></tr><tr><td>الكيس 2</td><td>0.4</td><td>سليمة</td></tr>
        <tr><td>الكيس 3</td><td>8.0</td><td>فاسدة</td></tr><tr><td>الكيس 4</td><td>0.6</td><td>سليمة</td></tr>
        <tr><td>الكيس 5</td><td>7.5</td><td>فاسدة</td></tr><tr><td>الكيس 6</td><td>0.5</td><td>سليمة</td></tr>
      </tbody>
    </table>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>ابحثوا عمّا تشترك فيه الأكياس التي فسدت فيها الوجبة الخفيفة، وقارنوها بالأكياس التي بقيت فيها سليمة.</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p>كانت نسبة الأكسجين أعلى بشكل ملحوظ في الأكياس التي فسدت فيها الوجبة الخفيفة.</p><p>نستنتج من ذلك أنّ ارتفاع نسبة الأكسجين مرتبط بفساد الوجبة الخفيفة.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>كانت نسبة الأكسجين أعلى بشكل ملحوظ في الأكياس التي فسدت فيها الوجبة الخفيفة.</p><p>نستنتج من ذلك أنّ ارتفاع نسبة الأكسجين مرتبط بفساد الوجبة الخفيفة.</p>` },
    },
  },
  {
    /* OrderedDragAndDrop: 4 numbered slots on the right, the bank SHUFFLED (notes "בסדר
       מבולגן" - the deck draws it in key order), picture on the left */
    screen: 54, type: 'dnd', secClass: 'au-pq-dnd au-pq-54',
    reusable: false, bankFirst: false,
    stem: `<p>يقدّم لكم فريق الجودة معلومات إضافية:</p>
      <p>يمكن للأكسجين أن يتفاعل مع الدهون الموجودة في الوجبة الخفيفة فيُفسدها، أمّا النيتروجين فيكاد لا يتفاعل مع الطعام.</p>
      <p class="au-gap"><strong>ب. رتّبوا تسلسل الأحداث الذي قد يفسّر سبب ورود شكاوى بشأن وجبات خفيفة تالفة:</strong></p>`,
    layout: `<div class="au-seq">${[0, 1, 2, 3].map(i => `<div class="au-seq-row"><span class="au-seq-n">${i + 1}</span>{{${i}}}</div>`).join('')}</div>`,
    tokens: ['الأكسجين يتفاعل مع الدهون في الوجبة الخفيفة', 'يتضرّر إحكام إغلاق الكيس', 'الوجبة الخفيفة يتغيّر طعمها', 'يدخل الأكسجين إلى الكيس'],
    zones: [{ correct: 1 }, { correct: 3 }, { correct: 0 }, { correct: 2 }],
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/snack-bag-open.jpg" alt="كيس «مملكة المقرمشات» مفتوح، والوجبات الخفيفة منسكبة منه." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'none',   /* QA 12.11 (Elad, dslide 54): two attempts */
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح جدًا!', body: `<p>تضرّر إحكام إغلاق الكيس أولًا، ونتيجة لذلك دخل الأكسجين إلى الكيس. تفاعل الأكسجين مع الدهون في الوجبة الخفيفة، ولذلك تغيّر طعمها.</p>` },
      wrong: { title: 'الإجابة ليست صحيحة بالكامل. الإجابة الصحيحة معروضة.', body: `<p>تضرّر إحكام إغلاق الكيس أولًا، ونتيجة لذلك دخل الأكسجين إلى الكيس. تفاعل الأكسجين مع الدهون في الوجبة الخفيفة، ولذلك تغيّر طعمها.</p>` },
    },
  },
  {
    /* three labelled slots (טענה / ראיה / נימוק) on the right, 4 cards in a 2x2 bank (one is a
       distractor), picture on the left */
    screen: 55, type: 'dnd', secClass: 'au-pq-dnd au-pq-55',
    reusable: false, bankFirst: false,
    stem: `<p>يحتاج فريق الجودة إلى أن يقدّم لمدير المصنع استنتاجًا مبنيًا على الفحص.</p>
      <p class="au-gap"><strong>ج. ابنوا حجة علمية: جرّوا البطاقة المناسبة إلى كل مكان.</strong></p>`,
    layout: `<div class="au-arg">
      <div class="au-arg-row"><span class="au-arg-label">الادعاء:</span>{{0}}</div>
      <div class="au-arg-row"><span class="au-arg-label">الدليل من الفحص:</span>{{1}}</div>
      <div class="au-arg-row"><span class="au-arg-label">التبرير العلمي:</span>{{2}}</div>
    </div>`,
    tokens: ['الأكسجين الموجود في الأكياس تسبّب في فساد الوجبة الخفيفة', 'الأكسجين يتفاعل مع الدهون في الوجبة الخفيفة وقد يؤدي إلى فسادها', 'بلغت نسبة الأكسجين في الأكياس التي فسدت نحو ‎8%، مقارنةً بنحو ‎0.5% في الأكياس السليمة', 'تم إجراء الفحص على عدة أكياس وليس على كيس واحد فقط'],
    zones: [{ correct: 0 }, { correct: 2 }, { correct: 1 }],
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/snack-lab.jpg" alt="تفحص عاملة المختبر كيس «مملكة المقرمشات»؛ وعلى الطاولة جهاز قياس ولوح كتابة." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>ابدأوا من الدليل: ما الفرق الواضح بين الأكياس التي فسدت والأكياس السليمة؟ والآن فكّروا أيّ ادعاء يمكن أن يعزّزه هذا الفرق، وأيّ معلومة علمية تفسّر العلاقة بينهما؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح جدًا!', body: `<p>البنية الصحيحة للحجة العلمية:</p><p><strong>الادعاء:</strong> الأكسجين الموجود في الأكياس تسبّب في فساد الوجبة الخفيفة.</p><p><strong>الدليل:</strong> بلغت نسبة الأكسجين في الأكياس التي فسدت نحو ‎8%، مقارنةً بنحو ‎0.5% في الأكياس السليمة.</p><p><strong>التبرير:</strong> الأكسجين يتفاعل مع الدهون في الوجبة الخفيفة وقد يؤدي إلى فسادها.</p>` },
      wrong: { title: 'الإجابة ليست صحيحة بالكامل. الإجابة الصحيحة معروضة.', body: `<p>البنية الصحيحة للحجة العلمية:</p><p><strong>الادعاء:</strong> الأكسجين الموجود في الأكياس تسبّب في فساد الوجبة الخفيفة.</p><p><strong>الدليل:</strong> بلغت نسبة الأكسجين في الأكياس التي فسدت نحو ‎8%، مقارنةً بنحو ‎0.5% في الأكياس السليمة.</p><p><strong>التبرير:</strong> الأكسجين يتفاعل مع الدهون في الوجبة الخفيفة وقد يؤدي إلى فسادها.</p>` },
    },
  },
  {
    screen: 56, type: 'single', secClass: 'au-pq au-pq-56', nextLabel: 'انتهيت',
    stem: `<p>يقترح فريق الجودة أن يُفحص من الآن فصاعدًا كيس واحد فقط من كل دفعة.</p>
      <p class="au-gap"><strong>د. هل هذا اقتراح جيد؟ اختاروا الإجابة الأفضل تعليلًا.</strong></p>`,
    options: [
      { id: 'a', html: 'من المفيد فحص كيس واحد من كل دفعة، فإذا كان سليمًا،<br>فمن المرجّح أن تكون بقية أكياس الدفعة سليمة أيضًا' },
      { id: 'b', html: 'من المفيد فحص عدة أكياس من كل دفعة، فقد يظهر العيب<br>في بعض الأكياس فقط، ولذلك قد يفوّته فحص واحد' },
      { id: 'c', html: 'من المفيد فحص كيسين فقط يبدوان مشبوهين، فبذلك نركّز<br>على الأكياس التي يكون احتمال العثور على عيب فيها الأعلى' },
      { id: 'd', html: 'لا حاجة إلى فحص عدة أكياس من كل دفعة،<br>فبعد إصلاح آلة الإغلاق يمكن افتراض أنّ المشكلة قد حُلّت' },
    ],
    correct: 'b',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/snack-line.jpg" alt="خط إنتاج في المصنع، وعليه أكياس «مملكة المقرمشات» البنفسجية ووجبات خفيفة." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>فكّروا في ما قد يحدث إذا كان الكيس الوحيد الذي فحصناه سليمًا بالصدفة.</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'صحيح جدًا!', body: `<p>لاكتشاف عيب يظهر في بعض الأكياس فقط، لا يكفي فحص كيس واحد أو اختيار الأكياس المشبوهة وحدها.</p><p><strong>من المهم فحص عدد من الأكياس يمثّل الدفعة، والتأكد من أن النتائج تتكرر.</strong></p>` },
      wrong: { title: 'أخطأتم، وهذا أمر طبيعي تمامًا، فهكذا بالضبط نتعلّم.', body: `<p>لاكتشاف عيب يظهر في بعض الأكياس فقط، لا يكفي فحص كيس واحد أو اختيار الأكياس المشبوهة وحدها.</p><p><strong>من المهم فحص عدد من الأكياس يمثّل الدفعة، والتأكد من أن النتائج تتكرر.</strong></p>` },
    },
  },
  {
    /* DropdownQuestion - Multiple Blanks: the two selects inside the sentence (the deck types
       the comma BEFORE the first blank - built after it), the altitude table on the left */
    screen: 59, type: 'dropdown', secClass: 'au-pq au-pq-59', answerToggle: true,
    stem: `<p><strong>أ. أكملوا وفق المعطيات:</strong></p>`,
    layout: `<div class="au-dd-lines"><p>مع الارتفاع إلى أعلى، نسبة الأكسجين {{0}}،</p><p>بينما كثافة الهواء {{1}}.</p></div>`,
    blanks: [
      { pool: ['تنخفض', 'ترتفع', 'تبقى ثابتة'], correct: 'تبقى ثابتة', placeholder: 'اختاروا إجابة' },
      { pool: ['تنخفض', 'ترتفع', 'تبقى ثابتة'], correct: 'تنخفض', placeholder: 'اختاروا إجابة' },
    ],
    content: auAltTable('au-alt-59'),
    maxAttempts: 1,   /* QA 26.11 (ds 59): one attempt */ hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      /* Elad 19.11 (dslide 59): the partly-right final carries the same title as the wrong final */
      finalPartial: 'الإجابة ليست صحيحة بالكامل. الإجابة الصحيحة معروضة.',
      correct: { title: 'رائع!', body: `<p>مع الارتفاع إلى أعلى، تبقى نسبة الأكسجين ثابتة عند ‎20.9%، لكنّ كثافة الهواء تنخفض.</p><p>لذلك، يوجد عدد أقل من جسيمات الهواء في الحجم نفسه.</p>` },
      wrong: { title: 'الإجابة ليست صحيحة بالكامل. الإجابة الصحيحة معروضة.', body: `<p>مع الارتفاع إلى أعلى، تبقى نسبة الأكسجين ثابتة عند ‎20.9%، لكنّ كثافة الهواء تنخفض.</p><p>لذلك، يوجد عدد أقل من جسيمات الهواء في الحجم نفسه.</p>` },
    },
  },
  {
    screen: 60, type: 'single', secClass: 'au-pq au-pq-60',
    stem: `<p><strong>ب. إذا كانت نسبة الأكسجين لا تكاد تتغير، فلماذا يصعب التنفّس في الارتفاعات العالية رغم ذلك؟</strong></p>`,
    options: [
      { id: 'a', html: 'تنخفض نسبة الأكسجين في الارتفاعات العالية، ولذلك يدخل إلى الجسم أكسجين أقل في كل نفَس' },
      { id: 'b', html: 'يحلّ النيتروجين في الارتفاعات العالية محلّ جزء من الأكسجين، ولذلك يبقى أكسجين أقل للتنفّس' },
      { id: 'c', html: 'يكون الهواء أبرد في الارتفاعات العالية، ولذلك تجد الرئتان صعوبة في إدخال هواء كافٍ' },
      { id: 'd', html: 'يكون الهواء أقل كثافة في الارتفاعات العالية، ولذلك يدخل عدد أقل من جسيمات الأكسجين في كل نفَس' },
    ],
    correct: 'd',
    content: `<img loading="lazy" class="au-pq-img" src="assets/img/researcher-panting.jpg" alt="باحث يلهث ويستند إلى ركبتيه بجانب محطة بحث مغطاة بالثلج." data-no-zoom>`,
    maxAttempts: 2, hintPolicy: 'after-wrong',
    hint: { body: `<p>النسبة المئوية والكمية ليستا الشيء نفسه.<br>ماذا يحدث لكمية الهواء كلما ارتفعنا؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p>يكون الهواء أقل كثافة في الارتفاعات العالية، ولذلك يدخل الجسم في كل نفَس عدد أقل من جسيمات الهواء، ويصل إلى الرئتين عدد أقل من جسيمات الأكسجين.</p><p>لهذا السبب يصعب التنفّس في الارتفاعات العالية، حتى عندما تبقى نسبة الأكسجين في الهواء كما هي.</p>` },
      wrong: { title: 'الإجابة غير صحيحة.', body: `<p>يكون الهواء أقل كثافة في الارتفاعات العالية، ولذلك يدخل الجسم في كل نفَس عدد أقل من جسيمات الهواء، ويصل إلى الرئتين عدد أقل من جسيمات الأكسجين.</p><p>لهذا السبب يصعب التنفّس في الارتفاعات العالية، حتى عندما تبقى نسبة الأكسجين في الهواء كما هي.</p>` },
    },
  },
  {
    /* three cards into the 2-column board (right = תקפה, 2 slots; left = לא תקפה, 1 slot); the
       data table with the added ** row and its footnote on the left */
    screen: 61, type: 'dnd', secClass: 'au-pq-dnd au-pq-61',
    reusable: false, bankFirst: false,
    /* QA 26.11.26 (producer): rebuilt from the updated script, slide 75 - no data table, three cards, one attempt.
       The hint was "after the first attempt"; with one attempt it is open from the start. */
    stem: `<p>لاختبار فرضية الباحث بأن نسبة الأكسجين تنخفض كلما ارتفعنا إلى أعلى، جمع الفريق 3 قياسات.</p>
      <p class="au-gap"><strong>ج. جرّوا كل قياس إلى المكان المناسب: صالح أو غير صالح.</strong></p>`,
    layout: `<table class="car-table au-valid-table">
      <thead><tr><th>✓ صالح</th><th>✕ غير صالح</th></tr></thead>
      <tbody><tr><td><div class="au-zstack">{{0}}{{1}}</div></td><td><div class="au-zstack">{{2}}</div></td></tr></tbody>
    </table>`,
    tokens: AU_VALID,
    zones: [{ correct: 1 }, { correct: 2 }, { correct: 0 }],
    groups: [
      { zones: [0, 1], want: [AU_VALID[1], AU_VALID[2]] },
      { zones: [2], want: [AU_VALID[0]] },
    ],
    maxAttempts: 1, hintPolicy: 'always',
    hint: { body: `<p>انتبهوا إلى المكان الذي أُخذت فيه كل عينة.<br>هل يمكن لشيء في البيئة المحيطة أن يؤثّر في النتيجة؟</p>` },
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'الإجابة صحيحة.', body: `<p>أُخذ القياس الذي بلغ ‎34% عند مدخل خيمة الأكسجين، حيث يوجد أكسجين إضافي.</p><p>لذلك فهو لا يمثّل الهواء على ارتفاع 5,000 متر، ولا يصلح لاختبار الفرضية.</p>` },
      wrong: { title: 'الإجابة ليست صحيحة بالكامل. الإجابة الصحيحة معروضة.', body: `<p>أُخذ القياس الذي بلغ ‎34% عند مدخل خيمة الأكسجين، حيث يوجد أكسجين إضافي.</p><p>لذلك فهو لا يمثّل الهواء على ارتفاع 5,000 متر، ولا يصلح لاختبار الفرضية.</p>` },
    },
  },
  {
    /* the deck's last slide: סיימתי after answering (the unit ends here) */
    screen: 62, type: 'single', secClass: 'au-pq au-pq-62', nextLabel: 'انتهيت',
    stem: `<p>بعد أن فحصتم أيّ القياسات صالحة، ارجعوا إلى فرضية الباحث بأن نسبة الأكسجين<br>تنخفض كلما ارتفعنا إلى أعلى.</p>
      <p class="au-gap"><strong>د. قرّروا: هل تأكدت الفرضية (دعمتها المعطيات)، أم دُحضت<br>(لم تدعمها المعطيات)؟</strong></p>`,
    options: [
      { id: 'a', html: 'تأكدت الفرضية جزئيًا: نسبة الأكسجين وكثافة الهواء كلتاهما<br>تنخفضان كلما ارتفعنا إلى أعلى' },
      { id: 'b', html: 'لا يمكن الحسم: المعطيات التي جُمعت على الارتفاعات المختلفة<br>لا تكفي لتحديد اتجاه واضح' },
      { id: 'c', html: 'دُحضت الفرضية: تبقى نسبة الأكسجين ثابتة. لكن الهواء<br>يصبح أقل كثافة، ولذلك يدخل في كل نفَس عدد أقل من جسيمات الأكسجين' },
      { id: 'd', html: 'تأكدت الفرضية: تتغيّر نسبة الأكسجين مع الارتفاع، ولذلك<br>يصعب التنفّس أكثر في الارتفاعات العالية' },
    ],
    correct: 'c',
    content: auAltTable('au-alt-62'),
    maxAttempts: 2, hintPolicy: 'none',
    fb: {
      retry: 'هذا خطأ، حاولوا مرة أخرى!',
      correct: { title: 'رائع!', body: `<p>دُحضت الفرضية: لم تدعمها المعطيات.<br>تبقى نسبة الأكسجين ثابتة حتى عند الارتفاع إلى أعلى. أمّا ما يتغيّر فهو كثافة الهواء: يصبح الهواء أقل كثافة، ولذلك يدخل في كل نفَس عدد أقل من جسيمات الأكسجين.</p>` },
      wrong: { title: 'الإجابة غير صحيحة. الإجابة الصحيحة معروضة.', body: `<p>دُحضت الفرضية: لم تدعمها المعطيات.<br>تبقى نسبة الأكسجين ثابتة حتى عند الارتفاع إلى أعلى. أمّا ما يتغيّر فهو كثافة الهواء: يصبح الهواء أقل كثافة، ولذلك يدخل في كل نفَس عدد أقل من جسيمات الأكسجين.</p>` },
    },
  },
];

const CM_SCROLL_QS = [];
