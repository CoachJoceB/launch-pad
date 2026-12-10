/* Dillon Civics Pickup engine snippet for preview/index.html (staging).
   Drop-in functions. Do NOT edit preview/index.html directly; see
   INTEGRATION.md in this folder for the exact anchor points.

   Depends on the data file dillon_civics_pickup.js, loaded before this
   snippet, which defines DILLON_CIVICS_PICKUP (20 sessions).

   Reuses launch pad globals when present (esc, escAttr, firstName,
   showToast, spTutorCall, storageGet, storageSet, state). Every global
   is guarded, so this file also runs standalone for smoke testing
   (see smoke-test.html).

   Tutor: every session wires the same tutor call the worksheets use:
   spTutorCall({ mode:'explain', subject:'civics', topic, reading,
   question, studentName }). The deployed spanish-tutor edge function
   takes any subject string in explain mode (no allowlist), so no
   function change or deploy is needed. Subject 'civics' is 7 chars,
   under the 30-char server cap. If the tutor is unavailable the box
   shows the same fallback the worksheets show.

   NO gradebook writes (deliberate): a session has 2 multiple-choice
   items, so a percent would be 0/50/100 and is not a meaningful grade,
   and the written response is self-marked. Progress (answers, written
   response, done flag) is saved device-first under
   'civics-pickup:<date>:<studentId>'.
*/

function dcvEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function dcvEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return dcvEsc(s).replace(/"/g, '&quot;');
}
function dcvFirstName(n){
  if(typeof firstName === 'function') return firstName(n);
  return String(n || '').trim().split(/\s+/)[0] || '';
}
function dcvToast(msg){
  if(typeof showToast === 'function') showToast(msg);
}

function dillonCivicsSessionForDate(dateStr){
  if(typeof DILLON_CIVICS_PICKUP === 'undefined') return null;
  for(var i = 0; i < DILLON_CIVICS_PICKUP.length; i++){
    if(DILLON_CIVICS_PICKUP[i].date === dateStr) return DILLON_CIVICS_PICKUP[i];
  }
  return null;
}
function dillonCivicsSessionById(id){
  if(typeof DILLON_CIVICS_PICKUP === 'undefined') return null;
  for(var i = 0; i < DILLON_CIVICS_PICKUP.length; i++){
    if(DILLON_CIVICS_PICKUP[i].id === id) return DILLON_CIVICS_PICKUP[i];
  }
  return null;
}
function dcvScoreKey(dateStr, studentId){
  return 'civics-pickup:' + dateStr + ':' + studentId;
}

/* Dillon only: student id 's2', or band 68 (grade 8) as fallback. */
function dillonCivicsStudentEligible(student){
  if(!student) return false;
  if(student.id === 's2') return true;
  var band = student.band || '';
  if(!band && typeof mm52BandForGrade === 'function'){
    try { band = mm52BandForGrade(student.grade) || ''; } catch(e){ band = ''; }
  }
  if(band) return band === '68';
  var g = Number(student.grade);
  return !isNaN(g) && g === 8;
}

/* Board card for Thursdays. Called from renderBoardInner (see
   INTEGRATION.md). Returns '' when there is no session today or the
   student is not Dillon. */
function dillonCivicsCardHTML(student, dateStr){
  var session = dillonCivicsSessionForDate(dateStr);
  if(!session) return '';
  if(!dillonCivicsStudentEligible(student)) return '';
  return '<div class="card" data-dcv-card="' + dcvEscAttr(session.id) + '" style="padding:12px 14px;">'
    + '<div class="word-badge">Civics Pickup &middot; Session ' + session.n + ' of 20 &middot; ' + dcvEsc(session.minutes) + ' min</div>'
    + '<h3 style="margin:8px 0 4px;">' + dcvEsc(session.title) + '</h3>'
    + '<p style="color:var(--ink-soft);font-size:13.5px;margin:0 0 4px;">'
    + dcvEsc(session.cycle) + ' &middot; ' + dcvEsc(session.topic) + '</p>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:0 0 10px;">Picking up your 7th-grade civics: a short reading, one founding document, two practice questions, and one short write-up. Ask the tutor any time.</p>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">'
    + '<button type="button" class="btn btn-primary" data-dcv-open="' + dcvEscAttr(session.id) + '" data-dcv-student="' + dcvEscAttr(student.id) + '">Start session</button>'
    + '<span class="sub" data-dcv-status>Not started yet</span>'
    + '</div></div>';
}

function dcvScoreLine(session, saved){
  var correct = 0, answered = 0;
  if(saved && saved.mc){
    session.items.forEach(function(item, idx){
      if(saved.mc['q' + idx] != null){
        answered++;
        if(Number(saved.mc['q' + idx]) === item.answer) correct++;
      }
    });
  }
  if(!answered) return 'Practice questions: answer both to see your score (2 questions).';
  return 'Practice questions: ' + correct + ' of ' + session.items.length + ' correct.'
    + (answered < session.items.length ? ' Answer the other question to finish.' : '');
}

/* Tutor box markup. Mirrors the worksheet tutor box in
   openWorksheetModal: same input/button/answer pattern, same paste
   and drop blocking (anti-cheat), same fallback wording. */
function dcvTutorBoxHTML(session){
  return '<div style="margin-top:14px;border-top:1.5px solid var(--line-light);padding-top:10px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">Ask the tutor</div>'
    + '<div style="font-size:14.5px;line-height:1.5;margin-top:4px;">' + dcvEsc(session.discuss) + '</div>'
    + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">'
    + '<input type="text" id="dcv-tutor-q" placeholder="Type your question..." style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;">'
    + '<button type="button" class="btn btn-primary" data-dcv-tutor-ask="1">Ask</button></div>'
    + '<div id="dcv-tutor-answer" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>';
}

function dcvRenderItems(session, saved){
  var letters = ['A', 'B', 'C', 'D'];
  var html = '';
  session.items.forEach(function(item, idx){
    var picked = saved && saved.mc && saved.mc['q' + idx] != null ? Number(saved.mc['q' + idx]) : null;
    html += '<div class="dcv-item" data-dcv-item="' + idx + '" style="margin-top:14px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
      + '<div style="font-size:13px;color:var(--ink-soft);">Practice question ' + (idx + 1) + ' of ' + session.items.length
      + ' &middot; released ' + (item.src === 'fcle' ? 'FCLE sample' : 'Civics EOC Spring 2024') + ' item</div>'
      + (item.note ? '<div style="font-size:12.5px;color:var(--ink-soft);margin-top:4px;">Note: ' + dcvEsc(item.note) + '</div>' : '')
      + '<p style="font-size:15px;line-height:1.6;margin:8px 0 4px;">' + dcvEsc(item.q) + '</p>';
    item.choices.forEach(function(choice, cIdx){
      var cls = 'btn btn-ghost';
      var mark = '';
      if(picked != null){
        if(cIdx === item.answer){ cls = 'btn btn-primary'; mark = ' &#10003;'; }
        else if(cIdx === picked){ mark = ' &#10007;'; }
      }
      html += '<button type="button" class="' + cls + '" data-dcv-choice="' + idx + ':' + cIdx + '" style="display:block;width:100%;text-align:left;margin-top:6px;white-space:normal;"'
        + (picked != null ? ' disabled' : '') + '>'
        + letters[cIdx] + '. ' + dcvEsc(choice) + mark + '</button>';
    });
    if(picked != null){
      html += '<div style="font-size:13.5px;line-height:1.55;margin-top:8px;">'
        + (picked === item.answer ? '<strong>Correct.</strong> ' : '<strong>Not quite.</strong> The answer is ' + letters[item.answer] + '. ')
        + dcvEsc(item.why) + '</div>';
    }
    html += '</div>';
  });
  return html;
}

/* Opens a session in its own modal. Reuses the modal-overlay and modal
   classes so it looks like the worksheet overlay. */
function openDillonCivicsSession(sessionId, studentId){
  var session = dillonCivicsSessionById(sessionId);
  if(!session){ dcvToast('This session is not loaded yet.'); return; }
  var overlay = document.getElementById('dillonCivicsOverlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'dillonCivicsOverlay';
    overlay.innerHTML = '<div class="modal" style="max-width:640px;"><div id="dcv-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#dcv-body');
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var s = 0; s < state.students.length; s++){
      if(state.students[s].id === studentId){ student = state.students[s]; break; }
    }
  }
  var key = dcvScoreKey(session.date, studentId || 's2');
  function loadSaved(){
    if(typeof storageGet === 'function'){
      return Promise.resolve().then(function(){ return storageGet(key); }).catch(function(){ return null; });
    }
    try {
      var raw = window.localStorage && window.localStorage.getItem(key);
      return Promise.resolve(raw ? JSON.parse(raw) : null);
    } catch(e){ return Promise.resolve(null); }
  }
  function persist(next){
    if(typeof storageSet === 'function'){
      try { storageSet(key, next); } catch(e){}
    } else {
      try { window.localStorage.setItem(key, JSON.stringify(next)); } catch(e){}
    }
  }
  function draw(saved){
    saved = saved || {};
    var readingHtml = session.reading.map(function(p){
      return '<p style="font-size:14.5px;line-height:1.6;margin:8px 0 0;">' + dcvEsc(p) + '</p>';
    }).join('');
    var vocabHtml = session.vocab.map(function(v){
      return '<div style="font-size:13.5px;line-height:1.5;margin-top:4px;"><strong>' + dcvEsc(v.w) + '</strong>: ' + dcvEsc(v.d) + '</div>';
    }).join('');
    var writeText = saved.writeText || '';
    var writeMarked = !!saved.writeMarked;
    var html = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">Civics Pickup &middot; Session ' + session.n + ' of 20 &middot; ' + dcvEsc(session.date) + ' &middot; ' + dcvEsc(session.minutes) + ' min</div>'
      + '<h3 style="margin:8px 0 2px;">' + dcvEsc(session.title) + '</h3>'
      + '<div class="sub">' + dcvEsc(session.cycle) + ' &middot; ' + dcvEsc(session.topic) + '</div></div>'
      + '<button type="button" class="btn btn-ghost" data-dcv-close="1">Close</button></div>'
      + readingHtml
      + '<div style="margin-top:14px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
      + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">From the document: ' + dcvEsc(session.doc.title) + '</div>'
      + '<p style="font-size:14.5px;line-height:1.6;font-style:italic;margin:8px 0 4px;">&ldquo;' + dcvEsc(session.doc.text) + '&rdquo;</p>'
      + '<div style="font-size:12.5px;color:var(--ink-soft);">' + dcvEsc(session.doc.source) + '</div>'
      + '<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;"><strong>Think about it:</strong> ' + dcvEsc(session.doc.question) + '</p></div>'
      + '<div class="sub" id="dcv-score" style="margin-top:12px;">' + dcvEsc(dcvScoreLine(session, saved)) + '</div>'
      + '<div id="dcv-items">' + dcvRenderItems(session, saved) + '</div>'
      + '<div style="margin-top:14px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
      + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">Write it in your own words</div>'
      + '<p style="font-size:14.5px;line-height:1.55;margin:8px 0;">' + dcvEsc(session.write.prompt) + '</p>'
      + '<textarea id="dcv-write" rows="4" style="width:100%;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:14.5px;line-height:1.55;" placeholder="Write two to four sentences here...">' + dcvEsc(writeText) + '</textarea>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">'
      + '<button type="button" class="btn btn-ghost" data-dcv-write-save="1">Save my answer</button>'
      + '<button type="button" class="btn btn-ghost" data-dcv-write-model="1">Show a model answer</button></div>'
      + '<div id="dcv-write-model" style="font-size:13.5px;line-height:1.55;margin-top:8px;' + (writeMarked ? '' : 'display:none;') + '"><strong>Model answer:</strong> ' + dcvEsc(session.write.model) + (writeMarked ? ' <em>(Mark your own answer honestly against this model: did you make the same points?)</em>' : '') + '</div>'
      + '<div id="dcv-write-saved" style="font-size:13px;color:var(--ink-soft);margin-top:6px;">' + (writeText ? 'Answer saved on this device.' : '') + '</div></div>'
      + '<div style="margin-top:14px;"><div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);">Words to know</div>' + vocabHtml + '</div>'
      + dcvTutorBoxHTML(session)
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px;border-top:1.5px solid var(--line-light);padding-top:12px;">'
      + '<button type="button" class="btn btn-primary" data-dcv-done="1">' + (saved.done ? 'Session done &#10003;' : 'Mark session done') + '</button>'
      + '<span class="sub">Done means you read, answered both practice questions, and wrote your answer. It is saved on this device, not graded.</span></div>';
    body.innerHTML = html;
    var closeBtn = body.querySelector('[data-dcv-close]');
    if(closeBtn) closeBtn.addEventListener('click', function(){ overlay.classList.remove('open'); });
    body.querySelectorAll('[data-dcv-choice]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-dcv-choice').split(':');
        var qIdx = Number(parts[0]), cIdx = Number(parts[1]);
        var next = {};
        if(saved) for(var k in saved) next[k] = saved[k];
        next.mc = next.mc || {};
        next.mc['q' + qIdx] = cIdx;
        persist(next);
        draw(next);
        refreshCardStatus(next);
      });
    });
    var wt = body.querySelector('#dcv-write');
    if(wt) ['paste', 'drop'].forEach(function(ev){
      wt.addEventListener(ev, function(e){ e.preventDefault(); });
    });
    var wsBtn = body.querySelector('[data-dcv-write-save]');
    if(wsBtn) wsBtn.addEventListener('click', function(){
      var next = {};
      if(saved) for(var k in saved) next[k] = saved[k];
      next.writeText = wt ? wt.value : '';
      persist(next);
      var el = body.querySelector('#dcv-write-saved');
      if(el) el.textContent = next.writeText ? 'Answer saved on this device.' : 'Nothing to save yet.';
      saved = next;
    });
    var wmBtn = body.querySelector('[data-dcv-write-model]');
    if(wmBtn) wmBtn.addEventListener('click', function(){
      var next = {};
      if(saved) for(var k in saved) next[k] = saved[k];
      next.writeText = wt ? wt.value : (saved.writeText || '');
      next.writeMarked = true;
      persist(next);
      draw(next);
    });
    var doneBtn = body.querySelector('[data-dcv-done]');
    if(doneBtn) doneBtn.addEventListener('click', function(){
      var next = {};
      if(saved) for(var k in saved) next[k] = saved[k];
      next.writeText = wt ? wt.value : (saved.writeText || '');
      next.done = true;
      persist(next);
      draw(next);
      refreshCardStatus(next);
      dcvToast('Civics session saved as done.');
    });
    var tq = body.querySelector('#dcv-tutor-q');
    var ta = body.querySelector('[data-dcv-tutor-ask]');
    var tans = body.querySelector('#dcv-tutor-answer');
    if(tq) ['paste', 'drop'].forEach(function(ev){
      tq.addEventListener(ev, function(e){ e.preventDefault(); });
    });
    if(ta) ta.addEventListener('click', function(){
      var q = tq ? tq.value.trim() : '';
      if(!q){ tans.textContent = 'Type a question first.'; return; }
      ta.disabled = true;
      tans.textContent = 'Asking the tutor...';
      var reading = (session.reading.join(' ') + ' ' + session.doc.text + ' ' + session.doc.question).replace(/\s+/g, ' ').slice(0, 1800);
      if(typeof spTutorCall !== 'function'){
        tans.textContent = 'Sign in to the launch pad to ask the tutor.';
        ta.disabled = false;
        return;
      }
      Promise.resolve(spTutorCall({
        mode: 'explain',
        subject: 'civics',
        topic: session.title + ': ' + session.topic,
        reading: reading,
        question: q,
        studentName: student ? dcvFirstName(student.name) : 'Student'
      })).then(function(text){
        tans.textContent = text || 'The tutor is not connected for this subject yet. Re-read the session and try again.';
        ta.disabled = false;
      }).catch(function(){
        tans.textContent = 'The tutor is not connected for this subject yet. Re-read the session and try again.';
        ta.disabled = false;
      });
    });
  }
  function refreshCardStatus(next){
    var card = document.querySelector('[data-dcv-card="' + session.id + '"]');
    if(!card) return;
    var el = card.querySelector('[data-dcv-status]');
    if(!el) return;
    var correct = 0, answered = 0;
    if(next && next.mc){
      session.items.forEach(function(item, idx){
        if(next.mc['q' + idx] != null){
          answered++;
          if(Number(next.mc['q' + idx]) === item.answer) correct++;
        }
      });
    }
    el.textContent = (next && next.done) ? ('Done \u2713' + (answered ? ' \u00B7 ' + correct + ' of ' + session.items.length + ' practice questions correct' : '')) : (answered ? ('Started \u00B7 ' + correct + ' of ' + session.items.length + ' practice questions correct') : 'Not started yet');
  }
  loadSaved().then(function(saved){
    draw(saved || null);
    if(saved) refreshCardStatus(saved);
  });
  overlay.classList.add('open');
}

/* Self-wiring: one delegated listener for every Start session button,
   including buttons rendered by dillonCivicsCardHTML on the board.
   No extra wiring code is needed in index.html. */
if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__dcvWired){
  window.__dcvWired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-dcv-open]') : null;
    if(b) openDillonCivicsSession(b.getAttribute('data-dcv-open'), b.getAttribute('data-dcv-student'));
  });
}
