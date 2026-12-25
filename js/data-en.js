/**
 * ENGLISH TRANSLATION DATA FOR ALIAKSANDR SAFRONENKA'S ACADEMIC DOSSIER
 * Mirrors js/data.js for seamless DE / EN switching.
 */

export const UI_EN = {
  pageTitle: 'Aliaksandr Safronenka — Academic Dossier & Curriculum Vitae',
  nav: {
    profil: 'Profile',
    bildung: 'Education',
    wettbewerbe: 'Competitions',
    projekte: 'Projects',
    kompetenzen: 'Skills'
  },
  printBtn: 'PDF / Print',
  heroEyebrow: 'ACADEMIC DOSSIER & CURRICULUM VITAE',
  heroCtaPrimary: 'Explore Competitions & Analyses',
  heroCtaSecondary: 'Software Projects',
  stammdaten: 'PERSONAL DATA',
  metaLabels: {
    school: 'School',
    born: 'Born',
    location: 'Residence',
    phone: 'Phone',
    email: 'Email',
    github: 'GitHub'
  },
  kpis: {
    chessFirst: { label: 'First Places in Chess', sub: '6× Berlin Champion · 2× Tournament Winner' },
    top5: { label: 'Top-5 National / State Finishes', sub: 'Mathematics, Chess & Research' },
    gpa: { label: 'Current Grade Average (German Scale)', sub: 'Improved from 2.0 to 1.2 (1.0 = best)' },
    total: { label: 'Documented Achievements', sub: 'Fully explained & verified' }
  },
  edu: {
    kicker: 'ACADEMIC TRAJECTORY',
    titleHtml: 'Education &amp; <em>Academic Progression</em>',
    intro:
      'Consistent top academic performance since elementary school, parallel university-level mathematics enrichment, and continuous grade improvement at Berlin’s premier STEM specialist gymnasium.',
    panelKicker: 'MIDDLE SCHOOL · HEINRICH-HERTZ-GYMNASIUM',
    panelTitle: 'Continuous Grade Progression from 2.0 to 1.2',
    deltaLabel: 'Grade Points Improvement',
    defaultFooterNote: 'End of school year 2025/26 (08.07.2026) — Hover or click any node for details.',
    classPrefix: 'Term',
    ongoingLabel: 'Ongoing Term',
    ongoingShort: 'ongoing'
  },
  comp: {
    kicker: 'COMPETITIONS & HONORS',
    titleHtml: 'Documented <em>Achievements</em>',
    intro:
      'Every entry opens into a full dossier: click any card to morph smoothly into a detailed breakdown of why the competition matters, why it is demanding, and what makes the result stand out.',
    hint: 'Click any competition for the full analysis',
    entrySingular: 'ENTRY',
    entryPlural: 'ENTRIES',
    openCta: 'Open analysis',
    pillar1: 'Developmental Significance',
    pillar2: 'Rigor & Selectivity',
    pillar3: 'Significance of the Result'
  },
  proj: {
    kicker: 'SOFTWARE ENGINEERING & QUANT',
    titleHtml: 'Independent <em>Web, App &amp; Quant Projects</em>',
    intro:
      'Beyond theoretical competitions, independently designed and shipped software projects—from engine-powered chess opening training and offline university calculus apps to quantitative trading strategies.',
    sourceLabel: 'Source Code',
    githubKicker: 'MORE REPOSITORIES & SOURCE CODE',
    githubText: 'All public repositories, commit histories, trading strategies, and web applications are documented on GitHub.'
  },
  skills: {
    kicker: 'LANGUAGES & PERSONAL PROFILE',
    titleHtml: 'Skills &amp; <em>Interests</em>',
    langKicker: 'MULTILINGUALISM',
    langSub: '3 languages at C1 / native proficiency'
  },
  footer: {
    meta: 'Heinrich-Hertz-Gymnasium Berlin · Academic Dossier (continuously updated)',
    top: 'Back to top'
  }
};

export const PROFILE_EN = {
  name: 'Aliaksandr Safronenka',
  role: '10th Grade Student · STEM Specialist Gymnasium Berlin',
  subtitle: 'Academic Dossier · Mathematics, Computer Science, Chess, Quant Trading & Software Engineering',
  school: 'Heinrich-Hertz-Gymnasium, Berlin',
  birthDate: '25.02.2010',
  birthPlace: 'Gomel, Belarus',
  location: 'Schmohlstraße 2, Berlin',
  phone: '+49 1525 9608282',
  email: 'kronberg.personal@gmail.com',
  github: 'https://github.com/kronberg-a',
  githubHandle: 'github.com/kronberg-a',
  statement:
    'Systematic excellence at the intersection of mathematics, competitive chess, quantitative trading, natural sciences, and independent software engineering—with a clear focus on future top-tier STEM university studies.'
};

export const GRADE_PROGRESSION_EN = [
  { term: '7.1', gpa: 2.0, note: 'Entry into Berlin’s STEM specialist gymnasium' },
  { term: '7.2', gpa: 1.6, note: 'First major academic leap (−0.4)' },
  { term: '8.1', gpa: 1.7, note: 'Consistent top-tier performance across core subjects' },
  { term: '8.2', gpa: 1.6, note: 'Sustained excellence in the top grade bracket' },
  { term: '9.1', gpa: 1.4, note: 'Further strengthening of academic standing' },
  { term: '9.2', gpa: 1.2, note: 'End of school year 2025/26 (08.07.2026)' },
  { term: '10.1', gpa: null, note: 'Ongoing term' }
];

export const EDUCATION_EN = [
  {
    period: '08/2023 – present',
    institution: 'Heinrich-Hertz-Gymnasium',
    location: 'Berlin',
    subtitle: 'Public STEM Specialist Gymnasium (currently 10th Grade)',
    highlight: 'GPA 1.2 (up from 2.0)',
    details:
      'Accelerated curriculum in mathematics, computer science, and natural sciences. Continuous improvement of 0.8 grade points from Grade 7.1 (2.0) to the end of Grade 9 (1.2; German scale where 1.0 is the highest).'
  },
  {
    period: '09/2023 – present',
    institution: 'Mathematical Student Society “Leonhard Euler” (MSG)',
    location: 'Berlin Universities',
    subtitle: 'University-level mathematics enrichment (Humboldt University & partners)',
    highlight: 'University Enrichment',
    details:
      'Weekly advanced seminars far beyond the standard school curriculum: proof techniques, number theory, combinatorics, geometry, and preparation for national and international mathematics olympiads.'
  },
  {
    period: '11/2021 – 07/2023',
    institution: 'Grundschule am Hamburger Platz',
    location: 'Berlin',
    subtitle: 'Grades 5 and 6',
    highlight: 'GPA 1.0 (Perfect)',
    details:
      'Completed primary school with a perfect 1.0 average immediately after relocating from Belarus and rapidly mastering the German language.'
  },
  {
    period: '09/2016 – 10/2021',
    institution: 'Gymnasium No. 75',
    location: 'Minsk, Belarus',
    subtitle: 'Grades 1 through 5',
    highlight: 'GPA 1.0 · Student of the Year',
    details:
      'Consistent top marks (1.0), awarded “Student of the Year” (05/2020), and 1st place nationwide in the Republican Research Competition.'
  }
];

export const CATEGORIES_EN = [
  { id: 'all', label: 'All Disciplines', icon: 'spark' },
  { id: 'math', label: 'Mathematics', icon: 'math' },
  { id: 'chess', label: 'Chess', icon: 'chess' },
  { id: 'science', label: 'Natural Sciences', icon: 'science' },
  { id: 'informatics', label: 'Computer Science', icon: 'informatics' },
  { id: 'award', label: 'Honors', icon: 'award' },
  { id: 'sport', label: 'Additional Achievements', icon: 'sport' }
];

export const ACHIEVEMENTS_EN = [
  // ==================== MATHEMATICS ====================
  {
    id: 'lndm-2026',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: '11/2026',
    exactDate: '20.11.–21.11.2026',
    sortKey: 202611,
    tier: 'national',
    tierLabel: 'National Level',
    isFirstPlace: false,
    isTop5National: true,
    title: 'Long Night of Mathematics 2026/2027',
    location: 'Nationwide (Germany)',
    badge: 'NATIONAL PODIUM · 3rd Place in Germany',
    shortMetric: '3rd · National',
    summary:
      'Overnight nationwide multi-round mathematics endurance competition with strict zero-error verification gates.',
    explanation: {
      importance:
        'Builds deep mathematical stamina, precision under time pressure, and structured collaborative problem solving on unfamiliar, non-standard problems.',
      challenge:
        'Hundreds of schools and thousands of students across Germany compete simultaneously. Teams only unlock the next round once all ten problems of the current round are solved completely error-free.',
      impact:
        'Finishing 3rd nationwide demonstrates extraordinary mathematical creativity, rigorous self-verification discipline, and mental resilience at the national top tier.'
    }
  },
  {
    id: 'bolyai-2023',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: '11/2023',
    exactDate: '11/2023',
    sortKey: 202311,
    tier: 'national',
    tierLabel: 'National Level',
    isFirstPlace: false,
    isTop5National: true,
    title: 'International Bolyai Mathematics Team Competition (German Stage)',
    location: 'Berlin / Germany',
    badge: 'NATIONAL PODIUM · 3rd Place in Germany',
    shortMetric: '3rd · National',
    summary:
      'Prestigious international team competition emphasizing logical deduction, strategic task splitting, and proof construction.',
    explanation: {
      importance:
        'Cultivates joint mathematical argumentation, rapid pattern recognition, and peer verification of solutions—essential skills for research and university-level STEM.',
      challenge:
        'Problems diverge sharply from standard school curricula and require original combinatorial and algebraic insights under tight time limits against Germany’s strongest STEM teams.',
      impact:
        'Securing 3rd place nationwide placed the team directly on the German national podium.'
    }
  },
  {
    id: 'kaenguru-2025',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: '03/2025',
    exactDate: '03/2025',
    sortKey: 202503,
    tier: 'national',
    tierLabel: 'Nationwide Competition',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Mathematical Kangaroo 2025',
    location: 'Berlin',
    badge: 'TOP PRIZE · 1st Prize (132 Points)',
    shortMetric: '1st Prize · 132 pts',
    summary:
      'Internationally coordinated individual mathematics competition testing logical speed, precision, and risk calibration.',
    explanation: {
      importance:
        'Sharpens abstract reasoning, analytical risk assessment, and pure mathematical intuition without aids in a strict individual exam.',
      challenge:
        'Wrong answers incur point penalties, while the final third of the exam (5-point problems) demands olympiad-style insights within minutes.',
      impact:
        'Scoring 132 points and earning a 1st Prize ranks among the very top percentiles of all German participants in the age group.'
    }
  },
  {
    id: 'pangea-2026',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: '2025/2026',
    exactDate: 'School Year 2025/2026',
    sortKey: 202605,
    tier: 'state',
    tierLabel: 'State Finals',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Pangea Mathematics Competition',
    location: 'Berlin',
    badge: 'STATE FINALS · State Round Finalist',
    shortMetric: 'State Finalist',
    summary:
      'Three-stage nationwide mathematics competition with strict qualification cutoffs across preliminary and intermediate rounds.',
    explanation: {
      importance:
        'Combines core mathematical fluency with creative transfer and reasoning problems across multiple progressive qualification rounds.',
      challenge:
        'Only a small fraction of entrants advance past both the preliminary and selective intermediate rounds to reach the State Finals.',
      impact:
        'Reaching the State Finals confirms reliable, repeatable problem-solving performance across consecutive exam stages.'
    }
  },
  {
    id: 'tdm-2025',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: '05/2025',
    exactDate: '05/2025',
    sortKey: 202505,
    tier: 'state',
    tierLabel: 'Berlin State Level',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Berlin Day of Mathematics (Mathefest Competition)',
    location: 'Berlin',
    badge: 'TOP 10 STATEWIDE · 8th Place in Berlin',
    shortMetric: '8th · Berlin',
    summary:
      'Long-standing Berlin university team mathematics competition focused on rigorous written proofs.',
    explanation: {
      importance:
        'Provides early exposure to university-grade mathematical writing: full, logically airtight proofs are required rather than mere numerical answers.',
      challenge:
        'Solutions are graded by university mathematicians under strict formal standards against top teams from all Berlin secondary schools.',
      impact:
        'Placing 8th across Berlin achieves a Top-10 finish in a highly competitive field of specialist STEM school teams.'
    }
  },
  {
    id: 'tdm-2026',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: '04/2026',
    exactDate: '25.04.2026',
    sortKey: 202604,
    tier: 'state',
    tierLabel: 'Berlin State Level',
    isFirstPlace: false,
    isTop5National: false,
    title: '29th Berlin Day of Mathematics 2026',
    location: 'Freie Universität Berlin',
    badge: 'STATE COMPETITION · FU Berlin Team Contest',
    shortMetric: 'Team Contest',
    summary:
      'Return participation in Berlin’s flagship university mathematics competition in the Grade 9/10 division.',
    explanation: {
      importance:
        'Deepens formal mathematical proof writing at an advanced middle-school level directly inside a university environment.',
      challenge:
        'In the Grade 9/10 category, Berlin’s strongest school teams compete on multi-hour open proof and geometric construction problems.',
      impact:
        'Demonstrates sustained presence at university-level mathematics competitions representing Heinrich-Hertz-Gymnasium.'
    }
  },
  {
    id: 'kaenguru-minsk',
    category: 'math',
    categoryLabel: 'Mathematics',
    date: 'until 11/2021',
    exactDate: 'until 11/2021',
    sortKey: 202111,
    tier: 'school',
    tierLabel: 'School Level (International)',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Mathematical Kangaroo (Minsk)',
    location: 'Gymnasium No. 75, Minsk, Belarus',
    badge: 'PODIUM · 3rd Place in School',
    shortMetric: '3rd · School',
    summary:
      'Early podium achievement in the international Mathematical Kangaroo contest during schooling in Belarus.',
    explanation: {
      importance:
        'Established an early foundation for structured logical reasoning and enthusiasm for competitive mathematics.',
      challenge:
        'High mathematical baseline and strong internal competition at a Belarusian gymnasium.',
      impact:
        'Demonstrates long-term continuity of mathematical aptitude across two distinct national school systems.'
    }
  },

  // ==================== CHESS ====================
  {
    id: 'dsm-2026',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '05/2026',
    exactDate: '17.05.–20.05.2026',
    sortKey: 202605.5,
    tier: 'national',
    tierLabel: 'National Finals',
    isFirstPlace: false,
    isTop5National: true,
    title: 'German School Chess Championship 2025/2026 (Division II)',
    location: 'Willingen',
    badge: 'TOP 5 IN GERMANY · 5th Place Nationwide',
    shortMetric: '5th · National',
    summary:
      'Germany’s highest national school chess championship (WK II) following qualification as Berlin State Champion.',
    explanation: {
      importance:
        'National-level competitive chess trains deep calculation, long-horizon strategic planning, decision-making under clock pressure, and emotional composure.',
      challenge:
        'Only the reigning state champions of all 16 German federal states qualify for the multi-day National Finals in Willingen.',
      impact:
        'Placing 5th nationwide marks an elite national finish and caps a remarkable three-year upward trajectory at German Nationals (18th → 13th → 5th).'
    }
  },
  {
    id: 'bsm-2026',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '03/2026',
    exactDate: '11.03.2026',
    sortKey: 202603.5,
    tier: 'state',
    tierLabel: 'Berlin State Champion',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berlin School Chess Championship 2025/2026 (Division II)',
    location: 'Berlin',
    badge: 'BERLIN CHAMPION · 1st Place in the City',
    shortMetric: '1st · Berlin',
    summary:
      'Official Berlin state championship for school teams (WK II) with direct qualification to the German National Finals.',
    explanation: {
      importance:
        'Combines individual analytical excellence with team accountability, as every board point directly determines team victory.',
      challenge:
        'Berlin has one of the highest competitive densities in German youth chess—a single slip can cost the title.',
      impact:
        'A decisive 1st-place finish secured the Berlin championship title and the ticket to the National Finals in Willingen.'
    }
  },
  {
    id: 'potsdam-2025',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '12/2025',
    exactDate: '27.12.–30.12.2025',
    sortKey: 202512,
    tier: 'regional',
    tierLabel: 'Supra-Regional Open',
    isFirstPlace: true,
    isTop5National: false,
    title: '38th Potsdam Christmas Open',
    location: 'Potsdam',
    badge: 'TOURNAMENT WINNER · 1st Place',
    shortMetric: '1st · Winner',
    summary:
      'Traditional four-day classical open chess tournament with long time controls and a strong regional field.',
    explanation: {
      importance:
        'Classical tournament games over four consecutive days demand sustained concentration, deep opening preparation, and endgame precision.',
      challenge:
        'Open tournaments require round-after-round consistency against experienced club players across all age and rating brackets.',
      impact:
        'Winning 1st place in an established multi-day open confirms exceptional individual strength and competitive nerve.'
    }
  },
  {
    id: 'wilhelmstadt-2025',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '11/2025',
    exactDate: '08.11.2025',
    sortKey: 202511,
    tier: 'state',
    tierLabel: 'Berlin Tournament Victory',
    isFirstPlace: true,
    isTop5National: false,
    title: '7th Wilhelmstadt Student Chess Tournament',
    location: 'Berlin',
    badge: 'TOURNAMENT WINNER · 1st Place',
    shortMetric: '1st · Winner',
    summary:
      'Established Berlin individual student chess tournament featuring fast tactical rounds and a dense field.',
    explanation: {
      importance:
        'Sharpens rapid pattern recognition, tactical precision under shorter time controls, and clinical conversion of advantages.',
      challenge:
        'Multi-round single-day tournaments demand relentless focus without recovery breaks between decisive games.',
      impact:
        'Finishing 1st crowned a dominant individual performance from the opening round to the finale.'
    }
  },
  {
    id: 'bvs-2025',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '06/2025',
    exactDate: '06/2025',
    sortKey: 202506,
    tier: 'state',
    tierLabel: 'Berlin State Champion',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berlin Unaffiliated Chess Championship (2025)',
    location: 'Berlin',
    badge: 'BERLIN CHAMPION · 1st Place (3rd Consecutive Title)',
    shortMetric: '1st · Berlin',
    summary:
      'Third consecutive Berlin city championship victory in this championship series.',
    explanation: {
      importance:
        'Demonstrates the ability not only to win once, but to defend peak performance repeatedly under pressure.',
      challenge:
        'As defending champion, every opponent enters the game specially prepared and motivated to upset the top board.',
      impact:
        'Three consecutive titles (2023, 2024, 2025) document remarkable consistency and dominance in Berlin chess.'
    }
  },
  {
    id: 'dm-2025',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '05/2025',
    exactDate: '05/2025',
    sortKey: 202505.2,
    tier: 'national',
    tierLabel: 'National Finals',
    isFirstPlace: false,
    isTop5National: false,
    title: 'German Team Chess Championship (2025)',
    location: 'Aurich',
    badge: 'NATIONAL FINALS · Top 15 in Germany (13th Place)',
    shortMetric: '13th · National',
    summary:
      'National championship finals bringing together the top qualified youth and school teams across Germany.',
    explanation: {
      importance:
        'Builds elite national match experience against the strongest junior squads from all German states.',
      challenge:
        'Qualifying via the Berlin title is itself highly selective; the finals feature seasoned tournament and squad players throughout.',
      impact:
        'Placing 13th nationwide improved on the previous year by five spots and broke into the German Top 15.'
    }
  },
  {
    id: 'bm-2025',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '03/2025',
    exactDate: '03/2025',
    sortKey: 202503.2,
    tier: 'state',
    tierLabel: 'Berlin State Champion',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berlin Team Chess Championship (2025)',
    location: 'Berlin',
    badge: 'BERLIN CHAMPION · 1st Place (Title Defense)',
    shortMetric: '1st · Berlin',
    summary:
      'Successful defense of the Berlin team title and renewed qualification for the German National Finals.',
    explanation: {
      importance:
        'Strengthens team coordination, reliability under match pressure, and leadership at the chessboard.',
      challenge:
        'Berlin’s top teams compete at a high regional standard where any lapse immediately costs the title.',
      impact:
        'Another 1st-place finish confirmed top standing in Berlin and secured entry to the National Finals in Aurich.'
    }
  },
  {
    id: 'bvs-2024',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '06/2024',
    exactDate: '06/2024',
    sortKey: 202406,
    tier: 'state',
    tierLabel: 'Berlin State Champion',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berlin Unaffiliated Chess Championship (2024)',
    location: 'Berlin',
    badge: 'BERLIN CHAMPION · 1st Place (Title Defense)',
    shortMetric: '1st · Berlin',
    summary:
      'Successful Berlin city title defense in summer 2024.',
    explanation: {
      importance:
        'Consolidates independent tournament preparation and composure in decisive final rounds.',
      challenge:
        'Repeated victories in large open fields demand consistently high accuracy in every single game.',
      impact:
        'A second consecutive 1st place proved that the initial title was the result of systematic strength, not chance.'
    }
  },
  {
    id: 'dm-2024',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '04/2024',
    exactDate: '04/2024',
    sortKey: 202404,
    tier: 'national',
    tierLabel: 'National Finals',
    isFirstPlace: false,
    isTop5National: false,
    title: 'German Team Chess Championship (2024)',
    location: 'Munich',
    badge: 'NATIONAL FINALS · Top 20 in Germany (18th Place)',
    shortMetric: '18th · National',
    summary:
      'First qualification and appearance at a German National Team Chess Championship.',
    explanation: {
      importance:
        'Marked the first major milestone on the national stage and launched a three-year national climb (18th → 13th → 5th in Germany).',
      challenge:
        'Debuting against Germany’s strongest teams in Munich demanded immediate adaptation to top national tournament standards.',
      impact:
        'A Top-20 national finish on debut laid the foundation for all subsequent national breakthroughs.'
    }
  },
  {
    id: 'bm-2024',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '02/2024',
    exactDate: '02/2024',
    sortKey: 202402,
    tier: 'state',
    tierLabel: 'Berlin State Champion',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berlin Team Chess Championship (2024)',
    location: 'Berlin',
    badge: 'BERLIN CHAMPION · 1st Place in the City',
    shortMetric: '1st · Berlin',
    summary:
      'First Berlin team championship title and maiden qualification for the German National Finals.',
    explanation: {
      importance:
        'Demonstrates rapid integration into a high-performing team and immediate top-level contribution.',
      challenge:
        'Prevailing against established Berlin schools requires a near-flawless score across all rounds.',
      impact:
        '1st place in Berlin launched a multi-year winning streak at the state level.'
    }
  },
  {
    id: 'bvs-2023',
    category: 'chess',
    categoryLabel: 'Chess',
    date: '11/2023',
    exactDate: '11/2023',
    sortKey: 202311.2,
    tier: 'state',
    tierLabel: 'Berlin State Champion',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Berlin Unaffiliated Chess Championship (2023)',
    location: 'Berlin',
    badge: 'BERLIN CHAMPION · 1st Place in the City',
    shortMetric: '1st · Berlin',
    summary:
      'First Berlin city championship title immediately after entering Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Built confidence and analytical match experience within the German tournament circuit.',
      challenge:
        'Large entrant pools and unpredictable playing styles in open Berlin tournaments require high adaptability.',
      impact:
        'An immediate run to 1st place in Berlin—the opening chapter of six Berlin championship titles.'
    }
  },

  // ==================== NATURAL SCIENCES ====================
  {
    id: 'chemie-2026',
    category: 'science',
    categoryLabel: 'Natural Sciences',
    date: '03/2026',
    exactDate: '18.03.2026',
    sortKey: 202603,
    tier: 'state',
    tierLabel: 'Berlin State Round',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Federal Chemistry Competition “Chemie – die stimmt!” 2025/2026',
    location: 'Berlin',
    badge: 'TOP 6 STATEWIDE · 6th Place State Round',
    shortMetric: '6th · State',
    summary:
      'Renowned German chemistry competition (feeder to the International Chemistry Olympiad) for Grades 9 and 10.',
    explanation: {
      importance:
        'Develops deep scientific reasoning, mastery of chemical reaction mechanisms, and interdisciplinary STEM breadth beyond pure mathematics.',
      challenge:
        'After passing the take-home problem set, Berlin’s top young chemists compete in a proctored state exam well above regular school curricula.',
      impact:
        'Placing 6th in the Berlin State Round confirms top-tier aptitude in a demanding core natural science.'
    }
  },
  {
    id: 'forschung-2018',
    category: 'science',
    categoryLabel: 'Natural Sciences',
    date: '05/2018',
    exactDate: '05/2018',
    sortKey: 201805,
    tier: 'national',
    tierLabel: 'National Level (Republic of Belarus)',
    isFirstPlace: true,
    isTop5National: true,
    title: 'National Competition for Research & Scientific Papers',
    location: 'Minsk, Belarus',
    badge: 'NATIONAL WINNER · 1st Place in the Republic of Belarus',
    shortMetric: '1st · Republic',
    summary:
      'Independent scientific research paper and oral defense on “Noise Pollution in Major Cities”.',
    explanation: {
      importance:
        'Cultivated authentic scientific methodology early on: literature review, hypothesis formulation, data evaluation, and persuasive presentation before a panel of experts.',
      challenge:
        'Entrants must author an original written research study and successfully defend their findings orally before expert reviewers.',
      impact:
        'Winning 1st place across the entire Republic of Belarus is an exceptionally early distinction for scientific inquiry and communication.'
    }
  },
  {
    id: 'kolosok-2021',
    category: 'science',
    categoryLabel: 'Natural Sciences',
    date: 'until 11/2021',
    exactDate: 'until 11/2021',
    sortKey: 202110,
    tier: 'school',
    tierLabel: 'School Level (International)',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Natural Sciences Competition “Kolosok”',
    location: 'Minsk, Belarus',
    badge: 'MULTIPLE TOP FINISHES · 1st & 2nd Place in School',
    shortMetric: '1st & 2nd · School',
    summary:
      'Interdisciplinary natural sciences contest spanning biology, physics, geography, and chemistry.',
    explanation: {
      importance:
        'Fosters interconnected scientific thinking across multiple natural science disciplines rather than isolated rote learning.',
      challenge:
        'Requires broad factual and conceptual mastery alongside rapid transfer to unfamiliar real-world phenomena.',
      impact:
        'Repeated 1st and 2nd places highlight early breadth and consistency across the natural sciences.'
    }
  },

  // ==================== COMPUTER SCIENCE ====================
  {
    id: 'biber-2024',
    category: 'informatics',
    categoryLabel: 'Computer Science',
    date: '09/2024',
    exactDate: '09/2024',
    sortKey: 202409,
    tier: 'school',
    tierLabel: 'Nationwide Competition',
    isFirstPlace: true,
    isTop5National: false,
    title: 'German Computer Science Competition “Informatik-Biber” (2024)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'SCHOOL WINNER · 1st Place at STEM Specialist Gymnasium',
    shortMetric: '1st · School',
    summary:
      'Germany’s largest youth computer science competition (organized by BWINF)—successful defense of 1st place.',
    explanation: {
      importance:
        'Trains algorithmic thinking, abstraction, data structures, and systematic problem decomposition—core pillars of modern computer science.',
      challenge:
        'At a mathematical-scientific specialist school like Heinrich-Hertz-Gymnasium, internal computer science competition is extraordinarily strong.',
      impact:
        'Defending 1st place at one of Berlin’s leading STEM schools underscores standout algorithmic strength.'
    }
  },
  {
    id: 'biber-2023',
    category: 'informatics',
    categoryLabel: 'Computer Science',
    date: '11/2023',
    exactDate: '11/2023',
    sortKey: 202311.1,
    tier: 'school',
    tierLabel: 'Nationwide Competition',
    isFirstPlace: true,
    isTop5National: false,
    title: 'German Computer Science Competition “Informatik-Biber” (2023)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'SCHOOL WINNER · 1st Place at STEM Specialist Gymnasium',
    shortMetric: '1st · School',
    summary:
      'Immediate 1st-place school victory in the nationwide Informatik-Biber in the very first year at Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Evaluates logical and algorithmic fluency under time pressure on realistic computational problems without rote memorization.',
      challenge:
        'Requires rapid, error-free analysis of logic and optimization tasks against strong STEM peers.',
      impact:
        'Immediate 1st place in school—and the start of back-to-back school victories (2023 & 2024).'
    }
  },
  {
    id: 'infomaus-2021',
    category: 'informatics',
    categoryLabel: 'Computer Science',
    date: 'until 11/2021',
    exactDate: 'until 11/2021',
    sortKey: 202109,
    tier: 'school',
    tierLabel: 'School Level (International)',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Computer Science Competition “Info-Maus”',
    location: 'Minsk, Belarus',
    badge: 'MULTIPLE PODIUMS · 2nd & 3rd Place in School',
    shortMetric: '2nd & 3rd · School',
    summary:
      'Early computer science and logic contest with repeated podium finishes.',
    explanation: {
      importance:
        'Introduced formal logic, encoding, and algorithmic thinking at an early stage.',
      challenge:
        'Demanded structured reasoning on abstract computational problems beyond the standard curriculum.',
      impact:
        'Together with later Informatik-Biber victories and independent software engineering projects, confirms years of sustained growth in computer science.'
    }
  },

  // ==================== HONORS ====================
  {
    id: 'empfang-2026',
    category: 'award',
    categoryLabel: 'Honors',
    date: '07/2026',
    exactDate: '07/2026 (School Year 2025/2026)',
    sortKey: 202607,
    tier: 'award',
    tierLabel: 'Top School Distinction',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Invitation to the “Reception of the Best” (2026)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'RENEWED HONOR · 2nd Consecutive Invitation',
    shortMetric: 'Reception of Best',
    summary:
      'Second consecutive personal honor from the leadership of Heinrich-Hertz-Gymnasium for outstanding overall achievements in 2025/2026.',
    explanation: {
      importance:
        'Validates sustained academic and extracurricular excellence—recognizing consistent top-tier performance rather than a single isolated year.',
      challenge:
        'Given the exceptional concentration of talent at Berlin’s STEM specialist gymnasium, earning selection two years in a row requires relentless consistency.',
      impact:
        'A second consecutive invitation (07/2025 & 07/2026) crowns an outstanding year featuring a 1.2 GPA, 5th place at German Chess Nationals, and top finishes in chemistry and mathematics.'
    }
  },
  {
    id: 'empfang-2025',
    category: 'award',
    categoryLabel: 'Honors',
    date: '07/2025',
    exactDate: '07/2025 (School Year 2024/2025)',
    sortKey: 202507,
    tier: 'award',
    tierLabel: 'Top School Distinction',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Invitation to the “Reception of the Best” (2025)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'HONOR · Top Achievements of the School Year',
    shortMetric: 'Reception of Best',
    summary:
      'Exclusive annual ceremony by the school leadership recognizing top academic and competitive accomplishments in 2024/2025.',
    explanation: {
      importance:
        'Recognizes not merely isolated grades, but the combination of academic rigor, competitive distinction, and positive leadership.',
      challenge:
        'Only a select group of students at Heinrich-Hertz-Gymnasium receive this personal invitation each year.',
      impact:
        'Official recognition of exceptional breadth across mathematics, chess, computer science, and academic progression.'
    }
  },
  {
    id: 'schueler-des-jahres-2020',
    category: 'award',
    categoryLabel: 'Honors',
    date: '05/2020',
    exactDate: '05/2020',
    sortKey: 202005,
    tier: 'award',
    tierLabel: 'Highest School Honor',
    isFirstPlace: true,
    isTop5National: false,
    title: 'Awarded “Student of the Year”',
    location: 'Gymnasium No. 75, Minsk, Belarus',
    badge: 'HIGHEST HONOR · Student of the Year',
    shortMetric: 'Student of Year',
    summary:
      'Named the most outstanding student of the entire gymnasium based on a perfect 1.0 average and competition wins.',
    explanation: {
      importance:
        'Demonstrated early self-discipline, intellectual curiosity, and exceptional performance across all academic subjects.',
      challenge:
        'Awarded only once per year across the entire school, requiring excellence in every discipline.',
      impact:
        'Confirms that high achievement is a long-standing personal principle rather than a recent trend.'
    }
  },

  // ==================== ADDITIONAL ACHIEVEMENTS ====================
  {
    id: 'crosslauf-2026',
    category: 'sport',
    categoryLabel: 'Additional Achievements',
    date: '10/2026',
    exactDate: '07.10.2026',
    sortKey: 202610,
    tier: 'state',
    tierLabel: 'Berlin State Level',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Berlin Cross-Country Running 2026/2027',
    location: 'Berlin',
    badge: 'TOP 5 IN BERLIN · 5th Place & Finals Qualification',
    shortMetric: '5th · Finals',
    summary:
      'Berlin school cross-country race over demanding terrain with direct qualification for the Berlin Finals.',
    explanation: {
      importance:
        'Athletic endurance provides an ideal counterweight to intensive intellectual work while strengthening willpower and stress resilience.',
      challenge:
        'Competing against hundreds of trained student athletes across Berlin demands pace discipline, endurance, and tactical race execution.',
      impact:
        'Placing 5th across Berlin and qualifying directly for the finals highlights versatility, discipline, and drive well beyond academics.'
    }
  },
  {
    id: 'projektwoche-schach-24-25',
    category: 'sport',
    categoryLabel: 'Additional Achievements',
    date: '2024/2025',
    exactDate: 'Project Week · School Year 2024/2025',
    sortKey: 202506.5,
    tier: 'award',
    tierLabel: 'Leadership & Initiative',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Organization & Leadership of the Chess Club (Project Week 2024/25)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'INITIATIVE · Renewed Project Leadership (2nd Year)',
    shortMetric: 'Lead · 24/25',
    summary:
      'Independent planning, organization, and leadership of the school’s Chess Club during Project Week for the second consecutive year.',
    explanation: {
      importance:
        'Deepens leadership skills, clear teaching of strategic concepts, and sustained contribution to the school community.',
      challenge:
        'Building on the prior year’s experience to refine and lead a structured multi-day training and tournament program for mixed skill levels.',
      impact:
        'Returning as project leader for a second consecutive year demonstrates reliability and strong peer trust across the school.'
    }
  },
  {
    id: 'projektwoche-schach-23-24',
    category: 'sport',
    categoryLabel: 'Additional Achievements',
    date: '2023/2024',
    exactDate: 'Project Week · School Year 2023/2024',
    sortKey: 202406.5,
    tier: 'award',
    tierLabel: 'Leadership & Initiative',
    isFirstPlace: false,
    isTop5National: false,
    title: 'Organization & Leadership of the Chess Club (Project Week 2023/24)',
    location: 'Heinrich-Hertz-Gymnasium, Berlin',
    badge: 'INITIATIVE · Founding & Project Leadership',
    shortMetric: 'Lead · 23/24',
    summary:
      'Inaugural independent conception, organization, and execution of a Chess Club during Project Week at Heinrich-Hertz-Gymnasium.',
    explanation: {
      importance:
        'Develops early initiative, group management, time planning, and the ability to explain complex analytical concepts clearly.',
      challenge:
        'Launching and running a full multi-day school project independently shortly after joining the gymnasium.',
      impact:
        'The successful debut laid the groundwork for the following year’s continuation and demonstrates active leadership alongside personal tournament wins.'
    }
  }
];

export const PROJECTS_EN = [
  {
    id: 'integram',
    name: 'Integram',
    tagline: 'Interactive Offline Learning App for Calculus, Geometry, Linear Algebra, Probability & Advanced Math',
    context: 'Open-Source Web & Android App',
    status: 'Live · GitHub Pages & Android',
    url: 'https://kronberg-a.github.io/Integram/',
    repoUrl: 'https://github.com/kronberg-a/Integram',
    urlLabel: 'Open Integram',
    tech: ['TypeScript', 'React', 'Vite', 'Capacitor', 'KaTeX', 'Canvas / SVG / WebGL'],
    description:
      'An offline-first learning app in the interactive style of Brilliant for advanced mathematics (Calculus 1–3, Geometry, Linear Algebra, Probability & Mathe*). Instead of static text, Integram teaches concepts via motivating problems, code- and vector-based proof animations, a searchable cheat-sheet reference, and built-in mastery, spaced-repetition, and weakness-radar tracking.',
    highlights: [
      'Mathematical proof and function animations rendered via Canvas, SVG, WebGL, and local KaTeX',
      'Fully offline-capable with local progress and mastery persistence',
      'Architected for Web, PWA, and native Android packaging via Capacitor'
    ]
  },
  {
    id: 'chesslines',
    name: 'Chesslines',
    tagline: 'Free Interactive Chess Opening Trainer with Engine Analysis',
    context: 'Production Web Application',
    status: 'Live · chesslines.de',
    url: 'https://chesslines.de/',
    repoUrl: 'https://github.com/kronberg-a/Chesslines',
    urlLabel: 'Open chesslines.de',
    tech: ['JavaScript', 'Node.js', 'Stockfish Engine', 'Chess.js', 'Chessboard.js', 'PWA'],
    description:
      'A live, publicly accessible web platform for building, storing, and drilling custom chess opening repertoires. Combines competitive chess experience with practical software engineering, including integrated Stockfish engine analysis and a real-time evaluation bar.',
    highlights: [
      'Stockfish chess engine integration with live evaluation bar',
      'Interactive repertoire builder and move-by-move training engine',
      'Custom Node.js server and web manifest for mobile-friendly usage'
    ]
  },
  {
    id: 'quant-trading',
    name: 'Quant Trading & Strategies',
    tagline: 'Independent Development of Systematic & Quantitative Trading Strategies',
    context: 'Algorithmic Finance Research',
    status: 'Portfolio · GitHub',
    url: 'https://github.com/kronberg-a',
    urlLabel: 'View Strategies on GitHub',
    tech: ['Quantitative Trading', 'Algorithmic Strategies', 'Probability & Statistics', 'Data Analysis'],
    description:
      'Strong focus on quantitative trading and data-driven financial markets: independent design, mathematical modeling, and systematic implementation of numerous trading strategies grounded in statistics and probability. Strategies and experiments are documented via GitHub.',
    highlights: [
      'Development of numerous rule-based and quantitative trading strategies',
      'Combines mathematical modeling, risk analysis, and software implementation',
      'Documented and continuously refined on GitHub (github.com/kronberg-a)'
    ]
  },
  {
    id: 'erudite',
    name: 'Erudite',
    tagline: 'Local-First Vocabulary & Reading Learning App without Accounts',
    context: 'Open-Source Web App & PWA',
    status: 'Live · GitHub Pages',
    url: 'https://kronberg-a.github.io/Erudite/',
    repoUrl: 'https://github.com/kronberg-a/Erudite',
    urlLabel: 'Open Erudite',
    tech: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Local-First PWA'],
    description:
      'A privacy-first, local-running vocabulary and language learning web app that works both as an installable Android PWA and as a zero-server standalone bundle—requiring no account or API key.',
    highlights: [
      'Local-first architecture: vocabulary and learning progress stay offline in the browser',
      'Article URL import, online translations, and integrated speech synthesis',
      'Dual-build setup supporting Vite development and direct file-based standalone execution'
    ]
  }
];

export const LANGUAGES_EN = [
  { name: 'German', level: 'C1', percent: 94, label: 'Full Professional Proficiency' },
  { name: 'English', level: 'C1', percent: 92, label: 'Full Professional Proficiency' },
  { name: 'Russian', level: 'Native', percent: 100, label: 'Native Language' },
  { name: 'French', level: 'A2', percent: 42, label: 'Elementary Proficiency' }
];

export const INTERESTS_EN = [
  {
    icon: 'chess',
    title: 'Competitive Chess',
    text: 'Long-standing individual and team tournament experience at Berlin state and German national levels.'
  },
  {
    icon: 'code',
    title: 'STEM, Quant Trading & Software Engineering',
    text: 'Mathematics, computer science, development of quantitative trading strategies, and independent web & mobile applications.'
  },
  {
    icon: 'globe',
    title: 'History, Politics & Social Sciences',
    text: 'Analytical interest in historical developments, political institutions, and societal dynamics.'
  },
  {
    icon: 'sport',
    title: 'Brazilian Jiu-Jitsu & Endurance Sports',
    text: 'Active club member at “Fightzone Berlin” as well as competitive cross-country running.'
  }
];
