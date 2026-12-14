/* ===== SAT MATH DRILL ENGINE (staging snippet) =====
   Self-contained companion to sat_math_drills.js. Do NOT edit
   preview/index.html directly; see INTEGRATION.md for the exact
   anchor points (renderBoardInner, wireTestingDayLaunch pattern).

   Depends on (all already global in preview/index.html):
   - SAT_MATH_DRILLS / SAT_MATH_GRIDIN_SETS / satMathDrillForDate /
     satMathGridInSet / satMathKhanUnit (sat_math_drills.js)
   - spTutorCall(payload) — the launch pad tutor (Supabase
     spanish-tutor edge function). Same call the history/science
     worksheets use (mode 'explain'). Guarded: if the tutor is not
     loaded, the box shows the offline fallback instead of breaking.
   - esc / escAttr / firstName if present; local fallbacks below keep
     this snippet testable standalone.

   Tutor rule (same as the FAST tests, index.html ~4787): the tutor
   payload carries the question stem and the student's own typed answer
   only — NEVER the answer key. The server enforces the no-answer rule.
*/

function satmEsc(s){ return (typeof esc === 'function') ? esc(s) : String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function satmEscAttr(s){ return (typeof escAttr === 'function') ? escAttr(s) : satmEsc(s).replace(/"/g,'&quot;'); }
function satmFirstName(name){
  if(typeof firstName === 'function') return firstName(name);
  return String(name || 'Student').split(' ')[0] || 'Student';
}

/* Parse a grid-in entry: plain number, negative, decimal, or a fraction
   like 1/3. Returns a Number or NaN. */
function satmParseGridIn(raw){
  var s = String(raw || '').trim().replace(/\s+/g, '');
  if(!s) return NaN;
  if(/^-?\d+\/\d+$/.test(s)){
    var parts = s.split('/');
    var den = Number(parts[1]);
    if(!den) return NaN;
    return Number(parts[0]) / den;
  }
  if(/^-?\d*\.?\d+$/.test(s)) return Number(s);
  return NaN;
}

/* A grid-in answer is right if it matches an accepted form exactly, or
   is numerically within 0.01 of the key (covers 0.33 for 1/3, 0.625, etc.). */
function satmGridInCorrect(raw, item){
  var v = satmParseGridIn(raw);
  if(isNaN(v)) return false;
  var norm = String(raw || '').trim().replace(/\s+/g, '');
  if((item.accept || []).indexOf(norm) !== -1) return true;
  return Math.abs(v - item.answer) < 0.01;
}

function satmDoneKey(dateStr, studentId){ return 'sat-math-drill-done:' + dateStr + ':' + studentId; }
function satmIsDone(dateStr, studentId){
  try { return window.localStorage.getItem(satmDoneKey(dateStr, studentId)) === '1'; } catch(e){ return false; }
}
function satmSetDone(dateStr, studentId, done){
  try {
    if(done) window.localStorage.setItem(satmDoneKey(dateStr, studentId), '1');
    else window.localStorage.removeItem(satmDoneKey(dateStr, studentId));
  } catch(e){ /* storage unavailable: done state just does not persist */ }
}

/* Card HTML for one drill. student is the launch pad student object
   ({id, name, ...}); only id and name are used. */
function satMathDrillCardHTML(drill, student){
  var unit = satMathKhanUnit(drill.khanKey) || { label: 'SAT Math course home', url: 'https://www.khanacademy.org/test-prep/v2-sat-math' };
  var done = satmIsDone(drill.date, student.id);
  var skills = (drill.skills || []).map(function(s){ return '<li>' + satmEsc(s) + '</li>'; }).join('');
  var set = drill.gridInSet ? satMathGridInSet(drill.gridInSet) : null;
  var gridHTML = '';
  if(set){
    var items = set.items.map(function(it, i){
      return '<div style="margin-top:10px;">'
        + '<div style="font-size:14.5px;line-height:1.5;"><strong>' + (i + 1) + '.</strong> ' + satmEsc(it.q) + '</div>'
        + '<div style="display:flex;gap:8px;margin-top:6px;align-items:center;flex-wrap:wrap;">'
        + '<input type="text" inputmode="decimal" data-satm-gridin="' + i + '" placeholder="Your answer (no choices — type it in)" aria-label="Grid-in answer ' + (i + 1) + '" style="flex:1;min-width:200px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;">'
        + '<span data-satm-gridin-mark="' + i + '" style="font-size:14px;font-weight:700;"></span></div>'
        + '<div data-satm-gridin-why="' + i + '" style="font-size:13.5px;color:var(--ink-soft);margin-top:4px;"></div>'
        + '</div>';
    }).join('');
    gridHTML = '<div style="margin-top:14px;border-top:1px solid var(--line-light);padding-top:10px;">'
      + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">' + satmEsc(set.title) + '</div>'
      + '<div style="font-size:13.5px;color:var(--ink-soft);margin-top:4px;">Student-produced responses: no answer choices, no partial credit. Fractions are fine (1/3) and so are decimals (0.33).</div>'
      + items
      + '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:center;">'
      + '<button type="button" class="btn btn-primary" data-satm-check="1" style="padding:7px 14px;">Check grid-in set</button>'
      + '<span data-satm-score="" style="font-size:14px;font-weight:700;"></span></div>'
      + '</div>';
  }
  var noteHTML = drill.note ? '<div style="font-size:13.5px;color:var(--ink-soft);margin-top:8px;">' + satmEsc(drill.note) + '</div>' : '';
  var extraLink = drill.khanUrl2
    ? '<div style="margin-top:6px;"><a href="' + satmEscAttr(drill.khanUrl2) + '" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600;font-size:13px;">🔗 Time management on the SAT Math test (Khan)</a></div>' : '';
  return '<div class="card" data-satm-drill="' + satmEscAttr(drill.date) + '" style="margin-bottom:12px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">SAT Math drill · 30 minutes · Week ' + drill.week + '</div>'
    + '<div style="font-weight:700;font-size:16px;margin-top:4px;">🧮 ' + satmEsc(drill.title) + (done ? ' <span style="font-size:13px;color:var(--ink-soft);">✓ Done</span>' : '') + '</div>'
    + '<div style="font-size:14.5px;line-height:1.55;margin-top:6px;">' + satmEsc(drill.focus) + '</div>'
    + (skills ? '<ul style="margin:8px 0 0 18px;font-size:14px;line-height:1.5;">' + skills + '</ul>' : '')
    + '<div style="margin-top:10px;"><a href="' + satmEscAttr(unit.url) + '" target="_blank" rel="noopener" class="btn btn-primary" style="padding:8px 16px;text-decoration:none;display:inline-block;">Open on Khan Academy — ' + satmEsc(unit.label) + '</a></div>'
    + extraLink
    + noteHTML
    + gridHTML
    /* Tutor box: same pattern as the history/science worksheet tutor
       (index.html ~7558) and the FAST test tutor box (~5372). */
    + '<div style="margin-top:14px;border-top:1px solid var(--line-light);padding-top:10px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">Ask the tutor</div>'
    + '<div style="background:#fff;border:1.5px solid var(--amber);border-radius:10px;padding:12px 14px;margin-top:6px;">'
    + '<div style="font-size:14.5px;line-height:1.5;">Stuck on a skill or a grid-in question? Ask the tutor to explain the idea. The tutor helps you think; it will not give you the answer.</div>'
    + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><input type="text" id="satm-tutor-q" placeholder="Type your question..." style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;"><button type="button" class="btn btn-primary" data-satm-tutor-ask="1" style="padding:7px 14px;">Ask</button></div>'
    + '<div id="satm-tutor-answer" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div></div>'
    + '<div style="margin-top:12px;"><button type="button" class="btn btn-ghost" data-satm-done="1" style="padding:7px 14px;">' + (done ? 'Mark not done' : 'Mark done') + '</button></div>'
    + '</div>';
}

/* Wire one rendered drill card: grid-in checking, tutor ask, done toggle.
   container is the element holding the card (the day board). The tutor
   call mirrors the worksheet wiring (index.html ~7566-7575). */
function wireSatMathDrill(container, drill, student){
  if(!container || !drill) return;
  var card = container.querySelector('[data-satm-drill="' + drill.date + '"]');
  if(!card) return;
  var set = drill.gridInSet ? satMathGridInSet(drill.gridInSet) : null;

  var checkBtn = card.querySelector('[data-satm-check]');
  if(checkBtn && set){
    checkBtn.addEventListener('click', function(){
      var correct = 0;
      set.items.forEach(function(it, i){
        var input = card.querySelector('[data-satm-gridin="' + i + '"]');
        var mark = card.querySelector('[data-satm-gridin-mark="' + i + '"]');
        var why = card.querySelector('[data-satm-gridin-why="' + i + '"]');
        var ok = input ? satmGridInCorrect(input.value, it) : false;
        if(ok) correct++;
        if(mark){ mark.textContent = ok ? '✓ Correct' : '✗ Not yet'; mark.style.color = ok ? 'green' : '#b3261e'; }
        if(why) why.textContent = ok ? it.why : 'Not quite. Try again, or ask the tutor to explain the idea — do not just guess.';
      });
      var score = card.querySelector('[data-satm-score]');
      if(score) score.textContent = correct + ' of ' + set.items.length + ' correct' + (correct === set.items.length ? ' — grid-in set complete.' : '. Review the misses with the tutor.');
    });
  }

  /* Paste/drop blocked on the tutor input, matching the worksheet tutor. */
  var q = card.querySelector('#satm-tutor-q');
  var a = card.querySelector('#satm-tutor-answer');
  var askBtn = card.querySelector('[data-satm-tutor-ask]');
  if(q) ['paste', 'drop'].forEach(function(ev){ q.addEventListener(ev, function(e){ e.preventDefault(); }); });
  if(askBtn){
    askBtn.addEventListener('click', async function(){
      var question = q ? q.value.trim() : '';
      if(!question){ if(a) a.textContent = 'Type a question first.'; return; }
      askBtn.disabled = true;
      if(a) a.textContent = 'Asking the tutor...';
      var reading = drill.focus + ' Skills: ' + (drill.skills || []).join('; ') + '.';
      var text = '';
      try {
        if(typeof spTutorCall === 'function'){
          /* Stem + student question only. The answer key is never sent:
             for grid-ins the tutor gets the question text, not the key. */
          text = await spTutorCall({ mode: 'explain', subject: 'SAT Math', topic: drill.title, reading: reading, question: question, studentName: satmFirstName(student.name) });
        }
      } catch(e){ text = ''; }
      if(a) a.textContent = text || 'The tutor is not connected right now. Re-read the Khan lesson and try again.';
      askBtn.disabled = false;
    });
  }

  var doneBtn = card.querySelector('[data-satm-done]');
  if(doneBtn){
    doneBtn.addEventListener('click', function(){
      var nowDone = !satmIsDone(drill.date, student.id);
      satmSetDone(drill.date, student.id, nowDone);
      doneBtn.textContent = nowDone ? 'Mark not done' : 'Mark done';
    });
  }
}

/* One-call helper for the board render: returns '' when there is no drill
   for this date, or when the student is not Daniel (band 912). The
   integrator calls this from renderBoardInner() and wires the result with
   wireSatMathDrill(board, drill, student). */
function satMathDrillCardForStudent(dateStr, student){
  if(!student) return '';
  /* Daniel is the only 9–12 student; drills are his only. Band is derived
     the same way testingDayHTML does it (s.band || mm52BandForGrade(grade)),
     so the card never appears for David (35) or Dillon (68). */
  var band = student.band || '';
  if(!band && typeof mm52BandForGrade === 'function' && student.grade) band = mm52BandForGrade(student.grade);
  if(band && band !== '912') return '';
  /* Phase 1 Week 1 replaces this slot for Daniel on Jan 6, 2027
     (see SAT_PHASE1_REPLACED_SLOTS in sat-phase1-week1.js). */
  if(typeof satPhase1ReplacesSlot === 'function' && satPhase1ReplacesSlot(student.id, dateStr, 'math')) return '';
  var drill = satMathDrillForDate(dateStr);
  if(!drill) return '';
  return satMathDrillCardHTML(drill, student);
}
