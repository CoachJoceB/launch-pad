/* DJ Hixardt mission, Dec 16-20, 2026, Daniel (s3) only. Extended Dec 18
   (deadline day, holiday break) through the weekend so DJ keeps access;
   storage key unchanged so autosaved research is preserved.
   Video briefing, guided research walkthrough, print and present to teacher.
   No em dashes in user-facing strings. */
var DJ_HX_DATE_FROM = '2026-12-16';
var DJ_HX_DATE_TO = '2026-12-20';
var DJ_HX_VIDEO = 'dj-hixardt-mission.mp4';
var DJ_HX_KEY = 'dj-hixardt-mission:2026-12-16:s3';
var DJ_HX_STEPS = [
  { id:'watch', title:'Step 1: Watch your mission briefing', teach:'Watch the full video. Your mission, should you choose to accept it: secure a 6 to 8 week internship at Hixardt Technologies. Deadline Friday, December 18. Then the phone call is made and the proposal is emailed.', field:null },
  { id:'services', title:'Step 2: Five Hixardt services, your words', teach:'Open hixardt.com/who-we-are and the services pages. Use your Muse to help you research and understand, then write five services Hixardt provides, in your own words. One service per line. What does each service do for a client?', field:'Five services, in my own words', rows:6 },
  { id:'definitions', title:'Step 3: Six definitions', teach:'Define each term in one sentence, in your own words. Use your Muse to check your understanding. MSP, SLA, MFA, phishing, backup, endpoint.', field:'MSP:\nSLA:\nMFA:\nPhishing:\nBackup:\nEndpoint:', rows:7 },
  { id:'project', title:'Step 4: Pick one project', teach:'Choose one project you will propose: ticket metrics dashboard, asset inventory audit, cybersecurity awareness kit, or client onboarding checklist. Write which one, why it fits your strengths, and the finished product Hixardt keeps at the end.', field:'My project, why it fits me, and the finished product', rows:5 },
  { id:'questions', title:'Step 5: Three meeting questions', teach:'Write three questions you will ask in a 15 minute meeting. Good questions show research: about their clients, their team, their tools, or what success looks like for an intern.', field:'My three meeting questions', rows:4 },
  { id:'proposal', title:'Step 6: Your proposal paragraph', teach:'Draft your proposal in your own words: who you are, the project, 6 to 8 weeks at 4 to 6 hours per week, supervised work only, and this line in your own words: this internship earns hours toward your Bright Futures scholarship 100 hour service requirement, and your supervisor signs your hours weekly.', field:'My proposal paragraph, including Bright Futures hours', rows:7 }
];
function djHxEsc(s){ if(typeof esc==='function') return esc(s); return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function djHxLoad(){ try{ return JSON.parse(localStorage.getItem(DJ_HX_KEY)||'{}'); }catch(e){ return {}; } }
function djHxSave(rec){ try{ localStorage.setItem(DJ_HX_KEY, JSON.stringify(rec)); }catch(e){} }
function djHxDoneCount(rec){ return DJ_HX_STEPS.filter(function(st){ return rec[st.id] && rec[st.id].done; }).length; }
function djHxCardHTML(studentId, dateStr){
  if(studentId!=='s3' || !dateStr || dateStr<DJ_HX_DATE_FROM || dateStr>DJ_HX_DATE_TO) return '';
  var rec = djHxLoad(); var done = djHxDoneCount(rec);
  var steps = DJ_HX_STEPS.map(function(st,i){
    var r = rec[st.id]||{};
    var field = '';
    if(st.field){
      var val = r.text || (st.id==='definitions' ? st.field : '');
      field = '<textarea data-dj-hx-text="'+st.id+'" rows="'+st.rows+'" style="width:100%;margin-top:8px;padding:10px;border-radius:8px;border:1.5px solid var(--line-light);font-size:14px;line-height:1.5;" placeholder="'+djHxEsc(st.field)+'">'+djHxEsc(val)+'</textarea>';
    }
    return '<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line-light);">'
      + '<div style="font-weight:700;">'+djHxEsc(st.title)+(r.done?' <span style="color:green;">Done</span>':'')+'</div>'
      + '<p style="font-size:13.5px;line-height:1.5;margin:6px 0 0;">'+djHxEsc(st.teach)+'</p>'
      + field
      + '<label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-size:14px;"><input type="checkbox" data-dj-hx-done="'+st.id+'"'+(r.done?' checked':'')+' style="width:20px;height:20px;"> Step complete</label></div>';
  }).join('');
  var allDone = done===DJ_HX_STEPS.length;
  return '<div class="card" style="margin-bottom:10px;padding:12px 14px;">'
    + '<div class="word-badge">Mission briefing &middot; Hixardt Technologies &middot; deadline Friday, December 18</div>'
    + '<h3 style="margin:8px 0 4px;">Your mission, should you choose to accept it</h3>'
    + '<video controls preload="metadata" style="width:100%;border-radius:10px;margin-top:8px;background:#000;" src="'+DJ_HX_VIDEO+'"></video>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:8px 0 0;">Target: <a href="https://hixardt.com/who-we-are/" target="_blank" rel="noopener">hixardt.com/who-we-are</a> &middot; 101 W Main St, Pensacola &middot; Owner: Mike Hicks Jr., CEO. Use your Muse to help with the research. The words and the choices stay yours. Progress: <strong>'+done+' of '+DJ_HX_STEPS.length+' steps</strong>.</p>'
    + steps
    + '<div style="margin-top:16px;padding:14px;border-radius:10px;background:var(--navy-2);color:var(--chalk);">'
    + '<div style="font-weight:700;">'+(allDone?'Mission research complete.':'Finish all six steps, then print and present.')+'</div>'
    + '<p style="font-size:13.5px;line-height:1.5;margin:6px 0;">When every step is complete, print your finished research and present it to your teacher. Bring the printed pages and be ready to explain your project choice and your three questions.</p>'
    + '<button type="button" class="btn btn-primary" data-dj-hx-print="1">Print my finished research</button></div></div>';
}
function djHxPrint(){
  var rec = djHxLoad();
  var rows = DJ_HX_STEPS.map(function(st){
    var r = rec[st.id]||{};
    return '<h2>'+djHxEsc(st.title)+'</h2><p><em>'+(r.done?'Complete':'Not marked complete')+'</em></p>'
      + (st.field ? '<pre style="white-space:pre-wrap;font-family:inherit;font-size:14px;line-height:1.6;">'+djHxEsc(r.text||'(blank)')+'</pre>' : '<p>Video briefing watched.</p>');
  }).join('');
  var w = window.open('', '_blank');
  if(!w){ alert('Allow pop-ups to print your research.'); return; }
  w.document.write('<html><head><title>DJ Hixardt Mission Research</title></head><body style="font-family:Arial,sans-serif;max-width:760px;margin:40px auto;color:#111;">'
    + '<h1>DJ Hixardt Mission Research</h1><p>Daniel Towns Jr. &middot; Hixardt Technologies internship proposal research &middot; Deadline Friday, December 18, 2026</p>'
    + '<p>This internship earns hours toward the Bright Futures scholarship 100 hour service requirement. Supervisor signs hours weekly.</p>'
    + rows
    + '<hr><p><strong>Next step:</strong> Present this finished research to your teacher. Then the phone call is made and the proposal is emailed.</p>'
    + '</body></html>');
  w.document.close(); w.focus(); setTimeout(function(){ w.print(); }, 300);
}
function djHxWire(board){
  if(!board || board.__djHxWired) return; board.__djHxWired = true;
  board.addEventListener('input', function(e){
    var t = e.target.closest ? e.target.closest('[data-dj-hx-text]') : null;
    if(!t) return;
    var rec = djHxLoad(); var id = t.getAttribute('data-dj-hx-text');
    rec[id] = rec[id]||{}; rec[id].text = t.value; djHxSave(rec);
  });
  board.addEventListener('change', function(e){
    var c = e.target.closest ? e.target.closest('[data-dj-hx-done]') : null;
    if(!c) return;
    var rec = djHxLoad(); var id = c.getAttribute('data-dj-hx-done');
    rec[id] = rec[id]||{}; rec[id].done = c.checked; djHxSave(rec);
    if(typeof renderBoard === 'function') renderBoard();
  });
  board.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-dj-hx-print]') : null;
    if(!b) return;
    djHxPrint();
  });
}
