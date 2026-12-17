import { assessmentCounts, assessmentStatus, assessmentTabs, coverageTable, caseColumnGroup, caseSortButtonText, caseSortColumns, caseTableColumns, compareCaseRatings, gapLegend, gapLine, interviewRatingsLine, scorecardButton, showScorecard } from './evidence-ui.mjs';
import { createTrialNotes } from './trial-notes.mjs';
import { fixtures } from './fixtures.mjs';
import { caseEvidence, caseRows, cohort, followThrough, interviewSkillRating, unique } from './core.mjs';
import { interviewFinding, probationFindings } from './summaries.mjs';
import { assessmentReviewFlags, behaviourFindingCopy, companyValueSummary, feedbackOnlyLabel, explicitProbationLabel, distinctDecisionRationale, isHistoricalGap, historicalBdrDocumentationName, historicalHandoverName, interviewRatingBreakdown, matchesPatternRating, positiveBehaviourPatterns, probationFeedback, normaliseSkill as normaliseSkillText, outcomeEvidence, probationReasonPatterns, probationSignal, probationSkillStatus, probationExpectationAnswer, skillComparisonLabels, ratedPatternPopulation, reviewComparison, roleFindingCopy, rolePatternPopulation, skippedBehaviourPopulation, topicFor, unaskedBehaviourPatterns } from './comparison.mjs';
import { additionsSinceDecision, createQueue, decisionLabels, evidenceKeys, flagDisposition, flagPopulation, populations } from './flags.mjs';

const { criteria, sources } = fixtures;
const archivedCases = fixtures.archivedCases ?? [];
const archivedCriteria = fixtures.archivedCriteria ?? [];
const archive = {...fixtures,cases:archivedCases,criteria:archivedCriteria};
const byId = Object.fromEntries([...criteria,...archivedCriteria].map(criterion => [criterion.id, criterion]));
const completedCases = fixtures.cases.filter(person => person.probation)
  .sort((a,b) => a.name.localeCompare(b.name));
const queue = createQueue();
const queueChannel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('hiring-feedback-loop-v5') : null;
let queueRevision = 0;
const workspace = document.querySelector('#review-content');
const homeCaseSearch = document.querySelector('#home-case-search');
homeCaseSearch.innerHTML = caseSearchButton();
const reviewFlags = document.querySelector('#review-flags');
const reviewToggle = reviewFlags.querySelector('summary');
const reviewFlagsHome = reviewFlags.parentElement;
const phoneCaseToolbar = matchMedia('(max-width: 560px)');
const sidebar = document.querySelector('#sidebar');
const queueContent = document.querySelector('#queue-content');
const dialog = document.querySelector('#inspector');
const trialNotes = createTrialNotes({persistent:true});
trialNotes.bind(dialog);
const dialogTitle = document.querySelector('#dialog-title');
const dialogBody = document.querySelector('#dialog-body');
const closeInspector = document.querySelector('#close-inspector');
const dialogFoot = document.querySelector('#dialog-foot');
const live = document.querySelector('#live');
const scorecardDialog = document.querySelector('#scorecard-dialog');
document.querySelector('#close-scorecard').addEventListener('click',()=>scorecardDialog.close());
let storageIssue = false;
let flags = {};
const savedLocation = history.state?.hireLocation;
let selectedHire = fixtures.cases.find(person => person.id === savedLocation?.hire && person.probation)?.id ?? '';
let view = selectedHire && savedLocation.view === 'probation' ? 'probation' : 'home';
let caseLens = 'roles';
const coverageView={kind:'core',onlyGaps:false};
const expandedSkills = new Set();
const caseSorts = new Map();
let queueTab = 'saved';
let queueNotice = '';
let evidenceView = null;
let lastFocus = null;

const safe = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
function overallOutcome(value) {
  const tones = new Map([
    ['Strong pass', 'strong'],
    ['Pass with development areas', 'development'],
    ['Failed probation', 'failed']
  ]);
  return '<span class="overall-result outcome ' + (tones.get(value) ?? '') + '">' + safe(value) + '</span>';
}

function button(label, action, value, css = 'text-btn') {
  return '<button type="button" class="' + css + '" data-action="' + action + '" data-value="' +
    safe(value) + '">' + safe(label) + '</button>';
}

function sourceLinks(refs) {
  return '<div class="source-links">' + unique(refs).filter(ref => Object.hasOwn(sources, ref)).map(ref =>
    button(sourceLabel(sources[ref]), 'source', ref, 'source-link')).join('') + '</div>';
}

function focusMatching(old) {
  if (!old) return;
  if (old.getClientRects().length && !old.disabled) {
    old.focus();
    return;
  }
  const match = (old.id && document.getElementById(old.id)) || [...document.querySelectorAll('[data-action]')].find(control =>
    control.dataset.action === old.dataset.action && control.dataset.value === old.dataset.value &&
    control.getClientRects().length && !control.disabled);
  const queueTabControl = reviewFlags.open ? sidebar.querySelector('.queue-tab[aria-pressed="true"]') : null;
  (match ?? queueTabControl ?? reviewToggle).focus();
}

function caseButton(criterion, candidate) {
  return button('View evidence', 'case', criterion.id + ':' + candidate.id, 'evidence-btn');
}

function interviewRecordState(assessment) {
  const rating=interviewSkillRating(assessment);
  if (rating==='Not asked') return 'not-asked';
  if (rating!=='No score recorded') return 'rated';
  if (assessment.asked==='Yes') return 'unrated';
  if (assessment.ref && sources[assessment.ref]?.kind!=='Stage record') return 'unclear';
  return 'missing';
}

function renderCoverage() {
  const isCore=coverageView.kind==='core';
  const skills=criteria.filter(skill=>!skill.legacyValue&&(isCore?skill.companyValue:skill.role));
  const groups=Map.groupBy(skills,skill=>isCore?'':skill.role);
  return caseControls(true)+coverageTable([...groups].map(([label,entries])=>({label,rows:entries.map(skill=>({
    id:skill.id,name:topicFor(skill).title,assessedIn:skill.stage,
    counts:assessmentCounts(caseRows(fixtures,skill).map(row=>interviewRecordState(row.assessment))),
    action:button('View assessment','coverage',skill.id,'evidence-btn')
  }))})),coverageView);
}

function gapCitedInProbation(row) {
  return row.observations.some(observation =>
    observation.signal === 'Development' && outcomeEvidence(fixtures,row,observation)?.status === 'cited');
}

function caseSkillAnswer(skill,row,data=fixtures) {
  if(skill.probationTarget===false)return 'Not a probation target';
  const recorded=row.observations.find(item=>item.probationResult)?.probationResult;
  if(recorded)return explicitProbationLabel(recorded,true);
  const status=probationSkillStatus(data,row);
  const mixed=status==='Mixed evidence recorded';
  return probationExpectationAnswer({gap:mixed || status==='Gap recorded',strength:mixed || status==='Strength recorded'});
}

function ratingValue(label, {table = false} = {}) {
  const display = table && ['No score recorded','Not asked'].includes(label) ? 'Not recorded' : label;
  return ['No score recorded','Not recorded'].includes(display) ?
    '<em class="missing-rating">'+safe(display)+'</em>' : safe(display);
}

function probationRatingCell(skill,row) {
  const answer=caseSkillAnswer(skill,row);
  const unavailable=answer==='Not a probation target'?' rating-unavailable':'';
  return '<span class="mobile-label">Met in probation?</span><span class="probation-rating'+unavailable+'">'+ratingValue(answer)+'</span>';
}

function followRow(criterion, row, collapsed = false) {
  const { candidate } = row;
  const column = id => ' headers="' + safe(skillColumnId(criterion,id)) + '"';
  return '<tr role="row" data-skill-record="' + safe(criterion.id) + '" id="' + safe(skillRowId(criterion,candidate)) +
    '" data-case="' + safe(candidate.id) + '"' + (collapsed ? ' hidden' : '') + '><th role="rowheader" scope="row"' + column('hire') + '>' +
    button(candidate.name,'person',candidate.id) + '</th><td role="cell" class="overall-cell"' + column('outcome') + '><span class="mobile-label">Overall probation outcome</span>' +
    overallOutcome(candidate.probation.outcome) + '</td>' +
    '<td role="cell" class="interview-cell"' + column('interview') + '><span class="mobile-label">Interview rating</span>' +
    ratingValue(interviewSkillRating(row.assessment),{table:true}) + '</td>' +
    '<td role="cell" class="observation-cell"' + column('probation') + '>' + probationRatingCell(criterion,row) + '</td>' +
    '<td role="cell" class="row-end"' + column('evidence') + '>' + button('View evidence','case',criterion.id + ':' + candidate.id,'text-btn case-record-link') + '</td></tr>';
}

function skillColumnId(skill,key) { return 'case-columns-' + skill.id + '-' + key; }

function caseSortValue(skill,row,key) {
  if (key === 'outcome') return row.candidate.probation?.outcome;
  if (key === 'interview') return interviewSkillRating(row.assessment);
  return caseSkillAnswer(skill,row);
}

function sortedCaseRows(skill) {
  const sort = caseSorts.get(skill.id);
  return followThrough(fixtures,skill).sort((a,b)=>{
    if (!sort) return newestFirst(a,b);
    return compareCaseRatings(sort.key,caseSortValue(skill,a,sort.key),caseSortValue(skill,b,sort.key),sort.direction) ||
      newestFirst(a,b);
  });
}
function sortButton(skill,key,mobile=false) {
  const {label,short} = caseSortColumns[key];
  const sort = caseSorts.get(skill.id);
  const indicator = sort?.key === key ? (sort.direction === 1 ? '↑' : '↓') : '↕';
  return '<button type="button" class="case-sort-button '+(mobile?'case-sort-touch':'case-sort-header')+
    '" id="'+safe(skillColumnId(skill,key+(mobile?'-touch':'-sort')))+'" data-action="case-sort" data-value="'+
    safe(skill.id)+'" data-sort-key="'+key+'"'+(mobile?' aria-label="'+safe(label)+'"':'')+'>'+
    caseSortButtonText(mobile?short:label,indicator)+'</button>';
}
function sortHeader(skill,key,label) {
  const sort = caseSorts.get(skill.id), sortable = Boolean(caseSortColumns[key]);
  return '<th scope="col" id="'+safe(skillColumnId(skill,key))+'"'+
    (key==='evidence'?' class="row-end"':'')+
    (sort?.key===key?' aria-sort="'+(sort.direction===1?'ascending':'descending')+'"':'')+'>'+
    (sortable?'<span class="case-sort-mobile-label">'+safe(label)+'</span>'+sortButton(skill,key):safe(label))+'</th>';
}
function caseSortBar(skill) {
  const sort = caseSorts.get(skill.id);
  const label = sort ? caseSortColumns[sort.key].short+' · '+caseSortColumns[sort.key].ends[sort.direction===1?0:1].toLowerCase() :
    'Newest probation review first';
  return '<div class="case-sort-bar"><span class="case-sort-status" role="status" tabindex="-1" id="'+
    safe(skillColumnId(skill,'sort-status'))+'">'+safe(label)+'</span>'+
    (sort?'<button type="button" class="text-btn case-sort-reset" data-action="case-sort" data-sort-key="reset" data-value="'+
      safe(skill.id)+'">Reset sort</button>':'')+
    '<div class="case-sort-touch-controls" role="group" aria-label="Sort hires">'+Object.keys(caseSortColumns).map(key=>sortButton(skill,key,true)).join('')+'</div></div>';
}
function skillColumns(skill,collapsed) {
  const record = ' data-skill-record="'+safe(skill.id)+'"'+(collapsed?' hidden':'');
  return '<tr class="case-sort-row"'+record+'><td colspan="5">'+caseSortBar(skill)+
    '</td></tr><tr class="case-column-head" id="'+safe(skillColumnId(skill,'row'))+'"'+record+'>'+
    caseTableColumns.map(([key,label])=>sortHeader(skill,key,label)).join('')+'</tr>';
}

function skillRowId(skill,person) { return 'case-skill-' + skill.id + '-' + person.id; }

function probationCompletionTime(person) {
  const time = Date.parse(person.probation?.completedAt);
  return Number.isFinite(time) ? time : -Infinity;
}

function completionDate(person) {
  const date = person.probation?.completedAt;
  if (!date || !Number.isFinite(Date.parse(date))) return '';
  return 'Completed ' + new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(date));
}

function probationSummary(people) {
  const outcomes = people.map(person => person.probation.outcome);
  const passed = outcomes.filter(outcome => outcome === 'Strong pass' || outcome === 'Pass with development areas').length;
  const decided = passed + outcomes.filter(outcome => outcome === 'Failed probation').length;
  return decided ? Math.round(100 * passed / decided) + '% passed probation (' + passed + '/' + decided + ')' :
    'No recorded outcomes';
}

function skillSummary(rows) {
  const cited = rows.filter(gapCitedInProbation).length;
  return cited ? cited + (cited === 1 ? ' hire with a gap noted in probation' : ' hires with a gap noted in probation') :
    rows.length === 1 ? '1 case' : '';
}

function newestReviewFirst(a,b) {
  return probationCompletionTime(b) - probationCompletionTime(a) || a.name.localeCompare(b.name);
}
function newestFirst(a,b) {
  return newestReviewFirst(a.candidate,b.candidate);
}

function caseControls(inCoverage = false) {
  return '<div class="review-controls case-record-controls">' +
    (inCoverage ? '' : '<div class="lens-controls case-lenses" role="group" aria-label="Case records view">' +
    [['roles','Role requirements'],['values','Core Behaviours'],['failed','Failed probations']].map(([value,label]) =>
      '<button class="outline-btn" type="button" data-action="case-lens" data-value="' + value + '" aria-pressed="' +
      (caseLens === value) + '">' + label + '</button>').join('') + '</div>') +
    '<div class="case-record-tools">' + (inCoverage ?
      button('Back to Case records','back-case-records','','outline-btn') :
      button('Assessment coverage','coverage-view','','outline-btn')) + caseSearchButton() +
    (inCoverage ? '' : '<details class="page-utility case-record-more" hidden><summary>More</summary><div class="case-record-more-menu"></div></details>') +
    '</div></div>';
}

function renderCompanyValues() {
  const behaviours = criteria.filter(skill => skill.companyValue);
  return '<div class="company-values">' + behaviours.map(skill => {
    const rows = sortedCaseRows(skill);
    const stats = companyValueSummary(fixtures,rows);
    const collapsed = !expandedSkills.has(skill.id);
    const detailsId = 'behaviour-cases-' + skill.id;
    const omission = unaskedBehaviourPatterns(fixtures,[skill])[0];
    const missed = omission ? '<p>'+safe(skippedBehaviourPopulation(omission))+' '+
      button('View behaviour evidence','behaviour-omission',skill.id)+'</p>' : '';
    const repeated = stats.mismatches.length > 1 ?
      '<p><strong>Worth reviewing:</strong> ' + stats.mismatches.length + ' hires were rated Met for this core behaviour in the interview and didn’t meet expectations during probation. ' +
      button('View those cases','value-mismatches',skill.id) + '</p>' : '';

    return '<section class="behaviour-group"><h3 class="skill-heading"><button type="button" class="skill-toggle" ' +
      'data-action="toggle-skill" data-value="' + safe(skill.id) + '" aria-expanded="' + !collapsed + '" aria-controls="' +
      detailsId + '">' + safe(topicFor(skill).title) + '</button></h3>' +
      '<div id="' + detailsId + '" data-skill-record="' + safe(skill.id) + '"' + (collapsed ? ' hidden' : '') + '>' +
      '<div class="behaviour-summary"><p class="row-meta">' + stats.scored + ' of ' + stats.total + ' had an interview rating recorded.</p>' + missed + repeated + '</div>' +
      caseSortBar(skill) +
      '<div class="table-wrap behaviour-table case-ratings-table"><table aria-label="' + safe(topicFor(skill).title) + ' cases">' +
      caseColumnGroup() + '<thead><tr>' + caseTableColumns.map(([key,label])=>sortHeader(skill,key,label)).join('') +
      '</tr></thead><tbody>' + rows.map(row=>followRow(skill,row,collapsed)).join('') + '</tbody></table></div></div></section>';
  }).join('') + '</div>';
}

function renderProbation() {
  if (caseLens === 'failed') return caseControls() + renderFailedCases();
  if (caseLens === 'values') return caseControls() + renderCompanyValues();
  const byRole = new Map();
  for (const skill of criteria.filter(item => item.role)) {
    if (!byRole.has(skill.role)) byRole.set(skill.role, []);
    byRole.get(skill.role).push(skill);
  }
  const groups = [...byRole].map(([role,skills], index) => {
    const roleLabel = 'case-role-' + index;
    const overall = '<span class="role-outcomes">' + safe(probationSummary(completedCases.filter(person => person.role === role))) + '</span>';
    return '<tbody role="rowgroup" aria-labelledby="' + roleLabel + '">' +
      (index ? '<tr class="case-role-gap" aria-hidden="true"><td colspan="5"></td></tr>' : '') +
      '<tr class="group-row case-role-row"><th scope="rowgroup" colspan="5" id="' + roleLabel + '"><div class="role-heading"><span>' + safe(role) + '</span>' + overall + '</div></th></tr>' +
      skills.map(skill => {
        const rows = sortedCaseRows(skill);
        const label = 'Skill: ' + safe(topicFor(skill).title);
        const collapsed = !expandedSkills.has(skill.id);
        const summaryId = 'probation-summary-' + skill.id;
        const hint = skillSummary(rows);
        const summary = rows.length ? '<button type="button" class="skill-toggle" data-action="toggle-skill" data-value="' +
          safe(skill.id) + '" aria-expanded="' + !collapsed + '" aria-controls="' +
          [safe(skillColumnId(skill,'row')),...rows.map(row => safe(skillRowId(skill,row.candidate)))].join(' ') + '"' +
          (hint ? ' aria-describedby="' + safe(summaryId) + '"' : '') + '>' + label + '</button>' : label;
        const outcomes = hint ? '<span class="skill-outcomes" id="' + safe(summaryId) +
          '">' + safe(hint) + '</span>' : '';
        return '<tr class="group-row case-skill-row"><th scope="row" colspan="5">' + '<div class="skill-heading">' + summary + outcomes + '</div></th></tr>' +
          (rows.length ? skillColumns(skill,collapsed) + rows.map(row => followRow(skill,row,collapsed)).join('') :
            '<tr><td colspan="5">No completed reviews for this skill.</td></tr>');
      }).join('') + '</tbody>';
  }).join('');
  return caseControls() + '<div class="table-wrap probation-table case-ratings-table">' +
    '<table role="table" aria-label="Completed probation reviews by role and skill">' + caseColumnGroup() + groups + '</table></div>';
}


function topicName(skill) {
  return (skill.companyValue || skill.legacyValue ? 'Core behaviour: ' : 'Role requirement: ') + topicFor(skill).title;
}

function alignment(interview, probation) {
  return '<dl class="alignment">' + [
    ['Interview', interview], ['Probation', probation]
  ].map(([label, content]) => '<div><dt>' + label + '</dt><dd>' + content + '</dd></div>').join('') + '</dl>';
}

function relatedReviews(skill, caseIds) {
  const relevant = caseIds && new Set([caseIds].flat());
  return Object.values(flags).filter(flag => flag.criterionId === skill.id && flag.stage === skill.stage &&
    flag.scorecard === skill.scorecard && (!relevant || flag.cases.some(item => relevant.has(item.caseId))))
    .sort((a,b) => Number(Boolean(flagDisposition(b).hasNewEvidence)) - Number(Boolean(flagDisposition(a).hasNewEvidence)))
    .map(flag => button((flag.status === 'dismissed' ? 'Dismissed review' :
      evidenceChanges(flag)[0]?.descriptions[0] ?? flagDisposition(flag).label) +
      ' · ' + publicText(flag.title),'flag',flag.id)).join('');
}

function comparisonScope(cases) {
  const roles = unique(cases.map(({candidate}) => candidate.role).filter(Boolean));
  if (roles.length === 1) return roles[0] === 'Product Manager' ? 'Product Managers' : roles[0] === 'Account Executive' ? 'Account Executives' : roles[0] + ' hires';
  return roles.length > 1 ? 'Hires across roles' : 'Hires in this comparison';
}


const flagText = {
  missed:'Skill missed in the interview',
  'false-confidence':'Strong interview, gap at work',
  'too-strict':'Below the interview bar, strong at work'
};
const otherStorage = 'hiring-signals-probation-other-v1';
let otherNotes = [];
try {
  const saved = JSON.parse(localStorage.getItem(otherStorage) || '[]');
  if (Array.isArray(saved)) otherNotes = saved.filter(item => item && typeof item.caseId === 'string' &&
    typeof item.skill === 'string' && typeof item.evidence === 'string' && ['cited','coaching-only','unknown'].includes(item.use));
} catch {}

function signals() {
  return assessmentReviewFlags(fixtures,otherNotes.map(item => normaliseSkill(item.skill) === 'document lead qualification' ?
    {...item,skill:'Document lead qualification'} : item));
}

// Keep the original demo key so saved evidence and pattern links still resolve.
function normaliseSkill(skill) {
  const key = normaliseSkillText(skill);
  return key === 'lead handovers' || key === 'lead handover notes' ? 'document lead qualification' : key;
}

function extraTitle(skill) {
  return normaliseSkill(skill) === 'document lead qualification' ? 'Document lead qualification' : skill;
}

function patternName(flag) {
  return flag.skillId ? flag.title : extraTitle(flag.title);
}

function outcomeHeadline(outcome, context, tone) {
  return {headline:outcome + context, emphasis:{outcome,context,tone}};
}

function patternStory(flag) {
  const {outcome, contrast, tone, signal, interviewRatings} = roleFindingCopy(flag);
  return {...outcomeHeadline(outcome,contrast,tone),signal,interviewRatings};
}

function signalLine(signal) {
  return '<p class="pattern-signal"><strong>Signal:</strong> ' + safe(signal) + '</p>';
}

function findingCard(scope, title, story, action, id, type, evidenceLabel = 'View evidence') {
  const marker = action === 'assessment-signal' ? ' data-flag-kind="' + safe(type) + '"' :
    ' data-behaviour-finding="' + safe(type) + '"';
  const emphasis = story.emphasis;
  const comparison = emphasis ?
    '<span class="pattern-outcome pattern-outcome--' + (emphasis.tone === 'strength' ? 'strength' : 'concern') + '">' +
      safe(emphasis.outcome) + '</span>' + safe(emphasis.context) :
    safe(story.summary);
  const heading = action === 'assessment-signal' ? rolePatternHeading(scope,title) :
    '<h3 class="pattern-behaviour">Core behaviour: ' + safe(title) + '</h3>';
  return '<article class="pattern"' + marker + '>' + heading +
    '<p class="pattern-explanation">' + comparison + '</p>' + signalLine(story.signal) +
    '<div class="pattern-actions">' + button(evidenceLabel,action,id,'pattern-link') + '</div></article>';
}

function rolePatternHeading(role, skill) {
  return '<h3 class="pattern-role">' + safe(role) +
    '<span class="pattern-skill"> · <strong>Skill:</strong> ' + safe(skill) + '</span></h3>';
}

function patternCard(finding) {
  return findingCard(finding.scope,patternName(finding),patternStory(finding),'assessment-signal',finding.id,finding.kind);
}

function behaviourPatternCards() {
  function card(skill, count, kind, ratings) {
    const {outcome, contrast, signal, tone, interviewRatings} = behaviourFindingCopy(count,kind==='not-asked',ratings);
    const action = kind==='not-asked' ? 'behaviour-omission' : kind==='rating-positive' ? 'value-positives' : 'value-mismatches';
    return {count,html:findingCard('Core behaviour',topicFor(skill).title,{
      ...outcomeHeadline(outcome,contrast,tone ?? 'concern'),signal,interviewRatings
    },action,skill.id,kind)};
  }
  const omissions = unaskedBehaviourPatterns(fixtures).map(f => card(f.skill,f.matching.length,'not-asked'));
  const mismatches = criteria.filter(skill => skill.companyValue).flatMap(skill => {
    const {mismatches} = companyValueSummary(fixtures,followThrough(fixtures,skill));
    return mismatches.length < 2 ? [] : [card(skill,mismatches.length,'rating-gap')];
  });
  const positives = positiveBehaviourPatterns(fixtures).map(({skill,matching}) =>
    card(skill,matching.length,'rating-positive',matching.map(row=>interviewSkillRating(row.assessment))));
  return [...omissions,...mismatches,...positives].sort((a,b) => b.count - a.count).map(item => item.html);
}

function patternsSection(title, id, cards) {
  return cards.length ? '<section class="pattern-group" aria-labelledby="' + id + '">' +
    '<div class="pattern-group-heading"><h2 id="' + id + '">' + safe(title) + '</h2>' +
    '</div><div class="alignment-list">' + cards.join('') + '</div></section>' : '';
}

function inventoryEvidence(person,item,scorecard = '') {
  const inventory = fixtures.hiringInventories[person.hiringInventory];
  const covered = new Set((inventory?.covered ?? []).map(normaliseSkill)).has(normaliseSkill(item.skill));
  const assessment = item.assessment ?? (!inventory?.complete ? 'No confirmed scorecard coverage' :
    covered ? 'Listed on the scorecard' : 'Not listed on the scorecard');
  const notes = '<p>' + safe(assessment) + '</p>' + claimSource(item.assessmentRef,'Original interview evidence') +
    scorecardButton('pattern-scorecard',sources[scorecard] && scorecard);
  const feedback = probationFeedback(item.evidence);
  const comments = feedback ? probationComments('<p>' + safe(feedback) + '</p>' +
    (otherNotes.some(note=>note.caseId===person.id && normaliseSkill(note.skill)===normaliseSkill(item.skill)) ? '<p class="row-meta">Local note</p>' : '')) : '';
  return patternRatings('Not recorded',notes,explicitProbationLabel(item.probationResult,true),comments);
}

function signalEvidence(flag) {
  const skill = byId[flag.skillId];
  const cohortRows = skill ? followThrough(fixtures,skill) : [];
  const rows = new Map(cohortRows.map(row => [row.candidate.id,row]));
  const matches = new Set(flag.rows.map(row => row.person.id));
  const others = cohortRows.filter(row => !matches.has(row.candidate.id));
  const missing = flag.kind === 'false-confidence' ? others.filter(row => gapCitedInProbation(row) &&
    interviewSkillRating(row.assessment) === 'No score recorded') : [];
  const contrast = patternException(flag,others,missing);
  const missingNote = missing.length ? '<p>' + missing.length + (missing.length === 1 ?
    ' other hire had a probation gap but no interview rating.' : ' other hires had a probation gap but no interview rating.') + '</p>' : '';
  const scorecards = flag.rows.map(({person}) => skill ? patternScorecardRef(skill,rows.get(person.id)) :
    fixtures.hiringInventories[person.hiringInventory]?.scorecardRef);
  const shared = sharedScorecard(scorecards);
  const standard = skill ? caseStandard(skill,scorecards) :
    '<details class="case-standard"><summary>' + safe((flag.requirementInRole ? 'Role requirement: ' : 'Skill raised in probation: ') + patternName(flag)) +
    '</summary><div class="standard-body">' +
    (flag.requirementInRole ? '<p>' + safe(sources[flag.rows[0].refs[0]]?.text ?? '') + '</p>' : '') +
    '</div></details>';
  return '<div class="signal-intro"><p class="evidence-finding">' + safe(rolePatternPopulation(flag,cohortRows.map(row=>interviewSkillRating(row.assessment)))) + '</p>' +
    interviewRatingsLine(roleFindingCopy(flag).interviewRatings) + ratedPatternContext(flag.kind,skill,cohortRows) + scorecardButton('pattern-scorecard',sources[shared] && shared) + standard + '</div>' +
    '<section class="signal-matches"><h3 class="comparison-heading">Matching cases</h3>' +
    flag.rows.map((row,i) => {
      const current = rows.get(row.person.id);
      const scorecard = shared ? '' : scorecards[i];
      if (current) return comparisonCard(skill,current,scorecard);
      const note = otherEntries(row.person).find(item => normaliseSkill(item.skill) === normaliseSkill(flag.title));
      return '<article class="case-detail contrast-case evidence-match"><header class="comparison-person"><h4>' + safe(row.person.name) +
        '</h4>' + overallOutcome(row.person.probation.outcome) + '</header>' +
        inventoryEvidence(row.person,note,scorecard) + button('View case','person',row.person.id,'text-btn case-view-link') + '</article>';
    }).join('') + '</section>' +
    ((missingNote || (contrast && !missing.includes(contrast))) ?
      comparisonException(flag,contrast && !missing.includes(contrast) ? contrast : null,skill,missingNote) : '') +
    (skill ? otherReviews(others.filter(row => row !== contrast || missing.includes(row)),skill,'Other reviews',true) : '') +
    (skill ? '' : inventoryCohort(flag));
}

function ratedPatternContext(kind,skill,rows) {
  if (!['false-confidence','too-strict'].includes(kind)) return '';
  const rated = rows.filter(row => matchesPatternRating(kind,interviewSkillRating(row.assessment)));
  const missing = rated.filter(row => caseSkillAnswer(skill,row) === 'Not recorded').length;
  const subject = skill.companyValue ? 'core behaviour' : 'skill';
  const rating = kind === 'false-confidence' ? 'a Met interview rating' : 'a Partially met or Didn’t meet interview rating';
  return '<p class="row-meta">The ' + rated.length + ' had completed probation reviews and ' + rating +
    ' for this ' + subject + '. ' + (missing ? missing +
      ' had no recorded probation result for this ' + subject + '.' :
      ' All had a recorded probation result for this ' + subject + '.') + '</p>';
}

function patternException(flag,others,missing = []) {
  if (!flag) return null;
  if (flag.kind === 'too-strict') return others.find(row => matchesPatternRating(flag.kind,interviewSkillRating(row.assessment)) &&
    probationSignal(row.observations) === 'struggled');
  if (flag.kind === 'false-confidence') return others.find(row => decisionLinks(row).some(link => link.status === 'working-conditions')) ??
    missing[0] ?? others.find(row => interviewSkillRating(row.assessment) === 'Met' &&
    probationSignal(row.observations) === 'demonstrated');
  return others.find(row => probationSignal(row.observations) === 'demonstrated');
}

function comparisonException(flag,row,skill,missingNote = '') {
  if (!row) return '<details class="disclosure signal-notes"><summary>Why other cases weren’t counted</summary>' + missingNote + '</details>';
  const excluded = decisionLinks(row).some(link => link.status === 'working-conditions');
  const reason = excluded ? 'Working conditions excluded from the decision. ' + probationFindings(row).finding :
    flag.kind === 'too-strict' ? 'The interview rating was below standard and probation also showed a gap.' :
    'Demonstrated the skill on the job.';
  return '<details class="disclosure signal-notes"><summary>' + (missingNote ? 'Why other cases weren’t counted' : 'Why another case didn’t match') + '</summary>' + missingNote +
    '<p class="signal-context">' + safe(reason) + ' ' + button('View ' + row.candidate.name + '’s evidence',
      'review-case',skill.id + ':' + row.candidate.id) + '</p></details>';
}

function inventoryCohort(flag) {
  const matching = new Set(flag.rows.map(row => row.person.id));
  const others = completedCases.filter(person => flag.eligibleCaseIds?.includes(person.id) && !matching.has(person.id));
  if (!others.length) return '';
  return '<details class="disclosure"><summary>Other cases on this scorecard (' + others.length + ')</summary>' +
    '<p>An unrecorded gap isn’t a successful result for this skill.</p>' +
    '<ul class="inventory-roster">' + others.map(person => {
      const note = otherEntries(person).find(item => normaliseSkill(item.skill) === normaliseSkill(flag.title));
      return '<li>' + button(person.name,'person',person.id) + ' · ' +
        safe(note ? note.use === 'coaching-only' ? feedbackOnlyLabel : note.use === 'cited' ? 'Gap recorded' : 'Decision use not stated' : 'No observation recorded') + '</li>';
    }).join('') + '</ul></details>';
}

function otherGapName(person,name) {
  return isHistoricalGap(person,name)&&name!==historicalHandoverName?historicalBdrDocumentationName:name;
}

function otherEntries(person) {
  const notes=new Map();
  for (const item of [...(person.probation.other??[]),...otherNotes.filter(note=>note.caseId===person.id)]) {
    const skill=otherGapName(person,item.skill);
    const key=normaliseSkill(skill);
    notes.set(key,{...notes.get(key),...item,skill});
  }
  return [...notes.values()];
}

function otherProbation(person, shown = []) {
  const inventory = fixtures.hiringInventories?.[person.hiringInventory];
  if (!inventory?.complete) return '';
  const covered = new Set(inventory.covered.map(normaliseSkill));
  const suggested = [...new Set([...inventory.requirements.filter(skill => !covered.has(normaliseSkill(skill))),
    ...otherEntries(person).map(item => item.skill)].map(extraTitle))];
  return '<details class="disclosure additional-case-evidence"><summary>Other probation evidence</summary>' +
    otherEntries(person).filter(item => item.use !== 'cited' && !shown.some(gap => normaliseSkill(gap.skill) === normaliseSkill(item.skill))).map(item => '<p><strong>' + safe(extraTitle(item.skill)) + ':</strong> ' + safe(probationFeedback(item.evidence)) + '</p>').join('') +
    '<details class="disclosure"><summary>Add or update other evidence</summary>' +
    '<form id="other-evidence-form" data-case="' + safe(person.id) + '">' +
    '<p>For something that isn’t listed. Use the same skill name to update an entry. Notes stay in this browser.</p>' +
    '<label for="other-skill">Skill or requirement</label><input id="other-skill" name="skill" list="other-skills" maxlength="100" required>' +
    '<datalist id="other-skills">' + suggested.map(skill => '<option value="' + safe(skill) + '">').join('') + '</datalist>' +
    '<label for="other-note">What happened on the job?</label><textarea id="other-note" name="evidence" maxlength="600" required></textarea>' +
    '<label>Use in probation decision<select name="decision-use"><option value="unknown">Not stated</option><option value="cited">Noted in the decision</option><option value="coaching-only"> Feedback only, not a reason for the decision</option></select></label>' +
    '<button type="submit" class="outline-btn">Save note</button></form></details></details>';
}

function saveOtherEvidence(form) {
  const person = completedCases.find(item => item.id === form.dataset.case);
  if (!person || !fixtures.hiringInventories?.[person.hiringInventory]?.complete) return;
  const fields = new FormData(form);
  const skill = otherGapName(person,String(fields.get('skill') ?? '').trim().replace(/\s+/gu,' '));
  const evidence = String(fields.get('evidence') ?? '').trim();
  if (!skill || !evidence || skill.length > 100 || evidence.length > 600) return showFormError('Enter a skill and a short note.');
  const use = String(fields.get('decision-use') ?? 'unknown');
  if (!['cited','coaching-only','unknown'].includes(use)) return showFormError('Choose how the review used this note.');
  const next = [...otherNotes.filter(item => item.caseId !== person.id || normaliseSkill(otherGapName(person,item.skill)) !== normaliseSkill(skill)),
    {caseId:person.id,skill,evidence,use}];
  try { localStorage.setItem(otherStorage,JSON.stringify(next)); }
  catch { return showFormError('Couldn’t save the note in this browser.'); }
  otherNotes = next;
  renderWorkspace();
  renderEvidence();
  dialogTitle.focus();
  live.textContent = 'Probation note saved.';
}

function patternContext(criterion) {
  const fromCoverage = evidenceView.back?.kind === 'coverage';
  const flag = evidenceView.back?.kind === 'assessment-signal' ? signals().find(item => item.id === evidenceView.back.id) : null;
  const prompt = fromCoverage ? 'Compare interview ratings with probation evidence.' : '';
  const text = flag?.next ?? prompt;
  return text ? '<p class="pattern-context">' + (flag ? '<strong>For review:</strong> ' : '') + safe(text) + '</p>' : '';
}

function decisionLinks(row, data = fixtures) {
  return [...new Map(row.observations.map(item => outcomeEvidence(data,row,item))
    .filter(Boolean).map(item => [item.ref,item])).values()];
}

const decisionBoilerplate = new Set([
    'The review noted this in the probation decision.',
    'The manager noted this work in the final review.',
    'The review kept this as coaching only.',
    'The manager recorded this as coaching only.',
    'The probation decision noted this gap.',
    'This was one reason for the failed probation.',
    'The review did not count this against the hire.'
  ]);

function repeatsReview(observed,decision) {
  return observed === decision || (observed && decision.startsWith(observed + ' ') &&
    decisionBoilerplate.has(decision.slice(observed.length).trim()));
}

function decisionEvidence(row, feedback, data) {
  const reasons = unique(decisionLinks(row,data).map(item => distinctDecisionRationale(
    feedback,item.text,data.sources[item.ref]?.repeatsProbationFeedback)));
  return reasons.map(reason=>'<p class="decision-linkage">' + safe(reason) + '</p>').join('');
}

function failedCard(result, row) {
  const { finding, context } = probationFindings(row);
  const links = decisionLinks(row);
  const cited = links.filter(item => item.status === 'cited');
  const extraDecision = cited.length ? '' : links.length ? '<p class="row-meta">' + safe(decisionDescription(row)) + '</p>' : '';
  const heading = (result.skill.role ? 'Role requirement: ' : 'Core behaviour: ') + result.topic.title;
  return '<article class="alignment-card"><header><h3>' + safe(heading) +
    '</h3>' + caseButton(result.skill, row.candidate) + '</header>' +
    alignment(ratingValue(interviewSkillRating(row.assessment)), '<p>' + safe(finding) + '</p>' + extraDecision +
      (context && !finding.includes(context) ? '<p class="comparison-note">' + safe(context) + '</p>' : '')) +
    relatedReviews(result.skill,row.candidate.id) + '</article>';
}

function hasCitedGap(row) {
  return row.observations.some(observation => observation.signal === 'Development' &&
    outcomeEvidence(fixtures,row,observation)?.status === 'cited');
}

function isVersionedRoleGap(person,item) {
  const inventory=fixtures.hiringInventories[person.hiringInventory];
  return Boolean(inventory) && inventory.roleRef===person.roleRef &&
    inventory.requirements.some(name=>normaliseSkill(name)===normaliseSkill(item.skill));
}

function isAdditionalGap(skill,row) {
  if (skill.probationTarget === false) return false;
  const result = row.observations.find(item => item.probationResult)?.probationResult;
  return result === 'no' || result === 'partially' || (!result && row.observations.some(item =>
    item.signal === 'Development' && outcomeEvidence(fixtures,row,item)?.status !== 'working-conditions'));
}

function failedGroup(person, cases) {
  const cited = new Map(), additional = new Map();
  for (const {skill,row} of cases) {
    const name = topicFor(skill).title;
    const key = normaliseSkill(name);
    const gap = {name,category:skill.companyValue ? 'core' : 'role'};
    if (hasCitedGap(row)) cited.set(key,gap);
    else if (isAdditionalGap(skill,row)) additional.set(key,gap);
  }
  for (const item of otherEntries(person)) {
    const name = extraTitle(item.skill), key = normaliseSkill(name);
    if (item.use === 'cited' && key && !cited.has(key))
      cited.set(key,{name,category:isVersionedRoleGap(person,item) ? 'role' : 'other'});
    else if (item.observation==='gap'||['no','partially'].includes(item.probationResult))
      additional.set(key,{name,category:isVersionedRoleGap(person,item) ? 'role' : 'other'});
  }
  for (const key of cited.keys()) additional.delete(key);
  return '<article class="hire-group failed-case-row"><div class="hire-summary"><span><strong>' + safe(person.name) +
    '</strong><small>' + safe(person.role) + '</small></span><div class="failed-case-gap hire-reason">' +
    gapLine('cited',[...cited.values()]) +
    gapLine('additional',[...additional.values()]) +
    '</div></div>' + button('View full case','person',person.id,'text-btn case-view-link case-record-link') + '</article>';
}

function caseSearchButton() {
  return '<button type="button" class="outline-btn case-search-trigger" data-action="case-search" aria-haspopup="dialog">' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg> Case search</button>';
}


function behaviourOmissionBody(finding) {
  const {skill,matching}=finding;
  const scorecards = matching.map(row => patternScorecardRef(skill,row));
  const shared = scorecards && sharedScorecard(scorecards);
  return '<p class="evidence-finding">'+safe(skippedBehaviourPopulation(finding))+'</p>'+
    scorecardButton('pattern-scorecard',shared) + caseStandard(skill,scorecards) +
    '<section class="signal-matches"><h3 class="comparison-heading">Matching cases</h3>'+
    matching.map((row,i)=>comparisonCard(skill,row,shared ? '' : scorecards[i])).join('')+'</section>'+
    otherReviews(finding.completedSkips.filter(row=>!matching.includes(row) &&
      probationSignal(row.observations)==='demonstrated'),skill,'Hires who showed the behaviour');
}

function extraReviewTools(content) {
  return '<details class="disclosure review-tools"><summary>Review tools</summary>' + content + '</details>';
}

function probationReasonContext(skillId) {
  const reason = skillId && probationReasonPatterns(fixtures).find(item => item.skillId === skillId);
  return reason ? '<p class="row-meta">Also noted as a reason in ' + reason.rows.length + ' of ' + reason.total + ' failed probations.</p>' : '';
}

function probationOnlyPatterns(ranked) {
  const positive = new Set(positiveBehaviourPatterns(fixtures).map(f=>f.skill.id));
  const comparedBehaviours = criteria.filter(skill => skill.companyValue && !skill.legacyValue &&
    (positive.has(skill.id) || unaskedBehaviourPatterns(fixtures,[skill]).length || companyValueSummary(fixtures,followThrough(fixtures,skill)).mismatches.length >= 2));
  return probationReasonPatterns(fixtures,[...ranked,...comparedBehaviours.map(skill => ({skillId:skill.id}))])
    .map(finding => ({...finding,key:encodeURIComponent(finding.id)}));
}

function probationOnlyCard(finding) {
  const title = safe(extraTitle(finding.title));
  const heading = finding.scope === 'Core behaviour' ?
    '<h3 class="pattern-behaviour">Core behaviour: ' + title + '</h3>' :
    rolePatternHeading(finding.scope,extraTitle(finding.title));
  return '<article class="pattern" data-probation-pattern>' + heading +
    '<p class="pattern-explanation">' + finding.rows.length + ' of ' + finding.total + ' failed probations</p>' +
    '<p class="row-meta">Probation records only</p>' +
    '<div class="pattern-actions">' + button('View evidence','probation-reason',finding.key,'pattern-link') + '</div></article>';
}

function probationOnlyEvidence(finding) {
  const skill = byId[finding.skillId];
  const matching = skill ? followThrough(fixtures,skill) : [];
  const rows = finding.rows.map(({person}) => matching.find(row => row.candidate === person));
  const scorecards = skill ? rows.map(row => patternScorecardRef(skill,row)) : [];
  const shared = sharedScorecard(scorecards);
  return '<p class="evidence-finding">The review listed this gap as a reason in ' + finding.rows.length + ' of ' + finding.total +
    ' failed probations ' + (finding.scope === 'Core behaviour' ? 'across roles' : 'for this role') +
    '. This does not show how well the interview tested it.</p>' +
    scorecardButton('pattern-scorecard',shared) + (skill ? caseStandard(skill,scorecards) : '') +
    finding.rows.map(({person,evidence,rating},i) => {
      if (rows[i]) return comparisonCard(skill,rows[i],shared ? '' : scorecards[i]);
      const observations = skill ? person.probation.observations.filter(item =>
        item.criterion === skill.id && item.scorecard === skill.scorecard) : [];
      const answer = skill ? caseSkillAnswer(skill,{candidate:person,observations}) : 'Not recorded';
      return '<article class="case-detail evidence-match"><header class="comparison-person"><h4>' + safe(person.name) +
        '</h4>' + overallOutcome(person.probation.outcome) + '</header>' + patternRatings(rating ?? 'Not recorded','',answer,
        (probationFeedback(evidence) ? probationComments('<p>' + safe(probationFeedback(evidence)) + '</p>') : '')) +
        button('View case','person',person.id,'text-btn case-view-link') + '</article>';
    }).join('');
}

function renderFailedCases() {
  const failed = criteria.filter(skill => !skill.legacyValue)
    .flatMap(skill => followThrough(fixtures,skill)
      .filter(row => row.candidate.probation?.outcome === 'Failed probation')
      .map(row => ({skill,row})));
  const documented = person => otherEntries(person).some(item => item.use === 'cited') ||
    failed.some(({row}) => row.candidate === person && hasCitedGap(row));
  const people = completedCases.filter(person => person.probation.outcome === 'Failed probation')
    .sort((a,b) => Number(documented(b)) - Number(documented(a)) ||
      newestReviewFirst(a,b));
  return '<div class="alignment-list failed-case-list">' +
    (people.length ? '<div class="failed-case-head"><span>Hire</span><div><h3 class="failed-gap-heading">Probation gaps</h3>' + gapLegend() + '</div></div>' : '') +
    (people.map(person => failedGroup(person,failed.filter(item => item.row.candidate === person))).join('') ||
      '<p>No failed probations to review.</p>') + '</div>';
}

function renderHome() {
  const ranked = signals();
  const crossRole = behaviourPatternCards();
  const probationOnly = probationOnlyPatterns(ranked);
  return '<div class="alignment-home">' +
    (ranked.length || crossRole.length || probationOnly.length ?
      patternsSection('Role-specific patterns','role-patterns',ranked.map(patternCard)) +
      patternsSection('Core behaviour patterns','cross-role-patterns',crossRole) +
      patternsSection('Probation patterns','probation-patterns',probationOnly.map(probationOnlyCard)) :
      '<p>No patterns worth reviewing yet.</p>') + '</div>';
}

function syncCaseToolbar() {
  const more = workspace.querySelector('.case-record-more');
  if (!more) return;
  const mobile = phoneCaseToolbar.matches;
  const tools = more.parentElement;
  const menu = more.querySelector('.case-record-more-menu');
  const coverage = tools.querySelector('[data-action="coverage-view"]');
  const roleTab = workspace.querySelector('[data-action="case-lens"][data-value="roles"]');
  const coreTab = workspace.querySelector('[data-action="case-lens"][data-value="values"]');
  roleTab.textContent = mobile ? 'Role skills' : 'Role requirements';
  coreTab.textContent = mobile ? 'Core behaviours' : 'Core Behaviours';
  if (mobile) {
    menu.append(coverage, reviewFlags);
    if (reviewFlags.open) more.open = true;
  } else {
    tools.prepend(coverage);
    reviewFlagsHome.append(reviewFlags);
    more.open = false;
  }
  more.hidden = !mobile;
  fitReviewPanel();
}
phoneCaseToolbar.addEventListener('change', syncCaseToolbar);

function renderWorkspace() {
  document.querySelectorAll('[data-view]').forEach(tab => {
    if (tab.dataset.view === view || (view === 'coverage' && tab.dataset.view === 'probation')) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  });
  const isCoverage = view === 'coverage';
  const title = document.querySelector('#page-title');
  title.textContent = isCoverage ? 'Assessment coverage' : view === 'home' ? 'Patterns worth reviewing' : 'Case records';
  title.classList.toggle('signals-title',view === 'home');
  document.querySelector('#page-summary').textContent = isCoverage ?
    'See which skills and behaviours have interview ratings and where records are missing.' :
    view === 'home' ? 'See how interview assessments held up during probation.' : 'Open an individual case, or browse probation evidence by skill.';
  homeCaseSearch.hidden = view !== 'home';
  reviewFlags.hidden = view === 'home';
  if (reviewFlags.parentElement !== reviewFlagsHome) reviewFlagsHome.append(reviewFlags);
  workspace.innerHTML = isCoverage ? renderCoverage() : view === 'home' ? renderHome() : renderProbation();
  syncCaseToolbar();
}


function populationLine(flag) {
  if (flag.origin === 'case-decision' && flag.saves.length === 1) return 'Assessment reviewed for ' + caseName(flag.cases[0].caseId);
  const { count, denominator, label, context } = flagPopulation(flag);
  if (denominator !== undefined) return count + ' of ' + denominator + ' ' + label + ' flagged';
  return count + (count === 1 ? ' distinct case flagged' : ' distinct cases flagged') +
    (context ? ' · ' + context : '');
}

function evidenceChanges(flag) {
  return additionsSinceDecision(flag).map(({at,items}) => {
    const people = new Set(items.filter(key => key.length === 1).map(([id]) => id));
    const descriptions = [...people].map(id => 'Case added · ' + caseName(id));
    for (const [id,kind,ref] of items) {
      if (id === 'comparison') descriptions.push('Comparison added · ' + (sources[kind] ? sourceLabel(sources[kind]) : 'Past observation'));
      else if (ref && !people.has(id)) descriptions.push('Source added · ' + (sources[ref] ? sourceLabel(sources[ref]) : caseName(id)));
    }
    return { at, descriptions, cases:[...people] };
  });
}

function changeNotice(flag, includeContext = false) {
  const changes = evidenceChanges(flag);
  if (!changes.length) return '';
  return '<section class="evidence-change"><h3>New evidence since your review</h3>' + changes.map(change =>
    '<p>' + change.descriptions.map(safe).join('<br>') + '</p><small>' + safe(historyTime(change.at)) +
    '</small>').join('') + (includeContext ? newEvidenceContext(flag,changes) : '') + '</section>';

function newEvidenceContext(flag,changes) {
  const skill = byId[flag.criterionId];
  if (!skill) return '';
  const caseIds = new Set(changes.flatMap(change => change.cases));
  const rows = followThrough(archivedCriteria.includes(skill) ? archive : fixtures,skill).filter(row => caseIds.has(row.candidate.id));
  return rows.map(row => '<p><strong>' + safe(row.candidate.name) + ':</strong> ' +
    safe(probationNote(row)) + '</p>').join('');
}

function probationNote(row) {
  const evidence = decisionLinks(row);
  return evidence.length ? evidence.map(item => item.text).join(' ') :
    'The probation record doesn’t say whether this skill contributed to the decision.';
}
}

function dispositionLine(flag) {
  const { label, latest, hasNewEvidence } = flagDisposition(flag);
  const dismissed = flag.status === 'dismissed';
  const context = hasNewEvidence ? 'New evidence · Latest decision: ' + decisionLabels[latest.outcome] :
    dismissed && latest ? 'Latest decision: ' + decisionLabels[latest.outcome] : '';
  return '<span class="workflow-label">' + safe(dismissed ? 'Dismissed' : label) + '</span>' +
    (context ? '<span class="workflow-context">' + safe(context) + '</span>' : '');
}

function flagCard(flag) {
  const saved = flag.status === 'saved';
  const { label, latest, hasNewEvidence } = flagDisposition(flag);
  const { count } = flagPopulation(flag);
  const skill = byId[flag.criterionId];
  const status = !saved ? latest ? decisionLabels[latest.outcome] : '' : hasNewEvidence ? 'New evidence' : label;
  const title = safe(publicText(flag.title));
  const reviewerNote = flag.criterionId && flag.origin !== 'case-decision';
  return '<article class="queue-item">' +
    (reviewerNote ? '<h3 class="queue-comment"><span aria-hidden="true">↪</span><em>' + title + '</em></h3>' :
      '<h3>' + title + '</h3>') +
    '<p class="queue-skill">' + safe(skill ? topicName(skill) : flag.subtitle) + '</p>' +
    '<p class="queue-meta">' + (count ? '<span>' + count + (count === 1 ? ' case' : ' cases') + '</span>' : '') +
    (status ? '<span>' + safe(status) + '</span>' : '') + '</p>' +
    '<div class="item-actions">' + button(hasNewEvidence ? 'Review new evidence' : latest ? 'View decision' : 'Review flag', 'flag', flag.id, 'outline-btn') +
    button(saved ? 'Dismiss' : 'Reopen', saved ? 'dismiss' : 'reopen', flag.id, 'queue-action') + '</div></article>';
}


function renderSidebar() {
  const allFlags = Object.values(flags);
  const saved = allFlags.filter(flag => flag.status === 'saved');
  saved.sort((a, b) => Number(flagDisposition(b).needsDecision) - Number(flagDisposition(a).needsDecision));
  const dismissed = allFlags.filter(flag => flag.status === 'dismissed');
  const list = queueTab === 'saved' ? saved : dismissed;
  reviewToggle.textContent = saved.length ? 'Review flags (' + saved.length + ')' : 'Review flags';
  queueContent.innerHTML =
    '<section class="side-card" aria-label="Flag queue">' +
    '<div class="queue-tabs" aria-label="Flag status">' + ['saved','dismissed'].map(tab =>
      '<button class="queue-tab" aria-pressed="' + (tab === queueTab) + '" data-action="queue" data-value="' + tab + '">' +
      (tab === 'saved' ? 'Saved flags <span>' + saved.length : 'Dismissed <span>' + dismissed.length) + '</span></button>').join('') + '</div>' +
    (queueNotice ? '<p class="queue-notice" role="status">' + safe(queueNotice) + '</p>' : '') +
    '<div class="queue-list">' + (list.length ? list.map(flagCard).join('') :
      (storageIssue ? '' : '<p class="empty">' + (queueTab === 'saved' ? 'No saved flags yet.' : 'No dismissed flags.') + '</p>')) + '</div>' +
    (storageIssue ? '<p class="storage-note" role="status">Saved flags couldn’t load.</p>' : '') +
    '</section>';
}


async function refreshQueue() {
  const previous = JSON.stringify(flags);
  const revision = ++queueRevision;
  const focused = sidebar.contains(document.activeElement) ? document.activeElement : null;
  try {
    const records = await queue.read();
    if (revision !== queueRevision) return;
    flags = Object.fromEntries(records.map(flag => [flag.id, flag]));
    storageIssue = false;
  } catch {
    if (revision !== queueRevision) return;
    storageIssue = true;
  }
  renderSidebar();
  if (JSON.stringify(flags) !== previous) {
    const active = workspace.contains(document.activeElement) ? document.activeElement : null;
    renderWorkspace();
    if (active) focusMatching(active);
    if (dialog.open && evidenceView?.kind === 'person') renderEvidence();
  }
  if (focused && document.activeElement === document.body) focusMatching(focused);
}

async function commitQueue(id, change) {
  await queue.change(id, change);
  queueChannel?.postMessage('changed');
  await refreshQueue();
}

function notify(message) {
  live.textContent = message;
}

function groupFor(criterion, questionId, title) {
  return {
    id:questionId, title, criterionId:criterion.id,
    subtitle:topicName(criterion) + ' · ' + criterion.stage,
    stage:criterion.stage, scorecard:criterion.scorecard
  };
}

async function queueStatus(id, status, fromButton) {
  fromButton.disabled = true;
  try {
    await commitQueue(id, { type:'status', status });
    if (dialog.contains(fromButton) && dialog.open) {
      renderEvidence();
      dialogTitle.focus();
    } else {
      focusMatching(fromButton);
    }
    notify(status === 'dismissed' ? 'Flag dismissed.' : 'Flag reopened.');
  } catch {
    fromButton.disabled = false;
    if (dialog.open) showFormError('The flag status could not be saved.');
    notify('The flag status could not be saved.');
  }
}

function sourceLabel(doc) {
  if (doc.id.endsWith('-COACHING')) return 'Probation review · Cancelled coaching sessions';
  if (doc.kind === 'Working conditions' || doc.kind === 'Recruiter screen') return doc.kind + ' · ' + caseName(doc.caseId);
  return doc.kind + ' · ' + doc.title;
}

function sourceDetails(refs, expanded = false, skill = null) {
  return unique(refs).filter(ref => Object.hasOwn(sources, ref)).map(ref => {
    const doc = sources[ref];
    const rubric = skill?.rubric && skill.scorecard === ref ?
      '<dl class="rating-guide">' + ['Met','Partially met','Didn’t meet'].map((label,i) =>
        '<div><dt>' + label + '</dt><dd>' + safe(skill.rubric[i]) + '</dd></div>').join('') + '</dl>' : '';
    return '<details class="record"' + (expanded ? ' open' : '') + '><summary>' + safe(sourceLabel(doc)) +
      '</summary><p>' + safe(doc.text) + '</p>' + rubric + '</details>';
  }).join('');
}

function comparisonObservations(criterion, skip) {
  return followThrough(fixtures, criterion).flatMap(row => {
    if (skip.has(row.candidate.id) || row.observations.some(item => item.signal === 'Development')) return [];
    return row.observations.filter(item => item.signal === 'Observed').map(item =>
      ({ candidate:row.candidate, ref:item.ref }));
  });
}

function comparisonAttachments(examples) {
  if (!examples.length) return '';
  return '<details class="comparison-records"><summary>Comparison observations (optional)</summary>' +
    '<p class="review-hint">Attach a completed observation of the same skill for comparison.</p>' +
    examples.map(({ candidate, ref }) => '<div class="comparison-record" data-example="' + safe(candidate.id) + '">' +
      '<label class="check-line"><input type="checkbox" name="comparison-ref" value="' + safe(ref) +
      '"> ' + safe(candidate.name) + '</label><p>' + safe(sources[ref].text) + '</p>' + '</div>').join('') +
    '</details>';
}


function claimSource(ref, label) {
  const source = sources[ref];
  return source ? '<details class="claim-source"><summary>' + safe(label) + '</summary><p>' + safe(source.text) + '</p></details>' : '';
}

function roleDefinitionLink(ref, need) {
  const text = sources[ref]?.text;
  const normalise = value => String(value ?? '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  return text && normalise(text) !== normalise(need) ? claimSource(ref,'Role definition') : '';
}

function caseStandard(criterion,patternScorecards = null) {
  const roleRef = fixtures.cases.find(person => person.role === criterion.role)?.roleRef;
  const {need, assessment} = topicFor(criterion);
  const definition = sources[roleRef]?.text;
  const showDefinition = roleDefinitionLink(roleRef,need);
  if (patternScorecards) {
    const task = patternScorecards.some(ref => sources[ref]?.text.trim() === assessment?.trim()) ? '' : assessment?.trim();
    return '<details class="case-standard"><summary>' + (task ? 'Interview task and ' : '') +
      (criterion.role ? 'What the job required' : 'Company-wide expectation') + '</summary><div class="standard-body"><div>' +
      '<p>' + safe(need) + '</p>' + (showDefinition ? '<p>' + safe(definition) + '</p>' : '') + '</div><div>' +
      (task ? '<h4>Interview task</h4><p>' + safe(task) + '</p>' : '') +
      (criterion.stage ? '<p class="row-meta">Stage: ' + safe(criterion.stage) + '</p>' : '') + '</div></div></details>';
  }
  return '<details class="case-standard"><summary>Interview task and ' + (criterion.role ? 'role definition' : 'behaviour') +
    '</summary><div class="standard-body"><div><h4>Interview task</h4><p>' + safe(assessment) +
    '</p><p class="row-meta">Stage: ' + safe(criterion.stage) + '</p></div><div><h4>' +
    (criterion.role ? 'Role requirement' : 'Company-wide expectation') + '</h4><p>' + safe(need) + '</p>' +
    (showDefinition ? '<p>' + safe(definition) + '</p>' : '') + '</div></div></details>';
}

function decisionDescription(row) {
  const links = decisionLinks(row);
  const labels = {cited:'Noted in the decision', 'coaching-only':feedbackOnlyLabel, 'working-conditions':'Not counted against the hire'};
  return unique(links.map(item => labels[item.status])).join(' · ') || 'Not stated in the review';
}



function evidenceColumns(rating, interviewSources, probation, subject = '', ratingLabel = 'Interview', probationLabel = 'Probation') {
  return (subject ? '<p class="comparison-skill">' + safe(subject) + '</p>' : '') +
    '<dl class="evidence-columns"><div><dt>' + ratingLabel + '</dt><dd><span class="comparison-result">' + ratingValue(rating) +
    '</span>' + interviewSources + '</dd></div><div><dt'+(probationLabel.endsWith('?')?' class="probation-question"':'')+'>' + probationLabel + '</dt><dd>' + probation + '</dd></div></dl>';
}

function probationComments(content,label = 'Probation comments') {
  return '<details class="claim-source"><summary>' + label + '</summary>' + content + '</details>';
}

function patternScorecardRef(skill,row) {
  return row?.stage && sources[skill.scorecard] ? skill.scorecard : '';
}

function sharedScorecard(refs) {
  const [ref] = refs;
  return refs.every(item => item === ref) ? ref : '';
}

function patternRatings(rating, interview, answer, comments, behaviour = false) {
  const labels = skillComparisonLabels(behaviour);
  return '<div class="pattern-ratings">' + evidenceColumns(['No score recorded','Not asked'].includes(rating) ? 'Not recorded' : rating,interview,
    '<strong class="comparison-result probation-skill-result">' + ratingValue(answer) + '</strong>' + comments,
    '',labels.interview,labels.probation) + '</div>';
}

function patternCaseComparison(skill,row,scorecard,data = fixtures,focused = false) {
  const skipped = interviewSkillRating(row.assessment) === 'Not asked' ? '<p class="row-meta">Question not asked</p>' : '';
  const source = sources[row.assessment.ref];
  const interviewNotes = source?.kind === 'Stage record' ? [] :
    unique([row.assessment.summary,source?.text]).map(text=>'<p>' + safe(text) + '</p>');
  const interview = skipped + (interviewNotes.length ? '<details class="claim-source"><summary>Interview notes</summary>' +
    interviewNotes.join('') + '</details>' : '') + scorecardButton(focused ? 'skill-scorecard' : 'pattern-scorecard',scorecard);
  const {finding,context} = probationFindings(row);
  const feedback = row.observations.some(item => item.signal !== 'Not recorded' && item.note?.trim()) ? probationFeedback(finding) : '';
  const notes = feedback ? '<p class="probation-skill-note">' + safe(feedback) + '</p>' : '';
  const distinctContext = distinctDecisionRationale(feedback,context);
  const workingConditions = distinctContext ? '<p class="case-context-line">' + safe(distinctContext) + '</p>' : '';
  const evidence = notes + workingConditions + decisionEvidence(row,feedback + '\n' + distinctContext,data);
  return patternRatings(interviewSkillRating(row.assessment),interview,caseSkillAnswer(skill,row,data),
    evidence ? probationComments(evidence,notes ? 'Probation comments' : 'Probation evidence') : '',skill.companyValue || skill.legacyValue);
}

function focusedScorecard(skill, rating) {
  const source = sources[skill.scorecard];
  if (!source) return '';
  const task = '<p class="scorecard-task"><strong>Interview task</strong><br>' + safe(source.text) + '</p>';
  const labels = ['Met','Partially met','Didn’t meet'];
  const guide = skill.rubric ? '<dl class="rating-guide focused-rating-guide">' +
    labels.map((label,i) => '<div' + (rating === label ? ' class="recorded-rating"' : '') + '><dt>' + label +
      (rating === label ? '<span class="row-meta">Recorded rating</span>' : '') + '</dt><dd>' +
      safe(skill.rubric[i]) + '</dd></div>').join('') + '</dl>' : '';
  return task + guide;
}

function interviewScorecard(skill,rating) {
  if (skill.role!=='Business Development Representative') return focusedScorecard(skill,rating);
  const skills=[skill,...criteria.filter(item=>item.role===skill.role&&item.id!==skill.id)];
  return '<p class="row-meta">BDR</p>'+skills.map(item=>'<section class="assessment-group"><h3>'+
    safe(topicFor(item).title)+'</h3>'+focusedScorecard(item,item===skill?rating:undefined)+'</section>').join('');
}

function ratingDisplay(skill,rating) {
  const rated = ['Met','Partially met','Didn’t meet'].includes(rating);
  return {
    ratingText:rating,
    ratingLabel:rated ? (skill.companyValue ? 'Interview behaviour rating' : 'Interview skill rating') : 'Interview'
  };
}

function caseSummary(criterion,row) {
  const {candidate} = row;
  const need = topicFor(criterion).need;
  return '<div class="case-outcome"><span>Overall probation</span>' + overallOutcome(candidate.probation.outcome) + '</div>' +
    '<section class="case-expectation"><h3>' + (criterion.role ? 'What the job required' : 'Company-wide expectation') +
    '</h3><p>' + safe(need) + '</p></section>' + patternCaseComparison(criterion,row,sources[criterion.scorecard] && criterion.id,fixtures,true) +
    caseSourceList(caseSourceRefs(criterion,row).filter(ref => sources[ref]?.kind === 'Optional interview excerpt'),criterion,'case-sources');
}

function caseSourceRefs(criterion, row, audit = caseEvidence(criterion,row)) {
  return unique([...audit.supporting, ...audit.qualifying, ...audit.background]);
}

function caseSourceList(refs, skill, id = '') {
  const docs = unique(refs).map(ref => sources[ref]).filter(Boolean);
  const review = docs.filter(doc => doc.kind === 'Probation review');
  const decision = docs.filter(doc => doc.kind === 'Probation decision');
  const duplicate = (observed, decided) => repeatsReview(observed.text,decided.text);
  const pairedDecisions = decision.filter(doc => review.some(item => duplicate(item,doc)));
  const pairedReviews = review.filter(doc => pairedDecisions.some(item => duplicate(doc,item)));
  const groups = [
    ['Interview notes' + (skill?.stage ? ' · ' + skill.stage : ''),
      docs.filter(doc => ['Interview notes','Recruiter screen'].includes(doc.kind))],
    ['Interview scorecard',docs.filter(doc => doc.kind === 'Scorecard')],
    ['Probation review and decision',pairedDecisions],
    ['Probation review',review.filter(doc => !pairedReviews.includes(doc))],
    ['Probation decision',decision.filter(doc => !pairedDecisions.includes(doc))],
    ['Interview excerpt',docs.filter(doc => doc.kind === 'Optional interview excerpt')]
  ].filter(([,items]) => items.length);
  if (!groups.length) return '';
  const content = groups.map(([label,items]) =>
    '<section class="case-source"><h4>' + safe(label) + '</h4>' +
    unique(items.map(doc => doc.text)).map(text => '<p>' + safe(text) + '</p>').join('') +
    (skill?.rubric && items.some(doc => doc.id === skill.scorecard) ?
      '<dl class="rating-guide">' + ['Met','Partially met','Didn’t meet'].map((label,i) =>
        '<div><dt>' + label + '</dt><dd>' + safe(skill.rubric[i]) + '</dd></div>').join('') + '</dl>' : '') +
    '</section>').join('');
  return '<details class="disclosure case-records"' + (id ? ' id="' + safe(id) + '"' : '') +
    '><summary>View sources</summary><div class="case-source-list">' + content + '</div></details>';
}

function includeCase(candidate, checked) {
  return '<label class="check-line select-case"><input type="checkbox" name="case" value="' +
    candidate.id + '"' + (checked ? ' checked' : '') + '> Include ' + safe(candidate.name) + ' in flag</label>';
}

function questionChoices(criterion) {
  const matching = Object.values(flags).filter(flag => flag.status === 'saved' &&
    flag.criterionId === criterion.id && flag.scorecard === criterion.scorecard && flag.stage === criterion.stage);
  if (!matching.length) return '';
  return '<label for="question-target">Add to flag</label><select id="question-target" name="question-target">' +
    '<option value="">New flag</option>' + matching.map(flag =>
      '<option value="' + safe(flag.id) + '">Add evidence to: ' + safe(publicText(flag.title)) + '</option>').join('') +
    '</select>';
}

const flagPrompt = 'What should we review?';

function flagDisclosure(criterion, examples, single = false, editing = false) {
  return (single ? '<div class="flag-disclosure">' :
    '<details class="disclosure flag-disclosure"'+(editing?' open':' hidden')+'><summary>Flag selected assessments</summary>') +
    (single ? '' : '<details class="flag-sources"><summary>Evidence included with this flag</summary><div id="included-sources"></div></details>') +
    '<div class="review-form">' + (single ? (() => {
      const choices = questionChoices(criterion);
      return choices ? '<details><summary>Add to an existing flag</summary>' + choices + '</details>' : '';
    })() : questionChoices(criterion)) +
    '<label id="flag-prompt" for="flag-reason">' + flagPrompt + '</label>' +
    '<textarea id="flag-reason" name="reason" required maxlength="1000" rows="3"' +
    (single ? ' aria-describedby="flag-privacy"' : '') + '></textarea>' +
    (single ? '<p class="review-hint" id="flag-privacy">Saved in this browser.</p>' : '') + '</div>' +
    (single ? '' : comparisonAttachments(examples)) + '<div class="flag-actions">' +
    (single ? '' : '<span id="selection-count" class="selection-count" aria-live="polite"></span>') +
    '<button class="primary-btn" id="save-review" type="submit">Save flag</button></div>' + (single ? '</div>' : '</details>');
}

function contrastOrder(row) {
  const links=decisionLinks(row);
  if (links.some(link=>link.status==='cited')) return probationSignal(row.observations)==='struggled'?0:1;
  return links.length?2:3;
}

function coverageEvidence(criterion, rows) {
  const {assessmentView,flagEditing,caseId}=evidenceView;
  const probation=assessmentView==='probation';
  const counts=assessmentCounts(rows.map(row=>interviewRecordState(row.assessment)));
  const noProbation=probation?rows.filter(row=>caseSkillAnswer(criterion,row)==='Not recorded').length:0;
  const grouped=Map.groupBy(rows,row=>row.candidate.role);
  const cards=[...grouped].map(([role,records])=>{
    const heading='<h3>'+safe(role)+'</h3>';
    if (probation) {
      const focused=records.find(row=>row.candidate.id===caseId);
      return '<section class="assessment-group">'+heading+
        (focused?comparisonCard(criterion,focused):'')+
        records.filter(row=>row!==focused).sort((a,b)=>contrastOrder(a)-contrastOrder(b)).map(row=>comparisonCard(criterion,row)).join('')+'</section>';
    }
    return '<section class="assessment-group">'+heading+'<p class="row-meta">'+safe(criterion.stage)+'</p>'+
      '<ul class="assessment-records">'+records.map(row=>{
        const {candidate,assessment}=row;
        const rating=interviewSkillRating(assessment);
        const state=interviewRecordState(assessment);
        const doc=sources[assessment.ref];
        const notes=claimSource(['Interview notes','Recruiter screen'].includes(doc?.kind)?doc.id:null,'Interview notes')+
          caseSourceList(unique([...candidate.extra.filter(ref=>sources[ref]?.kind==='Optional interview excerpt')]),criterion);
        return '<li data-assessment-case="'+safe(candidate.id)+'"><div class="assessment-record-result"><strong>'+safe(candidate.name)+'</strong>'+
          '<span>'+ratingValue(rating,{table:true})+'</span></div>'+
          (state==='rated'?'':'<p class="row-meta">'+safe(assessmentStatus(state))+'</p>')+
          (assessment.quality==='Limited'?'<p class="row-meta">Limited evidence in the interview note</p>':'')+
          (assessment.disposition==='Risk not discussed'?'<p class="row-meta">Panel did not discuss a recorded concern</p>':'')+
          notes+relatedReviews(criterion,candidate.id)+'</li>';
      }).join('')+'</ul></section>';
  }).join('');
  return assessmentTabs(assessmentView??'interview',flagEditing)+
    '<p>'+safe(topicFor(criterion).need)+'</p>'+
    scorecardButton('pattern-scorecard',sources[criterion.scorecard]&&criterion.scorecard)+
    '<p class="assessment-population">'+(probation?
      rows.length+' completed probation reviews. '+(counts.total-counts.rated)+' had no recorded interview rating. '+noProbation+' had no recorded probation result.':
      counts.rated+' of '+counts.total+' eligible interviews had a recorded rating.'+
        (counts.gaps.length?' '+counts.gaps.join(' · ')+'.':''))+'</p>'+
    (flagEditing?'<form id="review-form" class="assessment-flag-form"><h3 tabindex="-1">Flag for review</h3>'+
      '<p class="review-hint">Select the records to include. Saved in this browser.</p>'+
      '<div class="review-case-picker">'+rows.map(row=>includeCase(row.candidate,row.candidate.id===caseId)).join('')+'</div>'+
      flagDisclosure(criterion,[],false,true)+'</form>':'')+cards;
}

function comparisonLabel(row) {
  if (!row.candidate.probation) return 'Awaiting probation';
  return {demonstrated:'Demonstrated the skill',struggled:'Needed support',contextOnly:'Working conditions affected the review',
    noObservation:'No observation recorded'}[probationSignal(row.observations)];
}

function otherReviews(rows, skill, label = 'Other reviews', recorded = false) {
  if (!rows.length) return '';
  return '<details class="disclosure other-reviews"><summary>' + safe(label) + ' (' + rows.length + ')</summary><ul class="other-review-list">' +
    rows.map(row => '<li><button type="button" class="other-review-link" data-action="review-case" data-value="' +
      safe(skill.id + ':' + row.candidate.id) + '"><span>' + safe(row.candidate.name) +
      '</span><span class="other-review-result">' + (recorded ? ratingValue(caseSkillAnswer(skill,row)) : safe(comparisonLabel(row))) +
      '</span><span aria-hidden="true">›</span></button></li>').join('') + '</ul></details>';
}

function savedCaseFlagNotice(flagId, message = 'Flag saved.') {
  return flagId ? '<p>' + safe(message) + ' ' + button('View saved flag','flag',flagId) + '</p>' : '';
}

function reviewBody(criterion, kind, rows, eligible, examples) {
  const [row] = rows;
  if (kind === 'case' && row) {
    return '<section class="single-case" data-review-case="' + row.candidate.id + '">' +
      caseSummary(criterion,row) + relatedReviews(criterion,row.candidate.id) +
      '<div id="case-flag-notice" role="status">' + savedCaseFlagNotice(evidenceView.savedFlagId,evidenceView.savedFlagMessage) + '</div><form id="review-form" class="case-flag-form" hidden>' +
      flagDisclosure(criterion,[],true) + '</form></section>';
  }
  if (kind === 'coverage') return coverageEvidence(criterion,rows);
  const linkedCases = new Set(evidenceView.caseId.split(','));
  const affected = rows.filter(item => linkedCases.has(item.candidate.id));
  const others = rows.filter(item => !affected.includes(item)).sort((a,b) => contrastOrder(a) - contrastOrder(b));
  const fromPattern = evidenceView.back?.kind === 'assessment-signal';
  const flag = fromPattern ? signals().find(item => item.id === evidenceView.back.id) : null;
  const notable = fromPattern ? patternException(flag,others) : null;
  const grouped = fromPattern || evidenceView.valueMismatchOnly;
  const compared = grouped ? affected : [...affected,...others];
  const scorecards = compared.map(row => patternScorecardRef(criterion,row));
  const shared = scorecards && sharedScorecard(scorecards);
  const missingInterview = rows.filter(row => ['No score recorded','Not asked'].includes(interviewSkillRating(row.assessment))).length;
  const missingProbation = rows.filter(row => caseSkillAnswer(criterion,row) === 'Not recorded').length;
  return patternContext(criterion,evidenceView.caseId) +
    (!grouped ? '<p class="row-meta">' + rows.length + ' completed probation reviews. ' + missingInterview +
      ' had no recorded interview rating. ' + missingProbation + ' had no recorded probation result.</p>' : '') +
    scorecardButton('pattern-scorecard',shared) + caseStandard(criterion,scorecards) +
    (grouped ? '<h3 class="comparison-heading">Matching cases</h3>' : '') +
    (grouped ? affected.map((item,i) => comparisonCard(criterion,item,shared ? '' : scorecards[i])).join('') +
      (notable ? comparisonException(flag,notable,criterion) : '') +
      otherReviews(others.filter(item => item !== notable),criterion,'Other reviews',true) :
      compared.map((item,i) => comparisonCard(criterion,item,shared ? '' : scorecards[i])).join('')) +
    '<form id="review-form"><details class="disclosure optional-review"><summary>Save a review question (optional)</summary>' +
    '<p class="review-hint">Saved in this browser.</p>' +
    '<div class="review-case-picker">' + [...affected,...others].map(item => includeCase(item.candidate,false)).join('') + '</div>' +
    '<p class="optional-review-actions"><span id="selection-status" aria-live="polite"></span> ' +
    button('Write review question','open-flag','','outline-btn') + '</p>' +
    flagDisclosure(criterion,examples) + '</details></form>';
}

function comparisonCard(skill,row,patternScorecard = '') {
  const {candidate} = row;
  return '<article class="case-detail contrast-case evidence-match" data-review-case="' + safe(candidate.id) + '">' +
    '<header class="comparison-person"><h4>' + safe(candidate.name) + '</h4>' +
    overallOutcome(candidate.probation.outcome) + '</header>' +
    (skill.companyValue ? '<p class="row-meta">' + safe(candidate.role) + '</p>' : '') +
    patternCaseComparison(skill,row,patternScorecard) +
    relatedReviews(skill,candidate.id) +
    button('View case','person',candidate.id,'text-btn case-view-link') + '</article>';
}

function comparableCasesButton(skill,person) {
  const rows = followThrough(fixtures,skill);
  if (!rows.some(row => row.candidate.id === person.id) || rows.length < 2) return '';
  return button(skill.role ? 'Compare this skill across ' + (skill.role === 'Business Development Representative' ? 'BDR' : skill.role === 'Customer Support Representative' ? 'Support' : skill.role) + ' hires' : 'Compare this behaviour across roles',
    'assessment-probation',skill.id + ':' + person.id,'outline-btn');
}

function personCase(person) {
  const signal = evidenceView.focusSignal && signals().find(item => item.id === evidenceView.focusSignal);
  const records = criteria.filter(skill => !skill.legacyValue).flatMap(skill => followThrough(fixtures,skill)
    .filter(row => row.candidate.id === person.id).map(row => ({skill,row,links:decisionLinks(row)})));
  const failed = person.probation.outcome === 'Failed probation';
  const bdr=person.role==='Business Development Representative';
  const relevant = records.filter(({links,row}) => failed ? hasCitedGap(row) : links.some(item => item.status === 'cited'));
  const focusedSkill = evidenceView.focusSkill ?? signal?.skillId;
  const additional = failed ? records.filter(item => !relevant.includes(item) && isAdditionalGap(item.skill,item.row)) : [];
  const focusedOther = records.find(item => item.skill.id === focusedSkill && !relevant.includes(item) && !additional.includes(item));
  const other = records.filter(item => !relevant.includes(item) && !additional.includes(item) && item !== focusedOther);
  const extra = otherEntries(person).filter(item => item.use === 'cited');
  const focus = evidenceView.focusInventory ?? (signal && !signal.skillId ? normaliseSkill(signal.title) : '');
  const matchedExtra = extra.filter(item => normaliseSkill(item.skill) === focus);
  const extraGaps = failed ? otherEntries(person).filter(item => item.use !== 'cited' && (item.observation==='gap'||['no','partially'].includes(item.probationResult))) : [];
  const card = ({skill,row}) =>
    '<section class="case-detail person-story"><p class="row-meta">' +
      (skill.companyValue ? 'Core behaviour' : 'Role requirement') + '</p><h3>' + safe(topicFor(skill).title) + '</h3>' +
      '<p class="role-expectation">' + safe(topicFor(skill).need) + '</p>' + patternCaseComparison(skill,row,bdr&&skill.role?'':patternScorecardRef(skill,row)) + '<div class="case-story-actions">' + caseButton(skill,person) +
      comparableCasesButton(skill,person) + '</div>' + relatedReviews(skill,person.id) + '</section>';
  const extraCard = item => isHistoricalGap(person,item.skill) ?
    '<section class="case-detail person-story"><p class="row-meta">Other gap</p><h3>' + safe(item.skill) + '</h3><p>' + safe(probationFeedback(item.evidence)) + '</p></section>' :
    '<section class="case-detail person-story"><p class="row-meta">' +
    (isVersionedRoleGap(person,item) ? 'Role requirement' : 'Additional probation finding') + '</p><h3>' + safe(extraTitle(item.skill)) + '</h3>' +
    inventoryEvidence(person,item,fixtures.hiringInventories[person.hiringInventory]?.scorecardRef) + '</section>';
  const orderedMain = [...matchedExtra.map(extraCard),
    ...relevant.sort((a,b) => Number(b.skill.id === focusedSkill) - Number(a.skill.id === focusedSkill)).map(card),
    ...extra.filter(item => !matchedExtra.includes(item)).map(extraCard)];
  return '<p class="hire-overall-outcome">' + overallOutcome(person.probation.outcome) + '</p>' +
    (bdr?scorecardButton('pattern-scorecard',byId['SALES-2'].scorecard):'')+
    (focusedOther ? '<h3 class="comparison-heading">Selected evidence</h3>' + card(focusedOther) : '') +
    (orderedMain.length ? '<h3 class="comparison-heading">Noted in the decision</h3>' + orderedMain.join('') :
      '<p class="case-lead">' + (failed ? 'No gaps noted in the decision.' : 'No reason recorded in the available review.') + '</p>') +
    (additional.length || extraGaps.length ? '<section class="additional-case-gaps"><h3 class="comparison-heading">Other gaps recorded</h3>' +
      additional.map(card).join('') + extraGaps.map(extraCard).join('') + '</section>' : '') +
    (other.length ? '<details class="disclosure additional-case-evidence"><summary>Other observations (' + other.length +
      ')</summary>' + other.map(card).join('') + '</details>' : '') + otherProbation(person,extraGaps);
}

function drawerRows(criterion, kind, selectedId) {
  if (kind === 'compare-cases' || (kind === 'coverage' && evidenceView.assessmentView === 'probation')) return followThrough(fixtures, criterion);
  if (kind === 'case') return (criterion.companyValue ? followThrough(fixtures,criterion) : caseRows(fixtures, criterion)).filter(row => row.candidate.id === selectedId);
  return caseRows(fixtures, criterion);
}

function rememberHire() {
  const hireLocation = view === 'probation' && selectedHire ? {view,hire:selectedHire} : null;
  if (hireLocation && dialog.open) {
    if (evidenceView.kind === 'person') hireLocation.open = 'person';
    if (evidenceView.kind === 'case' && evidenceView.caseId === selectedHire) {
      hireLocation.open = 'case';
      hireLocation.skill = evidenceView.id;
    }
  }
  history.replaceState({...history.state,hireLocation},'');
}

function renderCaseSearchResults(query) {
  const clean = text => text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const tokens = clean(query).trim().split(/\s+/).filter(Boolean);
  const matches = completedCases.filter(person => tokens.every(part => clean(person.name).includes(part)));
  dialogBody.querySelector('#case-search-count').textContent =
    matches.length ? matches.length + (matches.length === 1 ? ' case found' : ' cases found') : 'No names match “' + query.trim() + '”.';
  const groups = new Map();
  for (const person of matches) {
    if (!groups.has(person.role)) groups.set(person.role,[]);
    groups.get(person.role).push(person);
  }
  dialogBody.querySelector('#case-search-results').innerHTML = [...groups.keys()].sort((a,b) => a.localeCompare(b))
    .map((role,i) => '<section class="case-search-group" aria-labelledby="case-search-role-' + i + '">' +
      '<h3 class="case-search-role" id="case-search-role-' + i + '">' + safe(role) + '</h3><ul>' +
      groups.get(role).map(person =>
        '<li><button type="button" class="case-search-result" data-action="person" data-value="' + safe(person.id) +
        '"><strong>' + safe(person.name) + '</strong>' + overallOutcome(person.probation.outcome) + '</button></li>').join('') +
      '</ul></section>').join('');
}


function patternBack(state) {
  const scope = signals().find(item => item.id === state.id)?.scope ?? state.scope;
  const names = {'Customer Support Representative':'Support','Business Development Representative':'BDR','Software Engineer':'Engineering'};
  return scope ? 'Back to ' + (names[scope] ?? scope) + ' pattern' : 'Back to pattern';
}

function disclosureState() {
  return [...dialogBody.querySelectorAll('details')].map(item => item.open);
}

function backOneLevel() {
  const previous = evidenceView?.back;
  if (!previous) return closeEvidence();
  openEvidence(previous,lastFocus);
  dialogBody.querySelectorAll('details').forEach((item,i) => {
    if (previous.disclosures && i < previous.disclosures.length) item.open = previous.disclosures[i];
  });
  const target = previous.caseLink ?? previous.sourceId;
  const link = [...dialogBody.querySelectorAll('[data-action]')].find(item => item.dataset.value === target &&
    (!previous.returnAction || item.dataset.action === previous.returnAction));
  dialogBody.scrollTop = previous.scrollTop ?? 0;
  link?.focus({preventScroll:true});
}

function openEvidence(next, trigger) {
  evidenceView = next;
  if (view === 'probation' && (next.kind === 'person' || next.kind === 'case')) {
    selectedHire = next.kind === 'person' ? next.id : next.caseId;
  }
  if (!dialog.open) {
    lastFocus = trigger;
    dialog.showModal();
  }
  renderEvidence();
  if (view === 'probation') rememberHire();
  if (next.kind === 'case-search') dialogBody.querySelector('#case-search-input').focus({preventScroll:true});
  else if (next.historyOpen) dialog.querySelector('.flag-history-control > summary')?.focus();
  else dialogTitle.focus();
}

function historyTime(iso) {
  return new Intl.DateTimeFormat(undefined, { dateStyle:'medium', timeStyle:'short' }).format(new Date(iso));
}

function caseName(caseId) {
  return fixtures.cases.find(candidate => candidate.id === caseId)?.name ?? archivedCases.find(candidate => candidate.id === caseId)?.name ?? 'Case record';
}

function publicText(value) {
  return String(value ?? '').replace(/\b(?:H\d{2}|S\d{2})\b(?:-[A-Z0-9]+)*|\b(?:SC-|ROLE-)[A-Z0-9-]+\b/g,
    ref => sources[ref]?.title ?? caseName(ref));
}

function flagHistory(flag) {
  const title = publicText(flag.title).trim();
  const events = flag.saves.map((entry,index) => ({
    at:entry.at,
    label:index ? 'Evidence added' : 'Flag saved',
    note:publicText(entry.reason).trim(),
    cases:unique(entry.cases.map(item => caseName(item.caseId))),
    population:Number.isFinite(entry.denominator) && entry.population ?
      entry.cases.length + ' of ' + entry.denominator + ' ' + entry.population : ''
  })).concat(flag.decisions.map(entry => ({
    at:entry.at, label:decisionLabels[entry.outcome], note:publicText(entry.reason).trim()
  }))).sort((a,b) => b.at.localeCompare(a.at));
  if (!events.length) return '<p class="flag-history-empty">No changes recorded.</p>';
  return '<ol class="flag-history">' + events.map(entry =>
    '<li><div class="history-entry-head"><strong>' + safe(entry.label) + '</strong><time datetime="' +
    safe(entry.at) + '">' + safe(historyTime(entry.at)) + '</time></div>' +
    (entry.note && entry.note !== title ? '<p>' + safe(entry.note) + '</p>' : '') +
    (entry.cases?.length || entry.population ? '<p class="history-entry-meta">' +
      (entry.cases?.length ? '<span>' + safe(entry.cases.join(', ')) + '</span>' : '') +
      (entry.population ? '<span>' + safe(entry.population) + '</span>' : '') +
      '</p>' : '') + '</li>').join('') + '</ol>';
}

function decisionForm(id, later) {
  return '<details class="disclosure decision-disclosure"><summary>' + (later ? 'Update assessment decision' : 'Assessment review decision') + '</summary><form id="lead-decision-form" class="review-form" data-flag="' + safe(id) + '">' +
    '<label for="decision-outcome">Decision</label>' +
    '<select id="decision-outcome" name="outcome" required><option value="">Select a decision</option>' +
    Object.entries(decisionLabels).map(([value, label]) => '<option value="' + value + '">' + label + '</option>').join('') +
    '</select><label for="decision-reason">Decision reason</label><textarea id="decision-reason" name="reason" required maxlength="1000" rows="3"></textarea>' +
    '<p class="review-hint">This doesn’t change the scorecard.</p>' +
    '<button class="primary-btn" type="submit">Record decision</button></form></details>';
}

function comparisonForFlag(flag, criterion) {
  const data = archivedCriteria.includes(criterion) ? archive : fixtures;
  const compared = followThrough(data, criterion);
  const flagged = new Map(flag.cases.map(item => [item.caseId,item]));
  const comparedIds = new Set(compared.map(row => row.candidate.id));
  const outside = caseRows(data,criterion).filter(row =>
    flagged.has(row.candidate.id) && !comparedIds.has(row.candidate.id));
  const card = row => {
    const { candidate, assessment } = row;
    const { finding, context } = probationFindings(row);
    const record = flagged.get(candidate.id);
    const {ratingLabel,ratingText} = ratingDisplay(criterion,interviewSkillRating(assessment));
    return '<article class="compared-case evidence-match"><div class="comparison-person"><h4>' + safe(candidate.name) + '</h4>' +
      (candidate.probation ? overallOutcome(candidate.probation.outcome) : '') + '</div>' +
      '<div><p class="comparison-label">' + ratingLabel + '</p><p>' + ratingValue(ratingText) + '</p><p>' + safe(interviewFinding(assessment)) + '</p></div>' +
      '<div><p class="comparison-label">Probation</p><p>' + safe(finding) + '</p>' + decisionEvidence(row,finding,data) +
      (context && !finding.includes(context) && !decisionLinks(row,data).some(item => item.text.includes(context)) ?
        '<p class="case-context-line">' + safe(context) + '</p>' : '') +
      '</div>' + caseSourceList(caseSourceRefs(criterion,row,record),criterion) + '</article>';
  };
  return '<section class="flag-comparison"><h3>Selected cases</h3>' +
    [...compared.filter(row => flagged.has(row.candidate.id)),...outside].map(card).join('') +
    otherReviews(compared.filter(row => !flagged.has(row.candidate.id)),criterion) + '</section>';
}

function renderFlag(flag, criterion, decisionNotice, historyOpen) {
  const qualifying = unique(flag.saves.flatMap(entry => entry.qualifying ?? []));
  const { latest, hasNewEvidence } = flagDisposition(flag);
  return '<p class="saved-review-question">' + safe(publicText(flag.title)) + '</p>' + (hasNewEvidence ? changeNotice(flag,true) : '') + (latest ? '<section class="latest-decision"><h3>' + safe(decisionLabels[latest.outcome]) +
    '</h3><p>' + safe(publicText(latest.reason)) + '</p><small>' + safe(historyTime(latest.at)) + '</small></section>' : '') +
    '<p class="row-meta">' + safe(criterion ? (criterion.role || 'Core behaviour') + ' · ' + criterion.stage : flag.subtitle) + '</p>' +
    '<p class="flag-population">' + safe(populationLine(flag)) + '</p>' +
    (!latest || hasNewEvidence || flag.status === 'dismissed' ? '<div class="flag-state">' + dispositionLine(flag) + '</div>' : '') +
    (decisionNotice ? '<p class="queue-notice" role="status">Decision recorded.</p>' : '') +
    (flag.status === 'saved' ? latest ? '' : button('Go to decision', 'go-decision', '', 'text-btn jump-decision') :
      '<p class="review-hint">Reopen this flag to record a decision.</p>') +
    (criterion ? latest ? '<details class="disclosure"><summary>Case evidence</summary>' + comparisonForFlag(flag,criterion) + '</details>' : comparisonForFlag(flag,criterion) : '') +
    (flag.summary ? '<p>' + safe(publicText(flag.summary)) + '</p>' : '') +
    (flag.evidence ? '<h3>Supporting evidence</h3>' + sourceLinks(flag.evidence) +
      '<h3>Counterexamples</h3>' + sourceLinks(flag.counterexamples) + '<h3>Gaps</h3><ul>' +
      flag.gaps.map(gap => '<li>' + safe(publicText(gap)) + '</li>').join('') + '</ul>' :
      qualifying.length ? '<details class="disclosure"><summary>Attached comparison sources</summary>' +
        sourceDetails(qualifying) + '</details>' : '') +
    (flag.status === 'saved' ? decisionForm(flag.id,Boolean(latest)) : '') +
    '<details class="disclosure flag-history-control"' + (historyOpen ? ' open' : '') +
    '><summary>Evidence and decisions</summary>' + flagHistory(flag) + '</details>';
}


function fullCaseAction(person,back) {
  if (back?.kind === 'person' && back.id === person.id) return button('Back to case','back','','outline-btn');
  return completedCases.some(item=>item.id===person.id) ? button('View full case','person',person.id,'outline-btn') : '';
}

function renderEvidence() {
  const { kind, id, caseId, back, decisionNotice, historyOpen } = evidenceView;
  const criterion = byId[kind === 'flag' ? flags[id]?.criterionId : id];
  let title;
  let kicker;
  let body;
  let foot = '';
  if (kind === 'case-search') {
    title = 'Case search';
    body = '<label class="sr-only" for="case-search-input">Search by name</label>' +
      '<input type="search" id="case-search-input" placeholder="Search by name" autocomplete="off" value="' + safe(evidenceView.query) + '">' +
      '<p id="case-search-count" class="case-search-count" role="status"></p><div id="case-search-results" class="case-search-results"></div>';
  } else if (kind === 'source') {
    const doc = sources[id];
    if (!doc) return;
    kicker = doc.kind;
    title = doc.title;
    body = '<p class="source-text">' + safe(doc.text) + '</p>';
    foot = back ? button('← Back to evidence', 'back', '', 'outline-btn') : '';
  } else if (kind === 'review-case') {
    const data = archivedCriteria.includes(criterion) ? archive : fixtures;
    const row = followThrough(data,criterion).find(item => item.candidate.id === caseId);
    title = row?.candidate.name ?? 'Case unavailable';
    kicker = topicName(criterion);
    body = row ? '<section class="single-case"><div class="case-outcome"><span>Overall probation</span>' +
      overallOutcome(row.candidate.probation.outcome) + '</div>' + patternCaseComparison(criterion,row,patternScorecardRef(criterion,row),data) +
      caseSourceList(caseSourceRefs(criterion,row).filter(ref => sources[ref]?.kind === 'Optional interview excerpt'),criterion) + '</section>' : '<p>This record is no longer available.</p>';
    foot = button(evidenceView.fromReviewList ? 'Back to reviews' : 'Back to evidence','back','','outline-btn') +
      (row ? fullCaseAction(row.candidate,back) : '');
  } else if (kind === 'inventory-case') {
    const person = completedCases.find(item => item.id === id);
    const skill = decodeURIComponent(caseId);
    const note = otherEntries(person).find(item => normaliseSkill(item.skill) === normaliseSkill(skill)) ?? {skill};
    title = person.name;
    kicker = 'Role requirement: ' + extraTitle(skill);
    body = '<div class="case-outcome"><span>Overall probation</span>' + overallOutcome(person.probation.outcome) +
      '</div>' + inventoryEvidence(person,note,fixtures.hiringInventories[person.hiringInventory]?.scorecardRef);
    foot = (back && back.kind !== 'person' ? button('Back to evidence','back','','outline-btn') : '') + fullCaseAction(person,back);
  } else if (kind === 'person') {
    const person = fixtures.cases.find(item => item.id === id);
    title = person.name;
    kicker = [person.role,completionDate(person)].filter(Boolean).join(' · ');
    body = personCase(person);
    if (back?.kind === 'assessment-signal') foot = button(patternBack(back),'back','','outline-btn');
    if (back?.kind === 'case-search') foot = button('Back to search','back','','outline-btn');
    if (['inventory-case','case','review-case'].includes(back?.kind)) foot = button('Back to evidence','back','','outline-btn');
    if (['compare-cases','coverage'].includes(back?.kind)) foot = button('Back to comparison','back','','outline-btn');
    if (back?.kind === 'probation-reason') foot = button('Back to finding','back','','outline-btn');
    if (back?.kind === 'behaviour-omission') foot = button('Back to behaviour evidence','back','','outline-btn');
  } else if (kind === 'assessment-signal') {
    const signal = signals().find(item => item.id === id);
    if (signal) evidenceView.scope = signal.scope;
    title = signal ? patternName(signal) : 'Flag no longer active';
    kicker = signal?.scope ?? '';
    body = signal ? signalEvidence(signal) + probationReasonContext(signal.skillId) +
      extraReviewTools((signal.skillId ? button('Compare all cases for this skill','compare-cases',
        signal.skillId + ':' + signal.rows.map(row => row.person.id).join(','),'text-btn') +
        button('Review interview coverage','coverage',signal.skillId,'text-btn') : '') +
        trialNotes.editor('role:' + signal.id)) : '<p>The latest notes no longer support this flag.</p>';
    if (back?.kind === 'coverage') foot = button('Back to coverage','back','','outline-btn');
  } else if (kind === 'probation-reason') {
    const finding = probationOnlyPatterns(signals()).find(item => item.key === id);
    title = finding ? extraTitle(finding.title) : 'Finding unavailable';
    kicker = finding?.scope ?? '';
    body = finding ? probationOnlyEvidence(finding) : '<p>The records no longer support this finding.</p>';
  } else if (kind === 'behaviour-omission') {
    const finding = unaskedBehaviourPatterns(fixtures,[criterion])[0];
    title = topicFor(criterion).title;
    kicker = 'Core behaviour';
    body = finding ? behaviourOmissionBody(finding) + probationReasonContext(id) +
      extraReviewTools(button('Review interview coverage','coverage',criterion.id,'text-btn') +
        trialNotes.editor('omission:' + id)) : '<p>No repeated documented omissions.</p>';
  } else if (kind === 'flag') {
    const flag = flags[id];
    if (!flag) return;
    title = criterion ? topicFor(criterion).title : 'Review flag';
    kicker = flag.status === 'dismissed' ? 'Dismissed review' : flag.decisions.length ? 'Saved decision' : 'Saved review flag';
    evidenceView.reviewedEvidence = evidenceKeys(flag);
    body = renderFlag(flag, criterion, decisionNotice, historyOpen);
    foot = (back?.kind === 'case' ? button('Back to case','back','','outline-btn') : '') +
      button(flag.status === 'saved' ? 'Dismiss flag' : 'Reopen flag', flag.status === 'saved' ? 'dismiss' : 'reopen', flag.id, 'outline-btn');
  } else {
    const rows = drawerRows(criterion, kind, caseId);
    const eligibleCaseIds = kind === 'coverage' ? rows.map(row=>row.candidate.id) : cohort(fixtures, criterion, true).map(candidate => candidate.id);
    const eligible = eligibleCaseIds.length;
    const examples = comparisonObservations(criterion, new Set(kind === 'case' ? [caseId] : []));
    title = kind === 'case' && rows.length ? rows[0].candidate.name : topicFor(criterion).title;
    kicker = evidenceView.valueMismatchOnly ? '' :
      kind === 'case' ? topicName(criterion) : kind === 'compare-cases' ? comparisonScope(rows) : criterion.scope;
    const valueKind = evidenceView.valuePatternKind;
    const matchRatings = valueKind ? rows.filter(row=>caseId.split(',').includes(row.candidate.id))
      .map(row=>interviewSkillRating(row.assessment)) : [];
    body = (valueKind ? '<p class="evidence-finding">' + safe(ratedPatternPopulation({kind:valueKind,rows:matchRatings},
      rows.map(row=>interviewSkillRating(row.assessment)),'core behaviour')) + '</p>' +
      interviewRatingsLine(interviewRatingBreakdown(matchRatings)) + ratedPatternContext(valueKind,criterion,rows) : '') + reviewBody(criterion, kind, rows, eligible, examples) +
      (valueKind ? extraReviewTools(trialNotes.editor((valueKind==='too-strict' ? 'positive:' : 'rating:') + id)) : '');
    evidenceView.eligibleCaseIds = eligibleCaseIds;
    evidenceView.examples = examples;
    if (kind === 'case' && rows[0]) foot = '<button type="button" class="outline-btn footer-flag" data-action="case-flag" aria-controls="review-form" aria-expanded="false">Flag for review</button>' + (back && back.kind !== 'person' ? button('Back to results','back','','outline-btn') : '') +
      fullCaseAction(rows[0].candidate,back) + comparableCasesButton(criterion,rows[0].candidate);
    if (kind === 'coverage') foot = (back ? button(back.kind==='person'?'Back to case':'Back to evidence','back','','outline-btn') : '') +
      (rows.length ? button(evidenceView.flagEditing?'Cancel flag':'Flag for review','assessment-flag','','outline-btn') : '');
    if (kind === 'compare-cases' && back) foot = button(back.kind === 'coverage' ? 'Back to coverage' : back.kind === 'assessment-signal' ? patternBack(back) : 'Back to case','back','','outline-btn');
    if (kind === 'compare-cases' && evidenceView.valueMismatchOnly) foot = button(evidenceView.valueReturn ?? 'Back to Core Behaviours','back','','outline-btn');
  }
  const dialogKicker = document.querySelector('#dialog-kicker');
  dialogKicker.textContent = kicker ?? '';
  dialogKicker.hidden = !kicker;
  dialog.classList.toggle('case-search-dialog',kind === 'case-search');
  const isEvidence = ['case','inventory-case','review-case','assessment-signal','behaviour-omission','compare-cases','probation-reason','coverage'].includes(kind);
  dialog.classList.toggle('skill-evidence-dialog',isEvidence);
  dialog.classList.toggle('pattern-evidence-dialog',kind === 'assessment-signal' || kind === 'behaviour-omission' || kind === 'probation-reason');
  const titleGroup = dialogTitle.parentElement;
  if (isEvidence || kind === 'flag' || kind === 'person') titleGroup.prepend(dialogTitle);
  else titleGroup.prepend(dialogKicker);
  closeInspector.textContent = kind === 'case-search' ? 'Close' : '×';
  closeInspector.setAttribute('aria-label',kind === 'case-search' ? 'Close search' : kind === 'person' ? 'Close case' : 'Close evidence');
  dialogTitle.textContent = title;
  dialogBody.innerHTML = '<p id="form-error" class="form-error" role="alert" hidden></p>' + body;
  dialogBody.scrollTop = 0;
  dialogFoot.innerHTML = foot;
  dialogFoot.hidden = !foot;
  if (kind === 'case-search') renderCaseSearchResults(evidenceView.query);
  updateSelection();
}

function updateSelection() {
  const included = dialog.querySelector('#included-sources');
  if (!included) {
    const control = dialog.querySelector('#save-review');
    if (control) control.disabled = dialog.querySelector('#review-form').hasAttribute('data-pending');
    return;
  }
  const {kind,id,caseId} = evidenceView;
  const chosen = new Set(kind === 'case' ? [caseId] : [...dialog.querySelectorAll('[name="case"]:checked')].map(input => input.value));
  const picked = new Set([...included.querySelectorAll('input:checked')].map(input => input.value));
  included.innerHTML = drawerRows(byId[id],kind,caseId).filter(row => chosen.has(row.candidate.id)).map(row => {
    const evidence = caseEvidence(byId[id],row);
    return '<h4>' + safe(row.candidate.name) + '</h4>' +
      caseSourceList(caseSourceRefs(byId[id],row,evidence),byId[id]) +
      row.candidate.extra.filter(ref => !evidence.qualifying.includes(ref)).map(ref =>
        '<label class="check-line"><input type="checkbox" name="extra-ref" value="' + safe(ref) + '"' +
        (picked.has(ref) ? ' checked' : '') + '> Also attach ' + safe(sourceLabel(sources[ref])) + '</label>').join('');
  }).join('') || '<p>Select a case to include its sources.</p>';
  const count = dialog.querySelector('#selection-count');
  if (!count) {
    dialog.querySelector('#save-review').disabled = dialog.querySelector('#review-form').hasAttribute('data-pending');
    return;
  }
  const selected = chosen.size;
  const writing = dialog.querySelector('.flag-disclosure').open;
  const actions = dialog.querySelector('.optional-review-actions');
  if (actions) actions.hidden = writing;
  const button = dialog.querySelector('#save-review');
  for (const example of dialog.querySelectorAll('[data-example]')) {
    example.hidden = chosen.has(example.dataset.example);
    example.querySelector('input').disabled = example.hidden;
  }
  count.textContent = selected + (selected === 1 ? ' case selected' : ' cases selected');
  const status = dialog.querySelector('#selection-status');
  if (status) {
    status.textContent = count.textContent;
    dialog.querySelector('[data-action="open-flag"]').disabled = selected === 0;
  }
  button.disabled = selected === 0 || dialog.querySelector('#review-form').hasAttribute('data-pending');
}

function showFormError(message) {
  const alert = dialog.querySelector('#form-error');
  alert.textContent = message;
  alert.hidden = false;
  alert.scrollIntoView({ block:'nearest' });
}

async function saveReview(form, submitter) {
  const { id, kind, caseId, eligibleCaseIds, examples } = evidenceView;
  const criterion = byId[id];
  const data = new FormData(form);
  const reason = data.get('reason').trim();
  const target = data.get('question-target');
  const existing = target ? flags[target] : null;
  if (target && (!existing || existing.status !== 'saved' || existing.criterionId !== id ||
      existing.stage !== criterion.stage || existing.scorecard !== criterion.scorecard)) {
    showFormError('That review question is unavailable. Return to evidence to choose another.');
    return;
  }
  const questionId = existing?.id ?? crypto.randomUUID();
  const selected = new Set(kind === 'case' ? [caseId] : data.getAll('case'));
  const attached = new Set(data.getAll('comparison-ref'));
  const rows = drawerRows(criterion, kind, caseId).filter(row => selected.has(row.candidate.id));
  if (!reason || !rows.length) {
    showFormError(!rows.length ? 'Select at least one case.' : existing ? 'Describe the evidence you’re adding.' : 'Enter a review question.');
    if (!reason) form.elements.reason.focus();
    return;
  }
  const entry = {
    at:new Date().toISOString(), reason, denominator:eligibleCaseIds.length, eligibleCaseIds,
    population:kind === 'coverage' && evidenceView.assessmentView !== 'probation' ? populations.stage : populations.probation,
    cases:rows.map(row => {
      const evidence = caseEvidence(criterion,row);
      if (kind === 'case') evidence.background = evidence.background.filter(ref => sources[ref]?.kind !== 'Stage record');
      else evidence.qualifying = unique([...evidence.qualifying,...row.candidate.extra.filter(ref => data.getAll('extra-ref').includes(ref))]);
      return evidence;
    }),
    qualifying:examples.filter(item => attached.has(item.ref) && !selected.has(item.candidate.id)).map(item => item.ref)
  };
  form.setAttribute('data-pending','');
  submitter.disabled = true;
  try {
    queueTab = 'saved';
    await commitQueue(questionId, {
      type:'save', group:groupFor(criterion,questionId,existing?.title ?? reason),
      entry, append:Boolean(existing)
    });
    const message = existing ? 'Evidence added to the existing flag.' : 'Flag saved with ' + rows.length + (rows.length === 1 ? ' case.' : ' cases.');
    queueNotice = kind === 'case' ? '' : message;
    if (form.isConnected && dialog.open && kind === 'case') {
      form.reset();
      form.querySelector('#flag-prompt').textContent = flagPrompt;
      form.hidden = true;
      dialogFoot.querySelector('.footer-flag')?.setAttribute('aria-expanded','false');
      const notice = dialog.querySelector('#case-flag-notice');
      evidenceView.savedFlagId = questionId;
      evidenceView.savedFlagMessage = message;
      notice.innerHTML = savedCaseFlagNotice(questionId,message);
      notice.querySelector('button').focus({preventScroll:true});
    } else if (form.isConnected && dialog.open) {
      const more = reviewFlags.closest('.case-record-more');
      if (more) more.open = true;
      reviewFlags.open = true;
      fitReviewPanel();
      renderSidebar();
      sidebar.scrollTop = 0;
      lastFocus = [...queueContent.querySelectorAll('[data-action="flag"]')]
        .find(control => control.dataset.value === questionId) ?? reviewToggle;
      closeEvidence();
    }
  } catch {
    if (form.isConnected) showFormError('The flag could not be saved. Your draft is still here.');
  } finally {
    form.removeAttribute('data-pending');
    if (submitter.isConnected) updateSelection();
  }
}

async function saveDecision(form, submitter) {
  const id = form.dataset.flag;
  const reviewedEvidence = evidenceView.reviewedEvidence;
  const data = new FormData(form);
  const outcome = data.get('outcome');
  const reason = data.get('reason').trim();
  if (!Object.hasOwn(decisionLabels, outcome) || !reason) {
    showFormError('Choose a decision and add a reason.');
    return;
  }
  submitter.disabled = true;
  try {
    await commitQueue(id, { type:'decision', entry:{ outcome, reason, reviewedEvidence, at:new Date().toISOString() } });
    if (form.isConnected) {
      evidenceView.historyOpen = false;
      evidenceView.decisionNotice = true;
      renderEvidence();
      dialogTitle.focus();
    }
  } catch {
    if (form.isConnected) showFormError('The decision could not be saved. Your draft is still here.');
  } finally {
    if (submitter.isConnected) submitter.disabled = false;
  }
}

function fitReviewPanel() {
  if (!reviewFlags.open) return;
  const available = window.innerHeight - reviewToggle.getBoundingClientRect().bottom - 15;
  sidebar.style.setProperty('--panel-room', Math.max(0, Math.floor(available)) + 'px');
}

reviewFlags.addEventListener('toggle', fitReviewPanel);
window.addEventListener('resize', fitReviewPanel);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || dialog.open || scorecardDialog.open) return;
  const more = workspace.querySelector('.case-record-more[open]');
  if (reviewFlags.open) {
    reviewFlags.open = false;
    reviewToggle.focus();
  } else if (more) {
    more.open = false;
    more.querySelector('summary').focus();
  }
});
document.addEventListener('pointerdown', event => {
  if (reviewFlags.open && !dialog.open && !reviewFlags.contains(event.target)) {
    reviewFlags.open = false;
  }
  const more = workspace.querySelector('.case-record-more[open]');
  if (more && !dialog.open && !more.contains(event.target)) more.open = false;
});
function updateCoverageView(control) {
  if(control.dataset.coverageTab) coverageView.kind=control.dataset.coverageTab;
  else coverageView.onlyGaps=control.checked;
  workspace.innerHTML=renderCoverage();
  workspace.querySelector(control.dataset.coverageTab?'[data-coverage-tab="'+coverageView.kind+'"]':'[data-coverage-gaps]').focus({preventScroll:true});
}
workspace.addEventListener('change',event=>{
  if(event.target.matches('[data-coverage-gaps]')) updateCoverageView(event.target);
});
document.addEventListener('click', event => {
  const coverageTab=event.target.closest('[data-coverage-tab]');
  if (view==='coverage' && workspace.contains(coverageTab)) {
    updateCoverageView(coverageTab);
    return;
  }
  const assessmentTab=event.target.closest('[data-assessment-tab]');
  if (evidenceView?.kind==='coverage' && dialog.contains(assessmentTab)) {
    evidenceView.assessmentView=assessmentTab.dataset.assessmentTab;
    renderEvidence();
    dialog.querySelector('[data-assessment-tab="'+evidenceView.assessmentView+'"]').focus({preventScroll:true});
    return;
  }
  const tab = event.target.closest('[data-view]');
  if (tab) {
    view = tab.dataset.view;
    rememberHire();
    reviewFlags.open = false;
    renderWorkspace();
    return;
  }
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const { action, value } = control.dataset;
  if (action === 'coverage-view' || action === 'back-case-records') {
    view = action === 'coverage-view' ? 'coverage' : 'probation';
    renderWorkspace();
    window.scrollTo({top:0,behavior:'instant'});
    if (view === 'probation') workspace.querySelector(phoneCaseToolbar.matches ?
      '.case-record-more > summary' : '[data-action="coverage-view"]')?.focus();
    else workspace.querySelector('[data-action="back-case-records"]')?.focus();
    return;
  }
  if (action === 'case-lens') {
    caseLens = value;
    renderWorkspace();
    focusMatching(control);
    return;
  }
  if (action === 'case-sort') {
    const key = control.dataset.sortKey;
    if (key === 'reset') caseSorts.delete(value);
    else if (Object.hasOwn(caseSortColumns,key)) {
      const current = caseSorts.get(value);
      caseSorts.set(value,{key,direction:current?.key === key ? -current.direction : 1});
    } else return;
    const target = key === 'reset' ? skillColumnId(byId[value],'sort-status') : control.id;
    renderWorkspace();
    document.getElementById(target)?.focus({preventScroll:true});
    return;
  }
  if (action === 'toggle-skill') {
    const collapse = expandedSkills.has(value);
    if (collapse) expandedSkills.delete(value);
    else expandedSkills.add(value);
    control.setAttribute('aria-expanded',String(!collapse));
    for (const row of workspace.querySelectorAll('[data-skill-record]')) {
      if (row.dataset.skillRecord === value) row.hidden = collapse;
    }
    return;
  }
  if (action === 'value-mismatches' || action === 'value-positives') {
    const skill = byId[value];
    if (!skill?.companyValue) return;
    const positive = action === 'value-positives';
    const matching = positive ? positiveBehaviourPatterns(fixtures,[skill])[0]?.matching.map(row=>row.candidate.id) :
      companyValueSummary(fixtures,followThrough(fixtures,skill)).mismatches;
    if (matching?.length > 1)
      openEvidence({kind:'compare-cases',id:value,caseId:matching.join(','),valueMismatchOnly:true,
        valuePatternKind:positive?'too-strict':'false-confidence',valueReturn:view === 'home' ? 'Back to patterns' : 'Back to Core Behaviours'},control);
    return;
  }
  if (action === 'case-search') {
    openEvidence({kind:'case-search',query:'',returnScroll:window.scrollY},control);
  }
  if (action === 'show-case-sources') {
    const records = dialog.querySelector('#case-sources');
    if (records) {
      records.open = true;
      records.querySelector('summary').focus();
    }
  }
  if (action === 'skill-scorecard') {
    const skill=byId[value], person=fixtures.cases.find(item=>item.id===evidenceView?.caseId);
    if(!skill||!person)return;
    const row=followThrough(fixtures,skill).find(item=>item.candidate.id===person.id);
    showScorecard(interviewScorecard(skill,interviewSkillRating(row?.assessment??{})),control);
    return;
  }
  if (action === 'pattern-scorecard' && sources[value]) {
    const skill = criteria.find(item => item.scorecard === value) ?? {scorecard:value};
    showScorecard(interviewScorecard(skill),control);
    return;
  }
  if (action === 'assessment-flag' && evidenceView?.kind==='coverage') {
    evidenceView.flagEditing=!evidenceView.flagEditing;
    renderEvidence();
    (dialog.querySelector('#review-form h3')??dialogFoot.querySelector('[data-action="assessment-flag"]')).focus();
    return;
  }
  if (action === 'case-flag') {
    const form=dialog.querySelector('#review-form');
    if(!form)return;
    form.hidden=!form.hidden;
    control.setAttribute('aria-expanded',String(!form.hidden));
    if(!form.hidden)form.querySelector('#flag-reason').focus();
    return;
  }
  if (action === 'open-flag') {
    dialog.querySelector('.flag-disclosure').hidden = false;
    dialog.querySelector('.flag-disclosure').open = true;
    updateSelection();
    dialog.querySelector('#flag-reason').focus();
  }
  if (['person','inventory-case','coverage','assessment-probation','case','review-case','flag','compare-cases','assessment-signal','behaviour-omission','probation-reason'].includes(action)) {
    const [id, caseId] = value.split(':');
    const back = dialog.open ? { ...evidenceView, scrollTop:dialogBody.scrollTop, disclosures:disclosureState(), caseLink:value, returnAction:action } : null;
    const focusSignal = back?.kind === 'assessment-signal' ? back.id :
      back?.kind === 'compare-cases' && back.back?.kind === 'assessment-signal' ? back.back.id : null;
    const focusSkill = ['behaviour-omission','compare-cases','review-case','case','coverage'].includes(back?.kind) ? back.id : null;
    openEvidence({ kind:action==='assessment-probation'?'coverage':action, assessmentView:action==='assessment-probation'?'probation':undefined, id, caseId, back, focusSignal, focusSkill, focusInventory:back?.kind==='inventory-case' ? normaliseSkill(decodeURIComponent(back.caseId)) : null, fromReviewList:control.classList.contains('other-review-link') }, control);
  }
  if (action === 'flag-history') openEvidence({ kind:'flag', id:value, historyOpen:true }, control);
  if (action === 'go-decision') {
    const details = dialog.querySelector('.decision-disclosure');
    if (details) { details.open = true; details.querySelector('select').focus(); }
  }
  if (action === 'source') openEvidence({
    kind:'source', id:value, back:dialog.open ? { ...evidenceView, scrollTop:dialogBody.scrollTop, disclosures:disclosureState(), sourceId:value } : null
  }, control);
  if (action === 'back') backOneLevel();
  if (action === 'queue') {
    queueTab = value;
    queueNotice = '';
    renderSidebar();
    focusMatching(control);
  }
  if (action === 'dismiss' || action === 'reopen') void queueStatus(value, action === 'dismiss' ? 'dismissed' : 'saved', control);
});
dialog.addEventListener('toggle',event => {
  if (event.target.matches('.flag-disclosure') && dialog.querySelector('#selection-count')) {
    event.target.hidden = !event.target.open;
    updateSelection();
  }
},true);
dialog.addEventListener('input', event => {
  if (event.target.id !== 'case-search-input') return;
  evidenceView.query = event.target.value;
  renderCaseSearchResults(evidenceView.query);
});
dialog.addEventListener('change', event => {
  if (event.target.name === 'case') updateSelection();
  if (event.target.name === 'outcome') {
    dialog.querySelector('[for="decision-reason"]').textContent = {
      keep:'Why keep it?', trial:'What will you try?',
      defer:'Why defer?'
    }[event.target.value] ?? 'Decision reason';
  }
  if (event.target.name === 'question-target') {
    dialog.querySelector('#flag-prompt').textContent = event.target.value ?
      'Evidence to add' : flagPrompt;
  }
});
dialog.addEventListener('submit', event => {
  event.preventDefault();
  if (!event.submitter || event.submitter.disabled) return;
  if (event.target.id === 'other-evidence-form') saveOtherEvidence(event.target);
  if (event.target.id === 'review-form') void saveReview(event.target, event.submitter);
  if (event.target.id === 'lead-decision-form') void saveDecision(event.target, event.submitter);
});
function closeEvidence() {
  const trigger = lastFocus;
  lastFocus = null;
  let root = evidenceView;
  while (root?.back) root = root.back;
  dialog.close();
  if (root?.kind === 'case-search' && trigger?.dataset.action === 'case-search') {
    const searchTrigger = trigger.isConnected ? trigger : workspace.querySelector('.case-search-trigger');
    searchTrigger?.focus({preventScroll:true});
    window.scrollTo({top:root.returnScroll,behavior:'instant'});
    rememberHire();
    return;
  }
  if (view === 'probation' && selectedHire) renderWorkspace();
  rememberHire();
  focusMatching(trigger);
}

closeInspector.addEventListener('click', closeEvidence);
dialog.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing && event.target.id === 'case-search-input') {
    const matches = dialog.querySelectorAll('.case-search-result');
    if (matches.length === 1) {
      event.preventDefault();
      matches[0].click();
    }
    return;
  }
  if (event.key !== 'Escape') return;
  event.preventDefault();
  event.stopPropagation();
  backOneLevel();
});
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  backOneLevel();
});
queueChannel?.addEventListener('message', () => void refreshQueue());
window.addEventListener('focus', () => void refreshQueue());
renderWorkspace();
renderSidebar();
void refreshQueue().then(() => {
  if (!selectedHire || savedLocation?.hire !== selectedHire || view !== 'probation' || dialog.open || !savedLocation.open) return;
  const trigger = workspace.querySelector('.case-search-trigger');
  const person = {kind:'person',id:selectedHire};
  const skill = byId[savedLocation.skill];
  if (savedLocation.open === 'case' && skill && drawerRows(skill,'case',selectedHire).length) {
    openEvidence({kind:'case',id:skill.id,caseId:selectedHire,back:person},trigger);
  } else openEvidence(person,trigger);
});

