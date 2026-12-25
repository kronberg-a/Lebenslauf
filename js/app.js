import {
  PROFILE as PROFILE_DE,
  GRADE_PROGRESSION as GRADE_PROGRESSION_DE,
  EDUCATION as EDUCATION_DE,
  CATEGORIES as CATEGORIES_DE,
  ACHIEVEMENTS as ACHIEVEMENTS_DE,
  PROJECTS as PROJECTS_DE,
  LANGUAGES as LANGUAGES_DE,
  INTERESTS as INTERESTS_DE
} from './data.js';
import {
  UI_EN,
  PROFILE_EN,
  GRADE_PROGRESSION_EN,
  EDUCATION_EN,
  CATEGORIES_EN,
  ACHIEVEMENTS_EN,
  PROJECTS_EN,
  LANGUAGES_EN,
  INTERESTS_EN
} from './data-en.js';

const UI_DE = {
  pageTitle: 'Aliaksandr Safronenka — Curriculum Vitae',
  railSub: 'Heinrich-Hertz-Gymnasium<br />Berlin · Klasse 10',
  nav: {
    profil: 'Profil',
    bildung: 'Werdegang',
    wettbewerbe: 'Wettbewerbsregister',
    projekte: 'Projekte',
    kompetenzen: 'Kompetenzen'
  },
  printBtn: 'PDF / Drucken',
  heroEyebrow: 'CURRICULUM VITAE · AKADEMISCHES DOSSIER',
  metaLabels: {
    school: 'Schule',
    born: 'Geboren',
    location: 'Wohnort',
    phone: 'Telefon',
    email: 'E-Mail',
    github: 'GitHub'
  },
  kpis: {
    chessFirst: { label: 'Erste Plätze im Schach', sub: '6× Berliner Meister · 2× Open' },
    top5: { label: 'Top-5 Bund / Land', sub: 'Mathe, Schach & Forschung' },
    gpa: { label: 'Aktueller Zeugnis-Ø', sub: 'Verbesserung von 2,0 auf 1,2' },
    total: { label: 'Dokumentierte Erfolge', sub: 'Vollständig eingeordnet' }
  },
  edu: {
    kicker: 'AKADEMISCHER WERDEGANG',
    title: 'Schulbildung & Leistungsentwicklung',
    intro:
      'Durchgängige Bestleistungen seit der Grundschule, parallele universitäre Begabtenförderung in Mathematik sowie eine kontinuierliche Steigerung am Berliner MINT-Spezialgymnasium.',
    panelKicker: 'MITTELSTUFE · HEINRICH-HERTZ-GYMNASIUM',
    panelTitle: 'Notenentwicklung: Ø 2,0 → Ø 1,2',
    delta: 'VERÄNDERUNG: −0,8 NOTENPUNKTE',
    defaultNote: 'Abschluss Schuljahr 2025/26 (08.07.2026) · Mauszeiger auf Messpunkt für Details',
    classPrefix: 'KLASSE',
    ongoing: 'laufend'
  },
  comp: {
    kicker: 'WETTBEWERBE & AUSZEICHNUNGEN',
    title: 'Wettbewerbsregister',
    intro:
      'Vollständiges chronologisches Register aller Wettbewerbe und Auszeichnungen. Jeder Eintrag öffnet eine detaillierte Einordnung zur Entwicklungsrelevanz, Selektivität und Leistungsstärke.',
    hint: 'Eintrag anklicken für vollständige Einordnung',
    colDate: 'ZEITRAUM',
    colEvent: 'WETTBEWERB / AUSZEICHNUNG',
    colResult: 'ERGEBNIS',
    singular: 'EINTRAG',
    plural: 'EINTRÄGE',
    p1: 'Bedeutung für die Entwicklung',
    p2: 'Anspruch & Selektivität',
    p3: 'Einordnung der Leistung'
  },
  proj: {
    kicker: 'SOFTWAREENTWICKLUNG & QUANTITATIVE FORSCHUNG',
    title: 'Eigene Projekte',
    intro:
      'Eigenständig konzipierte und realisierte Webanwendungen, Lernplattformen und quantitative Trading-Strategien – dokumentiert auf GitHub.',
    source: 'Quellcode'
  },
  skills: {
    kicker: 'SPRACHEN & INTERESSEN',
    title: 'Sprachen & Persönliches Profil',
    langKicker: 'SPRACHKENNTNISSE',
    langSub: '4 SPRACHEN · 3× C1 / MUTTERSPRACHE'
  },
  footer: {
    meta: 'ALIAKSANDR SAFRONENKA · HEINRICH-HERTZ-GYMNASIUM BERLIN',
    top: '↑ NACH OBEN'
  }
};

const FORMAL_UI_EN = {
  pageTitle: UI_EN.pageTitle,
  railSub: 'Heinrich-Hertz-Gymnasium<br />Berlin · Grade 10',
  nav: {
    profil: 'Profile',
    bildung: 'Education',
    wettbewerbe: 'Competition Registry',
    projekte: 'Projects',
    kompetenzen: 'Competencies'
  },
  printBtn: 'PDF / Print',
  heroEyebrow: 'CURRICULUM VITAE · ACADEMIC DOSSIER',
  metaLabels: UI_EN.metaLabels,
  kpis: {
    chessFirst: { label: 'First Places in Chess', sub: '6× Berlin Champ · 2× Open' },
    top5: { label: 'Top-5 National / State', sub: 'Math, Chess & Research' },
    gpa: { label: 'Current Grade Average', sub: 'Improved from 2.0 to 1.2' },
    total: { label: 'Documented Entries', sub: 'Fully analyzed & verified' }
  },
  edu: {
    kicker: 'ACADEMIC TRAJECTORY',
    title: 'Education & Academic Progression',
    intro: UI_EN.edu.intro,
    panelKicker: UI_EN.edu.panelKicker,
    panelTitle: 'Grade Progression: 2.0 → 1.2',
    delta: 'IMPROVEMENT: −0.8 GRADE POINTS',
    defaultNote: 'End of school year 2025/26 (08.07.2026) · Hover any node for details',
    classPrefix: 'TERM',
    ongoing: 'ongoing'
  },
  comp: {
    kicker: 'COMPETITIONS & HONORS',
    title: 'Competition Registry',
    intro:
      'Complete chronological ledger of all competitions and honors. Select any row to open a structured dossier detailing developmental relevance, selectivity, and achievement impact.',
    hint: 'Select any entry for full analysis',
    colDate: 'PERIOD',
    colEvent: 'COMPETITION / DISTINCTION',
    colResult: 'RESULT',
    singular: 'ENTRY',
    plural: 'ENTRIES',
    p1: UI_EN.comp.pillar1,
    p2: UI_EN.comp.pillar2,
    p3: UI_EN.comp.pillar3
  },
  proj: {
    kicker: 'SOFTWARE ENGINEERING & QUANTITATIVE RESEARCH',
    title: 'Independent Projects',
    intro: UI_EN.proj.intro,
    source: 'Source Code'
  },
  skills: {
    kicker: 'LANGUAGES & INTERESTS',
    title: 'Languages & Personal Profile',
    langKicker: 'LANGUAGES',
    langSub: '4 LANGUAGES · 3× C1 / NATIVE'
  },
  footer: {
    meta: 'ALIAKSANDR SAFRONENKA · HEINRICH-HERTZ-GYMNASIUM BERLIN',
    top: '↑ BACK TO TOP'
  }
};

const DATASETS = {
  de: {
    ui: UI_DE,
    profile: PROFILE_DE,
    grades: GRADE_PROGRESSION_DE,
    education: EDUCATION_DE,
    categories: CATEGORIES_DE,
    achievements: ACHIEVEMENTS_DE,
    projects: PROJECTS_DE,
    languages: LANGUAGES_DE,
    interests: INTERESTS_DE
  },
  en: {
    ui: FORMAL_UI_EN,
    profile: PROFILE_EN,
    grades: GRADE_PROGRESSION_EN,
    education: EDUCATION_EN,
    categories: CATEGORIES_EN,
    achievements: ACHIEVEMENTS_EN,
    projects: PROJECTS_EN,
    languages: LANGUAGES_EN,
    interests: INTERESTS_EN
  }
};

let currentLang = localStorage.getItem('cv-formal-lang') === 'en' ? 'en' : 'de';
let hasBooted = false;
let activeCategory = 'all';
let visibleList = [];
let activeDrawerIdx = -1;

const getData = () => DATASETS[currentLang];
const fmtGpa = (v) => (currentLang === 'en' ? v.toFixed(1) : v.toFixed(1).replace('.', ','));

/* ==========================================================================
   STATISCHE ÜBERSETZUNGEN
   ========================================================================== */
function applyTranslations() {
  const { ui } = getData();
  document.documentElement.lang = currentLang;
  document.title = ui.pageTitle;

  document.getElementById('railSub').innerHTML = ui.railSub;
  document.querySelectorAll('.rail-nav__item').forEach((el) => {
    const key = el.dataset.nav;
    const lbl = el.querySelector('.rail-nav__label');
    if (lbl && ui.nav[key]) lbl.textContent = ui.nav[key];
  });

  document.getElementById('printBtn').textContent = ui.printBtn;
  document.getElementById('heroEyebrow').textContent = ui.heroEyebrow;

  document.getElementById('eduKicker').textContent = ui.edu.kicker;
  document.getElementById('eduTitle').textContent = ui.edu.title;
  document.getElementById('eduIntro').textContent = ui.edu.intro;
  document.getElementById('gradeKicker').textContent = ui.edu.panelKicker;
  document.getElementById('gradeTitle').textContent = ui.edu.panelTitle;
  document.getElementById('gradeDeltaText').textContent = ui.edu.delta;

  document.getElementById('compKicker').textContent = ui.comp.kicker;
  document.getElementById('compTitle').textContent = ui.comp.title;
  document.getElementById('compIntro').textContent = ui.comp.intro;
  document.getElementById('registryHint').textContent = ui.comp.hint;
  document.getElementById('colDate').textContent = ui.comp.colDate;
  document.getElementById('colEvent').textContent = ui.comp.colEvent;
  document.getElementById('colResult').textContent = ui.comp.colResult;
  document.getElementById('drawerPillar1').textContent = ui.comp.p1;
  document.getElementById('drawerPillar2').textContent = ui.comp.p2;
  document.getElementById('drawerPillar3').textContent = ui.comp.p3;

  document.getElementById('projKicker').textContent = ui.proj.kicker;
  document.getElementById('projTitle').textContent = ui.proj.title;
  document.getElementById('projIntro').textContent = ui.proj.intro;

  document.getElementById('skillsKicker').textContent = ui.skills.kicker;
  document.getElementById('skillsTitle').textContent = ui.skills.title;
  document.getElementById('langHeadKicker').textContent = ui.skills.langKicker;
  document.getElementById('langHeadSub').textContent = ui.skills.langSub;

  document.getElementById('footerMeta').textContent = ui.footer.meta;
  document.getElementById('footerTop').textContent = ui.footer.top;

  document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

/* ==========================================================================
   I. PROFIL & METRIKEN
   ========================================================================== */
function renderProfile(skipCount = false) {
  const { profile, grades, achievements, ui } = getData();
  document.getElementById('heroRole').textContent = profile.role;
  document.getElementById('heroStatement').textContent = profile.statement;

  const metaRows = [
    [ui.metaLabels.school, profile.school],
    [ui.metaLabels.born, `${profile.birthDate}, ${profile.birthPlace}`],
    [ui.metaLabels.location, profile.location],
    [ui.metaLabels.phone, `<a href="tel:${profile.phone.replace(/\s+/g, '')}">${profile.phone}</a>`],
    [ui.metaLabels.email, `<a href="mailto:${profile.email}">${profile.email}</a>`],
    [ui.metaLabels.github, `<a href="${profile.github}" target="_blank" rel="noopener noreferrer">${profile.githubHandle} ↗</a>`]
  ];

  document.getElementById('dossierMeta').innerHTML = metaRows
    .map(
      ([k, v]) => `
      <div class="ledger-meta__row">
        <dt>${k}</dt>
        <dd>${v}</dd>
      </div>`
    )
    .join('');

  const chessFirst = achievements.filter((a) => a.category === 'chess' && a.isFirstPlace).length;
  const top5 = achievements.filter((a) => a.isTop5National).length;
  const latestGpa = [...grades].reverse().find((g) => g.gpa !== null)?.gpa ?? 1.2;
  const total = achievements.length;

  const metrics = [
    { val: chessFirst, dec: 0, pad: true, label: ui.kpis.chessFirst.label, sub: ui.kpis.chessFirst.sub },
    { val: top5, dec: 0, pad: true, label: ui.kpis.top5.label, sub: ui.kpis.top5.sub },
    { val: latestGpa, dec: 1, pad: false, label: ui.kpis.gpa.label, sub: ui.kpis.gpa.sub },
    { val: total, dec: 0, pad: true, label: ui.kpis.total.label, sub: ui.kpis.total.sub }
  ];

  const ledger = document.getElementById('metricLedger');
  ledger.innerHTML = metrics
    .map((m, i) => {
      const formatted =
        m.dec > 0 ? fmtGpa(m.val) : m.pad ? String(m.val).padStart(2, '0') : String(m.val);
      return `
        <div class="metric-cell reveal-wipe ${skipCount ? 'is-visible' : ''}" style="--delay: ${i * 70}ms;">
          <span
            class="metric-cell__val"
            data-target="${m.val}"
            data-dec="${m.dec}"
            data-pad="${m.pad ? '1' : '0'}"
            ${skipCount ? 'data-done="1"' : ''}
          >${skipCount ? formatted : '00'}</span>
          <span class="metric-cell__label">${m.label}</span>
          <span class="metric-cell__sub">${m.sub}</span>
        </div>`;
    })
    .join('');
}

function rollCounter(el) {
  const target = parseFloat(el.dataset.target);
  const dec = parseInt(el.dataset.dec || '0', 10);
  const pad = el.dataset.pad === '1';
  const duration = 1050;
  const start = performance.now();

  const frame = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    const cur = target * eased;
    if (dec > 0) {
      el.textContent = fmtGpa(cur);
    } else {
      const n = Math.round(cur);
      el.textContent = pad ? String(n).padStart(2, '0') : String(n);
    }
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* ==========================================================================
   II. MONOCHROME NOTENKURVE MIT FADENKREUZ & WERDEGANG
   ========================================================================== */
function renderGradeChart() {
  const { grades, ui } = getData();
  const wrap = document.getElementById('gradeChartWrap');
  const termOut = document.getElementById('gradeReadoutTerm');
  const valOut = document.getElementById('gradeReadoutVal');
  const noteOut = document.getElementById('gradeNoteText');

  const W = 820;
  const H = 260;
  const padL = 56;
  const padR = 52;
  const padT = 42;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yFor = (g) => padT + ((g - 1.0) / 1.2) * plotH;
  const xFor = (i) => padL + (i / (grades.length - 1)) * plotW;

  const done = grades.map((g, i) => ({ ...g, i })).filter((d) => d.gpa !== null);
  const pts = done.map((d) => ({ ...d, x: xFor(d.i), y: yFor(d.gpa) }));

  const polyPath = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  const pending = grades.map((g, i) => ({ ...g, i })).filter((d) => d.gpa === null);
  let pendingSvg = '';
  if (pending.length) {
    const last = pts[pts.length - 1];
    const px = xFor(pending[0].i);
    pendingSvg = `
      <line x1="${last.x}" y1="${last.y}" x2="${px}" y2="${last.y}" stroke="#b8b8b8" stroke-width="1.2" stroke-dasharray="3 4" />
      <g class="chart-node" data-term="${pending[0].term}" data-val="${ui.edu.ongoing}" data-note="${pending[0].note}" data-x="${px}">
        <rect x="${px - 4.5}" y="${last.y - 4.5}" width="9" height="9" fill="#ffffff" stroke="#8a8a8a" stroke-width="1.2" stroke-dasharray="2 1" />
        <text x="${px}" y="${last.y - 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#6e6e6e">${ui.edu.ongoing}</text>
      </g>
    `;
  }

  const hGrid = [1.0, 1.4, 1.8, 2.2]
    .map((g) => {
      const y = yFor(g);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#eaeaea" stroke-width="1" />
        <text x="${padL - 14}" y="${y + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#6e6e6e">${fmtGpa(g)}</text>
      `;
    })
    .join('');

  const xTicks = grades
    .map((g, i) => {
      const x = xFor(i);
      return `
        <line x1="${x}" y1="${padT}" x2="${x}" y2="${H - padB}" stroke="#f2f2f2" stroke-width="1" />
        <text x="${x}" y="${H - 14}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="${g.gpa === null ? '#999' : '#383838'}">${g.term}</text>
      `;
    })
    .join('');

  const lastPt = pts[pts.length - 1];

  const nodesSvg = pts
    .map((p, idx) => {
      const active = idx === pts.length - 1;
      return `
        <g class="chart-node ${active ? 'is-active' : ''}" data-term="${p.term}" data-val="${fmtGpa(p.gpa)}" data-note="${p.note}" data-x="${p.x}" tabindex="0" role="button">
          <rect x="${p.x - 16}" y="${padT}" width="32" height="${plotH}" fill="transparent" />
          <rect class="node-mark" x="${p.x - 4.5}" y="${p.y - 4.5}" width="9" height="9" />
          <text x="${p.x}" y="${p.y - 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="500" fill="#0a0a0a">${fmtGpa(p.gpa)}</text>
        </g>
      `;
    })
    .join('');

  wrap.innerHTML = `
    <svg class="mono-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grade progression">
      ${xTicks}
      ${hGrid}
      <line class="crosshair-line is-active" id="crosshairLine" x1="${lastPt.x}" y1="${padT}" x2="${lastPt.x}" y2="${H - padB}" />
      <path class="mono-curve" d="${polyPath}" />
      ${pendingSvg}
      ${nodesSvg}
    </svg>
  `;

  termOut.textContent = `${ui.edu.classPrefix} ${lastPt.term}`;
  valOut.textContent = fmtGpa(lastPt.gpa);
  noteOut.textContent = ui.edu.defaultNote;

  const crosshair = document.getElementById('crosshairLine');
  const activate = (node) => {
    wrap.querySelectorAll('.chart-node').forEach((n) => n.classList.remove('is-active'));
    node.classList.add('is-active');
    const x = node.dataset.x;
    crosshair.setAttribute('x1', x);
    crosshair.setAttribute('x2', x);
    crosshair.classList.add('is-active');
    termOut.textContent = `${ui.edu.classPrefix} ${node.dataset.term}`;
    valOut.textContent = node.dataset.val;
    noteOut.textContent = node.dataset.note;
  };

  wrap.querySelectorAll('.chart-node').forEach((node) => {
    node.addEventListener('mouseenter', () => activate(node));
    node.addEventListener('focus', () => activate(node));
    node.addEventListener('click', () => activate(node));
  });
}

function renderEducation(visibleNow = false) {
  const { education } = getData();
  document.getElementById('educationList').innerHTML = education
    .map(
      (e, i) => `
      <article class="chrono-row reveal-wipe ${visibleNow ? 'is-visible' : ''}" style="--delay: ${i * 60}ms;">
        <div class="chrono-row__left">
          <span class="chrono-row__period">${e.period}</span>
          <span class="chrono-row__loc">${e.location}</span>
        </div>
        <div>
          <div class="chrono-row__head">
            <h3 class="chrono-row__title">${e.institution}</h3>
            <span class="chrono-row__badge">${e.highlight}</span>
          </div>
          <p class="chrono-row__sub">${e.subtitle}</p>
          <p class="chrono-row__desc">${e.details}</p>
        </div>
      </article>`
    )
    .join('');
}

/* ==========================================================================
   III. WETTBEWERBSREGISTER & ARCHIVALISCHER DRAWER
   ========================================================================== */
function renderFilters() {
  const { categories, achievements } = getData();
  const bar = document.getElementById('filterBar');
  const rule = document.getElementById('filterRule');

  const html = categories
    .map((c) => {
      const n =
        c.id === 'all'
          ? achievements.length
          : achievements.filter((a) => a.category === c.id).length;
      return `
        <button
          type="button"
          role="tab"
          class="tab-btn ${c.id === activeCategory ? 'is-active' : ''}"
          aria-selected="${c.id === activeCategory}"
          data-cat="${c.id}"
        >
          <span>${c.label}</span>
          <span class="tab-btn__n">${String(n).padStart(2, '0')}</span>
        </button>`;
    })
    .join('');

  bar.innerHTML = '';
  bar.appendChild(rule);
  bar.insertAdjacentHTML('beforeend', html);

  bar.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      bar.querySelectorAll('.tab-btn').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      positionTabRule();
      renderRegistry();
    });
  });

  requestAnimationFrame(positionTabRule);
}

function positionTabRule() {
  const bar = document.getElementById('filterBar');
  const rule = document.getElementById('filterRule');
  const active = bar.querySelector('.tab-btn.is-active');
  if (!active) return;
  rule.style.width = `${active.offsetWidth}px`;
  rule.style.transform = `translateX(${active.offsetLeft}px)`;
}

function renderRegistry() {
  const { achievements, categories, ui } = getData();
  visibleList = (
    activeCategory === 'all'
      ? [...achievements]
      : achievements.filter((a) => a.category === activeCategory)
  ).sort((a, b) => b.sortKey - a.sortKey);

  const catObj = categories.find((c) => c.id === activeCategory);
  document.getElementById('registryCount').textContent = `${String(visibleList.length).padStart(2, '0')} ${
    visibleList.length === 1 ? ui.comp.singular : ui.comp.plural
  } — ${catObj ? catObj.label.toUpperCase() : ''}`;

  const container = document.getElementById('registryList');
  container.innerHTML = visibleList
    .map((item, idx) => {
      const topClass = item.tier === 'national' || item.isFirstPlace ? 'reg-row--top' : '';
      return `
        <button
          type="button"
          class="reg-row ${topClass}"
          data-idx="${idx}"
          style="--row-delay: ${Math.min(idx * 28, 320)}ms;"
        >
          <span class="reg-row__date">${item.date}</span>
          <span class="reg-row__main">
            <span class="reg-row__title">${item.title}</span>
            <span class="reg-row__meta">${item.categoryLabel} · ${item.location}</span>
          </span>
          <span class="reg-row__result">${item.shortMetric}</span>
          <span class="reg-row__arrow" aria-hidden="true">→</span>
        </button>`;
    })
    .join('');

  container.querySelectorAll('.reg-row').forEach((row) => {
    row.addEventListener('click', () => openDrawer(parseInt(row.dataset.idx, 10)));
  });
}

const drawer = document.getElementById('archivalDrawer');
const scrim = document.getElementById('drawerScrim');
const stage = document.getElementById('drawerStage');
const drawerScroll = document.getElementById('drawerScroll');

function fillDrawer(idx) {
  const item = visibleList[idx];
  if (!item) return;

  document.getElementById('drawerIndex').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(visibleList.length).padStart(2, '0')}`;
  document.getElementById('drawerCategory').textContent = item.categoryLabel;
  document.getElementById('drawerDate').textContent = item.exactDate;
  document.getElementById('drawerTier').textContent = item.tierLabel;
  document.getElementById('drawerTitle').textContent = item.title;
  document.getElementById('drawerLocation').textContent = item.location;
  document.getElementById('drawerBadge').textContent = item.badge;
  document.getElementById('drawerSummary').textContent = item.summary;

  document.getElementById('drawerImportance').textContent = item.explanation.importance;
  document.getElementById('drawerChallenge').textContent = item.explanation.challenge;
  document.getElementById('drawerImpact').textContent = item.explanation.impact;
}

function openDrawer(idx) {
  activeDrawerIdx = idx;
  fillDrawer(idx);
  drawerScroll.scrollTop = 0;

  drawer.classList.remove('is-ready');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  scrim.classList.add('is-open');
  scrim.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');

  requestAnimationFrame(() => {
    setTimeout(() => {
      if (drawer.classList.contains('is-open')) drawer.classList.add('is-ready');
    }, 140);
  });
}

function closeDrawer() {
  if (!drawer.classList.contains('is-open')) return;
  drawer.classList.remove('is-open', 'is-ready');
  drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('is-open');
  scrim.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
}

function stepDrawer(delta) {
  if (!drawer.classList.contains('is-open') || visibleList.length < 2) return;
  const leaveClass = delta > 0 ? 'is-leaving-left' : 'is-leaving-right';
  stage.classList.add(leaveClass);
  drawer.classList.remove('is-ready');

  setTimeout(() => {
    activeDrawerIdx = (activeDrawerIdx + delta + visibleList.length) % visibleList.length;
    fillDrawer(activeDrawerIdx);
    drawerScroll.scrollTop = 0;
    stage.classList.remove(leaveClass);
    requestAnimationFrame(() => drawer.classList.add('is-ready'));
  }, 190);
}

function setupDrawer() {
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.getElementById('drawerPrev').addEventListener('click', () => stepDrawer(-1));
  document.getElementById('drawerNext').addEventListener('click', () => stepDrawer(1));

  window.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'ArrowRight') stepDrawer(1);
    if (e.key === 'ArrowLeft') stepDrawer(-1);
  });
}

/* ==========================================================================
   IV. PROJEKTE & V. KOMPETENZEN
   ========================================================================== */
function renderProjects(visibleNow = false) {
  const { projects, ui } = getData();
  document.getElementById('projectsList').innerHTML = projects
    .map(
      (p, i) => `
      <article class="proj-entry reveal-wipe ${visibleNow ? 'is-visible' : ''}" style="--delay: ${i * 70}ms;">
        <span class="proj-entry__idx">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <div class="proj-entry__head">
            <h3 class="proj-entry__name"><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.name} ↗</a></h3>
            <span class="proj-entry__status">${p.context} · ${p.status}</span>
          </div>
          <p class="proj-entry__tagline">${p.tagline}</p>
          <p class="proj-entry__desc">${p.description}</p>
          <ul class="proj-entry__list">
            ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="proj-entry__foot">
            <span class="proj-entry__stack">${p.tech.join(' / ')}</span>
            <span class="proj-entry__links">
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="formal-link">${p.urlLabel} ↗</a>
              ${
                p.repoUrl
                  ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="formal-link">${ui.proj.source} ↗</a>`
                  : ''
              }
            </span>
          </div>
        </div>
      </article>`
    )
    .join('');
}

function renderSkills(visibleNow = false) {
  const { languages, interests } = getData();
  document.getElementById('languagesList').innerHTML = languages
    .map(
      (l) => `
      <div class="lang-item">
        <div class="lang-item__top">
          <span>${l.name}</span>
          <span class="lang-item__level">${l.level} · ${l.label}</span>
        </div>
        <div class="lang-meter">
          <div class="lang-meter__fill" style="--w: ${l.percent}%;"></div>
        </div>
      </div>`
    )
    .join('');

  document.getElementById('interestsList').innerHTML = interests
    .map(
      (item, i) => `
      <article class="interest-cell reveal-wipe ${visibleNow ? 'is-visible' : ''}" style="--delay: ${i * 60}ms;">
        <h3 class="interest-cell__title">${item.title}</h3>
        <p class="interest-cell__text">${item.text}</p>
      </article>`
    )
    .join('');
}

/* ==========================================================================
   SPRACHE & SCROLL-TELEMETRIE
   ========================================================================== */
function setLanguage(lang) {
  if (lang === currentLang && hasBooted) return;
  currentLang = lang;
  localStorage.setItem('cv-formal-lang', lang);

  applyTranslations();
  renderProfile(hasBooted);
  renderGradeChart();
  renderEducation(hasBooted);
  renderFilters();
  renderRegistry();
  renderProjects(hasBooted);
  renderSkills(hasBooted);

  if (drawer.classList.contains('is-open') && activeDrawerIdx >= 0) {
    fillDrawer(activeDrawerIdx);
  }
}

function setupScrollTelemetry() {
  const pctEl = document.getElementById('readingPct');
  const fillEl = document.getElementById('railProgressFill');

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    const pct = Math.round(ratio * 100);
    if (pctEl) pctEl.textContent = `${String(pct).padStart(2, '0')}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', positionTabRule);
  updateScroll();

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');

        if (el.id === 'gradeBlock') {
          el.classList.add('is-drawn');
        }

        const counter = el.querySelector('.metric-cell__val[data-target]');
        if (counter && !counter.dataset.done) {
          counter.dataset.done = '1';
          rollCounter(counter);
        }

        io.unobserve(el);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  document.querySelectorAll('.reveal-wipe, .hairline-scroll').forEach((el) => io.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.rail-nav__item');

  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navItems.forEach((item) => item.classList.toggle('is-active', item.dataset.nav === id));
      });
    },
    { threshold: 0.28 }
  );

  sections.forEach((s) => navIo.observe(s));
}

function init() {
  document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  setLanguage(currentLang);
  hasBooted = true;
  setupDrawer();
  setupScrollTelemetry();

  document.getElementById('printBtn').addEventListener('click', () => window.print());
  document.getElementById('printBtnMobile').addEventListener('click', () => window.print());
}

document.addEventListener('DOMContentLoaded', init);
