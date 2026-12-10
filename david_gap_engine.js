/* David Towns — gap-closing engine snippet for preview/index.html (staging).
   Drop-in functions. Do NOT edit preview/index.html directly; see
   INTEGRATION.md in this folder for the exact anchor points.

   Three parts, all for David (grade 5, band 35):
   1. Morphology — 24 word-parts sessions, Tue + Thu, Jan 5 - Mar 25, 2027
      (data: david_morphology_sets.js, DAVID_MORPHOLOGY_SETS).
   2. Nature of Science drill — 12 weekly drills, Wednesdays,
      Jan 6 - Mar 24, 2027 (data: david_nos_drills.js, DAVID_NOS_DRILLS).
   3. Weekly math score recording — Friday card + entry modal for
      Teaching Textbooks Math 5 (see MATH 5 note below). Reuses the
      existing math-manual gradebook pattern exactly
      (recordGrade, source 'math-manual').

   MATH 5 NOTE (decided by Jocelyn, Dec 10, 2026): David starts TT
   Math 5 on Mon Jan 4, 2027. Math 4 stops at Lesson 74 of 119
   (overall average 91%; Lessons 1-7 and 22-28 skipped on purpose;
   Lessons 75-119 will not be completed). The Khan Grade 5 supplement
   and the Math 5 placement test are moot — he is starting Math 5
   itself, so neither was built. The Math subject slot in the launch
   pad is course-agnostic ("Math", score "from the math site" — there
   is no "Math 4" string anywhere in index.html), so no subject-list
   change is needed: Math 5 takes the same Mon-Thu slot Math 4 had.
   Friday entries from Jan 4 are labeled "TT Math 5 · Lesson N".
   The Dec 10 Math 4 entries (Nov 30 - Dec 9, label "Math (external
   site)") are never touched: the Friday modal is read-only for any
   date that already has an entry.

   Depends on the two data files above, loaded before this snippet.
   Reuses launch pad globals when present (esc, escAttr, firstName,
   showToast, spTutorCall, storageGet, storageSet, recordGrade,
   state). Every global is guarded, so this file also runs standalone
   for smoke testing (see smoke-test.html).

   Tutor: every drill wires the same tutor call the worksheets use:
   spTutorCall({ mode:'explain', subject, topic, reading, question,
   studentName }). The deployed spanish-tutor edge function takes any
   subject string in explain mode (no allowlist), so no function
   change or deploy is needed. The payload carries the teaching line /
   scenario and the question only — never the answer key (same rule as
   the FAST tests). If the tutor is unavailable the box shows the same
   fallback the worksheets show. Paste/drop are blocked on the tutor
   input (anti-cheat).
*/

var DAVID_GAP_MATH5_START = '2027-01-04'; // first day of TT Math 5
var DAVID_GAP_FRIDAY_CARD_START = '2027-01-08'; // first Friday card (Jan 8, 2027)

function dvgEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function dvgEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return dvgEsc(s).replace(/"/g, '&quot;');
}
function dvgFirstName(n){
  if(typeof firstName === 'function') return firstName(n);
  return String(n || '').trim().split(/\s+/)[0] || '';
}
function dvgToast(msg){
  if(typeof showToast === 'function') showToast(msg);
}
function dvgParseYMD(s){
  var p = String(s || '').split('-');
  return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1, 12);
}
function dvgToISO(d){
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
}
function dvgAddDays(iso, n){
  var d = dvgParseYMD(iso);
  d.setDate(d.getDate() + n);
  return dvgToISO(d);
}
function dvgWeekday(iso){ return dvgParseYMD(iso).getDay(); } // 0 Sun .. 6 Sat

/* David only: grade 5. Grades arrive as '5th' (default students) or 5. */
function dvgStudentIsDavid(student){
  if(!student) return false;
  var g = parseInt(String(student.grade || ''), 10);
  if(!isNaN(g)) return g === 5;
  if(typeof mm52BandForGrade === 'function'){
    try { return mm52BandForGrade(student.grade) === '35' && String(student.grade).indexOf('5') !== -1; } catch(e){ return false; }
  }
  return false;
}

function dvgMorphologyForDate(dateStr){
  if(typeof DAVID_MORPHOLOGY_SETS === 'undefined') return null;
  for(var i = 0; i < DAVID_MORPHOLOGY_SETS.length; i++){
    if(DAVID_MORPHOLOGY_SETS[i].date === dateStr) return DAVID_MORPHOLOGY_SETS[i];
  }
  return null;
}
function dvgNosForDate(dateStr){
  if(typeof DAVID_NOS_DRILLS === 'undefined') return null;
  for(var i = 0; i < DAVID_NOS_DRILLS.length; i++){
    if(DAVID_NOS_DRILLS[i].date === dateStr) return DAVID_NOS_DRILLS[i];
  }
  return null;
}
/* One-call lookup for the integration snippet. Returns
   { morphology: set|null, nos: drill|null } for the date. */
function davidGapForDate(dateStr){
  return { morphology: dvgMorphologyForDate(dateStr), nos: dvgNosForDate(dateStr) };
}

/* ---- done-state (device-first, same pattern as the SAT Math drills) ---- */
function dvgDoneKey(kind, dateStr, studentId){
  return 'david-gap-done:' + kind + ':' + dateStr + ':' + studentId;
}
function dvgIsDone(kind, dateStr, studentId){
  try {
    if(typeof localStorage !== 'undefined') return localStorage.getItem(dvgDoneKey(kind, dateStr, studentId)) === '1';
  } catch(e){}
  return false;
}
function dvgSetDone(kind, dateStr, studentId){
  try {
    if(typeof localStorage !== 'undefined') localStorage.setItem(dvgDoneKey(kind, dateStr, studentId), '1');
  } catch(e){}
}

/* ---- drill cards (Tue/Thu morphology, Wed Nature of Science) ---- */
function dvgDrillCardHTML(kind, drill, studentId){
  var isMorph = kind === 'morphology';
  var badge = isMorph ? 'Word Parts · 5 min' : 'Nature of Science · 10 min';
  var done = dvgIsDone(kind, drill.date, studentId || 'david');
  var sub = isMorph
    ? ('Part: ' + drill.part + ' (' + drill.kind + ') — means ' + drill.meaning + '. From this week’s word: ' + drill.weekWord + '.')
    : ('Skill: ' + drill.skill + '.');
  return '<div class="card" style="padding:12px 14px;margin-top:12px;" data-dvg-card="' + dvgEscAttr(kind) + '">'
    + '<div class="word-badge">' + dvgEsc(badge) + (done ? ' · Done ✓' : '') + '</div>'
    + '<h3 style="margin:8px 0 4px;">' + dvgEsc(drill.title) + '</h3>'
    + '<p style="color:var(--ink-soft);font-size:13.5px;margin:0 0 8px;">' + dvgEsc(sub) + '</p>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;">'
    + '<button type="button" class="btn btn-primary" data-dvg-open="' + dvgEscAttr(kind) + ':' + dvgEscAttr(drill.id) + '" data-dvg-student="' + dvgEscAttr(studentId || '') + '">'
    + (done ? 'Review drill' : 'Start drill') + '</button>'
    + '</div></div>';
}
/* Board card for today. Returns '' when there is no drill today or the
   student is not David (grade 5). Called from the integration snippet
   in renderBoardInner; the snippet inserts the returned HTML into the
   Q2 section. */
function davidGapCardHTML(student){
  if(!dvgStudentIsDavid(student)) return '';
  var dateStr = '';
  if(typeof state !== 'undefined' && state.dateStr) dateStr = state.dateStr;
  else if(typeof state !== 'undefined' && state.schoolDate && typeof toDateStr === 'function') dateStr = toDateStr(state.schoolDate);
  if(!dateStr) return '';
  var morph = dvgMorphologyForDate(dateStr);
  var nos = dvgNosForDate(dateStr);
  var html = '';
  if(morph) html += dvgDrillCardHTML('morphology', morph, student.id);
  if(nos) html += dvgDrillCardHTML('nos', nos, student.id);
  return html;
}

/* ---- drill modal (shared by morphology and NOS) ---- */
function dvgTutorBoxHTML(kind){
  var hint = kind === 'morphology'
    ? 'Stuck on a word part? Ask the tutor to explain the part. The tutor helps you think; it will not give you the answer.'
    : 'Stuck on the experiment? Ask the tutor to explain the skill. The tutor helps you think; it will not give you the answer.';
  return '<div style="margin-top:14px;border-top:1.5px solid var(--line-light);padding-top:10px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">Ask the tutor</div>'
    + '<div style="font-size:14.5px;line-height:1.5;margin-top:4px;">' + dvgEsc(hint) + '</div>'
    + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">'
    + '<input type="text" id="dvg-tutor-q" placeholder="Type your question..." style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;">'
    + '<button type="button" class="btn btn-primary" data-dvg-tutor-ask="1">Ask</button></div>'
    + '<div id="dvg-tutor-answer" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>';
}
function dvgScoreLine(drill, saved){
  var correct = 0, answered = 0;
  drill.items.forEach(function(item, idx){
    if(saved && saved['q' + idx] != null){
      answered++;
      if(Number(saved['q' + idx]) === item.answer) correct++;
    }
  });
  if(!answered) return 'Answer each question to see your score. ' + drill.items.length + ' questions.';
  return 'Score: ' + correct + ' of ' + drill.items.length + ' correct.';
}
function dvgRenderItems(drill, saved){
  var letters = ['A', 'B', 'C', 'D'];
  var html = '';
  drill.items.forEach(function(item, idx){
    var picked = saved && saved['q' + idx] != null ? Number(saved['q' + idx]) : null;
    html += '<div style="margin-top:14px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
      + '<div style="font-size:13px;color:var(--ink-soft);">Question ' + (idx + 1) + ' of ' + drill.items.length + '</div>'
      + '<p style="font-size:15px;line-height:1.6;margin:8px 0;">' + dvgEsc(item.q) + '</p>';
    item.choices.forEach(function(choice, cIdx){
      var cls = 'btn btn-ghost';
      var mark = '';
      if(picked != null){
        if(cIdx === item.answer){ cls = 'btn btn-primary'; mark = ' ✓'; }
        else if(cIdx === picked){ mark = ' ✗'; }
      }
      html += '<button type="button" class="' + cls + '" data-dvg-choice="' + idx + ':' + cIdx + '" style="display:block;width:100%;text-align:left;margin-top:6px;white-space:normal;"'
        + (picked != null ? ' disabled' : '') + '>'
        + letters[cIdx] + '. ' + dvgEsc(choice) + mark + '</button>';
    });
    if(picked != null){
      html += '<div style="font-size:13.5px;line-height:1.55;margin-top:8px;">'
        + (picked === item.answer ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> The answer is ' + letters[item.answer] + '. ')
        + dvgEsc(item.why) + '</div>';
    }
    html += '</div>';
  });
  return html;
}
function dvgFindDrill(kind, drillId){
  var list = kind === 'morphology'
    ? (typeof DAVID_MORPHOLOGY_SETS !== 'undefined' ? DAVID_MORPHOLOGY_SETS : [])
    : (typeof DAVID_NOS_DRILLS !== 'undefined' ? DAVID_NOS_DRILLS : []);
  for(var i = 0; i < list.length; i++){
    if(list[i].id === drillId) return list[i];
  }
  return null;
}
function openDavidGapDrill(kind, drillId, studentId){
  var drill = dvgFindDrill(kind, drillId);
  if(!drill){ dvgToast('This drill is not loaded yet.'); return; }
  var isMorph = kind === 'morphology';
  var overlay = document.getElementById('davidGapOverlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'davidGapOverlay';
    overlay.innerHTML = '<div class="modal" style="max-width:640px;"><div id="dvg-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#dvg-body');
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var s = 0; s < state.students.length; s++){
      if(state.students[s].id === studentId){ student = state.students[s]; break; }
    }
  }
  var key = 'david-gap-answers:' + kind + ':' + drill.date + ':' + (studentId || 'david');
  var badge = isMorph ? 'Word Parts · 5 min' : 'Nature of Science · 10 min';
  var intro = isMorph
    ? ('<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;"><strong>The part:</strong> ' + dvgEsc(drill.part) + ' means ' + dvgEsc(drill.meaning) + '.</p>'
      + '<p style="font-size:14.5px;line-height:1.55;margin:8px 0 0;">' + dvgEsc(drill.teach) + '</p>'
      + '<p style="font-size:13.5px;color:var(--ink-soft);margin:8px 0 0;">Words with this part: ' + dvgEsc(drill.examples.join(', ')) + '.</p>')
    : ('<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;"><strong>The experiment:</strong> ' + dvgEsc(drill.scenario) + '</p>');
  function draw(saved){
    var html = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">' + dvgEsc(badge) + ' &middot; ' + dvgEsc(drill.date) + '</div>'
      + '<h3 style="margin:8px 0 2px;">' + dvgEsc(drill.title) + '</h3>'
      + '<div class="sub">' + dvgEsc(isMorph ? ('From this week’s word: ' + drill.weekWord) : ('Skill: ' + drill.skill)) + '</div></div>'
      + '<button type="button" class="btn btn-ghost" data-dvg-close="1">Close</button></div>'
      + intro
      + '<div class="sub" id="dvg-score" style="margin-top:10px;">' + dvgEsc(dvgScoreLine(drill, saved)) + '</div>'
      + '<div id="dvg-items">' + dvgRenderItems(drill, saved) + '</div>'
      + dvgTutorBoxHTML(kind);
    body.innerHTML = html;
    var closeBtn = body.querySelector('[data-dvg-close]');
    if(closeBtn) closeBtn.addEventListener('click', function(){ overlay.classList.remove('open'); });
    body.querySelectorAll('[data-dvg-choice]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-dvg-choice').split(':');
        var qIdx = Number(parts[0]), cIdx = Number(parts[1]);
        var next = {};
        if(saved) for(var k in saved) next[k] = saved[k];
        next['q' + qIdx] = cIdx;
        if(typeof storageSet === 'function'){
          try { storageSet(key, next); } catch(e){}
        }
        var allAnswered = drill.items.every(function(it, i){ return next['q' + i] != null; });
        if(allAnswered) dvgSetDone(kind, drill.date, studentId || 'david');
        draw(next);
      });
    });
    var tq = body.querySelector('#dvg-tutor-q');
    var ta = body.querySelector('[data-dvg-tutor-ask]');
    var tans = body.querySelector('#dvg-tutor-answer');
    if(tq) ['paste', 'drop'].forEach(function(ev){
      tq.addEventListener(ev, function(e){ e.preventDefault(); });
    });
    if(ta) ta.addEventListener('click', function(){
      var q = tq ? tq.value.trim() : '';
      if(!q){ tans.textContent = 'Type a question first.'; return; }
      ta.disabled = true;
      tans.textContent = 'Asking the tutor...';
      var reading = ((isMorph ? drill.teach : drill.scenario) + ' ' + drill.items[0].q).replace(/\s+/g, ' ').slice(0, 1800);
      if(typeof spTutorCall !== 'function'){
        tans.textContent = 'Sign in to the launch pad to ask the tutor.';
        ta.disabled = false;
        return;
      }
      Promise.resolve(spTutorCall({
        mode: 'explain',
        subject: isMorph ? 'Word Parts' : 'Nature of Science',
        topic: drill.tutorTopic,
        reading: reading,
        question: q,
        studentName: student ? dvgFirstName(student.name) : 'Student'
      })).then(function(text){
        tans.textContent = text || 'The tutor is not connected for this subject yet. Re-read the teaching line and try again.';
        ta.disabled = false;
      }).catch(function(){
        tans.textContent = 'The tutor is not connected for this subject yet. Re-read the teaching line and try again.';
        ta.disabled = false;
      });
    });
  }
  if(typeof storageGet === 'function'){
    Promise.resolve().then(function(){ return storageGet(key); }).then(function(saved){
      draw(saved || null);
    }).catch(function(){ draw(null); });
  } else {
    draw(null);
  }
  overlay.classList.add('open');
}

/* ---- weekly math score recording (Fridays, TT Math 5) ----
   The daily flow already exists: checking Math off Mon-Thu calls
   promptMathScore, which records a math-manual entry for that day.
   The Dec 10 blind spot happened because "Skip score" was used 7
   days in a row. This Friday card is the catch-net: every Friday it
   lists Mon-Thu of the current week and shows which days have a
   math-manual entry and which do not, with an Enter button per
   missing day. The modal records lesson + score through the SAME
   recordGrade call the existing openMathScoreModal uses
   (source 'math-manual', subject 'math'), so averages and the
   gradebook tab need no changes. Past entries are never changed:
   a date that already has an entry opens read-only. */
function dvgMathCourseForDate(dateStr){
  return dateStr >= DAVID_GAP_MATH5_START ? 'TT Math 5' : 'TT Math 4';
}
function dvgMathEntriesFor(studentId){
  if(typeof state !== 'undefined' && state.gradebook && state.gradebook[studentId] && state.gradebook[studentId].entries){
    return state.gradebook[studentId].entries;
  }
  return null;
}
function dvgMathEntryFor(entries, dateStr){
  if(!entries) return null;
  return entries[dateStr + '|math|math-manual'] || null;
}
/* Next Math 5 lesson number: highest "TT Math 5 · Lesson N" label in
   this student's math-manual entries, plus one. Only Math 5 labels
   count — Math 4 stopped at Lesson 74 and must not leak into the
   Math 5 sequence. Returns null when no Math 5 lesson is recorded
   yet (first week: the modal shows "e.g. 1"). */
function dvgNextMath5Lesson(studentId){
  var entries = dvgMathEntriesFor(studentId);
  if(!entries) return null;
  var max = 0;
  Object.keys(entries).forEach(function(k){
    var en = entries[k] || {};
    if(en.source !== 'math-manual' || en.subject !== 'math') return;
    var m = /Math 5 · Lesson (\d+)/.exec(en.label || '');
    if(m) max = Math.max(max, parseInt(m[1], 10));
  });
  return max > 0 ? max + 1 : null;
}
function dvgWeekdayShort(iso){
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dvgWeekday(iso)];
}
function dvgMathFridayCardHTML(student){
  if(!dvgStudentIsDavid(student)) return '';
  var dateStr = (typeof state !== 'undefined' && state.dateStr) ? state.dateStr : '';
  if(!dateStr || dvgWeekday(dateStr) !== 5) return ''; // Fridays only
  if(dateStr < DAVID_GAP_FRIDAY_CARD_START) return ''; // first card Fri Jan 8, 2027
  var course = dvgMathCourseForDate(dateStr);
  var entries = dvgMathEntriesFor(student.id);
  var monday = dvgAddDays(dateStr, -4);
  var rows = '';
  var missing = 0;
  for(var i = 0; i < 4; i++){
    var d = dvgAddDays(monday, i);
    var en = dvgMathEntryFor(entries, d);
    if(en){
      var lessonBit = en.label && /Lesson \d+/.test(en.label) ? ' · ' + dvgEsc(en.label.replace(/^TT Math \d+ · /, '')) : '';
      rows += '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line-light);">'
        + '<span style="font-size:14px;">' + dvgEsc(dvgWeekdayShort(d)) + ' ' + dvgEsc(d) + '</span>'
        + '<span style="font-size:14px;">Recorded: ' + dvgEsc(String(en.pct)) + '%' + lessonBit + ' ✓</span></div>';
    } else {
      missing++;
      rows += '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line-light);">'
        + '<span style="font-size:14px;">' + dvgEsc(dvgWeekdayShort(d)) + ' ' + dvgEsc(d) + '</span>'
        + '<span style="font-size:14px;color:var(--ink-soft);">Not recorded yet <button type="button" class="btn btn-primary" data-dvg-math-enter="' + dvgEscAttr(d) + '" data-dvg-student="' + dvgEscAttr(student.id) + '" style="padding:4px 10px;margin-left:6px;">Enter score</button></span></div>';
    }
  }
  var head = missing === 0
    ? 'All four math scores are recorded for this week.'
    : (missing + (missing === 1 ? ' math day is' : ' math days are') + ' still missing a score for this week.');
  return '<div class="card" style="padding:12px 14px;margin-top:12px;" data-dvg-card="math-friday">'
    + '<div class="word-badge">Math Scores · ' + dvgEsc(course) + ' · Friday check</div>'
    + '<h3 style="margin:8px 0 4px;">This week’s math scores</h3>'
    + '<p style="color:var(--ink-soft);font-size:13.5px;margin:0 0 4px;">' + dvgEsc(head) + ' Scores come from Teaching Textbooks, one per math day. Anything already recorded is shown as-is and cannot be changed here.</p>'
    + rows + '</div>';
}
/* Friday math entry modal. Opens read-only when the date already has
   an entry (past entries are never changed here; edits belong to the
   gradebook override modal). Otherwise collects the TT lesson number
   and the score and saves via recordGrade, source 'math-manual'. */
async function openDavidMathScoreModal(studentId, dateStr){
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var s = 0; s < state.students.length; s++){
      if(state.students[s].id === studentId){ student = state.students[s]; break; }
    }
  }
  var course = dvgMathCourseForDate(dateStr);
  var existing = null;
  try {
    var entries = dvgMathEntriesFor(studentId);
    if(entries) existing = dvgMathEntryFor(entries, dateStr);
    if(!existing && typeof loadGradebook === 'function'){
      var gb = await loadGradebook(studentId);
      if(gb && gb.entries) existing = dvgMathEntryFor(gb.entries, dateStr);
    }
  } catch(e){}
  var overlay = document.createElement('div');
  overlay.className = 'modal-overlay open';
  overlay.id = 'davidMathOverlay';
  if(existing){
    overlay.innerHTML = '<div class="modal" style="max-width:420px;">'
      + '<h3 style="margin-top:0;">Math score — already recorded</h3>'
      + '<p style="font-size:13.5px;line-height:1.55;color:var(--ink-soft);">' + dvgEsc(dvgFirstName(student ? student.name : '')) + ' · ' + dvgEsc(dvgWeekdayShort(dateStr)) + ' ' + dvgEsc(dateStr) + '</p>'
      + '<p style="font-size:15px;line-height:1.55;">Recorded: <strong>' + dvgEsc(String(existing.pct)) + '%</strong>' + (existing.label ? ' · ' + dvgEsc(existing.label) : '') + '</p>'
      + '<p style="font-size:13.5px;color:var(--ink-soft);">Past entries are not changed here. To fix a score, use Edit grade in the gradebook.</p>'
      + '<div style="display:flex;gap:8px;margin-top:14px;"><button type="button" class="btn btn-primary" data-dvg-math-close="1">Close</button></div></div>';
    document.body.appendChild(overlay);
    overlay.querySelector('[data-dvg-math-close]').addEventListener('click', function(){ overlay.remove(); });
    return;
  }
  var nextLesson = dvgNextMath5Lesson(studentId);
  var lessonHint = nextLesson ? ('Next lesson is probably ' + nextLesson + '.') : 'First Math 5 lessons start at Lesson 1.';
  overlay.innerHTML = '<div class="modal" style="max-width:420px;">'
    + '<h3 style="margin-top:0;">Math score</h3>'
    + '<p style="font-size:13.5px;line-height:1.55;color:var(--ink-soft);">Enter ' + dvgEsc(dvgFirstName(student ? student.name : '')) + '’s ' + dvgEsc(course) + ' lesson and score for ' + dvgEsc(dvgWeekdayShort(dateStr)) + ' ' + dvgEsc(dateStr) + ' from Teaching Textbooks. ' + dvgEsc(lessonHint) + '</p>'
    + '<label>Lesson number</label>'
    + '<input type="number" id="dvgMathLesson" min="1" max="200" step="1" inputmode="numeric" placeholder="e.g. ' + (nextLesson || 1) + '" value="' + (nextLesson || '') + '" style="width:100%;padding:10px;border:1.5px solid var(--line-light);border-radius:8px;font-family:\'Oswald\',sans-serif;font-size:16px;">'
    + '<label>Score (percent)</label>'
    + '<input type="number" id="dvgMathScore" min="0" max="100" step="1" inputmode="numeric" placeholder="0–100" style="width:100%;padding:10px;border:1.5px solid var(--line-light);border-radius:8px;font-family:\'Oswald\',sans-serif;font-size:16px;">'
    + '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;">'
    + '<button type="button" class="btn btn-primary" data-dvg-math-save="1">Save score</button>'
    + '<button type="button" class="btn btn-ghost" data-dvg-math-close="1">Cancel</button>'
    + '</div></div>';
  document.body.appendChild(overlay);
  overlay.querySelector('[data-dvg-math-close]').addEventListener('click', function(){ overlay.remove(); });
  overlay.querySelector('[data-dvg-math-save]').addEventListener('click', async function(){
    var lesson = parseInt(overlay.querySelector('#dvgMathLesson').value, 10);
    var v = parseFloat(overlay.querySelector('#dvgMathScore').value);
    if(isNaN(v)){ dvgToast('Enter a score from 0 to 100.'); return; }
    if(typeof recordGrade !== 'function'){ dvgToast('The gradebook is not loaded yet.'); return; }
    var label = isNaN(lesson) ? (course + ' (external site)') : (course + ' · Lesson ' + lesson);
    await recordGrade(studentId, { date: dateStr, subject: 'math', label: label, pct: Math.max(0, Math.min(100, Math.round(v))), source: 'math-manual' });
    overlay.remove();
    dvgToast('Math score saved.');
    try { if(typeof renderBoardInner === 'function') await renderBoardInner(); } catch(e){}
  });
}

/* Self-wiring: one delegated listener for every Start drill button and
   every Friday "Enter score" button, including buttons rendered by
   davidGapCardHTML / dvgMathFridayCardHTML on the board. No extra
   wiring code is needed in index.html. */
if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__dvgWired){
  window.__dvgWired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-dvg-open]') : null;
    if(b){
      var parts = b.getAttribute('data-dvg-open').split(':');
      openDavidGapDrill(parts[0], parts[1], b.getAttribute('data-dvg-student'));
      return;
    }
    var m = (e.target && e.target.closest) ? e.target.closest('[data-dvg-math-enter]') : null;
    if(m) openDavidMathScoreModal(m.getAttribute('data-dvg-student'), m.getAttribute('data-dvg-math-enter'));
  });
}
