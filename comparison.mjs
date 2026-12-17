import { assessmentAt, caseRows, followThrough, interviewSkillRating } from './core.mjs';

// Each entry compares the same job requirement, assessment plan and recorded
// probation behaviour. Different versions of a values question stay separate.
export function topicFor(skill) {
  return { title:skill.title, need:skill.requirement ?? 'Not documented', assessment:skill.standard, stage:skill.stage, ...skill.topic };
}

export function interviewGroup(assessment) {
  if (assessment.assessed === 'Assessed') return 'tested';
  if (assessment.asked === 'No') return 'notTested';
  if (assessment.assessed === 'Not assessed') return 'notAssessed';
  return assessment.asked === 'Yes' ? 'askedNoResult' : 'unknown';
}

export function probationSignal(observations) {
  if (observations.some(item => item.signal === 'Development')) return 'struggled';
  if (observations.some(item => item.signal === 'Observed')) return 'demonstrated';
  if (observations.some(item => item.signal === 'Working conditions')) return 'contextOnly';
  return 'noObservation';
}

// A skill observation or overall result cannot stand in for the decision note.
export function outcomeEvidence(fixtures, row, observation) {
  const { status, ref } = observation?.decision ?? {};
  const note = fixtures.sources?.[ref];
  return note?.kind === 'Probation decision' && note.caseId === row.candidate.id &&
    ['cited','coaching-only','working-conditions'].includes(status) ?
    {status,ref,text:note.text} : null;
}

export const historicalHandoverName = 'Handover ownership (historical)';
export const historicalBdrDocumentationName = 'Lead qualification documentation';
export function isHistoricalGap(person, name) {
  const key = normaliseSkill(name);
  return key === normaliseSkill(historicalHandoverName) ||
    ((person.roleRef==='ROLE-SALES' || person.hiringInventory==='DEMO-SALES-V1') &&
      [historicalBdrDocumentationName,'Document lead qualification','Lead handovers'].some(label=>normaliseSkill(label)===key));
}

const attributionOnly = new Set([
  'noted in the decision','gap noted in the decision','strength noted in the decision',
  'the review noted this in the probation decision','the manager noted this work in the final review',
  'the review kept this as coaching only','the manager recorded this as coaching only',
  'the probation decision noted this gap','this was one reason for the failed probation',
  'the review did not count this against the hire','the probation decision noted those handovers',
  'feedback only, not a reason for the decision','excluded from the decision','not counted against the hire'
]);
const evidenceKey = text => text.trim().toLowerCase().replace(/[.!?]+$/u,'');
const evidenceSentences = text => (text ?? '').trim().split(/(?<=[.!?])(?:[ \t]+|\r?\n)|\r?\n/u).map(sentence=>sentence.trim()).filter(Boolean);

export function probationFeedback(text) {
  const sentences = evidenceSentences(text).map(sentence=>sentence.replace(/^noted in the decision:\s*/iu,'')).filter(Boolean);
  const unique = new Map(sentences.filter(sentence=>!attributionOnly.has(evidenceKey(sentence)))
    .map(sentence=>[evidenceKey(sentence),sentence]));
  return [...unique.values()].join(' ');
}

export function distinctDecisionRationale(feedback, decision, repeatsFeedback = false) {
  if (repeatsFeedback) return '';
  const known = new Set(evidenceSentences(probationFeedback(feedback)).map(evidenceKey));
  return evidenceSentences(probationFeedback(decision)).map(sentence=>sentence.replace(
    /^the manager gave this as one reason for the failed probation:\s*/iu,''))
    .filter(sentence=>!known.has(evidenceKey(sentence))).join(' ');
}

export const feedbackOnlyLabel = 'Feedback only, not a reason for the decision';

// A narrative about what someone did isn't necessarily a recorded skill result.
export function probationSkillStatus(data, row) {
  const usable = row.observations.filter(item => outcomeEvidence(data,row,item)?.status !== 'working-conditions');
  const coaching = item => outcomeEvidence(data,row,item)?.status === 'coaching-only';
  const gap = usable.some(item => item.signal === 'Development' && !coaching(item));
  const strength = usable.some(item => item.signal === 'Observed' && !coaching(item) &&
    (outcomeEvidence(data,row,item)?.status === 'cited' || item.independent === true));
  if (gap && strength) return 'Mixed evidence recorded';
  if (gap) return 'Gap recorded';
  if (strength) return 'Strength recorded';
  if (usable.some(coaching)) return feedbackOnlyLabel;
  if (row.observations.some(item => item.signal === 'Working conditions' ||
      outcomeEvidence(data,row,item)?.status === 'working-conditions')) return 'Working conditions noted';
  return row.candidate.probation ? 'No skill result recorded' : 'No completed probation review';
}

export function skillComparisonLabels(behaviour = false) {
  const subject = behaviour ? 'core behaviour' : 'skill';
  return { interview: 'Interview rating for this ' + subject,
    probation: 'Did they meet expectations for this ' + subject + ' during probation?' };
}

// The answer comes from the structured result, not from the evidence note.
export function probationExpectationAnswer({gap, strength}) {
  if (gap && strength) return 'Not recorded';
  if (gap) return 'No';
  if (strength) return 'Yes';
  return 'Not recorded';
}

export function explicitProbationLabel(result,target) {
  if(target===false)return 'Not a probation target';
  return ({yes:'Yes',no:'No',partially:'Partially'})[result]??(target===true?'Not recorded':'Probation target not set');
}

export function reviewComparison(fixtures, skill) {
  const cases = followThrough(fixtures, skill).map(row => ({
    ...row, interviewGroup:interviewGroup(row.assessment), probationSignal:probationSignal(row.observations),
    outcomeLinks:row.observations.map(observation => ({observation, evidence:outcomeEvidence(fixtures,row,observation)}))
  }));
  const counts = Object.fromEntries(['tested','notTested','notAssessed','askedNoResult','unknown'].map(key => {
    const group = cases.filter(row => row.interviewGroup === key);
    const struggled = group.filter(row => row.probationSignal === 'struggled').length;
    const observed = group.filter(row => row.probationSignal === 'demonstrated').length;
    return [key,{ total:group.length, struggled, observed, recorded:struggled + observed }];
  }));
  const repeated = cases.filter(row => row.probationSignal === 'struggled').length;
  return { skill, topic:topicFor(skill), cases, counts, repeated,
    canCompare:counts.tested.recorded >= 2 && counts.notTested.recorded >= 2,
    failedCases:cases.filter(row => row.candidate.probation.outcome === 'Failed probation' && row.probationSignal === 'struggled') };
}

// Unknown records need a coverage check. Only affirmative evidence can establish a process gap.
function processGap(assessment) {
  if (!assessment.ref) return null;
  if (assessment.disposition === 'Risk seen and accepted') {
    return ['None agreed','Not delivered'].includes(assessment.safeguard) ? 'safeguard' : null;
  }
  if (assessment.disposition === 'Risk not discussed') return 'setAside';
  if (assessment.asked === 'No') return 'skipped';
  if (assessment.assessed === 'Not assessed') return 'unscored';
  if (assessment.quality === 'Limited' && assessment.assessed === 'Assessed') return 'limited';
  return null;
}

const gapDescriptions = {
  safeguard:['One panel accepted the risk without making sure support was in place.', 'panels accepted the risk without making sure support was in place.'],
  setAside:['One panel set aside a concern the interviewer had raised.', 'panels set aside a concern the interviewer had raised.'],
  skipped:['The recruiter skipped the question in one interview.', 'interviews skipped the question.'],
  unscored:['One exercise ended before it was scored.', 'exercises ended before they were scored.'],
  limited:['One interview note didn’t include a concrete example.', 'interview notes didn’t include a concrete example.']
};

export function homepageFindings(comparisons) {
  const findings = [];
  for (const result of comparisons) {
    const groups = new Map();
    for (const row of result.cases) {
      const gap = processGap(row.assessment);
      if (!gap) continue;
      for (const {observation:item,evidence} of row.outcomeLinks) {
        if (item.signal !== 'Development' || !item.behaviour || evidence?.status !== 'cited') continue;
        const { finding, focus, impact } = item.behaviour;
        const safeguards = gap === 'safeguard';
        const key = JSON.stringify([finding, focus, safeguards]);
        if (!groups.has(key)) groups.set(key,{ finding,focus,safeguards,cases:new Map(),impacts:new Map() });
        groups.get(key).cases.set(row.candidate.id,gap);
        if (impact) groups.get(key).impacts.set(row.candidate.id,impact);
      }
    }
    for (const group of groups.values()) {
      if (group.cases.size < 2) continue;
      const reasons = [...group.cases.values()];
      const counts = [...new Set(reasons)].map(reason => {
        const count = reasons.filter(item => item === reason).length;
        const [single, plural] = gapDescriptions[reason];
        return count === 1 ? single : count + ' ' + plural;
      });
      const question = group.safeguards ? 'What safeguards should we have in place before hiring someone with a known gap in ' + group.focus + '?' :
        reasons.includes('setAside') ? 'What should the panel check about ' + group.focus + ' before making a hiring decision?' :
        'Does the ' + result.skill.stage.toLowerCase() + ' capture a concrete example of ' + group.focus + '?';
      const affectedCount = group.cases.size;
      const countLabel = affectedCount === 2 ? 'Two' : affectedCount === 3 ? 'Three' : String(affectedCount);
      findings.push({ result, title:countLabel + ' hires ' + group.finding, question, basis:counts.join(' '), affectedCount,
        caseIds:[...group.cases.keys()], impacts:[...new Set(group.impacts.values())], confirmed:reasons.filter(reason => reason !== 'limited').length });
    }
  }
  return findings.sort((a,b) => b.confirmed - a.confirmed || b.caseIds.length - a.caseIds.length || a.title.localeCompare(b.title));
}

// Descriptive comparisons within one shared behaviour and scorecard, never across values.
export function companyValueSummary(data, rows, minimum = 5) {
  const scale = ['Met','Partially met','Didn’t meet'];
  const groups = new Map(scale.map(rating => [rating,{rating,passed:0,total:0}]));
  const mismatches = [];
  let scored = 0, cited = 0;
  for (const row of rows) {
    const rating = interviewSkillRating(row.assessment);
    const group = groups.get(rating);
    if (group) {
      scored++;
      const outcome = row.candidate.probation.outcome;
      const passed = outcome === 'Strong pass' || outcome === 'Pass with development areas';
      if (passed || outcome === 'Failed probation') group.total++;
      if (passed) group.passed++;
    }
    const citedObservations = row.observations.filter(item => outcomeEvidence(data,row,item)?.status === 'cited');
    if (citedObservations.length) cited++;
    if (rating === 'Met' && (row.observations.some(item=>item.probationResult==='no') ||
        citedObservations.some(item => !item.explicitProbation && item.signal === 'Development'))) mismatches.push(row.candidate.id);
  }
  const eligible = [...groups.values()].filter(group => group.total >= minimum);
  return {total:rows.length,scored,cited,mismatches,groups:eligible.length >= 2 ? eligible : []};
}

// Same denominator in demo and imports: completed reviews on this skill/version
// with the rating that can qualify for the finding, including non-matching evidence.
// Copy uses only the structured match type and count; incident details stay in source notes.
export const isBelowMetRating = rating => ['Partially met','Didn’t meet'].includes(rating);

function positiveMatch(row) {
  const results=row.observations.map(observation=>observation.probationResult).filter(Boolean);
  return isBelowMetRating(interviewSkillRating(row.assessment)) && results.length>0 && results.every(result=>result==='yes');
}

export function positiveBehaviourPatterns(data, skills = data.criteria.filter(s=>s.companyValue&&!s.legacyValue)) {
  return skills.flatMap(skill => {
    if (skill.probationTarget === false) return [];
    const rows = followThrough(data,skill);
    const matching = rows.filter(positiveMatch);
    return matching.length >= 2 ? [{skill,rows,matching,kind:'too-strict'}] : [];
  });
}

export function matchesPatternRating(kind,rating) {
  return kind === 'false-confidence' ? rating === 'Met' : kind === 'too-strict' && isBelowMetRating(rating);
}

export function interviewRatingBreakdown(ratings) {
  return ['Met','Partially met','Didn’t meet'].flatMap(label => {
    const count = ratings.filter(rating => rating === label).length;
    return count ? [count + ' × ' + label] : [];
  }).join(' · ');
}

function positiveFindingCopy(ratings,subject) {
  const partial = ratings.includes('Partially met');
  const missed = ratings.includes('Didn’t meet');
  const contrast = partial && missed ? ' but didn’t meet or only partially met those expectations in the interview.' :
    partial ? ' but only partially met them in the interview.' : ' but didn’t meet them in the interview.';
  return {
    outcome:ratings.length + ' hires met expectations for this ' + subject + ' during probation',
    contrast,
    interviewRatings:interviewRatingBreakdown(ratings),
    tone:'strength',
    signal:subject==='core behaviour'
      ? 'Check if the scorecard sets the right bar for this behaviour.'
      : 'Check if the exercise or scoring sets the right bar for the role.'
  };
}

export function roleFindingCopy(flag) {
  const count = flag.rows.length;
  const gap = count + ' hires didn’t meet expectations for this skill during probation';
  if (flag.kind === 'false-confidence') return {
    outcome:gap, contrast:' despite meeting them in the interview.', tone:'concern',
    interviewRatings:interviewRatingBreakdown(flag.rows.map(row=>row.rating)),
    signal:'Check if the interview tests this skill in enough depth.'
  };
  if (flag.kind === 'too-strict') return positiveFindingCopy(flag.rows.map(row=>row.rating),'skill');
  return {
    outcome:gap, tone:'concern',
    contrast:flag.skillId ? ', but their interviews skipped it.' : ', but their scorecard had no question for this skill.',
    signal:flag.next
  };
}

export function behaviourFindingCopy(count, skipped, positiveRatings = null) {
  if (positiveRatings) return positiveFindingCopy(positiveRatings,'core behaviour');
  const outcome = count + ' hires didn’t meet expectations for this core behaviour during probation';
  return skipped ? {
    outcome:outcome + ' and didn’t pass',
    contrast:', but their interviews didn’t ask about it.',
    signal:'Decide if every candidate should be assessed for this behaviour.'
  } : {
    outcome,
    contrast:' despite meeting them in the interview.',
    interviewRatings:interviewRatingBreakdown(Array(count).fill('Met')),
    signal:'Check if the interview asks for enough evidence of this behaviour.'
  };
}

export function ratedPatternPopulation(flag, ratings, subject = 'skill') {
  if (!['false-confidence','too-strict'].includes(flag.kind)) return '';
  const count = flag.rows.length;
  const total = ratings.filter(rating => matchesPatternRating(flag.kind,rating)).length;
  if (total < count) return count + ' matching cases. The interview rating group is unavailable.';
  if (flag.kind === 'too-strict') return count + ' of ' + total + ' hires with a Partially met or Didn’t meet interview rating met expectations for this ' +
    subject + ' during probation.';
  return count + ' of ' + total + ' hires rated Met in the interview didn’t meet expectations for this ' + subject + ' during probation.';
}

export function rolePatternPopulation(flag,ratings) {
  const rated = ratedPatternPopulation(flag,ratings);
  if (rated) return rated;
  const state = flag.skillId ? 'the interview skipped the skill' : 'the scorecard had no question for the skill';
  return flag.rows.length + ' of ' + flag.comparable +
    ' hires with completed reviews on this scorecard had a gap noted in probation, and ' + state + '.';
}

export function skippedBehaviourEvidenceFinding(finding) {
  return finding.matching.length + ' of ' + finding.completedSkips.length +
    ' hires who weren’t asked about this behaviour fell short on it during probation and didn’t pass.';
}

export function skippedBehaviourPopulation(finding) {
  const count = finding.matching.length;
  const demonstrated = finding.completedSkips.filter(row => !finding.matching.includes(row) &&
    probationSignal(row.observations) === 'demonstrated').length;
  return count + ' of ' + finding.completedSkips.length + ' hires who weren’t asked had this gap noted in a failed probation review.' +
    (demonstrated ? ' ' + demonstrated + ' showed the behaviour on the job.' : '');
}

export const normaliseSkill = value => String(value ?? '').normalize('NFKC').trim().toLowerCase().replace(/\s+/gu,' ');

// Findings are derived from linked evidence, not authored finding text.
// A dated role/scorecard inventory is needed to establish that Other wasn't covered.
export function assessmentReviewFlags(data, added = []) {
  const groups = new Map();
  const add = (kind, key, title, scope, next, row, comparable) => {
    const id = [kind,...key].map(encodeURIComponent).join('~');
    if (!groups.has(id)) groups.set(id,{id,kind,title,scope,next,skillId:row.skillId,comparable,rows:new Map()});
    groups.get(id).rows.set(row.person.id,row);
  };
  const doc = (ref, person) => {
    const source = data.sources?.[ref];
    return source && (!source.caseId || source.caseId === person.id) ? source : null;
  };
  for (const skill of data.criteria.filter(item => !item.companyValue && !item.legacyValue && item.probationTarget!==false)) {
    const {cases} = reviewComparison(data,skill);
    const comparable = new Set(cases.map(row=>row.candidate.id)).size;
    for (const row of cases) {
      const {candidate:person, assessment, outcomeLinks} = row;
      const interview = doc(assessment.ref,person);
      if (!interview || interview.caseId !== person.id) continue;
      const scope = skill.role ?? 'Across roles';
      const topic = topicFor(skill).title;
      const key = [skill.id,skill.stage,skill.scorecard];
      const rating = interviewSkillRating(assessment);
      for (const {observation,evidence} of outcomeLinks) {
        const probation = doc(observation.ref,person);
        const explicit=observation.probationResult;
        const legacy=!observation.explicitProbation && !explicit;
        if (!probation || probation.caseId !== person.id || (!explicit && (!legacy || evidence?.status !== 'cited'))) continue;
        const result = row.interviewGroup === 'notTested' ? 'Not asked. ' :
          rating === 'Met' ? 'Met the interview bar. ' :
          rating === 'Didn’t meet' ? 'Below the interview bar. ' : rating === 'Partially met' ? 'Partially met the interview standard. ' : '';
        const proof = {person,skillId:skill.id,rating,interview:result + interview.text,probation:probation.text,decision:evidence?.text??'',
          refs:[assessment.ref,observation.ref,evidence?.ref,person.conditions,skill.scorecard,person.roleRef]};
        if (explicit==='no'||legacy&&observation.signal === 'Development') {
          if (row.interviewGroup === 'notTested') {
            add('missed',key,topic,scope,'Check why interviewers didn’t assess this skill.',proof,comparable);
          } else if (row.interviewGroup === 'tested' && rating === 'Met') {
            add('false-confidence',key,topic,scope,'Check if the interview tests this skill in enough depth.',proof,comparable);
          }
        }
        if (explicit==='yes' && positiveMatch(row)) {
          add('too-strict',key,topic,scope,'Check if the exercise or scoring sets the right bar for the role.',proof,comparable);
        }
      }
    }
  }

  const inventories = new Map();
  for (const person of data.cases.filter(item => item.probation)) {
    const inventory = data.hiringInventories?.[person.hiringInventory];
    if (!inventory || inventory.role !== person.role || !inventory.complete || person.roleRef !== inventory.roleRef ||
        !Object.values(person.stages).some(stage => stage.attended &&
          stage.assignments.some(item => item.scorecard === inventory.scorecardRef))) continue;
    const role = doc(inventory.roleRef,person);
    const scorecard = doc(inventory.scorecardRef,person);
    if (role?.kind !== 'Role definition' || scorecard?.kind !== 'Scorecard') continue;
    const key = person.hiringInventory;
    if (!inventories.has(key)) inventories.set(key,new Set());
    inventories.get(key).add(person.id);
  }
  for (const [key, people] of inventories) {
    const inventory = data.hiringInventories[key];
    const required = new Set(inventory.requirements.map(normaliseSkill));
    const covered = new Set(inventory.covered.map(normaliseSkill));
    for (const person of data.cases.filter(item => people.has(item.id))) {
      const entries = new Map([...(person.probation.other ?? []), ...added.filter(item => item.caseId === person.id)]
      .map(item => [normaliseSkill(item.skill),item]));
    for (const [name,note] of entries) {
      if (!name || !required.has(name) || isHistoricalGap(person,note.skill) || covered.has(name) || note.use !== 'cited' || !note.evidence?.trim()) continue;
      add('missed',[person.hiringInventory,name],note.skill.trim(),person.role,
        'Decide if this skill should be added to the interview scorecard.',{
          person, interview:'Not listed on the interview scorecard.', probation:note.evidence,
          decision:'Gap noted in the probation decision.',
          refs:[inventory.roleRef,inventory.scorecardRef]
        },people.size);
      const group = groups.get(['missed',person.hiringInventory,name].map(encodeURIComponent).join('~'));
      group.eligibleCaseIds = [...people];
      group.requirementInRole = true;
      }
    }
  }

  return [...groups.values()].filter(group => group.rows.size >= 2).map(group => ({
    ...group,rows:[...group.rows.values()]
  })).sort((a,b) => b.rows.length - a.rows.length || a.kind.localeCompare(b.kind) || a.title.localeCompare(b.title));
}

// A missing record is never an explicit omission. A decision needs a linked review note.
export function unaskedBehaviourPatterns(data, skills = data.criteria.filter(s=>s.companyValue&&!s.legacyValue)) {
  return skills.flatMap(skill=>{
    const rows=caseRows(data,skill);
    const documented=row=>{
      const source=data.sources?.[row.assessment.ref];
      return source?.caseId===row.candidate.id ? row.assessment.asked : 'Unknown';
    };
    const asked=rows.filter(row=>documented(row)==='Yes').length;
    const unasked=rows.filter(row=>documented(row)==='No').length;
    const linked=row=>row.candidate.probation?.outcome==='Failed probation' &&
      row.observations.some(observation=>observation.probationResult==='no'||!observation.explicitProbation&&observation.signal==='Development' &&
        outcomeEvidence(data,row,observation)?.status==='cited');
    const matching=rows.filter(row=>documented(row)==='No' && linked(row));
    if(matching.length<2)return [];
    const completedSkips=rows.filter(row=>row.candidate.probation && documented(row)==='No');
    return [{skill,rows,matching,completedSkips,asked,unasked,unknown:rows.length-asked-unasked,
      askedCited:rows.filter(row=>documented(row)==='Yes'&&linked(row)).length}];
  });
}


// Probation-only findings count documented reasons, never a rating or a note
// without an explicit decision-use field. The filter only suppresses repeats
// already linked to an interview finding; it does not change the count.
export function probationReasonPatterns(data, comparisons = [], {
  cohortKey = person => person.role,
  otherForCase = person => person.probation.other ?? [],
} = {}) {
  const criteria = new Map(data.criteria.filter(skill => !skill.legacyValue).map(skill => [skill.id,skill]));
  const failed = data.cases.filter(person => person.probation?.outcome === 'Failed probation');
  const coveredIds = new Set(comparisons.map(item => item.skillId).filter(Boolean));
  const groups = new Map();
  function add(person, skill, title, evidence, ref) {
    title = title?.trim();
    if (!title || !evidence?.trim() || (skill && coveredIds.has(skill.id))) return;
    const scope = skill?.companyValue ? 'Core behaviour' : person.role;
    const cohort = skill?.companyValue ? null : cohortKey(person);
    const id = JSON.stringify(skill ? ['skill',skill.id,cohort] : ['other',cohort,normaliseSkill(title)]);
    if (!groups.has(id)) groups.set(id,{id,scope,title,skillId:skill?.id,cohort,rows:new Map()});
    const group = groups.get(id);
    if (!group.rows.has(person.id)) group.rows.set(person.id,{person,evidence,ref,
      rating:skill ? interviewSkillRating(assessmentAt(data,skill,person)) : null});
  }
  for (const person of failed) {
    for (const observation of person.probation.observations ?? []) {
      const skill = criteria.get(observation.criterion);
      if (!skill || observation.scorecard !== skill.scorecard || observation.signal !== 'Development' ||
          outcomeEvidence(data,{candidate:person},observation)?.status !== 'cited') continue;
      const source = data.sources?.[observation.ref];
      if (source?.kind !== 'Probation review' || source.caseId !== person.id) continue;
      add(person,skill,topicFor(skill).title,source.text,observation.ref);
    }
    for (const item of otherForCase(person)) {
      if (item.use !== 'cited' || isHistoricalGap(person,item.skill)) continue;
      // Structured observations are already the source for mapped skills.
      const mapped = [...criteria.values()].some(skill => skill.role === person.role &&
        [skill.title,topicFor(skill).title].some(title => normaliseSkill(title) === normaliseSkill(item.skill)));
      const compared = comparisons.some(comparison => comparison.scope === person.role &&
        normaliseSkill(comparison.title) === normaliseSkill(item.skill) &&
        comparison.rows?.some(row => cohortKey(row.person) === cohortKey(person)));
      if (!mapped && !compared) add(person,null,item.skill,item.evidence,null);
    }
  }
  return [...groups.values()].filter(group => group.rows.size >= 2).map(group => ({
    ...group,rows:[...group.rows.values()],
    total:failed.filter(person => group.cohort === null || cohortKey(person) === group.cohort).length,
  })).sort((a,b) => b.rows.length - a.rows.length || a.title.localeCompare(b.title));
}
