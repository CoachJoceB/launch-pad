/* SAT Phase 1 Week 1 drills, Daniel only, Jan 4-7, 2027 (staging).
   Source: ~/workspace/your_files/dj-sat-phase1-week1-drills-jan4-8.md
   Baseline practice SAT Dec 14, 2026: 670, 44 blanks. Phase 1 goal is
   completion and pacing: hard time cap per question, guess and move,
   zero blanks. Answers stay hidden until the drill is finished.
   Follows the sat-grammar-snippet.js pattern: board card plus modal,
   storageGet/storageSet for answers, self-wiring delegated listener.
   Friday Jan 8 Bluebook already exists on the Friday test list and is
   not duplicated here. No em dashes in user-facing strings. */

var SAT_PHASE1_DAILY = 'Daily, 25 minutes: vocabulary 15 minutes (dubious, concise, dilapidated, bolster, jubilant, essential, ambiguous, reluctant, arid, deliberate; roots and sentences) and math formulas 10 minutes (circle, arc, sector, trig ratios, slope, percent change).';

/* Week 1 rotation decision (Jocelyn, Dec 14, 2026): Phase 1 replaces
   that week's full SAT rotation Mon-Thu for Daniel (s3) that week only,
   including Mon Jan 4 SAT Math orientation. Fri Jan 8 is unchanged.
   The replaced drill data is kept in sat_grammar_drills_912.js /
   sat_math_drills.js; delete an entry here to restore that slot.
   Later weeks are not listed, so they render normally. */
var SAT_PHASE1_REPLACED_SLOTS = {
  '2027-01-04': 'math',    /* SAT Math orientation */
  '2027-01-05': 'grammar', /* sat-gr-01 boundaries: linking clauses */
  '2027-01-06': 'math',    /* Foundations: Algebra, linear equations */
  '2027-01-07': 'grammar'  /* sat-gr-02 boundaries: commas vs semicolons */
};
function satPhase1ReplacesSlot(studentId, dateStr, kind){
  return studentId === 's3' && SAT_PHASE1_REPLACED_SLOTS[dateStr] === kind;
}

var SAT_PHASE1_WEEK1 = [
  { id: 'p1-mon', date: '2027-01-04', title: 'SAT Phase 1: Reading and Writing pacing, grammar first',
    teach: 'Teach first, 5 minutes: scan the module and do grammar and transitions before long reading. They are faster points. At 70 seconds, pick your best guess, flag it in your head, and move. Zero blanks.',
    cap: 70, type: 'mc',
    items: [
      { q: 'The committee, along with its advisors, ___ meeting on Friday.', choices: ['are','is','were','have been'], answer: 1, why: 'The subject is committee, singular. The phrase along with its advisors does not change it.' },
      { q: 'Each of the players brought ___ own water bottle.', choices: ['their','his or her','its','they'], answer: 1, why: 'Each is singular, so the pronoun must be singular.' },
      { q: 'The novel was long; ___, she finished it in two days.', choices: ['therefore','however','similarly','for example'], answer: 1, why: 'Long but finished fast is a contrast, so however.' },
      { q: 'Running through the park, ___.', choices: ['the trees were beautiful','Maria saw the trees','it was raining','the path was wet'], answer: 1, why: 'The opener needs a person doing the running right after the comma.' },
      { q: 'Neither the coach nor the players ___ aware of the schedule change.', choices: ['was','were','is','has been'], answer: 1, why: 'With neither/nor, the verb matches the nearer subject, players.' },
      { q: 'The data shows a clear trend. ___, researchers remain cautious.', choices: ['Consequently','Nevertheless','In addition','Specifically'], answer: 1, why: 'Clear trend but still cautious is a contrast.' },
      { q: 'She is one of those athletes who ___ every morning.', choices: ['trains','train','training','has train'], answer: 1, why: 'Who refers to athletes, plural, so train.' },
      { q: 'The book, which was written in 1920, ___ still widely read.', choices: ['are','is','were','be'], answer: 1, why: 'The subject is book, singular.' },
      { q: 'He studied hard; as a result, ___.', choices: ['he passed the exam','passing the exam','the exam passed','to pass'], answer: 0, why: 'After the semicolon you need a complete sentence.' },
      { q: 'Between you and ___, this plan will work.', choices: ['I','me','myself','mine'], answer: 1, why: 'After a preposition like between, use me.' },
      { q: 'The team celebrated ___ victory after the final game.', choices: ["it's",'its',"its'",'it'], answer: 1, why: 'Its shows possession. It is with an apostrophe means it is.' },
      { q: 'She wanted to win; ___, she practiced daily.', choices: ['however','therefore','meanwhile','otherwise'], answer: 1, why: 'Wanting to win caused the practice, so therefore.' }
    ] },
  { id: 'p1-tue', date: '2027-01-05', title: 'SAT Phase 1: Math geometry block',
    teach: 'Lesson first, 15 minutes: circle equation (x-h)^2+(y-k)^2=r^2, arc length = (theta/360) x 2 x pi x r, sector area, right triangle trig SOHCAHTOA, triangle angle sum, parallel lines. Desmos is allowed. At 95 seconds, write your best guess and move. Zero blanks. Type answers like 2pi, 5/13, or 55, 145 for two-part questions.',
    cap: 95, type: 'grid',
    items: [
      { q: 'A circle has equation (x-3)^2+(y+2)^2=25. What is its radius?', accept: ['5'], answerText: '5', why: 'r^2 = 25, so r = 5.' },
      { q: 'A circle with radius 6 has a central angle of 60 degrees. What is the arc length, in terms of pi?', accept: ['2pi'], answerText: '2pi', why: '60/360 x 2 x pi x 6 = 2pi.' },
      { q: 'In a right triangle, legs are 6 and 8. What is the hypotenuse?', accept: ['10'], answerText: '10', why: '6-8-10 triangle.' },
      { q: 'An angle measures 35 degrees. What is its complement, then its supplement? Type both, like 55, 145.', accept: ['55,145'], answerText: '55, 145', why: 'Complement adds to 90, supplement adds to 180.' },
      { q: 'A triangle has angles 50 and 60 degrees. What is the third angle?', accept: ['70'], answerText: '70', why: 'Angles sum to 180.' },
      { q: 'In a right triangle, opposite side 5, hypotenuse 13. What is sin of the angle?', accept: ['5/13','0.38','0.385'], answerText: '5/13', why: 'Sin is opposite over hypotenuse.' },
      { q: 'A circle has diameter 10. What is its area, in terms of pi?', accept: ['25pi'], answerText: '25pi', why: 'Radius 5, area = pi x 25.' },
      { q: 'Two parallel lines are cut by a transversal. One angle is 110 degrees. What is its corresponding angle, then its same-side interior partner? Type both.', accept: ['110,70'], answerText: '110, 70', why: 'Corresponding angles match. Same-side interior angles sum to 180.' },
      { q: 'A sector of a circle radius 4 has central angle 90 degrees. What is its area, in terms of pi?', accept: ['4pi'], answerText: '4pi', why: '90/360 x pi x 16 = 4pi.' },
      { q: 'A rectangle has length 12 and width 5. What is its diagonal?', accept: ['13'], answerText: '13', why: '5-12-13 triangle.' },
      { q: 'Point (2,3) is reflected over the x-axis. What are the new coordinates? Type like (2,-3).', accept: ['(2,-3)','2,-3'], answerText: '(2,-3)', why: 'Over the x-axis, the y value flips sign.' },
      { q: 'A ladder 10 feet long leans against a wall, base 6 feet from the wall. How high does it reach, in feet?', accept: ['8','8feet'], answerText: '8 feet', why: '6-8-10 triangle.' }
    ] },
  { id: 'p1-wed', date: '2027-01-06', title: 'SAT Phase 1: Vocabulary in context and purpose/claims',
    teach: 'Teach first: cover the choices, predict your own word, then match the connotation. Vocabulary questions get 60 seconds each. Purpose and claims questions get 90 seconds each. Guess and move at the cap. Zero blanks.',
    cap: 60, type: 'mc',
    items: [
      { q: "The scientist's findings were ___; other labs could not repeat them.", choices: ['conclusive','dubious','celebrated','lengthy'], answer: 1, why: 'Not repeatable means doubtful, dubious.' },
      { q: 'She gave a ___ summary, covering only the main points.', choices: ['verbose','concise','vague','hostile'], answer: 1, why: 'Only main points means concise.' },
      { q: 'The old bridge was ___ and needed constant repair.', choices: ['sturdy','dilapidated','modern','narrow'], answer: 1, why: 'Old and needing repair means dilapidated.' },
      { q: 'His argument was ___ by strong evidence.', choices: ['undermined','bolstered','ignored','repeated'], answer: 1, why: 'Strong evidence supports, or bolsters, an argument.' },
      { q: 'The crowd was ___ after the announcement, cheering loudly.', choices: ['subdued','jubilant','confused','silent'], answer: 1, why: 'Cheering loudly means jubilant.' },
      { q: 'Water is ___ for all living things.', choices: ['optional','essential','harmful','scarce'], answer: 1, why: 'All living things need water, so essential.' },
      { q: 'The instructions were ___; nobody understood them.', choices: ['clear','ambiguous','brief','printed'], answer: 1, why: 'Nobody understood means ambiguous.' },
      { q: 'She was ___ to share her opinion, speaking only when asked.', choices: ['eager','reluctant','proud','ready'], answer: 1, why: 'Speaking only when asked means reluctant.' },
      { q: 'The desert landscape is ___, with little rain or vegetation.', choices: ['lush','arid','crowded','frozen'], answer: 1, why: 'Little rain means arid.' },
      { q: 'He made a ___ decision after weighing all options.', choices: ['hasty','deliberate','random','secret'], answer: 1, why: 'Weighing options means deliberate.' },
      { q: 'Passage: City trees lower summer temperatures by up to 5 degrees on shaded streets, according to a 2024 study of 12 cities. The authors note that benefits were largest in neighborhoods with the fewest trees. Main claim?', choices: ['Trees are expensive','Trees cool streets, most where trees are scarce','Studies are unreliable','Summer is hot'], answer: 1, why: 'The claim covers both the cooling and where it helps most.', cap: 90 },
      { q: 'Same passage. Author purpose?', choices: ['Entertain','Present evidence for planting trees','Criticize cities','Describe a study method'], answer: 1, why: 'Evidence about benefits supports planting.', cap: 90 },
      { q: 'Passage: Some argue homework builds discipline. Yet studies of elementary students show little academic benefit, while sleep loss is well documented. Author position?', choices: ['Homework always helps','Homework benefit is doubtful for young students','Sleep does not matter','Discipline is key'], answer: 1, why: 'Yet turns against the first claim for young students.', cap: 90 },
      { q: 'Same passage. The word Yet signals:', choices: ['addition','contrast','example','conclusion'], answer: 1, why: 'Yet signals contrast.', cap: 90 }
    ] },
  { id: 'p1-thu', date: '2027-01-07', title: 'SAT Phase 1: Math timed module skills',
    teach: 'Two-pass method: first pass, only questions you can start in 15 seconds. Flag the rest and come back. Use Desmos for systems and graphs, not by hand. At 95 seconds, write your best guess and move. Zero blanks. Tomorrow is the Bluebook test: same rules.',
    cap: 95, type: 'grid',
    items: [
      { q: 'If 3x+7=22, what is x?', accept: ['5'], answerText: '5', why: '3x = 15, so x = 5.' },
      { q: 'Solve the system: y=2x+1, y=x+5. What is x?', accept: ['4'], answerText: '4', why: '2x+1 = x+5, so x = 4. Desmos graphs this fast.' },
      { q: 'A shirt costs $40 after a 20% discount. What was the original price, in dollars?', accept: ['50','$50'], answerText: '$50', why: '40 is 80% of 50.' },
      { q: 'If f(x)=x^2-3x, what is f(4)?', accept: ['4'], answerText: '4', why: '16 - 12 = 4.' },
      { q: 'The ratio of boys to girls is 3:5. If there are 24 boys, how many girls?', accept: ['40'], answerText: '40', why: '24 is 3 x 8, so girls are 5 x 8.' },
      { q: 'What is the slope of the line through (1,2) and (4,11)?', accept: ['3'], answerText: '3', why: 'Rise 9 over run 3.' },
      { q: 'If 2^x=32, what is x?', accept: ['5'], answerText: '5', why: '2^5 = 32.' },
      { q: 'A car travels 180 miles in 3 hours. At that rate, how far in 5 hours, in miles?', accept: ['300','300miles'], answerText: '300 miles', why: '60 mph x 5 hours.' },
      { q: 'Expand: (x+3)(x-5). Type like x^2-2x-15.', accept: ['x^2-2x-15'], answerText: 'x^2-2x-15', why: 'FOIL: x^2 -5x +3x -15.' },
      { q: 'Mean of 4, 8, 10, 14 is?', accept: ['9'], answerText: '9', why: 'Sum 36 divided by 4.' },
      { q: 'Probability of rolling an even number on a standard die? Type a fraction or decimal.', accept: ['1/2','0.5','3/6'], answerText: '1/2', why: '3 even faces out of 6.' },
      { q: 'If x+y=10 and x-y=4, what is x?', accept: ['7'], answerText: '7', why: 'Add the equations: 2x = 14.' }
    ] }
];

function satP1Esc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function satP1EscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return satP1Esc(s).replace(/"/g, '&quot;');
}
function satP1DrillForDate(dateStr){
  for(var i = 0; i < SAT_PHASE1_WEEK1.length; i++){
    if(SAT_PHASE1_WEEK1[i].date === dateStr) return SAT_PHASE1_WEEK1[i];
  }
  return null;
}
function satP1Key(dateStr, studentId){ return 'sat-phase1-week1:' + dateStr + ':' + studentId; }
function satP1Eligible(student){
  /* Daniel only (s3), not the whole 912 band: these drills are tailored
     to his Dec 14, 2026 baseline. */
  return !!student && student.id === 's3';
}
function satP1Norm(raw){
  return String(raw == null ? '' : raw).toLowerCase().replace(/π/g, 'pi').replace(/\s+/g, '').replace(/,/g, ',');
}
function satP1GridCorrect(raw, item){
  var n = satP1Norm(raw);
  if(!n) return false;
  for(var i = 0; i < (item.accept || []).length; i++){
    if(satP1Norm(item.accept[i]) === n) return true;
  }
  return false;
}

/* Board card. Called from the student card builder in index.html next to
   satGrammarDrillCardHTML. Returns '' off Jan 4-7, 2027 and for every
   student except Daniel. */
function satPhase1CardHTML(studentId){
  var dateStr = (typeof state !== 'undefined' && state.dateStr) ? state.dateStr : '';
  var drill = satP1DrillForDate(dateStr);
  if(!drill) return '';
  var student = null;
  if(typeof state !== 'undefined' && state.students){
    for(var i = 0; i < state.students.length; i++){
      if(state.students[i].id === studentId){ student = state.students[i]; break; }
    }
  }
  if(!satP1Eligible(student)) return '';
  return '<div class="card" style="padding:12px 14px;">'
    + '<div class="word-badge">SAT Phase 1 Week 1 &middot; ' + drill.items.length + ' questions &middot; ' + drill.cap + ' sec cap</div>'
    + '<h3 style="margin:8px 0 4px;">' + satP1Esc(drill.title) + '</h3>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:0 0 8px;">Completion first: guess and move at the cap, zero blanks. Answers stay hidden until you finish.</p>'
    + '<p style="font-size:13px;line-height:1.5;margin:0 0 10px;color:var(--ink-soft);">' + satP1Esc(SAT_PHASE1_DAILY) + '</p>'
    + '<button type="button" class="btn btn-primary" data-sat-p1-open="' + satP1EscAttr(drill.id) + '" data-sat-p1-student="' + satP1EscAttr(studentId) + '">Start drill</button>'
    + '</div>';
}

function openSatPhase1Drill(drillId, studentId){
  var drill = null;
  for(var i = 0; i < SAT_PHASE1_WEEK1.length; i++){
    if(SAT_PHASE1_WEEK1[i].id === drillId){ drill = SAT_PHASE1_WEEK1[i]; break; }
  }
  if(!drill) return;
  var overlay = document.getElementById('satPhase1Overlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'satPhase1Overlay';
    overlay.innerHTML = '<div class="modal" style="max-width:640px;"><div id="sat-p1-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#sat-p1-body');
  var key = satP1Key(drill.date, studentId || 's3');
  var answers = {};   // idx -> choice index (mc) or typed string (grid)
  var times = {};     // idx -> seconds used
  var timedOut = {};  // idx -> true when the cap forced a move
  var queue = drill.items.map(function(_, idx){ return idx; });
  var timer = null, startedAt = 0, current = null;

  function stopTimer(){ if(timer){ clearInterval(timer); timer = null; } }
  function save(extra){
    var correct = 0;
    drill.items.forEach(function(item, idx){
      var ok = drill.type === 'mc' ? Number(answers[idx]) === item.answer : satP1GridCorrect(answers[idx], item);
      if(ok) correct++;
    });
    var rec = { answers: answers, times: times, timedOut: timedOut, correct: correct,
      total: drill.items.length, completedAt: new Date().toISOString() };
    if(extra) for(var k in extra) rec[k] = extra[k];
    if(typeof storageSet === 'function'){ try { storageSet(key, rec); } catch(e){} }
    return rec;
  }
  function header(extra){
    return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">SAT Phase 1 Week 1 &middot; ' + satP1Esc(drill.date) + '</div>'
      + '<h3 style="margin:8px 0 2px;">' + satP1Esc(drill.title) + '</h3>' + (extra || '') + '</div>'
      + '<button type="button" class="btn btn-ghost" data-sat-p1-close="1">Close</button></div>';
  }
  function wireClose(){
    var b = body.querySelector('[data-sat-p1-close]');
    if(b) b.addEventListener('click', function(){ stopTimer(); overlay.classList.remove('open'); });
  }
  function drawIntro(saved){
    stopTimer();
    var doneLine = (saved && saved.completedAt)
      ? '<p style="font-size:14px;margin:10px 0 0;"><strong>Last score: ' + saved.correct + ' of ' + saved.total + ' correct.</strong> You can run it again.</p>' : '';
    body.innerHTML = header('')
      + '<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;">' + satP1Esc(drill.teach) + '</p>'
      + '<p style="font-size:13.5px;line-height:1.5;margin:10px 0 0;color:var(--ink-soft);">' + satP1Esc(SAT_PHASE1_DAILY) + '</p>'
      + doneLine
      + '<div style="margin-top:14px;"><button type="button" class="btn btn-primary" data-sat-p1-start="1">Start, ' + drill.items.length + ' questions</button></div>';
    wireClose();
    body.querySelector('[data-sat-p1-start]').addEventListener('click', function(){
      answers = {}; times = {}; timedOut = {};
      queue = drill.items.map(function(_, idx){ return idx; });
      nextQuestion();
    });
  }
  function nextQuestion(){
    stopTimer();
    if(!queue.length){ drawReview(); return; }
    current = queue.shift();
    var item = drill.items[current];
    var cap = item.cap || drill.cap;
    var answeredCount = Object.keys(answers).length;
    var letters = ['A','B','C','D'];
    var inputHTML = '';
    if(drill.type === 'mc'){
      inputHTML = item.choices.map(function(choice, cIdx){
        return '<button type="button" class="btn btn-ghost" data-sat-p1-choice="' + cIdx + '" style="display:block;width:100%;text-align:left;margin-top:6px;white-space:normal;">'
          + letters[cIdx] + '. ' + satP1Esc(choice) + '</button>';
      }).join('');
    } else {
      inputHTML = '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">'
        + '<input type="text" id="sat-p1-input" placeholder="Type your answer" aria-label="Your answer" style="flex:1;min-width:200px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;">'
        + '<button type="button" class="btn btn-primary" data-sat-p1-submit="1">Answer and move</button></div>';
    }
    body.innerHTML = header('<div class="sub">Question ' + (answeredCount + 1) + ' of ' + drill.items.length
        + (queue.length ? ' &middot; ' + queue.length + ' after this' : '') + '</div>')
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">'
      + '<span style="font-size:13px;color:var(--ink-soft);">Guess and move at the cap. Zero blanks.</span>'
      + '<span id="sat-p1-clock" style="font-weight:700;font-size:18px;">' + cap + 's</span></div>'
      + '<p style="font-size:15.5px;line-height:1.6;margin:10px 0 4px;">' + satP1Esc(item.q) + '</p>'
      + inputHTML
      + '<div style="margin-top:12px;"><button type="button" class="btn btn-ghost" data-sat-p1-flag="1">Flag, come back later</button></div>';
    wireClose();
    startedAt = Date.now();
    var clock = body.querySelector('#sat-p1-clock');
    timer = setInterval(function(){
      var left = cap - Math.floor((Date.now() - startedAt) / 1000);
      if(clock) clock.textContent = Math.max(0, left) + 's';
      if(left <= 0){
        // Cap reached: record whatever is there, blank if nothing, and move.
        var input = body.querySelector('#sat-p1-input');
        answers[current] = drill.type === 'mc' ? -1 : (input ? input.value.trim() : '');
        times[current] = cap;
        timedOut[current] = true;
        nextQuestion();
      }
    }, 250);
    function record(value){
      answers[current] = value;
      times[current] = Math.min(cap, Math.round((Date.now() - startedAt) / 1000));
      nextQuestion();
    }
    body.querySelectorAll('[data-sat-p1-choice]').forEach(function(btn){
      btn.addEventListener('click', function(){ record(Number(btn.getAttribute('data-sat-p1-choice'))); });
    });
    var submit = body.querySelector('[data-sat-p1-submit]');
    if(submit) submit.addEventListener('click', function(){
      var input = body.querySelector('#sat-p1-input');
      record(input ? input.value.trim() : '');
    });
    var inputEl = body.querySelector('#sat-p1-input');
    if(inputEl){
      ['paste','drop'].forEach(function(ev){ inputEl.addEventListener(ev, function(e){ e.preventDefault(); }); });
      inputEl.focus();
    }
    body.querySelector('[data-sat-p1-flag]').addEventListener('click', function(){
      // Flagged questions return after the first pass, fresh cap.
      queue.push(current);
      nextQuestion();
    });
  }
  function drawReview(){
    stopTimer();
    var rec = save(null);
    var letters = ['A','B','C','D'];
    var blanks = 0, totalTime = 0;
    var rows = drill.items.map(function(item, idx){
      var ok = drill.type === 'mc' ? Number(answers[idx]) === item.answer : satP1GridCorrect(answers[idx], item);
      var blank = drill.type === 'mc' ? Number(answers[idx]) < 0 : !String(answers[idx] || '').trim();
      if(blank) blanks++;
      totalTime += Number(times[idx] || 0);
      var yours = blank ? 'blank' : (drill.type === 'mc' ? letters[Number(answers[idx])] : String(answers[idx]));
      var right = drill.type === 'mc' ? letters[item.answer] + '. ' + item.choices[item.answer] : item.answerText;
      var tagHTML = ok ? '' :
        '<div style="margin-top:6px;font-size:13px;">Error log tag: '
        + ['rule','concept','setup','arithmetic','time','guess'].map(function(t){
            return '<button type="button" class="btn btn-ghost" data-sat-p1-tag="' + idx + ':' + t + '" style="padding:3px 9px;margin:2px;">' + t + '</button>';
          }).join('') + '<span data-sat-p1-tagged="' + idx + '" style="font-weight:700;"></span></div>';
      return '<div style="margin-top:12px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
        + '<div style="font-size:13px;color:var(--ink-soft);">Question ' + (idx + 1) + ' &middot; ' + (times[idx] || 0) + 's' + (timedOut[idx] ? ' &middot; cap reached' : '') + '</div>'
        + '<p style="font-size:15px;line-height:1.55;margin:6px 0 4px;">' + satP1Esc(item.q) + '</p>'
        + '<div style="font-size:14px;line-height:1.55;">' + (ok ? '<strong>Correct.</strong>' : '<strong>Not quite.</strong> You said ' + satP1Esc(yours) + '. Answer: ' + satP1Esc(right) + '.')
        + ' ' + satP1Esc(item.why) + '</div>' + tagHTML + '</div>';
    }).join('');
    var avg = drill.items.length ? Math.round(totalTime / drill.items.length) : 0;
    body.innerHTML = header('')
      + '<p style="font-size:16px;margin:12px 0 0;"><strong>Score: ' + rec.correct + ' of ' + rec.total + ' correct.</strong> '
      + 'Blanks: ' + blanks + '. Average time: ' + avg + ' seconds per question.</p>'
      + '<p style="font-size:13.5px;color:var(--ink-soft);margin:6px 0 0;">Tag every miss in the error log below. Tags save with your score.</p>'
      + rows
      + '<div style="margin-top:14px;"><button type="button" class="btn btn-primary" data-sat-p1-again="1">Run it again</button></div>';
    wireClose();
    var tags = {};
    body.querySelectorAll('[data-sat-p1-tag]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-sat-p1-tag').split(':');
        tags[parts[0]] = parts[1];
        var slot = body.querySelector('[data-sat-p1-tagged="' + parts[0] + '"]');
        if(slot) slot.textContent = ' tagged: ' + parts[1];
        save({ tags: tags });
      });
    });
    body.querySelector('[data-sat-p1-again]').addEventListener('click', function(){ drawIntro(rec); });
  }
  if(typeof storageGet === 'function'){
    Promise.resolve().then(function(){ return storageGet(key); }).then(function(saved){
      drawIntro(saved || null);
    }).catch(function(){ drawIntro(null); });
  } else {
    drawIntro(null);
  }
  overlay.classList.add('open');
}

/* Self-wiring, same as sat-grammar-snippet.js. */
if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__satP1Wired){
  window.__satP1Wired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-sat-p1-open]') : null;
    if(b) openSatPhase1Drill(b.getAttribute('data-sat-p1-open'), b.getAttribute('data-sat-p1-student'));
  });
}
