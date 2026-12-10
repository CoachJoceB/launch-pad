/* ===== TIMED ESSAYS — WORKSPACE SNIPPET (Workstream 4, staging only) =====
   Self-contained. Load AFTER prompts.js and rubric.js, in index.html scope.
   Depends on index.html globals that already exist there (verified Dec 10,
   2026 in preview/index.html):
     esc / escAttr (line ~2003/2019), firstName (~2021),
     storageGet / storageSet (~994/1074, Supabase-backed),
     spTutorCall (~2246, POSTs {mode, subject, topic, reading, question,
       studentName} to the spanish-tutor edge function),
     idleStay (~10407, keeps the Live session alive while writing).
   Every dependency is guarded: in the standalone harness
   (timed-essay-workspace.html) local fallbacks are defined instead.
   Pattern mirrors the FAST engine: overlay div appended to document.body
   (id timedEssayOverlay, like fastTestOverlay at line ~5233), launch
   buttons wired by wireTimedEssayLaunch(board) the way
   wireTestingDayLaunch wires [data-fasttest].

   RULES OF THIS WORKSPACE (do not soften at integration):
   1. 120 minutes, hard clock. Reading time is inside the 120 minutes,
      exactly like the real B.E.S.T. Writing session. At 0:00 the draft
      auto-submits and the writing area locks. (Deliberate difference
      from FAST tests, whose timer is a soft warning only.)
   2. NO tutor during the timed draft. The tutor box appears only AFTER
      submit, in the revision phase, for revising the draft. Same
      no-answer contract as the worksheet/FAST tutor: it explains, it
      does not write the essay.
   3. Paste is blocked in the writing area (same anti-cheat as
      worksheets). The essay must be typed.
   4. The timed draft is preserved untouched. Revision edits a separate
      copy (revisedDraft). The rubric scores the TIMED draft.
   5. Development caps at 2 without citation — enforced in the scoring
      code (rubric.js bestWritingScore) AND shown as a warning in the UI.
   Camera gate: intentionally NOT added here. FAST tests gate on camera +
   screen share; a Saturday home essay is a parent-supervised rehearsal
   and the parent decides. See INTEGRATION.md. ======================= */

(function(){
  "use strict";
  if(typeof TIMED_ESSAY_PROMPTS === "undefined" || typeof BEST_WRITING_RUBRIC === "undefined"){
    if(typeof console !== "undefined") console.warn("[timed-essay] prompts.js / rubric.js must load first.");
    return;
  }

  var SESSION_MINUTES = 120;
  var SESSION_MS = SESSION_MINUTES * 60 * 1000;

  /* --- safe access to index.html globals (fallbacks in harness) --- */
  function _esc(s){ return (typeof esc === "function") ? esc(s) : String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function _escAttr(s){ return (typeof escAttr === "function") ? escAttr(s) : _esc(s).replace(/"/g,"&quot;"); }
  function _firstName(n){ return (typeof firstName === "function") ? firstName(n) : String(n || "").trim().split(/\s+/)[0] || ""; }
  function _idleStay(){ if(typeof idleStay === "function"){ try { idleStay(); } catch(e){} } }
  function _storeGet(key){
    if(typeof storageGet === "function") return storageGet(key).catch(function(){ return null; });
    try { return Promise.resolve(JSON.parse(localStorage.getItem(key) || "null")); } catch(e){ return Promise.resolve(null); }
  }
  function _storeSet(key, value){
    if(typeof storageSet === "function") return storageSet(key, value).catch(function(){});
    try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){}
    return Promise.resolve();
  }
  function _tutorCall(payload){
    if(typeof spTutorCall === "function") return spTutorCall(payload);
    return Promise.resolve(null);
  }

  function essayKey(essayId, studentId){ return "timed-essay:" + essayId + ":" + studentId; }
  function scoreKey(essayId, studentId){ return "timed-essay-score:" + essayId + ":" + studentId; }
  function wordCount(t){ var w = String(t || "").trim().split(/\s+/).filter(Boolean); return t && t.trim() ? w.length : 0; }
  function fmtClock(ms){
    ms = Math.max(0, ms);
    var s = Math.floor(ms / 1000);
    var m = Math.floor(s / 60), ss = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss;
  }

  /* --- board card (rendered inside the weekend branch of renderBoardInner;
         see INTEGRATION.md for the exact insertion point) --- */
  function timedEssayCardHTML(essay, student, status){
    var st = "";
    if(status && status.status === "submitted") st = "Draft submitted" + (status.wordCount ? " · " + status.wordCount + " words" : "") + ". Open to revise and score.";
    else if(status && status.status === "timed") st = "Timed draft in progress — open to resume. The clock keeps running from when you started.";
    else if(status && status.status === "scored") st = "Scored. Open to review, revise, and re-score.";
    else st = "Not started yet.";
    return '<div class="card" style="margin-bottom:10px;">'
      + '<div style="font-weight:700;">' + _esc(_firstName(student.name)) + ' <span style="font-weight:400;font-size:13px;color:var(--ink-soft);">(' + _esc(student.grade || "") + ')</span></div>'
      + '<div style="margin-top:6px;">\u270D\uFE0F Timed Essay — ' + _esc(essay.title) + '</div>'
      + '<div style="font-size:13px;color:var(--ink-soft);margin-top:4px;">120 minutes, timed. Read the sources, then write an argumentative essay. No tutor while the clock runs.</div>'
      + '<div style="font-size:13px;color:var(--ink-soft);margin-top:4px;" data-timedessay-status="' + _escAttr(essay.id) + '">' + _esc(st) + '</div>'
      + '<div style="margin-top:10px;"><button type="button" class="btn btn-primary" data-timedessay="' + _escAttr(essay.id) + '" data-student="' + _escAttr(student.id) + '" style="padding:8px 16px;">'
      + (status && status.status === "timed" ? "Resume timed essay" : status && (status.status === "submitted" || status.status === "scored") ? "Open essay — revise and score" : "Start timed essay")
      + '</button></div></div>';
  }

  /* Wires [data-timedessay] buttons inside a board element. Call after the
     board HTML is set, mirroring wireTestingDayLaunch(board). */
  function wireTimedEssayLaunch(board){
    if(!board) return;
    board.querySelectorAll("[data-timedessay]").forEach(function(btn){
      btn.addEventListener("click", function(){
        _idleStay();
        timedEssayLaunch(btn.dataset.timedessay, btn.dataset.student);
      });
    });
  }

  /* --- session state (one overlay at a time) --- */
  var cur = null; /* { essay, student, session, endAt, timerId, phase } */

  function sourcesHTML(essay){
    return essay.sources.map(function(src){
      var paras = src.paras.map(function(p){
        return '<p style="margin:8px 0;">' + _esc(p) + '</p>';
      }).join("");
      return '<details style="margin-bottom:10px;"><summary style="cursor:pointer;font-weight:700;font-size:14px;">Source ' + src.n + ': ' + _esc(src.title) + ' — ' + _esc(src.author) + '</summary>'
        + '<div style="max-height:300px;overflow:auto;margin-top:8px;padding:10px 12px;background:#fff;border:1.5px solid var(--line-light);border-radius:8px;font-size:14px;line-height:1.6;">'
        + paras
        + (src.footnote ? '<p style="font-size:12.5px;color:var(--ink-soft);margin:8px 0 0;">' + _esc(src.footnote) + '</p>' : '')
        + '<p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">' + _esc(src.credit) + '</p>'
        + '</div></details>';
    }).join("");
  }

  function rubricPanelHTML(saved){
    var r = BEST_WRITING_RUBRIC;
    var html = '<div style="background:#fff;border:1.5px solid var(--amber);border-radius:10px;padding:12px 14px;margin-bottom:12px;">'
      + '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">Score it — ' + _esc(r.name) + '</div>'
      + '<div style="font-size:14px;line-height:1.5;margin-top:6px;">Score the <strong>timed draft</strong> (not the revision), 1–4 in each domain, 12 total. A response earns a score point by showing <strong>most</strong> of that point\u2019s descriptors, not all of them.</div>'
      + '<div style="font-size:14px;line-height:1.5;margin-top:8px;background:#fff8e6;border:1.5px solid var(--amber);border-radius:8px;padding:8px 12px;"><strong>Citation rule:</strong> ' + _esc(r.citationRule) + ' If the essay never cites a source, Development cannot go above 2 — the scoring below enforces this automatically.</div>';
    r.domains.forEach(function(d){
      var label = r.domainLabels[d];
      html += '<div style="margin-top:12px;"><div style="font-weight:700;font-size:14px;">' + _esc(label) + ' <span style="font-weight:400;color:var(--ink-soft);font-size:12.5px;">— ' + _esc(r.selfChecks[d]) + '</span></div>';
      [1,2,3,4].forEach(function(pt){
        var checked = saved && parseInt(saved[d], 10) === pt ? " checked" : "";
        html += '<label style="display:block;font-size:13.5px;line-height:1.45;margin-top:6px;"><input type="radio" name="te-score-' + d + '" value="' + pt + '"' + checked + '> <strong>' + pt + ' — ' + _esc(r.scoreLabels[pt]) + ':</strong> ' + _esc(r.descriptors[d][pt].join(" ")) + '</label>';
      });
      html += '</div>';
    });
    html += '<div style="margin-top:12px;display:flex;gap:16px;flex-wrap:wrap;font-size:14px;">'
      + '<label><input type="checkbox" id="te-cited"' + (saved && saved.hasCitation ? " checked" : "") + '> My essay cites its sources (by name or as Source 1/2/3)</label>'
      + '<label><input type="checkbox" id="te-counter"' + (saved && saved.hasCounterclaim ? " checked" : "") + '> My essay answers a counterclaim with evidence</label></div>'
      + '<div id="te-score-out" style="margin-top:10px;font-size:15px;font-weight:700;"></div>'
      + '<div style="margin-top:8px;"><button type="button" class="btn btn-primary" data-te-save-score="1" style="padding:7px 14px;">Save score</button> <span id="te-score-saved" style="font-size:13px;color:var(--ink-soft);margin-left:8px;"></span></div>'
      + '</div>';
    return html;
  }

  function readScoreForm(overlay){
    var s = { purpose: 0, development: 0, language: 0 };
    ["purpose","development","language"].forEach(function(d){
      var el = overlay.querySelector('input[name="te-score-' + d + '"]:checked');
      s[d] = el ? parseInt(el.value, 10) : 0;
    });
    var citedEl = overlay.querySelector("#te-cited");
    var counterEl = overlay.querySelector("#te-counter");
    s.hasCitation = !!(citedEl && citedEl.checked);
    s.hasCounterclaim = !!(counterEl && counterEl.checked);
    return s;
  }

  function renderScoreOut(overlay){
    var form = readScoreForm(overlay);
    var out = overlay.querySelector("#te-score-out");
    if(!out) return null;
    if(!form.purpose || !form.development || !form.language){
      out.textContent = "Pick a score in all three domains to see the total.";
      return null;
    }
    var res = bestWritingScore(form, form.hasCitation);
    var txt = "Total: " + res.total + " of 12  (Purpose/Structure " + res.scores.purpose + " · Development " + res.scores.development + " · Language " + res.scores.language + ")";
    if(res.capped) txt += " — Development capped at 2: no citation marked.";
    out.textContent = txt;
    if(res.capped){
      var warn = overlay.querySelector("#te-cap-warn");
      if(!warn){
        warn = document.createElement("div");
        warn.id = "te-cap-warn";
        warn.style.cssText = "margin-top:8px;background:#fdecea;border:1.5px solid #d93025;border-radius:8px;padding:8px 12px;font-size:13.5px;";
        warn.textContent = "Development capped at 2 — the essay does not cite its sources. Add citations in revision, then re-score.";
        out.parentNode.insertBefore(warn, out.nextSibling);
      }
    } else {
      var w = overlay.querySelector("#te-cap-warn");
      if(w) w.remove();
    }
    return res;
  }

  function tutorBoxHTML(){
    return '<div style="background:#fff;border:1.5px solid var(--amber);border-radius:10px;padding:12px 14px;margin-bottom:12px;"><div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;">Ask the tutor — revision only</div>'
      + '<div style="font-size:14.5px;line-height:1.5;">The timed draft is done, so the tutor is open now. Ask it to explain an idea or to point at a weak spot in your draft. The tutor helps you think; it will not rewrite the essay for you.</div>'
      + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><input type="text" id="te-tutor-q" placeholder="Example: How can I answer the counterclaim better?" style="flex:1;min-width:220px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;"><button type="button" class="btn btn-primary" data-te-tutor-ask="1" style="padding:7px 14px;">Ask</button></div>'
      + '<div id="te-tutor-answer" style="font-size:14.5px;line-height:1.55;margin-top:8px;white-space:pre-wrap;"></div></div>';
  }

  function overlayShell(essay, student, innerHTML){
    var old = document.getElementById("timedEssayOverlay");
    if(old) old.remove();
    var overlay = document.createElement("div");
    overlay.id = "timedEssayOverlay";
    overlay.innerHTML = '<div class="modal" style="max-width:860px;max-height:92vh;overflow:auto;">'
      + '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;"><div><div style="font-size:12.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-soft);">Timed essay · B.E.S.T. Writing</div>'
      + '<h3 style="margin:4px 0 0;">' + _esc(essay.title) + '</h3>'
      + '<div style="font-size:13px;color:var(--ink-soft);">' + _esc(_firstName(student.name)) + ' · ' + _esc(essay.dayLabel) + ' · 120 minutes · ' + _esc(essay.sourceDoc) + '</div></div>'
      + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><span id="te-timer" style="font-size:13px;font-weight:700;color:var(--ink-soft);">Time: 120:00</span><button type="button" class="btn btn-ghost" data-te-close="1" style="padding:7px 14px;">Close</button></div></div>'
      + '<div id="te-body" style="margin-top:12px;">' + innerHTML + '</div>'
      + '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector('[data-te-close]').addEventListener("click", function(){ closeOverlay(); });
    return overlay;
  }

  function closeOverlay(){
    if(cur && cur.timerId){ clearInterval(cur.timerId); cur.timerId = null; }
    var old = document.getElementById("timedEssayOverlay");
    if(old) old.remove();
    cur = null;
  }

  function startTimer(overlay){
    var timerEl = overlay.querySelector("#te-timer");
    function tick(){
      if(!cur) return;
      var left = cur.endAt - Date.now();
      if(timerEl) timerEl.textContent = "Time: " + fmtClock(left);
      if(left <= 30 * 60 * 1000 && left > 30 * 60 * 1000 - 1500 && timerEl) timerEl.style.color = "var(--orange-deep)";
      if(left <= 10 * 60 * 1000 && timerEl) timerEl.style.color = "#d93025";
      if(left <= 0){ submitTimedDraft(overlay, true); }
    }
    tick();
    cur.timerId = setInterval(tick, 1000);
  }

  function timedPhaseHTML(essay, session){
    var bullets = TIMED_ESSAY_TASK_BULLETS.map(function(b){ return "<li>" + _esc(b) + "</li>"; }).join("");
    return '<div style="background:#fff8e6;border:1.5px solid var(--amber);border-radius:8px;padding:8px 12px;font-size:13.5px;margin-bottom:12px;"><strong>The clock is running.</strong> Reading time counts inside the 120 minutes. The tutor is closed until you submit. Pasting is off — type your essay. Your draft saves itself as you write.</div>'
      + '<div style="font-size:15px;line-height:1.55;"><strong>Prompt:</strong> ' + _esc(essay.prompt) + '</div>'
      + '<div style="font-size:14px;line-height:1.5;margin-top:8px;">Your essay must be based on this prompt and topic, and it must incorporate ideas and evidence found in the sources provided. Use your best writing to complete an essay that:</div>'
      + '<ul style="font-size:14px;line-height:1.5;margin:6px 0 12px 20px;">' + bullets + '</ul>'
      + '<div style="font-size:14px;">Write your multiparagraph essay to an academic audience.</div>'
      + '<div style="margin-top:12px;"><div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--orange-deep);font-weight:600;margin-bottom:6px;">Sources — read first, then write</div>'
      + sourcesHTML(essay) + '</div>'
      + '<div style="margin-top:6px;"><label for="te-draft" style="font-weight:700;font-size:14px;">Your essay</label> <span id="te-words" style="font-size:13px;color:var(--ink-soft);"></span>'
      + '<textarea id="te-draft" rows="16" style="width:100%;margin-top:6px;padding:10px 12px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;line-height:1.6;box-sizing:border-box;" placeholder="Type your essay here. Start with your position, then build the argument from the sources.">' + _esc(session && session.timedDraft ? session.timedDraft : "") + '</textarea></div>'
      + '<div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:10px;"><span style="font-size:13px;color:var(--ink-soft);align-self:center;">Submitting ends the timed draft. You can still revise afterwards — the timed draft is kept as-is.</span><button type="button" class="btn btn-primary" data-te-submit="1" style="padding:8px 16px;">Submit timed draft</button></div>';
  }

  function saveSession(){
    if(!cur) return Promise.resolve();
    cur.session.wordCount = wordCount(cur.session.timedDraft);
    return _storeSet(essayKey(cur.essay.id, cur.student.id), cur.session);
  }

  function submitTimedDraft(overlay, auto){
    if(!cur || cur.phase !== "timed") return;
    if(cur.timerId){ clearInterval(cur.timerId); cur.timerId = null; }
    var ta = overlay.querySelector("#te-draft");
    if(ta) cur.session.timedDraft = ta.value;
    cur.session.status = "submitted";
    cur.session.submittedAt = new Date().toISOString();
    cur.session.autoSubmitted = !!auto;
    cur.session.revisedDraft = cur.session.timedDraft;
    cur.phase = "submitted";
    saveSession().then(function(){ renderRevisionPhase(overlay); });
  }

  function renderRevisionPhase(overlay){
    if(!cur) return;
    var essay = cur.essay, session = cur.session;
    var timerEl = overlay.querySelector("#te-timer");
    if(timerEl) timerEl.textContent = autoSubmittedNote(session);
    var body = overlay.querySelector("#te-body");
    body.innerHTML = '<div style="background:#eef7ee;border:1.5px solid #2e7d32;border-radius:8px;padding:10px 12px;font-size:14px;margin-bottom:12px;"><strong>Timed draft submitted' + (session.autoSubmitted ? " (time ran out — auto-submitted)" : "") + '.</strong> ' + wordCount(session.timedDraft) + ' words. This draft is now locked and is the one the rubric scores. Revise a copy below, with the tutor if you want.</div>'
      + '<details style="margin-bottom:12px;"><summary style="cursor:pointer;font-weight:700;font-size:14px;">Your timed draft (locked — ' + wordCount(session.timedDraft) + ' words)</summary><div style="max-height:260px;overflow:auto;margin-top:8px;padding:10px 12px;background:#fff;border:1.5px solid var(--line-light);border-radius:8px;font-size:14.5px;line-height:1.6;white-space:pre-wrap;">' + _esc(session.timedDraft || "(blank)") + '</div></details>'
      + '<div style="margin-bottom:12px;"><label for="te-revised" style="font-weight:700;font-size:14px;">Revised draft (untimed — your working copy)</label>'
      + '<textarea id="te-revised" rows="12" style="width:100%;margin-top:6px;padding:10px 12px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;line-height:1.6;box-sizing:border-box;">' + _esc(session.revisedDraft || "") + '</textarea>'
      + '<div style="margin-top:8px;"><button type="button" class="btn btn-primary" data-te-save-revision="1" style="padding:7px 14px;">Save revised draft</button> <span id="te-rev-saved" style="font-size:13px;color:var(--ink-soft);margin-left:8px;"></span></div></div>'
      + tutorBoxHTML()
      + '<div id="te-rubric-wrap"></div>'
      + '<div style="font-size:13px;color:var(--ink-soft);">Scored student responses for the January prompt are in the FLDOE sampler linked above — compare after scoring, not before writing. <a href="' + _escAttr(essay.sourceUrl) + '" target="_blank" rel="noopener">Open the official source document</a>.</div>';
    var saveRev = body.querySelector("[data-te-save-revision]");
    if(saveRev) saveRev.addEventListener("click", function(){
      var ta = body.querySelector("#te-revised");
      cur.session.revisedDraft = ta ? ta.value : cur.session.revisedDraft;
      saveSession().then(function(){
        var s = body.querySelector("#te-rev-saved");
        if(s) s.textContent = "Saved.";
      });
    });
    wireTutor(body);
    _storeGet(scoreKey(essay.id, cur.student.id)).then(function(saved){
      var wrap = body.querySelector("#te-rubric-wrap");
      if(!wrap || !cur) return;
      wrap.innerHTML = rubricPanelHTML(saved || null);
      wireRubric(wrap);
      renderScoreOut(overlay);
    });
  }

  function autoSubmittedNote(session){
    return session.autoSubmitted ? "Time up — auto-submitted" : "Submitted";
  }

  function wireTutor(body){
    var ask = body.querySelector("[data-te-tutor-ask]");
    if(!ask) return;
    ask.addEventListener("click", function(){
      var qEl = body.querySelector("#te-tutor-q");
      var aEl = body.querySelector("#te-tutor-answer");
      var q = qEl ? qEl.value.trim() : "";
      if(!q){ if(aEl) aEl.textContent = "Type a question first."; return; }
      ask.disabled = true;
      if(aEl) aEl.textContent = "Asking the tutor...";
      /* Same call contract as the FAST/worksheet tutor (spTutorCall mode
         'explain'). The tutor reads the student's own draft, not the
         answer key. NOTE: whether the deployed edge function handles
         subject 'B.E.S.T. Writing' is NOT yet verified — see
         INTEGRATION.md. If it returns null, the fallback text below
         shows and nothing is lost. */
      _tutorCall({ mode: "explain", subject: "B.E.S.T. Writing", topic: cur.essay.title + " — timed essay revision", reading: cur.session.timedDraft, question: q, studentName: _firstName(cur.student.name) || "Student" })
        .then(function(text){
          if(aEl){
            if(text) aEl.textContent = text;
            else aEl.textContent = "The tutor is not connected yet. Use the rubric below and your notes for now.";
          }
          ask.disabled = false;
        });
    });
  }

  function wireRubric(wrap){
    var overlay = document.getElementById("timedEssayOverlay");
    wrap.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(function(el){
      el.addEventListener("change", function(){ renderScoreOut(overlay); });
    });
    var saveBtn = wrap.querySelector("[data-te-save-score]");
    if(saveBtn) saveBtn.addEventListener("click", function(){
      var res = renderScoreOut(overlay);
      var form = readScoreForm(overlay);
      if(!res){
        var s = wrap.querySelector("#te-score-saved");
        if(s) s.textContent = "Pick a score in all three domains first.";
        return;
      }
      var rec = { purpose: res.scores.purpose, development: res.scores.development, language: res.scores.language, total: res.total, hasCitation: form.hasCitation, hasCounterclaim: form.hasCounterclaim, capped: res.capped, scoredAt: new Date().toISOString() };
      _storeSet(scoreKey(cur.essay.id, cur.student.id), rec).then(function(){
        if(cur) cur.session.status = "scored";
        saveSession();
        var s2 = wrap.querySelector("#te-score-saved");
        if(s2) s2.textContent = "Score saved: " + res.total + " of 12.";
      });
    });
  }

  function timedEssayLaunch(essayId, studentId){
    var essay = timedEssayById(essayId);
    if(!essay) return;
    /* student lookup mirrors fastTestLaunch: prefer the board's student
       list; fall back to a minimal object so the standalone harness works. */
    var student = null;
    try {
      var list = (typeof visibleStudents === "function") ? visibleStudents() : [];
      for(var i = 0; i < list.length; i++){ if(String(list[i].id) === String(studentId)) student = list[i]; }
    } catch(e){}
    if(!student) student = { id: studentId, name: "Student", grade: "10th" };
    _idleStay();
    _storeGet(essayKey(essay.id, student.id)).then(function(saved){
      var session = saved || { status: "new", timedDraft: "", revisedDraft: "", startedAt: null, submittedAt: null, autoSubmitted: false, wordCount: 0 };
      cur = { essay: essay, student: student, session: session, endAt: 0, timerId: null, phase: "new" };
      if(session.status === "submitted" || session.status === "scored"){
        cur.phase = "submitted";
        var overlay = overlayShell(essay, student, "");
        renderRevisionPhase(overlay);
        return;
      }
      /* Timed phase (new or resume). Resume keeps the original clock:
         endAt is recomputed from startedAt so closing the tab does not
         buy extra time. */
      if(session.status === "timed" && session.startedAt){
        cur.endAt = new Date(session.startedAt).getTime() + SESSION_MS;
        if(cur.endAt <= Date.now()){
          cur.phase = "timed";
          var ov0 = overlayShell(essay, student, "");
          submitTimedDraft(ov0, true);
          return;
        }
      } else {
        session.status = "timed";
        session.startedAt = new Date().toISOString();
        cur.endAt = Date.now() + SESSION_MS;
        saveSession();
      }
      cur.phase = "timed";
      var overlay2 = overlayShell(essay, student, timedPhaseHTML(essay, session));
      var ta = overlay2.querySelector("#te-draft");
      var wordsEl = overlay2.querySelector("#te-words");
      function refreshWords(){ if(wordsEl) wordsEl.textContent = wordCount(ta.value) + " words"; }
      if(ta){
        refreshWords();
        ta.addEventListener("input", function(){
          cur.session.timedDraft = ta.value;
          refreshWords();
          clearTimeout(ta._saveT);
          ta._saveT = setTimeout(saveSession, 1500);
        });
        /* Paste blocked — same anti-cheat as worksheets. */
        ["paste", "drop"].forEach(function(ev){
          ta.addEventListener(ev, function(e){ e.preventDefault(); });
        });
      }
      var submitBtn = overlay2.querySelector("[data-te-submit]");
      if(submitBtn) submitBtn.addEventListener("click", function(){ submitTimedDraft(overlay2, false); });
      startTimer(overlay2);
    });
  }

  /* Public surface for index.html integration. */
  window.timedEssayCardHTML = timedEssayCardHTML;
  window.wireTimedEssayLaunch = wireTimedEssayLaunch;
  window.timedEssayLaunch = timedEssayLaunch;
  window.timedEssaySessionMinutes = SESSION_MINUTES;
})();
