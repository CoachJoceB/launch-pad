/* ===== FCLE PREP ENGINE (staging snippet) =====
   Self-contained companion to fcle_data.js. Do NOT edit
   preview/index.html directly; see INTEGRATION.md for the exact
   anchor points (renderBoardInner, after the board template closes).

   Depends on (all already global in preview/index.html, with fallbacks):
   - FCLE_SAMPLE_ITEMS / CIVICS_EOC_ITEMS / FCLE_ALL_MC / USCIS_100 /
     FCLE_STUDY_DOCS / FCLE_STUDY_CASES / FCLE_STUDY_LAWS /
     FCLE_STUDY_EXEC / FCLE_STUDY_PRINCIPLES / FCLE_DOMAINS (fcle_data.js)
   - spTutorCall(payload) — the launch pad tutor (Supabase
     spanish-tutor edge function). Same call the history/science
     worksheets use (mode 'explain'). Guarded: if the tutor is not
     loaded, the box shows the offline fallback instead of breaking.
   - esc / escAttr / firstName / idleStay if present; local fallbacks
     below keep this snippet testable standalone.

   TUTOR RULE (same as the timed full-length SAT, workstream 2):
   the tutor is OFF during a timed sitting (diagnostic and practice
   runs) and ON immediately after, for review. The tutor is ON
   throughout the study sets. The tutor payload carries the question
   stem and the student's own typed question only — NEVER the answer
   key. The server enforces the no-answer rule.

   NO gradebook writes: FCLE prep is practice for a pass/fail state
   exam, not coursework. NO camera/screen-share gate on the diagnostic
   or practice runs (Dec 10, 2026: gate question still open with
   Jocelyn - do not add one here). The CLEP sitting itself is remote
   at home, Mar-Apr 2027, under the College Board proctor's rules,
   not the launch pad's. Route decided Dec 10, 2026 (Option C, CLEP
   American Government); do NOT take POLS 2413 first.
*/

function fcleEsc(s){ return (typeof esc === 'function') ? esc(s) : String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function fcleEscAttr(s){ return (typeof escAttr === 'function') ? escAttr(s) : fcleEsc(s).replace(/"/g,'&quot;'); }
function fcleFirstName(name){
  if(typeof firstName === 'function') return firstName(name);
  return String(name || 'Student').split(' ')[0] || 'Student';
}
function fcleIdleStay(){ try { if(typeof idleStay === 'function') idleStay(); } catch(e){} }

/* ---------- storage (device-first localStorage; same pattern as the
   SAT Math drills — swap these two functions for the wsGuardedSet /
   fastTestAnswersKey pattern if cloud persistence is wanted later) ---------- */
function fcleStoreKey(kind, id, studentId){ return 'fcle-' + kind + ':' + id + ':' + studentId; }
function fcleStoreGet(kind, id, studentId){
  try {
    var raw = window.localStorage.getItem(fcleStoreKey(kind, id, studentId));
    return raw ? JSON.parse(raw) : null;
  } catch(e){ return null; }
}
function fcleStoreSet(kind, id, studentId, value){
  try { window.localStorage.setItem(fcleStoreKey(kind, id, studentId), JSON.stringify(value)); } catch(e){}
}

/* ---------- item selection ---------- */
/* Diagnostic: fixed 20 items, 5 per domain — the odd-numbered FCLE
   sample items in each domain block. Fixed (not random) so the
   baseline is reproducible and the even-numbered items stay fresh
   for study and practice. ~20-30 minutes; timer set to 30:00. */
var FCLE_DIAGNOSTIC_IDS = ['fcle-01','fcle-03','fcle-05','fcle-07','fcle-09',
  'fcle-11','fcle-13','fcle-15','fcle-17','fcle-19',
  'fcle-21','fcle-23','fcle-25','fcle-27','fcle-29',
  'fcle-31','fcle-33','fcle-35','fcle-37','fcle-39'];
function fcleById(id){
  for(var i = 0; i < FCLE_ALL_MC.length; i++) if(FCLE_ALL_MC[i].id === id) return FCLE_ALL_MC[i];
  return null;
}
function fcleDiagnosticItems(){
  return FCLE_DIAGNOSTIC_IDS.map(fcleById).filter(function(x){ return !!x; });
}
/* Study-set MC drill for one domain: every MC item in that domain
   EXCEPT the diagnostic items (so study never spoils the baseline). */
function fcleStudyItems(domain){
  var diag = {};
  FCLE_DIAGNOSTIC_IDS.forEach(function(id){ diag[id] = true; });
  return FCLE_ALL_MC.filter(function(it){ return it.domain === domain && !diag[it.id]; });
}
function fcleUscisForDomain(domain){
  return USCIS_100.filter(function(c){ return c.d === domain; });
}

/* Practice run: a full 80-question timed run.
   Pool: 40 FCLE sample + 44 usable Civics EOC = 84 MC items.
   Composition: all 40 FCLE (10/domain) + EOC items to bring each domain
   as close to 20 as the pool allows. The pool is short on d3 (7 EOC)
   and d4 (8 EOC), so a run lands at d1 20 / d2 20 / d3 17 / d4 18 = 75,
   and the last 5 slots are filled from leftover EOC items (d1/d2),
   rotating by run number so repeat runs vary. The results screen
   reports the ACTUAL per-domain counts, and the run card states
   plainly that the official pool is 4 items short of four full
   20-question domains — no invented items fill the gap. */
var FCLE_RUN_TARGET = 80;
function fcleComposeRun(runNo){
  var run = (typeof runNo === 'number' && runNo >= 1) ? runNo : 1;
  var byDomain = { d1:[], d2:[], d3:[], d4:[] };
  CIVICS_EOC_ITEMS.forEach(function(it){ byDomain[it.domain].push(it); });
  var items = FCLE_SAMPLE_ITEMS.slice();
  var counts = { d1:10, d2:10, d3:10, d4:10 };
  var leftovers = [];
  ['d1','d2','d3','d4'].forEach(function(dom){
    var need = 20 - counts[dom];
    var pool = byDomain[dom];
    var take = Math.min(need, pool.length);
    for(var i = 0; i < take; i++) items.push(pool[i]);
    for(var j = take; j < pool.length; j++) leftovers.push(pool[j]);
    counts[dom] += take;
  });
  /* Rotate leftovers by run number so run 2+ holds out different items. */
  var rot = (run - 1) % Math.max(1, leftovers.length);
  var ordered = leftovers.slice(rot).concat(leftovers.slice(0, rot));
  var fill = FCLE_RUN_TARGET - items.length;
  for(var k = 0; k < fill && k < ordered.length; k++){
    items.push(ordered[k]);
    counts[ordered[k].domain] += 1;
  }
  /* Deterministic shuffle: same run number always gives the same order,
     so a run can be retaken and compared. (Seeded by run number.) */
  var seed = run * 2654435761 % 4294967296;
  function rnd(){ seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
  for(var s = items.length - 1; s > 0; s--){
    var t = Math.floor(rnd() * (s + 1));
    var tmp = items[s]; items[s] = items[t]; items[t] = tmp;
  }
  return { runNo: run, items: items, counts: counts, total: items.length };
}
function fcleRunHistory(studentId){
  var out = [];
  for(var r = 1; r <= 12; r++){
    var rec = fcleStoreGet('run', 'run' + r, studentId);
    if(rec) out.push(rec);
  }
  return out;
}

/* ---------- visibility gating ----------
   Dec 10, 2026: CLEP American Government is the route (Option C),
   exam Mar-Apr 2027, remote at home. Study sets open Mon Jan 11,
   2027, so the material (Constitution, founding documents,
   institutions, landmark cases) is fresh for the CLEP sitting.
   Before Jan 11 the card does not render. Diagnostic: Fri Jan 22,
   2027 (Friday rule; moved from Fri Jan 8 on Dec 10, 2026 to lighten
   the heaviest Friday), or a later Friday if not yet taken. Practice
   runs: Wednesdays, one per week Jan 13-Mar 31, 2027 (see
   FCLE_RUN_DATES) — Jocelyn's Dec 10, 2026 order, an explicit
   exception to the Friday rule. The FCLE itself is not scheduled;
   CLEP American Government (score 50+) closes the civic literacy
   requirement instead. Do NOT take POLS 2413 first: at UWF it would
   void the CLEP credit. */
var FCLE_PREP_START = '2027-01-11';
function fcleIsFriday(dateStr){
  var d = new Date(String(dateStr || '') + 'T12:00:00');
  return d.getDay() === 5;
}
function fclePrepOpen(dateStr){ return String(dateStr || '') >= FCLE_PREP_START; }

/* Practice-run schedule (Dec 10, 2026, Jocelyn's order): one run per
   Wednesday, Jan 13-Mar 31, 2027 — 12 Wednesdays for the 12 composable
   runs (run numbers 1-12; fcleComposeRun rotates the leftover pool by
   run number, so each Wednesday's run is a different mix). Explicit
   exception to the Friday rule: the runs are timed practice, not
   Friday test-day items. The diagnostic stays Friday-only. */
var FCLE_RUN_DATES = [
  { date: '2027-01-13', runNo: 1 },
  { date: '2027-01-20', runNo: 2 },
  { date: '2027-01-27', runNo: 3 },
  { date: '2027-02-03', runNo: 4 },
  { date: '2027-02-10', runNo: 5 },
  { date: '2027-02-17', runNo: 6 },
  { date: '2027-02-24', runNo: 7 },
  { date: '2027-03-03', runNo: 8 },
  { date: '2027-03-10', runNo: 9 },
  { date: '2027-03-17', runNo: 10 },
  { date: '2027-03-24', runNo: 11 },
  { date: '2027-03-31', runNo: 12 }
];
function fcleRunForDate(dateStr){
  for(var i = 0; i < FCLE_RUN_DATES.length; i++) if(FCLE_RUN_DATES[i].date === dateStr) return FCLE_RUN_DATES[i].runNo;
  return null;
}
function fcleIsWednesday(dateStr){
  var d = new Date(String(dateStr || '') + 'T12:00:00');
  return d.getDay() === 3;
}

/* ---------- scoring ---------- */
function fcleScore(items, answers){
  var per = { d1:{c:0,t:0}, d2:{c:0,t:0}, d3:{c:0,t:0}, d4:{c:0,t:0} };
  var correct = 0;
  items.forEach(function(it, i){
    per[it.domain].t += 1;
    if(answers[i] === it.answer){ per[it.domain].c += 1; correct += 1; }
  });
  return { correct: correct, total: items.length, per: per,
    pct: items.length ? Math.round(100 * correct / items.length) : 0 };
}
function fclePassLine(total){ return Math.ceil(total * 0.6); }

/* ---------- tutor (review / study only — never during a timed run) ---------- */
async function fcleAskTutor(item, question, studentName){
  if(typeof spTutorCall !== 'function') return null;
  var reading = item.q + '\nChoices: ' + item.choices.map(function(c, i){
    return String.fromCharCode(65 + i) + ') ' + c;
  }).join(' | ');
  if(reading.length > 1800) reading = reading.slice(0, 1800);
  try {
    return await spTutorCall({ mode: 'explain', subject: 'FCLE Prep',
      topic: FCLE_DOMAINS[item.domain].label,
      reading: reading, question: question, studentName: studentName || 'Student' });
  } catch(e){ return null; }
}

/* ---------- HTML builders ---------- */
function fcleDomainRowHTML(per){
  return ['d1','d2','d3','d4'].map(function(dom){
    var p = per[dom];
    var pct = p.t ? Math.round(100 * p.c / p.t) : 0;
    var flag = (p.t && pct < 60) ? ' \u2190 weakest \u2014 study this domain first' : '';
    return '<div style="font-size:14px;line-height:1.6;">' + fcleEsc(FCLE_DOMAINS[dom].label) + ': <strong>' + p.c + '/' + p.t + '</strong> (' + pct + '%)' + fcleEsc(flag) + '</div>';
  }).join('');
}

function fcleMCItemHTML(it, idx){
  var letters = ['A','B','C','D'];
  var opts = it.choices.map(function(c, i){
    return '<label style="display:block;font-size:14.5px;line-height:1.5;padding:7px 9px;border:1px solid var(--line-light);border-radius:8px;margin-top:6px;cursor:pointer;">'
      + '<input type="radio" name="fcle-q' + idx + '" value="' + i + '" data-fcle-q="' + idx + '" data-fcle-choice="' + i + '" style="margin-right:8px;">'
      + '<strong>' + letters[i] + '.</strong> ' + fcleEsc(c) + '</label>';
  }).join('');
  var note = it.note ? '<div style="font-size:12.5px;color:var(--ink-soft);margin-top:6px;">' + fcleEsc(it.note) + '</div>' : '';
  return '<div data-fcle-item="' + fcleEscAttr(it.id) + '" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line-light);">'
    + '<div style="font-size:14.5px;line-height:1.55;"><strong>' + (idx + 1) + '.</strong> ' + fcleEsc(it.q) + '</div>'
    + opts + note
    + '<div data-fcle-mark="' + idx + '" style="font-size:14px;font-weight:700;margin-top:6px;"></div>'
    + '<div data-fcle-why="' + idx + '" style="font-size:13.5px;color:var(--ink-soft);margin-top:4px;line-height:1.5;"></div>'
    + '</div>';
}

/* Timed MC session (diagnostic or practice run). Tutor OFF while the
   timer runs; the review panel (with tutor) appears only after submit. */
function fcleTimedSessionHTML(session){
  var items = session.items.map(fcleMCItemHTML).join('');
  return '<div data-fcle-session="' + fcleEscAttr(session.key) + '">'
    + '<h3 style="margin:10px 0 4px;">' + fcleEsc(session.title) + '</h3>'
    + '<p style="font-size:13.5px;color:var(--ink-soft);line-height:1.55;margin:0 0 8px;">' + fcleEsc(session.subtitle) + '</p>'
    + '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">'
    + '<span style="font-size:15px;font-weight:700;">Time left: <span data-fcle-clock>--:--</span></span>'
    + '<span style="font-size:13px;color:var(--ink-soft);">Tutor is off during this timed sitting. It turns on for review after you submit.</span>'
    + '</div>'
    + '<div data-fcle-questions>' + items + '</div>'
    + '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">'
    + '<button type="button" class="btn btn-primary" data-fcle-submit>Submit and score</button>'
    + '<button type="button" class="btn btn-ghost" data-fcle-clear>Clear answers</button>'
    + '</div>'
    + '<div data-fcle-result style="margin-top:12px;"></div>'
    + '</div>';
}

function fcleWireTimedSession(root, session, student){
  var state = { answers: {}, timerId: null, endAt: 0, submitted: false };
  var clockEl = root.querySelector('[data-fcle-clock]');
  var resultEl = root.querySelector('[data-fcle-result]');
  var mins = session.minutes;
  state.endAt = Date.now() + mins * 60 * 1000;
  function fmt(ms){
    if(ms < 0) ms = 0;
    var s = Math.floor(ms / 1000);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function tick(){
    var left = state.endAt - Date.now();
    if(clockEl) clockEl.textContent = fmt(left);
    if(left <= 5 * 60 * 1000 && clockEl) clockEl.style.color = '#c2410c';
    if(left <= 0 && !state.submitted){ submit(true); return; }
    if(left > 0 && !state.submitted) fcleIdleStay();
  }
  state.timerId = setInterval(tick, 1000);
  /* Expose the timer so opening a different session can stop this one
     (otherwise an abandoned timer could auto-submit a discarded
     session and store a bogus 0-score record). */
  root.__fcleTimerId = state.timerId;
  tick();
  root.addEventListener('change', function(ev){
    var inp = ev.target && ev.target.matches ? ev.target : null;
    if(!inp || !inp.matches('[data-fcle-q]')) return;
    state.answers[Number(inp.getAttribute('data-fcle-q'))] = Number(inp.value);
  });
  root.querySelector('[data-fcle-clear]').addEventListener('click', function(){
    state.answers = {};
    root.querySelectorAll('input[type=radio]').forEach(function(r){ r.checked = false; });
    root.querySelectorAll('[data-fcle-mark]').forEach(function(m){ m.textContent = ''; });
    root.querySelectorAll('[data-fcle-why]').forEach(function(w){ w.textContent = ''; });
  });
  root.querySelector('[data-fcle-submit]').addEventListener('click', function(){ submit(false); });

  function submit(timeUp){
    if(state.submitted) return;
    state.submitted = true;
    clearInterval(state.timerId);
    var answers = session.items.map(function(it, i){ return (state.answers[i] == null) ? -1 : state.answers[i]; });
    var sc = fcleScore(session.items, answers);
    var pass = fclePassLine(session.items.length);
    var verdict = sc.correct >= pass
      ? 'Passing range (60% is ' + pass + '/' + session.items.length + ').'
      : 'Below the 60% pass line (' + pass + '/' + session.items.length + '). Study the weakest domain, then retake.';
    fcleStoreSet(session.storeKind, session.storeId, student.id,
      { kind: session.storeKind, date: new Date().toISOString().slice(0, 10),
        correct: sc.correct, total: session.items.length, pct: sc.pct, per: sc.per,
        runNo: session.runNo || null, timeUp: !!timeUp });
    /* Mark each item right/wrong; show the official `why` on FCLE items. */
    session.items.forEach(function(it, i){
      var mark = root.querySelector('[data-fcle-mark="' + i + '"]');
      var why = root.querySelector('[data-fcle-why="' + i + '"]');
      var ok = answers[i] === it.answer;
      if(mark){ mark.textContent = ok ? 'Correct' : (answers[i] === -1 ? 'Not answered \u2014 correct answer: ' + 'ABCD'[it.answer] : 'Not correct \u2014 correct answer: ' + 'ABCD'[it.answer]); mark.style.color = ok ? '#15803d' : '#c2410c'; }
      if(why && it.why) why.textContent = it.why;
      if(why && !it.why && !ok) why.textContent = 'Ask the tutor below about this one.';
    });
    var countsLine = session.counts
      ? '<div style="font-size:13px;color:var(--ink-soft);margin-top:6px;">This run\u2019s mix (official pool is short on Founding Documents and Landmark Cases, so the mix is not exactly 20 per domain): '
        + ['d1','d2','d3','d4'].map(function(d){ return FCLE_DOMAINS[d].short + ' ' + session.counts[d]; }).join(' \u00b7 ') + '.</div>' : '';
    resultEl.innerHTML = '<div style="border:1px solid var(--line-light);border-radius:10px;padding:12px;">'
      + '<div style="font-size:16px;font-weight:700;">Score: ' + sc.correct + '/' + sc.total + ' (' + sc.pct + '%)' + (timeUp ? ' \u2014 time ran out' : '') + '</div>'
      + '<div style="font-size:14px;margin-top:4px;">' + fcleEsc(verdict) + '</div>'
      + '<div style="margin-top:8px;">' + fcleDomainRowHTML(sc.per) + '</div>' + countsLine
      + '<div style="margin-top:10px;"><label style="font-size:14px;">Ask the tutor about a missed question (tutor is on now for review):<br>'
      + '<input type="text" data-fcle-review-q placeholder="e.g. Why is Marbury the answer here?" style="width:100%;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:14.5px;margin-top:6px;box-sizing:border-box;">'
      + '<span style="font-size:12.5px;color:var(--ink-soft);">Pick the question number, then ask. The tutor explains; it will not hand you the answer key.</span></label>'
      + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center;">'
      + '<select data-fcle-review-item style="padding:8px;border:1.5px solid var(--line-light);border-radius:8px;font-size:14px;">'
      + session.items.map(function(it, i){ return '<option value="' + i + '">Q' + (i + 1) + ' \u2014 ' + fcleEscAttr(FCLE_DOMAINS[it.domain].short) + '</option>'; }).join('')
      + '</select>'
      + '<button type="button" class="btn btn-primary" data-fcle-review-ask>Ask tutor</button></div>'
      + '<div data-fcle-review-out style="font-size:14px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>'
      + '</div>';
    var askBtn = resultEl.querySelector('[data-fcle-review-ask]');
    if(askBtn) askBtn.addEventListener('click', async function(){
      var qEl = resultEl.querySelector('[data-fcle-review-q]');
      var sel = resultEl.querySelector('[data-fcle-review-item]');
      var out = resultEl.querySelector('[data-fcle-review-out]');
      var q = qEl ? qEl.value.trim() : '';
      var item = session.items[Number(sel ? sel.value : 0)];
      if(!q || !item) { if(out) out.textContent = 'Type a question first.'; return; }
      if(out) out.textContent = 'Asking the tutor\u2026';
      var text = await fcleAskTutor(item, q, fcleFirstName(student.name));
      if(out) out.textContent = text || 'The tutor is offline right now. Re-read the \u201cwhy\u201d line above the question, or ask again later.';
    });
  }
}

/* ---------- study sets (tutor ON throughout) ---------- */
function fcleStudySetHTML(domain, student, dateStr){
  var items = fcleStudyItems(domain);
  var cards = USCIS_100.filter(function(c){ return c.d === domain; });
  var open = fclePrepOpen(dateStr);
  var docs = FCLE_STUDY_DOCS.filter(function(x){ return x.d === domain; });
  var cases = domain === 'd4' ? FCLE_STUDY_CASES : [];
  var principles = domain === 'd1' ? FCLE_STUDY_PRINCIPLES : [];
  var laws = domain === 'd4' ? FCLE_STUDY_LAWS : [];
  var execs = domain === 'd4' ? FCLE_STUDY_EXEC : [];
  var constRef = domain === 'd2'
    ? '<div style="margin-top:12px;"><strong>Constitution at a glance</strong>'
      + '<div style="font-size:14px;line-height:1.6;margin-top:4px;">Article I: legislative (Congress \u2014 House + Senate). Article II: executive (President). Article III: judicial (courts). Article IV: states, full faith and credit, new states. Article V: amendment process. Article VI: Supremacy Clause. Article VII: ratification.</div>'
      + '<div style="font-size:14px;line-height:1.6;margin-top:4px;">Key clauses: Supremacy, Commerce, Necessary and Proper (Elastic), Due Process, Equal Protection, Full Faith and Credit, Emoluments, First Amendment clauses. Amendments to know cold: 1\u201310 (Bill of Rights), 13 (no slavery), 14 (citizenship, due process, equal protection), 15 (vote regardless of race), 19 (women\u2019s vote), 24 (no poll tax), 26 (vote at 18). Selective incorporation: the 14th Amendment applies most Bill of Rights protections to the states.</div></div>' : '';
  var mcHTML = items.map(function(it, i){
    return '<div data-fcle-study-item="' + fcleEscAttr(it.id) + '" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line-light);">'
      + '<div style="font-size:14.5px;line-height:1.55;"><strong>' + (i + 1) + '.</strong> ' + fcleEsc(it.q) + '</div>'
      + it.choices.map(function(c, j){
          return '<button type="button" data-fcle-study-choice="' + i + ':' + j + '" style="display:block;width:100%;text-align:left;font-size:14.5px;line-height:1.5;padding:7px 9px;border:1px solid var(--line-light);border-radius:8px;margin-top:6px;background:#fff;cursor:pointer;">'
            + '<strong>' + 'ABCD'[j] + '.</strong> ' + fcleEsc(c) + '</button>';
        }).join('')
      + (it.note ? '<div style="font-size:12.5px;color:var(--ink-soft);margin-top:6px;">' + fcleEsc(it.note) + '</div>' : '')
      + '<div data-fcle-study-mark="' + i + '" style="font-size:14px;font-weight:700;margin-top:6px;"></div>'
      + '<div data-fcle-study-why="' + i + '" style="font-size:13.5px;color:var(--ink-soft);margin-top:4px;line-height:1.5;"></div>'
      + '</div>';
  }).join('');
  var flashHTML = cards.map(function(c){
    var vol = c.vol ? '<div style="font-size:13px;color:#92400e;background:#fef3c7;border-radius:8px;padding:8px;margin-top:6px;">Check this one: ' + fcleEsc(c.vol) + '</div>' : '';
    return '<div style="margin-top:12px;padding:10px;border:1px solid var(--line-light);border-radius:10px;">'
      + '<div style="font-size:14.5px;line-height:1.55;"><strong>USCIS ' + c.n + '.</strong> ' + fcleEsc(c.q) + '</div>'
      + '<div data-fcle-flash-a="' + c.n + '" style="display:none;font-size:14px;line-height:1.55;margin-top:6px;"><strong>Answer:</strong> ' + fcleEsc(c.a.join('; ')) + '</div>' + vol
      + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">'
      + '<button type="button" class="btn btn-ghost" data-fcle-flash-show="' + c.n + '">Show answer</button>'
      + '<button type="button" class="btn btn-ghost" data-fcle-flash-knew="' + c.n + '">I knew it</button>'
      + '<button type="button" class="btn btn-ghost" data-fcle-flash-missed="' + c.n + '">I missed it</button>'
      + '<span data-fcle-flash-mark="' + c.n + '" style="font-size:13.5px;font-weight:700;align-self:center;"></span>'
      + '</div></div>';
  }).join('');
  var studyHTML = ''
    + (principles.length ? '<div style="margin-top:12px;"><strong>Principles to know (Supplemental Guide)</strong><ul style="font-size:14px;line-height:1.6;margin:6px 0 0;padding-left:20px;">' + principles.map(function(p){ return '<li>' + fcleEsc(p) + '</li>'; }).join('') + '</ul></div>' : '')
    + constRef
    + docs.map(function(x){
        return '<div style="margin-top:12px;"><strong>' + fcleEsc(x.doc) + '</strong><ul style="font-size:14px;line-height:1.6;margin:6px 0 0;padding-left:20px;">' + x.points.map(function(p){ return '<li>' + fcleEsc(p) + '</li>'; }).join('') + '</ul></div>';
      }).join('')
    + cases.map(function(x){
        return '<div style="margin-top:10px;font-size:14px;line-height:1.55;"><strong>' + fcleEsc(x.c) + '</strong> \u2014 ' + fcleEsc(x.h) + '</div>';
      }).join('')
    + laws.map(function(g){
        return '<div style="margin-top:10px;font-size:14px;line-height:1.55;"><strong>' + fcleEsc(g.group) + ':</strong> ' + fcleEsc(g.items.join('; ')) + '</div>';
      }).join('')
    + execs.map(function(g){
        return '<div style="margin-top:10px;font-size:14px;line-height:1.55;"><strong>' + fcleEsc(g.group) + ':</strong> ' + fcleEsc(g.items.join('; ')) + '</div>';
      }).join('');
  if(!open){
    return '<div data-fcle-study="' + fcleEscAttr(domain) + '">'
      + '<h3 style="margin:10px 0 4px;">' + fcleEsc(FCLE_DOMAINS[domain].label) + ' \u2014 study set</h3>'
      + '<p style="font-size:14px;line-height:1.55;">This study set opens <strong>Jan 11, 2027</strong>, ahead of the Spring 2027 CLEP American Government sitting (Mar-Apr, remote at home). The diagnostic is Fri Jan 22, 2027.</p></div>';
  }
  return '<div data-fcle-study="' + fcleEscAttr(domain) + '">'
    + '<h3 style="margin:10px 0 4px;">' + fcleEsc(FCLE_DOMAINS[domain].label) + ' \u2014 study set</h3>'
    + '<p style="font-size:13.5px;color:var(--ink-soft);line-height:1.55;margin:0 0 8px;">Tutor is on throughout. Practice questions give instant feedback; USCIS cards are recall (say the answer, then check yourself); study cards come from the FLDOE Supplemental Guide and the founding documents themselves.</p>'
    + '<div style="margin-top:6px;"><strong>What to know</strong>' + studyHTML + '</div>'
    + '<div style="margin-top:14px;"><strong>Practice questions (' + items.length + ')</strong>' + mcHTML + '</div>'
    + '<div style="margin-top:14px;"><strong>USCIS recall cards (' + cards.length + ')</strong>'
    + '<div style="font-size:13px;color:var(--ink-soft);">Self-marked: tap \u201cI knew it\u201d or \u201cI missed it\u201d after you check the answer. Your counts save on this device.</div>'
    + flashHTML + '</div>'
    + '<div style="margin-top:14px;"><strong>Ask the tutor</strong><br>'
    + '<input type="text" data-fcle-study-q placeholder="Ask about this domain\u2026" style="width:100%;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:14.5px;margin-top:6px;box-sizing:border-box;">'
    + '<button type="button" class="btn btn-primary" data-fcle-study-ask style="margin-top:8px;">Ask tutor</button>'
    + '<div data-fcle-study-out style="font-size:14px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>'
    + '</div>';
}

function fcleStopStageTimer(stage){
  if(stage && stage.__fcleTimerId){ clearInterval(stage.__fcleTimerId); stage.__fcleTimerId = null; }
}

function fcleWireStudySet(root, domain, student){
  /* The stage element is reused across sessions: attach the delegated
     click handler ONCE and resolve the current domain from the DOM on
     every click, so opening a second study set cannot double-fire
     toggles or tutor calls. */
  if(!root.__fcleStudyWired){
    root.__fcleStudyWired = true;
    root.addEventListener('click', async function(ev){
    var t = ev.target;
    if(!t || !t.getAttribute) return;
    var wrap = root.querySelector('[data-fcle-study]');
    var curDomain = wrap ? wrap.getAttribute('data-fcle-study') : domain;
    var items = fcleStudyItems(curDomain);
    var choice = t.getAttribute('data-fcle-study-choice');
    if(choice){
      var parts = choice.split(':');
      var i = Number(parts[0]), j = Number(parts[1]);
      var it = items[i];
      if(!it) return;
      var mark = root.querySelector('[data-fcle-study-mark="' + i + '"]');
      var why = root.querySelector('[data-fcle-study-why="' + i + '"]');
      var ok = j === it.answer;
      if(mark){ mark.textContent = ok ? 'Correct' : 'Not correct \u2014 correct answer: ' + 'ABCD'[it.answer]; mark.style.color = ok ? '#15803d' : '#c2410c'; }
      if(why) why.textContent = it.why || (ok ? '' : 'Ask the tutor below about this one.');
      return;
    }
    var show = t.getAttribute('data-fcle-flash-show');
    if(show){
      var a = root.querySelector('[data-fcle-flash-a="' + show + '"]');
      if(a) a.style.display = a.style.display === 'none' ? 'block' : 'none';
      return;
    }
    var knew = t.getAttribute('data-fcle-flash-knew');
    var missed = t.getAttribute('data-fcle-flash-missed');
    var n = knew || missed;
    if(n){
      var markEl = root.querySelector('[data-fcle-flash-mark="' + n + '"]');
      fcleStoreSet('flash', curDomain + ':' + n, student.id, { knew: !!knew, date: new Date().toISOString().slice(0, 10) });
      if(markEl){ markEl.textContent = knew ? 'Knew it' : 'Missed \u2014 review again'; markEl.style.color = knew ? '#15803d' : '#c2410c'; }
      return;
    }
    if(t.hasAttribute('data-fcle-study-ask')){
      var qEl = root.querySelector('[data-fcle-study-q]');
      var out = root.querySelector('[data-fcle-study-out]');
      var q = qEl ? qEl.value.trim() : '';
      if(!q){ if(out) out.textContent = 'Type a question first.'; return; }
      if(out) out.textContent = 'Asking the tutor\u2026';
      var text = null;
      if(typeof spTutorCall === 'function'){
        try { text = await spTutorCall({ mode: 'explain', subject: 'FCLE Prep',
          topic: FCLE_DOMAINS[curDomain].label, reading: q.slice(0, 1800),
          question: q, studentName: fcleFirstName(student.name) }); } catch(e){ text = null; }
      }
      if(out) out.textContent = text || 'The tutor is offline right now. Try again later.';
    }
    });
  }
  /* Restore saved flashcard self-marks. */
  USCIS_100.filter(function(c){ return c.d === domain; }).forEach(function(c){
    var rec = fcleStoreGet('flash', domain + ':' + c.n, student.id);
    var markEl = root.querySelector('[data-fcle-flash-mark="' + c.n + '"]');
    if(rec && markEl){ markEl.textContent = rec.knew ? 'Knew it' : 'Missed \u2014 review again'; markEl.style.color = rec.knew ? '#15803d' : '#c2410c'; }
  });
}

/* ---------- board card ---------- */
function fcleCardHTML(student, dateStr){
  var open = fclePrepOpen(dateStr);
  var diag = fcleStoreGet('diag', 'baseline', student.id);
  var runs = fcleRunHistory(student.id);
  var diagLine = diag
    ? '<div style="font-size:14px;margin-top:6px;">Last diagnostic: <strong>' + diag.correct + '/' + diag.total + ' (' + diag.pct + '%)</strong> on ' + fcleEsc(diag.date || '') + '.</div>'
    : '<div style="font-size:14px;margin-top:6px;">No diagnostic taken yet.</div>';
  var runLine = runs.length
    ? '<div style="font-size:14px;margin-top:4px;">Practice runs: ' + runs.map(function(r){ return 'Run ' + (r.runNo || '?') + ' ' + r.correct + '/' + r.total + ' (' + r.pct + '%)'; }).join(' \u00b7 ') + '</div>'
    : '';
  var gateNote = open ? '' : '<div style="font-size:13.5px;color:var(--ink-soft);margin-top:6px;">Study sets open Mon Jan 11, 2027, ahead of the Spring 2027 CLEP American Government sitting (Mar-Apr, remote at home). The diagnostic is Fri Jan 22, 2027. Practice runs are on Wednesdays, Jan 13-Mar 31, 2027 (one per week). The FCLE itself is not scheduled: CLEP American Government (score 50+) closes the civic literacy requirement instead. Do not take POLS 2413 first \u2014 at UWF it would void the CLEP credit.</div>';
  var showDiag = (dateStr === '2027-01-22') || (fcleIsFriday(dateStr) && !diag);
  var runNo = fcleRunForDate(dateStr);
  var showRun = open && fcleIsWednesday(dateStr) && runNo !== null;
  var studyBtns = ['d1','d2','d3','d4'].map(function(d){
    return '<button type="button" class="btn btn-ghost" data-fcle-study-open="' + d + '"' + (open ? '' : ' disabled') + '>' + fcleEsc(FCLE_DOMAINS[d].short) + '</button>';
  }).join(' ');
  return '<div class="card" data-fcle-card style="margin-top:12px;">'
    + '<div style="font-weight:700;font-size:15.5px;">CLEP American Government prep \u2014 Daniel only</div>'
    + '<div style="font-size:13.5px;color:var(--ink-soft);line-height:1.55;margin-top:4px;">CLEP American Government: about 100 questions in 90 minutes; UWF awards POS 2041 (3 credits) for a score of 50+. Sit Mar-Apr 2027, remote at home. These study sets use official FCLE sample items, released Civics EOC items, and USCIS 100 civics questions to cover the same ground: Constitution, founding documents, institutions, landmark cases.</div>'
    + diagLine + runLine + gateNote
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">'
    + (showDiag ? '<button type="button" class="btn btn-primary" data-fcle-diag-open>Take the diagnostic (20 questions, 30 min)</button>' : '')
    + (showRun ? '<button type="button" class="btn btn-primary" data-fcle-run-open>Start practice run ' + runNo + ' (80 questions, 160 min)</button>' : '')
    + '</div>'
    + (open ? '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center;"><span style="font-size:14px;">Study sets:</span>' + studyBtns + '</div>' : '')
    + '<div data-fcle-stage style="margin-top:6px;"></div>'
    + '</div>';
}

function wireFcleCard(root, student, dateStr){
  var stage = root.querySelector('[data-fcle-stage]');
  if(!stage) return;
  function openDiag(){
    fcleStopStageTimer(stage);
    stage.innerHTML = fcleTimedSessionHTML({
      key: 'diag', title: 'FCLE diagnostic \u2014 baseline',
      subtitle: '20 questions (5 per domain) from the official FLDOE sample items. 30 minutes. Tutor is off during the diagnostic; it turns on for review after you submit. This measures the baseline so weak domains are identified \u2014 it is not graded.',
      items: fcleDiagnosticItems(), minutes: 30,
      storeKind: 'diag', storeId: 'baseline', runNo: null, counts: null });
    fcleWireTimedSession(stage, {
      items: fcleDiagnosticItems(), minutes: 30,
      storeKind: 'diag', storeId: 'baseline', runNo: null, counts: null }, student);
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function openRun(scheduledRun){
    fcleStopStageTimer(stage);
    /* On a scheduled Wednesday the run number comes from the schedule
       (FCLE_RUN_DATES). Retaking the same run number is fine: the
       composition is deterministic, so a retake compares fairly.
       Anywhere else, take the next uncompleted run. */
    var nextRun;
    if(typeof scheduledRun === 'number' && scheduledRun >= 1){
      nextRun = scheduledRun;
    } else {
      nextRun = 1;
      var done = fcleRunHistory(student.id).map(function(r){ return r.runNo || 0; });
      while(done.indexOf(nextRun) !== -1) nextRun++;
    }
    var comp = fcleComposeRun(nextRun);
    var counts = comp.counts;
    stage.innerHTML = fcleTimedSessionHTML({
      key: 'run' + nextRun, title: 'FCLE practice run ' + nextRun + ' \u2014 full 80 questions',
      subtitle: '160 minutes, with a break at 80 minutes. This run uses the FCLE-format item pool (80 questions across the four domains), not the CLEP format: the real CLEP sitting is about 100 questions in 90 minutes. Treat the run as timed domain coverage under pressure, not a CLEP simulation. Tutor is off during the run; it turns on for review after you submit. Mix this run: Democracy ' + counts.d1 + ', Constitution ' + counts.d2 + ', Founding Docs ' + counts.d3 + ', Landmark Cases ' + counts.d4 + '. The official item pool is 4 questions short of four full 20-question domains, so the mix is close to \u2014 not exactly \u2014 four full domains. Repeat runs reuse items; a rising score partly reflects familiarity.',
      items: comp.items, minutes: 160,
      storeKind: 'run', storeId: 'run' + nextRun, runNo: nextRun, counts: counts });
    fcleWireTimedSession(stage, {
      items: comp.items, minutes: 160,
      storeKind: 'run', storeId: 'run' + nextRun, runNo: nextRun, counts: counts }, student);
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function openStudy(domain){
    fcleStopStageTimer(stage);
    stage.innerHTML = fcleStudySetHTML(domain, student, dateStr);
    fcleWireStudySet(stage, domain, student);
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  root.addEventListener('click', function(ev){
    var t = ev.target;
    if(!t || !t.hasAttribute) return;
    if(t.hasAttribute('data-fcle-diag-open')) openDiag();
    else if(t.hasAttribute('data-fcle-run-open')) openRun(fcleRunForDate(dateStr));
    else if(t.hasAttribute('data-fcle-study-open')) openStudy(t.getAttribute('data-fcle-study-open'));
  });
}
