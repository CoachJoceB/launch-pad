/* SAT Grammar Drills engine snippet for preview/index.html (staging).
   Drop-in functions. Do NOT edit preview/index.html directly; see
   INTEGRATION.md in this folder for the exact anchor points.

   Depends on the data file sat_grammar_drills_912.js, loaded before this
   snippet, which defines SAT_GRAMMAR_DRILLS_912.

   Reuses launch pad globals when present (esc, escAttr, firstName,
   showToast, spTutorCall, storageGet, storageSet, state). Every global
   is guarded, so this file also runs standalone for smoke testing
   (see sat-grammar-engine.html).

   Tutor: every drill wires the same tutor call the worksheets use:
   spTutorCall({ mode:'explain', subject:'sat-grammar', topic, reading,
   question, studentName }). The deployed spanish-tutor edge function
   takes any subject string in explain mode (no allowlist), so no
   function change or deploy is needed. If the tutor is unavailable
   the box shows the same fallback the worksheets show.
*/

function satGrEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function satGrEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return satGrEsc(s).replace(/"/g, '&quot;');
}
function satGrFirstName(n){
  if(typeof firstName === 'function') return firstName(n);
  return String(n || '').trim().split(/\s+/)[0] || '';
}
function satGrToast(msg){
  if(typeof showToast === 'function') showToast(msg);
}

function satGrammarDrillForDate(dateStr){
  if(typeof SAT_GRAMMAR_DRILLS_912 === 'undefined') return null;
  for(var i = 0; i < SAT_GRAMMAR_DRILLS_912.length; i++){
    if(SAT_GRAMMAR_DRILLS_912[i].date === dateStr) return SAT_GRAMMAR_DRILLS_912[i];
  }
  return null;
}

function satGrammarScoreKey(dateStr, studentId){
  return 'sat-grammar-answers:' + dateStr + ':' + studentId;
}

/* Band gate: drills are for the 9-12 band only (Daniel, grade 10). */
function satGrammarStudentEligible(student){
  if(!student) return false;
  var band = student.band || '';
  if(!band && typeof mm52BandForGrade === 'function'){
    try { band = mm52BandForGrade(student.grade) || ''; } catch(e){ band = ''; }
  }
  if(band) return band === '912';
  var g = Number(student.grade);
  return !isNaN(g) && g >= 9 && g <= 12;
}

/* Board card for Tue/Thu. Called from buildLessonCardHTML (see
   INTEGRATION.md). Returns '' when there is no drill today or the
   student is not in the 9-12 band. */
function satGrammarDrillCardHTML(studentId){
  var dateStr = (typeof state !== 'undefined' && state.dateStr) ? state.dateStr : '';
  var drill = satGrammarDrillForDate(dateStr);
  if(!drill) return '';
  /* Phase 1 Week 1 replaces this slot for Daniel on Jan 5 and 7, 2027
     (see SAT_PHASE1_REPLACED_SLOTS in sat-phase1-week1.js). */
  if(typeof satPhase1ReplacesSlot === 'function' && satPhase1ReplacesSlot(studentId, dateStr, 'grammar')) return '';
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var i = 0; i < state.students.length; i++){
      if(state.students[i].id === studentId){ student = state.students[i]; break; }
    }
  }
  if(!satGrammarStudentEligible(student)) return '';
  return '<div class="card" style="padding:12px 14px;">'
    + '<div class="word-badge">SAT Grammar Drill &middot; ' + satGrEsc(drill.minutes) + ' min</div>'
    + '<h3 style="margin:8px 0 4px;">' + satGrEsc(drill.title) + '</h3>'
    + '<p style="color:var(--ink-soft);font-size:13.5px;margin:0 0 8px;">'
    + satGrEsc(drill.domain) + ' &middot; ' + satGrEsc(drill.skill) + '</p>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:0 0 10px;">' + satGrEsc(drill.rule) + '</p>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;">'
    + '<button type="button" class="btn btn-primary" data-sat-gr-open="' + satGrEscAttr(drill.id) + '" data-sat-gr-student="' + satGrEscAttr(studentId) + '">Start drill</button>'
    + '<a class="btn btn-ghost" href="' + satGrEscAttr(drill.khan.url) + '" target="_blank" rel="noopener">Khan lesson</a>'
    + '</div></div>';
}

/* Tutor box markup. Mirrors the worksheet tutor box in
   openWorksheetModal: same input/button/answer ids pattern, same
   paste and drop blocking (anti-cheat), same fallback wording. */
function satGrammarTutorBoxHTML(drill){
  return '<div style="margin-top:14px;border-top:1.5px solid var(--line-light);padding-top:10px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">Ask the tutor</div>'
    + '<div style="font-size:14.5px;line-height:1.5;margin-top:4px;">Stuck on a question? Ask the tutor to explain the rule. The tutor helps you think; it will not give you the answer.</div>'
    + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">'
    + '<input type="text" id="sat-gr-tutor-q" placeholder="Type your question..." style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;">'
    + '<button type="button" class="btn btn-primary" data-sat-gr-tutor-ask="1">Ask</button></div>'
    + '<div id="sat-gr-tutor-answer" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>';
}

function satGrammarRenderItems(drill, saved){
  var letters = ['A', 'B', 'C', 'D'];
  var html = '';
  drill.items.forEach(function(item, idx){
    var picked = saved && saved['q' + idx] != null ? Number(saved['q' + idx]) : null;
    var passage = satGrEsc(item.passage).replace(/_____/g, '<span style="border-bottom:2px solid var(--orange);padding:0 14px;">&nbsp;</span>');
    html += '<div class="sat-gr-item" data-sat-gr-item="' + idx + '" style="margin-top:14px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
      + '<div style="font-size:13px;color:var(--ink-soft);">Question ' + (idx + 1) + ' of ' + drill.items.length + '</div>'
      + '<p style="font-size:15px;line-height:1.6;margin:8px 0 4px;">' + passage + '</p>'
      + '<p style="font-size:13.5px;color:var(--ink-soft);margin:0 0 8px;">' + satGrEsc(item.stem) + '</p>';
    item.choices.forEach(function(choice, cIdx){
      var cls = 'btn btn-ghost';
      var mark = '';
      if(picked != null){
        if(cIdx === item.answer){ cls = 'btn btn-primary'; mark = ' &#10003;'; }
        else if(cIdx === picked){ mark = ' &#10007;'; }
      }
      html += '<button type="button" class="' + cls + '" data-sat-gr-choice="' + idx + ':' + cIdx + '" style="display:block;width:100%;text-align:left;margin-top:6px;white-space:normal;"'
        + (picked != null ? ' disabled' : '') + '>'
        + letters[cIdx] + '. ' + satGrEsc(choice) + mark + '</button>';
    });
    if(picked != null){
      html += '<div style="font-size:13.5px;line-height:1.55;margin-top:8px;">'
        + (picked === item.answer ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> The answer is ' + letters[item.answer] + '. ')
        + satGrEsc(item.why) + '</div>';
    }
    html += '</div>';
  });
  return html;
}

function satGrammarScoreLine(drill, saved){
  var correct = 0, answered = 0;
  drill.items.forEach(function(item, idx){
    if(saved && saved['q' + idx] != null){
      answered++;
      if(Number(saved['q' + idx]) === item.answer) correct++;
    }
  });
  if(!answered) return 'Answer each question to see your score. 4 questions, about ' + drill.minutes + ' minutes.';
  return 'Score: ' + correct + ' of ' + drill.items.length + ' correct.';
}

/* Opens a drill in its own modal. Reuses the modal-overlay and modal
   classes so it looks like the worksheet overlay. */
function openSatGrammarDrill(drillId, studentId){
  var drill = null;
  if(typeof SAT_GRAMMAR_DRILLS_912 !== 'undefined'){
    for(var i = 0; i < SAT_GRAMMAR_DRILLS_912.length; i++){
      if(SAT_GRAMMAR_DRILLS_912[i].id === drillId){ drill = SAT_GRAMMAR_DRILLS_912[i]; break; }
    }
  }
  if(!drill){ satGrToast('This drill is not loaded yet.'); return; }
  if(typeof satPhase1ReplacesSlot === 'function' && satPhase1ReplacesSlot(studentId, drill.date, 'grammar')) return;
  var overlay = document.getElementById('satGrammarOverlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'satGrammarOverlay';
    overlay.innerHTML = '<div class="modal" style="max-width:640px;"><div id="sat-gr-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#sat-gr-body');
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var s = 0; s < state.students.length; s++){
      if(state.students[s].id === studentId){ student = state.students[s]; break; }
    }
  }
  var key = satGrammarScoreKey(drill.date, studentId || 'daniel');
  function draw(saved){
    var html = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">SAT Grammar Drill &middot; ' + satGrEsc(drill.date) + ' &middot; ' + satGrEsc(drill.minutes) + ' min</div>'
      + '<h3 style="margin:8px 0 2px;">' + satGrEsc(drill.title) + '</h3>'
      + '<div class="sub">' + satGrEsc(drill.domain) + ' &middot; ' + satGrEsc(drill.skill) + '</div></div>'
      + '<button type="button" class="btn btn-ghost" data-sat-gr-close="1">Close</button></div>'
      + '<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;"><strong>The rule:</strong> ' + satGrEsc(drill.rule) + '</p>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">'
      + '<a class="btn btn-ghost" href="' + satGrEscAttr(drill.khan.url) + '" target="_blank" rel="noopener">' + satGrEsc(drill.khan.label) + '</a></div>'
      + '<div class="sub" id="sat-gr-score" style="margin-top:10px;">' + satGrEsc(satGrammarScoreLine(drill, saved)) + '</div>'
      + '<div id="sat-gr-items">' + satGrammarRenderItems(drill, saved) + '</div>'
      + satGrammarTutorBoxHTML(drill)
      + (drill.nextStep ? '<p style="font-size:13.5px;line-height:1.55;margin-top:12px;color:var(--ink-soft);">' + satGrEsc(drill.nextStep) + '</p>' : '');
    body.innerHTML = html;
    var closeBtn = body.querySelector('[data-sat-gr-close]');
    if(closeBtn) closeBtn.addEventListener('click', function(){ overlay.classList.remove('open'); });
    body.querySelectorAll('[data-sat-gr-choice]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-sat-gr-choice').split(':');
        var qIdx = Number(parts[0]), cIdx = Number(parts[1]);
        var next = {};
        if(saved) for(var k in saved) next[k] = saved[k];
        next['q' + qIdx] = cIdx;
        if(typeof storageSet === 'function'){
          try { storageSet(key, next); } catch(e){}
        }
        draw(next);
      });
    });
    var tq = body.querySelector('#sat-gr-tutor-q');
    var ta = body.querySelector('[data-sat-gr-tutor-ask]');
    var tans = body.querySelector('#sat-gr-tutor-answer');
    if(tq) ['paste', 'drop'].forEach(function(ev){
      tq.addEventListener(ev, function(e){ e.preventDefault(); });
    });
    if(ta) ta.addEventListener('click', function(){
      var q = tq ? tq.value.trim() : '';
      if(!q){ tans.textContent = 'Type a question first.'; return; }
      ta.disabled = true;
      tans.textContent = 'Asking the tutor...';
      var reading = (drill.rule + ' ' + drill.items[0].passage + ' ' + drill.items[0].stem).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 1800);
      if(typeof spTutorCall !== 'function'){
        tans.textContent = 'Sign in to the launch pad to ask the tutor.';
        ta.disabled = false;
        return;
      }
      Promise.resolve(spTutorCall({
        mode: 'explain',
        subject: 'sat-grammar',
        topic: drill.tutorTopic,
        reading: reading,
        question: q,
        studentName: student ? satGrFirstName(student.name) : 'Student'
      })).then(function(text){
        tans.textContent = text || 'The tutor is not connected for this subject yet. Re-read the rule and try again.';
        ta.disabled = false;
      }).catch(function(){
        tans.textContent = 'The tutor is not connected for this subject yet. Re-read the rule and try again.';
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

/* Self-wiring: one delegated listener for every Start drill button,
   including buttons rendered by satGrammarDrillCardHTML on the board.
   No extra wiring code is needed in index.html. */
if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__satGrWired){
  window.__satGrWired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-sat-gr-open]') : null;
    if(b) openSatGrammarDrill(b.getAttribute('data-sat-gr-open'), b.getAttribute('data-sat-gr-student'));
  });
}
