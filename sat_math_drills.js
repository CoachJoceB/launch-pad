/* ===== SAT MATH DRILLS — Daniel Towns Jr. (10th grade, band 912) =====
   Workstream 3 of the Dec 10, 2026 gap-closing build. STAGING ONLY.
   Do not edit preview/index.html directly; see INTEGRATION.md.

   Schedule: 30 minutes, Mon / Wed / Fri, Jan 4 – Mar 26, 2027
   (12 weeks, 36 sessions). Follows the Dec 14–16, 2026 Princeton Review
   SAT/ACT baseline. Lessons resume Mon Jan 4, 2027 after the holiday break.

   Rotation logic (from the rigor review, Recommendation 3):
   - Algebra + Advanced Math first (70% of SAT Math), then the dedicated
     Geometry/Trigonometry refresh (his Geometry is 9th grade, B+, stale
     since then; Geo/Trig is ~15% of SAT Math and the most formula-driven
     points to recover).
   - Problem-Solving and Data Analysis rides alongside MATH 2023
     (Intro to Probability and Statistics, SEU, starts Jan 13, 2027).
   - Difficulty ramps Foundations -> Medium -> Advanced, then Challenge.
   - Every Friday drill ends with a 5-item grid-in set (student-produced
     responses, no answer choices — ~25% of SAT Math). Grid-in items are
     ORIGINAL, written for this plan; they are not copied from Khan or
     College Board material.

   Khan links: every unit URL below was verified Dec 10, 2026 by fetching
   the live Khan Academy page and confirming the unit title. Course:
   Official Digital SAT Prep, SAT Math (College Board partner, free).
   Unit slugs follow Khan's own pattern; the "Get Ready" unit is the
   pre-course Geometry/Trig refresher. See README.md for the verification
   log. If Khan ever renames a unit, the course-home link still works.
*/

const SAT_MATH_KHAN = {
  courseHome: 'https://www.khanacademy.org/test-prep/v2-sat-math',
  courseChallengeNote: 'From the course home, take the Course Challenge (40 questions) at the start and again at the end.',
  bluebook: 'https://bluebook.collegeboard.org',
  units: {
    aboutSat: {
      label: 'About the SAT',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:about-the-digital-sat'
    },
    timeManagement: {
      label: 'Time management on the SAT Math test',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:about-the-digital-sat/x0fcc98a58ba3bea7:preparing-for-the-sat/a/time-management-on-the-sat-math-test'
    },
    desmos: {
      label: 'How to use the Desmos graphing calculator',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:about-the-digital-sat/x0fcc98a58ba3bea7:preparing-for-the-sat/a/how-to-use-the-desmos-graphing-calculator'
    },
    getReadyGeoTrig: {
      label: 'Get Ready: Geometry and trigonometry',
      url: 'https://en.khanacademy.org/test-prep/get-ready-for-sat-prep-math/x9eb58585c728c6ea:get-ready-geometry-and-trigonometry'
    },
    foundationsAlgebra: {
      label: 'Foundations: Algebra (Unit 2)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-easier'
    },
    foundationsPsda: {
      label: 'Foundations: Problem solving and data analysis (Unit 3)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-easier'
    },
    foundationsAdvanced: {
      label: 'Foundations: Advanced math (Unit 4)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-easier'
    },
    foundationsGeoTrig: {
      label: 'Foundations: Geometry and trigonometry (Unit 5)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-easier'
    },
    mediumAlgebra: {
      label: 'Medium: Algebra (Unit 6)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-medium'
    },
    mediumPsda: {
      label: 'Medium: Problem solving and data analysis (Unit 7)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-medium'
    },
    mediumAdvanced: {
      label: 'Medium: Advanced math (Unit 8)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-medium'
    },
    mediumGeoTrig: {
      label: 'Medium: Geometry and trigonometry (Unit 9)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-medium'
    },
    advancedAlgebra: {
      label: 'Advanced: Algebra (Unit 10)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:algebra-harder'
    },
    advancedPsda: {
      label: 'Advanced: Problem solving and data analysis (Unit 11)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:problem-solving-and-data-analysis-harder'
    },
    advancedAdvanced: {
      label: 'Advanced: Advanced math (Unit 12)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:advanced-math-harder'
    },
    advancedGeoTrig: {
      label: 'Advanced: Geometry and trigonometry (Unit 13)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:geometry-and-trigonometry-harder'
    },
    challenge: {
      label: 'Challenge: Highest-difficulty practice (Unit 14)',
      url: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:challenge'
    }
  }
};

/* Geometry / Trigonometry refresh sequence (the stale-domain fix).
   Geometry was 9th grade, B+ — his lowest math grade — with nothing
   revisiting it since. The refresh is front-loaded (Weeks 1 and 3–4),
   then re-tested at Medium (Week 7) and Advanced (Week 10) so the
   formulas are re-encountered three times before the March timed work.
   Skill names are Khan's own, verified on the live unit pages:
   Area and volume; Congruence, similarity, and angle relationships;
   Right triangle trigonometry; Circle theorems; Unit circle
   trigonometry; Circle equations. */
const SAT_MATH_GEO_TRIG_REFRESH = [
  { week: 1, date: '2027-01-18', step: 'Get Ready: Geometry and trigonometry — Area and volume (warm-up: volume and area formulas from the SAT reference sheet).' },
  { week: 3, date: '2027-01-20', step: 'Foundations: Geometry and trigonometry — Area and volume; Congruence, similarity, and angle relationships.' },
  { week: 3, date: '2027-01-22', step: 'Foundations: Geometry and trigonometry — Right triangle trigonometry (SOH CAH TOA, special right triangles) + Grid-in Set 3.' },
  { week: 4, date: '2027-01-29', step: 'Foundations: Geometry and trigonometry — Circle theorems; Circle equations + Grid-in Set 4 (circles).' },
  { week: 5, date: '2027-02-03', step: 'Foundations: Geometry and trigonometry unit test (first full check of the refresh).' },
  { week: 7, date: '2027-02-15', step: 'Medium: Geometry and trigonometry — Area and volume; Congruence, similarity, and angle relationships.' },
  { week: 7, date: '2027-02-17', step: 'Medium: Geometry and trigonometry — Right triangle trigonometry.' },
  { week: 7, date: '2027-02-19', step: 'Medium: Geometry and trigonometry — Circle theorems; Circle equations + Grid-in Set 7.' },
  { week: 10, date: '2027-03-08', step: 'Advanced: Geometry and trigonometry — Area and volume; Right triangle trigonometry.' },
  { week: 10, date: '2027-03-10', step: 'Advanced: Geometry and trigonometry — Circle theorems; Unit circle trigonometry.' },
  { week: 10, date: '2027-03-12', step: 'Advanced: Geometry and trigonometry — Circle equations + Grid-in Set 10.' },
  { week: 11, date: '2027-03-17', step: 'Advanced: Geometry and trigonometry unit test (final check of the refresh).' }
];

/* The 36 drills. One per Mon/Wed/Fri, Jan 4 – Mar 26, 2027.
   Fields: date (YYYY-MM-DD), week (1–12), day, title, focus (what to do
   in the 30 minutes), khanKey (into SAT_MATH_KHAN.units) or khanUrl for
   one-offs, skills (Khan skill names as shown on the unit page),
   gridInSet (Friday only, id into SAT_MATH_GRIDIN_SETS), note. */
const SAT_MATH_DRILLS = [
  // ---- Week 1: Foundations launch (Jan 4–8) ----
  { date: '2027-01-04', week: 1, day: 'Mon', title: 'SAT Math orientation',
    focus: 'Read About the SAT and the time-management article. Start the Khan Course Challenge (40 questions) to find your weak spots. Learn the Desmos calculator basics.',
    khanKey: 'aboutSat', khanUrl2: 'https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7:about-the-digital-sat/x0fcc98a58ba3bea7:preparing-for-the-sat/a/time-management-on-the-sat-math-test',
    skills: ['About the SAT', 'Time management on the SAT Math test', 'How to use the Desmos graphing calculator'],
    gridInSet: null,
    note: 'Course Challenge result sets the priority order for the weeks ahead. Bring any question you miss to the tutor.' },
  { date: '2027-01-06', week: 1, day: 'Wed', title: 'Foundations: Algebra — linear equations',
    focus: 'Work the skill “Solving linear equations and inequalities”: watch the lesson, then level up the exercise (3 of 4 to pass).',
    khanKey: 'foundationsAlgebra',
    skills: ['Solving linear equations and inequalities'],
    gridInSet: null, note: 'Algebra is ~35% of SAT Math. Speed matters: aim for about 90 seconds a question.' },
  { date: '2027-01-08', week: 1, day: 'Fri', title: 'Foundations: Algebra — linear word problems + grid-in',
    focus: 'Work “Linear relationship word problems” and “Linear inequality word problems”, then do Grid-in Set 1 (5 questions, no answer choices).',
    khanKey: 'foundationsAlgebra',
    skills: ['Linear relationship word problems', 'Linear inequality word problems'],
    gridInSet: 1, note: 'Grid-in rule: no choices, no partial credit. Enter fractions as fractions (1/3) or decimals.' },

  // ---- Week 2: Foundations PSDA + Advanced Math (Jan 11–15) ----
  { date: '2027-01-11', week: 2, day: 'Mon', title: 'Foundations: Problem solving and data analysis — ratios and rates',
    focus: 'Work “Ratios, rates, and proportions”: lesson, basic example, harder example, then the exercise.',
    khanKey: 'foundationsPsda',
    skills: ['Ratios, rates, and proportions'],
    gridInSet: null, note: 'MATH 2023 (Statistics) starts Wed Jan 13 — this unit and that course cover the same ground from two sides.' },
  { date: '2027-01-13', week: 2, day: 'Wed', title: 'Foundations: Advanced math — factoring',
    focus: 'Work “Factoring quadratic and polynomial expressions”: lesson and exercise. Use Desmos to check a factored form by graphing.',
    khanKey: 'foundationsAdvanced',
    skills: ['Factoring quadratic and polynomial expressions'],
    gridInSet: null, note: 'First day of MATH 2023. Advanced Math is the other ~35% of SAT Math — this is the core of it.' },
  { date: '2027-01-15', week: 2, day: 'Fri', title: 'Foundations: Advanced math — radicals + grid-in',
    focus: 'Work “Radicals and rational exponents”, then do Grid-in Set 2 (ratios, rates, and percent).',
    khanKey: 'foundationsAdvanced',
    skills: ['Radicals and rational exponents'],
    gridInSet: 2, note: '' },

  // ---- Week 3: Geometry/Trig refresh, part 1 (Jan 18–22) ----
  { date: '2027-01-18', week: 3, day: 'Mon', title: 'Geometry refresh — area and volume',
    focus: 'Get Ready: Geometry and trigonometry — “Area and volume”. Rebuild the formula sheet from memory first, then check it against the SAT reference information.',
    khanKey: 'getReadyGeoTrig',
    skills: ['Area and volume'],
    gridInSet: null, note: 'Geometry is the stale domain (9th grade, B+). This refresh runs Weeks 1–4, 7, and 10.' },
  { date: '2027-01-20', week: 3, day: 'Wed', title: 'Foundations: Geometry and trigonometry — area, congruence, similarity',
    focus: 'Work “Area and volume” and “Congruence, similarity, and angle relationships” at Foundations level.',
    khanKey: 'foundationsGeoTrig',
    skills: ['Area and volume', 'Congruence, similarity, and angle relationships'],
    gridInSet: null, note: '' },
  { date: '2027-01-22', week: 3, day: 'Fri', title: 'Foundations: Geometry and trigonometry — right-triangle trig + grid-in',
    focus: 'Work “Right triangle trigonometry” (SOH CAH TOA, special right triangles), then do Grid-in Set 3.',
    khanKey: 'foundationsGeoTrig',
    skills: ['Right triangle trigonometry'],
    gridInSet: 3, note: 'Memorize the two special right triangles (30-60-90 and 45-45-90) — they show up constantly.' },

  // ---- Week 4: Foundations finish (Jan 25–29) ----
  { date: '2027-01-25', week: 4, day: 'Mon', title: 'Foundations: Advanced math — solving quadratics',
    focus: 'Work “Solving quadratic equations” and “Linear and quadratic systems”.',
    khanKey: 'foundationsAdvanced',
    skills: ['Solving quadratic equations', 'Linear and quadratic systems'],
    gridInSet: null, note: '' },
  { date: '2027-01-27', week: 4, day: 'Wed', title: 'Foundations: Advanced math — nonlinear functions and graphs',
    focus: 'Work “Nonlinear functions”, “Quadratic graphs”, and “Exponential graphs”.',
    khanKey: 'foundationsAdvanced',
    skills: ['Nonlinear functions', 'Quadratic graphs', 'Exponential graphs'],
    gridInSet: null, note: '' },
  { date: '2027-01-29', week: 4, day: 'Fri', title: 'Foundations: Geometry and trigonometry — circles + grid-in',
    focus: 'Work “Circle theorems” and “Circle equations”, then do Grid-in Set 4 (circles).',
    khanKey: 'foundationsGeoTrig',
    skills: ['Circle theorems', 'Circle equations'],
    gridInSet: 4, note: 'Circle equation form to know cold: (x − h)² + (y − k)² = r². Center (h, k), radius r.' },

  // ---- Week 5: Foundations unit tests + Medium launch (Feb 1–5) ----
  { date: '2027-02-01', week: 5, day: 'Mon', title: 'Foundations unit tests — Algebra and PSDA',
    focus: 'Take the Foundations: Algebra unit test and the Foundations: Problem solving and data analysis unit test. Log every miss.',
    khanKey: 'foundationsAlgebra',
    skills: ['Foundations: Algebra unit test', 'Foundations: Problem solving and data analysis unit test'],
    gridInSet: null, note: 'Any skill below Proficient goes on the re-do list for Week 12.' },
  { date: '2027-02-03', week: 5, day: 'Wed', title: 'Foundations unit tests — Advanced Math and Geometry/Trig',
    focus: 'Take the Foundations: Advanced math unit test and the Foundations: Geometry and trigonometry unit test. This is the first full check of the Geometry refresh.',
    khanKey: 'foundationsAdvanced',
    skills: ['Foundations: Advanced math unit test', 'Foundations: Geometry and trigonometry unit test'],
    gridInSet: null, note: '' },
  { date: '2027-02-05', week: 5, day: 'Fri', title: 'Medium: Algebra — linear equations + grid-in',
    focus: 'Work “Solving linear equations and inequalities” at Medium level, then do Grid-in Set 5 (quadratics).',
    khanKey: 'mediumAlgebra',
    skills: ['Solving linear equations and inequalities'],
    gridInSet: 5, note: 'Medium tier: same skills, harder numbers and two-step setups.' },

  // ---- Week 6: Medium PSDA + Advanced Math (Feb 8–12) ----
  { date: '2027-02-08', week: 6, day: 'Mon', title: 'Medium: Problem solving and data analysis — ratios and rates',
    focus: 'Work “Ratios, rates, and proportions” and “Center, spread, and shape of distributions” at Medium level.',
    khanKey: 'mediumPsda',
    skills: ['Ratios, rates, and proportions', 'Center, spread, and shape of distributions'],
    gridInSet: null, note: '' },
  { date: '2027-02-10', week: 6, day: 'Wed', title: 'Medium: Advanced math — factoring and polynomials',
    focus: 'Work “Factoring quadratic and polynomial expressions” and “Operations with polynomials” at Medium level.',
    khanKey: 'mediumAdvanced',
    skills: ['Factoring quadratic and polynomial expressions', 'Operations with polynomials'],
    gridInSet: null, note: '' },
  { date: '2027-02-12', week: 6, day: 'Fri', title: 'Medium: Advanced math — linear and quadratic systems + grid-in',
    focus: 'Work “Linear and quadratic systems” at Medium level, then do Grid-in Set 6 (systems).',
    khanKey: 'mediumAdvanced',
    skills: ['Linear and quadratic systems'],
    gridInSet: 6, note: '' },

  // ---- Week 7: Medium Geometry/Trig (Feb 15–19) ----
  { date: '2027-02-15', week: 7, day: 'Mon', title: 'Medium: Geometry and trigonometry — area, congruence, similarity',
    focus: 'Work “Area and volume” and “Congruence, similarity, and angle relationships” at Medium level.',
    khanKey: 'mediumGeoTrig',
    skills: ['Area and volume', 'Congruence, similarity, and angle relationships'],
    gridInSet: null, note: 'Second pass on the refresh — the same formulas, harder problems.' },
  { date: '2027-02-17', week: 7, day: 'Wed', title: 'Medium: Geometry and trigonometry — right-triangle trig',
    focus: 'Work “Right triangle trigonometry” at Medium level. Practice sine and cosine of complementary angles.',
    khanKey: 'mediumGeoTrig',
    skills: ['Right triangle trigonometry'],
    gridInSet: null, note: '' },
  { date: '2027-02-19', week: 7, day: 'Fri', title: 'Medium: Geometry and trigonometry — circles + grid-in',
    focus: 'Work “Circle theorems” and “Circle equations” at Medium level, then do Grid-in Set 7 (area and volume).',
    khanKey: 'mediumGeoTrig',
    skills: ['Circle theorems', 'Circle equations'],
    gridInSet: 7, note: '' },

  // ---- Week 8: Medium unit tests + Advanced launch (Feb 22–26) ----
  { date: '2027-02-22', week: 8, day: 'Mon', title: 'Medium unit tests — Algebra and Advanced Math',
    focus: 'Take the Medium: Algebra unit test and the Medium: Advanced math unit test.',
    khanKey: 'mediumAlgebra',
    skills: ['Medium: Algebra unit test', 'Medium: Advanced math unit test'],
    gridInSet: null, note: '' },
  { date: '2027-02-24', week: 8, day: 'Wed', title: 'Medium unit tests — PSDA and Geometry/Trig',
    focus: 'Take the Medium: Problem solving and data analysis unit test and the Medium: Geometry and trigonometry unit test.',
    khanKey: 'mediumPsda',
    skills: ['Medium: Problem solving and data analysis unit test', 'Medium: Geometry and trigonometry unit test'],
    gridInSet: null, note: '' },
  { date: '2027-02-26', week: 8, day: 'Fri', title: 'Advanced: Algebra — linear equations + grid-in',
    focus: 'Work “Solving linear equations and inequalities” at Advanced level, then do Grid-in Set 8 (functions and graphs).',
    khanKey: 'advancedAlgebra',
    skills: ['Solving linear equations and inequalities'],
    gridInSet: 8, note: 'Advanced tier is the hard-module level: multi-step, no scaffolding.' },

  // ---- Week 9: Advanced PSDA + Advanced Math (Mar 1–5) ----
  { date: '2027-03-01', week: 9, day: 'Mon', title: 'Advanced: Problem solving and data analysis',
    focus: 'Work “Ratios, rates, and proportions” and “Center, spread, and shape of distributions” at Advanced level.',
    khanKey: 'advancedPsda',
    skills: ['Ratios, rates, and proportions', 'Center, spread, and shape of distributions'],
    gridInSet: null, note: '' },
  { date: '2027-03-03', week: 9, day: 'Wed', title: 'Advanced: Advanced math — quadratics and radical equations',
    focus: 'Work “Solving quadratic equations” and “Radical, rational, and absolute value equations” at Advanced level.',
    khanKey: 'advancedAdvanced',
    skills: ['Solving quadratic equations', 'Radical, rational, and absolute value equations'],
    gridInSet: null, note: '' },
  { date: '2027-03-05', week: 9, day: 'Fri', title: 'Advanced: Advanced math — word problems + grid-in',
    focus: 'Work “Quadratic and exponential word problems” at Advanced level, then do Grid-in Set 9 (exponents and radicals).',
    khanKey: 'advancedAdvanced',
    skills: ['Quadratic and exponential word problems'],
    gridInSet: 9, note: '' },

  // ---- Week 10: Advanced Geometry/Trig (Mar 8–12) ----
  { date: '2027-03-08', week: 10, day: 'Mon', title: 'Advanced: Geometry and trigonometry — area and trig',
    focus: 'Work “Area and volume” and “Right triangle trigonometry” at Advanced level.',
    khanKey: 'advancedGeoTrig',
    skills: ['Area and volume', 'Right triangle trigonometry'],
    gridInSet: null, note: 'Third and final pass on the refresh.' },
  { date: '2027-03-10', week: 10, day: 'Wed', title: 'Advanced: Geometry and trigonometry — circle theorems and unit circle',
    focus: 'Work “Circle theorems” and “Unit circle trigonometry” at Advanced level. Radians: 360° = 2π.',
    khanKey: 'advancedGeoTrig',
    skills: ['Circle theorems', 'Unit circle trigonometry'],
    gridInSet: null, note: '' },
  { date: '2027-03-12', week: 10, day: 'Fri', title: 'Advanced: Geometry and trigonometry — circle equations + grid-in',
    focus: 'Work “Circle equations” at Advanced level, then do Grid-in Set 10 (data and probability).',
    khanKey: 'advancedGeoTrig',
    skills: ['Circle equations'],
    gridInSet: 10, note: '' },

  // ---- Week 11: Advanced unit tests + Challenge (Mar 15–19) ----
  { date: '2027-03-15', week: 11, day: 'Mon', title: 'Advanced unit tests — Algebra and Advanced Math',
    focus: 'Take the Advanced: Algebra unit test and the Advanced: Advanced math unit test.',
    khanKey: 'advancedAlgebra',
    skills: ['Advanced: Algebra unit test', 'Advanced: Advanced math unit test'],
    gridInSet: null, note: '' },
  { date: '2027-03-17', week: 11, day: 'Wed', title: 'Advanced unit tests — PSDA and Geometry/Trig',
    focus: 'Take the Advanced: Problem solving and data analysis unit test and the Advanced: Geometry and trigonometry unit test. This is the final check of the Geometry refresh.',
    khanKey: 'advancedPsda',
    skills: ['Advanced: Problem solving and data analysis unit test', 'Advanced: Geometry and trigonometry unit test'],
    gridInSet: null, note: '' },
  { date: '2027-03-19', week: 11, day: 'Fri', title: 'Challenge — quadratics + grid-in',
    focus: 'Work “Solving quadratic equations: Challenge” and “Quadratic word problems: Challenge”, then do Grid-in Set 11 (mixed algebra).',
    khanKey: 'challenge',
    skills: ['Solving quadratic equations: Challenge', 'Quadratic word problems: Challenge'],
    gridInSet: 11, note: 'Challenge is the hardest practice in the course — the level of the hard second module.' },

  // ---- Week 12: Mixed timed work + finish (Mar 22–26) ----
  { date: '2027-03-22', week: 12, day: 'Mon', title: 'Challenge — systems and exponential graphs',
    focus: 'Work “Linear and quadratic systems: Challenge” and “Exponential graphs and word problems: Challenge”.',
    khanKey: 'challenge',
    skills: ['Linear and quadratic systems: Challenge', 'Exponential graphs and word problems: Challenge'],
    gridInSet: null, note: '' },
  { date: '2027-03-24', week: 12, day: 'Wed', title: 'Timed mixed module — 22 questions, 35 minutes',
    focus: 'One full SAT Math module under time: 22 questions in 35 minutes. Use the Course Challenge or a mix of unit tests. Two passes: easy ones first, then the hard ones. Mark anything unsure for review.',
    khanKey: 'courseHome',
    skills: ['Timed module (22 questions, 35 minutes)'],
    gridInSet: null,
    note: 'This one runs 35 minutes, not 30 — it is the timed-module rehearsal for the monthly Bluebook full-length test.' },
  { date: '2027-03-26', week: 12, day: 'Fri', title: 'Course Challenge finish + grid-in',
    focus: 'Retake the Khan Course Challenge and compare with Jan 4. Then do Grid-in Set 12 (mixed, hardest). Review every miss with the tutor before the next Bluebook practice test.',
    khanKey: 'courseHome',
    skills: ['Course Challenge (retake)'],
    gridInSet: 12,
    note: 'End of the 12-week rotation. The next step is the monthly Bluebook full-length test (see the timed-practice workstream).' }
];

/* Weekly grid-in practice sets. ORIGINAL items written for this plan.
   Format mirrors the SAT: student-produced response, no answer choices,
   no partial credit. "answer" is the exact value; "accept" lists the
   equivalent forms the checker accepts (fractions and decimals).
   "why" is a one-line explanation shown after checking. */
const SAT_MATH_GRIDIN_SETS = [
  { id: 1, week: 1, date: '2027-01-08', title: 'Grid-in Set 1 — Linear equations', items: [
    { q: 'If 3x + 7 = 25, what is the value of x?', answer: 6, accept: ['6'], why: '3x = 18, so x = 6.', domain: 'Algebra' },
    { q: 'If 5(x − 2) = 35, what is the value of x?', answer: 9, accept: ['9'], why: 'x − 2 = 7, so x = 9.', domain: 'Algebra' },
    { q: 'If (2/3)x = 10, what is the value of x?', answer: 15, accept: ['15'], why: 'x = 10 × 3/2 = 15.', domain: 'Algebra' },
    { q: 'The line y = 2x + b passes through the point (3, 11). What is the value of b?', answer: 5, accept: ['5'], why: '11 = 2(3) + b, so b = 5.', domain: 'Algebra' },
    { q: 'If 4x − 9 = 3x + 4, what is the value of x?', answer: 13, accept: ['13'], why: 'x = 4 + 9 = 13.', domain: 'Algebra' }
  ]},
  { id: 2, week: 2, date: '2027-01-15', title: 'Grid-in Set 2 — Ratios, rates, and percent', items: [
    { q: 'A recipe uses 3 cups of flour for every 2 cups of sugar. How many cups of sugar are needed for 12 cups of flour?', answer: 8, accept: ['8'], why: '12 ÷ 3 = 4, and 4 × 2 = 8 cups.', domain: 'Problem solving and data analysis' },
    { q: 'A shirt costs $40 and is on sale for 25% off. What is the sale price, in dollars?', answer: 30, accept: ['30'], why: '25% of $40 is $10, so the price is $40 − $10 = $30.', domain: 'Problem solving and data analysis' },
    { q: 'A car travels 180 miles on 6 gallons of gas. How many miles does it travel per gallon?', answer: 30, accept: ['30'], why: '180 ÷ 6 = 30 miles per gallon.', domain: 'Problem solving and data analysis' },
    { q: '8 workers can finish a job in 6 hours working at the same rate. How many hours would it take 12 workers to finish the same job?', answer: 4, accept: ['4'], why: 'The job takes 8 × 6 = 48 worker-hours, and 48 ÷ 12 = 4 hours.', domain: 'Problem solving and data analysis' },
    { q: 'A number increased by 15% is 92. What is the number?', answer: 80, accept: ['80'], why: '1.15 × 80 = 92.', domain: 'Problem solving and data analysis' }
  ]},
  { id: 3, week: 3, date: '2027-01-22', title: 'Grid-in Set 3 — Right-triangle trigonometry', items: [
    { q: 'A right triangle has legs of length 3 and 4. What is the length of the hypotenuse?', answer: 5, accept: ['5'], why: '3² + 4² = 25, and √25 = 5.', domain: 'Geometry and trigonometry' },
    { q: 'A right triangle has a hypotenuse of length 13 and one leg of length 5. What is the length of the other leg?', answer: 12, accept: ['12'], why: '13² − 5² = 169 − 25 = 144, and √144 = 12.', domain: 'Geometry and trigonometry' },
    { q: 'In a right triangle, sin(x°) = 3/5. If the hypotenuse is 20, what is the length of the side opposite angle x?', answer: 12, accept: ['12'], why: 'Opposite = sin × hypotenuse = (3/5) × 20 = 12.', domain: 'Geometry and trigonometry' },
    { q: 'A 10-foot ladder leans against a wall with its foot 6 feet from the base of the wall. How high up the wall, in feet, does the ladder reach?', answer: 8, accept: ['8'], why: '10² − 6² = 100 − 36 = 64, and √64 = 8.', domain: 'Geometry and trigonometry' },
    { q: 'A 30-60-90 triangle has a shortest side of length 7. What is the length of the hypotenuse?', answer: 14, accept: ['14'], why: 'In a 30-60-90 triangle the hypotenuse is twice the shortest side: 2 × 7 = 14.', domain: 'Geometry and trigonometry' }
  ]},
  { id: 4, week: 4, date: '2027-01-29', title: 'Grid-in Set 4 — Circles', items: [
    { q: 'A circle has a diameter of 14. What is its radius?', answer: 7, accept: ['7'], why: 'Radius is half the diameter: 14 ÷ 2 = 7.', domain: 'Geometry and trigonometry' },
    { q: 'A circle has a circumference of 20π. What is its radius?', answer: 10, accept: ['10'], why: 'C = 2πr, so 20π = 2πr and r = 10.', domain: 'Geometry and trigonometry' },
    { q: 'A sector of a circle has a central angle of 120°. What fraction of the circle’s area is the sector?', answer: 0.3333333333333333, accept: ['1/3', '0.33', '0.333', '.33', '.333'], why: '120° ÷ 360° = 1/3 of the circle.', domain: 'Geometry and trigonometry' },
    { q: 'The equation of a circle is (x − 2)² + (y + 3)² = 49. What is the radius of the circle?', answer: 7, accept: ['7'], why: 'r² = 49, so r = 7.', domain: 'Geometry and trigonometry' },
    { q: 'The equation of a circle is x² + y² = 100. What is the diameter of the circle?', answer: 20, accept: ['20'], why: 'r² = 100, so r = 10 and the diameter is 20.', domain: 'Geometry and trigonometry' }
  ]},
  { id: 5, week: 5, date: '2027-02-05', title: 'Grid-in Set 5 — Quadratics', items: [
    { q: 'If x² − 5x + 6 = 0, what is the larger solution?', answer: 3, accept: ['3'], why: '(x − 2)(x − 3) = 0, so the solutions are 2 and 3; the larger is 3.', domain: 'Advanced math' },
    { q: 'If (x − 4)(x + 7) = 0, what is the sum of the solutions?', answer: -3, accept: ['-3'], why: 'The solutions are 4 and −7, and 4 + (−7) = −3.', domain: 'Advanced math' },
    { q: 'What is the x-coordinate of the vertex of the parabola y = x² − 6x + 5?', answer: 3, accept: ['3'], why: 'The vertex is at x = −b/2a = 6/2 = 3.', domain: 'Advanced math' },
    { q: 'If f(x) = x² + 3x − 10, what is the value of f(3)?', answer: 8, accept: ['8'], why: 'f(3) = 9 + 9 − 10 = 8.', domain: 'Advanced math' },
    { q: 'What is the product of the solutions of x² − 9x + 20 = 0?', answer: 20, accept: ['20'], why: 'The solutions are 4 and 5, and 4 × 5 = 20.', domain: 'Advanced math' }
  ]},
  { id: 6, week: 6, date: '2027-02-12', title: 'Grid-in Set 6 — Systems of equations', items: [
    { q: 'If x + y = 10 and x − y = 4, what is the value of x?', answer: 7, accept: ['7'], why: 'Adding the equations gives 2x = 14, so x = 7.', domain: 'Algebra' },
    { q: 'If 2x + 3y = 12 and x − y = 1, what is the value of x?', answer: 3, accept: ['3'], why: 'x = y + 1, so 2(y + 1) + 3y = 12 gives y = 2 and x = 3.', domain: 'Algebra' },
    { q: 'If y = 3x + 1 and y = 2x + 7, what is the value of x?', answer: 6, accept: ['6'], why: '3x + 1 = 2x + 7, so x = 6.', domain: 'Algebra' },
    { q: 'If 3x + 2y = 16 and x = 2y, what is the value of x + y?', answer: 6, accept: ['6'], why: '3(2y) + 2y = 16 gives y = 2 and x = 4, so x + y = 6.', domain: 'Algebra' },
    { q: 'If x + 2y = 11 and 2x + y = 10, what is the value of x + y?', answer: 7, accept: ['7'], why: 'Adding the equations gives 3x + 3y = 21, so x + y = 7.', domain: 'Algebra' }
  ]},
  { id: 7, week: 7, date: '2027-02-19', title: 'Grid-in Set 7 — Area and volume', items: [
    { q: 'A rectangle has a length of 12 and a width of 5. What is its area?', answer: 60, accept: ['60'], why: '12 × 5 = 60.', domain: 'Geometry and trigonometry' },
    { q: 'A triangle has a base of 10 and a height of 6. What is its area?', answer: 30, accept: ['30'], why: '(1/2) × 10 × 6 = 30.', domain: 'Geometry and trigonometry' },
    { q: 'A rectangular prism has side lengths 4, 5, and 6. What is its volume?', answer: 120, accept: ['120'], why: '4 × 5 × 6 = 120.', domain: 'Geometry and trigonometry' },
    { q: 'A square has an area of 144. What is its side length?', answer: 12, accept: ['12'], why: '√144 = 12.', domain: 'Geometry and trigonometry' },
    { q: 'A right triangle has legs of length 9 and 12. What is its area?', answer: 54, accept: ['54'], why: '(1/2) × 9 × 12 = 54.', domain: 'Geometry and trigonometry' }
  ]},
  { id: 8, week: 8, date: '2027-02-26', title: 'Grid-in Set 8 — Functions and graphs', items: [
    { q: 'If f(x) = 2x² − 5, what is the value of f(3)?', answer: 13, accept: ['13'], why: 'f(3) = 2(9) − 5 = 13.', domain: 'Advanced math' },
    { q: 'The graph of y = x² − 4 crosses the x-axis at x = 2 and at x = what other value?', answer: -2, accept: ['-2'], why: 'x² − 4 = 0 gives x = 2 or x = −2.', domain: 'Advanced math' },
    { q: 'If g(x) = 3x + 8 and g(a) = 23, what is the value of a?', answer: 5, accept: ['5'], why: '3a + 8 = 23, so 3a = 15 and a = 5.', domain: 'Advanced math' },
    { q: 'What is the y-intercept of the line y = −4x + 9?', answer: 9, accept: ['9'], why: 'The y-intercept is the constant term, 9.', domain: 'Algebra' },
    { q: 'What is the slope of the line through the points (2, 3) and (6, 15)?', answer: 3, accept: ['3'], why: '(15 − 3) ÷ (6 − 2) = 12 ÷ 4 = 3.', domain: 'Algebra' }
  ]},
  { id: 9, week: 9, date: '2027-03-05', title: 'Grid-in Set 9 — Exponents and radicals', items: [
    { q: 'What is the value of 2⁵?', answer: 32, accept: ['32'], why: '2 × 2 × 2 × 2 × 2 = 32.', domain: 'Advanced math' },
    { q: 'What is the value of √144?', answer: 12, accept: ['12'], why: '12 × 12 = 144.', domain: 'Advanced math' },
    { q: 'If 3ˣ = 81, what is the value of x?', answer: 4, accept: ['4'], why: '3⁴ = 81.', domain: 'Advanced math' },
    { q: 'If √x = 7, what is the value of x?', answer: 49, accept: ['49'], why: '7² = 49.', domain: 'Advanced math' },
    { q: 'If 5² × 5³ = 5ⁿ, what is the value of n?', answer: 5, accept: ['5'], why: 'Add the exponents: 2 + 3 = 5.', domain: 'Advanced math' }
  ]},
  { id: 10, week: 10, date: '2027-03-12', title: 'Grid-in Set 10 — Data and probability', items: [
    { q: 'What is the mean of the numbers 4, 7, 9, 12, and 18?', answer: 10, accept: ['10'], why: '(4 + 7 + 9 + 12 + 18) ÷ 5 = 50 ÷ 5 = 10.', domain: 'Problem solving and data analysis' },
    { q: 'What is the median of the numbers 3, 8, 8, 11, and 15?', answer: 8, accept: ['8'], why: 'The middle value in order is 8.', domain: 'Problem solving and data analysis' },
    { q: 'A bag has 5 red marbles and 3 blue marbles. If one marble is drawn at random, what is the probability it is red?', answer: 0.625, accept: ['5/8', '0.625', '.625'], why: '5 red out of 8 total: 5/8 = 0.625.', domain: 'Problem solving and data analysis' },
    { q: 'The numbers 2, 5, 8, 11, and 14 have a mean of 8. If the number 20 is added to the set, what is the new mean?', answer: 10, accept: ['10'], why: '(40 + 20) ÷ 6 = 60 ÷ 6 = 10.', domain: 'Problem solving and data analysis' },
    { q: 'A fair 6-sided die is rolled once. What is the probability of rolling a number greater than 4?', answer: 0.3333333333333333, accept: ['1/3', '2/6', '0.33', '0.333', '.33', '.333'], why: 'Two outcomes (5 and 6) out of six: 2/6 = 1/3.', domain: 'Problem solving and data analysis' }
  ]},
  { id: 11, week: 11, date: '2027-03-19', title: 'Grid-in Set 11 — Mixed algebra', items: [
    { q: 'If 2x + 5 = 17 and y = x − 2, what is the value of y?', answer: 4, accept: ['4'], why: '2x = 12, so x = 6 and y = 6 − 2 = 4.', domain: 'Algebra' },
    { q: 'If (x + 3)² = 49 and x is positive, what is the value of x?', answer: 4, accept: ['4'], why: 'x + 3 = 7, so x = 4.', domain: 'Algebra' },
    { q: 'If a/b = 3/4 and a = 15, what is the value of b?', answer: 20, accept: ['20'], why: '15/b = 3/4, so b = 15 × 4/3 = 20.', domain: 'Algebra' },
    { q: 'The sum of three consecutive integers is 72. What is the smallest of the three integers?', answer: 23, accept: ['23'], why: '23 + 24 + 25 = 72.', domain: 'Algebra' },
    { q: 'If x² = 121 and x < 0, what is the value of x?', answer: -11, accept: ['-11'], why: 'The negative square root of 121 is −11.', domain: 'Algebra' }
  ]},
  { id: 12, week: 12, date: '2027-03-26', title: 'Grid-in Set 12 — Mixed, hardest', items: [
    { q: 'If (x − 2)(x + 5) = 0, what is the greater solution minus the lesser solution?', answer: 7, accept: ['7'], why: 'The solutions are 2 and −5; 2 − (−5) = 7.', domain: 'Advanced math' },
    { q: 'A circle has an area of 36π. What is its radius?', answer: 6, accept: ['6'], why: 'πr² = 36π, so r² = 36 and r = 6.', domain: 'Geometry and trigonometry' },
    { q: 'If f(x) = x² − 2x − 15, what is the positive x-intercept of the graph of y = f(x)?', answer: 5, accept: ['5'], why: '(x − 5)(x + 3) = 0, so the intercepts are 5 and −3; the positive one is 5.', domain: 'Advanced math' },
    { q: 'A right triangle has a hypotenuse of length 25 and one leg of length 7. What is the length of the other leg?', answer: 24, accept: ['24'], why: '25² − 7² = 625 − 49 = 576, and √576 = 24.', domain: 'Geometry and trigonometry' },
    { q: 'If 4ˣ = 64, what is the value of x?', answer: 3, accept: ['3'], why: '4³ = 64.', domain: 'Advanced math' }
  ]}
];

/* Lookup helpers (used by the engine snippet). */
function satMathDrillForDate(dateStr){
  return SAT_MATH_DRILLS.find(function(d){ return d.date === dateStr; }) || null;
}
function satMathGridInSet(id){
  return SAT_MATH_GRIDIN_SETS.find(function(s){ return s.id === id; }) || null;
}
function satMathKhanUnit(key){
  if(key === 'courseHome') return { label: 'SAT Math course home', url: SAT_MATH_KHAN.courseHome };
  return SAT_MATH_KHAN.units[key] || null;
}
