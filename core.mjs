const coverageKeys = ['asked', 'assessed', 'quality', 'panel'];

export const statusLabels = {
  asked: 'Question asked', assessed: 'Assessment recorded', quality: 'Evidence quality',
  bar: 'Met the bar', panel: 'Panel use', disposition: 'Panel disposition'
};

const unknown = issue => ({
  asked:'Unknown', assessed:'Unknown', quality:'Unknown', bar:'Unknown',
  panel:'Unknown', disposition:'Unknown', ref:null, issue
});

export function assignedStage(criterion, candidate) {
  const stage = candidate.stages[criterion.stage];
  if (stage?.attended && stage.assignments.some(item =>
    item.criterion === criterion.id && item.scorecard === criterion.scorecard)) return stage;
  return null;
}

export function assessmentAt(fixtures, criterion, candidate) {
  if (!assignedStage(criterion, candidate)) return unknown('No matching assignment at the designated stage.');
  const records = fixtures.assessments.filter(item =>
    item.caseId === candidate.id && item.criterion === criterion.id &&
    item.stage === criterion.stage && item.scorecard === criterion.scorecard
  );
  if (records.length !== 1) return unknown(records.length ?
    'Multiple assessment records match the assigned scorecard.' : 'Stage attended. No assessment record is linked to this assignment.');
  return { bar:'Unknown', disposition:'Unknown', ...records[0], note:fixtures.sources?.[records[0].ref]?.text };
}

export function cohort(fixtures, criterion, completed = false) {
  return fixtures.cases.filter(candidate =>
    (!criterion.role || candidate.role === criterion.role) &&
    ((completed && criterion.companyValue) || assignedStage(criterion, candidate)) && (!completed || candidate.probation)
  );
}

export function interviewSkillRating(assessment) {
  if (assessment.asked === 'No' && assessment.assessed !== 'Assessed') return 'Not asked';
  if (assessment.assessed !== 'Assessed' || assessment.overallSkillRatingRecorded === false) return 'No score recorded';
  return {'Met the bar':'Met','Partly met':'Partially met','Did not meet':'Didn’t meet'}[assessment.bar] ?? 'No score recorded';
}

export function coverage(fixtures, criterion) {
  const cases = cohort(fixtures, criterion);
  const summaries = Object.fromEntries(coverageKeys.map(key => [key, {}]));
  const breakdown = { assessed:0, skipped:0, explicitlyUnassessed:0, unclear:0 };
  for (const candidate of cases) {
    const assessment = assessmentAt(fixtures, criterion, candidate);
    if (assessment.assessed === 'Assessed') breakdown.assessed++;
    else if (assessment.asked === 'No') breakdown.skipped++;
    else if (assessment.assessed === 'Not assessed') breakdown.explicitlyUnassessed++;
    else breakdown.unclear++;
    for (const key of coverageKeys) {
      const value = assessment[key];
      summaries[key][value] = (summaries[key][value] ?? 0) + 1;
    }
  }
  return { criterion, cases, summaries, breakdown };
}

export function caseRows(fixtures, criterion, completed = false) {
  return cohort(fixtures, criterion, completed).map(candidate => ({
    candidate,
    stage:assignedStage(criterion, candidate),
    assessment:assessmentAt(fixtures, criterion, candidate),
    observations:(candidate.probation?.observations ?? [])
      .filter(item => item.criterion === criterion.id && item.scorecard === criterion.scorecard)
      .sort((a, b) => a.ref.localeCompare(b.ref))
  }));
}

export function followThrough(fixtures, criterion) {
  return caseRows(fixtures, criterion, true);
}

export function observationLabels(observations) {
  const labels = {
    Observed:'Observed',
    Development:'Development recorded',
    'Partially met':'Partially met expectations',
    'Working conditions':'Working conditions recorded',
    'Not recorded':'No observation recorded'
  };
  return observations.length ? unique(observations.map(item => labels[item.signal])) :
    ['No observation for this version'];
}

export function reviewLeads(fixtures, criterion) {
  return followThrough(fixtures, criterion).filter(({ assessment, observations }) =>
    observations.some(observation => observation.signal === 'Development') &&
    (assessment.assessed !== 'Assessed' || ['Limited','Unknown'].includes(assessment.quality) ||
      ['Didn’t meet','Partially met'].includes(interviewSkillRating(assessment)) || assessment.disposition === 'Risk not discussed')
  );
}

export function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

export function comparisonOptions(fixtures) {
  const roles = fixtures.criteria.filter(item => item.role);
  const combined = unique(roles.flatMap(item => cohort(fixtures, item, true).map(candidate => candidate.id)));
  return [
    { id:'roles', label:'Role-specific criteria', count:combined.length },
    ...fixtures.criteria.filter(item => !item.role && !item.retired).map(item => ({
      id:item.id, label:item.scope + ' · ' + item.bar, count:cohort(fixtures, item, true).length
    }))
  ];
}

export function caseEvidence(criterion, { candidate, stage, assessment, observations }) {
  return {
    caseId:candidate.id, stage:criterion.stage, scorecard:criterion.scorecard,
    supporting:unique([assessment.ref, ...observations.filter(item => item.signal === 'Development').map(item => item.ref),
      ...observations.filter(item => item.decision?.status === 'cited').map(item => item.decision.ref)]),
    qualifying:unique([
      ...observations.filter(item => item.signal !== 'Development').map(item => item.ref),
      ...observations.filter(item => item.decision && item.decision.status !== 'cited').map(item => item.decision.ref),
      criterion.role && candidate.conditions, ...(candidate.scopedExtras ?? []).filter(item =>
        item.criterion === criterion.id && item.stage === criterion.stage && item.scorecard === criterion.scorecard
      ).map(item => item.ref)
    ]),
    background:unique([stage?.ref, criterion.scorecard, criterion.role && candidate.roleRef])
  };
}

