/* ===== DILLON TIMED READING (gap-closing workstream, staging only) =====
   One longer timed reading per week, Wednesdays, Jan 6 - Mar 24, 2027.
   Data: dillon_timed_reading.js (DILLON_TIMED_READING_SETS, 12 sets).
   A set is a real published passage (600-900 words, FAST range 350-1200)
   with a 15:00 SOFT timer (counts up in red as overtime after 0:00, never
   auto-submits — same soft-timer rule as the FAST engine), one question at
   a time, instant scoring, and the tutor available on every screen.
   Scoring is all-or-nothing per item (every part must be right), matching
   the FAST engine (fastTestGradeItem): mc = one letter, multi-select =
   exact letter set, multi-part = every Part A/B sub-part right, matching =
   every row right. The grading functions below are self-contained copies
   of that logic, renamed timedReading*, so this snippet does not depend on
   the FAST engine being present.
   Tutor: same contract as the FAST tutor box — spTutorCall mode 'explain',
   subject 'FAST Reading', topic = set title, reading = passage excerpt +
   current stem + choices (capped at 1800 chars). The tutor never receives
   an answer key. The tutor box is on the reading screen, every question
   screen, and the results screen.
   No camera/screen gate: this is a weekly practice activity, not a test.
   If Jocelyn wants test conditions, the coordinator can add the FAST gate
   (fastTestGateCamera) at launch.
   Autosave: answers save to storage on every change under
   timed-reading:<setId>:<studentId>; results under
   timed-reading-results:<setId>:<studentId>. Storage helpers are the
   index.html globals (storageGet/storageSet); the smoke-test harness stubs
   them with an in-memory store.
   ================================================================ */

var timedReadingSessionMinutes = 15;
var timedReadingMinutes = 15; // alias used by the board anchor docs
var timedReadingActive = null;

function timedReadingAnswersKey(setId, studentId){ return 'timed-reading:' + setId + ':' + studentId; }
function timedReadingResultsKey(setId, studentId){ return 'timed-reading-results:' + setId + ':' + studentId; }

/* Local esc fallbacks so the snippet also runs standalone in the harness.
   In index.html the globals esc/escAttr/firstName win. */
function timedReadingEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function timedReadingEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return timedReadingEsc(s).replace(/"/g, '&quot;');
}
function timedReadingFirstName(n){
  if(typeof firstName === 'function') return firstName(n);
  return String(n || '').trim().split(/\s+/)[0] || '';
}
function timedReadingLetter(i){ return String.fromCharCode(65 + i); }
function timedReadingLettersFromAnswer(ans){
  return String(ans || '').split(',').map(function(s){ return s.trim(); }).filter(function(s){ return /^[A-Z]$/.test(s); });
}
function timedReadingSameLetterSet(a, b){
  var sa = (a || []).slice().sort().join(','), sb = (b || []).slice().sort().join(',');
  return sa !== '' && sa === sb;
}

/* Split an item into gradeable parts. Each part: {key, label, kind, options,
   expected}. kind: 'choice' (one letter), 'checkbox' (letter set).
   Mirrors fastTestItemParts for the four item types this workstream uses. */
function timedReadingItemParts(item){
  var t = item.itemType;
  var letters = timedReadingLettersFromAnswer(item.answer);
  if(t === 'mc'){
    return [{ key: 'q', label: '', kind: 'choice',
      options: (item.choices || []).map(function(c, i){ return { letter: timedReadingLetter(i), text: c }; }),
      expected: letters }];
  }
  if(t === 'multi-select'){
    return [{ key: 'q', label: '', kind: 'checkbox',
      options: (item.choices || []).map(function(c, i){ return { letter: timedReadingLetter(i), text: c }; }),
      expected: letters }];
  }
  if(t === 'matching'){
    // Choices are "row: column", row-major (row 1 cells A.., row 2 ..).
    var rows = [], rowOrder = [], colOrder = [];
    (item.choices || []).forEach(function(c, gi){
      var m = String(c).match(/^([^:]+):\s*(.*)$/);
      var row = m ? m[1].trim() : ('Row ' + (gi + 1));
      var col = m ? m[2].trim() : String(c);
      if(rowOrder.indexOf(row) === -1) rowOrder.push(row);
      if(colOrder.indexOf(col) === -1) colOrder.push(col);
      var r = rows.filter(function(x){ return x.label === row; })[0];
      if(!r){ r = { label: row, options: [] }; rows.push(r); }
      r.options.push({ letter: timedReadingLetter(gi), text: col });
    });
    var perRow = rows.length ? Math.floor((item.choices || []).length / rows.length) : 0;
    if(!rows.length || !perRow || rows.length * perRow !== (item.choices || []).length) {
      return [{ key: 'q', label: '', kind: 'checkbox',
        options: (item.choices || []).map(function(c, i){ return { letter: timedReadingLetter(i), text: c }; }),
        expected: letters }];
    }
    return rows.map(function(r, i){ return { key: 'row' + i, label: r.label, kind: 'choice', options: r.options, expected: [letters[i]] }; });
  }
  if(t === 'multi-part'){
    // Choices prefixed "Part A:", "Part B:". Answer segments are
    // "Part A: B, E; Part B: B". A part with >1 expected letter is a checkbox.
    var groups = [];
    (item.choices || []).forEach(function(c){
      var m = String(c).match(/^(Part [A-Z0-9]+):\s*(.*)$/);
      if(!m) return;
      var g = groups.filter(function(x){ return x.label === m[1]; })[0];
      if(!g){ g = { label: m[1], options: [] }; groups.push(g); }
      g.options.push({ letter: timedReadingLetter(g.options.length), text: m[2] });
    });
    var segs = String(item.answer || '').split(';').map(function(s){ return s.trim(); }).filter(Boolean);
    return groups.map(function(g, i){
      var seg = segs.filter(function(s){ return s.indexOf(g.label + ':') === 0; })[0];
      var exp = seg ? timedReadingLettersFromAnswer(seg.slice(g.label.length + 1)) : [];
      return { key: 'part' + i, label: g.label, kind: exp.length > 1 ? 'checkbox' : 'choice', options: g.options, expected: exp };
    });
  }
  return [{ key: 'q', label: '', kind: 'choice',
    options: (item.choices || []).map(function(c, i){ return { letter: timedReadingLetter(i), text: c }; }),
    expected: letters }];
}
function timedReadingPartGiven(parts, idx, given){
  if(!given || given[idx] === undefined || given[idx] === null) return '';
  return given[idx];
}
function timedReadingIsAnswered(item, given){
  var parts = timedReadingItemParts(item);
  return parts.every(function(p, i){
    var g = timedReadingPartGiven(parts, i, given);
    if(p.kind === 'checkbox') return Array.isArray(g) && g.length > 0;
    return String(g || '').trim() !== '';
  });
}
function timedReadingGradePart(part, given){
  if(part.kind === 'checkbox') return timedReadingSameLetterSet(given, part.expected);
  return String(given || '') === String(part.expected[0] || '');
}
function timedReadingGradeItem(item, given){
  var parts = timedReadingItemParts(item);
  var partResults = parts.map(function(p, i){
    return { label: p.label, correct: timedReadingGradePart(p, timedReadingPartGiven(parts, i, given)), expected: p.expected, given: timedReadingPartGiven(parts, i, given) };
  });
  return { correct: partResults.every(function(r){ return r.correct; }), parts: partResults };
}
function timedReadingGivenText(item, given){
  var parts = timedReadingItemParts(item);
  var texts = parts.map(function(p, i){
    var g = timedReadingPartGiven(parts, i, given);
    var v;
    if(p.kind === 'checkbox') v = (g || []).slice().sort().join(', ');
    else v = String(g || '').trim();
    if(!v) return '';
    return p.label ? (p.label + ': ' + v) : v;
  }).filter(Boolean);
  return texts.join('; ') || 'No answer given';
}
function timedReadingExpectedText(item){
  var parts = timedReadingItemParts(item);
  var texts = parts.map(function(p){
    var v;
    if(p.kind === 'checkbox') v = p.expected.slice().sort().join(', ');
    else {
      var opt = (p.options || []).filter(function(o){ return o.letter === p.expected[0]; })[0];
      v = p.expected[0] + (opt ? ' (' + opt.text + ')' : '');
    }
    return p.label ? (p.label + ': ' + v) : v;
  });
  return texts.join('; ');
}
function timedReadingGradeSet(set, answers){
  var correct = 0;
  var perItem = [];
  (set.items || []).forEach(function(item){
    var given = (answers || {})[item.n];
    var res = timedReadingGradeItem(item, given);
    if(res.correct) correct++;
    perItem.push({ n: item.n, domain: item.domain, given: timedReadingGivenText(item, given), correct: res.correct, expected: timedReadingExpectedText(item), explanation: item.explanation || '', origin: item.origin || 'official' });
  });
  var total = (set.items || []).length;
  return { score: correct, total: total, pct: total ? Math.round(correct / total * 100) : 0, perItem: perItem };
}
function timedReadingElapsedText(startedMs){
  var s = Math.max(0, Math.floor((Date.now() - startedMs) / 1000));
  var m = Math.floor(s / 60), sec = s % 60;
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}
function timedReadingTutorContext(set, item){
  var ctx = '';
  if(set.passage) ctx += set.passage.join(' ').slice(0, 1200) + ' ';
  if(item){
    ctx += String(item.stem || '') + ' ';
    if((item.choices || []).length) ctx += 'Choices: ' + item.choices.join('; ');
  }
  return ctx.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 1800);
}

/* ---- Board card ---- */
function timedReadingCardHTML(set, student){
  var genre = (set.genre || '').indexOf('paired') !== -1 ? 'Paired texts' : (set.genre || 'Reading');
  return '<div class="card" data-timed-reading="' + timedReadingEscAttr(set.id) + '" style="margin-bottom:12px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">Timed reading · 15 minutes · Wednesday</div>'
    + '<div style="font-weight:700;font-size:16px;margin-top:4px;">📖 ' + timedReadingEsc(set.title) + '</div>'
    + '<div style="font-size:14.5px;line-height:1.55;margin-top:6px;">' + timedReadingEsc(set.author || '') + ' · ' + timedReadingEsc(genre) + ' · ' + (set.wordCount || '') + ' words · ' + set.items.length + ' questions, including a two-part evidence question.</div>'
    + '<div style="font-size:13.5px;color:var(--ink-soft);margin-top:6px;">Read the passage once, then answer. The timer is a target, not a cutoff — it keeps counting if you go over, and your score shows your time against the 15-minute target. The tutor can help all the way through.</div>'
    + '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">'
    + '<button type="button" class="btn btn-primary" data-timed-reading-start="1" style="padding:8px 16px;">Start timed reading</button>'
    + '<span data-timed-reading-status="" style="font-size:13.5px;font-weight:700;"></span></div>'
    + '</div>';
}
async function wireTimedReadingLaunch(board, set, student){
  if(!board || !set || !student) return;
  var card = board.querySelector('[data-timed-reading="' + set.id + '"]');
  if(!card) return;
  var btn = card.querySelector('[data-timed-reading-start]');
  var status = card.querySelector('[data-timed-reading-status]');
  if(btn) btn.addEventListener('click', function(){ timedReadingLaunch(set.id, student.id); });
  // If a submitted result exists, the button re-opens the score report.
  try{
    if(typeof storageGet === 'function'){
      var res = await storageGet(timedReadingResultsKey(set.id, student.id));
      if(res && typeof res.score === 'number'){
        if(btn) btn.textContent = 'See your score (' + res.score + '/' + res.total + ')';
        if(status) status.textContent = 'Done · ' + (res.pct || 0) + '%';
        return;
      }
      var saved = await storageGet(timedReadingAnswersKey(set.id, student.id));
      if(saved && saved.answers && Object.keys(saved.answers).length){
        if(btn) btn.textContent = 'Resume timed reading';
        if(status) status.textContent = 'In progress';
      }
    }
  }catch(e){ /* status stays Start; launch still works */ }
}

/* ---- Launch + overlay ---- */
async function timedReadingLaunch(setId, studentId){
  var set = (typeof DILLON_TIMED_READING_SETS !== 'undefined')
    ? DILLON_TIMED_READING_SETS.filter(function(s){ return s.id === setId; })[0]
    : null;
  if(!set){ if(typeof showToast === 'function') showToast('This timed reading is not loaded yet.'); return; }
  var student = null;
  try{ student = (typeof state !== 'undefined' && state.students) ? state.students.filter(function(s){ return s.id === studentId; })[0] : null; }catch(e){}
  if(!student) student = { id: studentId, name: 'Student' };
  var entry = { answers: {}, currentIndex: 0, startedAt: new Date().toISOString(), submitted: false };
  try{
    if(typeof storageGet === 'function'){
      var saved = await storageGet(timedReadingAnswersKey(set.id, student.id));
      if(saved && typeof saved === 'object'){
        if(saved.answers) entry.answers = saved.answers;
        if(typeof saved.currentIndex === 'number') entry.currentIndex = saved.currentIndex;
        if(saved.startedAt) entry.startedAt = saved.startedAt;
      }
      var res = await storageGet(timedReadingResultsKey(set.id, student.id));
      if(res && typeof res.score === 'number'){
        timedReadingShowResults(set, student, entry, res, true);
        return;
      }
    }
  }catch(e){ /* start fresh; saves will retry */ }
  timedReadingOpenModal(set, student, entry);
}
function timedReadingPassageHTML(set){
  var body = (set.passage || []).map(function(p){
    if(/^Passage \d+:/.test(p)) return '<div style="font-weight:700;font-size:15px;margin:14px 0 4px;">' + timedReadingEsc(p) + '</div>';
    if(/^[¹²³⁴⁵]/.test(p)) return '<div style="font-size:12.5px;color:var(--ink-soft);margin-top:2px;">' + timedReadingEsc(p) + '</div>';
    return '<p style="margin:0 0 10px;">' + timedReadingEsc(p) + '</p>';
  }).join('');
  return '<div style="font-size:14.5px;line-height:1.6;white-space:normal;">' + body + '</div>';
}
function timedReadingTutorBoxHTML(idSuffix){
  return '<div style="margin-top:14px;border-top:1px solid var(--line-light);padding-top:10px;">'
    + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">Ask the tutor</div>'
    + '<div style="background:#fff;border:1.5px solid var(--amber);border-radius:10px;padding:12px 14px;margin-top:6px;">'
    + '<div style="font-size:14.5px;line-height:1.5;">Stuck on a question or a word in the passage? Ask the tutor to explain the idea. The tutor helps you think; it will not give you the answer.</div>'
    + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><input type="text" id="timed-reading-tutor-q-' + idSuffix + '" placeholder="Type your question..." style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;"><button type="button" class="btn btn-primary" data-timed-reading-tutor-ask="1" style="padding:7px 14px;">Ask</button></div>'
    + '<div id="timed-reading-tutor-answer-' + idSuffix + '" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div></div>';
}
function timedReadingOpenModal(set, student, entry){
  var old = document.getElementById('timedReadingOverlay');
  if(old) old.remove();
  var overlay = document.createElement('div');
  overlay.className = 'modal-overlay open';
  overlay.id = 'timedReadingOverlay';
  overlay.innerHTML = '<div class="modal" style="max-width:960px;max-height:92vh;overflow:auto;">'
    + '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;"><div><div style="font-size:12.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-soft);">Timed reading · Wednesday</div>'
    + '<h3 style="margin:4px 0 0;">' + timedReadingEsc(set.title) + '</h3>'
    + '<div style="font-size:13px;color:var(--ink-soft);">' + timedReadingEsc(timedReadingFirstName(student.name)) + ' · ' + timedReadingEsc(set.author || '') + ' · ' + (set.wordCount || '') + ' words · ' + set.items.length + ' questions · Target 15:00</div></div>'
    + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><span id="timed-reading-timer" style="font-size:15px;font-weight:700;color:var(--ink-soft);">15:00</span><button type="button" class="btn btn-primary" data-timed-reading-save="1" style="padding:7px 14px;">Save now</button><button type="button" class="btn btn-ghost" data-timed-reading-close="1" style="padding:7px 14px;">Close</button></div></div>'
    + '<div id="timed-reading-time-warn" style="display:none;margin-top:10px;background:#fff8e6;border:1.5px solid var(--amber);border-radius:8px;padding:8px 12px;font-size:13.5px;">15 minutes is up. Take your time and submit when you are ready. Nothing submits itself, and your score will show how long you took.</div>'
    + '<div id="timedReadingBody" style="margin-top:12px;"></div></div>';
  document.body.appendChild(overlay);
  var startedMs = Date.parse(entry.startedAt) || Date.now();
  var ctx = { set: set, student: student, entry: entry, overlay: overlay, startedMs: startedMs, warned: false, confirmSubmit: false, saveTimer: null };
  timedReadingActive = ctx;
  ctx.timerId = setInterval(function(){
    var el = overlay.querySelector('#timed-reading-timer');
    var remaining = timedReadingSessionMinutes * 60 - Math.floor((Date.now() - startedMs) / 1000);
    if(el){
      if(remaining >= 0){
        var m = Math.floor(remaining / 60), s = remaining % 60;
        el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
        el.style.color = remaining <= 120 ? '#c0392b' : (remaining <= 300 ? '#b7791f' : 'var(--ink-soft)');
      } else {
        var over = -remaining, om = Math.floor(over / 60), os = over % 60;
        el.textContent = '+' + String(om).padStart(2, '0') + ':' + String(os).padStart(2, '0');
        el.style.color = '#c0392b';
      }
    }
    if(!ctx.warned && remaining <= 0){
      ctx.warned = true;
      var w = overlay.querySelector('#timed-reading-time-warn');
      if(w) w.style.display = 'block';
    }
  }, 1000);
  overlay.querySelector('[data-timed-reading-close]').addEventListener('click', function(){ timedReadingClose(ctx); });
  overlay.querySelector('[data-timed-reading-save]').addEventListener('click', async function(){
    var btn = this;
    btn.disabled = true; btn.textContent = 'Saving...';
    await timedReadingSaveAnswers(ctx);
    btn.textContent = 'Saved';
    setTimeout(function(){ if(btn.isConnected){ btn.disabled = false; btn.textContent = 'Save now'; } }, 3000);
  });
  timedReadingRenderQuestion(ctx);
}
function timedReadingSaveAnswers(ctx){
  if(typeof storageSet !== 'function') return Promise.resolve(false);
  var payload = { answers: ctx.entry.answers, currentIndex: ctx.entry.currentIndex, startedAt: ctx.entry.startedAt, submitted: false };
  return storageSet(timedReadingAnswersKey(ctx.set.id, ctx.student.id), payload);
}
function timedReadingScheduleSave(ctx){
  if(ctx.saveTimer) clearTimeout(ctx.saveTimer);
  ctx.saveTimer = setTimeout(function(){ timedReadingSaveAnswers(ctx); }, 800);
}
function timedReadingPartInputsHTML(item, part, pi, given){
  var pfx = 'timed-reading-q' + item.n + '-p' + pi;
  if(part.kind === 'choice'){
    return (part.options || []).map(function(o){
      return '<label style="display:flex;gap:8px;align-items:flex-start;padding:7px 8px;border:1.5px solid var(--line-light);border-radius:8px;margin-bottom:6px;cursor:pointer;"><input type="radio" name="' + pfx + '" value="' + timedReadingEscAttr(o.letter) + '" data-timed-reading-part="' + pi + '" style="margin-top:3px;"' + (given === o.letter ? ' checked' : '') + '><span><strong>' + timedReadingEsc(o.letter) + '.</strong> ' + timedReadingEsc(o.text) + '</span></label>';
    }).join('');
  }
  var arr = Array.isArray(given) ? given : [];
  return (part.options || []).map(function(o){
    return '<label style="display:flex;gap:8px;align-items:flex-start;padding:7px 8px;border:1.5px solid var(--line-light);border-radius:8px;margin-bottom:6px;cursor:pointer;"><input type="checkbox" value="' + timedReadingEscAttr(o.letter) + '" data-timed-reading-part="' + pi + '" style="margin-top:3px;"' + (arr.indexOf(o.letter) !== -1 ? ' checked' : '') + '><span><strong>' + timedReadingEsc(o.letter) + '.</strong> ' + timedReadingEsc(o.text) + '</span></label>';
  }).join('');
}
function timedReadingJumpGridHTML(ctx){
  var set = ctx.set;
  return '<div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;">' + set.items.map(function(item, i){
    var answered = timedReadingIsAnswered(item, ctx.entry.answers[item.n]);
    var current = i === ctx.entry.currentIndex;
    var style = answered ? 'background:var(--green);color:#fff;border-color:var(--green);' : (current ? 'border:2px solid var(--accent);' : '');
    return '<button type="button" class="btn btn-ghost" data-timed-reading-jump="' + i + '" style="min-width:38px;padding:5px 8px;font-size:13px;' + style + '">' + item.n + '</button>';
  }).join('') + '</div>';
}
function timedReadingRenderQuestion(ctx){
  ctx.confirmSubmit = false;
  var set = ctx.set;
  var item = set.items[ctx.entry.currentIndex];
  if(!item) return;
  var parts = timedReadingItemParts(item);
  var given = ctx.entry.answers[item.n];
  var answered = set.items.filter(function(it){ return timedReadingIsAnswered(it, ctx.entry.answers[it.n]); }).length;
  var body = ctx.overlay.querySelector('#timedReadingBody');
  var fieldsHTML = parts.map(function(part, pi){
    var label = part.label ? '<div style="font-size:13px;font-weight:700;color:var(--ink-soft);margin:10px 0 6px;">' + timedReadingEsc(part.label) + (part.kind === 'checkbox' ? ' (choose all that apply)' : '') + '</div>' : '';
    return label + timedReadingPartInputsHTML(item, part, pi, timedReadingPartGiven(parts, pi, given));
  }).join('');
  var isLast = ctx.entry.currentIndex === set.items.length - 1;
  body.innerHTML = '<div style="display:flex;gap:16px;flex-wrap:wrap;">'
    + '<div style="flex:1 1 420px;min-width:280px;"><div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">Passage · ' + timedReadingEsc(set.genre || 'Reading') + '</div>'
    + '<div style="max-height:52vh;overflow:auto;margin-top:6px;padding:12px 14px;background:#fff;border:1.5px solid var(--line-light);border-radius:10px;">' + timedReadingPassageHTML(set) + '</div>'
    + '<div style="font-size:12.5px;color:var(--ink-soft);margin-top:6px;">Source: ' + timedReadingEsc(set.source || '') + '</div></div>'
    + '<div style="flex:1 1 340px;min-width:280px;">'
    + '<div id="timed-reading-progress" style="font-size:13px;color:var(--ink-soft);">Question ' + item.n + ' of ' + set.items.length + ' · Answered ' + answered + ' of ' + set.items.length + ' · ' + timedReadingEsc(item.domain || '') + '</div>'
    + timedReadingJumpGridHTML(ctx)
    + '<div style="font-size:15px;line-height:1.55;font-weight:600;margin-top:4px;">' + timedReadingEsc(item.stem || '') + '</div>'
    + '<div style="margin-top:10px;">' + fieldsHTML + '</div>'
    + '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">'
    + '<button type="button" class="btn btn-ghost" data-timed-reading-prev="1" style="padding:7px 14px;"' + (ctx.entry.currentIndex === 0 ? ' disabled' : '') + '>← Previous</button>'
    + (isLast
        ? '<button type="button" class="btn btn-primary" data-timed-reading-submit="1" style="padding:7px 14px;">Submit answers</button>'
        : '<button type="button" class="btn btn-primary" data-timed-reading-next="1" style="padding:7px 14px;">Next →</button>')
    + '</div>'
    + '<div data-timed-reading-confirm="" style="margin-top:8px;font-size:13.5px;"></div>'
    + timedReadingTutorBoxHTML('q' + item.n)
    + '</div></div>';
  timedReadingWireQuestion(ctx, item, parts);
}
function timedReadingWireQuestion(ctx, item, parts){
  var body = ctx.overlay.querySelector('#timedReadingBody');
  if(!body) return;
  body.querySelectorAll('input[data-timed-reading-part]').forEach(function(input){
    input.addEventListener('change', function(){
      var pi = parseInt(input.getAttribute('data-timed-reading-part'), 10);
      var part = parts[pi];
      var cur = ctx.entry.answers[item.n];
      if(!cur || typeof cur !== 'object') cur = [];
      if(part.kind === 'checkbox'){
        var arr = Array.isArray(cur[pi]) ? cur[pi].slice() : [];
        if(input.checked && arr.indexOf(input.value) === -1) arr.push(input.value);
        if(!input.checked) arr = arr.filter(function(v){ return v !== input.value; });
        cur[pi] = arr;
      } else {
        cur[pi] = input.value;
      }
      ctx.entry.answers[item.n] = cur;
      timedReadingScheduleSave(ctx);
      // Refresh the jump grid so the answered dot turns green, and the
      // "Answered X of Y" line. (Only those two nodes are touched: never
      // rewrite the question body here — it holds the live inputs.)
      var grid = body.querySelector('[data-timed-reading-jump]');
      if(grid && grid.parentElement){
        var answered = ctx.set.items.filter(function(it){ return timedReadingIsAnswered(it, ctx.entry.answers[it.n]); }).length;
        var prog = body.querySelector('#timed-reading-progress');
        if(prog) prog.textContent = 'Question ' + item.n + ' of ' + ctx.set.items.length + ' · Answered ' + answered + ' of ' + ctx.set.items.length + ' · ' + (item.domain || '');
        grid.parentElement.outerHTML = timedReadingJumpGridHTML(ctx);
        timedReadingWireJumpButtons(ctx);
      }
    });
  });
  timedReadingWireJumpButtons(ctx);
  var prev = body.querySelector('[data-timed-reading-prev]');
  if(prev) prev.addEventListener('click', function(){
    if(ctx.entry.currentIndex > 0){ ctx.entry.currentIndex--; timedReadingSaveAnswers(ctx); timedReadingRenderQuestion(ctx); }
  });
  var next = body.querySelector('[data-timed-reading-next]');
  if(next) next.addEventListener('click', function(){
    if(ctx.entry.currentIndex < ctx.set.items.length - 1){ ctx.entry.currentIndex++; timedReadingSaveAnswers(ctx); timedReadingRenderQuestion(ctx); }
  });
  var submit = body.querySelector('[data-timed-reading-submit]');
  if(submit) submit.addEventListener('click', function(){ timedReadingSubmit(ctx); });
  timedReadingWireTutor(ctx, item, 'q' + item.n);
}
function timedReadingWireJumpButtons(ctx){
  var body = ctx.overlay.querySelector('#timedReadingBody');
  if(!body) return;
  body.querySelectorAll('[data-timed-reading-jump]').forEach(function(btn){
    btn.addEventListener('click', function(){
      ctx.entry.currentIndex = parseInt(btn.getAttribute('data-timed-reading-jump'), 10);
      timedReadingSaveAnswers(ctx);
      timedReadingRenderQuestion(ctx);
    });
  });
}
async function timedReadingWireTutor(ctx, item, suffix){
  // The question screens carry #timedReadingBody; the results screen does
  // not, so fall back to the overlay itself.
  var body = ctx.overlay.querySelector('#timedReadingBody') || ctx.overlay;
  if(!body) return;
  var askBtn = body.querySelector('[data-timed-reading-tutor-ask]');
  var input = body.querySelector('#timed-reading-tutor-q-' + suffix);
  var out = body.querySelector('#timed-reading-tutor-answer-' + suffix);
  if(!askBtn || !input || !out) return;
  var ask = async function(){
    var q = (input.value || '').trim();
    if(!q){ out.textContent = 'Type a question first.'; return; }
    askBtn.disabled = true; out.textContent = 'Thinking...';
    try{
      var text = await spTutorCall({ mode: 'explain', subject: 'FAST Reading', topic: ctx.set.title, reading: timedReadingTutorContext(ctx.set, item), question: q, studentName: timedReadingFirstName(ctx.student.name) || 'Student' });
      out.textContent = text || 'No answer came back. Try again.';
    }catch(e){
      out.textContent = 'The tutor could not be reached. Try again in a moment.';
    }
    askBtn.disabled = false;
  };
  askBtn.addEventListener('click', ask);
  input.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); ask(); } });
}
async function timedReadingSubmit(ctx){
  if(!ctx.confirmSubmit){
    ctx.confirmSubmit = true;
    var confirmEl = ctx.overlay.querySelector('[data-timed-reading-confirm]');
    var unanswered = ctx.set.items.filter(function(it){ return !timedReadingIsAnswered(it, ctx.entry.answers[it.n]); }).length;
    if(confirmEl) confirmEl.innerHTML = unanswered
      ? 'You still have <b>' + unanswered + ' unanswered question' + (unanswered === 1 ? '' : 's') + '</b>. Tap Submit again to finish anyway, or go back and answer.'
      : 'Ready? Tap Submit again to see your score.';
    var submitBtn = ctx.overlay.querySelector('[data-timed-reading-submit]');
    if(submitBtn) submitBtn.textContent = 'Submit again to finish';
    return;
  }
  var elapsedSec = Math.floor((Date.now() - ctx.startedMs) / 1000);
  var result = timedReadingGradeSet(ctx.set, ctx.entry.answers);
  result.elapsedSec = elapsedSec;
  result.targetSec = timedReadingSessionMinutes * 60;
  result.setId = ctx.set.id;
  result.dateStr = ctx.set.date;
  try{
    if(typeof storageSet === 'function'){
      await storageSet(timedReadingResultsKey(ctx.set.id, ctx.student.id), result);
      await storageSet(timedReadingAnswersKey(ctx.set.id, ctx.student.id), { answers: ctx.entry.answers, currentIndex: ctx.entry.currentIndex, startedAt: ctx.entry.startedAt, submitted: true });
    }
  }catch(e){ /* results still shown; save will retry on next open */ }
  timedReadingShowResults(ctx.set, ctx.student, ctx.entry, result, false);
}
function timedReadingShowResults(set, student, entry, result, fromSaved){
  var old = document.getElementById('timedReadingOverlay');
  if(old) old.remove();
  if(timedReadingActive && timedReadingActive.timerId) clearInterval(timedReadingActive.timerId);
  var overlay = document.createElement('div');
  overlay.className = 'modal-overlay open';
  overlay.id = 'timedReadingOverlay';
  var elapsedMin = Math.floor((result.elapsedSec || 0) / 60), elapsedSec = (result.elapsedSec || 0) % 60;
  var elapsedText = String(elapsedMin).padStart(2, '0') + ':' + String(elapsedSec).padStart(2, '0');
  var overTarget = (result.elapsedSec || 0) > (result.targetSec || timedReadingSessionMinutes * 60);
  var rows = (result.perItem || []).map(function(p){
    var mark = p.correct ? '<span style="color:var(--green);font-weight:700;">✓ Correct</span>' : '<span style="color:#c0392b;font-weight:700;">✗ Missed</span>';
    var your = '<div style="font-size:13.5px;margin-top:4px;">Your answer: ' + timedReadingEsc(p.given) + '</div>';
    var corr = p.correct ? '' : '<div style="font-size:13.5px;margin-top:2px;">Correct answer: ' + timedReadingEsc(p.expected) + '</div>';
    var why = p.explanation ? '<div style="font-size:13.5px;color:var(--ink-soft);margin-top:2px;">' + timedReadingEsc(p.explanation) + '</div>' : '';
    var origin = p.origin === 'authored' ? ' <span style="font-size:12px;color:var(--ink-soft);">(authored question — written for this set, not from the released test)</span>' : '';
    return '<div style="border:1.5px solid var(--line-light);border-radius:10px;padding:10px 12px;margin-bottom:8px;"><div style="font-size:14.5px;font-weight:700;">Question ' + p.n + ' · ' + timedReadingEsc(p.domain || '') + origin + ' — ' + mark + '</div>' + your + corr + why + '</div>';
  }).join('');
  overlay.innerHTML = '<div class="modal" style="max-width:860px;max-height:92vh;overflow:auto;">'
    + '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;"><div><div style="font-size:12.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-soft);">Timed reading · Score</div>'
    + '<h3 style="margin:4px 0 0;">' + timedReadingEsc(set.title) + '</h3>'
    + '<div style="font-size:14px;margin-top:6px;"><b>' + result.score + ' of ' + result.total + ' correct (' + result.pct + '%)</b> · Time ' + elapsedText + ' against the 15:00 target' + (overTarget ? ' — over target, keep practicing the pace' : ' — inside the target') + '</div></div>'
    + '<button type="button" class="btn btn-ghost" data-timed-reading-close="1" style="padding:7px 14px;">Close</button></div>'
    + '<div style="margin-top:12px;">' + rows + '</div>'
    + timedReadingTutorBoxHTML('results')
    + '</div>';
  document.body.appendChild(overlay);
  var ctx = { set: set, student: student, entry: entry || { answers: {}, currentIndex: 0, startedAt: new Date().toISOString() }, overlay: overlay, startedMs: Date.now(), warned: true, confirmSubmit: false, saveTimer: null, timerId: null };
  timedReadingActive = ctx;
  overlay.querySelector('[data-timed-reading-close]').addEventListener('click', function(){ timedReadingClose(ctx); });
  timedReadingWireTutor(ctx, null, 'results');
}
function timedReadingClose(ctx){
  if(ctx.timerId) clearInterval(ctx.timerId);
  if(ctx.saveTimer) clearTimeout(ctx.saveTimer);
  if(ctx.entry && !ctx.entry.submitted) timedReadingSaveAnswers(ctx);
  if(timedReadingActive === ctx) timedReadingActive = null;
  if(ctx.overlay && ctx.overlay.isConnected) ctx.overlay.remove();
  try{ if(typeof renderBoard === 'function') renderBoard(); }catch(e){}
}
