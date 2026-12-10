/* Denison Success Algebra 1 — chapter and lesson data for Dillon Towns.
   Staging only. Source of truth until the coordinator merges it.
   Do NOT edit preview/index.html directly; see INTEGRATION.md.

   Data transcribed from the publisher's Success Algebra I Pacing Guide
   (denisonalgebra.com, S3 PDF), fetched Dec 10, 2026. Lesson titles are
   verbatim from the guide. "Planned days" per chapter = lessons +
   review + one Chapter Test Form A day. Chapter Test Form B is NOT
   counted as a planned day: it is taken only if needed (see below), so
   the plan totals 127 days. The guide's own total is "~135 days",
   which sits between 127 (no Form B retakes) and 140 (Form B after
   every chapter). Planned finish on a clean run is Tue Jun 29, 2027.

   Chapter shape (every tested chapter): lessons in order, then a
   Review & Practice Test lesson, then Chapter Test Form A. Chapters 7,
   13 and 16 have no chapter test in the guide. Chapter 16 also has no
   test rows at all, and the guide lists no final exam: whether a final
   exam exists is UNVERIFIED (see program-summary.md).
*/

var DENISON_SUCCESS_ALG1_START = '2027-01-04'; /* Mon Jan 4, 2027 */
var DENISON_SUCCESS_ALG1_END = '2027-08-27';   /* launch pad course end */
var DENISON_SUCCESS_ALG1_TOTAL_DAYS = 127;     /* planned days, no Form B */

var DENISON_SUCCESS_ALG1_CHAPTERS = [
  { n: 1, title: 'Positive and Negative Numbers', test: true, lessons: [
    '1-1 How to Learn Algebra',
    '1-2 Numbers',
    '1-3 Getting a Feel For Negatives',
    '1-4 The Adding and Subtracting Chant',
    '1-5 Adding & Subtracting - It\'s Weird',
    '1-6 Adding & Subtracting (More Practice)',
    '1-7 Multiplying Numbers',
    '1-8 Multiplying Numbers (With Negatives)',
    '1-9 Dividing Numbers',
    '1-10 The Two Boxes',
    '1-11 Review & Practice Test' ] },
  { n: 2, title: 'Solving Equations, Part 1', test: true, lessons: [
    '2-1 Solving Equations Intro',
    '2-2 The 3 Amigos',
    '2-3 Solving Equations - Extra Practice',
    '2-4 Solving Equations (With Negatives)',
    '2-5 Solving Equations - Extra Practice',
    '2-6 Review & Practice Test' ] },
  { n: 3, title: 'Solving Equations, Part 2', test: true, lessons: [
    '3-1 Solving Equations & Checking Answers',
    '3-2 Solving Equations That Are Mixed',
    '3-3 Solving Equations - Negatives & Checking',
    '3-4 Review & Practice Test' ] },
  { n: 4, title: 'Solving Equations, Part 3', test: true, lessons: [
    '4-1 Solving Equations - Dividing Both Sides',
    '4-2 Solving Equations - Dividing (With Negatives)',
    '4-3 Solving Equations - Dividing (With Checking)',
    '4-4 Solving Equations - Multiplying Both Sides',
    '4-5 Solving Equations - Multiplying Negatives',
    '4-6 Review & Practice Test' ] },
  { n: 5, title: 'Solving Equations, Part 4', test: true, lessons: [
    '5-1 Clearing Parentheses (Loopy Arrow)',
    '5-2 Clearing Parentheses (Sneaky Negative)',
    '5-3 Combining Like Terms',
    '5-4 Combining Like Terms (With Negatives)',
    '5-5 Solving Equations That Have 2 Steps',
    '5-6 Solving Equations That Have 2 Steps - Extra Practice',
    '5-7 Solving Equations - 2 Steps (With Negatives)',
    '5-8 Solving Equations That Have 2 Steps - Extra Practice',
    '5-9 Review & Practice Test' ] },
  { n: 6, title: 'Solving Equations, Part 5', test: true, lessons: [
    '6-1 Working With Longer Math Problems',
    '6-2 Solving Equations (Clearing Parentheses)',
    '6-3 Solving Equations (With CLT)',
    '6-4 Putting It All Together',
    '6-5 Review & Practice Test' ] },
  { n: 7, title: 'Fractions and Decimals in Equations', test: false, lessons: [
    '7-1 Review - Reducing Fractions',
    '7-2 Solving Equations - Fraction Answers',
    '7-3 Solving Equations - Decimal Answers',
    '7-4 Big Ol\' Review 1',
    '7-5 Big Ol\' Review 2' ] },
  { n: 8, title: 'Word Problems', test: true, lessons: [
    '8-1 Basic "Rate" Word Problems',
    '8-2 "Rate" Word Problems',
    '8-3 "Number" Word Problems',
    '8-4 "Consecutive Integer" Word Problems',
    '8-5 Review & Practice Test' ] },
  { n: 9, title: 'Inequalities', test: true, lessons: [
    '9-1 Intro Number Lines & Inequalities',
    '9-2 Inequality Symbols',
    '9-3 Solving Inequalities',
    '9-4 Flipping Negative Rule',
    '9-5 Graphing Inequalities',
    '9-6 Solving Inequalities - Extra Practice',
    '9-7 Inequality Word Problems',
    '9-8 Review & Practice Test' ] },
  { n: 10, title: 'Polynomials: Add and Subtract', test: true, lessons: [
    '10-1 Intro to Polynomials',
    '10-2 Adding Polynomials',
    '10-3 Subtracting Polynomials',
    '10-4 Adding & Subtracting Polynomials',
    '10-5 Review & Practice Test' ] },
  { n: 11, title: 'Polynomials: Multiply and Divide, FOIL', test: true, lessons: [
    '11-1 Introducing Exponents',
    '11-2 Multiplying Polynomials',
    '11-3 Multiplying Polynomials (Distributive Property)',
    '11-4 Mid-Chapter Review',
    '11-5 FOIL Intro',
    '11-6 FOIL (With Plus and Plus)',
    '11-7 FOIL (With Minus and Plus)',
    '11-8 FOIL (With Minus and Minus)',
    '11-9 FOIL (Sneaky FOIL)',
    '11-10 Review & Practice Test' ] },
  { n: 12, title: 'Factoring', test: true, lessons: [
    '12-1 Intro to Factoring',
    '12-2 Factoring a Trinomial',
    '12-3 Factoring a Trinomial (Even More)',
    '12-4 Factoring a Trinomial (Minus Plus)',
    '12-5 Factoring a Trinomial (Focus on the Signs)',
    '12-6 Factoring a Trinomial (2nd Sign is a Minus)',
    '12-7 Factoring a Trinomial (1st and 2nd Sign is a Minus)',
    '12-8 Factoring a Trinomial (Putting It All Together)',
    '12-9 Factoring a Binomial',
    '12-10 Review & Practice Test' ] },
  { n: 13, title: 'Review', test: false, lessons: [
    '13-1 Review of Solving (Equations)',
    '13-2 Review of Solving (Inequalities)',
    '13-3 Review of Simplifying (Add & Subtract)',
    '13-4 Review of Simplifying (FOIL)',
    '13-5 Writing Equations of Lines Part 3',
    '13-6 Review of Factoring' ] },
  { n: 14, title: 'Quadratic Equations', test: true, lessons: [
    '14-1 Squaring a Number',
    '14-2 Square Roots',
    '14-3 Intro to Quadratic Equations',
    '14-4 Solving Quadratic Equations (Square Root Method)',
    '14-5 Solving Quadratic Equations (Square Root Method Part 2)',
    '14-6 Solving Quadratic Equations (Factoring)',
    '14-7 Solving Quadratic Equations (Factoring Part 2)',
    '14-8 Learning the Quadratic Formula',
    '14-9 Solving Quadratic Equations (Quadratic Formula)',
    '14-10 Solving Quadratic Equations (Quadratic Formula Part 2)',
    '14-11 Review & Practice Test' ] },
  { n: 15, title: 'Graphing Lines', test: true, lessons: [
    '15-1 Intro to Graphing',
    '15-2 More Graphing Points',
    '15-3 Graphing Lines Part 1',
    '15-4 Graphing Lines Part 2',
    '15-5 Graphing Lines Part 3',
    '15-6 Graphing Lines Part 4',
    '15-7 Graphing Lines - Extra Practice',
    '15-8 Graphing Horizontal & Vertical Lines',
    '15-9 Review & Practice Test' ] },
  { n: 16, title: 'Writing Equations of Lines', test: false, lessons: [
    '16-1 Writing Equations of Lines From a Graph',
    '16-2 Writing Equations of Lines',
    '16-3 Writing Equations of Lines From Words',
    '16-4 Interpreting Graphs' ] }
];

/* Planned chapter calendar, Mon-Fri school days from Jan 4, 2027.
   Computed from the chapter table above (lessons + review + Test A).
   Test B retakes and missed days push everything after them by a day;
   the plan has 43 school days of slack before the Aug 27 course end. */
var DENISON_SUCCESS_ALG1_CALENDAR = [
  { n: 1, start: '2027-01-04', end: '2027-01-19', testA: '2027-01-19' },
  { n: 2, start: '2027-01-20', end: '2027-01-28', testA: '2027-01-28' },
  { n: 3, start: '2027-01-29', end: '2027-02-04', testA: '2027-02-04' },
  { n: 4, start: '2027-02-05', end: '2027-02-15', testA: '2027-02-15' },
  { n: 5, start: '2027-02-16', end: '2027-03-01', testA: '2027-03-01' },
  { n: 6, start: '2027-03-02', end: '2027-03-09', testA: '2027-03-09' },
  { n: 7, start: '2027-03-10', end: '2027-03-16', testA: null },
  { n: 8, start: '2027-03-17', end: '2027-03-24', testA: '2027-03-24' },
  { n: 9, start: '2027-03-25', end: '2027-04-06', testA: '2027-04-06' },
  { n: 10, start: '2027-04-07', end: '2027-04-14', testA: '2027-04-14' },
  { n: 11, start: '2027-04-15', end: '2027-04-29', testA: '2027-04-29' },
  { n: 12, start: '2027-04-30', end: '2027-05-14', testA: '2027-05-14' },
  { n: 13, start: '2027-05-17', end: '2027-05-24', testA: null },
  { n: 14, start: '2027-05-25', end: '2027-06-09', testA: '2027-06-09' },
  { n: 15, start: '2027-06-10', end: '2027-06-23', testA: '2027-06-23' },
  { n: 16, start: '2027-06-24', end: '2027-06-29', testA: null }
];
