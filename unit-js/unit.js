'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-science-air-uses-01 - unit behaviour (SCIENCE, האוויר: הרכב, זיהוי גזים ושימושים)
   Started 03.11.26 from temp-volume-01's shared layer (character-materials-02 /
   liquid-uses-01 lineage + their QA defaults). The cm- helpers kept here are
   GENERIC (scroll set, embedded question, clip playback, pose painting).
   Screens keep ONE global 0..N numbering across all seven components;
   window.PART_CONFIG (each component's script.js) bounds the range.
   ═══════════════════════════════════════════════════════════════════ */

/* KICKOFF.md screen map: 63 screens (0-62). */
const TOTAL_SCREENS = 63;

/* ONE companion throughout - the "smart" monster (Elad 03.11.26, `ילד חכם.png`, cut off
   its white ground with tools/cut_neutral_ground.py). No character-choice screen. */
const CHARACTER_IDS = ['character-smart'];
const DEFAULT_CHARACTER = 'character-smart';
const CHARACTER_STORAGE_KEY = 'airuses01_ar_selectedCharacter';

/* Poses the producer supplied. A pose the deck asks for and the drop lacks
   walks POSE_FALLBACK to `standing` - delete an entry when its asset arrives. */
const CHARACTER_ASSETS = {
  'character-smart': {
    standing: '../unit-assets/img/character-smart.png',
  },
};
/* where the HEAD is, as a fraction of each pose's art width (the bubble tail aims here) */
const CHARACTER_HEAD_X = { standing: 0.5 };
/* the GIF placeholders (deck 28, 32, 41, 46, 50, 53) - no clip supplied yet */
const POSE_FALLBACK = { gif: ['standing'] };

window.lomdaState = window.lomdaState || { selectedCharacter: null };

function getStoredCharacter() {
  try {
    const v = localStorage.getItem(CHARACTER_STORAGE_KEY);
    return CHARACTER_IDS.includes(v) ? v : null;
  } catch (e) { return null; }
}
window.lomdaState.selectedCharacter = getStoredCharacter();

function characterAsset(pose) {
  const id = CHARACTER_IDS.includes(window.lomdaState.selectedCharacter)
    ? window.lomdaState.selectedCharacter : DEFAULT_CHARACTER;
  if (!CHARACTER_ASSETS[id][pose]) {
    const alt = (POSE_FALLBACK[pose] || []).find(p => CHARACTER_ASSETS[id][p]);
    if (alt) pose = alt;
  }
  return CHARACTER_ASSETS[id][pose];
}

function setCharacter(id, pose) {
  const el = document.getElementById(id);
  if (!el) return;
  const who = CHARACTER_IDS.includes(window.lomdaState.selectedCharacter)
    ? window.lomdaState.selectedCharacter : DEFAULT_CHARACTER;
  if (el.parentElement) el.parentElement.dataset.char = who;
  const want = characterAsset(pose);
  if (!el.getAttribute('src') || !el.getAttribute('src').endsWith(want)) el.setAttribute('src', want);
  if (el.tagName === 'VIDEO') { el.load(); el.currentTime = 0; el.play().catch(() => {}); }
}

/* A slot whose pose may resolve to a CLIP or a STILL - the element type
   follows the asset. */
function setCharacterMedia(wrapId, pose, alt) {
  const wrap = document.getElementById(wrapId);
  if (!wrap) return;
  const src = characterAsset(pose);
  if (wrap.dataset.src === src) {
    const v = wrap.querySelector('video');
    if (v) { v.currentTime = 0; v.play().catch(() => {}); }
    return;
  }
  wrap.dataset.src = src;
  const label = alt || 'الشخصية المرافقة';
  if (/\.webm$/.test(src)) {
    wrap.innerHTML =
      `<video class="transition-video" autoplay muted loop playsinline aria-label="${label}">` +
      `<source src="${src}" type="video/webm">` +
      `<source src="${src.replace(/\.webm$/, '.mp4')}" type="video/mp4">` +
      `</video>`;
  } else {
    wrap.innerHTML = /\.mp4$/.test(src)
      ? `<video class="transition-video" src="${src}" autoplay muted loop playsinline aria-label="${label}"></video>`
      : `<img class="transition-still" src="${src}" alt="${label}">`;
  }
}

/* ─── per-screen entry ─────────────────────────────────────── */
function resetScreenState(n) {
  /* the DEV harness re-sends DEV_GOTO until the component answers - mark the entry
     fresh only when the screen actually CHANGED */
  p3Fresh = (p3LastScreen !== n);
  p3LastScreen = n;
  if (typeof quizResetScreenState === 'function') quizResetScreenState(n);
  if (typeof auEnter === 'function') auEnter(n);
}

/* ─── Speech-bubble frame (Figma 551:12741 / 551:12742), vendored verbatim
   from the approved builds. engine.js calls decorateBubbles(screen) on every
   goTo. ─── */
/* QA 09.11: every bubble on the Figma "Speech Bubbles" component (3139:28942): corner radius 11,
   3px Subject/500 outline (i = half the stroke, so it never clips), beak 32.6 wide at its base and
   14.9 deep with straight sides. The old side tail was 18.6 deep in an 18px box - its tip was cut. */
const BUBBLE_R = 11, BUBBLE_I = 1.5, BEAK_HALF = 16.3, BEAK_DEPTH = 14.9;
function bubblePathBottom(w, h, tx) {
  const r = BUBBLE_R, i = BUBBLE_I, td = BEAK_DEPTH, tw = BEAK_HALF;
  const cx = Math.min(w - r - tw - 2, Math.max(r + tw + 2, w * (isFinite(tx) ? tx : 0.5)));
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${cx + tw} L ${cx} ${h - i + td} L ${cx - tw} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

function bubblePathSideLeft(w, h) {
  const r = BUBBLE_R, i = BUBBLE_I, cy = h / 2, td = BEAK_DEPTH, th = BEAK_HALF;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${cy + th} L ${i - td} ${cy} L ${i} ${cy - th}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

function bubblePathSideRight(w, h) {
  const r = BUBBLE_R, i = BUBBLE_I, cy = h / 2, td = BEAK_DEPTH, th = BEAK_HALF;
  return `M ${i + r} ${i} H ${w - i - r} A ${r} ${r} 0 0 1 ${w - i} ${i + r}` +
    ` V ${cy - th} L ${w - i + td} ${cy} L ${w - i} ${cy + th}` +
    ` V ${h - i - r} A ${r} ${r} 0 0 1 ${w - i - r} ${h - i}` +
    ` H ${i + r} A ${r} ${r} 0 0 1 ${i} ${h - i - r}` +
    ` V ${i + r} A ${r} ${r} 0 0 1 ${i + r} ${i} Z`;
}

/* x of the companion's HEAD in layout px (offsets, so the stage scale never
   skews it). The art is object-fit: contain, centred in its box, so its drawn
   width is the box height times the file's aspect, capped at the box width. */
function cmHeadX(fig) {
  const hx = parseFloat(fig.dataset.headX);
  if (!isFinite(hx) || !fig.naturalWidth) return fig.offsetLeft + fig.offsetWidth / 2;
  const artW = Math.min(fig.offsetWidth, fig.offsetHeight * fig.naturalWidth / fig.naturalHeight);
  return fig.offsetLeft + (fig.offsetWidth - artW) / 2 + hx * artW;
}

function decorateBubbles(scope) {
  (scope || document).querySelectorAll('.speech-bubble').forEach(b => {
    const w = b.offsetWidth, h = b.offsetHeight;
    if (!w || !h) return;
    /* 15.10 (Elad, dslide 11): a companion's bubble points at the MONSTER,
       not at its own middle - the widget pins the figure to one side of a
       wider bubble. Layout px (offsets), so the stage scale never skews it;
       the figure's width is in the key so a late-loading image re-aims it. */
    const fig = b.closest('.character-widget') && !b.dataset.tailAt
      ? b.closest('.character-widget').querySelector(':scope > img') : null;
    const tx = fig && fig.offsetWidth
      ? (cmHeadX(fig) - b.offsetLeft) / w
      : parseFloat(b.dataset.tailAt);
    /* the file's own width joins the key: in a fixed pose box the box width never
       changes, so only the loaded art can re-aim the tail at the head */
    const key = w + 'x' + h + (fig ? 'f' + fig.offsetWidth + 'n' + fig.naturalWidth + 'h' + (fig.dataset.headX || '') : '');
    if (fig && !fig.complete && !fig.dataset.tailWait) {
      fig.dataset.tailWait = '1';
      fig.addEventListener('load', () => decorateBubbles(b.parentElement), { once: true });
    }
    if (b.dataset.bubbleSize === key) return;
    b.dataset.bubbleSize = key;
    const stale = b.querySelector('.bubble-shape');
    if (stale) stale.remove();
    if (!b.dataset.bubbleWatched) {
      b.dataset.bubbleWatched = '1';
      if (window.ResizeObserver) {
        new ResizeObserver(() => decorateBubbles(b.parentElement || b)).observe(b);
      }
    }
    let svg;
    if (b.classList.contains('side-bubble--right')) {
      const td = BEAK_DEPTH + 4;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w + td}px;height:${h}px;overflow:visible" ` +
        `viewBox="0 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathSideRight(w, h)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else if (b.classList.contains('side-bubble')) {
      const td = BEAK_DEPTH + 4;
      svg = `<svg class="bubble-shape" style="left:${-td}px;top:0;width:${w + td}px;height:${h}px;overflow:visible" ` +
        `viewBox="${-td} 0 ${w + td} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathSideLeft(w, h)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    } else {
      const td = BEAK_DEPTH + 4;
      svg = `<svg class="bubble-shape" style="left:0;top:0;width:${w}px;height:${h + td}px;overflow:visible" ` +
        `viewBox="0 0 ${w} ${h + td}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<path d="${bubblePathBottom(w, h, tx)}" fill="white" stroke-width="3" stroke-linejoin="miter"/></svg>`;
    }
    b.insertAdjacentHTML('afterbegin', svg);
  });
}


/* The same hint for any screen whose .quiz-main scrolls - the id is derived
   from the section, so one function serves every scrolling question screen. */
function ifScrollHint(sec) {
  if (!sec) return;
  const box = sec.querySelector('.quiz-main--scroll');
  if (!box || typeof makeClickHint !== 'function') return;
  const id = sec.id + '-hint-scroll';
  const drop = () => { const h = document.getElementById(id); if (h) h.remove(); };
  if (!box.dataset.hintWired) {
    box.dataset.hintWired = '1';
    box.addEventListener('scroll', drop, { once: true });
  }
  if (document.getElementById(id)) return;
  setTimeout(() => {
    if (document.getElementById(id)) return;
    if (box.scrollHeight <= box.clientHeight + 8) return;
    const hint = makeClickHint(id);
    hint.addEventListener('animationend', e => {
      if (e.target === hint && e.animationName === 'hintDrift') drop();
    });
    sec.appendChild(hint);
  }, 320);
}

/* the 2.3 scroll standard (S8): the drifting gesture beside the bar, gone on
   the first scroll or after its three drift cycles (iteration count is CSS). */

function advanceScreen() { goTo(currentScreen + 1); }

/* ── the DRAG-gesture hint (Figma 2915:35185 "Cursor Drag", Math variant) ──
   show over the FIRST draggable element only; hide as soon as the learner
   starts dragging it. */
function makeDragHint(id) {
  const el = document.createElement('div');
  el.className = 'drag-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="drag-hint__travel">' +
      '<div class="drag-hint__ripple"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
      /* QA 22.11 (Elad, dslide 33): the drag gesture is the client's HAND (gesture-hand.svg from
         their mass-measure example), not the arrow cursor - the click hint keeps its own sprite */
      '<div class="drag-hint__cursor drag-hint__hand"><img src="../unit-assets/img/hint/hand.svg" alt=""></div>' +
    '</div>';
  /* QA 12.11 (Elad, dslide 7 - the lab section): the drag gesture plays twice and GOES. Its
     fade ran 2 iterations and then snapped back to fully visible, so it stuck on screen. */
  el.addEventListener('animationend', e => { if (e.target === el && e.animationName === 'dragHintFade') el.remove(); });
  return el;
}

/* The stage is CSS-scaled: a delta read from getBoundingClientRect() is in
   SCREEN px and has to come back to layout px before it is written as a
   style inside that stage. */
function stageScale() {
  const app = document.getElementById('app');
  if (!app) return 1;
  const m = new DOMMatrixReadOnly(getComputedStyle(app).transform);
  return m.a || 1;
}

/* ── the click-hint sprite (percent-04's `makeClickHint`, verbatim) ── */
const SPARK_DIRS = [
  [0, -80], [56.57, -56.57], [80, 0], [56.57, 56.57],
  [0, 80], [-56.57, 56.57], [-80, 0], [-56.57, -56.57],
];
function makeClickHint(id) {
  const el = document.createElement('div');
  el.className = 'click-hint';
  el.id = id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="click-hint__ripple1"><img src="../unit-assets/img/hint/ripple-ring-1.svg" alt=""></div>' +
    '<div class="click-hint__ripple2"><img src="../unit-assets/img/hint/ripple-ring-2.svg" alt=""></div>' +
    SPARK_DIRS.map(([dx, dy], i) =>
      `<div class="click-hint__spark" style="--dx:${dx}px; --dy:${dy}px; --d:${i * 3}ms"><img src="../unit-assets/img/hint/spark.svg" alt=""></div>`
    ).join('') +
    '<div class="click-hint__cursor"><img src="../unit-assets/img/hint/cursor.svg" alt=""></div>';
  /* QA 25.10: a tap hint plays twice, then goes (scroll hints end on hintDrift) */
  el.addEventListener('animationend', e => {
    if (e.animationName === 'hintR1Op' && !el.id.endsWith('-hint-scroll')) el.remove();
  });
  return el;
}


/* ── Staged reveal (2.3's p3Stage, kept by name so the CSS hooks match) ──
   Re-armed on every FRESH entry so Back-then-forward replays it. JS adds
   `.is-in` per item on a timer and CSS transitions to it. `gate` holds המשך
   until the last item is in. Entries are added per screen as they are built. */
const P3_STAGE = {
  /* deck 5 / 12 / 18 notes: the path draws right -> left, then the stations appear one after another */
  /* QA 10.11 (Elad, dslide 2 + 5 + 11): המשך only once the reveal has finished - path, 3 stations
     (last one in at 150 + 3*450 + 600 = 2100); it opens as the current station starts to pulse */
  /* Elad 19.11 (dslide 2 + every roadmap): slower (path 300ms, a station every 800ms, 1s fades), and the learner moves
     on by CLICKING the current station - המשך stays grey (disabled in the markup, no gate) */
  s2: { sel: '.au-road-path, .au-station', first: 300, step: 800 },
  s5: { sel: '.au-road-path, .au-station', first: 300, step: 800 },
  s11: { sel: '.au-road-path, .au-station', first: 300, step: 800 },
  /* deck 27 notes: "המלל והאייקונים עולים בהדרגה" - RTL order: top-right, top-left, bottom-right, bottom-left */
  /* Elad 25.11 (ds 19): each point rises a little slower and later, so there is time to read it (was 400ms apart, .6s) */
  s19: { sel: '.au-sum-block', first: 300, step: 1400 },
};
const P3_FADE_MS = 300;                 /* matches the opacity transition in styles.css */
const p3StageTimers = {};
let p3LastScreen = null;   /* see resetScreenState: repeat-entry guard */
let p3Fresh = true;

/* 09.11.26: the 25.10 "no gradual reveal" order was REVERTED by the client - the deck's
   staged reveals are back (animation-system: first visit per session only, a repeat visit
   shows everything at once). 10.11: S2 + S5 + S11 gate המשך until their reveal ends (`gate`). */
const P3_STAGE_OFF = false;
const p3Seen = {};
function p3Stage(id) {
  const el = document.getElementById(id);
  const cfg = P3_STAGE[id];
  if (!el || !cfg) return;
  if (P3_STAGE_OFF || (p3Seen[id] && p3Fresh)) {
    (p3StageTimers[id] || []).forEach(clearTimeout);
    el.classList.remove('is-revealing');
    el.querySelectorAll(cfg.sel).forEach(it => it.classList.add('is-in'));
    /* a gated reveal left half-way: the release timer was just cleared, so open the button here */
    const gb = cfg.gate && el.querySelector('.btn-continue');
    if (gb) gb.disabled = false;
    return;
  }
  if (!p3Fresh) return;                   /* duplicate DEV_GOTO for this entry */
  p3Seen[id] = true;
  (p3StageTimers[id] || []).forEach(clearTimeout);
  p3StageTimers[id] = [];
  const items = [...el.querySelectorAll(cfg.sel)];
  el.classList.add('is-revealing');
  items.forEach(it => it.classList.remove('is-in'));
  void el.offsetWidth;                    /* commit the hidden state first */
  items.forEach((it, i) => {
    p3StageTimers[id].push(setTimeout(() => it.classList.add('is-in'), cfg.first + i * cfg.step));
  });

  if (!cfg.gate || !items.length) return;
  /* Released on a timer rather than `transitionend`: an interrupted
     transition fires no end event, and the button must never stay locked. */
  const btn = el.querySelector('.btn-continue');
  if (!btn) return;
  btn.disabled = true;
  const last = cfg.gateMs || (cfg.first + (items.length - 1) * cfg.step + P3_FADE_MS + 60);
  p3StageTimers[id].push(setTimeout(() => { btn.disabled = false; }, last));
}

/* A muted clip plays from the start on every entry and holds on its last frame. */
function cmPlayVideo(id) {
  const v = document.getElementById(id);
  if (!v) return;
  try { v.currentTime = 0; } catch (e) {}
  const p = v.play();
  if (p && p.catch) p.catch(() => {});
}

/* a hand-built screen that carries a question stepper */
function cmStaticStepper(n) {
  const bar = document.querySelector(`#s${n} .qstepper`);
  if (bar && typeof quizStepperPaint === 'function') quizStepperPaint(bar, bar.dataset.group, Number(bar.dataset.current));
}

/* every companion slot names the pose the deck asks for; characterAsset()
   walks POSE_FALLBACK to the one the producer has supplied */
function cmPaintCharacters() {
  document.querySelectorAll('img[data-char-pose]').forEach(img => {
    const src = characterAsset(img.dataset.charPose);
    if (src && img.getAttribute('src') !== src) img.setAttribute('src', src);
    /* the pose actually painted (after the fallback walk) decides the head */
    const id = CHARACTER_IDS.includes(window.lomdaState.selectedCharacter)
      ? window.lomdaState.selectedCharacter : DEFAULT_CHARACTER;
    const painted = Object.keys(CHARACTER_ASSETS[id]).find(k => CHARACTER_ASSETS[id][k] === src);
    if (painted && CHARACTER_HEAD_X[painted] != null) img.dataset.headX = CHARACTER_HEAD_X[painted];
  });
}
/* ═══════════════════════════════════════════════════════════════════
   S5 · deck 8-15 - ONE scroll screen (Elad 26.10: "8-15 is a scroll template,
   1 slide with scroll"). The approved ScrollSetScreen policy (maven-skills §8l,
   template-library/templates/ScrollSetScreen) on this engine's own skins:
   - one .cm-ss-sec per deck slide; each question renders the engine's option
     markup (.scq-answers/.scq-opt) and answers IN PLACE - its own צדקתי?, its
     own inline feedback (not a floating popup), its hint opens in place;
   - an answered צדקתי? only disables - the screen's המשך is the only way on;
   - המשך opens when all four are answered AND the learner reached the end
     (a one-way latch, also checked on entry);
   - the scroll gesture sits beside the bar, gone on the first scroll.
   State lives on in memory like quizState, and the DOM is never rebuilt, so a
   resolved question is still resolved when the learner comes back.
   ═══════════════════════════════════════════════════════════════════ */
const cmSS = { scr: {} };
const CM_BULB = `<svg class="quiz-hint-icon" viewBox="0 0 25.9999 22.2883" fill="none" aria-hidden="true"><path d="M17.7925 2.76345C16.3676 1.37911 14.5057 0.68776 12.5488 0.815545C9.07995 1.04163 6.27286 3.9168 6.01796 7.50134C5.85646 9.77363 6.7035 11.9443 8.34374 13.4548C9.23036 14.2723 9.74016 15.465 9.74016 16.7265H11.2284H14.7733H16.2615C16.2615 15.4847 16.7919 14.2707 17.7181 13.3959C19.17 12.0263 20.0012 10.0751 20.0012 8.04361C20.0012 6.01215 19.1953 4.12486 17.7909 2.76018L17.7925 2.76345ZM13.0001 5.54524C11.6701 5.54524 10.5856 6.66582 10.5856 8.04525C10.5856 8.46956 10.2515 8.81524 9.84149 8.81524C9.43143 8.81524 9.09736 8.46956 9.09736 8.04525C9.09736 5.8172 10.8484 4.00527 13.0001 4.00527C13.4133 4.00527 13.7473 4.35094 13.7473 4.77525C13.7473 5.19957 13.4133 5.54524 13.0001 5.54524Z" fill="currentColor"/><path d="M9.73858 19.6245C9.73858 20.3289 9.99823 20.9908 10.478 21.4904L10.4938 21.5068C10.9783 22.0098 11.6242 22.2883 12.3114 22.2883H13.6888C14.3775 22.2883 15.025 22.0114 15.5111 21.5052C15.9956 21.0039 16.2631 20.3355 16.2631 19.6277V17.9895H9.73858V19.6245ZM11.2268 19.5294H14.7717V19.6277C14.7717 19.9243 14.6609 20.2077 14.4566 20.419C14.254 20.6254 13.9753 20.7483 13.6888 20.7483H12.3114C12.028 20.7483 11.7588 20.6336 11.5561 20.4305L11.5451 20.4174C11.3424 20.211 11.2268 19.9226 11.2268 19.6261V19.5311V19.5294Z" fill="currentColor"/><path d="M25.2558 7.27531H22.607C22.1954 7.27531 21.8629 7.62099 21.8629 8.0453C21.8629 8.46961 22.197 8.81529 22.607 8.81529H25.2558C25.6674 8.81529 25.9999 8.46961 25.9999 8.0453C25.9999 7.62099 25.6658 7.27531 25.2558 7.27531Z" fill="currentColor"/><path d="M4.1386 8.0453C4.1386 7.61935 3.80453 7.27531 3.39447 7.27531H0.744124C0.332481 7.27531 0 7.62099 0 8.0453C0 8.46961 0.334064 8.81529 0.744124 8.81529H3.39289C3.80453 8.81529 4.13701 8.46961 4.13701 8.0453H4.1386Z" fill="currentColor"/><path d="M20.8702 3.11398C21.0175 3.11398 21.1663 3.06811 21.2961 2.97472L23.4667 1.40198C23.804 1.15788 23.8847 0.677863 23.6488 0.328911C23.4129 -0.0200418 22.949 -0.105232 22.6118 0.140509L20.4412 1.71325C20.1039 1.95736 20.0232 2.43737 20.2591 2.78632C20.4032 3.00094 20.6343 3.11562 20.8702 3.11562V3.11398Z" fill="currentColor"/><path d="M4.70372 13.1172L2.53309 14.69C2.19586 14.9341 2.11512 15.4141 2.35102 15.763C2.49509 15.9777 2.72625 16.0923 2.96215 16.0923C3.10939 16.0923 3.25822 16.0465 3.38804 15.9531L5.55867 14.3803C5.8959 14.1362 5.97665 13.6562 5.74074 13.3073C5.50484 12.9583 5.04095 12.8731 4.70372 13.1189V13.1172Z" fill="currentColor"/><path d="M23.4668 14.6884L21.2961 13.1157C20.9589 12.8716 20.495 12.9567 20.2591 13.3041C20.0232 13.653 20.1055 14.133 20.4412 14.3771L22.6118 15.9499C22.7416 16.0449 22.8904 16.0891 23.0377 16.0891C23.272 16.0891 23.5032 15.9744 23.6488 15.7598C23.8847 15.4109 23.8024 14.9309 23.4668 14.6868V14.6884Z" fill="currentColor"/><path d="M5.55869 1.71322L3.38806 0.140478C3.05083 -0.103625 2.58694 -0.0184349 2.35104 0.328879C2.11513 0.677832 2.19746 1.15785 2.53311 1.40195L4.70374 2.97469C4.83356 3.06971 4.98239 3.11395 5.12963 3.11395C5.36395 3.11395 5.5951 2.99927 5.74076 2.78465C5.97666 2.4357 5.89434 1.95569 5.55869 1.71158V1.71322Z" fill="currentColor"/></svg>`;
const cmSSq = id => CM_SCROLL_QS.find(q => q.id === id);
const cmSSBox = id => document.querySelector(`[data-ss-q="${id}"]`);
/* 26.10: more than one scroll screen (deck 8-15 = S5, deck 29-30 = S18) - the
   questions carry their `screen`, and each screen keeps its own end/dev/hint state */
const cmSSScr = n => (cmSS.scr[n] = cmSS.scr[n] || { end: false, devOpen: 0, hintTop: 0 });
const cmSSQs = n => CM_SCROLL_QS.filter(q => q.screen === n);

function cmScrollBuild() {
  if (typeof CM_SCROLL_QS === 'undefined') return;
  CM_SCROLL_QS.forEach(q => {
    const scroll = document.getElementById(`s${q.screen}-scroll`);
    if (!scroll) return;   /* another component's screen */
    cmSS[q.id] = { attempts: 0, done: false, sel: [] };
    const stem = scroll.querySelector(`[data-ss-stem="${q.id}"]`);
    if (stem && q.stem) stem.innerHTML = q.stem;
    const tbl = scroll.querySelector(`[data-ss-table="${q.id}"]`);
    if (tbl && q.content) tbl.innerHTML = q.content;
    const box = cmSSBox(q.id);
    if (!box) return;
    const multi = q.type === 'multi';
    /* 26.10: a dropdown question (deck 57's key tree) - selects in the layout */
    const ddSel = i => `<select class="dd-select" data-slot="${i}" onchange="cmSSDropChange('${q.id}')">
      <option value="" disabled hidden selected>${q.blanks[i].placeholder || 'اختاروا'}</option>${q.blanks[i].pool.map(v => `<option value="${v}">${v}</option>`).join('')}</select>`;
    const answers = q.type === 'dropdown'
      ? q.layout.replace(/\{\{(\d+)\}\}/g, (_, i) => ddSel(Number(i)))
      : null;
    box.innerHTML = answers !== null ? `${answers}
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" disabled onclick="cmSSCheck('${q.id}')"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hint && q.hintPolicy !== 'none' ? `<button type="button" class="quiz-hint cm-ss-hintbtn"${q.hintPolicy === 'after-wrong' ? ' hidden' : ''} aria-expanded="false" onclick="cmSSHintToggle('${q.id}')">${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>` : ''}
      </div>
      <div class="cm-ss-fb" aria-live="polite"></div>` : `
      <div class="scq-answers" role="${multi ? 'group' : 'radiogroup'}" aria-label="خيارات الإجابة">
        ${q.options.map(o => `
        <div class="scq-opt ${multi ? 'is-multi' : ''}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="false" tabindex="0"
             data-id="${o.id}" onclick="cmSSSelect('${q.id}', this)"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();cmSSSelect('${q.id}', this);}">
          <span class="scq-radio ${multi ? 'is-box' : ''}"></span>
          <span class="scq-opt-text">${o.html}</span>
        </div>`).join('')}
      </div>
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" disabled onclick="cmSSCheck('${q.id}')"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hint && q.hintPolicy !== 'none' ? `<button type="button" class="quiz-hint cm-ss-hintbtn"${q.hintPolicy === 'after-wrong' ? ' hidden' : ''} aria-expanded="false" onclick="cmSSHintToggle('${q.id}')">${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>` : ''}
      </div>
      <div class="cm-ss-fb" aria-live="polite"></div>`;
  });
  document.querySelectorAll('.cm-ss-screen').forEach(sec => {
    const n = Number(sec.dataset.screen), scroll = document.getElementById(`s${n}-scroll`);
    if (!scroll) return;
    /* the gesture goes on the learner's own scroll - not on the smooth
       scrollIntoView that brings a feedback panel into view (a move of 40px+
       away from where the hint was shown) */
    scroll.addEventListener('scroll', () => {
      const h = document.getElementById(`s${n}-hint-scroll`);
      if (h && Math.abs(scroll.scrollTop - cmSSScr(n).hintTop) > 40) h.remove();
      cmSSLatchEnd(n);
    }, { passive: true });
    cmSSReveal(n);
  });
}

/* Elad 26.10: the scroll opens step by step - a section AFTER an unanswered
   question stays closed until that question is answered (S5: deck 8 + 9 show on
   entry; 9 opens 10 + 11, 11 opens 12 + 13, 13 opens 14, 14 opens 15).
   `devOpen` lets the DEV bar's n.k reach a section without answering. */
function cmSSReveal(n) {
  const secs = [...document.querySelectorAll(`#s${n} .cm-ss-sec`)];
  let open = true;
  secs.forEach((sec, i) => {
    sec.classList.toggle('is-locked', !open && i >= cmSSScr(n).devOpen);
    const qb = sec.querySelector('[data-ss-q]');
    if (qb && !(cmSS[qb.dataset.ssQ] && cmSS[qb.dataset.ssQ].done)) open = false;
    const eb = sec.querySelector('[data-embed-q]');
    if (eb && !(typeof quizState !== 'undefined' && quizState[eb.dataset.embedQ] && quizState[eb.dataset.embedQ].done)) open = false;
  });
}

/* the scroll gesture beside the bar whenever there is more below the view -
   on entry and again each time an answer opens the next section (Elad 26.10) */
function cmSSHint(n, delay) {
  const sec = document.getElementById(`s${n}`), sc = document.getElementById(`s${n}-scroll`);
  if (!sec || !sc || typeof makeClickHint !== 'function') return;
  setTimeout(() => {
    if (!sec.classList.contains('active')) return;
    const id = `s${n}-hint-scroll`, old = document.getElementById(id);
    if (old) old.remove();
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) return;   /* nothing more below */
    cmSSScr(n).hintTop = sc.scrollTop;
    const hint = makeClickHint(id);
    hint.addEventListener('animationend', e => {
      if (e.target === hint && e.animationName === 'hintDrift') hint.remove();
    });
    sec.appendChild(hint);
  }, delay);
}

function cmSSSelect(id, el) {
  const q = cmSSq(id), st = cmSS[id], box = cmSSBox(id);
  if (st.done) return;
  /* a pick already marked ✓ on the retry stays as it is (engine rule) */
  if (q.type === 'multi' && el.classList.contains('correct')) return;
  const opts = [...box.querySelectorAll('.scq-opt')];
  opts.forEach(o => o.classList.remove('wrong'));
  cmSSFb(id, null);
  if (q.type === 'multi') {
    el.classList.toggle('selected');
    el.setAttribute('aria-checked', el.classList.contains('selected'));
  } else {
    opts.forEach(o => { o.classList.remove('selected'); o.setAttribute('aria-checked', 'false'); });
    el.classList.add('selected');
    el.setAttribute('aria-checked', 'true');
  }
  st.sel = opts.filter(o => o.classList.contains('selected')).map(o => o.dataset.id);
  box.querySelector('.cm-ss-check').disabled = st.sel.length === 0;
}

/* a dropdown changed: clear its marks unless THIS check awarded the ✓ and the slot
   is unchanged (the engine's rule); צדקתי? opens once every slot has a choice */
function cmSSDropChange(id) {
  const st = cmSS[id], box = cmSSBox(id);
  if (st.done) return;
  cmSSFb(id, null);
  const sels = [...box.querySelectorAll('.dd-select')];
  sels.forEach((x, i) => {
    const keep = st.retryOk && st.retryOk[i] && x.value === st.retryVals[i];
    x.classList.toggle('correct', !!keep);
    x.classList.remove('wrong');
  });
  st.sel = sels.map(x => x.value);
  box.querySelector('.cm-ss-check').disabled = st.sel.some(v => !v);
}

function cmSSDropCheck(id) {
  const q = cmSSq(id), st = cmSS[id], box = cmSSBox(id);
  const sels = [...box.querySelectorAll('.dd-select')];
  st.attempts += 1;
  const okArr = sels.map((x, i) => x.value === q.blanks[i].correct);
  const ok = okArr.every(Boolean), partial = !ok && okArr.some(Boolean);
  const check = box.querySelector('.cm-ss-check');
  if (ok || st.attempts >= q.maxAttempts) {
    st.done = true; st.wasCorrect = ok;
    sels.forEach((x, i) => {
      if (!okArr[i]) x.value = q.blanks[i].correct;   /* the correct answer is shown */
      x.classList.remove('wrong');
      x.classList.add('correct');
      x.disabled = true;
    });
    check.disabled = true;
    const hb = box.querySelector('.cm-ss-hintbtn');
    if (hb) hb.hidden = true;
    cmSSFb(id, ok ? 'correct' : 'wrong', ok ? q.fb.correct
      : (partial ? { ...q.fb.wrong, title: FB_PARTIAL_FINAL } : q.fb.wrong));
    box.closest('.cm-ss-sec').classList.add('is-resolved');
    if (q.step && typeof quizState !== 'undefined' && quizState[q.screen]) {
      quizState[q.screen].done = true; quizState[q.screen].wasCorrect = ok;
      cmStaticStepper(q.screen);
    }
    cmSSReveal(q.screen); cmSSGate(q.screen); cmSSHint(q.screen, 900);
  } else {
    sels.forEach((x, i) => { x.classList.toggle('correct', okArr[i]); x.classList.toggle('wrong', !okArr[i]); });
    st.retryOk = okArr.slice(); st.retryVals = sels.map(x => x.value);
    cmSSFb(id, 'wrong', { title: partial ? (q.fb.retryPartial || FB_PARTIAL_RETRY) : q.fb.retry, body: '' });
    check.disabled = true;
    const hb = box.querySelector('.cm-ss-hintbtn');
    if (hb && q.hintPolicy === 'after-wrong') hb.hidden = false;
  }
}

function cmSSCheck(id) {
  const q = cmSSq(id), st = cmSS[id], box = cmSSBox(id);
  if (q.type === 'dropdown') { if (!st.done && st.sel.length && !st.sel.some(v => !v)) cmSSDropCheck(id); return; }
  if (st.done || !st.sel.length) return;
  st.attempts += 1;
  const key = q.type === 'multi' ? q.correctSet : [q.correct];
  const ok = st.sel.length === key.length && key.every(k => st.sel.includes(k));
  /* the engine's partly-right rule (FB_PARTIAL_*, Elad 26.10 general rule) */
  const partial = !ok && q.type === 'multi' && st.sel.some(k => key.includes(k));
  const opts = [...box.querySelectorAll('.scq-opt')];
  const check = box.querySelector('.cm-ss-check');
  if (ok || st.attempts >= q.maxAttempts) {
    st.done = true;
    st.wasCorrect = ok;
    opts.forEach(o => {
      const inKey = key.includes(o.dataset.id), was = o.classList.contains('selected');
      o.classList.remove('selected');
      if (inKey) o.classList.add('correct');
      else if (was && !ok) o.classList.add('wrong');
      o.classList.add('locked');
      o.setAttribute('aria-disabled', 'true');
    });
    check.disabled = true;
    const hb = box.querySelector('.cm-ss-hintbtn');
    if (hb) hb.hidden = true;
    cmSSFb(id, ok ? 'correct' : 'wrong', ok ? q.fb.correct
      : (partial ? { ...q.fb.wrong, title: FB_PARTIAL_FINAL } : q.fb.wrong));
    /* the table marks / the late table come WITH the feedback (deck 9, 11, 14) */
    box.closest('.cm-ss-sec').classList.add('is-resolved');
    /* a question that is a stepper station (deck 30 = warm-up 2 of 2) ticks it */
    if (q.step && typeof quizState !== 'undefined' && quizState[q.screen]) {
      quizState[q.screen].done = true;
      quizState[q.screen].wasCorrect = ok;
      cmStaticStepper(q.screen);
    }
    cmSSReveal(q.screen);
    cmSSGate(q.screen);
    cmSSHint(q.screen, 900);   /* after the feedback has scrolled into view */
  } else {
    /* the engine's retry marks: a right pick of a multi keeps its ✓, the
       wrong ones go ✗ and come unchecked */
    opts.filter(o => o.classList.contains('selected')).forEach(o => {
      if (q.type === 'multi' && key.includes(o.dataset.id)) { o.classList.add('correct'); return; }
      o.classList.remove('selected');
      o.classList.add('wrong');
      o.setAttribute('aria-checked', 'false');
    });
    st.sel = opts.filter(o => o.classList.contains('selected')).map(o => o.dataset.id);
    cmSSFb(id, 'wrong', { title: partial ? (q.fb.retryPartial || FB_PARTIAL_RETRY) : q.fb.retry, body: '' });
    check.disabled = true;   /* until a new selection */
    /* "רמז מופיע אחרי ניסיון מענה אחד" - the hint button comes with the first miss */
    const hb = box.querySelector('.cm-ss-hintbtn');
    if (hb && q.hintPolicy === 'after-wrong') hb.hidden = false;
  }
}

function cmSSFb(id, kind, fb) {
  const el = cmSSBox(id).querySelector('.cm-ss-fb');
  if (!kind || !fb) { el.className = 'cm-ss-fb'; el.innerHTML = ''; return; }
  el.className = `cm-ss-fb is-${kind}${fb.body ? '' : ' is-short'}`;
  el.innerHTML = `<div class="scq-fb-title">${fb.title}</div>${fb.body ? `<div class="fb-body">${fb.body}</div>` : ''}`;
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* Elad 26.10: the scroll's hint opens like every other hint - the shared hint
   card (#quiz-hint-overlay, the engine's quizOpenHint look), not in place */
function cmSSHintToggle(id) {
  const q = cmSSq(id), overlay = document.getElementById('quiz-hint-overlay');
  if (!q || !q.hint || !overlay || cmSS[id].done) return;
  overlay.dataset.forScreen = q.screen;
  overlay.querySelector('.hint-title-text').textContent = '';
  const t = (q.hint.title || '').trim();
  overlay.querySelector('.hint-body').innerHTML = (t ? t + '<br>' : '') + q.hint.body;
  overlay.classList.remove('hidden');
}

function cmSSLatchEnd(n) {
  const sc = document.getElementById(`s${n}-scroll`);
  /* "the end" is the end of the WHOLE scroll: only once the last section is open */
  const last = document.querySelector(`#s${n} .cm-ss-sec:last-child`);
  if (sc && sc.clientHeight && last && !last.classList.contains('is-locked') &&
      sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) cmSSScr(n).end = true;
  cmSSGate(n);
}
function cmSSGate(n) {
  const btn = document.getElementById(`s${n}-continue`);
  if (!btn || typeof CM_SCROLL_QS === 'undefined') return;
  const embedsDone = (typeof QUESTIONS === 'undefined') || QUESTIONS.filter(q => q.embedIn === n)
    .every(q => quizState[q.screen] && quizState[q.screen].done);
  btn.disabled = !(cmSSScr(n).end && embedsDone && cmSSQs(n).every(q => cmSS[q.id] && cmSS[q.id].done));
}

/* on entry: re-check the gate, and show the scroll gesture when there is more
   below (measured on entry - a display:none scroller measures 0) */
function cmScrollEnter(n) {
  if (!document.getElementById(`s${n}-scroll`)) return;
  cmSSReveal(n);
  cmSSLatchEnd(n);
  cmSSHint(n, 320);
}

/* DEV bar: "n.k" lands on the k-th deck slide inside a scroll screen and
   reports the step back, so the arrows walk n.1 … n.last (engine.js hook) */
function devGoToStep(n, k) {
  const sc = document.getElementById(`s${n}-scroll`);
  if (!sc) return;
  cmSSScr(n).devOpen = Math.max(cmSSScr(n).devOpen, k);   /* review only: open up to slide k */
  cmSSReveal(n);
  const sec = sc.querySelectorAll('.cm-ss-sec')[k - 1];
  if (!sec) return;
  sc.scrollTop = sec.offsetTop;
  if (window.parent !== window) window.parent.postMessage({ type: 'DEV_SCREEN', screen: n, step: k }, '*');
}

/* ── an ENGINE question embedded in a scroll section (26.10, deck 69: a drag in a
   scroll). Its QUESTIONS entry carries `embedIn: <host screen>` and a pseudo screen
   number outside every part range, so quizBuildScreens skips it; here it is built
   into [data-embed-q] as a .quiz-screen wrapper, so the engine's own drag, marks,
   retry, partly-right wording, answer toggle and hint card all work unchanged. The
   scroll-set rules hold: its צדקתי? sits under the question and never becomes המשך,
   the feedback is inline, the screen's המשך is the only way on. ── */
function cmEmbedBuild() {
  if (typeof QUESTIONS === 'undefined') return;
  QUESTIONS.filter(q => q.embedIn !== undefined).forEach(q => {
    const host = document.querySelector(`[data-embed-q="${q.screen}"]`);
    if (!host) return;
    quizState[q.screen] = { attempts: 0, done: false, hintUsed: false, selected: null, selectedSet: [], drops: {} };
    host.innerHTML = `<div class="quiz-screen cm-embed" id="q${q.screen}" data-screen="${q.screen}">
      ${q.stem ? `<div class="quiz-stem">${q.stem}</div>` : ''}
      ${quizInteractionHTML(q)}
      <div class="cm-ss-actions">
        <button type="button" class="quiz-check cm-ss-check" id="q${q.screen}-check" disabled onclick="cmEmbedCheck(${q.screen})"><span class="nav-label" data-label="هل إجابتي صحيحة؟">هل إجابتي صحيحة؟</span></button>
        ${q.hintPolicy === 'none' ? '' : `<button type="button" class="quiz-hint cm-ss-hintbtn" id="q${q.screen}-hint" onclick="quizOpenHint(${q.screen})"${q.hintPolicy === 'after-wrong' ? ' style="visibility:hidden"' : ''}>${CM_BULB}<span class="nav-label" data-label="هل يمكنني الحصول على تلميح؟">هل يمكنني الحصول على تلميح؟</span></button>`}
      </div>
      <div class="quiz-feedbox" id="q${q.screen}-feedbox"></div>
    </div>`;
    if (q.type === 'dnd') quizDndRender(q.screen, q);
    /* resolved: the bar label stays צדקתי? (disabled), the host scroll opens on */
    window[`s${q.screen}Resolved`] = () => {
      const c = document.getElementById(`q${q.screen}-check`);
      if (c) { navLabel(c, 'هل إجابتي صحيحة؟'); c.disabled = true; }
      cmSSReveal(q.embedIn); cmSSGate(q.embedIn); cmSSHint(q.embedIn, 900);
      const fb = document.getElementById(`q${q.screen}-feedbox`);
      if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  });
}
function cmEmbedCheck(n) {
  const st = quizState[n];
  if (!st || st.done) return;   /* the engine would treat a second press as "next" */
  quizCheck(n);
  const fb = document.getElementById(`q${n}-feedbox`);
  if (fb && !st.done) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
/* on entering a host screen: the drag gesture hint, measured now (visible) */
function cmEmbedEnter(host) {
  QUESTIONS.filter(q => q.embedIn === host && q.type === 'dnd').forEach(q => quizDndHintInit(q.screen));
}

cmScrollBuild();
cmEmbedBuild();
cmPaintCharacters();

cmScrollBuild();
cmEmbedBuild();
cmPaintCharacters();

/* ═══════════════════════════════════════════════════════════════════
   air-uses-01 - screen behaviour (au*)
   ═══════════════════════════════════════════════════════════════════ */
function auEnter(n) {
  /* QA 12.11 (Elad, dslide 45, UNIT-WIDE): a lettered section's further lines start under its text */
  requestAnimationFrame(() => auHang(document.querySelector(`.screen[data-screen="${n}"]`)));
  /* a video on a screen we left stops (it keeps the media cache free for the next one) */
  document.querySelectorAll('#app video').forEach(v => { if (!v.closest(`[data-screen="${n}"]`) && !v.paused) v.pause(); });
  auYtStop(n);
  auReadEnter(n);
  switch (n) {
    case 0: auS0Enter(); break;
    case 1: auHookEnter(1); break;
    case 2: case 5: case 11: auRoadEnter(n); break;
    /* QA 12.11 (dslides 24 / 26 / 28): the picture is centred on the question; S24 = the live template donut */
    case 24: auDonutRO('s24-pie'); auCenterPic(24, '#s24-pie'); break;
    case 26: auCenterPic(26, '.au-jars-pic'); break;
    case 28: auCenterPic(28, '.au-pq-img'); break;
    case 53: auCenterPic(53, '.au-bags-table'); break;
    /* QA 10.11 (dslide 43): the companion widget is authored in the question content but must be a
       direct child of the screen, like every other companion (`.screen > .character-widget`:
       bottom-left above the nav bar). Moved once; decorateBubbles re-aims the beak. */
    case 43: {
      const sec = document.querySelector('.screen[data-screen="43"]'), w = sec && sec.querySelector('.au-s43-widget');
      if (w && w.parentElement !== sec) { sec.appendChild(w); if (typeof decorateBubbles === 'function') requestAnimationFrame(() => decorateBubbles(sec)); }
      break;
    }
    case 3: auPieEnter(); break;
    case 4: auFlipEnter(); break;
    case 19: p3Stage('s19'); break;
    case 7: case 8: case 9: auLabEnter(n); break;
    case 13: auScratchEnter(); break;
    case 12: case 14: case 18: auVideoEnter(n); break;
    case 16: auS16Enter(); break;
    case 21: auQ21Sync(); break;
    case 46: setTimeout(auV46Sync, 0); break;
    case 17: auHookEnter(17); break;
    /* transitions: the monster clips (Elad 03.11, map in KICKOFF.md) play once per entry */
    case 20: case 23: case 31: case 36: case 39: case 41: case 51: case 57: auPlayVideo(`s${n}-char`); break;
  }
}
/* S16 (Elad 25.11): two pages under one screen number. Page 1 = the text beside the molecules video, page 2 = the
   explanation card over the dog video. Entered from S15 = page 1; S17's חזרה asks for page 2 (auS16Want). */
let auS16Want = 1;
function auS16Page() { const sec = document.getElementById('s16'); return sec && sec.classList.contains('is-p2') ? 2 : 1; }
function auS16Show(p) {
  const sec = document.getElementById('s16');
  if (!sec) return;
  sec.classList.toggle('is-p2', p === 2);
  if (p === 2) sec.setAttribute('data-flag', 'high'); else sec.removeAttribute('data-flag');   /* the flag sits on the video */
  const v1 = document.getElementById('s16-video'), v2 = document.getElementById('s16b-video');
  if (p === 2) {
    if (v1) v1.pause();
    if (v2 && !v2.dataset.wired) {
      v2.dataset.wired = '1';
      const box = v2.closest('.au-s16b-media'), b = document.getElementById('s16b-vc');
      ['play', 'pause', 'ended'].forEach(ev => v2.addEventListener(ev, () => {
        const on = !v2.paused && !v2.ended;
        box.classList.toggle('is-playing', on);
        if (b) b.setAttribute('aria-label', on ? 'إيقاف الفيديو' : 'تشغيل الفيديو');
      }));
    }
    auPlayVideo('s16b-video');
  } else {
    if (v2) v2.pause();
    auVideoEnter(16);
  }
}
function auS16Enter() {
  if (!p3Fresh) return;                      /* a repeated DEV_GOTO keeps the page that is on */
  const p = auS16Want; auS16Want = 1;
  auS16Show(p);
}
function auS16Go(d) {
  const p = auS16Page();
  if (d > 0) { if (p === 1) auS16Show(2); else advanceScreen(); }
  else { if (p === 2) auS16Show(1); else goTo(15); }
}
/* S21 (Elad 25.11): the air chart in the feedback. The panel carries a small ring (S3's donut without its labels) with
   the zoom chip in its hole; the chip opens the full chart + legend in the unit's zoom overlay (quizNodeZoomOpen
   clones the hidden .au-q21-pie from the question content). Filled whenever the panel is drawn. */
function auQ21Sync() {
  const sec = document.getElementById('q21');
  if (!sec) return;
  auDonutRO('s21-pie');
  sec.querySelectorAll('[data-air-pie]').forEach(box => {
    if (box.dataset.built) return;
    box.dataset.built = '1';
    const { size: S, R, r } = AU_PIE;
    /* Elad 25.11 (third pass): the chart sits UNDER the feedback text - ring, then its legend (name + share, 20px),
       then the zoom chip BESIDE them: the chip never sits on the picture it enlarges */
    box.innerHTML = `<span class="au-fb-pie-ring"><svg viewBox="0 0 ${S} ${S}" aria-hidden="true">${AU_SEGS.map(s => `<path d="${auArc(s.a0, s.a1, R - 1, r + 1)}" fill="${s.fill}" stroke="#fff" stroke-width="3"/>`).join('')}</svg></span>` +
      `<span class="au-fb-pie-legend">${AU_SEGS.map(s => `<span><i style="background:${s.fill}"></i>${s.name} - ${s.pct}%</span>`).join('')}</span>` +
      `<button type="button" class="applet-zoom-btn au-fb-pie-zoom" aria-label="تكبير مخطط تركيب الهواء">${typeof ZOOM_GLYPH === 'string' ? ZOOM_GLYPH : ''}</button>`;
    box.querySelector('button').onclick = e => { e.stopPropagation(); quizNodeZoomOpen(sec.querySelector('.au-q21-pie')); };
  });
}
if (typeof quizShowFeedback === 'function') {
  const auShowFb0 = quizShowFeedback;
  quizShowFeedback = function (screen, kind, fb) { const r = auShowFb0.apply(this, arguments); if (screen === 21) setTimeout(auQ21Sync, 0); return r; };   /* `done` is set right after the panel opens */
}
/* S14 / S16 (QA 03.11): a video that plays on entry; a replay chip appears once it ends */
function auVideoEnter(n) {
  const v = document.getElementById(`s${n}-video`), sec = document.getElementById(`s${n}`);
  if (!v || !sec) return;
  sec.classList.remove('is-ended');
  if (!v.dataset.wired) {
    v.dataset.wired = '1';
    v.addEventListener('ended', () => sec.classList.add('is-ended'));
    v.addEventListener('play', () => sec.classList.remove('is-ended'));
    /* Elad 19.11: play + stop buttons under every video - the one that applies now is the active one */
    v.addEventListener('play', () => sec.classList.add('is-playing'));
    v.addEventListener('pause', () => sec.classList.remove('is-playing'));
    ['play', 'pause', 'ended'].forEach(ev => v.addEventListener(ev, () => auVidSync(v)));
  }
  auPlayVideo(`s${n}-video`);
}
function auReplay(id) { auPlayVideo(id); }
function auVidPlay(id) {
  const v = document.getElementById(id);
  if (!v) return;
  if (v.ended) { try { v.currentTime = 0; } catch (e) {} }
  const p = v.play(); if (p && p.catch) p.catch(() => {});
}
function auVidPause(id) { const v = document.getElementById(id); if (v) v.pause(); }
/* Elad 19.11 (dslide 14): ONE play/pause button that changes when clicked (icon + label follow the state) */
function auVidToggle(id) {
  const v = document.getElementById(id);
  if (!v) return;
  if (!v.paused && !v.ended) v.pause(); else auVidPlay(id);
}
function auVidSync(v) {
  const b = v.closest('.screen') && v.closest('.screen').querySelector('.au-vbtn-toggle');
  if (b) b.setAttribute('aria-label', !v.paused && !v.ended ? 'إيقاف الفيديو' : 'تشغيل الفيديو');
}
/* S0 (Elad 25.11): the opening video is a YouTube embed (tXK-3rbY84s, Arabic; was RaeQQ-90_1E) with YouTube's own player - the producer clip,
   its chips and the "watched once" gate are out; המשך is open (videos never gate, 24.11). A hidden iframe keeps playing
   its sound, so leaving the screen reloads the embed (materials-climate-02 m2YtStop). */
function auS0Enter() {
  const go = document.getElementById('s0-continue');
  if (go) go.disabled = false;
}
function auYtStop(n) {
  document.querySelectorAll('iframe.au-yt').forEach(f => {
    if (f.closest('[data-screen="' + n + '"]')) { f.dataset.shown = '1'; return; }   /* its screen is on: may play */
    if (f.dataset.shown !== '1') return;                                           /* never shown: nothing to stop */
    f.dataset.shown = '';
    /* platform layer: a wired player is stopped in place (an open 'played' gets its 'paused' first) */
    if (typeof ytLeave === 'function' && ytLeave(f)) return;
    f.src = f.src;                                                                  /* reload = stop */
  });
}
/* the video restarts on every entry and holds its last frame (muted autoplay) */
function auPlayVideo(id) {
  const v = document.getElementById(id);
  if (!v) return;
  try { v.currentTime = 0; } catch (e) {}
  const p = v.play();
  if (p && p.catch) p.catch(() => {});
}
/* the section's own px from a client point (the stage is CSS-scaled) */
function auLocal(sec, x, y) {
  const r = sec.getBoundingClientRect(), k = stageScale();
  return { x: (x - r.left) / k, y: (y - r.top) / k };
}
function auRectIn(sec, el) {
  const r = el.getBoundingClientRect(), s = sec.getBoundingClientRect(), k = stageScale();
  return { l: (r.left - s.left) / k, t: (r.top - s.top) / k, w: r.width / k, h: r.height / k };
}
/* a tap gesture over an element, played twice then gone (QA 25.10 standing) */
function auTapHint(sec, el, id, dx, dy) {
  if (!sec || !el || document.getElementById(id)) return;
  const r = auRectIn(sec, el), h = makeClickHint(id);
  h.style.left = (r.l + r.w / 2 + (dx || 0) - 150) + 'px';
  h.style.top = (r.t + r.h / 2 + (dy || 0) - 150) + 'px';
  sec.appendChild(h);
}
const auDropHint = id => { const h = document.getElementById(id); if (h) h.remove(); };

/* ── deck 4 / 25 · the open hypothesis boxes (template-library HookOpenQuestion: the text
   is kept; deck 4's bubble appears after סיימתי; deck 25's צדקתי? opens on typing) ── */
const AU_HYP_KEY = 'airuses01_ar_answers';
const auHyp = (() => { try { return JSON.parse(localStorage.getItem(AU_HYP_KEY)) || {}; } catch (e) { return {}; } })();
function auHypSave() { try { localStorage.setItem(AU_HYP_KEY, JSON.stringify(auHyp)); } catch (e) {} }
function auHookInput(n) {
  const t = document.getElementById(`s${n}-text`);
  const v = t ? t.value : '';
  auHyp[n] = Object.assign(auHyp[n] || {}, { text: v });
  auHypSave();
  const btn = document.getElementById(n === 1 ? 's1-done' : `s${n}-continue`);
  if (btn) btn.disabled = !v.trim();
}
function auHookDone(n) {
  auHyp[n] = Object.assign(auHyp[n] || {}, { done: true });
  auHypSave();
  if (n !== 1) return;
  /* QA 09.11: המשך opens only once the hypothesis was sent with סיימתי */
  const go = document.getElementById('s1-continue');
  if (go) go.disabled = false;
  const pair = document.getElementById('s1-pair');
  if (pair) { pair.hidden = false; decorateBubbles(pair); }
}
function auHookEnter(n) {
  const t = document.getElementById(`s${n}-text`);
  if (t && auHyp[n] && auHyp[n].text != null && !t.value) t.value = auHyp[n].text;
  auHookInput(n);
  if (n === 1) {
    const go = document.getElementById('s1-continue');
    if (go) go.disabled = !(auHyp[1] && auHyp[1].done);
    if (auHyp[1] && auHyp[1].done) auHookDone(1);
  }
}

/* ── deck 5 / 12 / 18 · the roadmap: 3 stations right to left on a dashed path. Done =
   the deck's greyed art + grey label; current = halo + a pulse that plays twice. ── */
const AU_ROAD = [
  { icon: 'station-air.png', done: 'station-air-done.png', label: 'ممّ يتكوّن الهواء؟' },
  { icon: 'station-gas.png', done: 'station-gas-done.png', label: 'كيف نتعرّف على نوع الغاز؟' },
  { icon: 'station-trust.png', done: 'station-trust.png', label: 'متى يمكن الاعتماد على الاختبار؟' },
];
function auRoadEnter(n) {
  const road = document.querySelector(`#s${n} .au-road`);
  if (!road) return;
  const cur = Number(road.dataset.current);
  if (!road.dataset.built) {
    road.dataset.built = '1';
    road.innerHTML = '<span class="au-road-path" aria-hidden="true"></span>' + AU_ROAD.map((s, i) => {
      const k = i + 1, state = k < cur ? 'done' : (k === cur ? 'current' : 'later');
      return `<div class="au-station is-${state}"${state === 'current' ? ' aria-current="step"' : ''}>
        <span class="au-station-icon"><img loading="lazy" src="assets/img/${state === 'done' ? s.done : s.icon}" alt="" data-no-zoom></span>
        <span class="au-station-label">${s.label}</span></div>`;
    }).join('');
  }
  const id = `s${n}`, staged = !p3Seen[id] && p3Fresh;
  p3Stage(id);
  const c = road.querySelector('.is-current');
  if (!c) return;
  clearTimeout(road._pulseT);
  c.classList.remove('is-pulse');
  /* Elad 19.11: the current station IS the way forward (המשך stays grey) */
  if (!c.dataset.go) {
    c.dataset.go = '1';
    c.setAttribute('role', 'button'); c.tabIndex = 0;
    c.setAttribute('aria-label', 'للمرحلة: ' + c.querySelector('.au-station-label').textContent);
    c.addEventListener('click', () => { const h = c.querySelector('.click-hint'); if (h) h.remove(); advanceScreen(); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  }
  /* the current station pulses once it is in (after the path + 3 stations + their 1s fade when staged), and the
     tap gesture shows on it (two plays, then it goes) */
  const cfg = P3_STAGE[id], wait = staged && cfg ? cfg.first + 3 * cfg.step + 1000 : 0;
  road._pulseT = setTimeout(() => {
    void c.offsetWidth; c.classList.add('is-pulse');
    if (!c.querySelector('.click-hint')) c.appendChild(makeClickHint(`s${n}-hint-station`));
  }, wait);
}

/* ── deck 6-9 · the air donut on the Figma Pie & Donut template (QA 12.11, Elad): Type=Donut,
   Segments=3 (6455:24074) - 350px, ring inner radius 0.6547, 2px white seams, start 3 o'clock
   clockwise, fills = Data Visualization Purple/1000, /600, /700; sweeps = the real data (the
   component is edited by running totals). White SemiBold 20 % labels, Bold 22 centre label.
   Annotation Callout (6526:24234): subject-350 box, fixed 320 width, connector line + dot.
   Hover = only that segment's annotation; tap / Enter pins it (touch). המשך after all three. ── */
const AU_PIE = { size: 350, R: 175, r: 175 * 0.6547241806983948 };
const AU_SEGS = [
  { id: 'n2', pct: 78, fill: '#14112A', name: 'نيتروجين', aim: 180 },
  { id: 'o2', pct: 21, fill: '#7326D1', name: 'أكسجين' },
  { id: 'other', pct: 1, fill: '#9313AB', name: 'غازات أخرى' },
];
(function () { let t = 0; AU_SEGS.forEach(s => { s.a0 = t * 3.6; t += s.pct; s.a1 = t * 3.6; s.mid = (s.a0 + s.a1) / 2; }); })();
const auPieSt = { seen: {}, open: null, pinned: null };
/* angle 0 = 3 o'clock, clockwise (screen y down) */
function auPolar(a, rad) { const t = a * Math.PI / 180; return [AU_PIE.R + rad * Math.cos(t), AU_PIE.R + rad * Math.sin(t)]; }
function auArc(a0, a1, R, r) {
  const big = (a1 - a0) > 180 ? 1 : 0;
  const [x0, y0] = auPolar(a0, R), [x1, y1] = auPolar(a1, R), [x2, y2] = auPolar(a1, r), [x3, y3] = auPolar(a0, r);
  return `M${x0},${y0} A${R},${R} 0 ${big} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${big} 0 ${x3},${y3} Z`;
}
function auPieBuild() {
  const box = document.getElementById('s3-pie');
  if (!box || box.dataset.built) return;
  box.dataset.built = '1';
  const { size: S, R, r } = AU_PIE;
  box.innerHTML = `<svg viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="group" aria-label="مخطط تركيب الهواء: مرّروا الفأرة أو اضغطوا على جزء للتعرّف عليه">
    ${AU_SEGS.map(s => {
      /* the 1% sliver gets a wider invisible hit area so it can be hovered at all */
      const hit = s.pct < 5 ? `<path class="au-seg-hit" d="${auArc(s.a0 - 5, s.a1 + 1, R, r - 10)}"/>` : '';
      const lr = (R + r) / 2, [lx, ly] = auPolar(s.mid, lr);
      /* a label that cannot fit inside its slice sits just outside the ring, dark */
      const outside = s.pct < 5, [ox, oy] = auPolar(s.mid - 7, R + 30);
      const label = outside
        ? `<text class="au-pie-pct is-out" x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" text-anchor="start" dominant-baseline="central">${s.pct}%</text>`
        : `<text class="au-pie-pct" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${s.pct}%</text>`;
      return `<g class="au-seg" data-seg="${s.id}" role="button" tabindex="0" aria-label="${s.name}, ${s.pct}%" aria-pressed="false">
        ${hit}<path class="au-seg-fill" d="${auArc(s.a0, s.a1, R - 1, r + 1)}" fill="${s.fill}"/>${label}
      </g>`;
    }).join('')}
    <text class="au-pie-center" x="${R}" y="${R}" text-anchor="middle" dominant-baseline="central">تركيب الهواء</text>
  </svg>`;
  box.querySelectorAll('.au-seg').forEach(g => {
    const id = g.dataset.seg;
    g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') auPieShow(id); });
    g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') auPieShow(auPieSt.pinned); });
    g.addEventListener('click', () => { auPieSt.pinned = id; auPieShow(id); });
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auPieSt.pinned = id; auPieShow(id); } });
  });
}
/* show ONE annotation (or none); every shown segment counts as seen */
function auPieShow(id) {
  auDropHint('s3-hint-pie');
  auPieSt.open = id || null;
  if (id) auPieSt.seen[id] = true;
  document.querySelectorAll('#s3 .au-seg').forEach(g => {
    const on = g.dataset.seg === id;
    g.classList.toggle('is-open', on);
    g.setAttribute('aria-pressed', String(on));
  });
  AU_SEGS.forEach(s => { document.getElementById(`s3-call-${s.id}`).hidden = s.id !== id; });
  auPieConn();
  const c = document.getElementById('s3-continue');
  if (c) c.disabled = !AU_SEGS.every(s => auPieSt.seen[s.id]);
}
function auPieOpen(id) { auPieSt.pinned = id; auPieShow(id); }
/* Annotation Callout geometry, measured at runtime: the connector leaves the segment's outer
   edge horizontally (Bend=Straight), 90px long, the dot at the box end; the box is centred on
   the connector. Segments on the left of the ring get Side=Right (box on the left). */
function auPieConn() {
  const sec = document.getElementById('s3'), svg = document.getElementById('s3-conn');
  if (!sec || !svg) return;
  const id = auPieSt.open;
  if (!id) { svg.classList.remove('is-on'); return; }
  const seg = AU_SEGS.find(s => s.id === id), call = document.getElementById(`s3-call-${id}`);
  const pie = auRectIn(sec, document.querySelector('#s3-pie svg')), k = pie.w / AU_PIE.size;
  const [px, py] = auPolar(seg.aim != null ? seg.aim : seg.mid, AU_PIE.R + 2);
  const ax = pie.l + px * k, ay = pie.t + py * k, left = ax < pie.l + pie.w / 2, L = 90;
  const bx = left ? ax - L : ax + L;
  const h = call.offsetHeight, w = call.offsetWidth;
  const top = Math.max(24, Math.min(636 - 16 - h, ay - h / 2));
  call.style.top = top + 'px';
  call.style.left = (left ? bx - w : bx) + 'px';
  const ln = svg.querySelector('line'), dot = svg.querySelector('circle');
  ln.setAttribute('x1', ax); ln.setAttribute('y1', ay); ln.setAttribute('x2', left ? bx + 5 : bx - 5); ln.setAttribute('y2', ay);
  dot.setAttribute('cx', left ? bx + 5 : bx - 5); dot.setAttribute('cy', ay);
  svg.classList.add('is-on');
}
function auPieEnter() {
  auPieBuild();
  const c = document.getElementById('s3-continue');
  if (c) c.disabled = !AU_SEGS.every(s => auPieSt.seen[s.id]);
  if (auPieSt.pinned) auPieShow(auPieSt.pinned);
  else requestAnimationFrame(() => auTapHint(document.getElementById('s3'), document.querySelector('#s3 .au-seg[data-seg="n2"] text'), 's3-hint-pie', 0, 20));
}

/* QA 12.11 (Elad, dslide 24 "fix the graph per the notes at the start of the unit"): the read-only
   Figma donut (Donut, Segments=3 - same geometry, colours and labels as S3), no hover, no names. */
function auDonutRO(id) {
  const box = document.getElementById(id);
  if (!box || box.dataset.built) return;
  box.dataset.built = '1';
  const { size: S, R, r } = AU_PIE;
  box.innerHTML = `<svg viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" aria-hidden="true">${AU_SEGS.map(s => {
    const lr = (R + r) / 2, [lx, ly] = auPolar(s.mid, lr), out = s.pct < 5, [ox, oy] = auPolar(s.mid - 7, R + 30);
    return `<path class="au-seg-fill" d="${auArc(s.a0, s.a1, R - 1, r + 1)}" fill="${s.fill}"/>` + (out
      ? `<text class="au-pie-pct is-out" x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" text-anchor="start" dominant-baseline="central">${s.pct}%</text>`
      : `<text class="au-pie-pct" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${s.pct}%</text>`);
  }).join('')}<text class="au-pie-center" x="${R}" y="${R}" text-anchor="middle" dominant-baseline="central">تركيب الهواء</text></svg>`;
}
/* a question picture centred on its question: vertically on the block from the stem's top to the last
   option's bottom, horizontally in the free area between the left page margin (25) and the text */
function auCenterPic(n, sel) {
  requestAnimationFrame(() => {
    const sec = document.getElementById(`q${n}`), pic = sec && sec.querySelector(sel);
    if (!pic) return;
    const parts = [sec.querySelector('.quiz-stem'), sec.querySelector('.scq-answers')].filter(Boolean).map(e => auRectIn(sec, e));
    if (!parts.length || !pic.offsetWidth) return;
    const top = Math.min(...parts.map(p => p.t)), bottom = Math.max(...parts.map(p => p.t + p.h));
    /* the text's real left edge: the stem's rendered lines (its box is wider than its text) and the options */
    const sr = sec.getBoundingClientRect(), k = stageScale(), lefts = [];
    const stem = sec.querySelector('.quiz-stem');
    if (stem) {
      const tw = document.createTreeWalker(stem, NodeFilter.SHOW_TEXT);
      for (let t = tw.nextNode(); t; t = tw.nextNode()) {
        if (!t.textContent.trim()) continue;
        const rg = document.createRange(); rg.selectNodeContents(t);
        [...rg.getClientRects()].forEach(r => { if (r.width > 4) lefts.push((r.left - sr.left) / k); });
      }
    }
    sec.querySelectorAll('.scq-opt').forEach(o => lefts.push(auRectIn(sec, o).l));
    const textLeft = Math.min(...lefts), w = pic.offsetWidth, h = pic.offsetHeight;
    pic.style.left = Math.round((25 + textLeft) / 2 - w / 2) + 'px';
    pic.style.top = Math.round((top + bottom) / 2 - h / 2) + 'px';
  });
}

/* ── deck 10-11 · flip cards, two-way (liquid-uses lqFlip, standing 28.10) ── */
const auFlipSt = { flipped: {} };
/* QA 12.11 (Elad, dslide 4): the back text was blurry - the stage is CSS-scaled, and text on a
   3D-rotated face is rasterised before that scale. Once a flip has finished, the card is
   "settled": the faces go flat 2D (no rotateY) so the back text renders crisp; flipping again
   restores the 3D pose instantly and animates from there. */
function auFlip(card) {
  const inner = card.querySelector('.frc-card-inner');
  if (card.classList.contains('is-settled')) {
    inner.style.transition = 'none';
    card.classList.remove('is-settled');
    void inner.offsetWidth;
    inner.style.transition = '';
  }
  clearTimeout(card._settleT);
  const open = card.classList.toggle('is-flipped');
  if (open) card._settleT = setTimeout(() => { if (card.classList.contains('is-flipped')) card.classList.add('is-settled'); }, 650);
  card.setAttribute('aria-expanded', String(open));
  card.querySelector('.frc-card-front').toggleAttribute('aria-hidden', open);
  card.querySelector('.frc-card-back').toggleAttribute('aria-hidden', !open);
  const i = Number(card.dataset.index);
  auFlipSt.flipped[i] = true;
  /* the gesture shows until the FIRST action, then it is gone for good */
  auDropHint('s4-hint-cards');
  auFlipGate();
}
/* QA 10.11 (Elad, dslide 4): המשך only after every card has been flipped at least once
   (flipping a card back does not re-lock it). */
function auFlipGate() {
  const cards = document.querySelectorAll('#s4 .au-frc'), c = document.getElementById('s4-continue');
  if (c) c.disabled = ![...cards].every(k => auFlipSt.flipped[Number(k.dataset.index)]);
}
function auFlipEnter() {
  auFlipGate();
  if (Object.keys(auFlipSt.flipped).length) return;
  /* QA 12.11: on entry, on the RIGHTMOST card's top-right corner, so it stands out over the picture */
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const sec = document.getElementById('s4'), cards = [...document.querySelectorAll('#s4 .au-frc')];
    if (!sec || !cards.length || Object.keys(auFlipSt.flipped).length) return;
    const right = cards.reduce((m, c) => (c.getBoundingClientRect().right > m.getBoundingClientRect().right ? c : m));
    const r = auRectIn(sec, right);
    auTapHint(sec, right, 's4-hint-cards', r.w / 2 - 70, -r.h / 2 + 62);
  }));
}

/* ── deck 20-21 · ScratchCardsReveal (volume-liquid-01 S8's engine, ported): the cover is
   the card's state-01 art on a canvas; scratching erases it (destination-out), 60% clears
   the rest; Enter / Space reveals. המשך after all three. ── */
/* QA 10.11 (Elad, dslide 13): 80% scratched = the whole card is cleaned */
const AU_SC = { brush: 46, threshold: 0.75, revealed: [false, false, false], inited: false };
function auScratchPaint(card) {
  const cv = card.querySelector('.au-scratch-cover');
  const w = card.clientWidth, h = card.clientHeight;
  const ratio = stageScale() * (window.devicePixelRatio || 1);
  cv.width = Math.round(w * ratio); cv.height = Math.round(h * ratio);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const ctx = cv.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  /* QA 03.11 (Elad: "so the user knows what's going on"): the cover reads as a scratch card -
     a brushed-silver foil with a diagonal sheen and fine grain, the icon on a white disc */
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#C9D1DC'); g.addColorStop(.35, '#EEF2F7'); g.addColorStop(.5, '#D5DCE6');
  g.addColorStop(.7, '#F4F6FA'); g.addColorStop(1, '#BCC5D2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
  for (let x = -h; x < w; x += 9) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + h, 0); ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.5)' : 'rgba(120,132,150,.18)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
  }
  const R = Math.min(w, h) / 2 - 58, cx = w / 2, cy = h / 2 - 14;
  ctx.save(); ctx.shadowColor = 'rgba(40,60,90,.22)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  const img = new Image();
  img.onload = () => { const s = R * 1.5; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(img, cx - s / 2, cy - s / 2, s, s); ctx.restore(); };
  img.src = card.dataset.cover;
}
function auScratchErased(cv) {
  const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
  let clear = 0, total = 0;
  for (let i = 3; i < d.length; i += 64) { total++; if (d[i] <= 10) clear++; }
  return total ? clear / total : 0;
}
function auScratchReveal(card) {
  const i = Number(card.dataset.index);
  if (AU_SC.revealed[i]) return;
  AU_SC.revealed[i] = true;
  const cv = card.querySelector('.au-scratch-cover');
  if (cv) { const x = cv.getContext('2d'); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.restore(); }
  card.classList.add('is-revealed');
  card.setAttribute('aria-expanded', 'true');
  const c = document.getElementById('s13-continue');
  if (c) c.disabled = !AU_SC.revealed.every(Boolean);
  if (typeof onCustomState === 'function') onCustomState();   /* resume: a reveal by keyboard or mid-stroke */
}
function auScratchInit() {
  if (AU_SC.inited) return;
  AU_SC.inited = true;
  document.querySelectorAll('#s13 .au-scratch').forEach(card => {
    const cv = card.querySelector('.au-scratch-cover');
    let on = false, lx = 0, ly = 0;
    const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * card.clientWidth, y: (e.clientY - r.top) / r.height * card.clientHeight }; };
    const erase = (x0, y0, x1, y1) => {
      auDropHint('s13-hint-scratch');
      card.classList.add('is-scratching');
      const ctx = cv.getContext('2d');
      ctx.globalCompositeOperation = 'destination-out';
      /* 10.11 (audit critical 6): the brush inherited the last grain dot's fillStyle (alpha .5 or
         .18), so a stroke only thinned the foil and the card never counted as scratched */
      ctx.fillStyle = '#000';
      const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (AU_SC.brush / 2)));
      for (let s = 0; s <= steps; s++) {
        ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * s / steps, y0 + (y1 - y0) * s / steps, AU_SC.brush, 0, Math.PI * 2); ctx.fill();
      }
    };
    cv.addEventListener('pointerdown', e => {
      if (AU_SC.revealed[card.dataset.index]) return;
      on = true; cv.setPointerCapture(e.pointerId);
      const p = pt(e); lx = p.x; ly = p.y; erase(lx, ly, lx, ly);
    });
    let lastCheck = 0;
    cv.addEventListener('pointermove', e => {
      if (!on) return; const p = pt(e); erase(lx, ly, p.x, p.y); lx = p.x; ly = p.y;
      /* cleaned the moment 80% is reached, not only on release (checked at most every 120ms) */
      const t = performance.now();
      if (t - lastCheck > 120) { lastCheck = t; if (auScratchErased(cv) >= AU_SC.threshold) { on = false; auScratchReveal(card); } }
    });
    const end = () => { if (!on) return; on = false; if (auScratchErased(cv) >= AU_SC.threshold) auScratchReveal(card); };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auScratchReveal(card); } });
  });
}
function auScratchEnter() {
  auScratchInit();
  document.querySelectorAll('#s13 .au-scratch').forEach(card => { if (!AU_SC.revealed[card.dataset.index]) { card.classList.remove('is-scratching'); auScratchPaint(card); } });
  const c = document.getElementById('s13-continue');
  if (c) c.disabled = !AU_SC.revealed.every(Boolean);
  if (!AU_SC.revealed.some(Boolean)) requestAnimationFrame(() => {
    auTapHint(document.getElementById('s13'), document.querySelector('#s13 .au-scratch[data-index="0"]'), 's13-hint-scratch');
    const h = document.getElementById('s13-hint-scratch');
    if (h) h.classList.add('au-scrub');
  });
}

/* ── deck 14-16 · the gas lab: drag a tool onto the jar (pointer ghost, the 08.10 drag
   standard; a press without a move = the click fallback), the reaction plays, the tool
   goes home and its table cell unlocks. Reactions = the deck notes (14 / 15 / 16):
     O2  flame grows · limewater stays clear · the ember relights
     CO2 flame goes out · limewater turns milky · the ember goes out
     H2  a small pop (heard too: auPopSound) · limewater stays clear · the ember goes out (Elad 25.11)
   (deck 14's notes say the O2 ember "goes out" - its own key, video link and deck 17 say
   it relights; the key is built, flagged). ── */
const AU_REACT = {
  o2: { flame: 'boost', lime: 'clear', ember: 'relight' },
  co2: { flame: 'out', lime: 'milky', ember: 'out' },
  h2: { flame: 'pop', lime: 'clear', ember: 'out' },
};
const AU_SAY = {
  boost: 'كبُر اللهب', out: 'انطفأت النار', pop: 'سُمعت فرقعة صغيرة', clear: 'ماء الجير صافٍ', milky: 'ماء الجير عكر',
  relight: 'اشتعل العود', same: 'لم تتغيّر الجمرة',
};
const AU_COL = { flame: 0, lime: 1, ember: 2 };
const auLabSt = {};
const auLab = n => (auLabSt[n] = auLabSt[n] || { tested: {}, busy: false, liquid: null });
function auLabSelects(n) { return [...document.querySelectorAll(`#q${n} .dd-select`)]; }
function auLabLock(n) {
  const st = auLab(n), done = quizState[n] && quizState[n].done;
  if (done) return;
  auLabSelects(n).forEach((s, i) => {
    const tool = Object.keys(AU_COL).find(k => AU_COL[k] === i);
    s.disabled = !st.tested[tool];
    s.closest('td').classList.toggle('is-locked', !st.tested[tool]);
  });
}
function auLabEnter(n) {
  const sec = document.getElementById(`q${n}`);
  if (!sec) return;
  const lab = sec.querySelector('.au-lab');
  if (!lab.dataset.wired) { lab.dataset.wired = '1'; auLabWire(n, sec, lab); }
  auDdWire(n);
  auLabLock(n);
  const st = auLab(n);
  auLiqShow(lab, st.liquid, false);
  if (!Object.keys(st.tested).length) requestAnimationFrame(() => auLabHint(n));
  /* Elad 25.11 (ds 7-9): the jar's sticker blinks on every fresh entry - it tells the pupil the gas has changed */
  const fl = lab.querySelector('.au-jar-flash');
  if (fl && p3Fresh) { fl.classList.remove('is-blink'); void fl.offsetWidth; fl.classList.add('is-blink'); }
}
/* Elad 25.11 (ds 9): the hydrogen "pop" is HEARD. No sound file - synthesized, timed to the drawn burst (.8s after the
   tool is in), created inside the pupil's own press so it may play.
   Second version (Elad, same evening: "a different pop sound"): the first one was a noisy crack + thump. This is a
   clean round POP, like a cork - one short tone that drops fast (950 -> 260 Hz in 70ms) with a soft second
   harmonic and a 3ms tick on the attack; no noise. */
let auAC = null;
function auPopSound(delay) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ac = auAC = auAC || new AC(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + delay, out = ac.createGain(); out.gain.value = .9; out.connect(ac.destination);
    const tone = (type, f0, f1, peak, len) => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len * .6);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + len + .02);
    };
    tone('sine', 950, 260, .9, .12);          /* the pop itself */
    tone('triangle', 1900, 520, .25, .07);    /* a little brightness on top */
    tone('square', 2400, 2400, .12, .006);    /* the tick of the attack */
  } catch (e) {}
}
/* the drag gesture (Figma Cursor Drag): from the first tool to the jar, twice, then gone */
function auLabHint(n) {
  const sec = document.getElementById(`q${n}`);
  if (!sec || document.getElementById(`q${n}-hint-drag`)) return;
  const jar = sec.querySelector('.au-jar'), h = makeDragHint(`q${n}-hint-drag`);
  /* Elad 12.11 (STANDING): round 1 from the first tool, round 2 from a DIFFERENT tool, both to the jar */
  const aim = id => {
    const tool = sec.querySelector(`.au-tool[data-tool="${id}"]`);
    const a = auRectIn(sec, tool), b = auRectIn(sec, jar);
    h.style.left = (a.l + a.w / 2 - 150) + 'px'; h.style.top = (a.t + a.h * 0.3 - 150) + 'px';
    h.style.setProperty('--dx', (b.l + b.w / 2 - (a.l + a.w / 2)) + 'px');
    h.style.setProperty('--dy', (b.t + b.h * 0.25 - (a.t + a.h * 0.3)) + 'px');
  };
  aim('flame');
  h.addEventListener('animationiteration', e => { if (e.target === h && e.animationName === 'dragHintFade') aim('lime'); });
  sec.appendChild(h);
}
function auLabWire(n, sec, lab) {
  lab.querySelectorAll('.au-tool').forEach(btn => {
    let g = null, start = null, moved = false;
    let pid = null;
    btn.addEventListener('pointerdown', e => {
      /* QA 25.11 (Elad, ds 7: fast drags left a duplicate tool on the screen): a press never starts the
         browser's own drag / selection, and it first sweeps any copy an earlier drag left behind
         (a release the page never heard - outside the frame, a second button). */
      e.preventDefault();
      if (start) finish(null);
      sec.querySelectorAll('.au-ghost').forEach(x => x.remove());
      if (auLab(n).busy) return;
      lab.querySelectorAll('.au-tool.is-away').forEach(x => x.classList.remove('is-away'));
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      pid = e.pointerId;
      start = { x: e.clientX, y: e.clientY }; moved = false;
    });
    btn.addEventListener('pointermove', e => {
      if (!start || e.pointerId !== pid) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) { finish(null); return; }   /* the release was lost */
      if (!moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 4) return;
      if (!moved) {
        moved = true;
        auDropHint(`q${n}-hint-drag`);
        const r = auRectIn(sec, btn);
        g = btn.cloneNode(true); g.classList.add('au-ghost'); g.removeAttribute('id');
        g.style.width = r.w + 'px'; g.style.height = r.h + 'px';
        sec.appendChild(g); btn.classList.add('is-away');
        g._off = { x: auLocal(sec, start.x, start.y).x - r.l, y: auLocal(sec, start.x, start.y).y - r.t };
      }
      const p = auLocal(sec, e.clientX, e.clientY);
      g.style.left = (p.x - g._off.x) + 'px'; g.style.top = (p.y - g._off.y) + 'px';
      const j = lab.querySelector('.au-jar').getBoundingClientRect();
      lab.querySelector('.au-jar').classList.toggle('is-over', e.clientX > j.left && e.clientX < j.right && e.clientY > j.top - 40 && e.clientY < j.bottom);
    });
    const finish = e => {
      if (!start) return;
      const wasMove = moved; start = null;
      const jarEl = lab.querySelector('.au-jar'); jarEl.classList.remove('is-over');
      if (g) { g.remove(); g = null; }
      btn.classList.remove('is-away');
      if (!wasMove) { if (e && e.type === 'pointerup') auLabTest(n, btn.dataset.tool); return; }   /* the click fallback */
      const j = jarEl.getBoundingClientRect();
      const hit = e && e.type === 'pointerup' && e.clientX > j.left && e.clientX < j.right && e.clientY > j.top - 40 && e.clientY < j.bottom;
      if (g) { g.remove(); g = null; }
      btn.classList.remove('is-away');
      if (hit) auLabTest(n, btn.dataset.tool);
    };
    btn.addEventListener('pointerup', finish);
    btn.addEventListener('pointercancel', finish);
    btn.addEventListener('lostpointercapture', () => finish(null));
    btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auLabTest(n, btn.dataset.tool); } });
  });
}
function auLabTest(n, tool) {
  const st = auLab(n);
  if (st.busy) return;
  st.busy = true;
  auDropHint(`q${n}-hint-drag`);
  const sec = document.getElementById(`q${n}`), lab = sec.querySelector('.au-lab');
  const gas = lab.dataset.gas, kind = AU_REACT[gas][tool];
  const src = lab.querySelector(`.au-tool[data-tool="${tool}"]`);
  const jar = lab.querySelector('.au-jar');
  /* the actor: a copy of the tool, placed at the jar (match at the mouth, ember inside,
     the tube tilted over the mouth) */
  const actor = document.createElement('div');
  /* QA 22.11 (Elad, deck 14-16): the reaction class lands AFTER the actor is in - set at
     creation, the ember's relight transition never played and it arrived already burning,
     identical to the lit stick. Now it arrives as a glowing coal and then flares. */
  actor.className = `au-actor au-actor--${tool}`;
  actor.setAttribute('aria-hidden', 'true');
  const img = { flame: 'tool-stick-burnt.png', ember: 'tool-ember-clean.png', lime: 'tool-limewater.png' }[tool];
  actor.innerHTML = `<img loading="lazy" src="assets/img/${img}" alt="" data-no-zoom>` +
    (tool === 'ember' ? `<img loading="lazy" class="au-actor-burnt" src="assets/img/tool-stick-burnt.png" alt="" data-no-zoom>` : '') +
    auFxHtml(tool);
  auFxDefs();
  jar.appendChild(actor);
  src.classList.add('is-away');
  void actor.offsetWidth;
  actor.classList.add('is-in');
  requestAnimationFrame(() => requestAnimationFrame(() => actor.classList.add(`is-${kind}`)));
  if (kind === 'pop') auPopSound(.83);
  if (tool === 'lime') {
    /* the limewater pours in clear; with CO2 it clouds over once it is in the jar */
    st.liquid = kind;
    auLiqShow(lab, null, false);
    setTimeout(() => auLiqShow(lab, 'clear', true), 650);
    if (kind === 'milky') setTimeout(() => auLiqShow(lab, 'milky', true), 1700);
  }
  const live = lab.querySelector('.au-lab-status');
  if (live) live.textContent = AU_SAY[kind];
  setTimeout(() => {
    actor.classList.add('is-leaving');
    setTimeout(() => {
      actor.remove(); src.classList.remove('is-away');
      st.busy = false; st.tested[tool] = true;
      auLabLock(n);
      if (typeof onCustomState === 'function') onCustomState();   /* resume: the test finishes after the pointer is up */
      /* the table blinks twice to ask for the result (notes) */
      const td = auLabSelects(n)[AU_COL[tool]];
      if (td && !(quizState[n] && quizState[n].done)) {
        const cell = td.closest('td'); cell.classList.remove('is-blink'); void cell.offsetWidth; cell.classList.add('is-blink');
      }
    }, 350);
  }, 3200);
}

/* QA 03.11 (Elad: "make the flames look professional"): the reaction layer. Everything sits in
   .au-fx, an upright frame on the tool's tip (the actor is rotated about its tip; .au-fx is
   rotated back). Flame = 3 layered SVG paths (outer orange, inner yellow-white, blue base)
   with a two-rate flicker and a warm halo; smoke = blurred SVG wisps that draw and rise; the
   pop = flash + shock ring + rays + a stroked label; the ember = a pulsing coal; the
   limewater = a tapered stream into a liquid with a meniscus that clouds for CO2. */
/* the limewater level: 0 (empty) -> 1 (full rise); clouds over for 'milky'. Animated with rAF
   because the surface is an ellipse that must move, not scale. */
function auLiqDraw(svg, g, k) {
  const y = g.cy - g.rise * k, rx = (g.r - g.l) / 2, top = Math.max(4, g.ry * .8);
  const d = k <= 0.001 ? '' : `M${g.l} ${y} A${rx} ${top} 0 0 1 ${g.r} ${y} L${g.r} ${g.cy} A${rx} ${g.ry} 0 0 1 ${g.l} ${g.cy} Z`;
  svg.querySelectorAll('.au-liq-body').forEach(p => p.setAttribute('d', d));
  const e = svg.querySelector('.au-liq-top');
  e.setAttribute('cy', y); e.setAttribute('ry', top); e.style.display = k <= 0.001 ? 'none' : '';
}
function auLiqShow(lab, kind, animate) {
  const svg = lab.querySelector('.au-liq'), g = AU_LIQ[lab.dataset.gas];
  if (!svg || !g) return;
  svg.classList.toggle('is-milky', kind === 'milky');
  const to = kind ? 1 : 0, from = Number(svg.dataset.k || 0);
  cancelAnimationFrame(svg._raf);
  if (!animate || from === to) { svg.dataset.k = to; auLiqDraw(svg, g, to); return; }
  const t0 = performance.now(), dur = 1100;
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3), k = from + (to - from) * e;
    svg.dataset.k = k; auLiqDraw(svg, g, k);
    if (p < 1) svg._raf = requestAnimationFrame(step);
  };
  svg._raf = requestAnimationFrame(step);
}
function auFxDefs() {
  if (document.getElementById('au-fx-defs')) return;
  const d = document.createElement('div');
  d.innerHTML = `<svg id="au-fx-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <radialGradient id="auFlO" cx="50%" cy="80%" r="75%"><stop offset="0" stop-color="#fff4b8"/><stop offset=".38" stop-color="#ffc23d"/><stop offset=".72" stop-color="#ff7a12" stop-opacity=".92"/><stop offset="1" stop-color="#e5420a" stop-opacity="0"/></radialGradient>
    <radialGradient id="auFlM" cx="50%" cy="82%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fff3ad"/><stop offset="1" stop-color="#ffd54f" stop-opacity=".1"/></radialGradient>
    <linearGradient id="auFlC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff" stop-opacity="0"/><stop offset=".55" stop-color="#4b8cff" stop-opacity=".7"/><stop offset="1" stop-color="#2652c9" stop-opacity=".85"/></linearGradient>
    <linearGradient id="auStream" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fcde8" stop-opacity=".55"/><stop offset=".4" stop-color="#e9f6ff" stop-opacity=".95"/><stop offset="1" stop-color="#86bfe0" stop-opacity=".6"/></linearGradient>
  </defs></svg>`;
  document.body.appendChild(d.firstChild);
}
function auFxHtml(tool) {
  const flame = `<span class="au-fx-halo"></span><span class="au-fx-flame"><svg viewBox="0 0 40 80" aria-hidden="true">
      <g class="au-fl-g"><path class="au-fl-o" fill="url(#auFlO)" d="M20 1C27 19 38 33 36.5 52C35.5 67 28.5 78 20 78C11.5 78 4.5 67 3.5 52C2.5 36 13 24 20 1Z"/>
      <path class="au-fl-m" fill="url(#auFlM)" d="M20 24C25.5 36 30.5 45 29.5 57C28.8 68 25 75.5 20 75.5C15 75.5 11.2 68 10.5 57C9.8 47 14.5 37 20 24Z"/>
      <path class="au-fl-c" fill="url(#auFlC)" d="M20 52C23 57 25.5 62 24.8 68C24.2 73 22.4 75.5 20 75.5C17.6 75.5 15.8 73 15.2 68C14.5 62 17 57 20 52Z"/></g></svg></span>`;
  const smoke = `<span class="au-fx-smoke"><svg viewBox="0 0 60 120" aria-hidden="true">
      <path pathLength="1" d="M30 118C22 100 40 88 31 72C22 56 38 44 30 26C26 16 32 8 30 1"/>
      <path pathLength="1" d="M33 118C42 104 24 92 34 76C42 62 27 50 36 34C40 24 34 14 37 4"/></svg></span>`;
  if (tool === 'flame') return `<span class="au-fx">${flame}${smoke}
      <span class="au-fx-burst"></span><span class="au-fx-ring"></span>
      <span class="au-fx-rays"><svg viewBox="-50 -50 100 100" aria-hidden="true">${[0, 45, 90, 135, 180, 225, 270, 315].map(a =>
        `<line pathLength="1" x1="0" y1="-20" x2="0" y2="-44" transform="rotate(${a})"/>`).join('')}</svg></span>
      <span class="au-fx-pop">فرقعة!</span></span>`;
  if (tool === 'ember') return `<span class="au-fx"><span class="au-fx-coal"></span>${flame}${smoke}</span>`;
  return `<span class="au-fx"><span class="au-fx-stream"><svg viewBox="0 0 20 200" preserveAspectRatio="none" aria-hidden="true">
      <path fill="url(#auStream)" d="M6 0C6 40 8.5 90 8.5 200L11.5 200C11.5 90 14 40 14 0Z"/></svg></span>
      <span class="au-fx-splash"></span></span>`;
}

/* the deck's own breaks inside the solved boxes (deck 14-16 render); every other answer is one line */
const AU_DD_BR = {
  'يشتدّ اللهب ويشتعل بقوة': 'يشتدّ اللهب<br>ويشتعل بقوة',
  'يبقى الماء صافيًا': 'يبقى الماء<br>صافيًا',
  'يصبح الماء عكرًا': 'يصبح الماء<br>عكرًا',
  'تبقى الجمرة كما كانت': 'تبقى الجمرة<br>كما كانت',
};
/* deck 14-16: the value of each table select drawn on two lines (.au-dd-val); refreshed on
   change and whenever the engine marks / reveals (class or value set without an event) */
function auDdWire(n) {
  /* QA 12.11: the engine drawer (quizDdEnhance) draws the value now - no overlay label */
  if (typeof quizDdEnhance === 'function') return;
  auLabSelects(n).forEach(s => {
    if (s.dataset.auVal) return;
    s.dataset.auVal = '1';
    const v = document.createElement('span'); v.className = 'au-dd-val'; v.setAttribute('aria-hidden', 'true');
    s.after(v);
    const paint = () => {
      const t = s.selectedIndex >= 0 && s.value ? s.options[s.selectedIndex].text : 'اختاروا إجابة';
      v.innerHTML = AU_DD_BR[t] || t; v.classList.toggle('is-empty', !s.value);
    };
    s.addEventListener('change', paint);
    new MutationObserver(paint).observe(s, { attributes: true });
    paint(); setTimeout(paint, 0);
  });
}

/* QA 12.11.26 (Elad, dslides 46-47): the science-vs-technology explainer (YouTube TmylkZvKzfY, Arabic; was erFAaGvvyLQ) is a POPUP LAYER
   over S46, opened from its feedback link - the approved 44px close chip only, no navigation buttons. The player
   loads on open and is torn down on close (or on any navigation: goTo hides every *-popup), so it stops playing. */
const AU_VIDEO_SRC = 'https://www.youtube-nocookie.com/embed/TmylkZvKzfY?rel=0&modestbranding=1&playsinline=1&hl=ar&enablejsapi=1';
/* QA 26.11.26 (producer, ds 46): המשך opens only after the explainer was watched to its end. The player reports
   its state over postMessage (no API script). If the player never reports (blocked, offline, file://) closing the
   layer opens the button - the screen is never locked for good. */
let auV46Seen = false, auV46Talks = false;
try { auV46Seen = sessionStorage.getItem('au-ar-v46-seen') === '1'; } catch (e) {}
function auV46Sync() {
  const st = typeof quizState !== 'undefined' && quizState[46];
  const btn = document.getElementById('q46-check');
  if (btn && st && st.done) btn.disabled = !auV46Seen;
}
function auV46Done() {
  auV46Seen = true;
  try { sessionStorage.setItem('au-ar-v46-seen', '1'); } catch (e) {}
  auV46Sync();
  if (typeof onCustomState === 'function') onCustomState();   /* resume: the film ends with no click */
}
window.s46Resolved = auV46Sync;
window.addEventListener('message', e => {
  if (!/youtube(-nocookie)?\.com$/.test((e.origin || '').replace(/^https?:\/\//, ''))) return;
  let d = e.data;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch (err) { return; }
  if (!d || !d.info) return;
  const s = typeof d.info === 'number' ? d.info : d.info.playerState;
  if (typeof s === 'number') auV46Talks = true;
  if (s === 0) auV46Done();
});
function auVideoPopEl() {
  let ov = document.getElementById('au-video-popup');
  if (ov) return ov;
  ov = document.createElement('div');
  ov.id = 'au-video-popup';
  ov.className = 'hidden';
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'فيديو توضيحي: العلوم والتكنولوجيا');
  ov.innerHTML = '<div class="au-vp-frame"><iframe title="فيديو توضيحي: العلوم والتكنولوجيا" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' +
    '<button type="button" class="applet-zoom-btn applet-close-btn au-vp-close" aria-label="إغلاق والعودة إلى السؤال" onclick="auVideoPopClose()">' +
    '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><line x1="2" y1="2" x2="13" y2="13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="13" y1="2" x2="2" y2="13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>';
  document.getElementById('app').appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) auVideoPopClose(); });
  /* goTo hides it with .hidden - drop the player then too */
  new MutationObserver(() => { if (ov.classList.contains('hidden')) { const f = ov.querySelector('iframe'); auVideoPopLeave(f); if (f.src) f.removeAttribute('src'); } })
    .observe(ov, { attributes: true, attributeFilter: ['class'] });
  return ov;
}
/* platform layer (70-platform.js): an open 'played' is closed with its 'paused' before the player goes */
function auVideoPopLeave(f) {
  if (f && typeof onExplainerClose === 'function') { try { onExplainerClose(f); } catch (e) { console.error('[xAPI] explainer close', e); } }
}
function auVideoPopOpen() {
  const ov = auVideoPopEl();
  const fr = ov.querySelector('iframe');
  if (!fr.dataset.auWired) {
    fr.dataset.auWired = '1';
    fr.addEventListener('load', () => {
      if (!fr.src || fr.__ytPlayer) return;   /* a wired YT.Player does this handshake itself; the listener above hears its messages */
      const say = o => { try { fr.contentWindow.postMessage(JSON.stringify(o), '*'); } catch (e) {} };
      say({ event: 'listening', id: 'au46', channel: 'widget' });
      say({ event: 'command', func: 'addEventListener', args: ['onStateChange'], id: 'au46', channel: 'widget' });
    });
  }
  auV46Talks = false;
  fr.src = (typeof ytPopupSrc === 'function') ? ytPopupSrc(AU_VIDEO_SRC) : AU_VIDEO_SRC;
  if (typeof onExplainerOpen === 'function') { try { onExplainerOpen(fr); } catch (e) { console.error('[xAPI] explainer open', e); } }
  ov.classList.remove('hidden');
  ov.querySelector('.au-vp-close').focus();
}
function auVideoPopClose() {
  const ov = document.getElementById('au-video-popup');
  if (!ov) return;
  auVideoPopLeave(ov.querySelector('iframe'));
  ov.classList.add('hidden');
  if (!auV46Talks) auV46Done();
  const link = document.querySelector('#q46 .au-fb-link');
  if (link) link.focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const ov = document.getElementById('au-video-popup'); if (ov && !ov.classList.contains('hidden')) auVideoPopClose(); } });

/* QA 12.11.26 (Elad, dslide 45 - "not the first time"): in a lettered section ("א. ...") every line after the first
   starts where the TEXT starts, not under the letter: a hanging indent measured from the "א. " prefix in the
   paragraph's own font. Applies to the section line itself (a <br> or a wrap) and to the bold instruction
   paragraphs that follow it ("סמנו את כל התשובות הנכונות."), until a non-bold paragraph or the next section. */
function auHang(sec) {
  if (!sec) return;
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;top:-9999px;left:-9999px';
  document.body.appendChild(probe);
  sec.querySelectorAll('p').forEach(p => {
    if (p.dataset.hang) return;
    const m = p.textContent.trim().match(/^([\u05d0-\u05ea]|[\u0621-\u064a]\u0640?)\.\s/);
    if (!m) return;
    const cs = getComputedStyle(p.querySelector('strong') || p);
    probe.style.font = cs.font;
    probe.textContent = m[0];
    /* QA 22.11 (Elad, dslide 45 "close"): the probe sits in <body>, OUTSIDE the scaled stage, so its
       width is already layout px - dividing by stageScale() made the hang ~4px short on wide windows */
    const w = Math.round(probe.getBoundingClientRect().width);
    if (!w) return;
    p.dataset.hang = '1';
    p.style.paddingInlineStart = w + 'px';
    p.style.textIndent = -w + 'px';
    for (let q = p.nextElementSibling; q && q.tagName === 'P'; q = q.nextElementSibling) {
      const t = q.textContent.trim(), bold = q.querySelector('strong') && q.querySelector('strong').textContent.trim() === t;
      if (!bold || /^(?:[\u05d0-\u05ea]|[\u0621-\u064a]\u0640?)\.\s/.test(t)) break;
      q.dataset.hang = '1';
      q.style.paddingInlineStart = w + 'px';
    }
  });
  probe.remove();
}

/* ═══ QA 26.11.26 (Elad, ds 52 + ds 58): producer voice-over = the approved האזנה button (partical-01 muRead*, the
   optional-narration state of 24.11: nothing is gated, the text is on screen). Play <-> pause, restart after the end,
   a glove click hint until the first press, leaving the screen stops the audio. ═══ */
const AU_NARR = { 52: 'narration-s52.mp3', 58: 'narration-s58.mp3' };
const AU_READ_HEARD = {};
const AU_READ_ICON = `<span class="tra-icon" aria-hidden="true">
  <img class="tra-ico-bg" src="../unit-assets/img/audio/circle.svg" alt="">
  <img class="tra-ico tra-ico-play" src="../unit-assets/img/audio/play.svg" alt="">
  <img class="tra-ico tra-ico-play-h" src="../unit-assets/img/audio/play-hover.svg" alt="">
  <img class="tra-ico tra-ico-bar1" src="../unit-assets/img/audio/pause-bar.svg" alt="">
  <img class="tra-ico tra-ico-bar2" src="../unit-assets/img/audio/pause-bar.svg" alt="">
  <img class="tra-ico tra-ico-pause-h" src="../unit-assets/img/audio/pause-hover.svg" alt=""></span>`;
function auReadEls(n) { return { a: document.getElementById(`s${n}-narration`), b: document.getElementById(`s${n}-audio`) }; }
function auReadPaint(n) {
  const { a, b } = auReadEls(n);
  if (!a || !b) return;
  const on = !a.paused && !a.ended;
  b.classList.toggle('is-playing', on);
  b.setAttribute('aria-pressed', String(on));
  b.setAttribute('aria-label', on ? 'إيقاف القراءة' : 'الاستماع إلى النص');
  const l = b.querySelector('.tra-label');
  if (l) l.textContent = on ? l.dataset.pause : l.dataset.play;
}
function auReadToggle(n) {
  const { a } = auReadEls(n);
  if (!a) return;
  AU_READ_HEARD[n] = true;
  const h = document.getElementById(`s${n}-hint-audio`); if (h) h.remove();
  if (a.paused || a.ended) { if (a.ended) a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); }
  else a.pause();
  auReadPaint(n);
}
function auReadEnter(n) {
  /* the narration of a screen we left stops */
  document.querySelectorAll('#app audio[id$="-narration"]').forEach(a => {
    if (a.id !== `s${n}-narration` && !a.paused) { a.pause(); auReadPaint(Number(a.id.slice(1, -10))); }
  });
  if (!AU_NARR[n]) return;
  const sec = document.querySelector(`.screen[data-screen="${n}"]`);
  if (!sec) return;
  if (!document.getElementById(`s${n}-audio`)) {
    sec.insertAdjacentHTML('afterbegin', `<audio id="s${n}-narration" src="assets/audio/${AU_NARR[n]}" preload="auto"></audio>`);
    sec.insertAdjacentHTML('beforeend', `<button type="button" class="tra-btn" id="s${n}-audio" aria-label="الاستماع إلى النص" aria-pressed="false" onclick="auReadToggle(${n})">` +
      `<span class="tra-label" data-play="استماع" data-pause="إيقاف">استماع</span>${AU_READ_ICON}</button>`);
    const a = document.getElementById(`s${n}-narration`);
    ['play', 'pause', 'ended'].forEach(ev => a.addEventListener(ev, () => auReadPaint(n)));
  }
  auReadPaint(n);
  if (!AU_READ_HEARD[n] && typeof auTapHint === 'function') requestAnimationFrame(() => auTapHint(sec, document.getElementById(`s${n}-audio`), `s${n}-hint-audio`, -52, 6));
}
