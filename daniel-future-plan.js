/* Daniel's week-by-week Future plan (Dec 10, 2026, Jocelyn's order).
   STAGING ONLY. Shared by preview/index.html (daily todo list) and
   preview/daniel-dashboard.html (week-by-week view). One source of
   truth: edit the weeks here and both pages follow.

   FAS focus only. Meeting FAS also qualifies for FMS, so FMS has no
   separate track anywhere in this plan.

   Hours math (Bright Futures FAS needs 100 hours total):
   Jan-May 2027: 5 a month = 25 by end of 10th grade.
   Summer 2027: 10 a month = about 55 by end of summer.
   Sep-Dec 2027: 3 a month = about 67 by end of December.
   Jan-Mar 2028: 3 + 3 + 2 = 75 by end of 11th grade.
   Jun-Jul 2028: 10 + 10 = about 95. Last 5 land Jul 31, 2028: 100 done.
   Summers are free for training and hours (no summer classes: the
   degree plan was revised Dec 10, 2026 to empty both summers).

   Each item has one date: the day it appears on Daniel's daily todo
   list on the launch pad board. Items marked board:false are shown on
   the dashboard week view only, because the board already carries that
   day another way (Dec 14-16, 2026 are testing days with their own
   testing-day cards: practice SAT Dec 14, practice ACT Dec 15,
   review Dec 16).

   Timed SAT sittings are NOT listed here: they already live on the
   Friday test-day list (see gap-work/timed-sat/schedule.md). Neither
   are the CLEP practice runs (Wednesdays, Jan 13-Mar 31, 2027) or the
   FCLE diagnostic (Fri Jan 22, 2027). This plan holds the Future
   work only: scores, hours, college list, camp research, FFAA.

   No em dashes in any user-facing string (house rule). */

var FUTURE_PLAN_WEEKS = [
  { week: '2026-12-14', label: 'Dec 14-20, 2026', items: [
    { date: '2026-12-14', key: 'practice-sat', label: 'Practice SAT (Princeton Review, in the launch pad)', board: false },
    { date: '2026-12-15', key: 'practice-act', label: 'Practice ACT (Princeton Review, in the launch pad)', board: false },
    { date: '2026-12-16', key: 'practice-review', label: 'Review both practice tests with the tutor on', board: false }
  ]},
  { week: '2027-01-04', label: 'Jan 4-10, 2027', items: [
    { date: '2027-01-04', key: 'log-scores', label: 'Log your practice SAT and ACT scores on My Future' },
    { date: '2027-01-04', key: 'sat-p1-mon', label: 'SAT Phase 1 drill: Reading and Writing pacing, grammar first, 70 sec cap, zero blanks' },
    { date: '2027-01-05', key: 'sat-p1-tue', label: 'SAT Phase 1 drill: Math geometry block, 95 sec cap, Desmos allowed' },
    { date: '2027-01-06', key: 'first-hours', label: 'Pick one service project and log your first 2 hours' },
    { date: '2027-01-06', key: 'sat-p1-wed', label: 'SAT Phase 1 drill: Vocabulary in context and purpose/claims, 60 and 90 sec caps' },
    { date: '2027-01-07', key: 'sat-p1-thu', label: 'SAT Phase 1 drill: Math timed skills, two-pass method, 95 sec cap' }
  ]},
  { week: '2027-01-11', label: 'Jan 11-17, 2027', items: [
    { date: '2027-01-11', key: 'hours-jan', label: 'Log 3 more service hours (January total: 5)' },
    { date: '2027-01-14', key: 'college-start', label: 'Start your college list: write down 3 schools you already like and why' }
  ]},
  { week: '2027-01-18', label: 'Jan 18-24, 2027', items: [
    { date: '2027-01-19', key: 'college-research-1', label: 'Research 1 college: what would you study there if you could not play basketball?' },
    { date: '2027-01-21', key: 'college-add-1', label: 'Add 1 more school to your college list' }
  ]},
  { week: '2027-01-25', label: 'Jan 25-31, 2027', items: [
    { date: '2027-01-25', key: 'hours-jan-check', label: 'Check your hours total for January (goal: 5)' },
    { date: '2027-01-27', key: 'camp-research-elite', label: 'Find 2 elite camps. For each one fill in name, dates, cost, registration deadline, and link' }
  ]},
  { week: '2027-02-01', label: 'Feb 1-7, 2027', items: [
    { date: '2027-02-01', key: 'broken-leg-1', label: 'Run the broken leg test on your college list so far' },
    { date: '2027-02-03', key: 'camp-research-exposure', label: 'Find 1 exposure or prospect camp and fill in the details' }
  ]},
  { week: '2027-02-08', label: 'Feb 8-14, 2027', items: [
    { date: '2027-02-09', key: 'hours-feb-1', label: 'Log 3 service hours' },
    { date: '2027-02-11', key: 'college-add-2', label: 'Add 1 school to your college list and run the broken leg test on it' }
  ]},
  { week: '2027-02-15', label: 'Feb 15-21, 2027', items: [
    { date: '2027-02-15', key: 'hours-feb-2', label: 'Log 2 more service hours (February total: 5)' },
    { date: '2027-02-17', key: 'camp-dates', label: 'Check registration dates and costs for the camps you found' }
  ]},
  { week: '2027-02-22', label: 'Feb 22-28, 2027', items: [
    { date: '2027-02-25', key: 'college-top3', label: 'Pick your top 3 colleges so far and write one sentence each on why they stay on the list' }
  ]},
  { week: '2027-03-01', label: 'Mar 1-7, 2027', items: [
    { date: '2027-03-01', key: 'hours-mar', label: 'Log 5 service hours (March)' },
    { date: '2027-03-03', key: 'college-research-2', label: 'Research 1 more college and add it to your list' }
  ]},
  { week: '2027-03-08', label: 'Mar 8-14, 2027', items: [
    { date: '2027-03-10', key: 'camp-register-check', label: 'Check which camps you found are open for registration and note the deadlines' }
  ]},
  { week: '2027-03-15', label: 'Mar 15-21, 2027', items: [
    { date: '2027-03-17', key: 'college-broken-leg-2', label: 'Run the broken leg test again on your full list. Drop any school that fails it' }
  ]},
  { week: '2027-03-22', label: 'Mar 22-28, 2027', items: [
    { date: '2027-03-24', key: 'coach-log-1', label: 'Log one coach you have talked to this season' }
  ]},
  { week: '2027-03-29', label: 'Mar 29-Apr 4, 2027', items: [
    { date: '2027-03-29', key: 'hours-mar-check', label: 'Check your hours total (goal: 15 by end of March)' }
  ]},
  { week: '2027-04-05', label: 'Apr 5-11, 2027', items: [
    { date: '2027-04-05', key: 'hours-apr', label: 'Log 5 service hours (April)' },
    { date: '2027-04-07', key: 'college-top5', label: 'Narrow your college list to your top 5' }
  ]},
  { week: '2027-04-12', label: 'Apr 12-18, 2027', items: [
    { date: '2027-04-14', key: 'camp-summer-plan', label: 'Pick which camps you will attend this summer and note the registration deadlines' }
  ]},
  { week: '2027-04-19', label: 'Apr 19-25, 2027', items: [
    { date: '2027-04-21', key: 'college-why', label: 'For each of your top 5 schools, write one sentence on what you would study there' }
  ]},
  { week: '2027-04-26', label: 'Apr 26-May 2, 2027', items: [
    { date: '2027-04-26', key: 'hours-apr-check', label: 'Check your hours total (goal: 20 by end of April)' }
  ]},
  { week: '2027-05-03', label: 'May 3-9, 2027', items: [
    { date: '2027-05-03', key: 'hours-may', label: 'Log 5 service hours (May)' },
    { date: '2027-05-05', key: 'college-list-review', label: 'Review your college list with Mom and Dad' }
  ]},
  { week: '2027-05-10', label: 'May 10-16, 2027', items: [
    { date: '2027-05-12', key: 'hours-25', label: 'Check your hours total: 25 by the end of 10th grade' }
  ]},
  { week: '2027-05-17', label: 'May 17-23, 2027', items: [
    { date: '2027-05-19', key: 'summer-plan', label: 'Plan your summer: pick 2 organizations for service hours' }
  ]},
  { week: '2027-05-24', label: 'May 24-30, 2027', items: [
    { date: '2027-05-26', key: 'summer-camps-final', label: 'Confirm your summer camp registrations' }
  ]},
  { week: '2027-06-07', label: 'Jun 7-13, 2027', items: [
    { date: '2027-06-07', key: 'hours-jun', label: 'Log 10 service hours (June)' }
  ]},
  { week: '2027-06-21', label: 'Jun 21-27, 2027', items: [
    { date: '2027-06-21', key: 'camp-attend-1', label: 'After your first summer camp, log any coach you talked to' }
  ]},
  { week: '2027-07-05', label: 'Jul 5-11, 2027', items: [
    { date: '2027-07-05', key: 'hours-jul', label: 'Log 10 service hours (July)' }
  ]},
  { week: '2027-07-19', label: 'Jul 19-25, 2027', items: [
    { date: '2027-07-19', key: 'college-summer-update', label: 'Update your college list after your summer camps' }
  ]},
  { week: '2027-08-02', label: 'Aug 2-8, 2027', items: [
    { date: '2027-08-02', key: 'hours-aug', label: 'Log 10 service hours (August)' }
  ]},
  { week: '2027-08-16', label: 'Aug 16-22, 2027', items: [
    { date: '2027-08-16', key: 'hours-55', label: 'Check your hours total (goal: about 55 by end of summer)' }
  ]},
  { week: '2027-08-30', label: 'Aug 30-Sep 5, 2027', items: [
    { date: '2027-08-30', key: 'reg-11', label: 'Confirm your district home-education registration for grade 11' }
  ]},
  { week: '2027-09-06', label: 'Sep 6-12, 2027', items: [
    { date: '2027-09-07', key: 'hours-sep', label: 'Log 3 service hours (September)' }
  ]},
  { week: '2027-09-20', label: 'Sep 20-26, 2027', items: [
    { date: '2027-09-21', key: 'college-broken-leg-3', label: 'Run the broken leg test on your full list again' }
  ]},
  { week: '2027-10-04', label: 'Oct 4-10, 2027', items: [
    { date: '2027-10-04', key: 'hours-oct', label: 'Log 3 service hours (October)' },
    { date: '2027-10-06', key: 'college-top5-2', label: 'Narrow your college list to your top 5' }
  ]},
  { week: '2027-10-18', label: 'Oct 18-24, 2027', items: [
    { date: '2027-10-19', key: 'coach-email-1', label: 'Email 1 coach from a school on your list' }
  ]},
  { week: '2027-11-01', label: 'Nov 1-7, 2027', items: [
    { date: '2027-11-01', key: 'hours-nov', label: 'Log 3 service hours (November)' }
  ]},
  { week: '2027-11-15', label: 'Nov 15-21, 2027', items: [
    { date: '2027-11-16', key: 'college-visit-plan', label: 'Pick 1 school on your list to visit or take a virtual tour of' }
  ]},
  { week: '2027-12-06', label: 'Dec 6-12, 2027', items: [
    { date: '2027-12-06', key: 'hours-dec', label: 'Log 3 service hours (December)' },
    { date: '2027-12-08', key: 'hours-67', label: 'Check your hours total (goal: about 67 by end of December)' }
  ]},
  { week: '2028-01-03', label: 'Jan 3-9, 2028', items: [
    { date: '2028-01-03', key: 'hours-jan28', label: 'Log 3 service hours (January)' }
  ]},
  { week: '2028-01-17', label: 'Jan 17-23, 2028', items: [
    { date: '2028-01-18', key: 'college-list-jan', label: 'Review your college list: drop any school that no longer fits' }
  ]},
  { week: '2028-02-07', label: 'Feb 7-13, 2028', items: [
    { date: '2028-02-07', key: 'hours-feb28', label: 'Log 3 service hours (February)' }
  ]},
  { week: '2028-02-21', label: 'Feb 21-27, 2028', items: [
    { date: '2028-02-22', key: 'coach-email-2', label: 'Email 1 more coach from your list' }
  ]},
  { week: '2028-03-06', label: 'Mar 6-12, 2028', items: [
    { date: '2028-03-06', key: 'hours-mar28', label: 'Log 2 service hours (March)' },
    { date: '2028-03-08', key: 'hours-75', label: 'Check your hours total: 75 by the end of 11th grade' }
  ]},
  { week: '2028-04-03', label: 'Apr 3-9, 2028', items: [
    { date: '2028-04-03', key: 'college-final', label: 'Narrow your college list to your final schools' }
  ]},
  { week: '2028-06-05', label: 'Jun 5-11, 2028', items: [
    { date: '2028-06-05', key: 'hours-jun28', label: 'Log 10 service hours (June)' }
  ]},
  { week: '2028-06-19', label: 'Jun 19-25, 2028', items: [
    { date: '2028-06-19', key: 'camp-summer-28', label: 'After your summer camps, update your college list and log any coach you talked to' }
  ]},
  { week: '2028-07-03', label: 'Jul 3-9, 2028', items: [
    { date: '2028-07-03', key: 'hours-jul28', label: 'Log 10 service hours (July)' }
  ]},
  { week: '2028-07-17', label: 'Jul 17-23, 2028', items: [
    { date: '2028-07-17', key: 'hours-95', label: 'Check your hours total (goal: about 95)' }
  ]},
  { week: '2028-07-31', label: 'Jul 31-Aug 6, 2028', items: [
    { date: '2028-07-31', key: 'hours-100', label: 'Log your last service hours: 100 done by summer 2028. File the letterhead with the district office' }
  ]},
  { week: '2028-08-07', label: 'Aug 7-13, 2028', items: [
    { date: '2028-08-07', key: 'thresholds-check', label: 'Class-of-2029 test thresholds are published around now. Check your targets against them' }
  ]},
  { week: '2028-08-21', label: 'Aug 21-27, 2028', items: [
    { date: '2028-08-21', key: 'reg-12', label: 'Confirm your district home-education registration for grade 12' }
  ]},
  { week: '2028-09-04', label: 'Sep 4-10, 2028', items: [
    { date: '2028-09-05', key: 'ffaa-ready', label: 'Gather what you need for the FFAA (it opens Oct 1)' }
  ]},
  { week: '2028-10-02', label: 'Oct 2-8, 2028', items: [
    { date: '2028-10-02', key: 'ffaa-file', label: 'File the FFAA (it opened Oct 1). File in October' }
  ]}
];

/* Index items by date for the board. Items with board:false are left
   out here: the board already carries those days another way. */
var FUTURE_PLAN_BY_DATE = {};
FUTURE_PLAN_WEEKS.forEach(function(w){
  (w.items || []).forEach(function(it){
    if(it.board === false) return;
    if(!FUTURE_PLAN_BY_DATE[it.date]) FUTURE_PLAN_BY_DATE[it.date] = [];
    FUTURE_PLAN_BY_DATE[it.date].push({ key: it.key, label: it.label, week: w.week });
  });
});

/* Board lookup, mirroring fridayExtrasForDate / wednesdayExtrasForDate:
   returns [{ key, label }] for the date, or [] when nothing is planned.
   Daniel only (s3). Check keys are 'future:<key>' in day-checks. */
function futurePlanForDate(dateStr){
  return (FUTURE_PLAN_BY_DATE[dateStr] || []).slice();
}

/* Dashboard lookup: the week object holding the date, or null. */
function futurePlanWeekForDate(dateStr){
  for(var i = 0; i < FUTURE_PLAN_WEEKS.length; i++){
    var w = FUTURE_PLAN_WEEKS[i];
    var items = w.items || [];
    for(var j = 0; j < items.length; j++){
      if(items[j].date === dateStr) return w;
    }
    if(w.week === dateStr) return w;
  }
  return null;
}

/* Dashboard lookup: flat list of every planned item, in order. */
function futurePlanAllItems(){
  var out = [];
  FUTURE_PLAN_WEEKS.forEach(function(w){
    (w.items || []).forEach(function(it){
      out.push({ date: it.date, key: it.key, label: it.label, board: it.board !== false, week: w.week, weekLabel: w.label });
    });
  });
  return out;
}
