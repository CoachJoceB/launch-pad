/* DJ curated review day, Wednesday Dec 16, 2026, Daniel (s3) only.
   Built Dec 15, 2026 from his Dec 14 practice SAT (670, 44 blanks,
   writing unattempted) and Dec 15 Enhanced ACT (composite 17, 2 blanks,
   guessing tails). All questions are original, written for this review.
   Priority order, about 70 minutes of questions plus breaks:
   grammar/writing, punctuation/clauses, functions, coordinate geometry,
   vocabulary, reading locating details. Same pattern as
   sat-phase1-week1.js: sequential, hard cap, guess and move, flag for
   second pass, answers hidden until finish, auto-grade, error-log tags.
   No em dashes in user-facing strings. */

var DJ_REVIEW_DATE = '2026-12-16';
var DJ_REVIEW_BLOCKS = [
  { id: 'rv-grammar', title: 'Block 1: SAT grammar and writing rules', cap: 70, type: 'mc',
    teach: 'These are the writing questions you never reached on Monday. Rule points are the fastest score on the test. Find the subject, check the verb, then pick. 70 seconds each, guess and move, zero blanks.',
    items: [
      { q: 'The box of old photographs ___ on the top shelf.', choices: ['sit','sits','are sitting','have sat'], answer: 1, why: 'Subject is box, singular. Of old photographs is extra.' },
      { q: 'She practiced every day; ___, her free throw percentage climbed.', choices: ['however','consequently','meanwhile','in contrast'], answer: 1, why: 'Practice caused the climb, so consequently.' },
      { q: 'The coach gave the playbook to Marcus and ___.', choices: ['I','me','myself','mine'], answer: 1, why: 'After to, use me.' },
      { q: 'Walking into the gym, ___.', choices: ['the lights were bright','the team started warmups','music was playing','the floor shined'], answer: 1, why: 'The opener needs someone walking in right after the comma.' },
      { q: 'Neither the rain nor the wind ___ the game.', choices: ['delay','delays','are delaying','have delayed'], answer: 1, why: 'Verb matches nearer subject, wind, singular.' },
      { q: 'The results were surprising. ___, the team stayed calm.', choices: ['Therefore','Nevertheless','Similarly','For instance'], answer: 1, why: 'Surprising but calm is a contrast.' },
      { q: 'Each of the essays ___ a strong opening line.', choices: ['have','has','are having','were having'], answer: 1, why: 'Each is singular.' },
      { q: 'He is taller than ___ on the roster.', choices: ['anyone else','anyone','everyone','someone'], answer: 0, why: 'Taller than anyone else, because he is on the roster too.' },
      { q: 'The museum, built in 1910, ___ thousands of visitors each year.', choices: ['attract','attracts','are attracting','were attracting'], answer: 1, why: 'Subject is museum, singular. Built in 1910 is extra.' },
      { q: 'She wanted a scholarship, ___ she kept her grades up.', choices: ['so','but','or','yet'], answer: 0, why: 'Wanting the scholarship caused the grades, so so.' }
    ] },
  { id: 'rv-punct', title: 'Block 2: ACT punctuation and clauses', cap: 45, type: 'mc',
    teach: 'ACT English speed round, 45 seconds each. Shortest correct answer usually wins. Two complete sentences need a period, semicolon, or comma plus a joining word. A comma alone cannot join them.',
    items: [
      { q: 'The trail was steep ___ we reached the top by noon.', choices: [',',';','; and',', however'], answer: 1, why: 'Two complete sentences with no joining word need a semicolon.' },
      { q: 'My brother, who lives in Ohio, ___ visiting this weekend.', choices: ['are','is','were','be'], answer: 1, why: 'Subject is brother, singular. Who lives in Ohio is extra.' },
      { q: 'She packed water, snacks ___ a map for the hike.', choices: [', and','; and',' and',';'], answer: 0, why: 'List of three items needs commas and and before the last.' },
      { q: 'The game ended late; ___, we still made the bus.', choices: ['however','therefore','similarly','for example'], answer: 0, why: 'Late but made it is a contrast.' },
      { q: 'Choose the correct sentence.', choices: ['Its raining outside.','It is raining outside, its cold.','It is raining outside.','Its cold and raining.'], answer: 2, why: 'It is is the full form. Its shows possession.' },
      { q: 'The players ___ uniforms were washed before the game.', choices: ['who\'s','whose','whos','who'], answer: 1, why: 'Whose shows possession.' },
      { q: 'Because the road was icy, ___.', choices: ['the drive took longer','driving slowly','it was cold','the car slid, slowly'], answer: 0, why: 'Because clause needs a complete main sentence after it.' },
      { q: 'She studied hard, she passed the test. Best fix?', choices: ['She studied hard; she passed the test.','She studied hard, she passed, the test.','She studied, hard she passed the test.','Leave as is.'], answer: 0, why: 'Comma splice fix: semicolon joins two complete sentences.' },
      { q: 'The dog barked at the mailman ___ ran to the fence.', choices: ['and','; and',', and','but,'], answer: 0, why: 'Same subject, two verbs, no comma needed before and.' },
      { q: '___ the bell rang, students left the room.', choices: ['After','After,','Because of','During'], answer: 0, why: 'After starts a time clause. No comma after After.' }
    ] },
  { id: 'rv-functions', title: 'Block 3: Functions', cap: 95, type: 'grid',
    teach: 'Functions were 0 of 6 on the ACT. Slow down and plug in. f(3) means replace every x with 3. Desmos can graph and evaluate. 95 seconds each, type your answer, guess and move.',
    items: [
      { q: 'If f(x) = 2x + 5, what is f(3)?', accept: ['11'], answerText: '11', why: '2(3) + 5 = 11.' },
      { q: 'If g(x) = x^2 - 4, what is g(-2)?', accept: ['0'], answerText: '0', why: '(-2)^2 - 4 = 4 - 4 = 0.' },
      { q: 'If f(x) = 3x - 1 and f(a) = 14, what is a?', accept: ['5'], answerText: '5', why: '3a - 1 = 14, so 3a = 15.' },
      { q: 'A table shows f(1)=4, f(2)=7, f(3)=10. If the pattern continues, what is f(5)?', accept: ['16'], answerText: '16', why: 'Adds 3 each time: f(4)=13, f(5)=16.' },
      { q: 'If h(x) = x^2 + 2x, what is h(3) - h(1)?', accept: ['12'], answerText: '12', why: 'h(3)=15, h(1)=3, difference 12.' },
      { q: 'The graph of y = f(x) passes through (2, 6). What is f(2)?', accept: ['6'], answerText: '6', why: 'Point (2,6) means input 2, output 6.' },
      { q: 'If f(x) = (x + 4) / 2, what is f(6)?', accept: ['5'], answerText: '5', why: '(6+4)/2 = 5.' },
      { q: 'If f(x) = 5 - x, for what x is f(x) = 0?', accept: ['5'], answerText: '5', why: '5 - x = 0, so x = 5. This is the x-intercept.' }
    ] },
  { id: 'rv-coord', title: 'Block 4: Coordinate geometry', cap: 95, type: 'grid',
    teach: 'Coordinate geometry was 0 of 5 on the ACT. Core moves: slope is rise over run, midpoint averages the points, distance is Pythagoras, parallel lines share slope. 95 seconds each.',
    items: [
      { q: 'What is the slope of the line through (0, 2) and (3, 8)?', accept: ['2'], answerText: '2', why: 'Rise 6 over run 3.' },
      { q: 'What is the midpoint of (2, 4) and (6, 10)? Type like (4,7).', accept: ['(4,7)','4,7'], answerText: '(4,7)', why: 'Average x: 4. Average y: 7.' },
      { q: 'What is the distance between (0, 0) and (3, 4)?', accept: ['5'], answerText: '5', why: '3-4-5 triangle.' },
      { q: 'Line y = 4x + 1. A parallel line has what slope?', accept: ['4'], answerText: '4', why: 'Parallel lines share slope.' },
      { q: 'Line y = 2x - 3. What is the y-intercept?', accept: ['-3'], answerText: '-3', why: 'In y = mx + b, b is the y-intercept.' },
      { q: 'Point (5, -1) is reflected over the y-axis. New coordinates? Type like (-5,-1).', accept: ['(-5,-1)','-5,-1'], answerText: '(-5,-1)', why: 'Over the y-axis, x flips sign.' },
      { q: 'A line has slope -1/2. A perpendicular line has what slope? Type a fraction or whole number.', accept: ['2'], answerText: '2', why: 'Perpendicular slopes are negative reciprocals.' },
      { q: 'Circle (x - 1)^2 + (y - 4)^2 = 9. What is the center? Type like (1,4).', accept: ['(1,4)','1,4'], answerText: '(1,4)', why: 'Center is (h, k) in (x-h)^2 + (y-k)^2 = r^2.' }
    ] },
  { id: 'rv-vocab', title: 'Block 5: Vocabulary in context', cap: 60, type: 'mc',
    teach: 'Cover the choices, predict your own word, match the connotation. 60 seconds each. This was your biggest attempted SAT weakness.',
    items: [
      { q: 'The instructions were so ___ that even beginners finished quickly.', choices: ['complex','straightforward','lengthy','technical'], answer: 1, why: 'Beginners finishing quickly means straightforward.' },
      { q: 'She was ___ about the results, refusing to celebrate early.', choices: ['cautious','joyful','careless','loud'], answer: 0, why: 'Refusing to celebrate early means cautious.' },
      { q: 'The old house had a ___ charm that new homes lacked.', choices: ['modern','distinctive','plain','costly'], answer: 1, why: 'Charm others lacked means distinctive.' },
      { q: 'His apology was ___; he took full responsibility.', choices: ['sincere','forced','brief','public'], answer: 0, why: 'Full responsibility means sincere.' },
      { q: 'The trail becomes ___ near the summit, with loose rocks everywhere.', choices: ['smooth','treacherous','crowded','shaded'], answer: 1, why: 'Loose rocks near a summit means treacherous, dangerous.' },
      { q: 'Water ___ through the cracked pipe all night.', choices: ['seeped','froze','boiled','vanished'], answer: 0, why: 'Slow leak through a crack is seeped.' },
      { q: 'The teacher gave a ___ explanation, using three examples.', choices: ['thorough','hasty','vague','silent'], answer: 0, why: 'Three examples means thorough.' },
      { q: 'Despite the noise, she remained ___ and finished her work.', choices: ['distracted','focused','annoyed','tired'], answer: 1, why: 'Despite noise, finishing means focused.' },
      { q: 'The medicine had a ___ effect, and he felt better within an hour.', choices: ['harmful','rapid','delayed','mild'], answer: 1, why: 'Better within an hour means rapid.' },
      { q: 'He made a ___ effort to arrive early, leaving an hour ahead.', choices: ['casual','deliberate','failed','secret'], answer: 1, why: 'Leaving an hour ahead on purpose means deliberate.' }
    ] },
  { id: 'rv-reading', title: 'Block 6: Reading, locating details', cap: 90, type: 'mc',
    teach: 'Locating details was 2 of 10 on the ACT. Keyword hunt: find the exact words in the passage, read that sentence only, answer from it. Do not reread everything. 90 seconds each.',
    items: [
      { q: 'Passage: The Pensacola lighthouse, built in 1859, stands 171 feet tall. Its light can be seen 27 miles at sea. Keepers once carried oil up 177 steps each night. Question: How many steps did keepers climb?', choices: ['171','27','177','1859'], answer: 2, why: 'Keyword steps points to 177 steps.' },
      { q: 'Same passage. In what year was the lighthouse built?', choices: ['171','1859','177','27'], answer: 1, why: 'Keyword built points to 1859.' },
      { q: 'Passage: Maria trained at dawn because the gym was empty then. She preferred silence to music, and she always finished with free throws, 50 in a row, before breakfast. Question: Why did Maria train at dawn?', choices: ['She liked music','The gym was empty','Breakfast was early','Free throws were easier'], answer: 1, why: 'Because the gym was empty then.' },
      { q: 'Same passage. How many free throws did she shoot?', choices: ['50','5','15','500'], answer: 0, why: '50 in a row.' },
      { q: 'Passage: The study followed 240 students for two years. Those who slept eight hours scored higher on memory tests than those who slept six. The authors warn that the study shows correlation, not proof of cause. Question: How many students were followed?', choices: ['2','8','240','6'], answer: 2, why: '240 students.' },
      { q: 'Same passage. What do the authors warn?', choices: ['Sleep does not matter','Correlation is not proof of cause','Memory tests are flawed','Students sleep too much'], answer: 1, why: 'Shows correlation, not proof of cause.' },
      { q: 'Passage: Coach Lee cut practice to 90 minutes after noticing late-season injuries. Scrimmages dropped from three a week to one, and film study replaced the extra court time. Question: What replaced extra court time?', choices: ['Scrimmages','Film study','Rest days','Weight room'], answer: 1, why: 'Film study replaced the extra court time.' },
      { q: 'Same passage. Why did Coach Lee cut practice?', choices: ['Gym was booked','Late-season injuries','Players asked','Season ended'], answer: 1, why: 'After noticing late-season injuries.' }
    ] }
];

function djRvEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function djRvEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return djRvEsc(s).replace(/"/g, '&quot;');
}
function djRvNorm(raw){
  return String(raw == null ? '' : raw).toLowerCase().replace(/π/g, 'pi').replace(/\s+/g, '');
}
function djRvGridCorrect(raw, item){
  var n = djRvNorm(raw);
  if(!n) return false;
  for(var i = 0; i < (item.accept || []).length; i++){
    if(djRvNorm(item.accept[i]) === n) return true;
  }
  return false;
}
function djRvKey(blockId, studentId){ return 'dj-review-day:' + DJ_REVIEW_DATE + ':' + blockId + ':' + studentId; }

/* Board card for the Dec 16 testing-day view. Daniel (s3) only. */
function djReviewDayCardHTML(studentId, dateStr){
  if(studentId !== 's3' || dateStr !== DJ_REVIEW_DATE) return '';
  var totalQ = 0;
  DJ_REVIEW_BLOCKS.forEach(function(b){ totalQ += b.items.length; });
  var rows = DJ_REVIEW_BLOCKS.map(function(b, i){
    return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-top:8px;flex-wrap:wrap;">'
      + '<div style="font-size:14px;"><strong>' + djRvEsc(b.title) + '</strong><br>'
      + '<span style="color:var(--ink-soft);font-size:13px;">' + b.items.length + ' questions &middot; ' + b.cap + ' sec cap &middot; '
      + (b.type === 'mc' ? 'tap an answer choice' : 'type your answer, then Answer and move') + '</span></div>'
      + '<button type="button" class="btn btn-primary" data-dj-rv-open="' + djRvEscAttr(b.id) + '" data-dj-rv-student="' + djRvEscAttr(studentId) + '">Start Block ' + (i + 1) + '</button></div>';
  }).join('');
  return '<div class="card" style="margin-bottom:10px;padding:12px 14px;">'
    + '<div class="word-badge">Curated review day &middot; ' + totalQ + ' questions &middot; about 70 minutes plus breaks</div>'
    + '<h3 style="margin:8px 0 4px;">SAT and ACT review, in priority order</h3>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:0;">Work the blocks in order. Take a 5 minute break after Block 2 and after Block 4. '
    + 'How you answer: multiple choice blocks, tap A, B, C, or D. Math blocks, type your answer in the box and tap Answer and move. '
    + 'The clock counts down each question. At the cap it records your guess and moves on, so guess before time runs out. '
    + 'Flag sends a question to a second pass. Answers and explanations appear only after you finish a block, with your score, blanks, and average time. Tag every miss in the error log.</p>'
    + rows
    + '<p style="font-size:13px;color:var(--ink-soft);margin:12px 0 0;">Optional after the blocks: redo missed questions in your Princeton Review account.</p>'
    + '</div>';
}

function openDjReviewBlock(blockId, studentId){
  var block = null;
  for(var i = 0; i < DJ_REVIEW_BLOCKS.length; i++){
    if(DJ_REVIEW_BLOCKS[i].id === blockId){ block = DJ_REVIEW_BLOCKS[i]; break; }
  }
  if(!block) return;
  var overlay = document.getElementById('djReviewOverlay');
  if(!overlay){
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'djReviewOverlay';
    overlay.innerHTML = '<div class="modal" style="max-width:640px;"><div id="dj-rv-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#dj-rv-body');
  var key = djRvKey(block.id, studentId || 's3');
  var answers = {}, times = {}, timedOut = {};
  var queue = block.items.map(function(_, idx){ return idx; });
  var timer = null, startedAt = 0, current = null;
  function stopTimer(){ if(timer){ clearInterval(timer); timer = null; } }
  function save(extra){
    var correct = 0;
    block.items.forEach(function(item, idx){
      var ok = block.type === 'mc' ? Number(answers[idx]) === item.answer : djRvGridCorrect(answers[idx], item);
      if(ok) correct++;
    });
    var rec = { answers: answers, times: times, timedOut: timedOut, correct: correct,
      total: block.items.length, completedAt: new Date().toISOString() };
    if(extra) for(var k in extra) rec[k] = extra[k];
    if(typeof storageSet === 'function'){ try { storageSet(key, rec); } catch(e){} }
    return rec;
  }
  function header(extra){
    return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">Review day &middot; ' + DJ_REVIEW_DATE + '</div>'
      + '<h3 style="margin:8px 0 2px;">' + djRvEsc(block.title) + '</h3>' + (extra || '') + '</div>'
      + '<button type="button" class="btn btn-ghost" data-dj-rv-close="1">Close</button></div>';
  }
  function wireClose(){
    var b = body.querySelector('[data-dj-rv-close]');
    if(b) b.addEventListener('click', function(){ stopTimer(); overlay.classList.remove('open'); });
  }
  function drawIntro(saved){
    stopTimer();
    var doneLine = (saved && saved.completedAt)
      ? '<p style="font-size:14px;margin:10px 0 0;"><strong>Last score: ' + saved.correct + ' of ' + saved.total + ' correct.</strong> You can run it again.</p>' : '';
    body.innerHTML = header('')
      + '<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;">' + djRvEsc(block.teach) + '</p>'
      + '<p style="font-size:13.5px;line-height:1.5;margin:10px 0 0;color:var(--ink-soft);">'
      + (block.type === 'mc' ? 'How you answer: tap A, B, C, or D. Tapping records your answer and moves to the next question.'
                             : 'How you answer: type your answer in the box, then tap Answer and move. Fractions like 5/13 and points like (4,7) are fine.')
      + ' Flag sends a question to a second pass. At the cap, your guess is recorded and the next question starts.</p>'
      + doneLine
      + '<div style="margin-top:14px;"><button type="button" class="btn btn-primary" data-dj-rv-start="1">Start, ' + block.items.length + ' questions</button></div>';
    wireClose();
    body.querySelector('[data-dj-rv-start]').addEventListener('click', function(){
      answers = {}; times = {}; timedOut = {};
      queue = block.items.map(function(_, idx){ return idx; });
      nextQuestion();
    });
  }
  function nextQuestion(){
    stopTimer();
    if(!queue.length){ drawReview(); return; }
    current = queue.shift();
    var item = block.items[current];
    var cap = item.cap || block.cap;
    var answeredCount = Object.keys(answers).length;
    var letters = ['A','B','C','D'];
    var inputHTML = '';
    if(block.type === 'mc'){
      inputHTML = item.choices.map(function(choice, cIdx){
        return '<button type="button" class="btn btn-ghost" data-dj-rv-choice="' + cIdx + '" style="display:block;width:100%;text-align:left;margin-top:6px;white-space:normal;">'
          + letters[cIdx] + '. ' + djRvEsc(choice) + '</button>';
      }).join('');
    } else {
      inputHTML = '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">'
        + '<input type="text" id="dj-rv-input" placeholder="Type your answer" aria-label="Your answer" style="flex:1;min-width:200px;padding:9px;border:1.5px solid var(--line-light);border-radius:8px;font-size:15px;">'
        + '<button type="button" class="btn btn-primary" data-dj-rv-submit="1">Answer and move</button></div>';
    }
    body.innerHTML = header('<div class="sub">Question ' + (answeredCount + 1) + ' of ' + block.items.length
        + (queue.length ? ' &middot; ' + queue.length + ' after this' : '') + '</div>')
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">'
      + '<span style="font-size:13px;color:var(--ink-soft);">Guess and move at the cap. Zero blanks.</span>'
      + '<span id="dj-rv-clock" style="font-weight:700;font-size:18px;">' + cap + 's</span></div>'
      + '<p style="font-size:15.5px;line-height:1.6;margin:10px 0 4px;">' + djRvEsc(item.q) + '</p>'
      + inputHTML
      + '<div style="margin-top:12px;"><button type="button" class="btn btn-ghost" data-dj-rv-flag="1">Flag, come back later</button></div>';
    wireClose();
    startedAt = Date.now();
    var clock = body.querySelector('#dj-rv-clock');
    timer = setInterval(function(){
      var left = cap - Math.floor((Date.now() - startedAt) / 1000);
      if(clock) clock.textContent = Math.max(0, left) + 's';
      if(left <= 0){
        var input = body.querySelector('#dj-rv-input');
        answers[current] = block.type === 'mc' ? -1 : (input ? input.value.trim() : '');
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
    body.querySelectorAll('[data-dj-rv-choice]').forEach(function(btn){
      btn.addEventListener('click', function(){ record(Number(btn.getAttribute('data-dj-rv-choice'))); });
    });
    var submit = body.querySelector('[data-dj-rv-submit]');
    if(submit) submit.addEventListener('click', function(){
      var input = body.querySelector('#dj-rv-input');
      record(input ? input.value.trim() : '');
    });
    var inputEl = body.querySelector('#dj-rv-input');
    if(inputEl){
      ['paste','drop'].forEach(function(ev){ inputEl.addEventListener(ev, function(e){ e.preventDefault(); }); });
      inputEl.focus();
    }
    body.querySelector('[data-dj-rv-flag]').addEventListener('click', function(){
      queue.push(current);
      nextQuestion();
    });
  }
  function drawReview(){
    stopTimer();
    var rec = save(null);
    var letters = ['A','B','C','D'];
    var blanks = 0, totalTime = 0;
    var rows = block.items.map(function(item, idx){
      var ok = block.type === 'mc' ? Number(answers[idx]) === item.answer : djRvGridCorrect(answers[idx], item);
      var blank = block.type === 'mc' ? Number(answers[idx]) < 0 : !String(answers[idx] || '').trim();
      if(blank) blanks++;
      totalTime += Number(times[idx] || 0);
      var yours = blank ? 'blank' : (block.type === 'mc' ? letters[Number(answers[idx])] : String(answers[idx]));
      var right = block.type === 'mc' ? letters[item.answer] + '. ' + item.choices[item.answer] : item.answerText;
      var tagHTML = ok ? '' :
        '<div style="margin-top:6px;font-size:13px;">Error log tag: '
        + ['rule','concept','setup','arithmetic','time','guess'].map(function(t){
            return '<button type="button" class="btn btn-ghost" data-dj-rv-tag="' + idx + ':' + t + '" style="padding:3px 9px;margin:2px;">' + t + '</button>';
          }).join('') + '<span data-dj-rv-tagged="' + idx + '" style="font-weight:700;"></span></div>';
      return '<div style="margin-top:12px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
        + '<div style="font-size:13px;color:var(--ink-soft);">Question ' + (idx + 1) + ' &middot; ' + (times[idx] || 0) + 's' + (timedOut[idx] ? ' &middot; cap reached' : '') + '</div>'
        + '<p style="font-size:15px;line-height:1.55;margin:6px 0 4px;">' + djRvEsc(item.q) + '</p>'
        + '<div style="font-size:14px;line-height:1.55;">' + (ok ? '<strong>Correct.</strong>' : '<strong>Not quite.</strong> You said ' + djRvEsc(yours) + '. Answer: ' + djRvEsc(right) + '.')
        + ' ' + djRvEsc(item.why) + '</div>' + tagHTML + '</div>';
    }).join('');
    var avg = block.items.length ? Math.round(totalTime / block.items.length) : 0;
    body.innerHTML = header('')
      + '<p style="font-size:16px;margin:12px 0 0;"><strong>Score: ' + rec.correct + ' of ' + rec.total + ' correct.</strong> '
      + 'Blanks: ' + blanks + '. Average time: ' + avg + ' seconds per question.</p>'
      + '<p style="font-size:13.5px;color:var(--ink-soft);margin:6px 0 0;">Tag every miss in the error log below. Tags save with your score. Then take your break and start the next block.</p>'
      + rows
      + '<div style="margin-top:14px;"><button type="button" class="btn btn-primary" data-dj-rv-again="1">Run it again</button></div>';
    wireClose();
    var tags = {};
    body.querySelectorAll('[data-dj-rv-tag]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-dj-rv-tag').split(':');
        tags[parts[0]] = parts[1];
        var slot = body.querySelector('[data-dj-rv-tagged="' + parts[0] + '"]');
        if(slot) slot.textContent = ' tagged: ' + parts[1];
        save({ tags: tags });
      });
    });
    body.querySelector('[data-dj-rv-again]').addEventListener('click', function(){ drawIntro(rec); });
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

if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__djRvWired){
  window.__djRvWired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-dj-rv-open]') : null;
    if(b) openDjReviewBlock(b.getAttribute('data-dj-rv-open'), b.getAttribute('data-dj-rv-student'));
  });
}
