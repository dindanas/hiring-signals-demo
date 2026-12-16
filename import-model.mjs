import { assessmentReviewFlags, normaliseSkill } from './comparison.mjs';
import { followThrough, interviewSkillRating } from './core.mjs';

export const columns = {
  Requirements:['role_id','role_version','role_name','skill_id','skill_name','expected_at_hire','expectation'],
  Plans:['plan_id','role_id','role_version','complete'],
  Questions:['plan_id','question_id','stage','scorecard_version','skill_id','question'],
  Hires:['hire_id','plan_id','probation_date','probation_outcome','probation_ref'],
  Interview:['hire_id','question_id','skill_id','result','evidence','source_ref'],
  Probation:['hire_id','skill_id','other_skill','observation','decision_use','independent','evidence','source_ref']
};
const key=(...items)=>JSON.stringify(items);
const joinId=(...items)=>items.map(encodeURIComponent).join('~');
const bool=new Set(['yes','no']);
const ratings={
  met:['Yes','Assessed','Met the bar'],
  partly_met:['Yes','Assessed','Partly met'],
  below_standard:['Yes','Assessed','Did not meet'],
  tested_no_score:['Yes','Assessed','Unknown'],
  started_not_assessed:['Yes','Not assessed','Unknown'],
  not_tested:['No','Not assessed','Unknown'],
  unknown:['Unknown','Unknown','Unknown']
};
const outcomes={pass:'Strong pass',pass_with_development:'Pass with development areas',fail:'Failed probation'};
const signals={strength:'Observed',gap:'Development',working_conditions:'Working conditions'};
const uses={cited:'cited',coaching_only:'coaching-only',excluded:'working-conditions'};

export function prepareImport(workbook,{allowEmptyHires=false,behaviourQuestions=false}={}){
  const errors=[], warnings=[];
  const data={criteria:[],cases:[],assessments:[],sources:Object.create(null),hiringInventories:Object.create(null)};
  const issue=(row,text)=>errors.push(row.sheet+' row '+row.line+': '+text);
  const rows={};
  let explicitProbation=false;
  for(const [sheet,fields] of Object.entries(columns)){
    const lines=workbook[sheet]??[];
    const first=lines.findIndex(r=>r.values.some(v=>String(v??'').trim()));
    const header=lines[first]?.values.map(v=>String(v??'').trim())??[];
    const optional=sheet==='Requirements'?['probation_target','linked_skill_id']:sheet==='Probation'?['probation_result','comments','decision_rationale']:[];
    if(sheet==='Probation')explicitProbation=header.includes('probation_result');
    const required=sheet==='Probation'&&explicitProbation?['hire_id','skill_id']:fields;
    const absent=required.filter(field=>!header.includes(field));
    const repeated=[...fields,...optional].filter(field=>header.indexOf(field)!==header.lastIndexOf(field));
    if(absent.length||repeated.length){
      if(absent.length)errors.push(sheet+' is missing '+absent.join(', ')+' '+(absent.length===1?'column.':'columns.'));
      if(repeated.length)errors.push(sheet+' repeats '+repeated.join(', ')+' '+(repeated.length===1?'column.':'columns.'));
      rows[sheet]=[];continue;
    }
    const readFields=[...fields,...optional.filter(field=>header.includes(field))];
    if(sheet==='Interview' && header.includes('record_type')){
      if(header.indexOf('record_type')!==header.lastIndexOf('record_type'))errors.push('Interview: use one record_type column.');
      readFields.push('record_type');
    }
    rows[sheet]=lines.slice(first+1).filter(r=>r.values.some(v=>String(v??'').trim())).map(row=>({
      sheet,line:row.line,...Object.fromEntries(readFields.map(field=>[field,String(row.values[header.indexOf(field)]??'').trim()]))
    }));
  }
  if(errors.length)return {errors,warnings};
  const get=(map,id,row,why)=>{ if(!map.has(id))issue(row,why); return map.get(id); };
  const id=(r,n)=>(/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,79}$/.test(r[n])||(issue(r,n+' must use letters, numbers, dots, underscores or hyphens.'),false));
  const distinct=(map,k,r)=>{if(map.has(k)){issue(r,'duplicate record for these IDs.');return false;}map.set(k,r);return true;};
  const has=(map,k)=>Object.hasOwn(map,k);
  const requiredText=(r,n)=>{if(!r[n]||r[n].length>1600)issue(r,n+' must contain between 1 and 1,600 characters.');};
  const option=(r,n,allowed)=>{if(!allowed(r[n]))issue(r,n+' has an invalid value. See the template.');};
  const source=(ref,kind,title,body,caseId=null)=>{data.sources[ref]={id:ref,kind,title,text:body,caseId};return ref;};
  const evidence=(r)=>r.evidence+(r.source_ref?'\nReference: '+r.source_ref:'');
  const roles=new Map(), plans=new Map(), hires=new Map(), maps=new Map(), answerKeys=new Map(), obsKeys=new Map();
  for(const r of rows.Requirements){
    for(const n of ['role_id','role_version','skill_id'])id(r,n);
    for(const n of ['role_name','skill_name','expectation'])requiredText(r,n);
    option(r,'expected_at_hire',v=>bool.has(v));
    if(r.linked_skill_id)id(r,'linked_skill_id');
    if(r.probation_target)option(r,'probation_target',v=>bool.has(v));
    const k=key(r.role_id,r.role_version);
    if(!roles.has(k))roles.set(k,{...r,skills:new Map(),labels:new Set(),ref:joinId('role',r.role_id,r.role_version)});
    const role=roles.get(k);
    if(role.role_name!==r.role_name)issue(r,'the same role version has different names.');
    const label=normaliseSkill(r.skill_name);
    if(role.labels.has(label))issue(r,'skill names must be distinct within a role version.');
    role.labels.add(label);distinct(role.skills,r.skill_id,r);
  }
  for(const role of roles.values()) source(role.ref,'Role definition',role.role_name,[...role.skills.values()].map(s=>s.skill_name+': '+s.expectation).join('\n'));
  for(const r of rows.Plans){
    for(const n of ['plan_id','role_id','role_version'])id(r,n);
    option(r,'complete',v=>bool.has(v));
    r.role=get(roles,key(r.role_id,r.role_version),r,'unknown role or role version.');
    r.criteria=new Map();r.skills=new Map();r.questions=new Map();r.ref=joinId('plan',r.plan_id);
    distinct(plans,r.plan_id,r);
  }
  for(const r of rows.Questions){
    for(const n of ['plan_id','question_id','scorecard_version','skill_id'])id(r,n);
    for(const n of ['stage','question'])requiredText(r,n);
    const p=get(plans,r.plan_id,r,'unknown interview plan.');
    if(!p?.role)continue;
    r.skill=get(p.role.skills,r.skill_id,r,'skill is not on this role version.');
    if(!r.skill)continue;
    if(!distinct(maps,key(r.plan_id,r.question_id,r.skill_id),r))continue;
    const shared=p.questions.get(r.question_id);
    if(shared && (shared.question!==r.question || shared.stage!==r.stage || shared.scorecard_version!==r.scorecard_version))
      issue(r,'a question mapped to multiple skills must keep the same wording, stage and version.');
    p.questions.set(r.question_id,r);
    if(!p.skills.has(r.skill_id))p.skills.set(r.skill_id,[]);
    p.skills.get(r.skill_id).push(r);
  }
  for(const p of plans.values()){
    if(!p.role)continue;
    source(p.ref,'Scorecard','Interview plan '+p.plan_id,[...p.questions.values()].map(r=>r.stage+': '+r.question).join('\n')||'No questions documented on this plan.');
    for(const skill of p.role.skills.values()){
      const skillId=skill.skill_id;
      const questions=p.skills.get(skillId)??[];
      const standard=questions.map(q=>q.stage+': '+q.question).join('\n');
      const criterion={id:joinId('skill',p.plan_id,skillId),title:skill.skill_name,scope:p.role.role_name,role:p.role.role_name,
        stage:'Overall skill assessment',bar:p.plan_id,scorecard:p.ref,standard,requirement:skill.expectation,
        importSkillId:skillId,importExpectedAtHire:skill.expected_at_hire==='yes',probationTarget:skill.probation_target==='yes'?true:skill.probation_target==='no'?false:undefined};
      p.criteria.set(skillId,criterion);
      data.criteria.push(criterion);
    }
    data.hiringInventories[p.plan_id]={role:p.role.role_name,complete:p.complete==='yes',roleRef:p.role.ref,scorecardRef:p.ref,
      requirements:[...p.role.skills.values()].filter(s=>s.expected_at_hire==='yes').map(s=>s.skill_name),
      covered:[...p.skills.values()].map(items=>items[0].skill.skill_name)};
  }
  for(const r of rows.Hires){
    for(const n of ['hire_id','plan_id'])id(r,n);
    option(r,'probation_outcome',v=>has(outcomes,v));
    const date=new Date(r.probation_date);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(r.probation_date)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==r.probation_date)
      issue(r,'probation_date must be YYYY-MM-DD entered as text.');
    const p=get(plans,r.plan_id,r,'unknown interview plan.');
    if(!p?.role||!distinct(hires,r.hire_id,r))continue;
    r.plan=p;r.answers=[];r.skillResults=new Map();r.observations=[];r.explicitProbation=explicitProbation;
    r.person={id:r.hire_id,name:r.hire_id,role:p.role.role_name,roleRef:p.role.ref,hiringInventory:p.plan_id,
      stages:Object.create(null),conditions:null,extra:[],probation:{outcome:outcomes[r.probation_outcome],completedAt:r.probation_date,observations:[],other:[]}};
    data.cases.push(r.person);
    // Membership is confirmed by the assigned plan, not inferred from a missing response.
    r.person.stages['Imported plan']={attended:true,assignments:[{scorecard:p.ref}]};
    for(const m of p.criteria.values()){
      const stage=(r.person.stages[m.stage]??={attended:true,assignments:[],ref:null});
      stage.assignments.push({criterion:m.id,scorecard:m.scorecard});
    }
  }
  for(const r of rows.Interview){
    const h=get(hires,r.hire_id,r,'unknown hire.');
    const overall=r.record_type==='overall_skill';
    if(overall && !r.result)r.result='unknown';
    if(r.record_type && !['overall_skill','question'].includes(r.record_type)){
      issue(r,'record_type must be overall_skill or question.');continue;
    }
    if((overall && r.question_id) || (!overall && !r.question_id)){
      issue(r,overall?'an overall skill rating must have an empty question_id.':'enter question_id for a question, or mark record_type as overall_skill.');continue;
    }
    option(r,'result',v=>has(ratings,v));
    if(r.evidence.length>1600||r.source_ref.length>300)issue(r,'evidence or source reference is too long.');
    if(!h)continue;
    const criterion=get(h.plan.criteria,r.skill_id,r,'skill is not on this hire’s role version.');
    if(!criterion||!has(ratings,r.result)||!distinct(answerKeys,key(r.hire_id,r.question_id,r.skill_id),r))continue;
    if(r.question_id){
      const question=get(maps,key(h.plan_id,r.question_id,r.skill_id),r,'question and skill do not match this hire’s plan.');
      if(!question)continue;
      r.question=question;
      h.answers.push(r);
      // A core behaviour has one assigned screening question. Role questions are evidence only.
      if(!behaviourQuestions)continue;
    }else if(behaviourQuestions){
      issue(r,'use the question ID for a core behaviour interview record.');continue;
    }
    h.skillResults.set(r.skill_id,r);
  }
  for(const h of hires.values()){
    for(const [skillId,criterion] of h.plan.criteria){
      const questions=h.plan.skills.get(skillId)??[];
      const answers=questions.map(q=>answerKeys.get(key(h.hire_id,q.question_id,skillId)));
      let result=h.skillResults.get(skillId);
      const tested=answers.some(a=>a&&!['unknown','not_tested'].includes(a.result));
      const allSkipped=h.plan.complete==='yes' && answers.length>0 && answers.every(a=>a?.result==='not_tested');
      if(result?.result==='not_tested' && tested){
        issue(result,'skill marked not tested but a linked question was tested.');continue;
      }
      if(!result || result.result==='unknown'){
        if(!allSkipped)continue;
        // Only a complete inventory of explicitly skipped questions establishes an omission.
        result={result:'not_tested',evidence:answers.map(a=>a.question.question+' — '+evidence(a)).join('\n')};
        h.skillResults.set(skillId,result);
      }
      const [asked,assessed,bar]=ratings[result.result];
      const ref=source(joinId('interview',h.hire_id,skillId),'Interview notes',
        criterion.title,evidence(result)||'Recorded result: '+result.result,h.hire_id);
      data.assessments.push({caseId:h.hire_id,criterion:criterion.id,stage:criterion.stage,scorecard:criterion.scorecard,
        asked,assessed,bar,quality:result.evidence?'Specific':'Unknown',panel:'Unknown',ref});
    }
  }
  for(const r of rows.Probation){
    const h=get(hires,r.hire_id,r,'unknown hire.');
    r.probation_result=(r.probation_result??'').toLowerCase();
    if(r.comments!==undefined)r.evidence=r.comments||r.evidence;
    r.decision_use ||= 'unknown';
    const result=r.probation_result;
    if(explicitProbation){
      if(!['','yes','no','partially'].includes(result))issue(r,'probation_result must be Yes, No or Partially.');
      if(result&&!r.skill_id)issue(r,'a probation result needs a skill_id from Setup.');
      if(r.evidence.length>1600)issue(r,'comments must be 1,600 characters or fewer.');
    }else requiredText(r,'evidence');
    if(r.decision_rationale?.length>1600)issue(r,'decision_rationale must be 1,600 characters or fewer.');
    if(r.observation||!explicitProbation)option(r,'observation',v=>has(signals,v));
    option(r,'decision_use',v=>v==='unknown'||has(uses,v));
    option(r,'independent',v=>v===''||bool.has(v));
    if(r.source_ref.length>300)issue(r,'source reference is too long.');
    if(!h)continue;
    if(Boolean(r.skill_id)===Boolean(r.other_skill)){issue(r,'fill either skill_id or other_skill, not both.');continue;}
    const skill=r.skill_id?get(h.plan.role.skills,r.skill_id,r,'skill is not on this role version. Use other_skill for a new finding.'):null;
    if(r.skill_id&&!skill)continue;
    if(result&&skill?.probation_target!=='yes'){
      issue(r,skill?.probation_target==='no'?'this skill is not a probation target. Remove its rating or check Setup.':'set this skill as a probation target in Setup before importing its rating.');
    }
    if(!skill && h.plan.role.labels.has(normaliseSkill(r.other_skill))){issue(r,'this skill already exists; use its skill_id.');continue;}
    if(!distinct(obsKeys,key(r.hire_id,r.skill_id||normaliseSkill(r.other_skill)),r))continue;
    const ratingSignals={yes:'Observed',no:'Development',partially:'Partially met'};
    const ratingLabels={yes:'Yes',no:'No',partially:'Partially'};
    const signal=ratingSignals[result]??signals[r.observation];
    if(!r.observation&&['Yes','No'].includes(ratingLabels[result]))r.observation=result==='yes'?'strength':'gap';
    r.skill=skill;h.observations.push(r);
    const criterion=h.plan.criteria.get(r.skill_id);
    if(criterion&&signal){
      const body=evidence(r)||('Probation result: '+ratingLabels[result]+'.');
      const ref=source(joinId('probation',r.hire_id,r.skill_id),'Probation review',skill.skill_name,body,r.hire_id);
      const observation={criterion:criterion.id,scorecard:criterion.scorecard,signal,ref,note:r.evidence,
        probationResult:result||undefined,explicitProbation,independent:r.independent==='yes'};
      if(has(uses,r.decision_use))observation.decision={status:uses[r.decision_use],ref:source(
        joinId('decision',r.hire_id,r.skill_id),'Probation decision',skill.skill_name,r.decision_rationale||body,r.hire_id)};
      h.person.probation.observations.push(observation);
    }
    if(!h.plan.skills.has(r.skill_id) && !h.skillResults.has(r.skill_id) && r.observation==='gap' && r.decision_use==='cited' && (!skill||skill.expected_at_hire==='yes')){
      h.person.probation.other.push({skill:skill?.skill_name??r.other_skill,use:'cited',evidence:evidence(r)});
    }
  }
  if(!hires.size&&!allowEmptyHires)errors.push('Hires: add at least one completed probation.');
  if(errors.length)return {errors,warnings};
  let incomplete=0;
  for(const p of new Set([...hires.values()].map(h=>h.plan)))if(p.complete!=='yes')incomplete++;
  for(const h of hires.values())for(const skillId of h.plan.skills.keys()){
    const result=h.skillResults.get(skillId)?.result;
    if(!behaviourQuestions && (!result || result==='unknown' || result==='tested_no_score' || result==='started_not_assessed')){
      const skill=h.plan.role.skills.get(skillId)?.skill_name??skillId;
      if(result==='started_not_assessed'){
        warnings.push(h.hire_id+' started the assessment for '+skill+' but was not assessed.');
        continue;
      }
      warnings.push(h.hire_id+' has no overall interview rating for '+skill+'.'+
        (h.answers.some(answer=>answer.skill_id===skillId)?' The question results are available.':''));
    }
  }
  if(incomplete)warnings.push(incomplete+(incomplete===1?' interview plan is incomplete. Missing questions':' interview plans are incomplete. Missing questions')+' on those plans aren’t treated as confirmed gaps.');
  const flags=assessmentReviewFlags(data).filter(flag=>flag.kind!=='missed'||!flag.skillId||
    data.criteria.find(skill=>skill.id===flag.skillId)?.importExpectedAtHire);
  return {errors,warnings,data,flags,plans:[...plans.values()],hires:[...hires.values()],roleCount:new Set([...hires.values()].map(h=>h.plan.role_id)).size};
}

export function evidenceRows(model,flag){
  const skill=model.data.criteria.find(item=>item.id===flag.skillId);
  if(!skill)return model.hires.filter(hire=>flag.eligibleCaseIds?.includes(hire.hire_id)).map(hire=>{
    const requirement=[...hire.plan.role.skills.values()].find(s=>normaliseSkill(s.skill_name)===normaliseSkill(flag.title));
    const overall=hire.skillResults.get(requirement?.skill_id);
    const status=ratings[overall?.result];
    return {hire,skillId:requirement?.skill_id,matches:flag.rows.some(row=>row.person.id===hire.hire_id),
      rating:requirement?interviewSkillRating({asked:status?.[0],assessed:status?.[1],bar:status?.[2]}):'No mapped interview question',
      interview:overall?.evidence,
      probation:hire.observations.find(row=>normaliseSkill(row.skill?.skill_name??row.other_skill)===normaliseSkill(flag.title))};
  });
  const hires=new Map(model.hires.map(h=>[h.hire_id,h]));
  return followThrough(model.data,skill).map(row=>{
    const hire=hires.get(row.candidate.id);
    return {hire,skillId:skill.importSkillId,rating:interviewSkillRating(row.assessment),
      matches:flag.rows.some(match=>match.person.id===hire.hire_id),
      interview:model.data.sources[row.assessment.ref]?.text,
      probation:hire.observations.find(r=>r.skill_id===skill.importSkillId)};
  });
}
