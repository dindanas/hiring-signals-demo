import { assessmentCounts, assessmentStatus, assessmentTabs, coverageTable, caseColumnGroup, caseSortButtonText, caseSortColumns, caseTableColumns, compareCaseRatings, gapLegend, gapLine, interviewRatingsLine, scorecardButton, showScorecard } from './evidence-ui.mjs';
import { createTrialNotes } from './trial-notes.mjs';
import { behaviourFindingCopy, feedbackOnlyLabel, explicitProbationLabel, distinctDecisionRationale, isHistoricalGap, historicalHandoverName, matchesPatternRating, probationFeedback, skillComparisonLabels, probationReasonPatterns, ratedPatternPopulation, roleFindingCopy, rolePatternPopulation, skippedBehaviourPopulation } from './comparison.mjs';
import { evidenceRows } from './import-model.mjs';
import { caseSheets, prepareCases } from './import-setup.mjs';
import { mountSetup } from './import-setup-ui.mjs?v=setup-sections';
import { readWorkbook } from './import-xlsx.mjs';
const file=document.querySelector('#workbook'), preview=document.querySelector('#import-preview');
const results=document.querySelector('#import-results'), status=document.querySelector('#import-status');
const clear=document.querySelector('#clear');
const escape=value=>String(value??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
const outcome={pass:'Strong pass',pass_with_development:'Pass with development areas',fail:'Failed probation'};
const resultLabel={met:'Met',partly_met:'Partially met',below_standard:'Didn’t meet',tested_no_score:'Tested, no score',not_tested:'Not asked',started_not_assessed:'No score recorded',unknown:'Unknown'};
const useLabel={cited:'Noted in the decision',coaching_only:feedbackOnlyLabel,excluded:'Excluded from the decision',unknown:'Not stated in the review'};
const trialNotes=createTrialNotes();
const coverageView={kind:'core',onlyGaps:false};
trialNotes.bind(results);
let model=null, run=0, caseReturn=null, sessionFlags=[];
const setup=mountSetup();
// Keep imported records in this document's memory across Setup and homepage navigation.
const demo=document.querySelector('#main'), setupPage=document.querySelector('#setup-workspace');
const importedHome=document.querySelector('#import-home'), setupLink=document.querySelector('.import-link');
const nav=document.querySelector('.view-switch');
const homeUrl=new URL('./',import.meta.url);
const setupUrl=new URL('?setup',homeUrl);
const isSetup=()=>new URLSearchParams(location.search).has('setup');
setupLink.href=setupUrl.href;
function showPage(){
  const configuring=isSetup();
  setupPage.hidden=!configuring;
  demo.hidden=configuring || Boolean(model);
  importedHome.hidden=configuring || !model;
  const current=configuring?setupPage:model?importedHome:demo;
  document.querySelector('.skip-link').href='#'+current.id;
  setupLink.removeAttribute('aria-current');
  if(configuring)setupLink.setAttribute('aria-current','page');
  document.title=configuring?'Setup / Import Data · Hiring Signals':'Hiring Signals';
  if(configuring||model){
    for(const button of nav.querySelectorAll('[data-view]'))button.removeAttribute('aria-current');
    if(!configuring)showImportedView(results.classList.contains('import-case-records-active'));
  }else if(!nav.querySelector('[aria-current]'))nav.querySelector('[data-view="home"]').setAttribute('aria-current','page');
}
function navigate(url){
  if(location.href!==url.href)history.pushState(null,'',url.href);
  showPage();
  window.scrollTo(0,0);
}
setupLink.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();navigate(setupUrl);
});
nav.addEventListener('click',event=>{
  const tab=event.target.closest('[data-view]');
  if(!tab || (!model && !isSetup()))return;
  navigate(homeUrl);
  if(!model)return;
  event.stopPropagation();
  showImportedView(tab.dataset.view === 'probation');
  if(tab.dataset.view==='probation'){
    const records=results.querySelector('#import-records');
    records.open=true;
    results.querySelector('#import-case-search').focus();
    nav.querySelector('[data-view="home"]').removeAttribute('aria-current');
    tab.setAttribute('aria-current','page');
  }else results.querySelector('h2').focus();
});
window.addEventListener('popstate',showPage);
showPage();
function showImportedView(records) {
  results.classList.toggle('import-case-records-active',records);
  document.querySelector('#import-home-title').textContent=records?'Case records':'Patterns worth reviewing';
  nav.querySelector('[data-view="home"]').toggleAttribute('aria-current',!records);
  if (!records) nav.querySelector('[data-view="home"]').setAttribute('aria-current','page');
  nav.querySelector('[data-view="probation"]').toggleAttribute('aria-current',records);
  if (records) nav.querySelector('[data-view="probation"]').setAttribute('aria-current','page');
}

function reset(){
  trialNotes.clear();caseReturn=null;model=null;sessionFlags=[];showImportedView(false);preview.replaceChildren();results.replaceChildren();clear.hidden=true;status.textContent='';showPage();
}
clear.addEventListener('click',()=>{run++;file.value='';reset();status.textContent='Imported cases and trial ideas cleared. Setup is unchanged.';file.focus();});
file.addEventListener('change',async()=>{
  const token=++run; preview.replaceChildren(); clear.hidden=!model; const workbook=file.files[0]; if(!workbook)return;
  status.textContent='Checking workbook…';
  let loaded;
  const checkedSetup=setup.current();
  try {
    const tables=await readWorkbook(workbook,caseSheets);
    loaded=prepareCases(tables,checkedSetup);
    if(!loaded.errors.length && globalThis.crypto?.subtle) {
      const bytes=new TextEncoder().encode(JSON.stringify(tables));
      const digest=await crypto.subtle.digest('SHA-256',bytes);
      loaded.importKey=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
    }
  }
  catch(e){loaded={errors:[e instanceof Error?e.message:'Could not read the workbook.']};}
  finally { if(token===run)file.value=''; }
  if(token!==run)return;
  status.textContent=loaded.errors.length?(model?'Workbook not imported. Your current cases are unchanged.':'Workbook not imported.'):'';
  const issues=list=>'<ul>'+list.slice(0,30).map(s=>'<li>'+escape(s)+'</li>').join('')+'</ul>'+
    (list.length>30?'<details><summary>Show '+(list.length-30)+' more</summary><ul>'+list.slice(30).map(s=>'<li>'+escape(s)+'</li>').join('')+'</ul></details>':'');
  if(loaded.errors.length){
    preview.innerHTML='<div class="import-card"><h2>Fix '+loaded.errors.length+' '+(loaded.errors.length===1?'issue':'issues')+'</h2>'+issues(loaded.errors)+'</div>';return;
  }
  const count=fn=>loaded.hires.reduce((n,h)=>n+fn(h),0);
  preview.innerHTML='<div class="import-card"><h2>Import preview</h2><p>'+loaded.hires.length+' completed probation '+(loaded.hires.length===1?'review':'reviews')+' · '+loaded.roleCount+
    ' '+(loaded.roleCount===1?'role':'roles')+' · '+loaded.plans.length+' interview '+(loaded.plans.length===1?'scorecard':'scorecards')+'</p>'+
    (loaded.warnings.length?'<div class="import-warnings">'+issues(loaded.warnings)+'</div>':'')+
    '<p>Role skills: '+count(h=>[...h.skillResults.values()].filter(item=>['met','partly_met','below_standard'].includes(item.result)).length)+' ratings · '+count(h=>h.answers.length)+' question records · '+count(h=>h.observations.length)+' probation observations</p>'+
    (loaded.companyModel?'<p>Core Behaviours: '+count(h=>h.company?.answers.length??0)+' question records · '+count(h=>h.company?.observations.length??0)+' probation observations</p>':'')+
    (model?'<p class="row-meta">Replacing cases also clears this import’s trial ideas.</p>':'')+
    '<button type="button" class="primary-btn" id="analyse">'+(model?'Replace cases and compare':'Import and compare')+'</button></div>';
  status.textContent='Workbook ready to preview.';
  preview.querySelector('#analyse').addEventListener('click',()=>{
    try { setup.markUsed(loaded,checkedSetup); }
    catch(error) { status.textContent=error.message||'Could not protect this setup for future imports.'; return; }
    trialNotes.clear();caseReturn=null;sessionFlags=[];model=loaded;clear.hidden=false;preview.replaceChildren();status.textContent=loaded.hires.length+(loaded.hires.length===1?' case imported.':' cases imported.');
    render();navigate(homeUrl);showImportedView(false);results.querySelector('h2').focus();
  });
});
function overallBadge(hire) {
  const tone = {pass:'strong',pass_with_development:'development',fail:'failed'}[hire.probation_outcome];
  return '<span class="overall-result outcome ' + tone + '">' + escape(outcome[hire.probation_outcome]) + '</span>';
}

function recordedInterview(result) {
  return ['met','partly_met','below_standard'].includes(result) ? resultLabel[result] : 'Not recorded';
}

function ratingMarkup(rating) {
  return rating === 'Not recorded' ? '<em class="missing-rating">Not recorded</em>' : escape(rating);
}

function probationAnswer(skill,review) {
  const target = skill?.probation_target;
  return explicitProbationLabel(review?.probation_result,target !== 'no');
}

function questionState(hire,skillId) {
  const overall = hire.skillResults.get(skillId)?.result;
  const questions = hire.plan.skills.get(skillId) ?? [];
  const answers = hire.answers.filter(answer => answer.skill_id === skillId && answer.result !== 'unknown');
  if (recordedInterview(overall) !== 'Not recorded') return 'Rated';
  if (overall === 'not_tested' || (questions.length && questions.every(q =>
    answers.some(a => a.question_id === q.question_id && a.result === 'not_tested')))) return 'Not asked';
  if (overall === 'started_not_assessed' || answers.some(a => a.result === 'started_not_assessed')) return 'Started, not assessed';
  if (answers.some(a=>a.result!=='not_tested') || overall === 'tested_no_score') return 'No score recorded';
  if (overall==='unknown' || answers.length || hire.answers.some(a=>a.skill_id===skillId)) return 'Record unclear';
  return questions.length ? 'No interview record' : hire.plan.complete !== 'yes' ? 'Coverage not confirmed' : 'No question mapped';
}

const importedCoverageStates={'Rated':'rated','Not asked':'not-asked','Started, not assessed':'unrated','No score recorded':'unrated',
  'No interview record':'missing','No question mapped':'unmapped','Coverage not confirmed':'unconfirmed','Record unclear':'unclear'};
const importAssessmentState=(hire,id)=>importedCoverageStates[questionState(hire,id)];

function interviewEvidence(hire,skillId,assessmentView=false) {
  const questions = hire.plan.skills.get(skillId) ?? [];
  const overall = hire.skillResults.get(skillId);
  const entries = new Map();
  if (overall?.evidence || overall?.source_ref) entries.set(overall,'');
  questions.forEach((question,i) => {
    const answer = hire.answers.find(item => item.skill_id === skillId && item.question_id === question.question_id);
    if (answer && answer !== overall) entries.set(answer,'Question ' + (i+1) + ' · ' +
      (resultLabel[answer.result] ?? 'No question result recorded'));
  });
  const state = questionState(hire,skillId);
  const note = state === 'Rated' ? '' : '<p class="row-meta">' + escape(assessmentView?assessmentStatus(importedCoverageStates[state]):state) + '</p>';
  return note + (entries.size ? '<details class="claim-source"><summary>Interview notes</summary>' +
    [...entries].map(([entry,label]) => (label ? '<p class="row-meta">' + escape(label) + '</p>' : '') +
      (entry.evidence ? '<p>' + escape(entry.evidence) + '</p>' : '') +
      (entry.source_ref ? '<p class="row-meta">' + escape(entry.source_ref) + '</p>' : '')).join('') + '</details>' : '');
}

function probationEvidence(review,hire) {
  if (!review) return '';
  const comments = probationFeedback(review.evidence);
  const rationale = distinctDecisionRationale(comments,review.decision_rationale);
  const reference = review.source_ref || hire.probation_ref;
  const source = reference ? '<details class="claim-source"><summary>Probation source</summary><p class="row-meta">' +
    escape(reference) + '</p></details>' : '';
  if (!comments && !rationale) return source;
  return '<details class="claim-source"><summary>' + (comments ? 'Probation comments' : 'Decision rationale') +
    '</summary>' + (comments ? '<p>' + escape(comments) + '</p>' : '') +
    (rationale ? '<p class="decision-linkage">' + escape(rationale) + '</p>' : '') + source + '</details>';
}

function importedScorecard(hire,skillId) {
  // The consolidated fictional BDR scorecard is shared by all three retained skills.
  if(hire.plan_id==='DEMO-SALES-V1'&&hire.plan.role_id==='SALES'&&hire.plan.role_version==='1') skillId=undefined;
  const questions = skillId ? hire.plan.skills.get(skillId) : [...hire.plan.questions.values()];
  if (!questions?.length) return '';
  return scorecardButton('import-scorecard',JSON.stringify([hire.hire_id,hire.plan_id,skillId]));
}

function ratingColumns(r,{behaviour=false,scorecard=false}={}) {
  const skill = r.hire.plan.role.skills.get(r.skillId);
  const labels = skillComparisonLabels(behaviour);
  const rating = ['Met','Partially met','Didn’t meet'].includes(r.rating) ? r.rating : 'Not recorded';
  return '<div class="pattern-ratings"><dl class="evidence-columns"><div><dt>' + labels.interview +
    '</dt><dd><span class="comparison-result">' + ratingMarkup(rating) + '</span>' +
    (r.skillId ? interviewEvidence(r.hire,r.skillId) : '') + (scorecard ? importedScorecard(r.hire,r.skillId) : '') +
    '</dd></div><div><dt class="probation-question">' + labels.probation +
    '</dt><dd><strong class="comparison-result probation-skill-result">' + ratingMarkup(probationAnswer(skill,r.probation)) +
    '</strong>' + probationEvidence(r.probation,r.hire) + '</dd></div></dl></div>';
}

function viewCaseButton(id,label='View case') {
  return '<button type="button" class="text-btn case-view-link" data-import-hire="' + escape(id) + '">' + label + '</button>';
}

function comparison(r,options={}) {
  return '<article class="import-card imported-comparison evidence-match"><header class="comparison-person"><h4>' +
    escape(r.hire.hire_id) + '</h4>' + overallBadge(r.hire) + '</header>' +
    (r.actualRole ? '<p class="row-meta">' + escape(r.actualRole) + '</p>' : '') +
    ratingColumns(r,options) + viewCaseButton(r.hire.hire_id) + '</article>';
}

function ratedPopulationNote(kind,rows,subject='skill') {
  if (!['false-confidence','too-strict'].includes(kind)) return '';
  const rated = rows.filter(row => matchesPatternRating(kind,row.rating));
  const missing = rated.filter(row => probationAnswer(row.hire.plan.role.skills.get(row.skillId),row.probation) === 'Not recorded').length;
  const rating = kind === 'false-confidence' ? 'a Met interview rating' : 'a Partially met or Didn’t meet interview rating';
  return '<p class="row-meta">The ' + rated.length + ' had completed probation reviews and ' + rating +
    ' for this ' + subject + '. ' + (missing ? missing + ' had no recorded probation result for this ' +
      subject + '.' : 'All had a recorded probation result for this ' + subject + '.') + '</p>';
}

function corePatterns(){
  return [...(model.behaviourFindings??[])].sort((a,b)=>b.matching.length-a.matching.length).map(f=>{
    const others=f.display.filter(row=>!row.matches);
    const matches=f.display.filter(row=>row.matches);
    const story=behaviourFindingCopy(f.matching.length,!f.rated,f.kind==='too-strict' ? matches.map(row=>row.rating) : null);
    const population=f.rated ? ratedPatternPopulation({kind:f.kind,rows:matches},
      f.display.map(row=>row.rating),'core behaviour') : skippedBehaviourPopulation(f);
    return '<section class="import-card pattern" data-cross-role-pattern data-behaviour-finding="'+(f.kind==='too-strict'?'rating-positive':f.rated?'rating-gap':'not-asked')+'"><div class="pattern-role-line"><h3 class="pattern-behaviour">Core behaviour: '+
      escape(f.skill.title)+'</h3><span class="row-meta">Scorecard '+escape(f.scorecard)+'</span></div>'+
      '<p class="pattern-explanation"><span class="pattern-outcome pattern-outcome--'+(story.tone??'concern')+'">'+escape(story.outcome)+'</span>'+escape(story.contrast)+'</p>'+
      '<p class="pattern-signal"><strong>Signal:</strong> '+escape(story.signal)+'</p>'+
      '<details class="disclosure"><summary>View evidence</summary>'+
      '<p class="evidence-finding">'+escape(population)+'</p>'+interviewRatingsLine(story.interviewRatings)+
      (f.rated ? ratedPopulationNote(f.kind,f.display,'core behaviour') : '') +
      importedScorecard(f.display[0].hire,f.display[0].skillId) +
      '<details class="case-standard"><summary>Company-wide expectation</summary><p class="standard-body">' + escape(f.skill.requirement) + '</p></details>' +
      '<h4 class="comparison-heading">Matching cases</h4>'+f.display.filter(row=>row.matches).map(row=>comparison(row,{behaviour:true})).join('')+
      (others.length?'<details class="disclosure"><summary>Other cases ('+others.length+')</summary>'+others.map(row=>comparison(row,{behaviour:true})).join('')+'</details>':'')+
      '<details class="disclosure review-tools"><summary>Review tools</summary>'+
      compareButton('Review interview coverage',f.display[0].hire,f.skill.importSkillId,true,'interview','text-btn')+
      trialNotes.editor((f.kind==='too-strict'?'positive:':f.rated?'rating:':'omission:')+f.scorecard+':'+f.skill.id)+'</details></details></section>';
  }).join('');
}
function importedProbationReasons(dataset, comparisons, core = false) {
  const plans = new Map(dataset.hires.map(hire => [hire.hire_id,hire.plan_id]));
  const reasons = probationReasonPatterns(dataset.data,comparisons,{cohortKey:person=>plans.get(person.id)});
  return reasons.map(reason=>({...reason,scope:core?'Core behaviour':reason.scope}));
}
function probationReasonsSection(reasons){
  if(!reasons.length)return '';
  return '<section aria-label="Probation patterns"><h3>Probation patterns</h3>'+reasons.map(reason=>
    '<article class="import-card pattern" data-probation-pattern>'+
    (reason.scope==='Core behaviour' ? '<h3 class="pattern-behaviour">Core behaviour: '+escape(reason.title)+'</h3>' :
      '<div class="pattern-role-line"><h3 class="pattern-role">'+escape(reason.scope)+'</h3><span class="row-meta">Scorecard '+escape(reason.cohort)+'</span></div>'+
      '<p class="pattern-skill"><span>Skill:</span> '+escape(reason.title)+'</p>')+
    '<p class="pattern-explanation">'+reason.rows.length+' of '+reason.total+' failed probations</p>'+
    '<p class="row-meta">Probation records only</p>'+
    '<details class="disclosure"><summary>View evidence</summary>'+
    (reason.scope==='Core behaviour'?'<p class="row-meta">Scorecard '+escape(reason.cohort)+'</p>':'')+'<p class="evidence-finding">The review listed this gap as a reason in '+reason.rows.length+' of '+reason.total+
    ' failed probations on this scorecard. This does not show how well the interview tested it.</p>'+
    reason.rows.map(({person,evidence})=>{
      const behaviour=reason.scope==='Core behaviour';
      const dataset=behaviour?model.companyModel:model;
      const hire=dataset.hires.find(item=>item.hire_id===person.id);
      const skill=dataset.data.criteria.find(item=>item.id===reason.skillId);
      const row=skill ? importedRow(hire,skill.importSkillId,behaviour) :
        {hire,rating:'Not recorded',probation:hire.observations.find(item=>item.other_skill===reason.title) ?? {evidence,decision_use:'cited'}};
      return comparison(row,{behaviour,scorecard:Boolean(skill)});
    }).join('')+'</details></article>').join('')+'</section>';
}
function render(){
  caseReturn=null;
  document.querySelector('#import-cohort').textContent=model.hires.length+' completed probation reviews from this import · '+
    model.roleCount + (model.roleCount === 1 ? ' role' : ' roles') + ' · ' + model.plans.length +
    (model.plans.length === 1 ? ' interview scorecard' : ' interview scorecards');
  const probationOnly = [...importedProbationReasons(model,model.flags),
    ...(model.companyModel?importedProbationReasons(model.companyModel,(model.behaviourFindings??[]).map(item=>({skillId:item.skill.id})),true):[])];
  const recurringReasons = importedProbationReasons(model,[]);
  results.innerHTML='<h2 tabindex="-1">Patterns worth reviewing</h2>'+
    (!model.flags.length&&!model.behaviourFindings?.length&&!probationOnly.length?'<p>No repeated patterns supported by the imported records.</p>'+
      (model.warnings.some(w=>w.includes('has no overall interview rating'))?'<p><a href="#import-role-coverage" data-open-coverage>Check missing interview ratings</a></p>':''):'')+
    model.flags.map(flag=>{
      const all=evidenceRows(model,flag), matching=all.filter(row=>row.matches), others=all.filter(row=>!row.matches);
      const story=roleFindingCopy(flag);
      const context=rolePatternPopulation(flag,all.map(row=>row.rating));
      const reason=recurringReasons.find(item=>item.skillId===flag.skillId && item.cohort===matching[0].hire.plan_id);
      return '<section class="import-card pattern"><div class="pattern-role-line"><h3 class="pattern-role">'+escape(flag.scope)+
        '</h3><span class="row-meta">Scorecard '+escape(matching[0].hire.plan_id)+'</span></div>'+
        '<p class="pattern-skill"><span>Skill:</span> '+escape(flag.title)+'</p>'+
        '<p class="pattern-explanation"><span class="pattern-outcome pattern-outcome--'+story.tone+'">'+escape(story.outcome)+'</span>'+escape(story.contrast)+'</p>'+
        '<p class="pattern-signal"><strong>Signal:</strong> '+escape(story.signal)+'</p>'+
        '<details class="disclosure"><summary>View evidence</summary>'+
        '<p class="evidence-finding">'+escape(context)+'</p>'+interviewRatingsLine(story.interviewRatings)+
        (reason?'<p class="row-meta">Also noted as a reason in '+reason.rows.length+' of '+reason.total+' failed probations.</p>':'')+
        ratedPopulationNote(flag.kind,all) +
        importedScorecard(matching[0].hire,matching[0].hire.plan.skills.has(matching[0].skillId) ? matching[0].skillId : undefined) +
        (matching[0].skillId ? '<details class="case-standard"><summary>What the job required</summary><p class="standard-body">' +
          escape(matching[0].hire.plan.role.skills.get(matching[0].skillId).expectation) + '</p></details>' : '') +
        '<h4 class="comparison-heading">Matching cases</h4>'+matching.map(row=>comparison(row)).join('')+
        (others.length?'<details class="disclosure"><summary>Other cases ('+others.length+')</summary>'+others.map(comparison).join('')+'</details>':'')+
        '<details class="disclosure review-tools"><summary>Review tools</summary>'+
        trialNotes.editor('role:'+flag.id)+'</details></details></section>';
    }).join('')+
    corePatterns() + probationReasonsSection(probationOnly) +
    '<details id="import-records" class="import-card"><summary><h2 class="import-records-heading">Case records</h2></summary>'+
    '<div class="review-controls case-record-controls"><div class="lens-controls case-lenses" role="group" aria-label="Case records view">' +
    ['Role requirements','Core Behaviours','Failed probations'].map((label,i) => '<button type="button" class="outline-btn" data-import-lens="' +
      ['role','core','failed'][i] + '">' + label + '</button>').join('') + '</div><div class="case-record-tools">' +
    '<button type="button" class="outline-btn" data-import-lens="coverage">Assessment coverage</button></div></div>' +
    '<div id="import-record-view"></div>' +
    '<label class="import-search">Search by hire ID <input id="import-case-search" type="search"></label><div id="import-cases"></div></details>';
  results.querySelector('#import-case-search').addEventListener('input',e=>showCases(e.target.value));
  renderRecordView('role');
  showCases('');
}

function importedRow(hire,skillId,behaviour=false) {
  return {hire,skillId,rating:recordedInterview(hire.skillResults.get(skillId)?.result),
    actualRole:behaviour ? model.hires.find(item => item.hire_id === hire.hire_id)?.plan.role.role_name : '',
    probation:hire.observations.find(item => item.skill_id === skillId)};
}

function compareButton(label,hire,skillId,behaviour,focused=false,style='outline-btn') {
  return '<button type="button" class="' + style + '" data-import-compare="' +
    escape(JSON.stringify([hire.hire_id,skillId,behaviour,focused])) + '">' + label + '</button>';
}

function importedSortButton(key,mobile=false) {
  const {label,short} = caseSortColumns[key];
  return '<button type="button" class="case-sort-button ' + (mobile?'case-sort-touch':'case-sort-header') +
    '" data-import-sort="' + key + '"' + (mobile?' aria-label="' + escape(label) + '"':'') + '>' +
    caseSortButtonText(mobile?short:label,'↕') + '</button>';
}

function sortImportedCases(button) {
  const wrapper = button.closest('.import-case-table');
  const key = button.dataset.importSort;
  const direction = wrapper.dataset.sortKey === key ? -Number(wrapper.dataset.sortDirection) : 1;
  const reset = key === 'reset';
  const body = wrapper.querySelector('tbody');
  const rows = [...body.rows].sort((a,b) =>
    (reset ? 0 : compareCaseRatings(key,a.dataset[key],b.dataset[key],direction)) ||
    Number(a.dataset.defaultOrder) - Number(b.dataset.defaultOrder));
  body.append(...rows);
  wrapper.dataset.sortKey = reset ? '' : key;
  wrapper.dataset.sortDirection = direction;
  for (const control of wrapper.querySelectorAll('button[data-import-sort]:not([data-import-sort=reset])')) {
    const active = control.dataset.importSort === key;
    control.querySelector('.case-sort-arrow').textContent = active ? (direction === 1 ? '↑' : '↓') : '↕';
    const heading = control.closest('th');
    if (heading && active) heading.setAttribute('aria-sort',direction === 1 ? 'ascending' : 'descending');
    else heading?.removeAttribute('aria-sort');
  }
  const status = wrapper.querySelector('.case-sort-status');
  status.textContent = reset ? 'Workbook order' :
    caseSortColumns[key].short + ' · ' + caseSortColumns[key].ends[direction === 1 ? 0 : 1].toLowerCase();
  wrapper.querySelector('[data-import-sort=reset]').hidden = reset;
  if (reset) status.focus({preventScroll:true});
}

function cohortRecords(dataset,behaviour) {
  if (!dataset) return '<p>No Core Behaviour Scorecard was included in this import.</p>';
  return dataset.plans.map(plan => {
    const hires = dataset.hires.filter(hire => hire.plan === plan);
    if (!hires.length) return '';
    return '<section class="import-card"><h3>' + escape(behaviour ? 'Core behaviours' : plan.role.role_name) + '</h3>' +
      '<p class="row-meta">Scorecard: ' + escape(plan.name??(behaviour?'Core Behaviour Scorecard':plan.role.role_name)) + '</p>' + [...plan.role.skills.values()].map(skill => {
        const id = skill.skill_id;
        return '<details class="disclosure"><summary>' + escape(skill.skill_name) + '</summary><p>' + escape(skill.expectation) + '</p>' +
          '<div class="table-wrap case-ratings-table import-case-table">' +
          '<div class="case-sort-bar"><span class="case-sort-status" role="status" tabindex="-1">Workbook order</span>' +
          '<button type="button" class="text-btn case-sort-reset" data-import-sort="reset" hidden>Reset sort</button>' +
          '<div class="case-sort-touch-controls" role="group" aria-label="Sort hires">' +
          Object.keys(caseSortColumns).map(key=>importedSortButton(key,true)).join('') + '</div></div>' +
          '<table role="table" aria-label="' + escape(skill.skill_name) + ' cases">' + caseColumnGroup() + '<thead><tr>' +
          caseTableColumns.map(([key,label])=>'<th scope="col"' + (key==='evidence'?' class="row-end"':'') + '>' +
            (Object.hasOwn(caseSortColumns,key) ? '<span class="case-sort-mobile-label">' + escape(label) + '</span>' +
              importedSortButton(key) : escape(label)) + '</th>').join('') + '</tr></thead><tbody>' +
          hires.map((hire,i) => {
            const row = importedRow(hire,id,behaviour);
            const answer = probationAnswer(skill,row.probation);
            return '<tr role="row" data-case="' + escape(hire.hire_id) + '" data-default-order="' + i +
              '" data-outcome="' + escape(outcome[hire.probation_outcome]) + '" data-interview="' + escape(row.rating) +
              '" data-probation="' + escape(answer) + '"><th role="rowheader" scope="row">' +
              viewCaseButton(hire.hire_id,escape(hire.hire_id)) + '</th><td role="cell" class="overall-cell">' +
              '<span class="mobile-label">Overall probation outcome</span>' + overallBadge(hire) +
              '</td><td role="cell" class="interview-cell"><span class="mobile-label">Interview rating</span>' + ratingMarkup(row.rating) +
              '</td><td role="cell" class="observation-cell"><span class="mobile-label">Met in probation?</span>' + ratingMarkup(answer) +
              '</td><td role="cell" class="row-end">' + compareButton('View evidence',hire,id,behaviour,true,'text-btn case-record-link') + '</td></tr>';
          }).join('') + '</tbody></table></div></details>';
      }).join('') + '</section>';
  }).join('');
}

function fullCaseEntries(hire) {
  const rows = [hire,hire.company].filter(Boolean).flatMap(record =>
    [...record.plan.role.skills.values()].map(skill => {
      const behaviour = record !== hire;
      const row = importedRow(record,skill.skill_id,behaviour);
      return {...row, name:skill.skill_name,category:behaviour?'core':'role',behaviour,skill,
        gap:row.probation && (['no','partially'].includes(row.probation.probation_result) ||
          (row.probation.observation === 'gap' && row.probation.decision_use !== 'excluded'))};
    }));
  return rows.concat(hire.observations.filter(review => !review.skill_id).map(review=>({
    hire,name:review.other_skill,category:'other',probation:review,rating:'Not recorded',
    gap:review.observation === 'gap' && review.decision_use !== 'excluded'
  })));
}

function failedRecords() {
  const hires = model.hires.filter(hire => hire.probation_outcome === 'fail')
    .sort((a,b) => b.probation_date.localeCompare(a.probation_date) || a.hire_id.localeCompare(b.hire_id));
  if (!hires.length) return '<p>No failed probations to review.</p>';
  return '<div class="failed-case-list"><div class="failed-case-head"><span>Hire</span><div><h3 class="failed-gap-heading">Probation gaps</h3>' +
    gapLegend() + '</div></div>' + hires.map(hire => {
      const gaps = Map.groupBy(fullCaseEntries(hire).filter(row=>row.gap), row=>row.probation.decision_use==='cited'?'cited':'additional');
      const cited = [...new Map((gaps.get('cited') ?? []).map(row=>[row.name.toLowerCase(),row])).values()];
      const additional = [...new Map((gaps.get('additional') ?? []).filter(row=>
        !cited.some(item=>item.name.toLowerCase()===row.name.toLowerCase())).map(row=>[row.name.toLowerCase(),row])).values()];
      return '<article class="hire-group failed-case-row"><div class="hire-summary"><span><strong>' + escape(hire.hire_id) +
        '</strong><small>' + escape(hire.plan.role.role_name) + '</small></span><div class="failed-case-gap hire-reason">' +
        gapLine('cited',cited) + gapLine('additional',additional) + '</div></div>' + viewCaseButton(hire.hire_id,'View full case') + '</article>';
    }).join('') + '</div>';
}

function importedAssessmentName(plan,plans) {
  const name=plan.name??plan.role.role_name;
  return plans.filter(other=>(other.name??other.role.role_name)===name).length>1?name+' ('+plan.plan_id+')':name;
}

function importedCoverage() {
  const behaviour=coverageView.kind==='core';
  const dataset=behaviour?model.companyModel:model;
  const plans=dataset?.plans??[];
  const countsByRole=Map.groupBy(plans,plan=>plan.role.role_name);
  const groups=Map.groupBy(plans,plan=>behaviour?'':plan.role.role_name);
  return coverageTable([...groups].map(([label,items])=>({label,rows:items.flatMap(plan=>{
    const hires=dataset.hires.filter(hire=>hire.plan===plan);
    if (!hires.length) return [];
    return [...plan.role.skills.values()].map(skill=>{
      const id=skill.skill_id;
      const stages=[...new Set((plan.skills.get(id)??[]).map(q=>q.stage))].join(', ');
      const stageLabel=stages||'No question mapped';
      const card=importedAssessmentName(plan,plans);
      const distinguish=behaviour?plans.length>1:countsByRole.get(label).length>1;
      return {id:plan.criteria.get(id).id,name:skill.skill_name,assessedIn:distinguish?card+' · '+stageLabel:stageLabel,
        counts:assessmentCounts(hires.map(hire=>importAssessmentState(hire,id))),
        action:compareButton('View assessment',hires[0],id,behaviour,'interview','evidence-btn')};
    });
  })})),coverageView);
}

let recordLens = 'role';
function renderRecordView(lens) {
  const target = results.querySelector('#import-record-view');
  const controls = results.querySelector('.case-lenses');
  const coverageButton = results.querySelector('.case-record-tools button');
  const coverage = lens === 'coverage';
  if (!coverage) recordLens = lens;
  results.querySelector('.import-records-heading').textContent=coverage?'Assessment coverage':'Case records';
  controls.hidden = coverage;
  coverageButton.textContent = coverage ? 'Back to Case records' : 'Assessment coverage';
  coverageButton.dataset.importLens = coverage ? recordLens : 'coverage';
  for (const button of controls.querySelectorAll('button')) button.setAttribute('aria-pressed',String(button.dataset.importLens === recordLens));
  target.innerHTML = coverage ? '<div id="import-role-coverage" tabindex="-1">'+importedCoverage()+'</div>' :
    lens === 'failed' ? failedRecords() : cohortRecords(lens === 'core' ? model.companyModel : model,lens === 'core');
}

function showCases(query){
  const found=model.hires.filter(h=>h.hire_id.toLowerCase().includes(query.trim().toLowerCase()));
  results.querySelector('#import-cases').innerHTML=found.length?found.map(hire=>{
    const rows = fullCaseEntries(hire);
    const failed = hire.probation_outcome === 'fail';
    const bdr=hire.plan_id==='DEMO-SALES-V1'&&hire.plan.role_id==='SALES'&&hire.plan.role_version==='1';
    const cited = rows.filter(row=>row.probation?.decision_use==='cited' && (!failed || row.gap));
    const additional = failed ? rows.filter(row=>row.gap && !cited.includes(row)) : [];
    const others = rows.filter(row=>!cited.includes(row) && !additional.includes(row));
    const card = row => isHistoricalGap(hire.person,row.name) ?
      '<section class="import-card person-story"><p class="row-meta">Other gap</p><h3>' + escape(row.name) + '</h3>' +
        (row.name===historicalHandoverName?'<p>'+escape(probationFeedback(row.probation.evidence))+'</p>':probationEvidence(row.probation,hire)) + '</section>' :
      '<section class="import-card person-story"><p class="row-meta">' +
      ({role:'Role requirement',core:'Core behaviour',other:'Additional finding'})[row.category] + '</p><h3>' + escape(row.name) +
      '</h3>' + (row.skill ? '<p>' + escape(row.skill.expectation) + '</p>' : '') +
      ratingColumns(row,{behaviour:row.behaviour,scorecard:!bdr||row.behaviour}) + (row.skillId ?
        compareButton('View evidence',row.hire,row.skillId,Boolean(row.behaviour),true) + compareButton(row.behaviour ? 'Compare this behaviour across roles' : 'Compare this skill across ' +
          hire.plan.role.role_name + ' hires',row.hire,row.skillId,Boolean(row.behaviour)) : '') + '</section>';
    return '<details class="import-card import-hire" id="import-hire-'+escape(hire.hire_id)+'"><summary>'+escape(hire.hire_id)+
      ' <span class="hire-context">· '+escape(hire.plan.role.role_name)+' · '+escape(outcome[hire.probation_outcome])+'</span></summary>'+
      (caseReturn && query.trim()===hire.hire_id?'<button type="button" class="text-btn case-view-link" data-back-to-import-finding>'+(caseReturn.dialog?'Back to evidence':'Back to finding')+'</button>':'')+
      '<p class="row-meta">Scorecard: '+escape(hire.plan.name??hire.plan.role.role_name)+'</p>' +
      (bdr?importedScorecard(hire):'')+
      (cited.length ? '<h3>Noted in the decision</h3>' +
        cited.map(card).join('') : failed ? '<p>No gaps noted in the probation decision.</p>' : '') +
      (additional.length ? '<section class="additional-case-gaps"><h3>Other gaps recorded</h3>' + additional.map(card).join('') + '</section>' : '') +
      (others.length ? '<details class="disclosure"><summary>Other observations</summary>' + others.map(card).join('') + '</details>' : '') + '</details>';
  }).join(''):'<p>No hire IDs match “'+escape(query.trim())+'”.</p>';
}

const evidenceDialog = document.querySelector('#import-evidence-dialog');
const assessmentFoot=evidenceDialog.querySelector('.dialog-foot');
let evidenceTrigger, comparisonBack, importedAssessment;

function closeImportedComparison() {
  if (!comparisonBack) {
    evidenceDialog.close();
    return;
  }
  const {trigger,scrollTop}=comparisonBack;
  comparisonBack=null;
  openImportedComparison(trigger);
  const body=evidenceDialog.querySelector('.dialog-body');
  body.scrollTop=scrollTop;
  body.querySelector('[data-import-compare]')?.focus({preventScroll:true});
}
evidenceDialog.querySelector('[data-close-import-evidence]').addEventListener('click',closeImportedComparison);
evidenceDialog.addEventListener('cancel',event=>{
  if (!comparisonBack) return;
  event.preventDefault();
  closeImportedComparison();
});
evidenceDialog.addEventListener('close',()=>{
  if (!caseReturn?.dialog) evidenceTrigger?.focus({preventScroll:true});
});

function linkedAssessments(dataset,selected,skillId,behaviour) {
  const skill=selected.plan.role.skills.get(skillId);
  return dataset.plans.flatMap(plan=>{
    // Skill IDs are scoped to a role. Across roles, require an explicit link.
    const match=[...plan.role.skills.values()].find(item=>
      (plan.role_id===selected.plan.role_id && item.skill_id===skillId) ||
      (!behaviour && skill.linked_skill_id && item.linked_skill_id===skill.linked_skill_id));
    const hires=dataset.hires.filter(hire=>hire.plan===plan);
    return match&&hires.length?[{plan,skill:match,hires}]:[];
  });
}

const flagKey='hiring-signals-import-review-flags';
function readImportedFlags() {
  if(!model.importKey) return sessionFlags;
  try { return JSON.parse(localStorage.getItem(flagKey)??'[]'); }
  catch { return []; }
}

function renderImportedAssessment() {
  const {selected,skillId,behaviour,groups,view,editing,focusedCase,fromFullCase}=importedAssessment;
  const skill=selected.plan.role.skills.get(skillId);
  const countRows=groups.flatMap(group=>group.hires.map(hire=>({hire,id:group.skill.skill_id})));
  const counts=assessmentCounts(countRows.map(({hire,id})=>importAssessmentState(hire,id)));
  const probation=view==='probation';
  const total=countRows.length;
  const noProbation=probation?countRows.filter(({hire,id})=>probationAnswer(hire.plan.role.skills.get(id),importedRow(hire,id,behaviour).probation)==='Not recorded').length:0;
  const displayRole=hire=>behaviour?model.hires.find(item=>item.hire_id===hire.hire_id).plan.role.role_name:hire.plan.role.role_name;
  // Scope saved flags to the workbook and its linked assessments.
  const identity=JSON.stringify([model.importKey,...groups.map(group=>JSON.stringify([group.plan.plan_id,group.skill.skill_id])).sort()]);
  importedAssessment.identity=identity;
  importedAssessment.rows=countRows;
  const saved=readImportedFlags().filter(flag=>flag.assessment===identity);
  assessmentFoot.innerHTML=(comparisonBack||fromFullCase?
    '<button type="button" class="outline-btn" data-import-back-to-case>'+(comparisonBack?'Back to evidence':'Back to case')+'</button>':'')+
    (total?'<button type="button" class="outline-btn" data-import-flag>'+(editing?'Cancel flag':'Flag for review')+'</button>':'');
  assessmentFoot.hidden=!assessmentFoot.innerHTML;
  evidenceDialog.querySelector('h2').textContent=skill.skill_name;
  evidenceDialog.querySelector('.dialog-body').innerHTML=assessmentTabs(view,editing)+'<p>'+escape(skill.expectation)+'</p>'+
    '<p class="assessment-population">'+(probation?total+' completed probation reviews. '+(total-counts.rated)+
      ' had no recorded interview rating. '+noProbation+' had no recorded probation result.':counts.rated+' of '+total+
      ' eligible interviews in the workbook had a recorded rating.'+(counts.gaps.length?' '+counts.gaps.join(' · ')+'.':''))+'</p>'+
    (saved.length?'<details class="disclosure"><summary>Saved flags ('+saved.length+')</summary>'+saved.map(flag=>'<p>'+escape(flag.reason)+
      '</p><ul>'+flag.cases.map(item=>'<li>'+escape(item.hireId)+': '+(item.refs.length?escape(item.refs.join(', ')):'No source reference supplied')+'</li>').join('')+
      '</ul>').join('')+'</details>':'')+
    (editing?'<form id="import-assessment-flag" class="assessment-flag-form"><h3 tabindex="-1">Flag for review</h3>'+
      '<p class="review-hint">Select the records to include. Saved in this browser.</p><div class="review-case-picker">'+countRows.map(({hire},i)=>
        '<label class="check-line"><input type="checkbox" name="case" value="'+i+'"'+(hire===focusedCase?' checked':'')+
        '> Include '+escape(hire.hire_id)+' in flag</label>').join('')+'</div>'+
      '<label for="import-review-question">What should we review?</label><textarea id="import-review-question" name="reason" rows="3" maxlength="1000" required></textarea>'+
      '<p class="form-error" role="alert" hidden></p><button class="primary-btn" type="submit">Save flag</button></form>':'')+
    groups.map(({plan,skill:groupSkill,hires})=>{
      const id=groupSkill.skill_id;
      const name=importedAssessmentName(plan,groups.map(group=>group.plan));
      const shared=hires.length?importedScorecard(hires[0],id):'';
      return '<section class="assessment-group">'+(behaviour?'<h3>'+escape(name)+'</h3>':'')+
        (!behaviour&&groups.length===1?'<h3>'+escape(plan.role.role_name)+'</h3>':'')+
        shared+[...Map.groupBy(hires,displayRole)].map(([role,cases])=>{
          const header=behaviour||groups.length>1?'<h4>'+escape(role)+(behaviour?'':' · '+escape(name))+'</h4>':'';
          if(probation) {
            const focused=cases.find(hire=>hire===focusedCase);
            const comparisons=cases.filter(hire=>hire!==focused).map(hire=>comparison(importedRow(hire,id,behaviour),{behaviour})).join('');
            return header+(focused?comparison(importedRow(focused,id,behaviour),{behaviour}):'')+
              (focused&&comparisons?'<details class="disclosure"><summary>Other reviews ('+(cases.length-1)+')</summary>'+comparisons+'</details>':comparisons);
          }
          return header+'<ul class="assessment-records">'+cases.map(hire=>'<li data-assessment-case="'+escape(hire.hire_id)+'">'+
            '<div class="assessment-record-result"><strong>'+escape(hire.hire_id)+'</strong><span>'+
            ratingMarkup(recordedInterview(hire.skillResults.get(id)?.result))+'</span></div>'+interviewEvidence(hire,id,true)+'</li>').join('')+'</ul>';
        }).join('')+'</section>';
    }).join('');
}

function openImportedComparison(button) {
  const [id,skillId,behaviour,mode]=JSON.parse(button.dataset.importCompare);
  if (evidenceDialog.open && mode!==true && !importedAssessment)
    comparisonBack={trigger:evidenceTrigger,scrollTop:evidenceDialog.querySelector('.dialog-body').scrollTop};
  else if (!evidenceDialog.open) comparisonBack=null;
  const dataset=behaviour?model.companyModel:model;
  const selected=dataset.hires.find(hire=>hire.hire_id===id);
  const skill=selected.plan.role.skills.get(skillId);
  const body=evidenceDialog.querySelector('.dialog-body');
  if (mode===true) {
    importedAssessment=null;
    assessmentFoot.hidden=true;
    const fromFullCase=Boolean(button.closest('.import-hire'));
    evidenceDialog.querySelector('h2').textContent=id;
    body.innerHTML='<p class="row-meta">'+escape(skill.skill_name)+'</p>'+
      '<div class="case-outcome"><span>Overall probation</span>'+overallBadge(selected)+'</div>'+
      '<p>'+escape(skill.expectation)+'</p>'+importedScorecard(selected,skillId)+
      ratingColumns(importedRow(selected,skillId,behaviour),{behaviour})+(fromFullCase?
        '<button class="outline-btn" type="button" data-import-back-to-case>Back to case</button>':
        '<button class="outline-btn" type="button" data-import-hire="'+escape(id)+'">View full case</button>')+
      compareButton(behaviour?'Compare this behaviour across roles':'Compare this skill across '+selected.plan.role.role_name+' hires',selected,skillId,behaviour);
  } else {
    importedAssessment={selected,skillId,behaviour,groups:linkedAssessments(dataset,selected,skillId,behaviour),
      view:mode==='interview'?'interview':'probation',fromFullCase:Boolean(button.closest('.import-hire')),focusedCase:mode==='interview'?null:selected,editing:false};
    renderImportedAssessment();
  }
  body.scrollTop=0;
  if (!evidenceDialog.open) {
    evidenceTrigger=button;
    evidenceDialog.showModal();
  }
  evidenceDialog.querySelector('h2').focus({preventScroll:true});
}

evidenceDialog.addEventListener('submit',event=>{
  if(event.target.id!=='import-assessment-flag')return;
  event.preventDefault();
  const form=event.target;
  const data=new FormData(form);
  const selected=data.getAll('case').map(i=>importedAssessment.rows[Number(i)]);
  const error=form.querySelector('.form-error');
  const reason=data.get('reason').trim();
  if(!selected.length||!reason) {
    error.textContent=selected.length?'Enter what should be reviewed.':'Select at least one case.';
    error.hidden=false;
    return;
  }
  const cases=selected.map(({hire,id})=>({hireId:hire.hire_id,refs:[...new Set([
    hire.skillResults.get(id)?.source_ref,...hire.answers.filter(answer=>answer.skill_id===id).map(answer=>answer.source_ref),
    ...(importedAssessment.view==='probation'?hire.observations.filter(review=>review.skill_id===id).map(review=>review.source_ref):[])
  ].filter(Boolean))]}));
  try {
    const flags=[...readImportedFlags(),{assessment:importedAssessment.identity,reason,cases}];
    if(model.importKey) localStorage.setItem(flagKey,JSON.stringify(flags));
    else sessionFlags=flags;
    importedAssessment.editing=false;
    renderImportedAssessment();
    const saved=evidenceDialog.querySelector('details.disclosure');
    saved.open=true;
    saved.querySelector('summary').focus({preventScroll:true});
  } catch {
    error.textContent='The flag could not be saved. Your draft is still here.';
    error.hidden=false;
  }
});

function importActions(event) {
  const button=event.target.closest('button');
  const coverageLink=event.target.closest('[data-open-coverage]');
  if (coverageLink) {
    event.preventDefault();
    results.querySelector('#import-records').open=true;
    coverageView.kind=coverageLink.hash==='#import-role-coverage'?'role':'core';
    renderRecordView('coverage');
    const target = results.querySelector(coverageLink.hash);
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'start'});
  } else if (button?.dataset.coverageTab && results.contains(button)) {
    coverageView.kind=button.dataset.coverageTab;
    renderRecordView('coverage');
    results.querySelector('[data-coverage-tab="'+coverageView.kind+'"]').focus({preventScroll:true});
  } else if (button?.dataset.assessmentTab && evidenceDialog.contains(button) && importedAssessment) {
    importedAssessment.view=button.dataset.assessmentTab;
    renderImportedAssessment();
    evidenceDialog.querySelector('[data-assessment-tab="'+importedAssessment.view+'"]').focus({preventScroll:true});
  } else if (button?.hasAttribute('data-import-flag')) {
    importedAssessment.editing=!importedAssessment.editing;
    renderImportedAssessment();
    evidenceDialog.querySelector(importedAssessment.editing?'#import-assessment-flag h3':'[data-import-flag]').focus();
  } else if (button?.dataset.importSort) {
    sortImportedCases(button);
  } else if (button?.dataset.importLens) {
    renderRecordView(button.dataset.importLens);
  } else if (button?.hasAttribute('data-import-back-to-case')) {
    closeImportedComparison();
  } else if (button?.dataset.importCompare) {
    openImportedComparison(button);
  } else if (button?.dataset.action==='import-scorecard') {
    const [id,planId,skillId]=JSON.parse(button.dataset.value);
    const hire=[...model.hires,...(model.companyModel?.hires ?? [])].find(item=>item.hire_id===id && item.plan_id===planId);
    const questions=skillId ? hire.plan.skills.get(skillId) : [...hire.plan.questions.values()];
    showScorecard('<p class="row-meta">' + escape(hire.plan.name??hire.plan.role.role_name) + '</p>' +
      questions.map((question,i)=>'<section><h3>Question ' + (i+1) + '</h3><p>' + escape(question.question) +
        '</p><p class="row-meta">' + escape(question.stage) + '</p></section>').join(''),button);
  } else if (button?.dataset.importHire) {
    const records=results.querySelector('#import-records'), query=results.querySelector('#import-case-search');
    caseReturn={button,scrollY:window.scrollY,query:query.value,open:records.open,dialog:evidenceDialog.open,
      expanded:[...records.querySelectorAll('#import-cases > details[open]')].map(item=>item.id)};
    if(evidenceDialog.open)evidenceDialog.close();
    records.open=true;query.value=button.dataset.importHire;showCases(query.value);
    const item=document.getElementById('import-hire-'+query.value);
    if(item){item.open=true;item.querySelector('summary').focus({preventScroll:true});item.scrollIntoView({block:'start'});}
  } else if (button?.hasAttribute('data-back-to-import-finding') && caseReturn) {
    const former=caseReturn;
    caseReturn=null;
    const records=results.querySelector('#import-records'), query=results.querySelector('#import-case-search');
    query.value=former.query;showCases(query.value);
    for(const id of former.expanded)document.getElementById(id)?.setAttribute('open','');
    records.open=former.open;
    if(former.dialog){
      if (!evidenceTrigger?.isConnected) evidenceTrigger=[...results.querySelectorAll('[data-import-compare]')].find(control=>
        control.dataset.importCompare===evidenceTrigger?.dataset.importCompare && control.getClientRects().length);
      evidenceDialog.showModal();
    }
    former.button.focus({preventScroll:true});
    window.scrollTo(0,former.scrollY);
  }
}
results.addEventListener('change',event=>{
  if(!event.target.matches('[data-coverage-gaps]'))return;
  coverageView.onlyGaps=event.target.checked;
  renderRecordView('coverage');
  results.querySelector('[data-coverage-gaps]').focus({preventScroll:true});
});
results.addEventListener('click',importActions);
evidenceDialog.addEventListener('click',importActions);
