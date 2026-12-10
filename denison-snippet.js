/* Denison Success Algebra 1 board card for Dillon Towns (grade 8).
   Staging only. Drop-in functions. Do NOT edit preview/index.html
   directly; see INTEGRATION.md in this folder for the exact anchor
   points.

   Depends on denison-data.js, loaded before this snippet, which defines
   DENISON_SUCCESS_ALG1_CHAPTERS, DENISON_SUCCESS_ALG1_START,
   DENISON_SUCCESS_ALG1_END and DENISON_SUCCESS_ALG1_TOTAL_DAYS.

   Reuses launch pad globals when present (esc, escAttr, firstName,
   showToast, spTutorCall, state). Every global is guarded, so this
   file also runs standalone for smoke testing (see smoke-test.html).

   What it does:
   - Shows Dillon a board card Mon-Thu from Jan 4, 2027 naming today's
     Denison lesson (or chapter test), so the switch from Teaching
     Textbooks Math 7 is visible to parent and student.
   - "Today's math" opens a modal with the day's steps and the tutor
     box. The tutor call is the same one the worksheets use
     (spTutorCall, mode 'explain', subject 'denison-math'). The
     deployed spanish-tutor edge function takes any subject string in
     explain mode (no allowlist), so no function change or deploy is
     needed. The tutor explains; it does not write the answer.
   - It does NOT change how scores are recorded. Math is still checked
     off on the board and the score is still entered through the
     existing promptMathScore flow (index.html line 6911), which writes
     recordGrade(..., { subject: 'math', label: 'Math (external
     site)', source: 'math-manual' }). The card tells Dillon and
     Jocelyn which score to enter: the Denison assignment percent on
     lesson days, the Chapter Test Form A percent on test days.

   Friday: the board's academicsHTML is empty on Friday test day
   (index.html line 3750), so this card does not render on Fridays,
   exactly like the grammar drill card. Friday math is recorded the
   same way it is today, through the Math day-check / gradebook flow;
   nothing in this workstream changes that.
*/

var DENISON_COURSE_URL = 'https://www.denisonalgebra.com/success-algebra-1-course-page';

function denisonEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function denisonEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return denisonEsc(s).replace(/"/g, '&quot;');
}
function denisonFirstName(n){
  if(typeof firstName === 'function') return firstName(n);
  return String(n || '').trim().split(/\s+/)[0] || '';
}
function denisonToast(msg){
  if(typeof showToast === 'function') showToast(msg);
}

/* Parse 'YYYY-MM-DD' as a UTC date so timezone never shifts the day. */
function denisonParseDate(dateStr){
  var p = String(dateStr || '').split('-');
  if(p.length !== 3) return null;
  var d = new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])));
  if(isNaN(d.getTime())) return null;
  return d;
}

/* School-day number: count Mon-Fri days from the Jan 4, 2027 start,
   inclusive. Returns 0 before the start, or null for a bad date.
   Missed days and Test B retakes push the real lesson a day later;
   the plan carries 43 school days of slack before Aug 27, 2027, and
   the card shows "Day N of 127 (planned)" so drift is visible. */
function denisonDayNumber(dateStr){
  var start = denisonParseDate(DENISON_SUCCESS_ALG1_START);
  var d = denisonParseDate(dateStr);
  if(!start || !d) return null;
  if(d < start) return 0;
  var n = 0;
  var cur = new Date(start.getTime());
  while(cur <= d){
    var wd = cur.getUTCDay();
    if(wd !== 0 && wd !== 6) n++;
    cur = new Date(cur.getTime() + 86400000);
  }
  return n;
}

/* Map a planned day number (1-127) to its chapter and step.
   Returns null when the data file is missing or the day is out of
   range. kind is 'lesson', 'review' or 'test'. */
function denisonLessonForDay(dayNum){
  if(typeof DENISON_SUCCESS_ALG1_CHAPTERS === 'undefined') return null;
  if(!dayNum || dayNum < 1) return null;
  var day = 1;
  for(var c = 0; c < DENISON_SUCCESS_ALG1_CHAPTERS.length; c++){
    var ch = DENISON_SUCCESS_ALG1_CHAPTERS[c];
    var span = ch.lessons.length + (ch.test ? 1 : 0);
    if(dayNum >= day && dayNum < day + span){
      var idx = dayNum - day; /* 0-based within the chapter */
      if(ch.test && idx === ch.lessons.length){
        return { chapter: ch, kind: 'test', title: 'Chapter Test Form A',
          dayNum: dayNum, dayInChapter: idx + 1, chapterDays: span };
      }
      var title = ch.lessons[idx];
      var kind = /Review & Practice Test/.test(title) ? 'review' : 'lesson';
      return { chapter: ch, kind: kind, title: title,
        dayNum: dayNum, dayInChapter: idx + 1, chapterDays: span };
    }
    day += span;
  }
  return null;
}

/* Dillon only. The card is his record that math changed. */
function denisonStudentEligible(student){
  if(!student) return false;
  return denisonFirstName(student.name) === 'Dillon';
}

/* Board card. Called from renderBoardInner next to
   satGrammarDrillCardHTML (see INTEGRATION.md). Returns '' outside
   the Jan 4 - Aug 27, 2027 window, on weekends, after the last
   planned day, or for any student who is not Dillon. */
function denisonMathCardHTML(studentId){
  if(typeof DENISON_SUCCESS_ALG1_CHAPTERS === 'undefined') return '';
  var dateStr = (typeof state !== 'undefined' && state.dateStr) ? state.dateStr : '';
  if(!dateStr) return '';
  if(dateStr < DENISON_SUCCESS_ALG1_START || dateStr > DENISON_SUCCESS_ALG1_END) return '';
  var d = denisonParseDate(dateStr);
  if(!d) return '';
  var wd = d.getUTCDay();
  if(wd === 0 || wd === 6) return '';
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var i = 0; i < state.students.length; i++){
      if(state.students[i].id === studentId){ student = state.students[i]; break; }
    }
  }
  if(!denisonStudentEligible(student)) return '';
  var dayNum = denisonDayNumber(dateStr);
  var lesson = denisonLessonForDay(dayNum);
  if(!lesson) return '';
  var kindLabel = lesson.kind === 'test' ? 'Chapter test day'
    : lesson.kind === 'review' ? 'Review day' : 'Lesson day';
  return '<div class="card" style="padding:12px 14px;">'
    + '<div class="word-badge">Math &middot; Denison Success Algebra 1</div>'
    + '<h3 style="margin:8px 0 4px;">Chapter ' + lesson.chapter.n + ': ' + denisonEsc(lesson.chapter.title) + '</h3>'
    + '<p style="color:var(--ink-soft);font-size:13.5px;margin:0 0 4px;">'
    + denisonEsc(kindLabel) + ' &middot; Day ' + lesson.dayNum + ' of ' + DENISON_SUCCESS_ALG1_TOTAL_DAYS + ' (planned)</p>'
    + '<p style="font-size:14.5px;line-height:1.5;margin:0 0 8px;"><strong>Today:</strong> ' + denisonEsc(lesson.title) + '</p>'
    + '<p style="font-size:13px;line-height:1.5;margin:0 0 10px;color:var(--ink-soft);">Math switched from Teaching Textbooks Math 7 to Denison Success Algebra 1 on Jan 4, 2027. Check off Math as usual and enter the Denison score when asked.</p>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;">'
    + '<button type="button" class="btn btn-primary" data-denison-open="1" data-denison-student="' + denisonEscAttr(studentId) + '">Today\'s math</button>'
    + '<a class="btn btn-ghost" href="' + denisonEscAttr(DENISON_COURSE_URL) + '" target="_blank" rel="noopener">Open Denison course</a>'
    + '</div></div>';
}

/* Tutor box markup. Mirrors the worksheet tutor box in
   openWorksheetModal: same input/button/answer structure, same paste
   and drop blocking on the question input (anti-cheat), same fallback
   wording. */
function denisonTutorBoxHTML(){
  return '<div style="margin-top:14px;border-top:1.5px solid var(--line-light);padding-top:10px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">Ask the tutor</div>'
    + '<div style="font-size:14.5px;line-height:1.5;margin-top:4px;">Stuck on a step? Ask the tutor to explain it. The tutor helps you think; it will not do the problem for you.</div>'
    + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">'
    + '<input type="text" id="denison-tutor-q" placeholder="Type your question..." style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;">'
    + '<button type="button" class="btn btn-primary" data-denison-tutor-ask="1">Ask</button></div>'
    + '<div id="denison-tutor-answer" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>';
}

/* Opens today's math in its own modal. Reuses the modal-overlay and
   modal classes so it looks like the worksheet overlay. */
function openDenisonMathModal(studentId){
  var dateStr = (typeof state !== 'undefined' && state.dateStr) ? state.dateStr : '';
  var dayNum = denisonDayNumber(dateStr);
  var lesson = denisonLessonForDay(dayNum);
  if(!lesson){ denisonToast('Denison math is not loaded for today yet.'); return; }
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var s = 0; s < state.students.length; s++){
      if(state.students[s].id === studentId){ student = state.students[s]; break; }
    }
  }
  var overlay = document.getElementById('denisonOverlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'denisonOverlay';
    overlay.innerHTML = '<div class="modal" style="max-width:640px;"><div id="denison-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#denison-body');
  var scoreLine = lesson.kind === 'test'
    ? 'When you check off Math today, enter your Chapter Test Form A percent. Below 80: review the chapter, then take Chapter Test Form B on the next math day and enter that score instead.'
    : 'When you check off Math today, enter your assignment percent from the Denison textbook (checked against the solutions manual).';
  var steps = lesson.kind === 'test'
    ? '<li>Do the Review &amp; Practice Test first if you have not already.</li><li>Take Chapter Test Form A from the test booklet, closed book.</li><li>Check it against the solutions manual and work out every miss.</li>'
    : '<li>Watch today\'s Denison video (10-15 minutes) and follow along in your textbook.</li><li>Do the assignment problems in your textbook.</li><li>Check your work against the solutions manual. Watch the solution video for anything you missed.</li>';
  var html = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
    + '<div><div class="word-badge">Math &middot; Denison Success Algebra 1 &middot; ' + denisonEsc(dateStr) + '</div>'
    + '<h3 style="margin:8px 0 2px;">Chapter ' + lesson.chapter.n + ': ' + denisonEsc(lesson.chapter.title) + '</h3>'
    + '<div class="sub">Day ' + lesson.dayNum + ' of ' + DENISON_SUCCESS_ALG1_TOTAL_DAYS + ' (planned)</div></div>'
    + '<button type="button" class="btn btn-ghost" data-denison-close="1">Close</button></div>'
    + '<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;"><strong>Today:</strong> ' + denisonEsc(lesson.title) + '</p>'
    + '<ol style="font-size:14.5px;line-height:1.6;margin:10px 0 0;padding-left:20px;">' + steps + '</ol>'
    + '<p style="font-size:13.5px;line-height:1.55;margin-top:12px;color:var(--ink-soft);">' + denisonEsc(scoreLine) + '</p>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">'
    + '<a class="btn btn-ghost" href="' + denisonEscAttr(DENISON_COURSE_URL) + '" target="_blank" rel="noopener">Open Denison course</a></div>'
    + denisonTutorBoxHTML();
  body.innerHTML = html;
  var closeBtn = body.querySelector('[data-denison-close]');
  if(closeBtn) closeBtn.addEventListener('click', function(){ overlay.classList.remove('open'); });
  var tq = body.querySelector('#denison-tutor-q');
  var ta = body.querySelector('[data-denison-tutor-ask]');
  var tans = body.querySelector('#denison-tutor-answer');
  if(tq) ['paste', 'drop'].forEach(function(ev){
    tq.addEventListener(ev, function(e){ e.preventDefault(); });
  });
  if(ta) ta.addEventListener('click', function(){
    var q = tq ? tq.value.trim() : '';
    if(!q){ tans.textContent = 'Type a question first.'; return; }
    ta.disabled = true;
    tans.textContent = 'Asking the tutor...';
    var reading = ('Denison Success Algebra 1, Chapter ' + lesson.chapter.n + ': ' + lesson.chapter.title + '. Today: ' + lesson.title + '. Steps: watch the video, do the textbook assignment, check against the solutions manual.').slice(0, 1800);
    if(typeof spTutorCall !== 'function'){
      tans.textContent = 'Sign in to the launch pad to ask the tutor.';
      ta.disabled = false;
      return;
    }
    Promise.resolve(spTutorCall({
      mode: 'explain',
      subject: 'denison-math',
      topic: 'Chapter ' + lesson.chapter.n + ': ' + lesson.chapter.title + ' - ' + lesson.title,
      reading: reading,
      question: q,
      studentName: student ? denisonFirstName(student.name) : 'Student'
    })).then(function(text){
      tans.textContent = text || 'The tutor is not connected for this subject yet. Re-watch the video and try again.';
      ta.disabled = false;
    }).catch(function(){
      tans.textContent = 'The tutor is not connected for this subject yet. Re-watch the video and try again.';
      ta.disabled = false;
    });
  });
  overlay.classList.add('open');
}

/* Self-wiring: one delegated listener for every Today's math button,
   including buttons rendered by denisonMathCardHTML on the board.
   No extra wiring code is needed in index.html. */
if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__denisonWired){
  window.__denisonWired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-denison-open]') : null;
    if(b) openDenisonMathModal(b.getAttribute('data-denison-student'));
  });
}
