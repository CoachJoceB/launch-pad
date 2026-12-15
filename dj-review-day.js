/* DJ curated redo day, Wednesday Dec 16, 2026, Daniel (s3) only.
   Jocelyn Dec 15, 2026: redo the EXACT Princeton Review questions.
   No Princeton question text is copied here. He answers each exact
   question inside his Princeton Review account review, then checks it
   off here, covers Princeton's immediately shown answers, records his new answer, uncovers, marks right or wrong, and
   tags the error type. About 80 minutes of caps plus breaks.
   SAT Dec 14: 670, 44 blanks, writing never attempted.
   ACT Dec 15: composite 17, 2 blanks, guessing tails.
   No em dashes in user-facing strings. */

var DJ_REVIEW_DATE = '2026-12-16';
var DJ_SAT_REPORT = 'https://dashboard.princetonreview.com/Reports/ScoreReport/a8286594-f16b-470d-a2a9-394813ef90c7';
var DJ_ACT_REPORT = 'https://dashboard.princetonreview.com/Reports/ScoreReport/e8fbbf90-051d-48d7-b454-e7544907e683';

function djRvItems(prefix, list){
  return list.map(function(x){ return { id: prefix + '-' + x[0].replace(/[^a-z0-9]+/gi, '-').toLowerCase(), label: x[0], skill: x[1] }; });
}
var DJ_REVIEW_BLOCKS = [
  { id: 'rv-sat-writing', title: 'Block 1: SAT writing, first attempt', cap: 70, report: DJ_SAT_REPORT, reportLabel: 'Open SAT report in Princeton Review',
    teach: 'You never reached these on Monday. This is a timed first attempt, not a redo. Open the SAT report, go to Reading and Writing Module 1, questions 14 to 27. Grammar and transitions first, 70 seconds each. Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong.',
    items: djRvItems('satw', [
      ['SAT R&W Module 1 Q14','Transitions'],['SAT R&W Module 1 Q15','Transitions'],['SAT R&W Module 1 Q16','Transitions'],
      ['SAT R&W Module 1 Q17','Pronouns'],['SAT R&W Module 1 Q18','Complete sentences'],['SAT R&W Module 1 Q19','Connecting clauses'],
      ['SAT R&W Module 1 Q20','Verbs'],['SAT R&W Module 1 Q21','Punctuation with describing phrases'],['SAT R&W Module 1 Q22','Verbs'],
      ['SAT R&W Module 1 Q23','Connecting clauses'],['SAT R&W Module 1 Q24','Transitions'],['SAT R&W Module 1 Q25','Transitions'],
      ['SAT R&W Module 1 Q26','Transitions'],['SAT R&W Module 1 Q27','Transitions']
    ]) },
  { id: 'rv-sat-rw', title: 'Block 2: SAT Reading and Writing misses, redo cold', cap: 70, report: DJ_SAT_REPORT, reportLabel: 'Open SAT report in Princeton Review',
    teach: 'Exact questions you missed Monday. Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong. Vocabulary: predict your own word before the choices.',
    items: djRvItems('satrw', [
      ['SAT R&W Module 1 Q3','Vocabulary'],['SAT R&W Module 1 Q4','Vocabulary'],['SAT R&W Module 1 Q5','Vocabulary'],
      ['SAT R&W Module 1 Q6','Vocabulary'],['SAT R&W Module 1 Q7','Purpose'],['SAT R&W Module 1 Q11','Claims'],
      ['SAT R&W Module 2 Q1','Vocabulary'],['SAT R&W Module 2 Q4','Vocabulary'],['SAT R&W Module 2 Q7','Purpose'],
      ['SAT R&W Module 2 Q12','Claims']
    ]) },
  { id: 'rv-sat-math', title: 'Block 3: SAT Math misses, redo cold', cap: 95, report: DJ_SAT_REPORT, reportLabel: 'Open SAT report in Princeton Review',
    teach: 'Exact Math questions you missed Monday, geometry first in your head: angles, triangles, circles. Use Desmos where it helps. 95 seconds each. Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong. Then take a 5 minute break.',
    items: djRvItems('satm', [
      ['SAT Math Module 1 Q11','Geometry'],['SAT Math Module 1 Q12','Geometry'],['SAT Math Module 1 Q13','Geometry'],
      ['SAT Math Module 1 Q14','Geometry'],['SAT Math Module 2 Q3','Geometry'],['SAT Math Module 2 Q7','Geometry'],
      ['SAT Math Module 1 Q3','Working with data'],['SAT Math Module 1 Q5','Working with data'],
      ['SAT Math Module 2 Q5','Linear equations'],['SAT Math Module 2 Q10','Linear equations'],
      ['SAT Math Module 2 Q12','Working with data'],['SAT Math Module 2 Q16','Working with data'],
      ['SAT Math Module 2 Q17','Working with data']
    ]) },
  { id: 'rv-act-english', title: 'Block 4: ACT English misses, redo cold', cap: 45, report: DJ_ACT_REPORT, reportLabel: 'Open ACT report in Princeton Review',
    teach: 'Exact English questions you missed Tuesday. Clauses and commas first. Shortest correct answer usually wins. 45 seconds each. Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong.',
    items: djRvItems('acte', [
      ['ACT English Q8','Clauses: conjunctions'],['ACT English Q27','Clauses: conjunctions'],['ACT English Q30','Clauses: conjunctions'],
      ['ACT English Q10','Commas: unnecessary info'],['ACT English Q28','Commas: unnecessary info'],
      ['ACT English Q11','Clauses: subject and verb'],['ACT English Q16','Pronoun case'],
      ['ACT English Q19','Subject-verb agreement'],['ACT English Q29','Diction']
    ]) },
  { id: 'rv-act-math', title: 'Block 5: ACT Math misses, functions and coordinate geometry', cap: 67, report: DJ_ACT_REPORT, reportLabel: 'Open ACT report in Princeton Review',
    teach: 'Functions were 0 of 6 and coordinate geometry 0 of 5. Exact questions, redo cold. Plug in step by step, graph when stuck. About 67 seconds each. Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong. Then take a 5 minute break.',
    items: djRvItems('actm', [
      ['ACT Math Q5','Functions'],['ACT Math Q8','Functions'],['ACT Math Q24','Functions'],
      ['ACT Math Q27','Functions'],['ACT Math Q36','Functions'],['ACT Math Q42','Functions'],
      ['ACT Math Q25','Distance'],['ACT Math Q35','Graphing linear functions'],['ACT Math Q37','Slope'],
      ['ACT Math Q38','Conics'],['ACT Math Q44','Lines']
    ]) },
  { id: 'rv-act-reading', title: 'Block 6: ACT Reading, locating details', cap: 90, report: DJ_ACT_REPORT, reportLabel: 'Open ACT report in Princeton Review',
    teach: 'Locating details was 2 of 10. Keyword hunt: find the exact words in the passage, read that sentence only, answer from it. 90 seconds each. Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong.',
    items: djRvItems('actr', [
      ['ACT Reading Q6','Locating significant details'],['ACT Reading Q8','Locating significant details'],
      ['ACT Reading Q15','Locating significant details'],['ACT Reading Q16','Locating significant details'],
      ['ACT Reading Q19','Locating significant details'],['ACT Reading Q22','Locating significant details'],
      ['ACT Reading Q31','Locating significant details'],['ACT Reading Q33','Locating significant details']
    ]) },
  { id: 'rv-sat-writing2', title: 'Bonus Block: SAT Module 2 writing, if time', cap: 70, report: DJ_SAT_REPORT, reportLabel: 'Open SAT report in Princeton Review',
    teach: 'Only if you finish the six blocks with time and energy left. Same rules: timed first attempt, Princeton shows the correct answer (green), your old answer (red), and the explanation the moment a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters too, so do not hover. Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong.',
    items: djRvItems('satw2', [
      ['SAT R&W Module 2 Q14','Claims and conclusions'],['SAT R&W Module 2 Q15','Conclusions'],['SAT R&W Module 2 Q16','Conclusions'],
      ['SAT R&W Module 2 Q17','Pronouns'],['SAT R&W Module 2 Q18','Complete sentences'],['SAT R&W Module 2 Q19','Connecting clauses'],
      ['SAT R&W Module 2 Q20','Verbs'],['SAT R&W Module 2 Q21','Punctuation with describing phrases'],['SAT R&W Module 2 Q22','Verbs'],
      ['SAT R&W Module 2 Q23','Connecting clauses'],['SAT R&W Module 2 Q24','Transitions'],['SAT R&W Module 2 Q25','Transitions'],
      ['SAT R&W Module 2 Q26','Transitions'],['SAT R&W Module 2 Q27','Transitions']
    ]) }
];

function djRvEsc(s){
  if(typeof esc === 'function') return esc(s);
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function djRvEscAttr(s){
  if(typeof escAttr === 'function') return escAttr(s);
  return djRvEsc(s).replace(/"/g, '&quot;');
}
function djRvKey(blockId, studentId){ return 'dj-review-day:' + DJ_REVIEW_DATE + ':' + blockId + ':' + studentId; }


var DJ_RV_TAGS = ['rule','concept','setup','arithmetic','time','guess'];
function djRvReportKey(studentId){ return 'dj-review-day:' + DJ_REVIEW_DATE + ':report:' + (studentId || 's3'); }
function djRvPct(r, n){ return n ? Math.round(100 * r / n) + '%' : 'n/a'; }
function djRvBuildReport(records){
  var report = { date: DJ_REVIEW_DATE, generatedAt: new Date().toISOString(),
    totals: { total: 0, done: 0, right: 0, wrong: 0, unmarked: 0 },
    blocks: [], skills: {}, tags: {}, stillWrong: [], incomplete: [] };
  DJ_RV_TAGS.forEach(function(t){ report.tags[t] = 0; });
  report.tags.untagged = 0;
  DJ_REVIEW_BLOCKS.forEach(function(b, bi){
    var rec = records[b.id] || { items: {} };
    var br = { id: b.id, title: b.title, capSeconds: b.cap, bonus: bi >= 6,
      total: b.items.length, done: 0, right: 0, wrong: 0, unmarked: 0, skills: {}, tags: {}, stillWrong: [] };
    DJ_RV_TAGS.forEach(function(t){ br.tags[t] = 0; });
    br.tags.untagged = 0;
    b.items.forEach(function(it){
      var r = (rec.items && rec.items[it.id]) || {};
      if(!report.skills[it.skill]) report.skills[it.skill] = { total: 0, done: 0, right: 0, wrong: 0 };
      if(!br.skills[it.skill]) br.skills[it.skill] = { total: 0, done: 0, right: 0, wrong: 0 };
      report.totals.total++; br.total = b.items.length;
      report.skills[it.skill].total++; br.skills[it.skill].total++;
      if(r.done){ report.totals.done++; br.done++; report.skills[it.skill].done++; br.skills[it.skill].done++; }
      if(r.result === 'right'){ report.totals.right++; br.right++; report.skills[it.skill].right++; br.skills[it.skill].right++; }
      else if(r.result === 'wrong'){
        report.totals.wrong++; br.wrong++; report.skills[it.skill].wrong++; br.skills[it.skill].wrong++;
        var tag = (r.tag && report.tags.hasOwnProperty(r.tag)) ? r.tag : 'untagged';
        report.tags[tag]++; br.tags[tag]++;
        var entry = { question: it.label, skill: it.skill, block: b.title, capSeconds: b.cap, tag: tag, newAnswer: r.answer || '' };
        report.stillWrong.push(entry); br.stillWrong.push(entry);
      } else {
        report.totals.unmarked++; br.unmarked++;
        report.incomplete.push({ question: it.label, skill: it.skill, block: b.title });
      }
    });
    br.accuracy = djRvPct(br.right, br.right + br.wrong);
    report.blocks.push(br);
  });
  report.totals.accuracy = djRvPct(report.totals.right, report.totals.right + report.totals.wrong);
  Object.keys(report.skills).forEach(function(k){
    var v = report.skills[k]; v.accuracy = djRvPct(v.right, v.right + v.wrong);
  });
  report.text = djRvReportText(report);
  return report;
}
function djRvReportText(report){
  var L = [];
  L.push('DJ Review Day Report, ' + report.date);
  L.push('Generated ' + report.generatedAt);
  L.push('Overall: ' + report.totals.right + ' right, ' + report.totals.wrong + ' wrong, ' +
    report.totals.done + ' checked off of ' + report.totals.total + ', accuracy ' + report.totals.accuracy +
    ' on marked questions, ' + report.totals.unmarked + ' unmarked.');
  L.push('');
  L.push('By block:');
  report.blocks.forEach(function(b){
    L.push('- ' + b.title + ' (' + b.capSeconds + ' sec cap): ' + b.right + ' right, ' + b.wrong +
      ' wrong, ' + b.done + '/' + b.total + ' checked off, accuracy ' + b.accuracy + '.');
  });
  L.push('');
  L.push('By skill:');
  Object.keys(report.skills).sort().forEach(function(k){
    var v = report.skills[k];
    L.push('- ' + k + ': ' + v.right + ' right, ' + v.wrong + ' wrong of ' + v.total + ', accuracy ' + v.accuracy + '.');
  });
  L.push('');
  L.push('Error tags on wrong answers: ' + DJ_RV_TAGS.concat(['untagged']).map(function(t){
    return t + ' ' + report.tags[t];
  }).join(', ') + '.');
  L.push('');
  L.push('Still wrong, redo next (' + report.stillWrong.length + '):');
  if(!report.stillWrong.length) L.push('- None marked wrong.');
  report.stillWrong.forEach(function(e){
    L.push('- ' + e.question + ' (' + e.skill + ', ' + e.capSeconds + ' sec cap, tag: ' + e.tag +
      (e.newAnswer ? ', new answer: ' + e.newAnswer : '') + ')');
  });
  if(report.incomplete.length){
    L.push('');
    L.push('Not yet marked (' + report.incomplete.length + '): ' +
      report.incomplete.map(function(e){ return e.question; }).join('; '));
  }
  L.push('');
  L.push('Note: exact Princeton question IDs only. No Princeton question text is stored in the launch pad.');
  return L.join('\n');
}
function djRvLoadRecords(studentId){
  var records = {};
  var jobs = DJ_REVIEW_BLOCKS.map(function(b){
    if(typeof storageGet !== 'function') return Promise.resolve();
    return Promise.resolve().then(function(){ return storageGet(djRvKey(b.id, studentId || 's3')); })
      .then(function(saved){ records[b.id] = saved || { items: {} }; })
      .catch(function(){ records[b.id] = { items: {} }; });
  });
  return Promise.all(jobs).then(function(){ return records; });
}
function openDjReviewReport(studentId){
  studentId = studentId || 's3';
  djRvLoadRecords(studentId).then(function(records){
    var report = djRvBuildReport(records);
    if(typeof storageSet === 'function'){ try { storageSet(djRvReportKey(studentId), report); } catch(e){} }
    var overlay = document.getElementById('djReviewOverlay');
    if(!overlay){
      overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.id = 'djReviewOverlay';
      overlay.innerHTML = '<div class="modal" style="max-width:720px;"><div id="dj-rv-body"></div></div>';
      document.body.appendChild(overlay);
    }
    var body = overlay.querySelector('#dj-rv-body');
    var blockRows = report.blocks.map(function(b){
      return '<tr><td style="padding:6px;border-bottom:1px solid var(--line-light);">' + djRvEsc(b.title) +
        '<br><span style="color:var(--ink-soft);font-size:12px;">' + b.capSeconds + ' sec cap</span></td>' +
        '<td style="padding:6px;border-bottom:1px solid var(--line-light);">' + b.right + '</td>' +
        '<td style="padding:6px;border-bottom:1px solid var(--line-light);">' + b.wrong + '</td>' +
        '<td style="padding:6px;border-bottom:1px solid var(--line-light);">' + b.done + '/' + b.total + '</td>' +
        '<td style="padding:6px;border-bottom:1px solid var(--line-light);">' + b.accuracy + '</td></tr>';
    }).join('');
    var skillRows = Object.keys(report.skills).sort().map(function(k){
      var v = report.skills[k];
      return '<li>' + djRvEsc(k) + ': ' + v.right + ' right, ' + v.wrong + ' wrong of ' + v.total + ', accuracy ' + v.accuracy + '</li>';
    }).join('');
    var wrongRows = report.stillWrong.length ? report.stillWrong.map(function(e){
      return '<li><strong>' + djRvEsc(e.question) + '</strong> (' + djRvEsc(e.skill) + ', ' + e.capSeconds +
        ' sec cap, tag: ' + djRvEsc(e.tag) + (e.newAnswer ? ', new answer: ' + djRvEsc(e.newAnswer) : '') + ')</li>';
    }).join('') : '<li>None marked wrong.</li>';
    body.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">End-of-review report &middot; ' + DJ_REVIEW_DATE + '</div>'
      + '<h3 style="margin:8px 0 2px;">DJ Review Day Report</h3>'
      + '<div style="font-size:14px;">' + report.totals.right + ' right, ' + report.totals.wrong + ' wrong, '
      + report.totals.done + ' checked off of ' + report.totals.total + ', accuracy ' + report.totals.accuracy
      + ' on marked questions, ' + report.totals.unmarked + ' unmarked.</div></div>'
      + '<button type="button" class="btn btn-ghost" data-dj-rv-close="1">Close</button></div>'
      + '<h4 style="margin:16px 0 6px;">By block</h4>'
      + '<table style="width:100%;border-collapse:collapse;font-size:13.5px;"><thead><tr>'
      + '<th style="text-align:left;padding:6px;">Block</th><th style="text-align:left;padding:6px;">Right</th>'
      + '<th style="text-align:left;padding:6px;">Wrong</th><th style="text-align:left;padding:6px;">Done</th>'
      + '<th style="text-align:left;padding:6px;">Accuracy</th></tr></thead><tbody>' + blockRows + '</tbody></table>'
      + '<h4 style="margin:16px 0 6px;">By skill</h4><ul style="margin:0;padding-left:20px;font-size:13.5px;line-height:1.55;">' + skillRows + '</ul>'
      + '<h4 style="margin:16px 0 6px;">Error tags</h4><p style="font-size:13.5px;margin:0;">'
      + DJ_RV_TAGS.concat(['untagged']).map(function(t){ return t + ' ' + report.tags[t]; }).join(' &middot; ') + '</p>'
      + '<h4 style="margin:16px 0 6px;">Still wrong, redo next (' + report.stillWrong.length + ')</h4>'
      + '<ul style="margin:0;padding-left:20px;font-size:13.5px;line-height:1.55;">' + wrongRows + '</ul>'
      + (report.incomplete.length ? '<p style="font-size:13px;margin:10px 0 0;">Not yet marked: ' + report.incomplete.length + ' questions.</p>' : '')
      + '<h4 style="margin:16px 0 6px;">Copyable parent summary</h4>'
      + '<textarea id="dj-rv-report-text" readonly rows="14" style="width:100%;box-sizing:border-box;padding:10px;border:1.5px solid var(--line-light);border-radius:8px;font-size:13px;line-height:1.5;">'
      + djRvEsc(report.text) + '</textarea>'
      + '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">'
      + '<button type="button" class="btn btn-primary" data-dj-rv-copy="1">Copy report</button>'
      + '<button type="button" class="btn btn-ghost" data-dj-rv-print="1">Print report</button>'
      + '<span id="dj-rv-copy-status" style="font-size:13px;font-weight:700;"></span></div>'
      + '<p style="font-size:12.5px;color:var(--ink-soft);margin:10px 0 0;">Report saved with review results. Exact Princeton question IDs only, no Princeton question text stored.</p>';
    overlay.classList.add('open');
    body.querySelector('[data-dj-rv-close]').addEventListener('click', function(){ overlay.classList.remove('open'); });
    body.querySelector('[data-dj-rv-copy]').addEventListener('click', function(){
      var ta = body.querySelector('#dj-rv-report-text');
      var status = body.querySelector('#dj-rv-copy-status');
      ta.select();
      function done(){ status.textContent = 'Copied.'; }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(ta.value).then(done).catch(function(){
          try { document.execCommand('copy'); done(); } catch(e){ status.textContent = 'Select the text and copy manually.'; }
        });
      } else {
        try { document.execCommand('copy'); done(); } catch(e){ status.textContent = 'Select the text and copy manually.'; }
      }
    });
    body.querySelector('[data-dj-rv-print]').addEventListener('click', function(){
      var w = window.open('', '_blank');
      if(!w){ window.print(); return; }
      w.document.write('<html><head><title>DJ Review Day Report ' + DJ_REVIEW_DATE + '</title></head><body><pre style="font-family:monospace;white-space:pre-wrap;font-size:13px;line-height:1.5;">' +
        djRvEsc(report.text) + '</pre></body></html>');
      w.document.close(); w.focus(); w.print();
    });
  });
}

function djReviewDayCardHTML(studentId, dateStr){
  if(studentId !== 's3' || dateStr !== DJ_REVIEW_DATE) return '';
  var core = DJ_REVIEW_BLOCKS.slice(0, 6);
  var totalQ = core.reduce(function(a, b){ return a + b.items.length; }, 0);
  var rows = DJ_REVIEW_BLOCKS.map(function(b, i){
    return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;margin-top:8px;flex-wrap:wrap;">'
      + '<div style="font-size:14px;"><strong>' + djRvEsc(b.title) + '</strong><br>'
      + '<span style="color:var(--ink-soft);font-size:13px;">' + b.items.length + ' exact Princeton questions &middot; ' + b.cap + ' sec cap each</span></div>'
      + '<button type="button" class="btn btn-primary" data-dj-rv-open="' + djRvEscAttr(b.id) + '" data-dj-rv-student="' + djRvEscAttr(studentId) + '">Open ' + (i < 6 ? 'Block ' + (i + 1) : 'Bonus') + '</button></div>';
  }).join('');
  return '<div class="card" style="margin-bottom:10px;padding:12px 14px;">'
    + '<div class="word-badge">Curated redo day &middot; ' + totalQ + ' exact questions &middot; about 80 minutes plus breaks</div>'
    + '<h3 style="margin:8px 0 4px;">Redo the exact Princeton questions</h3>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:0;"><strong>How you answer:</strong> open the block here, then open the Princeton report link inside it. '
    + 'Princeton shows the correct answer in green, your old answer in red, and the explanation as soon as a question opens. There is no hide or redo mode. '
    + 'Hovering a question number shows the answer letters too, so <strong>do not hover</strong>. '
    + '<strong>Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo it cold.</strong> '
    + 'Type your new answer in the launch pad box for that question, <strong>then uncover</strong>, mark Right or Wrong here, tag the error type if you missed, and check it off. '
    + 'Work blocks in order. Break 5 minutes after Block 3 and after Block 5.</p>'
    + rows
    + '<div style="margin-top:12px;"><button type="button" class="btn btn-primary" data-dj-rv-report="' + djRvEscAttr(studentId) + '">Generate end-of-review report</button>'
    + '<div style="font-size:13px;color:var(--ink-soft);margin-top:6px;">Use at the end, or any time. Summary by block and skill, error tags, still-wrong question list, copyable and printable for a parent.</div></div></div>';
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
    overlay.innerHTML = '<div class="modal" style="max-width:680px;"><div id="dj-rv-body"></div></div>';
    document.body.appendChild(overlay);
  }
  var body = overlay.querySelector('#dj-rv-body');
  var key = djRvKey(block.id, studentId || 's3');
  var rec = { items: {} };
  function save(){
    rec.updatedAt = new Date().toISOString();
    if(typeof storageSet === 'function'){ try { storageSet(key, rec); } catch(e){} }
    drawProgress();
  }
  function counts(){
    var done = 0, right = 0, wrong = 0;
    block.items.forEach(function(it){
      var r = rec.items[it.id] || {};
      if(r.done) done++;
      if(r.result === 'right') right++;
      if(r.result === 'wrong') wrong++;
    });
    return { done: done, right: right, wrong: wrong };
  }
  function drawProgress(){
    var el = body.querySelector('#dj-rv-progress');
    if(!el) return;
    var c = counts();
    el.textContent = 'Checked off ' + c.done + ' of ' + block.items.length + ' · Right ' + c.right + ' · Wrong ' + c.wrong;
  }
  function draw(){
    var tags = ['rule','concept','setup','arithmetic','time','guess'];
    var rows = block.items.map(function(it){
      var r = rec.items[it.id] || {};
      return '<div style="margin-top:10px;border:1.5px solid var(--line-light);border-radius:10px;padding:12px;">'
        + '<label style="display:flex;gap:8px;align-items:flex-start;font-size:15px;">'
        + '<input type="checkbox" data-dj-rv-done="' + djRvEscAttr(it.id) + '"' + (r.done ? ' checked' : '') + ' style="margin-top:3px;">'
        + '<span><strong>' + djRvEsc(it.label) + '</strong> <span style="color:var(--ink-soft);font-size:13px;">' + djRvEsc(it.skill) + ' &middot; ' + block.cap + ' sec cap</span></span></label>'
        + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center;">'
        + '<input type="text" data-dj-rv-answer="' + djRvEscAttr(it.id) + '" value="' + djRvEscAttr(r.answer || '') + '" placeholder="Your new answer, before uncovering" aria-label="Your new answer for ' + djRvEscAttr(it.label) + '" style="flex:1;min-width:200px;padding:8px;border:1.5px solid var(--line-light);border-radius:8px;font-size:14px;">'
        + '<button type="button" class="btn btn-ghost" data-dj-rv-result="' + djRvEscAttr(it.id) + ':right" style="padding:6px 12px;' + (r.result === 'right' ? 'font-weight:800;' : '') + '">Right</button>'
        + '<button type="button" class="btn btn-ghost" data-dj-rv-result="' + djRvEscAttr(it.id) + ':wrong" style="padding:6px 12px;' + (r.result === 'wrong' ? 'font-weight:800;' : '') + '">Wrong</button>'
        + '<span data-dj-rv-result-slot="' + djRvEscAttr(it.id) + '" style="font-weight:700;font-size:13px;">' + (r.result ? djRvEsc(r.result) : '') + '</span></div>'
        + '<div style="margin-top:6px;font-size:13px;">Error log tag if wrong: '
        + tags.map(function(t){
            return '<button type="button" class="btn btn-ghost" data-dj-rv-tag="' + djRvEscAttr(it.id) + ':' + t + '" style="padding:3px 9px;margin:2px;' + (r.tag === t ? 'font-weight:800;' : '') + '">' + t + '</button>';
          }).join('')
        + '<span data-dj-rv-tag-slot="' + djRvEscAttr(it.id) + '" style="font-weight:700;">' + (r.tag ? ' tagged: ' + djRvEsc(r.tag) : '') + '</span></div>'
        + '</div>';
    }).join('');
    body.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">'
      + '<div><div class="word-badge">Redo day &middot; ' + DJ_REVIEW_DATE + '</div>'
      + '<h3 style="margin:8px 0 2px;">' + djRvEsc(block.title) + '</h3>'
      + '<div id="dj-rv-progress" style="font-size:13px;color:var(--ink-soft);"></div></div>'
      + '<button type="button" class="btn btn-ghost" data-dj-rv-close="1">Close</button></div>'
      + '<p style="font-size:14.5px;line-height:1.55;margin:10px 0 0;">' + djRvEsc(block.teach) + '</p>'
      + '<p style="font-size:13.5px;line-height:1.5;margin:8px 0 0;"><strong>Warning:</strong> Princeton shows the correct answer (green), your old answer (red), and the explanation immediately when a question opens. There is no hide or redo mode, and hovering a question number shows the answer letters, so do not hover. '
      + 'Before opening each question, cover the answer labels and explanation area with paper or your hand, or have a parent cover them. Redo cold, type your new answer here, then uncover and mark Right or Wrong.</p>'
      + '<div style="margin-top:12px;"><a class="btn btn-primary" href="' + djRvEscAttr(block.report) + '" target="_blank" rel="noopener" style="display:inline-block;">' + djRvEsc(block.reportLabel) + '</a></div>'
      + '<div style="margin-top:10px;"><button type="button" class="btn btn-ghost" data-dj-rv-report="' + djRvEscAttr(studentId || 's3') + '">Generate end-of-review report</button></div>'
      + rows;
    drawProgress();
    body.querySelector('[data-dj-rv-close]').addEventListener('click', function(){ overlay.classList.remove('open'); });
    body.querySelectorAll('[data-dj-rv-done]').forEach(function(el){
      el.addEventListener('change', function(){
        var id = el.getAttribute('data-dj-rv-done');
        rec.items[id] = rec.items[id] || {};
        rec.items[id].done = el.checked;
        save();
      });
    });
    body.querySelectorAll('[data-dj-rv-answer]').forEach(function(el){
      el.addEventListener('change', function(){
        var id = el.getAttribute('data-dj-rv-answer');
        rec.items[id] = rec.items[id] || {};
        rec.items[id].answer = el.value.trim();
        save();
      });
      ['paste','drop'].forEach(function(ev){ el.addEventListener(ev, function(e){ e.preventDefault(); }); });
    });
    body.querySelectorAll('[data-dj-rv-result]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-dj-rv-result').split(':');
        rec.items[parts[0]] = rec.items[parts[0]] || {};
        rec.items[parts[0]].result = parts[1];
        rec.items[parts[0]].done = true;
        var slot = body.querySelector('[data-dj-rv-result-slot="' + parts[0] + '"]');
        if(slot) slot.textContent = parts[1];
        var box = body.querySelector('[data-dj-rv-done="' + parts[0] + '"]');
        if(box) box.checked = true;
        save();
      });
    });
    body.querySelectorAll('[data-dj-rv-tag]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var parts = btn.getAttribute('data-dj-rv-tag').split(':');
        rec.items[parts[0]] = rec.items[parts[0]] || {};
        rec.items[parts[0]].tag = parts[1];
        var slot = body.querySelector('[data-dj-rv-tag-slot="' + parts[0] + '"]');
        if(slot) slot.textContent = ' tagged: ' + parts[1];
        save();
      });
    });
  }
  if(typeof storageGet === 'function'){
    Promise.resolve().then(function(){ return storageGet(key); }).then(function(saved){
      if(saved && saved.items) rec = saved;
      draw();
    }).catch(function(){ draw(); });
  } else {
    draw();
  }
  overlay.classList.add('open');
}

if(typeof document !== 'undefined' && typeof window !== 'undefined' && !window.__djRvWired){
  window.__djRvWired = true;
  document.addEventListener('click', function(e){
    var b = (e.target && e.target.closest) ? e.target.closest('[data-dj-rv-open]') : null;
    if(b){ openDjReviewBlock(b.getAttribute('data-dj-rv-open'), b.getAttribute('data-dj-rv-student')); return; }
    var rb = (e.target && e.target.closest) ? e.target.closest('[data-dj-rv-report]') : null;
    if(rb) openDjReviewReport(rb.getAttribute('data-dj-rv-report'));
  });
}
