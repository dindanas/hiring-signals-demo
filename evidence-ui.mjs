import {interviewRatingBreakdown,matchesPatternRating} from './comparison.mjs';

const escape = value => String(value ?? '').replace(/[<>&"']/g, char =>
  ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;', "'":'&#39;' })[char]);

export function scorecardButton(action, value) {
  if (!value) return '';
  return '<button class="outline-btn case-scorecard-trigger" type="button" data-action="' + action +
    '" data-value="' + escape(value) + '" aria-haspopup="dialog">Interview scorecard <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="4.25" y="5" width="9.5" height="8.5" rx="1"/><path d="M2.25 10V3.5a1 1 0 0 1 1-1h7m-6 4.75h9.5"/></svg></button>';
}

export function showScorecard(content, trigger) {
  const dialog = document.querySelector('#scorecard-dialog');
  dialog.querySelector('#scorecard-body').innerHTML = content;
  dialog.addEventListener('close', () => trigger.focus({preventScroll:true}), {once:true});
  dialog.showModal();
}

const categories = {role:'Role skill', core:'Core behaviour', other:'Other'};

function gapMarker(category) {
  return '<span class="gap-marker gap-marker--' + category + '" aria-hidden="true"></span>';
}

export function gapLegend() {
  return '<ul class="gap-legend" aria-label="Probation gap categories">' +
    Object.entries(categories).map(([type,label]) => '<li>' + gapMarker(type) + escape(label) + '</li>').join('') + '</ul>';
}

export function gapLine(kind, gaps) {
  if (!gaps.length && kind === 'additional') return '';
  const label = kind === 'cited' ? 'Noted in the decision' : 'Other gaps recorded';
  return '<p class="failed-gap-line" data-gap-group="' + kind + '"><strong>' + label + ':</strong> ' +
    (gaps.map(({name,category}) => '<span class="gap-name" role="group" tabindex="0" data-gap-category="' +
      category + '" data-gap-label="' + categories[category] + '" aria-label="' +
      escape(name + ', ' + categories[category]) + '">' + gapMarker(category) + escape(name) + '</span>').join(' · ') || 'None recorded') + '</p>';
}

export function interviewRatingsLine(breakdown) {
  return breakdown ? '<p class="pattern-interview-ratings"><strong>Interview ratings:</strong> ' + escape(breakdown) + '</p>' : '';
}

export function evidenceSuggestion(signal) {
  return signal ? '<p class="evidence-suggestion">' + escape(signal) + '</p>' : '';
}

export function patternEvidenceSummary({kind, count, subject = 'skill', rows, matchRatings, signal, fallback}) {
  const rated = ['false-confidence','too-strict'].includes(kind);
  const comparable = rated ? rows.filter(row => matchesPatternRating(kind,row.rating)) : [];
  const paired = comparable.filter(row => ['Yes','No','Partially'].includes(row.result));
  const missing = comparable.length - paired.length;
  const cohortRatings = paired.map(row => row.rating);
  let finding;
  if (!rated) finding = fallback;
  else if (paired.length < count) finding = count + ' matching cases. A comparable total is unavailable.';
  else if (kind === 'false-confidence') {
    finding = count + ' of ' + paired.length + ' hires who met interview expectations for this ' + subject +
      ' didn’t meet them during probation.';
  } else {
    const partial = cohortRatings.includes('Partially met');
    const missed = cohortRatings.includes('Didn’t meet');
    const contrast = partial && missed ? 'didn’t meet or only partially met' : partial ? 'only partially met' : 'didn’t meet';
    finding = count + ' of ' + paired.length + ' hires who ' + contrast + ' interview expectations for this ' +
      subject + ' met them during probation.';
  }
  const split = new Set(matchRatings).size > 1 ? interviewRatingsLine(interviewRatingBreakdown(matchRatings)) : '';
  const note = missing ? '<p class="row-meta">' + missing + (missing === 1 ? ' completed probation review didn’t' :
    ' completed probation reviews didn’t') + ' record a result for this ' + subject + ' and ' +
    (missing === 1 ? 'isn’t' : 'aren’t') + ' included in the comparison.</p>' : '';
  return '<p class="evidence-finding">' + escape(finding) + '</p>' + evidenceSuggestion(signal) + split + note;
}

export const caseSortColumns = {
  outcome: {label:'Overall probation outcome',short:'Outcome',ends:['Failed first','Strong pass first']},
  interview: {label:'Interview rating',short:'Interview',ends:['Lowest first','Highest first']},
  probation: {label:'Met expectations during probation?',short:'Probation',ends:['No first','Yes first']}
};

export const caseTableColumns = [['hire','Hire'],
  ...Object.entries(caseSortColumns).map(([key,{label}])=>[key,label]),['evidence','Evidence']];

const caseSortRanks = {
  outcome:['Failed probation','Pass with development areas','Strong pass'],
  interview:['Didn’t meet','Partially met','Met'],
  probation:['No','Partially','Yes']
};

export function compareCaseRatings(key,left,right,direction) {
  const ranks = caseSortRanks[key];
  const a = ranks.indexOf(left), b = ranks.indexOf(right);
  return a < 0 || b < 0 ? Number(a < 0) - Number(b < 0) : (a - b) * direction;
}

export function caseColumnGroup() {
  return '<colgroup>' + caseTableColumns.map(([key])=>'<col class="case-col-' + key + '">').join('') + '</colgroup>';
}

export function caseSortButtonText(label,indicator) {
  const lastWord = label.lastIndexOf(' ') + 1;
  return escape(label.slice(0,lastWord)) + '<span class="case-sort-tail">' + escape(label.slice(lastWord)) +
    ' <span class="case-sort-arrow" aria-hidden="true">' + indicator + '</span></span>';
}

const coverageStates = {
  'not-asked':'not asked',
  'unrated':'asked but no rating',
  'missing':'no interview record',
  'unclear':'rating and question status unclear',
  'unmapped':'no question mapped',
  'unconfirmed':'question mapping unconfirmed'
};

export function assessmentCounts(states) {
  const counts = Map.groupBy(states,state=>state);
  return {
    total:states.length,
    rated:counts.get('rated')?.length??0,
    gaps:Object.entries(coverageStates).flatMap(([key,label])=>counts.has(key)?[counts.get(key).length+' '+label]:[])
  };
}

export function assessmentStatus(state) {
  const label=coverageStates[state];
  return label ? label[0].toUpperCase()+label.slice(1) : '';
}

export function coverageTable(groups,{kind,onlyGaps}) {
  const headings=['Skill or behaviour','Assessed in','Recorded ratings','Coverage gaps','Assessment'];
  const bodies=groups.map(({label,rows})=>{
    const visible=onlyGaps?rows.filter(row=>row.counts.gaps.length):rows;
    if(!visible.length)return '';
    return '<tbody>'+(label?'<tr class="group-row"><th scope="rowgroup" colspan="5">'+escape(label)+'</th></tr>':'')+
      visible.map(({id,name,assessedIn,counts,action})=>'<tr data-criterion="'+escape(id)+'"><th scope="row">'+escape(name)+'</th>'+
        '<td class="coverage-assessed"><span class="mobile-label">Assessed in</span>'+escape(assessedIn)+'</td>'+
        '<td class="coverage-ratings"><span class="mobile-label">Recorded ratings</span>'+
        (counts.total?counts.rated+' of '+counts.total:'No eligible interviews')+'</td>'+
        '<td class="coverage-missing"><span class="mobile-label">Coverage gaps</span>'+
        (counts.gaps.length?'<ul class="coverage-issues">'+counts.gaps.map(gap=>'<li>'+escape(gap)+'</li>').join('')+'</ul>':
          counts.total?'All eligible interviews rated':'—')+'</td><td class="row-end">'+action+'</td></tr>').join('')+'</tbody>';
  }).join('');
  return '<div class="coverage-toolbar"><div class="case-lenses" role="group" aria-label="Coverage category">'+
    [['core','Core behaviours'],['role','Role skills']].map(([value,label])=>'<button type="button" class="outline-btn" data-coverage-tab="'+value+
      '" aria-pressed="'+(kind===value)+'">'+label+'</button>').join('')+'</div>'+
    '<label class="check-line"><input type="checkbox" data-coverage-gaps'+(onlyGaps?' checked':'')+'> Only show coverage gaps</label></div>'+
    '<p class="row-meta coverage-population">Recorded ratings are counted across eligible interviews for each assessment.</p>'+
    (bodies?'<div class="table-wrap coverage-table"><table aria-label="Assessment coverage"><thead><tr>'+
      headings.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead>'+bodies+'</table></div>':
      '<p class="coverage-empty">'+(onlyGaps?'No coverage gaps in this view.':'No assessments in this view.')+'</p>');
}

export function assessmentTabs(active, editing) {
  return '<div class="case-lenses assessment-tabs" role="group" aria-label="Assessment view">'+
    [['interview','Interview records'],['probation','Probation comparison']].map(([view,label])=>
      '<button type="button" class="outline-btn" data-assessment-tab="'+view+'" aria-pressed="'+(active===view)+'"'+(editing?' disabled':'')+
      '>'+label+'</button>').join('')+'</div>';
}
