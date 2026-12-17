import { demoImportSetup } from './fixtures.mjs';
import { appendSetup, blankSetup, caseWorkbookHeaders, changeSetup, deriveSetup, friendly, markSetupUsed, roleKey, setupKey, setupLocked, validateSetup } from './import-setup.mjs';
import { readWorkbook } from './import-xlsx.mjs';

const esc=value=>String(value??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
const required=(label,name,value='',id=false,locked=false)=>'<label>'+label+'<input name="'+name+'" value="'+esc(value)+
  '" required maxlength="'+(id?80:160)+'"'+(id?' pattern="[A-Za-z0-9][A-Za-z0-9_.\\-]{0,79}" title="Use letters, numbers, dots, underscores or hyphens."':'')+(locked?' readonly':'')+'></label>';
const area=(label,name,value='')=>'<label>'+label+'<textarea name="'+name+'" rows="2" required maxlength="1600">'+esc(value)+'</textarea></label>';
const selected=(a,b)=>a===b?' selected':'';
const check=(label,name,value=false)=>'<label class="setup-checkbox"><input type="checkbox" name="'+name+'"'+(value?' checked':'')+'> '+label+'</label>';
const field=(scope,n)=>scope.querySelector('[name="'+n+'"]');
const value=(scope,n)=>field(scope,n).value.trim();
const yes=(scope,n)=>field(scope,n).checked;

const exampleInstallKey=setupKey+':full-example-installed';
const exampleEntries=()=>Object.fromEntries(Object.entries(demoImportSetup)
  .map(([kind,items])=>[kind,items.map(item=>({...item,used:false}))]));

function addExample(current){
  const example=exampleEntries();
  for(const [kind,items] of Object.entries(example)){
    const identity=kind==='roles'?roleKey:item=>item.id;
    example[kind]=items.filter(item=>!(current[kind]??[]).some(saved=>identity(saved)===identity(item)));
  }
  return appendSetup(current,example);
}

function fillExampleTargets(current){
  return {...current,roles:current.roles.map(role=>{
    const example=demoImportSetup.roles.find(row=>roleKey(row)===roleKey(role)&&row.name===role.name&&
      row.skills.length===role.skills.length&&role.skills.every(s=>row.skills.some(e=>e.id===s.id&&e.name===s.name&&e.expectation===s.expectation)));
    return example?{...role,skills:role.skills.map(s=>s.probationTarget===undefined?{...s,probationTarget:example.skills.find(e=>e.id===s.id).probationTarget}:s)}:role;
  })};
}

function refreshExampleCore(current) {
  const example=demoImportSetup.behaviourScorecards[0];
  const previous=[
    ['Keep commitments and share the outcome','Keep promises you make and update the people relying on you if the plan changes.'],
    ['Raise risks early','Raise a credible risk early enough for others to decide what to do.'],
    ['Own and correct mistakes','Acknowledge mistakes, limit the impact and prevent a repeat.'],
    ['Act on feedback','Make a specific change after feedback and check whether it helped.']
  ];
  return {...current,behaviourScorecards:(current.behaviourScorecards??[]).map(card=>{
    if(card.id!==example.id || card.mode!==example.mode || card.behaviours.length!==5 ||
       !card.behaviours.some(b=>b.id==='CULTURE-HANDOVER'&&b.name==='Take ownership of handovers'&&
         b.expectation==='Name the next owner and confirm that they accepted the work.'&&
         b.questionId==='Q-CULTURE-HANDOVER'&&b.stage==='Recruiter screen'&&b.question==='Tell me about handing unfinished work to another team. How did you know they had taken ownership?'))return card;
    const unchanged=example.behaviours.every((b,i)=>card.behaviours.some(old=>old.id===b.id&&old.name===previous[i][0]&&old.expectation===previous[i][1]&&
      old.questionId===b.questionId&&old.stage===b.stage&&old.question===b.question));
    return unchanged?{...card,behaviours:example.behaviours}:card;
  })};
}

function refreshExampleBdr(setup) {
  const role=demoImportSetup.roles.find(r=>r.id==='SALES');
  const card=demoImportSetup.scorecards.find(c=>c.roleId==='SALES');
  const active=setup.roles.find(r=>roleKey(r)===roleKey(role));
  const activeCard=setup.scorecards.find(c=>c.id===card.id);
  const retired=setup.roles.find(r=>r.id==='SALES'&&r.version==='2');
  const retiredCard=setup.scorecards.find(c=>c.id==='DEMO-SALES-V2');
  const sameSkill=(a,b)=>a.id===b.id&&a.name===b.name&&a.expectation===b.expectation&&
    a.expected===b.expected&&a.probationTarget===b.probationTarget&&!a.linkedSkillId;
  const matchesRole=(candidate,count)=>candidate&&!candidate.archived&&candidate.name===role.name&&
    candidate.skills.length===count&&role.skills.every(skill=>candidate.skills.some(saved=>sameSkill(saved,skill)));
  const matchesCard=(candidate,version)=>candidate&&!candidate.archived&&candidate.roleId===card.roleId&&
    candidate.roleVersion===version&&candidate.complete&&candidate.questions.length===card.questions.length&&
    card.questions.every(q=>candidate.questions.some(saved=>saved.id===q.id&&saved.skillId===q.skillId&&
      saved.stage===q.stage&&saved.text===q.text&&!saved.version));
  // Only collapse the exact previously shipped example, including its assessment wording.
  if (!matchesRole(active,3)||!matchesRole(retired,4)||!matchesCard(activeCard,'1')||!matchesCard(retiredCard,'2')||
      (activeCard.name&&activeCard.name!==card.name&&activeCard.name!=='BDR')||retiredCard.name||
      !retired.skills.some(s=>s.id==='SALES-DOCUMENT'&&s.name==='Document lead qualification'&&
        s.expectation==='Record buyer fit, need and timing before handing a lead to Sales.'&&s.expected&&s.probationTarget)||
      setup.scorecards.some(c=>c!==retiredCard&&c.roleId==='SALES'&&c.roleVersion==='2')) return setup;
  return {...setup,roles:setup.roles.filter(r=>r!==retired).map(r=>retired.used&&roleKey(r)===roleKey(role)?{...r,used:true}:r),
    scorecards:setup.scorecards.filter(c=>c!==retiredCard).map(c=>c.id===card.id?{...c,name:card.name,used:Boolean(c.used||retiredCard.used)}:c)};
}

function refreshExampleBdrName(setup){
  const example=demoImportSetup.scorecards.find(card=>card.roleId==='SALES');
  return {...setup,scorecards:setup.scorecards.map(card=>
    card.id===example.id&&card.roleId===example.roleId&&card.roleVersion===example.roleVersion&&card.name==='BDR'&&
    card.complete===example.complete&&card.questions.length===example.questions.length&&
    example.questions.every(q=>card.questions.some(saved=>saved.id===q.id&&saved.skillId===q.skillId&&saved.stage===q.stage&&saved.text===q.text&&!saved.version))
      ?{...card,name:example.name}:card)};
}

function hasExample(setup){
  return Object.entries(demoImportSetup).every(([kind,items])=>{
    const identity=kind==='roles'?roleKey:item=>item.id;
    return items.every(item=>(setup[kind]??[]).some(saved=>identity(saved)===identity(item)));
  });
}

function load(){
  const raw=localStorage.getItem(setupKey);
  const object=raw?JSON.parse(raw):exampleEntries();
  const errors=validateSetup(object);
  if(errors.length)throw new Error('Saved interview setup could not be read. It hasn’t been overwritten.');
  return refreshExampleBdrName(refreshExampleBdr(refreshExampleCore(fillExampleTargets(object))));
}

function mappingFields(content) {
  return '<details class="disclosure setup-inline-mapping" open><summary>Workbook mapping</summary>' +
    '<div class="setup-fields">' + content + '</div></details>';
}

const cardName=(card,role)=>card.name??role.name;
const mappingIntro='Use the same hire ID across all three sheets.';

function mappingGroups(setup) {
  const data={
    Hires:{labels:['Setup entry','Scorecard column','Saved ID'],rows:[]},
    Interview:{labels:['Assessment','Skill or behaviour','skill_id','question_id'],rows:[]},
    Probation:{labels:['Role or scorecard','Probation target','skill_id'],rows:[]}
  };
  for(const role of setup.roles) {
    const cards=setup.scorecards.filter(card=>card.roleId===role.id&&card.roleVersion===role.version);
    for(const card of cards) {
      const name=cardName(card,role)+(card.archived||role.archived?' (archived)':'');
      data.Hires.rows.push([name,'scorecard_id',card.id]);
      for(const q of card.questions) {
        const skill=role.skills.find(s=>s.id===q.skillId);
        data.Interview.rows.push([name,skill.name,skill.id,q.id]);
      }
    }
    for(const skill of role.skills.filter(skill=>skill.probationTarget===true))
      data.Probation.rows.push([role.name,skill.name,skill.id]);
  }
  for(const card of setup.behaviourScorecards??[]) {
    const name='Core Behaviour Scorecard'+(card.archived?' (archived)':'');
    data.Hires.rows.push([name,'behaviour_scorecard_id',card.id]);
    for(const b of card.behaviours) {
      data.Interview.rows.push([name,b.name,b.id,b.questionId]);
      data.Probation.rows.push([name,b.name,b.id]);
    }
  }
  return Object.entries(data).map(([sheet,group])=>({sheet,columns:caseWorkbookHeaders[sheet],...group}));
}

function mappingText(setup) {
  return [mappingIntro,...mappingGroups(setup).map(({sheet,columns,labels,rows})=>
    [sheet,columns.join('\t'),labels.join('\t'),...rows.map(row=>row.join('\t'))].join('\n'))].join('\n\n');
}

function workbookMapping(setup) {
  const referenceOnly=new Set(['Fictional hire','Role','Skill or behaviour']);
  return '<details class="disclosure setup-entry workbook-mapping"><summary>Workbook mapping</summary>' +
    '<div class="mapping-top"><p>'+mappingIntro+'</p>' +
    '<button class="outline-btn" type="button" id="copy-workbook-mapping">Copy workbook mapping</button></div>' +
    '<p class="row-meta">Columns appear in workbook order. Reference columns are ignored on import.</p>' +
    mappingGroups(setup).map(({sheet,columns,labels,rows})=>'<section class="mapping-sheet" data-mapping-sheet="'+sheet+'"><h4>'+sheet+'</h4>' +
      '<ul class="mapping-columns">'+columns.map(column=>'<li><code>'+esc(column)+'</code>'+
        (referenceOnly.has(column)?' <small>Reference</small>':'')+'</li>').join('')+'</ul>' +
      (rows.length?'<details class="disclosure setup-entry mapping-ids"><summary>Saved IDs</summary><table aria-label="'+sheet+' saved IDs"><thead><tr>'+
        labels.map(label=>'<th scope="col">'+esc(label)+'</th>').join('')+'</tr></thead><tbody>'+
        rows.map(row=>'<tr>'+row.map((cell,i)=>'<td>'+(labels[i].endsWith('_id')||labels[i].includes('ID')||labels[i]==='Scorecard column'?'<code>'+esc(cell)+'</code>':esc(cell))+'</td>').join('')+'</tr>').join('')+
        '</tbody></table></details>':'<p class="row-meta">Save Setup to see the IDs for this sheet.</p>')+'</section>').join('')+'</details>';
}

export function mountSetup(onChange){
  const areaEl=document.querySelector('#setup-content');
  const message=document.querySelector('#setup-status');
  const btnSetup=document.querySelector('#setup-tab'), btnCases=document.querySelector('#cases-tab');
  const setupPanel=document.querySelector('#setup-panel'), casesPanel=document.querySelector('#cases-panel');
  let setup, blocked=false, fresh=false;
  try {
    fresh=localStorage.getItem(setupKey)===null;
    setup=load();
  } catch(e){ setup??=blankSetup();blocked=true;message.textContent=e.message; }
  let roleDraft=null, scoreDraft=null, behaviourDraft=null;
  function show(view){
    const showSetup=view==='setup';
    setupPanel.hidden=!showSetup;casesPanel.hidden=showSetup;
    btnSetup.setAttribute('aria-pressed',String(showSetup));btnCases.setAttribute('aria-pressed',String(!showSetup));
  }
  btnSetup.addEventListener('click',()=>show('setup'));
  btnCases.addEventListener('click',()=>show('cases'));
  function update(){
    const activeCards=setup.scorecards.filter(card=>!card.archived);
    document.querySelector('#workbook').disabled=blocked||!activeCards.length;
    document.querySelector('#import-setup-needed').hidden=!blocked&&!!activeCards.length;
    document.querySelector('#import-configured').textContent=activeCards.length?
      activeCards.length+' saved interview '+(activeCards.length===1?'scorecard':'scorecards')+' available.':'';
    onChange?.();
  }
  function persist(change,notice){
    try{
      if(blocked)throw new Error('Saved interview setup could not be read. It hasn’t been overwritten.');
      const current=load();
      const {next,errors}=change(current);
      if(errors.length){message.textContent=errors.slice(0,3).join(' ');message.focus();return false;}
      localStorage.setItem(setupKey,JSON.stringify(next));
      setup=next;roleDraft=null;scoreDraft=null;behaviourDraft=null;render();update();
      message.textContent=notice;message.focus();return true;
    } catch(e){message.textContent=e.message||'Couldn’t save setup in this browser.';message.focus();return false;}
  }
  function save(add,notice){
    return persist(current=>appendSetup(current,add),notice);
  }
  function saveEntry(kind,item,draft,notice){
    return draft?.edit ? persist(current=>changeSetup(current,kind,draft.edit,'edit',item),notice) :
      save({[kind]:[{...item,used:false}]},notice);
  }
  function controls(kind,item,index,label,copy){
    const attrs=' data-setup-kind="'+kind+'" data-setup-index="'+index+'"';
    const action=(key,text)=>'<button class="text-btn" type="button" data-setup-action="'+key+'"'+attrs+'>'+text+'</button>';
    if(item.archived)return '<div class="setup-actions">'+action('restore','Restore '+label)+'</div>';
    const locked=setupLocked(setup,kind,item);
    return '<div class="setup-actions">'+(locked?'':action('edit','Edit '+label))+
      copy+action(locked?'archive':'delete',locked?'Archive '+label:'Delete '+label)+'</div>'+
      (locked?'<p class="row-meta">Copy to make changes without affecting existing cases.</p>':'');
  }
  function skillRow(skill={}){
    return '<fieldset class="setup-row" data-skill><legend>Skill</legend><div class="setup-fields">'+
      required('Skill name','skill_name',skill.name)+'</div>'+
      area('What the job requires','expectation',skill.expectation)+
      check('Expected at hire','expected',skill.expected??true)+
      check('Probation target','probation_target',skill.probationTarget??(skill.id?false:true))+
      mappingFields(required('Skill ID','skill_id',skill.id,true)+(skill.linkedSkillId?'<p>Linked skill ID <code>'+esc(skill.linkedSkillId)+'</code></p>':''))+
      '<button class="text-btn" type="button" data-remove>Remove skill</button></fieldset>';
  }
  function questionRow(role,q={}){
    const opts=role?.skills??[];
    return '<fieldset class="setup-row" data-question><legend>Interview question</legend><div class="setup-fields">'+
      required('Interview stage','stage',q.stage)+
      '<label>Skill assessed<select name="skill" aria-label="Skill assessed" required><option value="">Select a skill</option>'+
      opts.map(s=>'<option value="'+esc(s.id)+'"'+selected(q.skillId,s.id)+'>'+esc(s.name)+'</option>').join('')+
      '</select></label></div>'+area('Question or exercise','question',q.text)+mappingFields(required('Question ID','question_id',q.id,true))+
      '<button class="text-btn" type="button" data-remove>Remove question</button></fieldset>';
  }
  function roleForm(r){
    return '<form id="role-form" class="import-card"><h3>'+(r.edit?'Edit role and skills':r.copy?'New role specification':'New role')+'</h3>'+
      '<div class="setup-fields">'+required('Role name','role_name',r.name)+'</div>'+
      mappingFields(required('Role ID','role_id',r.id,true,Boolean(r.edit||r.copy))+required('Specification ID','role_version',r.version,true,Boolean(r.edit)))+
      '<div id="role-skills">'+r.skills.map(skillRow).join('')+'</div>'+
      '<div class="setup-actions"><button type="button" class="outline-btn" id="add-skill">Add skill</button>'+
      '<button type="submit" class="primary-btn">Save role</button><button type="button" class="text-btn" data-cancel>Cancel</button></div></form>';
  }
  function cardForm(c){
    const choices=setup.roles.filter(r=>!r.archived||roleKey(r)===c.role);
    const role=choices.find(r=>roleKey(r)===c.role)??choices[0];
    return '<form id="scorecard-form" class="import-card"><h3>'+(c.edit?'Edit interview scorecard':c.copy?'Copy interview scorecard':'New interview scorecard')+'</h3>'+
      '<div class="setup-fields">'+required('Scorecard name','scorecard_name',c.name??role.name)+'<label>Role specification<select name="role" aria-label="Role specification" required>'+choices.map(r=>'<option value="'+esc(roleKey(r))+'"'+selected(roleKey(role),roleKey(r))+
        '>'+esc(r.name)+(choices.filter(item=>item.name===r.name).length>1?' ('+esc(r.id)+' / '+esc(r.version)+')':'')+'</option>').join('')+'</select></label></div>'+
      check('All interview questions are listed','complete',c.complete)+
      mappingFields(required('Scorecard ID','scorecard_id',c.id,true,Boolean(c.edit)))+
      '<p class="row-meta">Link each question to the skill it assesses.</p>'+
      '<div id="scorecard-questions">'+c.questions.map(q=>questionRow(role,q)).join('')+'</div>'+
      '<div class="setup-actions"><button type="button" class="outline-btn" id="add-question">Add question</button>'+
      '<button type="submit" class="primary-btn">Save interview scorecard</button><button type="button" class="text-btn" data-cancel>Cancel</button></div></form>';
  }
  function behaviourRow(b={}){
    return '<fieldset class="setup-row" data-behaviour><legend>Core behaviour</legend><div class="setup-fields">'+
      required('Behaviour name','behaviour_name',b.name)+'</div>'+
      area('What everyone is expected to do','behaviour_expectation',b.expectation)+'<div class="setup-fields">'+
      required('Interview stage','behaviour_stage',b.stage)+'</div>'+
      area('Interview question','behaviour_question',b.question)+mappingFields(required('Behaviour ID','behaviour_id',b.id,true)+
        required('Question ID','behaviour_question_id',b.questionId,true))+
      '<button class="text-btn" type="button" data-remove>Remove behaviour</button></fieldset>';
  }
  function behaviourForm(card){
    return '<form id="behaviour-form" class="import-card"><h3>'+(card.edit?'Edit Core Behaviour Scorecard':'New Core Behaviour Scorecard')+'</h3>'+
      '<div class="setup-fields"><label>Interview approach<select name="mode" aria-label="Interview approach">'+
      '<option value="all"'+selected(card.mode,'all')+'>Ask every behaviour question</option>'+
      '<option value="subset"'+selected(card.mode,'subset')+'>Interviewer chooses which questions to ask</option></select></label></div>'+
      '<p class="row-meta">All behaviours still apply on the job.</p>'+
      mappingFields(required('Core Behaviour Scorecard ID','behaviour_scorecard_id',card.id,true,Boolean(card.edit)))+
      '<div id="company-behaviours">'+card.behaviours.map(behaviourRow).join('')+'</div>'+
      '<div class="setup-actions"><button type="button" class="outline-btn" id="add-behaviour">Add behaviour</button>'+
      '<button type="submit" class="primary-btn">Save Core Behaviour Scorecard</button>'+
      '<button type="button" class="text-btn" data-cancel>Cancel</button></div></form>';
  }
  function readQuestion(row){
    return {id:value(row,'question_id'),stage:value(row,'stage'),skillId:value(row,'skill'),text:value(row,'question')};
  }
  function render(){
    const entries=(items,renderEntry,archived=false)=>items.map((item,i)=>Boolean(item.archived)===archived?renderEntry(item,i):'').join('');
    const roleEntry=(r,i)=>'<details class="disclosure setup-entry" data-setup-role><summary>'+esc(r.name)+'</summary>'+
      '<ul>'+r.skills.map(skill=>'<li><strong>'+esc(skill.name)+
        '</strong><p>'+esc(skill.expectation)+' · '+(skill.expected?'Expected at hire':'Not required at hire')+' · '+(skill.probationTarget===true?'Probation target':skill.probationTarget===false?'Not a probation target':'Probation target not set')+'</p></li>').join('')+
      '</ul>'+(!r.archived&&r.skills.some(skill=>skill.probationTarget===undefined)?'<details class="disclosure"><summary>Set probation targets</summary>'+
        '<form data-target-role="'+i+'"><p>Which of these skills do managers rate at the end of probation?</p>'+
        r.skills.filter(skill=>skill.probationTarget===undefined).map(skill=>check(esc(skill.name),'target_'+skill.id)).join('')+
        '<button type="submit" class="outline-btn">Save probation targets</button></form></details>':'')+controls('roles',r,i,'role','<button class="text-btn" type="button" data-copy-role="'+i+'">Copy role specification</button>')+'</details>';
    const cardEntry=(c,i)=>{
      const skillCount=new Set(c.questions.map(q=>q.skillId)).size;
      const r=setup.roles.find(r=>r.id===c.roleId&&r.version===c.roleVersion);
      return '<details class="disclosure setup-entry" data-setup-scorecard="'+esc(c.id)+'"><summary>'+esc(cardName(c,r))+'</summary>'+
        '<p>'+esc(r.name)+' · '+c.questions.length+' '+(c.questions.length===1?'question':'questions')+' about '+skillCount+' '+(skillCount===1?'skill':'skills')+
        (c.complete?' · Complete question list':' · Question list may be incomplete')+'</p>'+
        (c.complete ? (()=>{const gaps=r.skills.filter(skill=>skill.expected&&!c.questions.some(q=>q.skillId===skill.id));
          return gaps.length?'<p><strong>Required skills without a question:</strong> '+esc(gaps.map(s=>s.name).join(', '))+'</p>':'';})():'')+
        '<ul>'+c.questions.map(q=>'<li>'+esc(r.skills.find(s=>s.id===q.skillId)?.name)+' · '+esc(q.stage)+'<p>'+esc(q.text)+'</p>'+'</li>').join('')+
        '</ul>'+controls('scorecards',c,i,'scorecard','<button class="text-btn" type="button" data-copy-card="'+i+'">Copy interview scorecard</button>')+'</details>';
    };
    const behaviourEntry=(c,i)=>
      '<details class="disclosure setup-entry"><summary>'+esc(c.behaviours.map(b=>b.name).join(' · '))+'</summary><p>'+(c.mode==='all'?'Ask every behaviour question':'Interviewer chooses which questions to ask')+
      '</p><ul>'+c.behaviours.map(b=>'<li><strong>'+esc(b.name)+'</strong><p>'+esc(b.expectation)+' · Probation target</p>'+
      '<p>'+esc(b.stage)+': '+esc(b.question)+'</p></li>').join('')+
      '</ul>'+controls('behaviourScorecards',c,i,'behaviour scorecard','<button class="text-btn" type="button" data-copy-behaviours="'+i+'">Copy to new behaviour scorecard</button>')+'</details>';
    const company=setup.behaviourScorecards??[];
    const roles=entries(setup.roles,roleEntry),cards=entries(setup.scorecards,cardEntry),behaviourCards=entries(company,behaviourEntry);
    const archived=entries(setup.roles,roleEntry,true)+entries(setup.scorecards,cardEntry,true)+entries(company,behaviourEntry,true);
    areaEl.innerHTML=(hasExample(setup)?'':'<div class="import-controls example-setup-actions"><button type="button" class="outline-btn" id="use-example">Add example setup</button></div>') +
      '<section class="import-card setup-section" aria-labelledby="setup-roles-title"><h3 id="setup-roles-title">Roles and skills</h3>'+(roles||'<p>Add a role to import cases.</p>')+
      '<footer class="setup-section-footer"><button type="button" class="outline-btn" id="new-role">Add a role</button></footer></section>'+
      (roleDraft?roleForm(roleDraft):'')+
      '<section class="import-card setup-section" aria-labelledby="setup-scorecards-title"><h3 id="setup-scorecards-title">Interview Scorecards</h3>'+(cards||'<p>No interview scorecards saved yet.</p>')+
      (setup.roles.some(r=>!r.archived)?'<footer class="setup-section-footer"><button type="button" class="outline-btn" id="new-card">Add an interview scorecard</button></footer>':'<p>Add a role first.</p>')+'</section>'+
      (scoreDraft?cardForm(scoreDraft):'')+
      '<section class="import-card setup-section" aria-labelledby="setup-behaviours-title"><h3 id="setup-behaviours-title">Core Behaviours</h3>'+
      (behaviourCards||'<p>No company-wide behaviour scorecards saved yet.</p>')+
      '<footer class="setup-section-footer"><button type="button" class="outline-btn" id="new-behaviour-card">Add a core behaviour scorecard</button></footer></section>'+
      (behaviourDraft?behaviourForm(behaviourDraft):'')+
      (archived?'<details class="disclosure"><summary>Archived setup</summary>'+archived+'</details>':'')+
      workbookMapping(setup)+
      '<details class="disclosure"><summary>Copy setup from an older workbook</summary>'+
      '<label>Choose an older workbook <input id="setup-workbook" type="file" accept=".xlsx"></label></details>';
  }
  areaEl.addEventListener('click',async e=>{
    if(blocked)return;
    const b=e.target.closest('button');
    if(!b)return;
    if(b.id==='copy-workbook-mapping'){
      const text=mappingText(setup);
      try { await navigator.clipboard.writeText(text); message.textContent='Workbook mapping copied.'; }
      catch {
        const copy=document.createElement('textarea');
        copy.className='mapping-copy';copy.value=text;
        areaEl.append(copy);copy.select();
        if(document.execCommand('copy')) message.textContent='Workbook mapping copied.';
        else message.textContent='Clipboard unavailable. Select the reference text to copy it.';
        copy.remove();b.focus();
      }
    }else if(b.dataset.setupAction){
      const {setupAction:action,setupKind:kind,setupIndex:index}=b.dataset;
      const item=setup[kind]?.[Number(index)];
      if(!item)return;
      if(action==='edit'){
        roleDraft=kind==='roles'?{...item,edit:item}:null;
        scoreDraft=kind==='scorecards'?{...item,role:roleKey({id:item.roleId,version:item.roleVersion}),edit:item}:null;
        behaviourDraft=kind==='behaviourScorecards'?{...item,edit:item}:null;
        message.textContent='';render();
        areaEl.querySelector('form input:not([readonly]), form select')?.focus();return;
      }
      if(action==='delete'&&!window.confirm('Delete '+(item.name??item.id)+' from this browser?'))return;
      const subject=(kind==='roles'?'Role ':kind==='scorecards'?'Scorecard ':'Behaviour scorecard ')+(item.name??item.id);
      persist(current=>changeSetup(current,kind,item,action),{delete:subject+' deleted.',archive:subject+' archived. Existing workbooks can still use it.',restore:subject+' restored.'}[action]);
    }else if(b.id==='new-role'||b.hasAttribute('data-copy-role')){
      roleDraft=b.id==='new-role'?{version:'1',skills:[{}]}:{...setup.roles[Number(b.dataset.copyRole)],version:'',copy:true};
      scoreDraft=null;behaviourDraft=null;message.textContent='';render();field(areaEl.querySelector('#role-form'),'role_name').focus();
    }else if(b.id==='new-card'||b.hasAttribute('data-copy-card')){
      if(b.id==='new-card')scoreDraft={role:roleKey(setup.roles.find(r=>!r.archived)),questions:[{}]};
      else {const source=setup.scorecards[Number(b.dataset.copyCard)];scoreDraft={...source,id:'',role:roleKey({id:source.roleId,version:source.roleVersion}),copy:true};}
      roleDraft=null;behaviourDraft=null;message.textContent='';render();field(areaEl.querySelector('#scorecard-form'),'role').focus();
    }else if(b.id==='new-behaviour-card'||b.hasAttribute('data-copy-behaviours')){
      behaviourDraft=b.id==='new-behaviour-card'?{mode:'all',behaviours:[{}]}:
        {...setup.behaviourScorecards[Number(b.dataset.copyBehaviours)],id:''};
      roleDraft=null;scoreDraft=null;message.textContent='';render();
      field(areaEl.querySelector('#behaviour-form'),'mode').focus();
    }else if(b.id==='add-behaviour'){
      const rows=areaEl.querySelector('#company-behaviours');
      rows.insertAdjacentHTML('beforeend',behaviourRow());field(rows.lastElementChild,'behaviour_name').focus();
    }else if(b.id==='add-skill'){
      const rows=areaEl.querySelector('#role-skills');rows.insertAdjacentHTML('beforeend',skillRow());field(rows.lastElementChild,'skill_name').focus();
    }else if(b.id==='add-question'){
      const f=areaEl.querySelector('#scorecard-form'), rows=f.querySelector('#scorecard-questions');
      rows.insertAdjacentHTML('beforeend',questionRow(setup.roles.find(r=>roleKey(r)===value(f,'role'))));
      field(rows.lastElementChild,'stage').focus();
    }else if(b.hasAttribute('data-remove')){
      const row=b.closest('fieldset'); const parent=row.parentElement;
      if((row.hasAttribute('data-skill')||row.hasAttribute('data-behaviour'))&&parent.children.length===1){
        message.textContent=row.hasAttribute('data-skill')?'A role needs at least one skill.':'A scorecard needs at least one behaviour.';return;}
      const next=row.nextElementSibling??row.previousElementSibling;
      row.remove();(next?.querySelector('input')??areaEl.querySelector('#add-question, #add-behaviour')).focus();
    }else if(b.hasAttribute('data-cancel')){
      const button=roleDraft?'#new-role':behaviourDraft?'#new-behaviour-card':'#new-card';
      roleDraft=null;scoreDraft=null;behaviourDraft=null;message.textContent='';render();areaEl.querySelector(button)?.focus();
    }else if(b.id==='use-example'){
      if(persist(addExample,'Example setup saved. Open Import cases and use the 50-case example workbook.')){
        localStorage.setItem(exampleInstallKey,'1');
      }
    }
  });
  areaEl.addEventListener('submit',e=>{
    e.preventDefault();const f=e.target;
    if(f.hasAttribute('data-target-role')){
      const role=setup.roles[Number(f.dataset.targetRole)];
      persist(current=>{
        const currentRole=current.roles.find(r=>roleKey(r)===roleKey(role));
        if(!currentRole||currentRole.archived)return {errors:['That role version is no longer available.']};
        const next={...current,roles:current.roles.map(r=>r!==currentRole?r:{...r,skills:r.skills.map(skill=>{
          const input=field(f,'target_'+skill.id);
          return skill.probationTarget===undefined&&input?{...skill,probationTarget:input.checked}:skill;
        })})};
        return {next,errors:validateSetup(next)};
      },'Probation targets saved for this role version.');
    }else if(f.id==='role-form'){
      const r={id:value(f,'role_id'),version:value(f,'role_version'),name:value(f,'role_name'),
        skills:[...f.querySelectorAll('[data-skill]')].map(row=>{
          const id=value(row,'skill_id');
          const linkedSkillId=roleDraft.skills.find(skill=>skill.id===id)?.linkedSkillId;
          return {id,name:value(row,'skill_name'),expectation:value(row,'expectation'),expected:yes(row,'expected'),
            probationTarget:yes(row,'probation_target'),...(linkedSkillId?{linkedSkillId}:{})};
        })};
      saveEntry('roles',r,roleDraft,roleDraft?.edit?'Role and skills updated.':'Role saved. Add an interview scorecard for this role when you’re ready to import cases.');
    }else if(f.id==='behaviour-form'){
      const behaviours=[...f.querySelectorAll('[data-behaviour]')].map(row=>({
        id:value(row,'behaviour_id'),name:value(row,'behaviour_name'),expectation:value(row,'behaviour_expectation'),
        questionId:value(row,'behaviour_question_id'),stage:value(row,'behaviour_stage'),question:value(row,'behaviour_question')
      }));
      saveEntry('behaviourScorecards',{id:value(f,'behaviour_scorecard_id'),mode:value(f,'mode'),behaviours},behaviourDraft,
        'Core Behaviour Scorecard saved. Use its ID when importing cases.');
    }else if(f.id==='scorecard-form'){
      const role=setup.roles.find(r=>roleKey(r)===value(f,'role'));
      const questions=[...f.querySelectorAll('[data-question]')].map(readQuestion);
      saveEntry('scorecards',{id:value(f,'scorecard_id'),name:value(f,'scorecard_name'),roleId:role.id,roleVersion:role.version,complete:yes(f,'complete'),questions},scoreDraft,'Interview scorecard saved. You can now import cases.');
    }
  });
  areaEl.addEventListener('change',async e=>{
    if(e.target.name==='role'){
      const f=e.target.form, next=setup.roles.find(r=>roleKey(r)===e.target.value);
      const rows=f.querySelector('#scorecard-questions');
      const saved=[...rows.querySelectorAll('[data-question]')].map(readQuestion);
      rows.innerHTML=saved.map(q=>questionRow(next,q)).join('');
    }
    if(e.target.id!=='setup-workbook'||blocked)return;
    const file=e.target.files[0];if(!file)return;
    try {
      const defs=deriveSetup(await readWorkbook(file,['Requirements','Plans','Questions']));
      save(defs,'Role and scorecard setup copied. No case data was imported.');
    }catch(error){message.textContent=friendly(error.message);}
    finally{e.target.value='';}
  });
  window.addEventListener('storage',e=>{
    if(e.key!==setupKey&&e.key!==null)return;
    try {setup=load();blocked=false;roleDraft=null;scoreDraft=null;behaviourDraft=null;render();update();}
    catch(error){blocked=true;message.textContent=error.message;update();}
  });
  render();update();show(!fresh&&setup.scorecards.some(card=>!card.archived)?'cases':'setup');
  return {
    current:()=>setup,
    markUsed(model,expected){
      const current=load();
      if(JSON.stringify(current)!==JSON.stringify(expected))throw new Error('Setup changed after the workbook was checked. Choose the workbook again.');
      const next=markSetupUsed(current,model);
      localStorage.setItem(setupKey,JSON.stringify(next));
      setup=next;roleDraft=null;scoreDraft=null;behaviourDraft=null;render();update();
    }
  };
}
