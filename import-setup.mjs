import { columns, prepareImport } from './import-model.mjs';
import { companyValueSummary, historicalHandoverName, historicalBdrDocumentationName, positiveBehaviourPatterns, unaskedBehaviourPatterns } from './comparison.mjs';
import { followThrough, interviewSkillRating } from './core.mjs';

export const setupKey='hiring-signals-interview-setup-v1';
export const caseWorkbookHeaders = {
  Hires:['hire_id','scorecard_id','behaviour_scorecard_id','probation_date','probation_outcome','probation_ref','Fictional hire','Role'],
  Interview:['hire_id','question_id','skill_id','result','record_type','evidence','source_ref','Skill or behaviour'],
  Probation:['hire_id','skill_id','probation_result','comments','other_skill','decision_use','source_ref','Skill or behaviour','observation','independent','decision_rationale']
};
export const caseSheets=Object.keys(caseWorkbookHeaders);
const setupSheets=['Requirements','Plans','Questions'];
const keys=(...parts)=>JSON.stringify(parts);
export const roleKey=role=>keys(role.id,role.version);
export const blankSetup=()=>({roles:[],scorecards:[],behaviourScorecards:[]});
const records=(sheet,rows)=>[columns[sheet],...rows].map((values,i)=>({line:i+1,values}));
export const friendly=text=>String(text).replace(/\bplan_id\b/g,'scorecard_id')
  .replace(/\bPlans\b/g,'Interview Scorecards').replace(/\bplans\b/g,'scorecards').replace(/\bplan\b/g,'scorecard');
export function setupRows(setup) {
  const requirements=records('Requirements',setup.roles.flatMap(role=>role.skills.map(skill=>[
    role.id,role.version,role.name,skill.id,skill.name,skill.expected?'yes':'no',skill.expectation,
    skill.probationTarget===true?'yes':skill.probationTarget===false?'no':'',skill.linkedSkillId??''
  ])));
  requirements[0]={line:1,values:[...columns.Requirements,'probation_target','linked_skill_id']};
  return {
    Requirements:requirements,
    Plans:records('Plans',setup.scorecards.map(card=>[card.id,card.roleId,card.roleVersion,card.complete?'yes':'no'])),
    Questions:records('Questions',setup.scorecards.flatMap(card=>card.questions.map(q=>[
      card.id,q.id,q.stage,q.version??card.id,q.skillId,q.text
    ])))
  };
}
export function validateSetup(setup){
  if(!setup || !Array.isArray(setup.roles) || !Array.isArray(setup.scorecards))return ['Saved setup is not readable.'];
  const hasText=(x)=>typeof x==='string' && x.length>0;
  if(setup.roles.some(r=>!r||![r.id,r.name,r.version].every(hasText)||!Array.isArray(r.skills)||!r.skills.length||
      r.skills.some(s=>!s||![s.id,s.name,s.expectation].every(hasText)||typeof s.expected!=='boolean'||(s.probationTarget!==undefined&&typeof s.probationTarget!=='boolean')))||
    setup.scorecards.some(c=>!c||![c.id,c.roleId,c.roleVersion].every(hasText)||(c.name!==undefined&&!hasText(c.name))||typeof c.complete!=='boolean'||!Array.isArray(c.questions)||
      c.questions.some(q=>!q||![q.id,q.stage,q.skillId,q.text].every(hasText))))
    return ['Every role version needs a skill. Fill in the required setup fields.'];
  if(new Set(setup.roles.map(roleKey)).size!==setup.roles.length)return ['This role version already exists. Save a new version instead.'];
  if(new Set(setup.scorecards.map(c=>c.id)).size!==setup.scorecards.length)return ['This scorecard ID already exists. Save a new scorecard ID instead.'];
  if(setup.scorecards.some(c=>c.complete&&!c.questions.length))return ['Add at least one question before marking a scorecard complete.'];
  const versions=setup.behaviourScorecards??[];
  if(!Array.isArray(versions)||versions.some(v=>!v||!hasText(v.id)||!['all','subset'].includes(v.mode)||
      !Array.isArray(v.behaviours)||!v.behaviours.length||v.behaviours.some(b=>!b||
      ![b.id,b.name,b.expectation,b.questionId,b.stage,b.question].every(hasText))))
    return ['Every core behaviour needs an ID, expectation and interview question.'];
  if(new Set(versions.map(v=>v.id)).size!==versions.length)return ['This Core Behaviour Scorecard ID already exists. Save a new version instead.'];
  const roleSkillIds=new Set(setup.roles.flatMap(r=>r.skills.map(skill=>skill.id)));
  if(versions.some(v=>v.behaviours.some(b=>roleSkillIds.has(b.id))))
    return ['A core behaviour ID must differ from role skill IDs so probation records can match unambiguously.'];
  const empty=Object.fromEntries(caseSheets.map(s=>[s,records(s,[])]));
  const options={allowEmptyHires:true};
  return [...prepareImport({...setupRows(setup),...empty},options).errors.map(friendly),
    ...prepareImport({...setupRows(asCompanySetup(versions)),...empty},options).errors.map(error=>'Core Behaviours: '+friendly(error))];
}
export function appendSetup(setup,{roles=[],scorecards=[],behaviourScorecards=[]}){
  const next={roles:[...setup.roles,...roles],scorecards:[...setup.scorecards,...scorecards],
    behaviourScorecards:[...(setup.behaviourScorecards??[]),...behaviourScorecards]};
  return {next,errors:validateSetup(next)};
}
// A setup created before usage tracking may already appear in an older workbook.
export function setupLocked(setup, kind, item) {
  if (kind === 'roles') return item.used === true ||
    setup.scorecards.some(card => card.roleId === item.id && card.roleVersion === item.version && card.used !== false);
  return item.used !== false;
}

export function changeSetup(setup,kind,item,action,replacement) {
  const identity = kind === 'roles' ? roleKey : obj => obj.id;
  const items = setup[kind] ?? [];
  const current = items.find(row => identity(row) === identity(item));
  const fail = message => ({ next:setup, errors:[message] });
  if (!current || JSON.stringify(current) !== JSON.stringify(item))
    return fail('This setup changed in another tab. Reopen it and try again.');
  if (['edit','delete'].includes(action) && (current.archived || setupLocked(setup,kind,current)))
    return fail('This version is protected. Create a new version or archive it instead.');
  if (kind === 'roles' && ['delete','archive'].includes(action) &&
      setup.scorecards.some(c=>c.roleId===current.id && c.roleVersion===current.version && (action==='delete'||!c.archived)))
    return fail(action==='delete' ? 'Remove or move this role’s scorecards before deleting the role.' : 'Archive the role’s active scorecards first.');
  if (action === 'restore' && kind === 'scorecards' &&
      setup.roles.some(r=>r.id===current.roleId && r.version===current.roleVersion && r.archived))
    return fail('Restore the linked role version first.');
  if (action === 'edit' && identity(current) !== identity(replacement))
    return fail('Keep the same ID when editing, or create a new version.');
  const next = {...setup,[kind]:items.flatMap(row=>row !== current ? [row] : action==='delete' ? [] :
    [action==='edit' ? {...replacement,used:false} : {...row,archived:action==='archive'}])};
  return {next,errors:validateSetup(next)};
}

export function markSetupUsed(setup,model) {
  const cards = new Set(model.hires.map(h=>h.plan_id));
  const behaviours = new Set(model.hires.flatMap(h=>h.company?[h.company.plan_id]:[]));
  const roles = new Set(model.plans.map(p=>roleKey({id:p.role_id,version:p.role_version})));
  return {...setup,
    roles:setup.roles.map(r=>roles.has(roleKey(r))?{...r,used:true}:r),
    scorecards:setup.scorecards.map(c=>cards.has(c.id)?{...c,used:true}:c),
    behaviourScorecards:(setup.behaviourScorecards??[]).map(c=>behaviours.has(c.id)?{...c,used:true}:c)};
}

// Keep company scorecards separate from role scorecards. Their versions can be
// applied to hires across different roles, but the revision still governs comparability.
function asCompanySetup(versions) {
  return {
    roles:versions.map(v=>({id:'Company',version:v.id,name:'Core Behaviours',skills:v.behaviours.map(b=>({...b,expected:true,probationTarget:true}))})),
    scorecards:versions.map(v=>({id:v.id,roleId:'Company',roleVersion:v.id,complete:true,
      questions:v.behaviours.map(b=>({id:b.questionId,stage:b.stage,skillId:b.id,text:b.question}))}))
  };
}
function splitCases(tables,versions) {
  const shape=sheet=>{
    const rows=tables[sheet]??[];
    const index=rows.findIndex(r=>r.values.some(v=>String(v??'').trim()));
    const header=rows[index];
    return {header, index, col:name=>header?.values.indexOf(name)??-1,rows:index<0?[]:rows.slice(index+1)};
  };
  const hire=shape('Hires');
  const behaviourCol=hire.col('behaviour_scorecard_id');
  const roleCol=hire.col('plan_id'), idCol=hire.col('hire_id');
  const text=(row,i)=>String(row.values[i]??'').trim();
  const recordsByHire=new Map();
  const known=new Map(versions.map(v=>[v.id,v]));
  const behaviourIds=new Set(versions.flatMap(v=>v.behaviours.map(b=>b.id)));
  const errors=[];
  if(behaviourCol>=0 && [roleCol,idCol].every(i=>i>=0)){
    if(hire.header.values.filter(v=>v==='behaviour_scorecard_id').length>1)
      errors.push('Hires: use one behaviour_scorecard_id column.');
    for(const row of hire.rows){
      const id=text(row,behaviourCol); if(!id)continue;
      if(!known.has(id)){errors.push('Hires row '+row.line+': unknown Core Behaviour Scorecard ID.');continue;}
      recordsByHire.set(text(row,idCol),id);
    }
  }
  const company={};
  if(hire.header) company.Hires=[hire.header,...hire.rows.flatMap(row=>{
    const id=recordsByHire.get(text(row,idCol));if(!id)return [];
    const values=[...row.values];values[roleCol]=id;
    return [{...row,values}];
  })];
  const role={...tables};
  for(const name of ['Interview','Probation']){
    const source=shape(name), sc=source.col('skill_id'), hc=source.col('hire_id');
    if(!source.header||sc<0||hc<0)continue;
    const tagged=row=>behaviourIds.has(text(row,sc));
    const retired=row=>text(row,sc)==='CULTURE-HANDOVER' && recordsByHire.get(text(row,hc))==='DEMO-CORE-V1' &&
      !known.get('DEMO-CORE-V1').behaviours.some(behaviour=>behaviour.id==='CULTURE-HANDOVER');
    const yes=source.rows.filter(row=>tagged(row)&&!retired(row));
    for(const row of yes) if(!recordsByHire.has(text(row,hc)))
      errors.push(name+' row '+row.line+': this hire needs a Core Behaviour Scorecard ID in Hires.');
    company[name]=[source.header,...yes];
    const roleRows=source.rows.filter(row=>!tagged(row)&&!retired(row));
    const other=source.col('other_skill'), result=source.col('probation_result'), use=source.col('decision_use');
    if(name==='Probation' && other>=0 && use>=0)for(const row of source.rows.filter(row=>retired(row)&&text(row,use)==='cited')){
      const values=[...row.values];
      values[sc]='';
      values[other]=historicalHandoverName;
      if(result>=0)values[result]='';
      roleRows.push({...row,values});
    }
    role[name]=[source.header,...roleRows];
  }
  return {role,company,any:recordsByHire.size>0,errors};
}
// Read previously downloaded example workbooks with the consolidated example setup.
function migrateExampleBdr(tables, setup) {
  if (!setup.scorecards.some(c=>c.id==='DEMO-SALES-V1'&&c.roleId==='SALES'&&c.roleVersion==='1') ||
      setup.scorecards.some(c=>c.id==='DEMO-SALES-V2')) return;
  const hires=new Set();
  const mapRows=(sheet, required, transform)=>{
    const input=tables[sheet];
    if (!input) return;
    const header=input.findIndex(row=>row.values.some(v=>String(v??'').trim()));
    if (header<0) return;
    const cols=Object.fromEntries(required.map(key=>[key,input[header].values.indexOf(key)]));
    if (Object.values(cols).includes(-1)) return;
    tables[sheet]=input.map((row,i)=>i<=header?row:transform(row,cols));
  };
  const field=(row,i)=>String(row.values[i]??'').trim();
  mapRows('Hires',['hire_id','plan_id'],(row,c)=>{
    if (field(row,c.plan_id)!=='DEMO-SALES-V2') return row;
    hires.add(field(row,c.hire_id));
    const values=[...row.values];
    values[c.plan_id]='DEMO-SALES-V1';
    return {...row,values};
  });
  if (!hires.size) return;
  mapRows('Probation',['hire_id','skill_id','other_skill','probation_result'],(row,c)=>{
    if (!hires.has(field(row,c.hire_id)) || field(row,c.skill_id)!=='SALES-DOCUMENT') return row;
    const values=[...row.values];
    values[c.skill_id]='';
    values[c.other_skill]=historicalBdrDocumentationName;
    values[c.probation_result]='';
    return {...row,values};
  });
}
export function prepareCases(workbook,setup){
  const errors=validateSetup(setup);
  if(errors.length)return {errors};
  if(!setup.scorecards.length)return {errors:['Save an interview scorecard before importing cases.']};
  const tables=Object.fromEntries(caseSheets.map(sheet=>[sheet,workbook[sheet]]));
  // The new case workbook uses scorecard_id. Accept old files with plan_id too.
  if(tables.Hires) {
    const headerIndex=tables.Hires.findIndex(r=>r.values.some(v=>String(v??'').trim()));
    const header=tables.Hires[headerIndex]?.values??[];
    if(header.includes('plan_id')&&header.includes('scorecard_id'))
      return {errors:['Hires: use one scorecard_id column, not both old and new names.']};
    tables.Hires=tables.Hires.map((r,i)=>i===headerIndex?{...r,values:r.values.map(v=>v==='scorecard_id'?'plan_id':v)}:r);
  }
  migrateExampleBdr(tables,setup);
  const versions=setup.behaviourScorecards??[];
  const partition=splitCases(tables,versions);
  if(partition.errors.length)return {errors:partition.errors};
  const m=prepareImport({...setupRows(setup),...partition.role});
  const used=new Set(m.hires?.map(h=>h.plan_id));
  for(const plan of m.plans??[]) plan.name=setup.scorecards.find(card=>card.id===plan.plan_id)?.name??plan.role.role_name;
  if(m.errors.length||!partition.any)return {...m,plans:m.plans?.filter(plan=>used.has(plan.plan_id)),errors:m.errors.map(friendly),warnings:m.warnings?.map(friendly)??[]};
  const shared=prepareImport({...setupRows(asCompanySetup(versions)),...partition.company},{behaviourQuestions:true});
  if(shared.errors.length)return {errors:shared.errors.map(e=>'Core Behaviours: '+friendly(e))};
  // The behaviour scorecard has a single screening question per behaviour.
  // Keep each version separate, including when its display name is reused.
  for(const plan of shared.plans) plan.name='Core Behaviour Scorecard';
  const omissions=unaskedBehaviourPatterns(shared.data,shared.data.criteria);
  const ratingGaps=shared.data.criteria.flatMap(skill=>{
    const rows=followThrough(shared.data,skill);
    const {mismatches}=companyValueSummary(shared.data,rows);
    if(mismatches.length<2)return [];
    return [{skill,rows,matching:rows.filter(row=>mismatches.includes(row.candidate.id)),rated:true,kind:'false-confidence'}];
  });
  const positives=positiveBehaviourPatterns(shared.data,shared.data.criteria).map(f=>({...f,rated:true}));
  // Skipped questions remain coverage data, not rated comparisons.
  const behaviourFindings=[...ratingGaps,...positives].map(f=>{
    const card=shared.hires.find(h=>h.hire_id===f.rows[0].candidate.id).plan_id;
    return {...f,scorecard:card,mode:versions.find(v=>v.id===card).mode,
      display:f.rows.map(row=>{
        const hire=shared.hires.find(h=>h.hire_id===row.candidate.id);
        const evidence=hire.observations.find(r=>r.skill_id===f.skill.importSkillId);
        return {hire,skillId:f.skill.importSkillId,skillTitle:f.skill.title,actualRole:m.hires.find(h=>h.hire_id===hire.hire_id)?.plan.role.role_name,
          rating:row.assessment.asked==='No'?'Question not asked':interviewSkillRating(row.assessment),
          interview:shared.data.sources[row.assessment.ref]?.text,probation:evidence,matches:f.matching.includes(row)};
      })};
  });
  const byHire=new Map(shared.hires.map(h=>[h.hire_id,h]));
  for(const h of m.hires)h.company=byHire.get(h.hire_id);
  return {...m,plans:m.plans.filter(plan=>used.has(plan.plan_id)),errors:[],warnings:[...m.warnings,...shared.warnings.map(x=>'Core Behaviours: '+x)].map(friendly),
    behaviourFindings,behaviourOmissions:omissions,companyModel:shared};
}
export function deriveSetup(workbook) {
  const table=sheet=>{
    const input=workbook[sheet]??[];
    const index=input.findIndex(r=>r.values.some(v=>String(v??'').trim()));
    const header=input[index]?.values??[];
    if(!columns[sheet].every(n=>header.includes(n)))throw new Error('Unrecognised '+friendly(sheet)+' tab.');
    return input.slice(index+1).filter(r=>r.values.some(Boolean)).map(r=>Object.fromEntries(header.map((k,i)=>[k,String(r.values[i]??'').trim()])));
  };
  if(!setupSheets.every(s=>Object.hasOwn(workbook,s)))throw new Error('The previous workbook is missing setup tabs.');
  const check=prepareImport({...workbook,...Object.fromEntries(caseSheets.map(s=>[s,records(s,[])]))},{allowEmptyHires:true});
  if(check.errors.length)throw new Error(friendly(check.errors[0]));
  const roles=new Map();
  for(const s of table('Requirements')){
    const id=keys(s.role_id,s.role_version);
    if(!roles.has(id))roles.set(id,{id:s.role_id,version:s.role_version,name:s.role_name,skills:[]});
    if(roles.get(id).name!==s.role_name)throw new Error('The same role version has different names.');
    roles.get(id).skills.push({id:s.skill_id,name:s.skill_name,expected:s.expected_at_hire==='yes',expectation:s.expectation,...(s.probation_target?{probationTarget:s.probation_target==='yes'}:{}),...(s.linked_skill_id?{linkedSkillId:s.linked_skill_id}:{})});
  }
  const questions=table('Questions');
  // Old workbooks can have separate versions per stage: keep those versions on migration.
  const cards=table('Plans').map(c=>({id:c.plan_id,roleId:c.role_id,roleVersion:c.role_version,complete:c.complete==='yes',
    questions:questions.filter(q=>q.plan_id===c.plan_id).map(q=>({id:q.question_id,stage:q.stage,skillId:q.skill_id,text:q.question,
      version:q.scorecard_version}))}));
  const known=new Set(cards.map(c=>c.id));
  if(questions.some(q=>!known.has(q.plan_id)))throw new Error('A question refers to an unknown interview scorecard.');
  const setup={roles:[...roles.values()],scorecards:cards};
  const errors=validateSetup(setup);if(errors.length)throw new Error(errors[0]);
  return setup;
}
