export function interviewFinding(assessment) {
  return assessment.summary ?? assessment.note ?? (
    assessment.assessed === 'Assessed' ? 'An assessment record exists for this version. See the source for details.' :
    assessment.assessed === 'Not assessed' ? 'Explicitly marked unassessed.' : 'No clear assessment record at the assigned stage.'
  );
}

export function coverageGap(assessment) {
  if (assessment.assessed === 'Assessed') return null;
  if (assessment.asked === 'No') return ['Skipped',interviewFinding(assessment)];
  if (assessment.assessed === 'Not assessed') return [
    assessment.asked === 'Yes' ? 'Started, not assessed' : 'Explicitly unassessed',interviewFinding(assessment)
  ];
  return [assessment.asked === 'Yes' ? 'Asked, result missing' : assessment.ref ? 'No values entry' : 'Missing interview record', interviewFinding(assessment)];
}

export function probationFindings({ candidate, observations }) {
  const findings = observations.filter(item => item.signal !== 'Working conditions' || !item.context || item.reviewSummary)
    .map(item => item.reviewSummary ?? item.note ?? (item.signal === 'Not recorded' ?
      'No observation was recorded for this skill.' : 'An observation is available in the probation source.'));
  return {
    finding:findings.join(' ') || (candidate.probation ?
      'No probation finding for this skill.' : 'No completed probation review.'),
    context:observations.filter(item => item.signal === 'Working conditions')
      .map(item => item.context ?? item.note ?? 'Working conditions are documented in the source.').join(' ')
  };
}

export function suggestedReasons(assessment) {
  const reasons = [];
  if (assessment.assessed === 'Unknown') reasons.push('no clear assessment record');
  if (assessment.assessed === 'Not assessed') reasons.push('explicitly unassessed');
  if (assessment.quality === 'Limited' || (assessment.assessed === 'Assessed' && assessment.quality === 'Unknown')) reasons.push('limited or unclear interview evidence');
  if (assessment.bar === 'Did not meet') reasons.push('below the recorded bar');
  if (assessment.disposition === 'Risk not discussed') reasons.push('risk not discussed');
  return reasons;
}

