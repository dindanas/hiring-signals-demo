// Fictional data for the Hiring Signals demo.
export const fixtures = {
  criteria: [
    {"id":"PRODUCT-1","topic":{"assessment":"Choose one of three requests when there’s only time to build one.","stage":"Role interview"},"title":"Product prioritisation","scope":"Product Manager","stage":"Role interview","bar":"v1 · Release planning","role":"Product Manager","scorecard":"SC-PRODUCT-1","standard":"Given three competing requests and time for one, pick what to ship, explain why, and name what can wait.","requirement":"Decide what to ship first and what can wait.","rubric":["Chooses one request, explains why and says what waits.","Chooses one but leaves the reasoning or trade-off unclear.","Does not make a choice within the capacity limit."]},
    {"id":"SALES-1","topic":{"assessment":"Build a qualified prospect list, tailor outreach and explain how to keep pipeline moving.","stage":"Role interview"},"title":"Lead generation","scope":"Business Development Representative","stage":"Role interview","bar":"v1 · Prospecting","role":"Business Development Representative","scorecard":"SC-SALES-1","standard":"Build a qualified prospect list, tailor outreach and explain how to keep pipeline moving.","requirement":"Find and prioritise companies that match the target customer.","rubric":["Selects suitable prospects and prioritises them using evidence.","Finds plausible prospects but cannot explain the order or evidence.","Builds a list without a clear fit or prioritisation rule."]},
    {"id":"SUPPORT-1","topic":{"assessment":"A scenario on prioritising requests and routing escalations.","stage":"Role interview"},"title":"Prioritising and escalating support cases","scope":"Customer Support Representative","stage":"Role interview","bar":"v1 · Triage","role":"Customer Support Representative","scorecard":"SC-SUPPORT-1","standard":"Prioritize by impact and urgency and document the route for ambiguous escalations.","requirement":"Decide what’s urgent and who should take escalated cases.","rubric":["Prioritises by impact and urgency and confirms an escalation owner.","Chooses a sensible priority but leaves ownership unconfirmed.","Misjudges urgency or leaves the escalation without a credible route."]},
    {"id":"SALES-2","title":"Lead qualification","role":"Business Development Representative","scope":"Business Development Representative","stage":"Role interview","scorecard":"SC-SALES-2","bar":"Lead qualification exercise","standard":"Assess buyer fit, need and timing in a mock discovery call. The interview does not score how the decision is documented for the handover.","requirement":"Check whether the buyer is a good fit, has a real need and is ready to move forward.","rubric":["Checks buyer fit, need and timing before deciding.","Makes a plausible decision but misses one of those checks.","Advances the lead without enough evidence of fit or need."]},
    {"id":"SUPPORT-2","title":"Applying support policies","role":"Customer Support Representative","scope":"Customer Support Representative","stage":"Role interview","scorecard":"SC-SUPPORT-2","bar":"Customer reply exercise","standard":"Use the supplied transfer policy and transaction record to decide what to tell a customer whose transfer failed. Explain which facts support your advice.","requirement":"Check what happened and apply the policy before advising the customer.","rubric":["Uses the supplied policy and case facts to justify the decision.","Finds the applicable rule but misses a relevant check.","Makes a decision the supplied policy or case facts do not support."]},
    {"id":"ENGINEER-1","title":"Debugging issues","role":"Software Engineer","scope":"Software Engineer","stage":"Role interview","scorecard":"SC-ENGINEER-1","bar":"Timed debugging exercise","standard":"Diagnose a bug in an unfamiliar service and explain a fix within 25 minutes, without access to the codebase or logs.","requirement":"Find the cause of a bug and explain how to fix it.","rubric":["Identifies a likely cause and explains a fix and how to verify it.","Identifies a plausible cause but leaves the fix or verification incomplete.","Stops at possible causes without selecting one to investigate."]},
    {"id":"MARKETING-1","title":"Measuring campaign performance","role":"Growth Marketing Specialist","scope":"Growth Marketing Specialist","stage":"Role interview","scorecard":"SC-MARKETING-1","bar":"Campaign measurement exercise","standard":"Choose a success measure, check the tracking and explain how you would compare results with a baseline.","requirement":"Compare results with the campaign goal and starting point.","rubric":["Chooses a relevant measure, checks tracking and uses a baseline.","Chooses a measure but leaves tracking or the comparison unverified.","Cannot explain how to judge the result."]},
    {"id":"SDR-OUTREACH","title":"Outbound outreach","role":"Business Development Representative","scope":"Business Development Representative","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","bar":"Prospect and outreach exercise","standard":"Write a first message that connects an account’s situation to a reason to speak.","requirement":"Write a first message that gives the prospect a reason to reply.","rubric":["Links a specific account fact to a credible reason to reply.","Personalises the message but leaves the reason to reply unclear.","Sends a generic pitch without a relevant reason to talk."]},
    {"id":"CSR-REPLIES","title":"Customer communication","role":"Customer Support Representative","scope":"Customer Support Representative","stage":"Role interview","scorecard":"SC-CSR-REPLIES","bar":"Customer reply exercise","standard":"Explain the decision and next step in language a customer can act on.","requirement":"Explain the decision and what happens next.","rubric":["Clearly states the decision and what the customer can do next.","Explains the decision but leaves the next step unclear.","Leaves the customer unable to tell the outcome or what to do."]},
    {"id":"PM-MEASURE","title":"Defining product success metrics","role":"Product Manager","scope":"Product Manager","stage":"Work sample","scorecard":"SC-PM-MEASURE","bar":"Launch measurement plan","standard":"Choose a success measure and a baseline; explain what could distort the result.","requirement":"Before launch, decide what to measure and what to compare it with.","rubric":["Chooses a relevant measure and baseline and explains a risk to the comparison.","Chooses a useful measure but leaves the baseline or comparison incomplete.","Cannot explain how the measure would show whether the change worked."]},
    {"id":"PM-ALIGN","title":"Agreeing priorities with stakeholders","role":"Product Manager","scope":"Product Manager","stage":"Hiring manager interview","scorecard":"SC-PM-ALIGN","bar":"Stakeholder example","standard":"Describe a disagreement about scope and show how you reached and communicated a decision.","requirement":"Get the people affected to agree what stays in scope and what waits.","rubric":["Explains the trade-off, reaches a decision and communicates it.","Discusses the trade-off but leaves agreement or communication unclear.","Does not reach or communicate a usable decision."]},
    {"id":"ENG-VERIFY","title":"Testing software changes","role":"Software Engineer","scope":"Software Engineer","stage":"Work sample","scorecard":"SC-ENG-VERIFY","bar":"Code review and testing","standard":"Identify an edge case in a patch, then propose a test and a rollout check.","requirement":"Check for problems a change could introduce before it goes live.","rubric":["Identifies a plausible edge case, a test and a rollout check.","Proposes a relevant test but leaves the rollout check unclear.","Cannot say what would catch the regression."]},
    {"id":"ENG-EXPLAIN","title":"Communicating release risks","role":"Software Engineer","scope":"Software Engineer","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","bar":"Release risk discussion","standard":"Explain a release risk, its user impact, and when the team should stop or roll back.","requirement":"Explain who could be affected and when to pause or undo a release.","rubric":["Explains the risk, who is affected and when to stop or roll back.","Describes the risk but leaves the response or trigger unclear.","Names failure modes without explaining their effect on users."]},
    {"id":"MKT-AUDIENCE","title":"Audience targeting","role":"Growth Marketing Specialist","scope":"Growth Marketing Specialist","stage":"Work sample","scorecard":"SC-MKT-AUDIENCE","bar":"Campaign brief","standard":"Pick an audience from the brief, explain why it fits the campaign goal and say who to exclude.","requirement":"Choose who to reach based on the campaign goal.","rubric":["Chooses a relevant audience and explains who to exclude and why.","Chooses a relevant audience but leaves one exclusion insufficiently explained.","Cannot justify the chosen audience against the brief."]},
    {"id":"MKT-DELIVERY","title":"Campaign budget management","role":"Growth Marketing Specialist","scope":"Growth Marketing Specialist","stage":"Hiring manager interview","scorecard":"SC-MKT-DELIVERY","bar":"Channel and budget discussion","standard":"Plan a small campaign across channels, set a spend limit and explain when to pause.","requirement":"Allocate spend across channels and decide when to pause.","rubric":["Sets a spend limit, allocates it by channel and defines when to pause.","Sets a limit but leaves allocation or the pause decision unclear.","Proposes a campaign without a usable spend limit."]},
    {"id":"CULTURE-COMMITMENTS","title":"Follow-through","scope":"Core behaviours","role":null,"companyValue":true,"legacyValue":false,"retired":false,"stage":"Recruiter screen","scorecard":"SC-CULTURE-COMMITMENTS","bar":"Follow-through","standard":"Tell me about a commitment you made to a colleague that was at risk. What did you do, and how did they find out what happened?","requirement":"Stay accountable until the work is done or someone else has clearly taken it on. Keep the people affected informed.","rubric":["Takes ownership, updates people before the deadline and confirms the outcome.","Takes action but updates people only after a prompt or after the deadline.","Leaves the commitment open without updating the people relying on it."]},
    {"id":"CULTURE-RISKS","title":"Raising risks early","scope":"Core behaviours","role":null,"companyValue":true,"legacyValue":false,"retired":false,"stage":"Recruiter screen","scorecard":"SC-CULTURE-RISKS","bar":"Raising risks early","standard":"Tell me about spotting a risk before others did. When did you raise it, and what decision did you ask for?","requirement":"Raise a credible risk early enough for others to decide what to do.","rubric":["Raises the risk early, explains the impact and asks for a decision.","Mentions the concern but does not explain the impact or what needs deciding.","Waits until the risk turns into a problem before telling anyone."]},
    {"id":"CULTURE-MISTAKES","title":"Correcting mistakes","scope":"Core behaviours","role":null,"companyValue":true,"legacyValue":false,"retired":false,"stage":"Recruiter screen","scorecard":"SC-CULTURE-MISTAKES","bar":"Correcting mistakes","standard":"Tell me about a mistake you made that affected someone else. How did you put it right and prevent it happening again?","requirement":"Acknowledge mistakes, limit the impact and prevent a repeat.","rubric":["Owns the mistake, corrects the impact and adds a practical prevention step.","Owns and fixes it but cannot explain how to prevent a repeat.","Leaves others to discover and fix the mistake."]},
    {"id":"CULTURE-FEEDBACK","title":"Acting on feedback","scope":"Core behaviours","role":null,"companyValue":true,"legacyValue":false,"retired":false,"stage":"Recruiter screen","scorecard":"SC-CULTURE-FEEDBACK","bar":"Acting on feedback","standard":"Tell me about feedback that changed how you worked. What did you change, and how did you check if it helped?","requirement":"Make a specific change after feedback and check whether it helped.","rubric":["Names the change and how they checked its effect.","Makes a change but does not check whether it helped.","Acknowledges the feedback without changing the work."]}
  ],
  cases: [
    {"id":"H01","name":"Maya Chen","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H01-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H01-STAGE-ROLE"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Met the lead target and maintained steady outreach across two segments. When an opportunity stalled, she asked the buyer to agree a smaller next step and checked it at the next touchpoint.","reviewSummary":"Met the lead target and agreed a smaller next step when an opportunity stalled.","ref":"H01-PROB-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Checked fit, need and timing before moving leads to Sales in the second-month review.","ref":"H01-WORK-EVIDENCE-SALES-2","probationResult":"yes"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Wrote account-specific messages independently in weekly outreach reviews.","ref":"H01-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H01-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised an incomplete prospect list only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H01-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H01-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H01-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H01-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-02-20","reviewRef":"H01-FINAL-REVIEW"},"conditions":"H01-WORK","extra":["H01-EXCERPT"],"scopedExtras":[{"ref":"H01-EXCERPT","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1"}],"hiringInventory":"SALES-2"},
    {"id":"H02","name":"Theo Bennett","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H02-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H02-STAGE-ROLE"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Development","behaviour":{"finding":"left stalled sales conversations without a next step","focus":"restarting stalled conversations"},"note":"Built the list on time. When prospects went quiet, he waited for a manager to set a next step. Review notes record two stalled opportunities and coaching on how to re-engage them.","reviewSummary":"Built the list on time. Two stalled opportunities needed coaching on re-engagement.","ref":"H02-PROB-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Not recorded","note":"The probation review did not discuss lead qualification.","ref":"H02-WORK-EVIDENCE-SALES-2"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Tested two relevant openers and explained which one earned more useful replies.","ref":"H02-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed reminders to confirm ownership of internal follow-ups. Improved after a weekly review was added.","decision":{"status":"coaching-only","ref":"H02-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H02-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H02-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H02-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H02-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-03-13","reviewRef":"H02-FINAL-REVIEW"},"conditions":"H02-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H03","name":"Amara Okafor","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H03-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H03-STAGE-ROLE"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Working conditions","note":"Missed the initial qualified-lead target. The review records that an assigned territory arrived in week four and that the revised target was met once it was available.","reviewSummary":"Missed the initial lead target and met the revised target.","context":"Territory was assigned in week four after a planning delay.","ref":"H03-PROB-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Checked fit, urgency and buyer needs before progressing leads during supervised and independent calls.","ref":"H03-WORK-EVIDENCE-SALES-2","probationResult":"yes"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Reviewed how often prospects replied in his first month and rewrote an opening line that sounded too generic.","ref":"H03-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H03-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Mentioned an incomplete prospect list but needed prompting to explain the impact.","decision":{"status":"coaching-only","ref":"H03-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H03-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H03-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H03-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-04-24","reviewRef":"H03-FINAL-REVIEW"},"conditions":"H03-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H04","name":"Jonah Reed","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H04-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H04-STAGE-ROLE"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Not recorded","note":"The probation review did not record an observation about finding or prioritising target companies.","ref":"H04-PROB-LEAD-SOURCING"},{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Checked the prospect’s active need and buying timeline in two sampled calls. The final review did not cite this skill.","ref":"H04-WORK-EVIDENCE-SALES-2","probationResult":"yes"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Wrote account-specific messages independently in weekly outreach reviews.","ref":"H04-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Several promised handoffs stayed open without an update.","probationResult":"no","ref":"H04-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H04-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Did not follow up on a duplicate outreach list after it was found; a colleague corrected it.","decision":{"status":"coaching-only","ref":"H04-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H04-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H04-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-06-12","reviewRef":"H04-FINAL-REVIEW","other":[{"skill":"Following up on stalled sales conversations","summary":"Stalled sales conversations repeatedly had no agreed next step, even after coaching.","evidence":"In the final two pipeline reviews, stalled conversations lacked scheduled next steps even after coaching.","use":"cited","assessment":"No separate interview rating recorded for this skill","assessmentRef":"H04-INTERVIEW"}]},"conditions":"H04-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H05","name":"Inez Park","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H05-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H05-STAGE-ROLE"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Met independent triage targets. When ownership was unclear, she opened a coordination thread, kept the customer updated and confirmed an accepting team.","reviewSummary":"Met triage targets and confirmed an owner when responsibility was unclear.","ref":"H05-PROB-SUPPORT-1","decision":{"status":"cited","ref":"H05-DECISION-SUPPORT-1"},"probationResult":"yes"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Verified the payment history and recorded why the policy applied.","ref":"H05-WORK-EVIDENCE-SUPPORT-2","probationResult":"yes"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Improved draft replies after feedback and used clearer timelines in follow-ups.","ref":"H05-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H05-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H05-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H05-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the customer reply after feedback but did not check if the change solved the problem.","decision":{"status":"coaching-only","ref":"H05-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H05-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-02-27","reviewRef":"H05-FINAL-REVIEW"},"conditions":"H05-WORK","extra":[]},
    {"id":"H06","name":"Ravi Shah","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H06-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H06-STAGE-ROLE"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Development","behaviour":{"finding":"left escalations without a clear owner","focus":"escalation ownership"},"note":"Handled routine tickets. Two escalations sat without an owner while he waited for another team to respond. The manager documented coaching on ownership and customer updates.","reviewSummary":"Two escalations sat without an owner. The manager coached ownership and updates.","ref":"H06-PROB-SUPPORT-1","decision":{"status":"cited","ref":"H06-DECISION-SUPPORT-1"},"probationResult":"no"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Checked the transaction history before advising customers about delayed transfers.","ref":"H06-WORK-EVIDENCE-SUPPORT-2","probationResult":"yes"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Sent replies that gave customers a clear next step and avoided repeat questions.","ref":"H06-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the case follow-up would be ready.","decision":{"status":"coaching-only","ref":"H06-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H06-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H06-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H06-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H06-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-04-03","reviewRef":"H06-FINAL-REVIEW"},"conditions":"H06-WORK","extra":["H06-OFFSTAGE"]},
    {"id":"H07","name":"Nia Flores","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H07-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H07-STAGE-ROLE"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Working conditions","note":"Missed the independent triage target during restricted access. After full access was granted, she cleared the independent practice queue to the revised benchmark.","reviewSummary":"Missed the initial independent triage target and met the revised benchmark.","context":"Support tools and queue history became available in week five.","ref":"H07-PROB-SUPPORT-1","decision":{"status":"working-conditions","ref":"H07-DECISION-SUPPORT-1"}},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Checked both the transfer status and the policy before suggesting a retry.","ref":"H07-WORK-EVIDENCE-SUPPORT-2","probationResult":"yes"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Closed routine cases with an explanation and a practical next action.","ref":"H07-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H07-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H07-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H07-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal": "Development","note":"Used the revised wording after feedback but kept leaving the next step out of replies.","ref":"H07-PROB-CULTURE-FEEDBACK","probationResult":"partially"}],"completedAt":"2025-05-08","reviewRef":"H07-FINAL-REVIEW"},"conditions":"H07-WORK","extra":[]},
    {"id":"H08","name":"Lila Moreno","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H08-STAGE-SCREEN"},"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H08-STAGE-ROLE"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Development","behaviour":{"finding":"left escalations without a clear owner","focus":"escalation ownership"},"note":"Correctly classified routine cases. On two ambiguous escalations the ticket remained unowned and the customer missed an update.","reviewSummary":"Triaged routine cases. Two ambiguous escalations stayed unowned and a customer missed an update.","ref":"H08-PROB-SUPPORT-1","decision":{"status":"cited","ref":"H08-DECISION-SUPPORT-1"},"probationResult":"no"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Working conditions","note":"The review also records two planned escalation coaching sessions cancelled during queue coverage shortages.","context":"Two planned coaching sessions were cancelled during queue coverage shortages.","ref":"H08-PROB-SUPPORT-1-COACHING"},{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Applied transfer policy correctly on the sampled cases. The decision noted escalation ownership, not policy checks.","ref":"H08-WORK-EVIDENCE-SUPPORT-2","probationResult":"yes"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Improved draft replies after feedback and used clearer timelines in follow-ups.","ref":"H08-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H08-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised a growing queue backlog only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H08-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H08-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H08-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H08-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-06-26","reviewRef":"H08-FINAL-REVIEW"},"conditions":"H08-WORK","extra":[]},
    {"id":"S09","name":"Ellis Grant","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"S09-STAGE-SCREEN"}},"probation":null,"conditions":null,"extra":[],"hiringInventory":"SALES-2"},
    {"id":"S10","name":"Ari Patel","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT","stages":{"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"S10-STAGE-SCREEN"}},"probation":null,"conditions":null,"extra":[]},
    {"id":"H11","name":"Priya Mehta","role":"Product Manager","roleRef":"ROLE-PRODUCT","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1"}],"ref":"H11-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE"}],"ref":"H11-STAGE-PM-MEASURE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN"}],"ref":"H11-STAGE-PM-ALIGN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H11-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","signal":"Development","behaviour":{"finding":"struggled to choose what to ship first","focus":"choosing what to ship when time is limited","impact":"One launch slipped by three weeks."},"note":"Priya kept three features in scope when the team had time for one. The launch slipped by three weeks.","reviewSummary":"She kept three features in a release the team only had time to build one feature. The launch slipped by three weeks.","ref":"H11-PROB-PRODUCT-1","decision":{"status":"cited","ref":"H11-DECISION-PRODUCT-1"},"probationResult":"no"},{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE","signal":"Observed","note":"Set the launch baseline before release. The decision noted the delay from retaining too much scope, not measurement.","ref":"H11-WORK-EVIDENCE-PM-MEASURE","probationResult":"yes"},{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN","signal":"Observed","note":"Got agreement on what to defer and updated the team before implementation.","ref":"H11-WORK-EVIDENCE-PM-ALIGN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Two partners learned the release date had moved only after the promised delivery date. The review noted late updates separately from choosing what to ship.","decision":{"status":"cited","ref":"H11-DECISION-CULTURE-COMMITMENTS"},"probationResult":"no","ref":"H11-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a launch dependency early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H11-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal": "Development","note":"Corrected a mislabeled metric in the launch report but didn’t tell the teams using the first version.","ref":"H11-PROB-CULTURE-MISTAKES","probationResult":"partially"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H11-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-03-20","reviewRef":"H11-FINAL-REVIEW"},"conditions":"H11-WORK","extra":[]},
    {"id":"H12","name":"Samir Haddad","role":"Product Manager","roleRef":"ROLE-PRODUCT","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1"}],"ref":"H12-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE"}],"ref":"H12-STAGE-PM-MEASURE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN"}],"ref":"H12-STAGE-PM-ALIGN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H12-SHARED-SCREEN"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","signal":"Development","behaviour":{"finding":"struggled to choose what to ship first","focus":"choosing what to ship when time is limited","impact":"One launch shipped on time after a manager helped narrow the scope."},"note":"Samir initially kept every request in the release. The team shipped the key fix on time after his manager helped him decide what could wait.","reviewSummary":"He kept every request in the release. The team shipped the key fix on time after his manager helped decide what could wait.","ref":"H12-PROB-PRODUCT-1","decision":{"status":"cited","ref":"H12-DECISION-PRODUCT-1"},"probationResult":"no"},{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE","signal":"Development","note":"Released the identity verification change without recording the previous completion rate. The team could not tell whether completion improved.","ref":"H12-WORK-EVIDENCE-PM-MEASURE","decision":{"status":"cited","ref":"H12-REVIEW-PM-MEASURE"},"probationResult":"no"},{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN","signal":"Development","note":"Initially left the scope decision open. After feedback he circulated a decision agreed with Engineering.","ref":"H12-WORK-EVIDENCE-PM-ALIGN","decision":{"status":"coaching-only","ref":"H12-REVIEW-PM-ALIGN"},"probationResult":"partially"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed release plan and closed the loop with colleagues.","probationResult":"yes","ref":"H12-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a launch dependency early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H12-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H12-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the planning brief after feedback but did not check if the change solved the problem.","decision":{"status":"cited","ref":"H12-DECISION-CULTURE-FEEDBACK"},"probationResult":"no","ref":"H12-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-08-28","reviewRef":"H12-FINAL-REVIEW"},"conditions":"H12-WORK","extra":[]},
    {"id":"H13","name":"Nina Costa","role":"Product Manager","roleRef":"ROLE-PRODUCT","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1"}],"ref":"H13-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE"}],"ref":"H13-STAGE-PM-MEASURE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN"}],"ref":"H13-STAGE-PM-ALIGN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H13-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","signal":"Observed","note":"Nina fixed a checkout problem before starting a redesign. She agreed what could wait with the team, and the fix shipped on time.","reviewSummary":"She put a checkout fix ahead of a redesign. She agreed what could wait, and the fix shipped on time.","ref":"H13-PROB-PRODUCT-1","decision":{"status":"cited","ref":"H13-DECISION-PRODUCT-1"},"probationResult":"yes"},{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE","signal":"Development","note":"The activation change shipped without an agreed success threshold. The team tracked uptake but could not judge whether the change worked.","ref":"H13-WORK-EVIDENCE-PM-MEASURE","probationResult":"no"},{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN","signal":"Observed","note":"Resolved a disagreement about a launch dependency and confirmed the decision in writing.","ref":"H13-WORK-EVIDENCE-PM-ALIGN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed release plan and closed the loop with colleagues.","probationResult":"yes","ref":"H13-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised a launch dependency only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H13-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H13-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H13-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H13-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-12-04","reviewRef":"H13-FINAL-REVIEW"},"conditions":"H13-WORK","extra":[]},
    {"id":"H21","name":"Alba Ortiz","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H21-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H21-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"In two reviewed calls, checked fit, need and timing before qualifying the leads. The notes sent to Sales were incomplete.","ref":"H21-PROB-SALES-2","probationResult":"yes"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Met the first two prospect-list targets. The probation decision noted handover notes, not lead sourcing.","ref":"H21-WORK-EVIDENCE-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Reviewed how often prospects replied in his first month and rewrote an opening line that sounded too generic.","ref":"H21-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H21-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H21-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H21-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H21-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-08-21","other":[{"skill":"Lead qualification documentation","use":"cited","evidence":"Three prospects reached Sales without notes on urgency or fit. The probation decision noted those handovers.","observation":"gap"},{"skill":"Handover ownership (historical)","use":"cited","evidence":"Passed leads to the Sales queue without a named owner confirming receipt. The review noted this separately from incomplete qualification notes.","ref":"H21-PROB-CULTURE-HANDOVER"}],"reviewRef":"H21-FINAL-REVIEW"},"conditions":"H21-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H22","name":"Daniel Price","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H22-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H22-SHARED-SCREEN"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Confirmed buyer need and timing in sampled calls. Sales returned the leads for incomplete notes, not incorrect qualification.","ref":"H22-PROB-SALES-2","probationResult":"yes"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Added qualified companies to the prospect list in consecutive weekly reviews.","ref":"H22-WORK-EVIDENCE-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Wrote account-specific messages independently in weekly outreach reviews.","ref":"H22-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Missed two agreed updates to Sales. The review noted the missed commitments alongside the handover documentation gap.","decision":{"status":"cited","ref":"H22-DECISION-CULTURE-COMMITMENTS"},"probationResult":"no","ref":"H22-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Not recorded","note":"No observation recorded for this behaviour.","ref":"H22-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H22-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H22-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-10-17","other":[{"skill":"Lead qualification documentation","use":"cited","evidence":"Sales returned four leads because the handover did not say what each buyer needed. That contributed to the development plan.","observation":"gap"}],"reviewRef":"H22-FINAL-REVIEW"},"conditions":"H22-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H23","name":"Noor Ahmed","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H23-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H23-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Recorded why three buyers met the fit, need and timing checks and paused a lead without a decision date.","ref":"H23-PROB-SALES-2","probationResult":"yes"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Used new account information to revise the list before starting outreach.","ref":"H23-WORK-EVIDENCE-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Tested two relevant openers and explained which one earned more useful replies.","ref":"H23-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the prospect list would be ready.","decision":{"status":"coaching-only","ref":"H23-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H23-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H23-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Corrected a duplicate outreach list after feedback but left no check to catch it next time.","decision":{"status":"coaching-only","ref":"H23-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H23-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H23-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-12-11","reviewRef":"H23-FINAL-REVIEW"},"conditions":"H23-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H24","name":"Tomas Vega","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H24-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H24-SHARED-SCREEN"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Left weak-fit prospects in discovery until the buyer confirmed a problem and a purchase window.","ref":"H24-PROB-SALES-2","probationResult":"yes"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Built a focused prospect list in the first month and removed accounts without a viable buyer.","ref":"H24-WORK-EVIDENCE-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Reviewed how often prospects replied in his first month and rewrote an opening line that sounded too generic.","ref":"H24-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H24-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised an incomplete prospect list only after the team had already missed its chance to respond.","decision":{"status":"cited","ref":"H24-DECISION-CULTURE-RISKS"},"probationResult":"no","ref":"H24-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H24-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Acknowledged the feedback on the call summary but repeated the same issue on the next one.","decision":{"status":"coaching-only","ref":"H24-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H24-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-02-13","other":[{"skill":"Lead qualification documentation","use":"coaching-only","evidence":"One handover omitted budget information. It was corrected and did not contribute to the probation decision.","observation":"gap"}],"reviewRef":"H24-FINAL-REVIEW"},"conditions":"H24-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H25","name":"Mae Collins","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H25-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H25-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Confirmed the buying window and active need in sampled leads before deciding which to progress.","ref":"H25-PROB-SALES-2","probationResult":"yes"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Added qualified companies to the prospect list in consecutive weekly reviews.","ref":"H25-WORK-EVIDENCE-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Wrote account-specific messages independently in weekly outreach reviews.","ref":"H25-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal": "Development","note":"Sent the agreed prospect list but only confirmed who would take the next steps after a reminder.","ref":"H25-PROB-CULTURE-COMMITMENTS","probationResult":"partially"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H25-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H25-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H25-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-04-23","reviewRef":"H25-FINAL-REVIEW"},"conditions":"H25-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H26","name":"Lucia Rivas","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H26-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H26-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Working conditions","note":"No live discovery calls were available to review until the account list and CRM permissions arrived.","ref":"H26-PROB-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"","ref":"H26-WORK-EVIDENCE-SALES-1","probationResult":"yes"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Working conditions","note":"Access to the email tooling was delayed, so the first outbound target was excluded from the review.","ref":"H26-WORK-EVIDENCE-SDR-OUTREACH","decision":{"status":"working-conditions","ref":"H26-REVIEW-SDR-OUTREACH"}},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H26-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H26-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H26-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H26-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-06-11","reviewRef":"H26-FINAL-REVIEW"},"conditions":"H26-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H27","name":"Leo Martins","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H27-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H27-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Not recorded","note":"The review discussed outreach reply rates but recorded no lead qualification observation.","ref":"H27-PROB-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Development","note":"Prospect lists still included companies outside the target market after feedback.","ref":"H27-WORK-EVIDENCE-SALES-1","decision":{"status":"cited","ref":"H27-FINAL-DECISION-SALES-1"},"probationResult":"no"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Consistently gave prospects a clear reason to reply.","ref":"H27-WORK-EVIDENCE-SDR-OUTREACH","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H27-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised an incomplete prospect list only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H27-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H27-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H27-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H27-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-09-10","reviewRef":"H27-FINAL-REVIEW"},"conditions":"H27-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H28","name":"Fatima Saleh","role":"Business Development Representative","roleRef":"ROLE-SALES","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SALES-2","scorecard":"SC-SALES-2"},{"criterion":"SALES-1","scorecard":"SC-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH"}],"ref":"H28-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H28-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SALES-2","scorecard":"SC-SALES-2","signal":"Observed","note":"Confirmed fit, need and buying window on sampled calls in a new segment before passing the leads to Sales.","ref":"H28-PROB-SALES-2","probationResult":"yes"},{"criterion":"SALES-1","scorecard":"SC-SALES-1","signal":"Observed","note":"Added qualified companies to the prospect list in consecutive weekly reviews.","ref":"H28-WORK-EVIDENCE-SALES-1"},{"criterion":"SDR-OUTREACH","scorecard":"SC-SDR-OUTREACH","signal":"Observed","note":"Wrote account-specific messages independently in weekly outreach reviews.","ref":"H28-WORK-EVIDENCE-SDR-OUTREACH"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed prospect list and closed the loop with colleagues.","probationResult":"yes","ref":"H28-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H28-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Corrected a duplicate outreach list after feedback but left no check to catch it next time.","decision":{"status":"coaching-only","ref":"H28-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H28-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H28-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-11-19","reviewRef":"H28-FINAL-REVIEW"},"conditions":"H28-WORK","extra":[],"hiringInventory":"SALES-2"},
    {"id":"H29","name":"Ava Lewis","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H29-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H29-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Development","note":"Told customers to retry transfers before checking whether the originals were still pending. One customer started a second transfer.","ref":"H29-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H29-DECISION-SUPPORT-2"},"summary":"Missed policy checks before advising customers","probationResult":"no"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Moved an urgent ticket ahead of routine requests and confirmed the handover.","ref":"H29-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Gave clear next steps in audited replies. The concern was advice given without checking transfer status, not writing quality.","ref":"H29-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Promised Payments Operations an update on two delayed transfers, but only sent the updates after they chased. This was separate from the advice given to customers.","decision":{"status":"cited","ref":"H29-DECISION-CULTURE-COMMITMENTS"},"probationResult":"no","ref":"H29-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H29-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H29-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the customer reply after feedback but did not check if the change solved the problem.","decision":{"status":"coaching-only","ref":"H29-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H29-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-07-18","reviewRef":"H29-FINAL-REVIEW"},"conditions":"H29-WORK","extra":[]},
    {"id":"H30","name":"Mateo Gil","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H30-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H30-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Development","note":"After coaching, two sampled replies still advised customers to retry without checking whether the original transfers were pending.","ref":"H30-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H30-DECISION-SUPPORT-2"},"probationResult":"no"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Prioritised urgent cases and checked the receiving team accepted escalations.","ref":"H30-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Sent replies that gave customers a clear next step and avoided repeat questions.","ref":"H30-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the case follow-up would be ready.","decision":{"status":"coaching-only","ref":"H30-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H30-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H30-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H30-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H30-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-09-12","reviewRef":"H30-FINAL-REVIEW","other":[{"skill":"Handover ownership (historical)","use":"cited","evidence":"Named a likely owner for the customer escalation but did not confirm who had accepted it.","ref":"H30-PROB-CULTURE-HANDOVER"}]},"conditions":"H30-WORK","extra":[]},
    {"id":"H31","name":"Imani Brooks","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H31-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H31-SHARED-SCREEN"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Development","note":"Advised customers to retry two delayed transfers without checking the transaction record. Both were still pending.","ref":"H31-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H31-DECISION-SUPPORT-2"},"probationResult":"no"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Development","note":"Escalation ownership improved by week three after feedback.","ref":"H31-WORK-EVIDENCE-SUPPORT-1","decision":{"status":"coaching-only","ref":"H31-REVIEW-SUPPORT-1"}},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Closed routine cases with an explanation and a practical next action.","ref":"H31-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H31-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H31-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H31-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Not recorded","note":"No observation recorded for this behaviour.","ref":"H31-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-11-28","reviewRef":"H31-FINAL-REVIEW"},"conditions":"H31-WORK","extra":[]},
    {"id":"H32","name":"Hugo Martin","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H32-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H32-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Checked payment history and the transfer status before responding.","ref":"H32-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H32-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Moved an urgent ticket ahead of routine requests and confirmed the handover.","ref":"H32-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Improved draft replies after feedback and used clearer timelines in follow-ups.","ref":"H32-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H32-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Mentioned a growing queue backlog but needed prompting to explain the impact.","decision":{"status":"coaching-only","ref":"H32-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H32-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H32-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H32-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-01-16","reviewRef":"H32-FINAL-REVIEW"},"conditions":"H32-WORK","extra":[]},
    {"id":"H33","name":"Mina Ho","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H33-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H33-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Checked transfer exceptions and documented why each applied.","ref":"H33-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H33-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Prioritised urgent cases and checked the receiving team accepted escalations.","ref":"H33-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Sent replies that gave customers a clear next step and avoided repeat questions.","ref":"H33-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H33-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H33-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Did not follow up on a wrongly closed case after it was found; a colleague corrected it.","decision":{"status":"coaching-only","ref":"H33-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H33-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H33-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-02-20","reviewRef":"H33-FINAL-REVIEW"},"conditions":"H33-WORK","extra":[]},
    {"id":"H34","name":"Erik Holm","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H34-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H34-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal": "Observed","note":"Once access was enabled, checked transfer status before advising customers whether to retry.","ref":"H34-PROB-SUPPORT-2","decision":{"status":"working-conditions","ref":"H34-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Working conditions","note":"Could not fully own cases before transaction access was granted. The review did not count that period.","ref":"H34-WORK-EVIDENCE-SUPPORT-1","decision":{"status":"working-conditions","ref":"H34-REVIEW-SUPPORT-1"}},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Closed routine cases with an explanation and a practical next action.","ref":"H34-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H34-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal": "Development","note":"Flagged a growing queue before handover but didn’t explain which cases were at risk.","ref":"H34-PROB-CULTURE-RISKS","probationResult":"partially"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H34-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H34-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-03-19","reviewRef":"H34-FINAL-REVIEW"},"conditions":"H34-WORK","extra":[]},
    {"id":"H35","name":"Jade Okoye","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H35-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H35-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Development","note":"Once needed a reminder to check the original transfer before replying.","ref":"H35-PROB-SUPPORT-2","decision":{"status":"coaching-only","ref":"H35-DECISION-SUPPORT-2"},"probationResult":"partially"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Moved an urgent ticket ahead of routine requests and confirmed the handover.","ref":"H35-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Improved draft replies after feedback and used clearer timelines in follow-ups.","ref":"H35-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the case follow-up would be ready.","decision":{"status":"coaching-only","ref":"H35-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H35-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H35-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Corrected a wrongly closed case after feedback but left no check to catch it next time.","decision":{"status":"coaching-only","ref":"H35-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H35-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H35-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-04-16","reviewRef":"H35-FINAL-REVIEW"},"conditions":"H35-WORK","extra":[]},
    {"id":"H36","name":"Nico Rossi","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H36-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H36-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Verified the decline reason before advising the customer.","ref":"H36-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H36-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Prioritised urgent cases and checked the receiving team accepted escalations.","ref":"H36-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Sent replies that gave customers a clear next step and avoided repeat questions.","ref":"H36-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H36-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H36-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H36-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the customer reply after feedback but did not check if the change solved the problem.","decision":{"status":"coaching-only","ref":"H36-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H36-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-05-22","reviewRef":"H36-FINAL-REVIEW"},"conditions":"H36-WORK","extra":[]},
    {"id":"H37","name":"Emma Berg","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H37-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H37-SHARED-SCREEN"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Development","note":"Needed a second review after advising a customer without checking whether the transfer was still pending.","ref":"H37-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H37-DECISION-SUPPORT-2"},"probationResult":"no"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Kept a named owner on unresolved cases in the queue review.","ref":"H37-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Closed routine cases with an explanation and a practical next action.","ref":"H37-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Payments Operations had to chase two promised updates. The manager noted this as a separate development point.","decision":{"status":"cited","ref":"H37-DECISION-CULTURE-COMMITMENTS"},"probationResult":"no","ref":"H37-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised a growing queue backlog only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H37-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H37-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H37-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H37-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-06-26","reviewRef":"H37-FINAL-REVIEW"},"conditions":"H37-WORK","extra":[]},
    {"id":"H38","name":"Yara Ali","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H38-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H38-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Checked the transaction history and routed a genuine exception to the right team.","ref":"H38-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H38-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Moved an urgent ticket ahead of routine requests and confirmed the handover.","ref":"H38-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Improved draft replies after feedback and used clearer timelines in follow-ups.","ref":"H38-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H38-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H38-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H38-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H38-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-07-24","reviewRef":"H38-FINAL-REVIEW"},"conditions":"H38-WORK","extra":[]},
    {"id":"H39","name":"Sam Kelly","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H39-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H39-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Recorded why a transfer couldn’t be retried and did not need rework.","ref":"H39-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H39-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Prioritised urgent cases and checked the receiving team accepted escalations.","ref":"H39-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Observed","note":"Sent replies that gave customers a clear next step and avoided repeat questions.","ref":"H39-WORK-EVIDENCE-CSR-REPLIES","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed case follow-up and closed the loop with colleagues.","probationResult":"yes","ref":"H39-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Mentioned a growing queue backlog but needed prompting to explain the impact.","decision":{"status":"coaching-only","ref":"H39-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H39-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H39-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H39-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-09-18","reviewRef":"H39-FINAL-REVIEW"},"conditions":"H39-WORK","extra":[]},
    {"id":"H40","name":"Celia Torres","role":"Customer Support Representative","roleRef":"ROLE-SUPPORT-2","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES"}],"ref":"H40-STAGE-ROLE"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H40-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","signal":"Observed","note":"Resolved cases with incomplete transfer details by checking the transaction record.","ref":"H40-PROB-SUPPORT-2","decision":{"status":"cited","ref":"H40-DECISION-SUPPORT-2"},"probationResult":"yes"},{"criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","signal":"Observed","note":"Kept a named owner on unresolved cases in the queue review.","ref":"H40-WORK-EVIDENCE-SUPPORT-1"},{"criterion":"CSR-REPLIES","scorecard":"SC-CSR-REPLIES","signal":"Not recorded","note":"No reply samples were attached to the final review.","ref":"H40-WORK-EVIDENCE-CSR-REPLIES"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Missed the agreed date for the case follow-up and left colleagues to find out for themselves.","decision":{"status":"coaching-only","ref":"H40-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H40-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a growing queue backlog early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H40-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Did not follow up on a wrongly closed case after it was found; a colleague corrected it.","decision":{"status":"coaching-only","ref":"H40-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H40-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H40-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-11-13","reviewRef":"H40-FINAL-REVIEW"},"conditions":"H40-WORK","extra":[]},
    {"id":"H41","name":"Owen Patel","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H41-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H41-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H41-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H41-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Used a failing test to find and fix a configuration bug.","ref":"H41-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H41-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Used a regression test and a rollout check on consecutive changes.","ref":"H41-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Summarised an incident in terms of user impact and next steps.","ref":"H41-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H41-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H41-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H41-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the code review after feedback but did not check if the change solved the problem.","decision":{"status":"coaching-only","ref":"H41-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H41-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-02-27","reviewRef":"H41-FINAL-REVIEW"},"conditions":"H41-WORK","extra":[]},
    {"id":"H42","name":"Mila Novak","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H42-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H42-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H42-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H42-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Independently traced duplicate payment notifications through logs and added a regression test.","ref":"H42-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H42-DECISION-ENGINEER-1"},"summary":"Debugged an unfamiliar issue without help","independent":true,"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Added regression and rollout checks to the independent fix in the second month.","ref":"H42-WORK-EVIDENCE-ENG-VERIFY","decision":{"status":"cited","ref":"H42-REVIEW-ENG-VERIFY"},"probationResult":"yes"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Explained the release risk and rollback action in a cross-team review.","ref":"H42-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the patch would be ready.","decision":{"status":"coaching-only","ref":"H42-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H42-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H42-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H42-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H42-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-04-17","reviewRef":"H42-FINAL-REVIEW"},"conditions":"H42-WORK","extra":[]},
    {"id":"H43","name":"Nadia Yusuf","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H43-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H43-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H43-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H43-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Reproduced an invoice rounding bug and checked related calculations.","ref":"H43-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H43-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Verified the patch in staging, but the final review did not discuss release checks.","ref":"H43-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Recorded what to monitor and when to stop the rollout.","ref":"H43-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H43-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H43-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H43-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H43-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-05-29","reviewRef":"H43-FINAL-REVIEW"},"conditions":"H43-WORK","extra":[]},
    {"id":"H44","name":"Jonas Meyer","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H44-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H44-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H44-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H44-SHARED-SCREEN"}},"probation":{"outcome":"Pass with development areas","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Development","note":"Could fix known configuration faults, but needed a teammate to isolate the cause of two intermittent jobs before he could fix them.","ref":"H44-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H44-DECISION-ENGINEER-1"},"probationResult":"no"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Used a regression test and a rollout check on consecutive changes.","ref":"H44-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Summarised an incident in terms of user impact and next steps.","ref":"H44-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H44-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised a slow database migration only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H44-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H44-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H44-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H44-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-07-24","reviewRef":"H44-FINAL-REVIEW"},"conditions":"H44-WORK","extra":[]},
    {"id":"H45","name":"Aisha Rahman","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H45-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H45-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H45-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H45-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Development","note":"Needed help to narrow down intermittent payment failures when the initial reports lacked enough detail to reproduce them.","ref":"H45-PROB-ENGINEER-1","probationResult":"no"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Added a failing test before the fix and checked the production signal after release.","ref":"H45-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Explained the release risk and rollback action in a cross-team review.","ref":"H45-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H45-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H45-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Corrected an incorrect deployment setting after feedback but left no check to catch it next time.","decision":{"status":"coaching-only","ref":"H45-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H45-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H45-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-09-04","reviewRef":"H45-FINAL-REVIEW"},"conditions":"H45-WORK","extra":[]},
    {"id":"H46","name":"Felix Mora","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H46-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H46-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H46-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H46-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Found a cache invalidation issue and documented the rollback path.","ref":"H46-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H46-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Verified a patch in staging and showed which regression case it covered.","ref":"H46-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Recorded what to monitor and when to stop the rollout.","ref":"H46-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H46-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H46-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H46-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Acknowledged the feedback on the code review but repeated the same issue on the next one.","decision":{"status":"coaching-only","ref":"H46-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H46-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-10-30","reviewRef":"H46-FINAL-REVIEW"},"conditions":"H46-WORK","extra":[]},
    {"id":"H47","name":"Leila Deane","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H47-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H47-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H47-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H47-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Traced notification delays to a configuration change and verified recovery.","ref":"H47-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H47-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Used a regression test and a rollout check on consecutive changes.","ref":"H47-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Summarised an incident in terms of user impact and next steps.","ref":"H47-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Missed the agreed date for the patch and left colleagues to find out for themselves.","decision":{"status":"coaching-only","ref":"H47-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H47-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H47-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Not recorded","note":"No observation recorded for this behaviour.","ref":"H47-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H47-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-12-18","reviewRef":"H47-FINAL-REVIEW"},"conditions":"H47-WORK","extra":[]},
    {"id":"H48","name":"Marek Zielinski","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H48-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H48-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H48-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H48-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Development","note":"In the final month, a teammate still had to reproduce two unfamiliar incidents and isolate the cause before he could proceed.","ref":"H48-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H48-DECISION-ENGINEER-1"},"probationResult":"no"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Development","note":"Needed a second review to check staging results before release; kept as a coaching point.","ref":"H48-WORK-EVIDENCE-ENG-VERIFY","decision":{"status":"coaching-only","ref":"H48-REVIEW-ENG-VERIFY"}},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Explained the release risk and rollback action in a cross-team review.","ref":"H48-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H48-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H48-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Did not follow up on an incorrect deployment setting after it was found; a colleague corrected it.","decision":{"status":"cited","ref":"H48-DECISION-CULTURE-MISTAKES"},"probationResult":"no","ref":"H48-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the code review after feedback but did not check if the change solved the problem.","decision":{"status":"coaching-only","ref":"H48-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H48-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-02-12","reviewRef":"H48-FINAL-REVIEW"},"conditions":"H48-WORK","extra":[]},
    {"id":"H49","name":"Rosa Mendes","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H49-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H49-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H49-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H49-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Reproduced an intermittent checkout error, traced it to a missing configuration value and verified the fix with a regression test.","ref":"H49-PROB-ENGINEER-1","decision":{"status":"working-conditions","ref":"H49-DECISION-ENGINEER-1"},"probationResult":"yes","independent":true},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Verified a patch in staging and showed which regression case it covered.","ref":"H49-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Recorded what to monitor and when to stop the rollout.","ref":"H49-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H49-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised a slow database migration only after the team had already missed its chance to respond.","decision":{"status":"coaching-only","ref":"H49-DECISION-CULTURE-RISKS"},"probationResult":"partially","ref":"H49-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H49-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H49-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-04-02","reviewRef":"H49-FINAL-REVIEW"},"conditions":"H49-WORK","extra":[]},
    {"id":"H50","name":"Kofi Mensah","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H50-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H50-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H50-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H50-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Development","note":"Needed another engineer to establish a reproduction and isolate the cause of two failed payment jobs with unclear symptoms.","ref":"H50-PROB-ENGINEER-1","probationResult":"no"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Used a regression test and a rollout check on consecutive changes.","ref":"H50-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Explained when to stop the rollout and who to contact if retries spiked.","ref":"H50-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H50-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H50-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Did not follow up on an incorrect deployment setting after it was found; a colleague corrected it.","decision":{"status":"coaching-only","ref":"H50-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H50-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H50-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-05-14","reviewRef":"H50-FINAL-REVIEW"},"conditions":"H50-WORK","extra":[]},
    {"id":"H51","name":"Liv Svensson","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H51-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H51-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H51-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H51-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Triaged and tested fixes for two unrelated integration failures.","ref":"H51-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H51-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Added a failing test before the fix and checked the production signal after release.","ref":"H51-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Explained the release risk and rollback action in a cross-team review.","ref":"H51-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H51-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Not recorded","note":"No observation recorded for this behaviour.","ref":"H51-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H51-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H51-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-06-25","reviewRef":"H51-FINAL-REVIEW"},"conditions":"H51-WORK","extra":[]},
    {"id":"H52","name":"Aria Khan","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H52-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H52-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H52-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H52-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Diagnosed familiar issues but still needed help with unfamiliar ones.","ref":"H52-PROB-ENGINEER-1","decision":{"status":"coaching-only","ref":"H52-DECISION-ENGINEER-1"},"probationResult":"partially"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Development","note":"After paired practice, two changes went to staging without the agreed regression checks; the same issue was caught again in review.","ref":"H52-WORK-EVIDENCE-ENG-VERIFY","decision":{"status":"cited","ref":"H52-FINAL-DECISION-ENG-VERIFY"},"probationResult":"no"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Recorded what to monitor and when to stop the rollout.","ref":"H52-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the patch would be ready.","decision":{"status":"coaching-only","ref":"H52-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H52-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H52-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Corrected an incorrect deployment setting after feedback but left no check to catch it next time.","decision":{"status":"coaching-only","ref":"H52-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H52-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the code review after feedback but did not check if the change solved the problem.","decision":{"status":"cited","ref":"H52-DECISION-CULTURE-FEEDBACK"},"probationResult":"no","ref":"H52-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-08-06","reviewRef":"H52-FINAL-REVIEW"},"conditions":"H52-WORK","extra":[]},
    {"id":"H53","name":"Bruno Costa","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H53-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H53-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H53-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H53-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Found and corrected inconsistent feature settings across deployments.","ref":"H53-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H53-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Used a regression test and a rollout check on consecutive changes.","ref":"H53-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Summarised an incident in terms of user impact and next steps.","ref":"H53-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed patch and closed the loop with colleagues.","probationResult":"yes","ref":"H53-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H53-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H53-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Acknowledged the feedback on the code review but repeated the same issue on the next one.","decision":{"status":"coaching-only","ref":"H53-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H53-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-09-24","reviewRef":"H53-FINAL-REVIEW"},"conditions":"H53-WORK","extra":[]},
    {"id":"H54","name":"Tessa Lin","role":"Software Engineer","roleRef":"ROLE-ENGINEER-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1"}],"ref":"H54-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY"}],"ref":"H54-STAGE-ENG-VERIFY"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN"}],"ref":"H54-STAGE-ENG-EXPLAIN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H54-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","signal":"Observed","note":"Verified a fix for intermittent timeouts without introducing extra retries.","ref":"H54-PROB-ENGINEER-1","decision":{"status":"cited","ref":"H54-DECISION-ENGINEER-1"},"probationResult":"yes"},{"criterion":"ENG-VERIFY","scorecard":"SC-ENG-VERIFY","signal":"Observed","note":"Added a failing test before the fix and checked the production signal after release.","ref":"H54-WORK-EVIDENCE-ENG-VERIFY"},{"criterion":"ENG-EXPLAIN","scorecard":"SC-ENG-EXPLAIN","signal":"Observed","note":"Explained the release risk and rollback action in a cross-team review.","ref":"H54-WORK-EVIDENCE-ENG-EXPLAIN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal": "Development","note":"Finished the regression checks but only sent the promised update after a reminder.","ref":"H54-PROB-CULTURE-COMMITMENTS","probationResult":"partially"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a slow database migration early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H54-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H54-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next code review and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H54-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-11-26","reviewRef":"H54-FINAL-REVIEW"},"conditions":"H54-WORK","extra":[]},
    {"id":"H55","name":"Eva Laurent","role":"Product Manager","roleRef":"ROLE-PRODUCT","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1"}],"ref":"H55-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE"}],"ref":"H55-STAGE-PM-MEASURE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN"}],"ref":"H55-STAGE-PM-ALIGN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H55-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","signal":"Observed","note":"Put an order accuracy fix first and agreed a later date for the report.","ref":"H55-PROB-PRODUCT-1","decision":{"status":"cited","ref":"H55-DECISION-PRODUCT-1"},"probationResult":"yes"},{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE","signal":"Observed","note":"Spotted a tracking issue at the second-month review and corrected the baseline.","ref":"H55-WORK-EVIDENCE-PM-MEASURE"},{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN","signal":"Observed","note":"Resolved a disagreement about a launch dependency and confirmed the decision in writing.","ref":"H55-WORK-EVIDENCE-PM-ALIGN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed release plan and closed the loop with colleagues.","probationResult":"yes","ref":"H55-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged a launch dependency early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H55-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H55-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H55-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-04-30","reviewRef":"H55-FINAL-REVIEW"},"conditions":"H55-WORK","extra":[]},
    {"id":"H56","name":"Idris Walker","role":"Product Manager","roleRef":"ROLE-PRODUCT","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1"}],"ref":"H56-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE"}],"ref":"H56-STAGE-PM-MEASURE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN"}],"ref":"H56-STAGE-PM-ALIGN"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H56-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","signal":"Observed","note":"Kept the most important feature in scope when capacity changed.","ref":"H56-PROB-PRODUCT-1","decision":{"status":"cited","ref":"H56-DECISION-PRODUCT-1"},"probationResult":"yes"},{"criterion":"PM-MEASURE","scorecard":"SC-PM-MEASURE","signal":"Development","note":"Two account setup changes went live without a workable success measure or baseline, including after the first plan was reviewed.","ref":"H56-WORK-EVIDENCE-PM-MEASURE","decision":{"status":"cited","ref":"H56-FINAL-DECISION-PM-MEASURE"},"probationResult":"no"},{"criterion":"PM-ALIGN","scorecard":"SC-PM-ALIGN","signal":"Observed","note":"Got agreement on what to defer and updated the team before implementation.","ref":"H56-WORK-EVIDENCE-PM-ALIGN","probationResult":"yes"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed release plan and closed the loop with colleagues.","probationResult":"yes","ref":"H56-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Raised a launch risk after the team lost its chance to adjust the release.","decision":{"status":"cited","ref":"H56-DECISION-CULTURE-RISKS"},"probationResult":"no","ref":"H56-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H56-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H56-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-10-01","reviewRef":"H56-FINAL-REVIEW"},"conditions":"H56-WORK","extra":[]},
    {"id":"H57","name":"Cora Díaz","role":"Growth Marketing Specialist","roleRef":"ROLE-MARKETING-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"MARKETING-1","scorecard":"SC-MARKETING-1"}],"ref":"H57-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"MKT-AUDIENCE","scorecard":"SC-MKT-AUDIENCE"}],"ref":"H57-STAGE-MKT-AUDIENCE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"MKT-DELIVERY","scorecard":"SC-MKT-DELIVERY"}],"ref":"H57-STAGE-MKT-DELIVERY"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H57-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"MARKETING-1","scorecard":"SC-MARKETING-1","signal":"Observed","note":"Found that one campaign drove interest but few qualified registrations.","ref":"H57-PROB-MARKETING-1","decision":{"status":"cited","ref":"H57-DECISION-MARKETING-1"},"probationResult":"yes"},{"criterion":"MKT-AUDIENCE","scorecard":"SC-MKT-AUDIENCE","signal":"Observed","note":"Narrowed the audience before launch based on product usage.","ref":"H57-WORK-EVIDENCE-MKT-AUDIENCE","probationResult":"yes"},{"criterion":"MKT-DELIVERY","scorecard":"SC-MKT-DELIVERY","signal":"Not recorded","note":"Campaign spend was owned by her manager until after probation; there was no independent budget evidence.","ref":"H57-WORK-EVIDENCE-MKT-DELIVERY"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Missed the agreed date for the campaign brief and left colleagues to find out for themselves.","decision":{"status":"coaching-only","ref":"H57-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H57-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged broken campaign tracking early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H57-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Development","note":"Did not follow up on a broken tracking link after it was found; a colleague corrected it.","decision":{"status":"coaching-only","ref":"H57-DECISION-CULTURE-MISTAKES"},"probationResult":"partially","ref":"H57-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next campaign report and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H57-PROB-CULTURE-FEEDBACK"}],"completedAt":"2025-06-19","reviewRef":"H57-FINAL-REVIEW"},"conditions":"H57-WORK","extra":[]},
    {"id":"H58","name":"Bilal Haddad","role":"Growth Marketing Specialist","roleRef":"ROLE-MARKETING-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"MARKETING-1","scorecard":"SC-MARKETING-1"}],"ref":"H58-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"MKT-AUDIENCE","scorecard":"SC-MKT-AUDIENCE"}],"ref":"H58-STAGE-MKT-AUDIENCE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"MKT-DELIVERY","scorecard":"SC-MKT-DELIVERY"}],"ref":"H58-STAGE-MKT-DELIVERY"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H58-SHARED-SCREEN"}},"probation":{"outcome":"Failed probation","observations":[{"criterion":"MARKETING-1","scorecard":"SC-MARKETING-1","signal":"Development","note":"Needed a second review to separate returning customers from new leads.","ref":"H58-PROB-MARKETING-1","decision":{"status":"coaching-only","ref":"H58-DECISION-MARKETING-1"}},{"criterion":"MKT-AUDIENCE","scorecard":"SC-MKT-AUDIENCE","signal":"Development","note":"Was asked to separate new prospects and existing customers in future briefs.","ref":"H58-WORK-EVIDENCE-MKT-AUDIENCE","decision":{"status":"coaching-only","ref":"H58-REVIEW-MKT-AUDIENCE"},"probationResult":"partially"},{"criterion":"MKT-DELIVERY","scorecard":"SC-MKT-DELIVERY","signal":"Development","note":"Two pilot campaigns kept spending after their agreed stop limits, including one after the manager reviewed how to pause it.","ref":"H58-WORK-EVIDENCE-MKT-DELIVERY","decision":{"status":"cited","ref":"H58-FINAL-DECISION-MKT-DELIVERY"},"probationResult":"no"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Observed","note":"Delivered the agreed campaign brief and closed the loop with colleagues.","probationResult":"yes","ref":"H58-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Development","note":"Flagged the risk of exceeding the campaign budget only after the team could no longer stop the spend.","decision":{"status":"cited","ref":"H58-DECISION-CULTURE-RISKS"},"probationResult":"no","ref":"H58-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a broken tracking link, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H58-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Development","note":"Revised the campaign report after feedback but did not check if the change solved the problem.","decision":{"status":"coaching-only","ref":"H58-DECISION-CULTURE-FEEDBACK"},"probationResult":"partially","ref":"H58-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-01-29","reviewRef":"H58-FINAL-REVIEW"},"conditions":"H58-WORK","extra":[]},
    {"id":"H59","name":"Hana Lee","role":"Growth Marketing Specialist","roleRef":"ROLE-MARKETING-1","stages":{"Role interview":{"attended":true,"assignments":[{"criterion":"MARKETING-1","scorecard":"SC-MARKETING-1"}],"ref":"H59-STAGE-ROLE"},"Work sample":{"attended":true,"assignments":[{"criterion":"MKT-AUDIENCE","scorecard":"SC-MKT-AUDIENCE"}],"ref":"H59-STAGE-MKT-AUDIENCE"},"Hiring manager interview":{"attended":true,"assignments":[{"criterion":"MKT-DELIVERY","scorecard":"SC-MKT-DELIVERY"}],"ref":"H59-STAGE-MKT-DELIVERY"},"Recruiter screen":{"attended":true,"assignments":[{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK"}],"ref":"H59-SHARED-SCREEN"}},"probation":{"outcome":"Strong pass","observations":[{"criterion":"MARKETING-1","scorecard":"SC-MARKETING-1","signal":"Observed","note":"Verified the tags before comparing channels and paused one with no qualified sign-ups.","ref":"H59-PROB-MARKETING-1","decision":{"status":"cited","ref":"H59-DECISION-MARKETING-1"},"probationResult":"yes"},{"criterion":"MKT-AUDIENCE","scorecard":"SC-MKT-AUDIENCE","signal":"Observed","note":"Reviewed sign-up quality by audience before repeating the campaign.","ref":"H59-WORK-EVIDENCE-MKT-AUDIENCE","probationResult":"yes"},{"criterion":"MKT-DELIVERY","scorecard":"SC-MKT-DELIVERY","signal":"Observed","note":"Kept expenditure under the cap and documented why one channel was paused.","ref":"H59-WORK-EVIDENCE-MKT-DELIVERY"},{"criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","signal":"Development","note":"Needed a reminder to tell colleagues when the campaign brief would be ready.","decision":{"status":"coaching-only","ref":"H59-DECISION-CULTURE-COMMITMENTS"},"probationResult":"partially","ref":"H59-PROB-CULTURE-COMMITMENTS"},{"criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","signal":"Observed","note":"Flagged broken campaign tracking early, explained what was at risk and asked for a decision.","probationResult":"yes","ref":"H59-PROB-CULTURE-RISKS"},{"criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","signal":"Observed","note":"Reported a broken tracking link, corrected the record and added a check to prevent a repeat.","probationResult":"yes","ref":"H59-PROB-CULTURE-MISTAKES"},{"criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","signal":"Observed","note":"Applied feedback to the next campaign report and checked with the reviewer that it resolved the issue.","probationResult":"yes","ref":"H59-PROB-CULTURE-FEEDBACK"}],"completedAt":"2026-10-22","reviewRef":"H59-FINAL-REVIEW"},"conditions":"H59-WORK","extra":[]}
  ],
  assessments: [
    {"caseId":"H01","criterion":"SALES-1","scorecard":"SC-SALES-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H01-INTERVIEW","summary":"Met the prospecting exercise bar. An optional, unscored probe covered re-engaging a stalled buyer."},
    {"caseId":"H03","criterion":"SALES-1","scorecard":"SC-SALES-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Unknown","disposition":"Unknown","safeguard":"Unknown","ref":"H03-INTERVIEW","summary":"Recorded a qualified list and a prioritization approach. The panel used it. The bar result is undocumented."},
    {"caseId":"H04","criterion":"SALES-1","scorecard":"SC-SALES-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Limited","panel":"Used","bar":"Did not meet","disposition":"Risk seen and accepted","safeguard":"Delivered","ref":"H04-INTERVIEW","summary":"Scored below the exercise bar. The panel knowingly accepted the stalled-conversation risk and planned coaching.","overallSkillRatingRecorded":false},
    {"caseId":"H05","criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Unknown","disposition":"Unknown","safeguard":"Unknown","ref":"H05-INTERVIEW","summary":"Documented incident priority, routing and a customer update. The panel noted the exercise."},
    {"caseId":"H06","criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Limited","panel":"Not used","bar":"Unknown","disposition":"Risk not discussed","safeguard":"Unknown","ref":"H06-INTERVIEW","summary":"No escalation owner was identified. The panel set the answer aside and did not discuss that risk."},
    {"caseId":"H07","criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Unknown","disposition":"Unknown","safeguard":"Unknown","ref":"H07-INTERVIEW","summary":"Prioritized a blocked customer and documented the route. The panel discussed her reasoning."},
    {"caseId":"H08","criterion":"SUPPORT-1","scorecard":"SC-SUPPORT-1","stage":"Role interview","asked":"Yes","assessed":"Not assessed","quality":"—","panel":"Not used","bar":"Unknown","disposition":"Unknown","safeguard":"Unknown","ref":"H08-INTERVIEW","summary":"The scenario began. The interview ended early and the interviewer marked it unassessed."},
    {"caseId":"H11","criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","stage":"Role interview","asked":"No","assessed":"Not assessed","quality":"—","panel":"Not used","bar":"Unknown","disposition":"Unknown","safeguard":"Unknown","ref":"H11-INTERVIEW","summary":"Past launches were discussed. The interview did not test how she decides what to ship when time is limited."},
    {"caseId":"H12","criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Not used","bar":"Did not meet","disposition":"Risk not discussed","safeguard":"Unknown","ref":"H12-INTERVIEW","summary":"He tried to fit all three requests into one release. The interviewer flagged it, but the hiring panel didn’t discuss it."},
    {"caseId":"H13","criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H13-INTERVIEW","summary":"She chose a fix for customers who couldn’t sign in and explained why a new report could wait."},
    {"caseId":"H21","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H21-INTERVIEW"},
    {"caseId":"H22","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H22-INTERVIEW"},
    {"caseId":"H23","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","disposition":"Discussed","safeguard":"Unknown","ref":"H23-INTERVIEW"},
    {"caseId":"H24","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H24-INTERVIEW"},
    {"caseId":"H25","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H25-INTERVIEW"},
    {"caseId":"H26","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H26-INTERVIEW"},
    {"caseId":"H28","criterion":"SALES-2","scorecard":"SC-SALES-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H28-INTERVIEW"},
    {"caseId":"H29","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H29-INTERVIEW"},
    {"caseId":"H30","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H30-INTERVIEW"},
    {"caseId":"H31","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H31-INTERVIEW"},
    {"caseId":"H32","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H32-INTERVIEW"},
    {"caseId":"H33","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H33-INTERVIEW"},
    {"caseId":"H34","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H34-INTERVIEW"},
    {"caseId":"H35","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H35-INTERVIEW"},
    {"caseId":"H36","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H36-INTERVIEW"},
    {"caseId":"H38","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H38-INTERVIEW"},
    {"caseId":"H39","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H39-INTERVIEW"},
    {"caseId":"H40","criterion":"SUPPORT-2","scorecard":"SC-SUPPORT-2","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H40-INTERVIEW"},
    {"caseId":"H41","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H41-INTERVIEW"},
    {"caseId":"H42","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H42-INTERVIEW","summary":"Picked the most likely cause in the supplied example and explained how to verify it without relying on a second retry.","overallSkillRatingRecorded":true,"note":"Picked the most likely cause in the supplied example and explained how to verify it without relying on a second retry."},
    {"caseId":"H43","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H43-INTERVIEW"},
    {"caseId":"H44","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H44-INTERVIEW","summary":"Isolated the faulty config from the example, explained the fix and described a check that would catch a recurrence.","overallSkillRatingRecorded":true,"note":"Isolated the faulty config from the example, explained the fix and described a check that would catch a recurrence."},
    {"caseId":"H45","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H45-INTERVIEW","summary":"Traced the example retry fault to a single branch and explained how to verify the proposed fix.","overallSkillRatingRecorded":true,"note":"Traced the example retry fault to a single branch and explained how to verify the proposed fix."},
    {"caseId":"H46","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H46-INTERVIEW"},
    {"caseId":"H47","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H47-INTERVIEW"},
    {"caseId":"H48","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H48-INTERVIEW","summary":"Identified the incorrect timeout from the failure described in the exercise and explained how to check the fix.","overallSkillRatingRecorded":true,"note":"Identified the incorrect timeout from the failure described in the exercise and explained how to check the fix."},
    {"caseId":"H49","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H49-INTERVIEW"},
    {"caseId":"H50","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H50-INTERVIEW","summary":"Used the failure trace in the prompt to identify an incorrect retry setting and proposed a test to verify the fix.","overallSkillRatingRecorded":true,"note":"Used the failure trace in the prompt to identify an incorrect retry setting and proposed a test to verify the fix."},
    {"caseId":"H51","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H51-INTERVIEW"},
    {"caseId":"H52","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Did not meet","disposition":"Discussed","safeguard":"Unknown","ref":"H52-INTERVIEW"},
    {"caseId":"H53","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H53-INTERVIEW"},
    {"caseId":"H54","criterion":"ENGINEER-1","scorecard":"SC-ENGINEER-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H54-INTERVIEW"},
    {"caseId":"H55","criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H55-INTERVIEW"},
    {"caseId":"H56","criterion":"PRODUCT-1","scorecard":"SC-PRODUCT-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H56-INTERVIEW"},
    {"caseId":"H57","criterion":"MARKETING-1","scorecard":"SC-MARKETING-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H57-INTERVIEW"},
    {"caseId":"H58","criterion":"MARKETING-1","scorecard":"SC-MARKETING-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H58-INTERVIEW"},
    {"caseId":"H59","criterion":"MARKETING-1","scorecard":"SC-MARKETING-1","stage":"Role interview","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","disposition":"Discussed","safeguard":"Unknown","ref":"H59-INTERVIEW"},
    {"caseId":"H01","criterion":"SALES-2","stage":"Role interview","scorecard":"SC-SALES-2","asked":"No","assessed":"Not assessed","quality":"—","panel":"Not used","bar":"Unknown","ref":"H01-ASSESS-SALES-2"},
    {"caseId":"H01","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H01-ASSESS-SDR-OUTREACH"},
    {"caseId":"H02","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H02-ASSESS-SDR-OUTREACH"},
    {"caseId":"H03","criterion":"SALES-2","stage":"Role interview","scorecard":"SC-SALES-2","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H03-ASSESS-SALES-2"},
    {"caseId":"H03","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H03-ASSESS-SDR-OUTREACH"},
    {"caseId":"H04","criterion":"SALES-2","stage":"Role interview","scorecard":"SC-SALES-2","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H04-ASSESS-SALES-2"},
    {"caseId":"H04","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H04-ASSESS-SDR-OUTREACH"},
    {"caseId":"H05","criterion":"SUPPORT-2","stage":"Role interview","scorecard":"SC-SUPPORT-2","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H05-ASSESS-SUPPORT-2"},
    {"caseId":"H05","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H05-ASSESS-CSR-REPLIES"},
    {"caseId":"H06","criterion":"SUPPORT-2","stage":"Role interview","scorecard":"SC-SUPPORT-2","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H06-ASSESS-SUPPORT-2"},
    {"caseId":"H06","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H06-ASSESS-CSR-REPLIES"},
    {"caseId":"H07","criterion":"SUPPORT-2","stage":"Role interview","scorecard":"SC-SUPPORT-2","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H07-ASSESS-SUPPORT-2"},
    {"caseId":"H07","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H07-ASSESS-CSR-REPLIES"},
    {"caseId":"H08","criterion":"SUPPORT-2","stage":"Role interview","scorecard":"SC-SUPPORT-2","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H08-ASSESS-SUPPORT-2"},
    {"caseId":"H08","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H08-ASSESS-CSR-REPLIES"},
    {"caseId":"H11","criterion":"PM-MEASURE","stage":"Work sample","scorecard":"SC-PM-MEASURE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H11-ASSESS-PM-MEASURE"},
    {"caseId":"H11","criterion":"PM-ALIGN","stage":"Hiring manager interview","scorecard":"SC-PM-ALIGN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H11-ASSESS-PM-ALIGN"},
    {"caseId":"H12","criterion":"PM-MEASURE","stage":"Work sample","scorecard":"SC-PM-MEASURE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Not used","bar":"Met the bar","ref":"H12-ASSESS-PM-MEASURE","overallSkillRatingRecorded":true,"note":"Chose successful verification completion as the primary measure, set a comparison baseline and flagged traffic-mix changes.","summary":"Chose successful verification completion as the primary measure, set a comparison baseline and flagged traffic-mix changes."},
    {"caseId":"H12","criterion":"PM-ALIGN","stage":"Hiring manager interview","scorecard":"SC-PM-ALIGN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H12-ASSESS-PM-ALIGN"},
    {"caseId":"H13","criterion":"PM-MEASURE","stage":"Work sample","scorecard":"SC-PM-MEASURE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H13-ASSESS-PM-MEASURE","overallSkillRatingRecorded":true,"note":"Chose first-session activation, specified a pre-launch baseline and explained why acquisition mix could distort the result.","summary":"Chose first-session activation, specified a pre-launch baseline and explained why acquisition mix could distort the result."},
    {"caseId":"H13","criterion":"PM-ALIGN","stage":"Hiring manager interview","scorecard":"SC-PM-ALIGN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H13-ASSESS-PM-ALIGN"},
    {"caseId":"H21","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H21-ASSESS-SALES-1"},
    {"caseId":"H21","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H21-ASSESS-SDR-OUTREACH"},
    {"caseId":"H22","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H22-ASSESS-SALES-1"},
    {"caseId":"H22","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H22-ASSESS-SDR-OUTREACH"},
    {"caseId":"H23","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H23-ASSESS-SALES-1"},
    {"caseId":"H23","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H23-ASSESS-SDR-OUTREACH"},
    {"caseId":"H24","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H24-ASSESS-SALES-1"},
    {"caseId":"H24","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H24-ASSESS-SDR-OUTREACH"},
    {"caseId":"H25","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H25-ASSESS-SALES-1"},
    {"caseId":"H25","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H25-ASSESS-SDR-OUTREACH"},
    {"caseId":"H26","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H26-ASSESS-SALES-1"},
    {"caseId":"H26","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H26-ASSESS-SDR-OUTREACH"},
    {"caseId":"H27","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H27-ASSESS-SALES-1"},
    {"caseId":"H27","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H27-ASSESS-SDR-OUTREACH"},
    {"caseId":"H28","criterion":"SALES-1","stage":"Role interview","scorecard":"SC-SALES-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H28-ASSESS-SALES-1"},
    {"caseId":"H28","criterion":"SDR-OUTREACH","stage":"Role interview","scorecard":"SC-SDR-OUTREACH","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H28-ASSESS-SDR-OUTREACH"},
    {"caseId":"H29","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H29-ASSESS-SUPPORT-1"},
    {"caseId":"H29","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H29-ASSESS-CSR-REPLIES"},
    {"caseId":"H30","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H30-ASSESS-SUPPORT-1"},
    {"caseId":"H30","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H30-ASSESS-CSR-REPLIES"},
    {"caseId":"H31","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H31-ASSESS-SUPPORT-1"},
    {"caseId":"H31","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H31-ASSESS-CSR-REPLIES"},
    {"caseId":"H32","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H32-ASSESS-SUPPORT-1"},
    {"caseId":"H32","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H32-ASSESS-CSR-REPLIES"},
    {"caseId":"H33","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H33-ASSESS-SUPPORT-1"},
    {"caseId":"H33","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"No","assessed":"Not assessed","quality":"—","panel":"Not used","bar":"Unknown","ref":"H33-ASSESS-CSR-REPLIES"},
    {"caseId":"H34","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H34-ASSESS-SUPPORT-1"},
    {"caseId":"H34","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H34-ASSESS-CSR-REPLIES"},
    {"caseId":"H35","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H35-ASSESS-SUPPORT-1"},
    {"caseId":"H35","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H35-ASSESS-CSR-REPLIES"},
    {"caseId":"H36","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H36-ASSESS-SUPPORT-1"},
    {"caseId":"H36","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H36-ASSESS-CSR-REPLIES"},
    {"caseId":"H37","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H37-ASSESS-SUPPORT-1"},
    {"caseId":"H37","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H37-ASSESS-CSR-REPLIES"},
    {"caseId":"H38","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H38-ASSESS-SUPPORT-1"},
    {"caseId":"H38","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H38-ASSESS-CSR-REPLIES"},
    {"caseId":"H39","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H39-ASSESS-SUPPORT-1"},
    {"caseId":"H39","criterion":"CSR-REPLIES","stage":"Role interview","scorecard":"SC-CSR-REPLIES","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H39-ASSESS-CSR-REPLIES"},
    {"caseId":"H40","criterion":"SUPPORT-1","stage":"Role interview","scorecard":"SC-SUPPORT-1","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H40-ASSESS-SUPPORT-1"},
    {"caseId":"H41","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H41-ASSESS-ENG-VERIFY"},
    {"caseId":"H41","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H41-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H42","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H42-ASSESS-ENG-VERIFY"},
    {"caseId":"H42","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H42-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H43","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H43-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H44","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H44-ASSESS-ENG-VERIFY"},
    {"caseId":"H44","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H44-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H45","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H45-ASSESS-ENG-VERIFY"},
    {"caseId":"H45","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Did not meet","ref":"H45-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H46","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H46-ASSESS-ENG-VERIFY"},
    {"caseId":"H46","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H46-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H47","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H47-ASSESS-ENG-VERIFY"},
    {"caseId":"H47","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H47-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H48","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H48-ASSESS-ENG-VERIFY"},
    {"caseId":"H48","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H48-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H49","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H49-ASSESS-ENG-VERIFY"},
    {"caseId":"H49","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H49-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H50","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H50-ASSESS-ENG-VERIFY"},
    {"caseId":"H50","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H50-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H51","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H51-ASSESS-ENG-VERIFY"},
    {"caseId":"H51","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H51-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H52","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H52-ASSESS-ENG-VERIFY"},
    {"caseId":"H52","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H52-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H53","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H53-ASSESS-ENG-VERIFY"},
    {"caseId":"H53","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H53-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H54","criterion":"ENG-VERIFY","stage":"Work sample","scorecard":"SC-ENG-VERIFY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H54-ASSESS-ENG-VERIFY"},
    {"caseId":"H54","criterion":"ENG-EXPLAIN","stage":"Hiring manager interview","scorecard":"SC-ENG-EXPLAIN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H54-ASSESS-ENG-EXPLAIN"},
    {"caseId":"H55","criterion":"PM-MEASURE","stage":"Work sample","scorecard":"SC-PM-MEASURE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H55-ASSESS-PM-MEASURE"},
    {"caseId":"H55","criterion":"PM-ALIGN","stage":"Hiring manager interview","scorecard":"SC-PM-ALIGN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H55-ASSESS-PM-ALIGN"},
    {"caseId":"H56","criterion":"PM-MEASURE","stage":"Work sample","scorecard":"SC-PM-MEASURE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Not used","bar":"Met the bar","ref":"H56-ASSESS-PM-MEASURE","overallSkillRatingRecorded":true,"note":"Proposed an account setup completion measure, a baseline window and a check for changes in the mix of new accounts.","summary":"Proposed an account setup completion measure, a baseline window and a check for changes in the mix of new accounts."},
    {"caseId":"H56","criterion":"PM-ALIGN","stage":"Hiring manager interview","scorecard":"SC-PM-ALIGN","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H56-ASSESS-PM-ALIGN"},
    {"caseId":"H57","criterion":"MKT-AUDIENCE","stage":"Work sample","scorecard":"SC-MKT-AUDIENCE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H57-ASSESS-MKT-AUDIENCE"},
    {"caseId":"H57","criterion":"MKT-DELIVERY","stage":"Hiring manager interview","scorecard":"SC-MKT-DELIVERY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H57-ASSESS-MKT-DELIVERY"},
    {"caseId":"H58","criterion":"MKT-AUDIENCE","stage":"Work sample","scorecard":"SC-MKT-AUDIENCE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H58-ASSESS-MKT-AUDIENCE"},
    {"caseId":"H58","criterion":"MKT-DELIVERY","stage":"Hiring manager interview","scorecard":"SC-MKT-DELIVERY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Met the bar","ref":"H58-ASSESS-MKT-DELIVERY"},
    {"caseId":"H59","criterion":"MKT-AUDIENCE","stage":"Work sample","scorecard":"SC-MKT-AUDIENCE","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Did not meet","ref":"H59-ASSESS-MKT-AUDIENCE"},
    {"caseId":"H59","criterion":"MKT-DELIVERY","stage":"Hiring manager interview","scorecard":"SC-MKT-DELIVERY","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Used","bar":"Partly met","ref":"H59-ASSESS-MKT-DELIVERY"},
    {"caseId":"H01","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H01-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H02","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Unknown","quality":"Limited","panel":"Unknown","bar":"Unknown","ref":"H02-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H03","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H03-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H04","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H04-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H05","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H05-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H07","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H07-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H08","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H08-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"S09","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"S09-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"S10","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Unknown","quality":"Specific","panel":"Unknown","bar":"Unknown","ref":"S10-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H11","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H11-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H12","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H12-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H13","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H13-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H21","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H21-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H22","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H22-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H23","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H23-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H24","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H24-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H25","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H25-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H26","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H26-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H27","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H27-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H28","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H28-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H29","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H29-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H30","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H30-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H31","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H31-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H32","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H32-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H33","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H33-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H34","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H34-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H35","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H35-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H36","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H36-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H37","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H37-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H38","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H38-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H39","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H39-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H40","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H40-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H41","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H41-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H42","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H42-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H43","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H43-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H44","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H44-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H45","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H45-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H46","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H46-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H47","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H47-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H48","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H48-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H49","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H49-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H50","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H50-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H51","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H51-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H52","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H52-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H53","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H53-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H54","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H54-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H55","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H55-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H56","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H56-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H57","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H57-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H58","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H58-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H59","criterion":"CULTURE-COMMITMENTS","scorecard":"SC-CULTURE-COMMITMENTS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H59-SCREEN-CULTURE-COMMITMENTS"},
    {"caseId":"H01","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H01-SCREEN-CULTURE-RISKS"},
    {"caseId":"H02","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H02-SCREEN-CULTURE-RISKS"},
    {"caseId":"H03","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H03-SCREEN-CULTURE-RISKS"},
    {"caseId":"H04","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H04-SCREEN-CULTURE-RISKS"},
    {"caseId":"H05","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H05-SCREEN-CULTURE-RISKS"},
    {"caseId":"H06","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H06-SCREEN-CULTURE-RISKS"},
    {"caseId":"H07","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H07-SCREEN-CULTURE-RISKS"},
    {"caseId":"H08","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H08-SCREEN-CULTURE-RISKS"},
    {"caseId":"S10","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"S10-SCREEN-CULTURE-RISKS"},
    {"caseId":"H11","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H11-SCREEN-CULTURE-RISKS"},
    {"caseId":"H12","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H12-SCREEN-CULTURE-RISKS"},
    {"caseId":"H13","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H13-SCREEN-CULTURE-RISKS"},
    {"caseId":"H21","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H21-SCREEN-CULTURE-RISKS"},
    {"caseId":"H22","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H22-SCREEN-CULTURE-RISKS"},
    {"caseId":"H23","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H23-SCREEN-CULTURE-RISKS"},
    {"caseId":"H24","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H24-SCREEN-CULTURE-RISKS"},
    {"caseId":"H25","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H25-SCREEN-CULTURE-RISKS"},
    {"caseId":"H26","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H26-SCREEN-CULTURE-RISKS"},
    {"caseId":"H27","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H27-SCREEN-CULTURE-RISKS"},
    {"caseId":"H28","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H28-SCREEN-CULTURE-RISKS"},
    {"caseId":"H29","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H29-SCREEN-CULTURE-RISKS"},
    {"caseId":"H30","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H30-SCREEN-CULTURE-RISKS"},
    {"caseId":"H31","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H31-SCREEN-CULTURE-RISKS"},
    {"caseId":"H32","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H32-SCREEN-CULTURE-RISKS"},
    {"caseId":"H33","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H33-SCREEN-CULTURE-RISKS"},
    {"caseId":"H34","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H34-SCREEN-CULTURE-RISKS"},
    {"caseId":"H35","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H35-SCREEN-CULTURE-RISKS"},
    {"caseId":"H36","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H36-SCREEN-CULTURE-RISKS"},
    {"caseId":"H37","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H37-SCREEN-CULTURE-RISKS"},
    {"caseId":"H38","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H38-SCREEN-CULTURE-RISKS"},
    {"caseId":"H39","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H39-SCREEN-CULTURE-RISKS"},
    {"caseId":"H40","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H40-SCREEN-CULTURE-RISKS"},
    {"caseId":"H41","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H41-SCREEN-CULTURE-RISKS"},
    {"caseId":"H42","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H42-SCREEN-CULTURE-RISKS"},
    {"caseId":"H43","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H43-SCREEN-CULTURE-RISKS"},
    {"caseId":"H44","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H44-SCREEN-CULTURE-RISKS"},
    {"caseId":"H45","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H45-SCREEN-CULTURE-RISKS"},
    {"caseId":"H46","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H46-SCREEN-CULTURE-RISKS"},
    {"caseId":"H47","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H47-SCREEN-CULTURE-RISKS"},
    {"caseId":"H48","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H48-SCREEN-CULTURE-RISKS"},
    {"caseId":"H49","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H49-SCREEN-CULTURE-RISKS"},
    {"caseId":"H50","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H50-SCREEN-CULTURE-RISKS"},
    {"caseId":"H51","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H51-SCREEN-CULTURE-RISKS"},
    {"caseId":"H52","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H52-SCREEN-CULTURE-RISKS"},
    {"caseId":"H53","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H53-SCREEN-CULTURE-RISKS"},
    {"caseId":"H54","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H54-SCREEN-CULTURE-RISKS"},
    {"caseId":"H55","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H55-SCREEN-CULTURE-RISKS"},
    {"caseId":"H56","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H56-SCREEN-CULTURE-RISKS"},
    {"caseId":"H57","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H57-SCREEN-CULTURE-RISKS"},
    {"caseId":"H58","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H58-SCREEN-CULTURE-RISKS"},
    {"caseId":"H59","criterion":"CULTURE-RISKS","scorecard":"SC-CULTURE-RISKS","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H59-SCREEN-CULTURE-RISKS"},
    {"caseId":"H01","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H01-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H02","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H02-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H03","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H03-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H04","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H04-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H05","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H05-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H06","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H06-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H07","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H07-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H08","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H08-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"S09","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"S09-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"S10","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"S10-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H11","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H11-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H12","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H12-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H13","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H13-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H21","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H21-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H22","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H22-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H23","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H23-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H24","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H24-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H25","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H25-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H26","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H26-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H27","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H27-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H28","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H28-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H29","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H29-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H30","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H30-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H31","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H31-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H32","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H32-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H33","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H33-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H34","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H34-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H35","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H35-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H36","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H36-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H37","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H37-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H38","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H38-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H39","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H39-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H40","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H40-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H41","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H41-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H42","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H42-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H43","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H43-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H44","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H44-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H45","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H45-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H46","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H46-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H47","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H47-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H48","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H48-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H49","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H49-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H50","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H50-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H51","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H51-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H52","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H52-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H53","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H53-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H54","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H54-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H55","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H55-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H56","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H56-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H57","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H57-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H58","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H58-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H59","criterion":"CULTURE-MISTAKES","scorecard":"SC-CULTURE-MISTAKES","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H59-SCREEN-CULTURE-MISTAKES"},
    {"caseId":"H01","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H01-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H02","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H02-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H03","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H03-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H04","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H04-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H05","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H05-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H06","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H06-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H07","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H07-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H08","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H08-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"S09","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"S09-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"S10","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"S10-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H11","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H11-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H12","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H12-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H13","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H13-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H21","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H21-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H22","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H22-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H23","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H23-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H24","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H24-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H25","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H25-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H26","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H26-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H27","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H27-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H28","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H28-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H29","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H29-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H30","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H30-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H31","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H31-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H32","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H32-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H33","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H33-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H34","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H34-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H35","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H35-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H36","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H36-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H37","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H37-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H38","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H38-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H39","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H39-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H40","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H40-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H41","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H41-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H42","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H42-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H43","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H43-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H44","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H44-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H45","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H45-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H46","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H46-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H47","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H47-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H48","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H48-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H49","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H49-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H50","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H50-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H51","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H51-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H52","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H52-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H53","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H53-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H54","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H54-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H55","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Did not meet","ref":"H55-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H56","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Met the bar","ref":"H56-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H57","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H57-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H58","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"Yes","assessed":"Assessed","quality":"Specific","panel":"Unknown","bar":"Partly met","ref":"H58-SCREEN-CULTURE-FEEDBACK"},
    {"caseId":"H59","criterion":"CULTURE-FEEDBACK","scorecard":"SC-CULTURE-FEEDBACK","stage":"Recruiter screen","asked":"No","assessed":"Not assessed","quality":"—","panel":"Unknown","bar":"Unknown","ref":"H59-SCREEN-CULTURE-FEEDBACK"}
  ],
  hiringInventories: {
    "SALES-2": {
      "role": "Business Development Representative",
      "complete": true,
      "roleRef": "ROLE-SALES",
      "scorecardRef": "SC-SALES-2",
      "requirements": [
        "Lead generation",
        "Lead qualification",
        "Outbound outreach"
      ],
      "covered": [
        "Lead generation",
        "Lead qualification",
        "Outbound outreach"
      ]
    }
  },
  sources: {
    "H01-ASSESS-SALES-2": {
      "id": "H01-ASSESS-SALES-2",
      "kind": "Interview notes",
      "title": "Maya Chen · Lead qualification",
      "text": "The extra probe asked how to restart a stalled conversation. It did not assess whether a lead qualified.",
      "caseId": "H01"
    },
    "H01-ASSESS-SDR-OUTREACH": {
      "id": "H01-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Maya Chen · Outbound outreach",
      "text": "Personalised a first email around the account’s expansion plans.",
      "caseId": "H01"
    },
    "H01-DECISION-CULTURE-RISKS": {
      "id": "H01-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Maya Chen · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H01"
    },
    "H01-EXCERPT": {
      "id": "H01-EXCERPT",
      "kind": "Optional interview excerpt",
      "title": "Maya Chen · Additional interview excerpt",
      "text": "Interviewer asked, “What would you do if a deal stalled after a buyer stopped replying?” Maya said she would check for a blocker, propose a smaller next step and follow up at the agreed time. This was an optional probe outside the scored exercise.",
      "caseId": "H01"
    },
    "H01-FINAL-REVIEW": {
      "id": "H01-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Maya Chen · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H01"
    },
    "H01-INTERVIEW": {
      "id": "H01-INTERVIEW",
      "kind": "Interview notes",
      "title": "Maya Chen · Role interview",
      "text": "Built a segmented target list and explained when she would change her outreach based on reply rates. The scorecard explicitly records that the exercise met the bar. The panel noted the exercise.",
      "caseId": "H01"
    },
    "H01-PROB-CULTURE-COMMITMENTS": {
      "id": "H01-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Maya Chen · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H01"
    },
    "H01-PROB-CULTURE-FEEDBACK": {
      "id": "H01-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Maya Chen · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H01"
    },
    "H01-PROB-CULTURE-MISTAKES": {
      "id": "H01-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Maya Chen · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H01"
    },
    "H01-PROB-CULTURE-RISKS": {
      "id": "H01-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Maya Chen · Raising risks early",
      "text": "Raised an incomplete prospect list only after the team had already missed its chance to respond.",
      "caseId": "H01"
    },
    "H01-PROB-SALES-1": {
      "id": "H01-PROB-SALES-1",
      "kind": "Probation review",
      "title": "Maya Chen · Lead generation",
      "text": "Met the lead target and maintained steady outreach across two segments. When an opportunity stalled, she asked the buyer to agree a smaller next step and checked it at the next touchpoint.",
      "caseId": "H01"
    },
    "H01-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H01-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Maya Chen · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H01"
    },
    "H01-SCREEN-CULTURE-FEEDBACK": {
      "id": "H01-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Maya Chen · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H01"
    },
    "H01-SCREEN-CULTURE-MISTAKES": {
      "id": "H01-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Maya Chen · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H01"
    },
    "H01-SCREEN-CULTURE-RISKS": {
      "id": "H01-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Maya Chen · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H01"
    },
    "H01-STAGE-ROLE": {
      "id": "H01-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Maya Chen · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H01"
    },
    "H01-STAGE-SCREEN": {
      "id": "H01-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Maya Chen · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H01"
    },
    "H01-WORK": {
      "id": "H01-WORK",
      "kind": "Working conditions",
      "title": "Maya Chen · Working conditions",
      "text": "Territory, CRM permissions and the prospecting list were available on the first week.",
      "caseId": "H01"
    },
    "H01-WORK-EVIDENCE-SALES-2": {
      "id": "H01-WORK-EVIDENCE-SALES-2",
      "kind": "Probation review",
      "title": "Maya Chen · Lead qualification",
      "text": "Checked fit, need and timing before moving leads to Sales in the second-month review.",
      "caseId": "H01"
    },
    "H01-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H01-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Maya Chen · Outbound outreach",
      "text": "Wrote account-specific messages independently in weekly outreach reviews.",
      "caseId": "H01"
    },
    "H02-ASSESS-SDR-OUTREACH": {
      "id": "H02-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Theo Bennett · Outbound outreach",
      "text": "Explained the business reason for the message instead of relying on a template.",
      "caseId": "H02"
    },
    "H02-DECISION-CULTURE-COMMITMENTS": {
      "id": "H02-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Theo Bennett · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H02"
    },
    "H02-FINAL-REVIEW": {
      "id": "H02-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Theo Bennett · Final probation review",
      "text": "Pass with development areas. The available record does not state which job skills drove the outcome.",
      "caseId": "H02"
    },
    "H02-PROB-CULTURE-COMMITMENTS": {
      "id": "H02-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Theo Bennett · Follow-through",
      "text": "Needed reminders to confirm ownership of internal follow-ups. Improved after a weekly review was added.",
      "caseId": "H02"
    },
    "H02-PROB-CULTURE-FEEDBACK": {
      "id": "H02-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Theo Bennett · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H02"
    },
    "H02-PROB-CULTURE-MISTAKES": {
      "id": "H02-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Theo Bennett · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H02"
    },
    "H02-PROB-CULTURE-RISKS": {
      "id": "H02-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Theo Bennett · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H02"
    },
    "H02-PROB-SALES-1": {
      "id": "H02-PROB-SALES-1",
      "kind": "Probation review",
      "title": "Theo Bennett · Lead generation",
      "text": "Built the list on time. When prospects went quiet, he waited for a manager to set a next step. Review notes record two stalled opportunities and coaching on how to re-engage them.",
      "caseId": "H02"
    },
    "H02-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H02-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Theo Bennett · Follow-through",
      "text": "Said he followed up on time, without an example. No rating was recorded.",
      "caseId": "H02"
    },
    "H02-SCREEN-CULTURE-FEEDBACK": {
      "id": "H02-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Theo Bennett · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H02"
    },
    "H02-SCREEN-CULTURE-MISTAKES": {
      "id": "H02-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Theo Bennett · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H02"
    },
    "H02-SCREEN-CULTURE-RISKS": {
      "id": "H02-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Theo Bennett · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H02"
    },
    "H02-STAGE-ROLE": {
      "id": "H02-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Theo Bennett · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H02"
    },
    "H02-STAGE-SCREEN": {
      "id": "H02-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Theo Bennett · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H02"
    },
    "H02-WORK": {
      "id": "H02-WORK",
      "kind": "Working conditions",
      "title": "Theo Bennett · Working conditions",
      "text": "Territory and CRM access were available from the first week. Weekly coaching began in week four.",
      "caseId": "H02"
    },
    "H02-WORK-EVIDENCE-SALES-2": {
      "id": "H02-WORK-EVIDENCE-SALES-2",
      "kind": "Probation review",
      "title": "Theo Bennett · Lead qualification",
      "text": "The probation review did not discuss lead qualification.",
      "caseId": "H02"
    },
    "H02-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H02-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Theo Bennett · Outbound outreach",
      "text": "Tested two relevant openers and explained which one earned more useful replies.",
      "caseId": "H02"
    },
    "H03-ASSESS-SALES-2": {
      "id": "H03-ASSESS-SALES-2",
      "kind": "Interview notes",
      "title": "Amara Okafor · Lead qualification",
      "text": "Asked about buyer need and timing before deciding whether to progress the lead.",
      "caseId": "H03"
    },
    "H03-ASSESS-SDR-OUTREACH": {
      "id": "H03-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Amara Okafor · Outbound outreach",
      "text": "Mentioned the account’s expansion in the first email but gave the buyer no specific reason to take a call.",
      "caseId": "H03"
    },
    "H03-DECISION-CULTURE-RISKS": {
      "id": "H03-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Amara Okafor · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H03"
    },
    "H03-FINAL-REVIEW": {
      "id": "H03-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Amara Okafor · Final probation review",
      "text": "Pass with development areas. The available record does not state which job skills drove the outcome.",
      "caseId": "H03"
    },
    "H03-INTERVIEW": {
      "id": "H03-INTERVIEW",
      "kind": "Interview notes",
      "title": "Amara Okafor · Role interview",
      "text": "Created a qualified list and showed how she would prioritize accounts in a new territory. The panel used her exercise.",
      "caseId": "H03"
    },
    "H03-PROB-CULTURE-COMMITMENTS": {
      "id": "H03-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Amara Okafor · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H03"
    },
    "H03-PROB-CULTURE-FEEDBACK": {
      "id": "H03-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Amara Okafor · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H03"
    },
    "H03-PROB-CULTURE-MISTAKES": {
      "id": "H03-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Amara Okafor · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H03"
    },
    "H03-PROB-CULTURE-RISKS": {
      "id": "H03-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Amara Okafor · Raising risks early",
      "text": "Mentioned an incomplete prospect list but needed prompting to explain the impact.",
      "caseId": "H03"
    },
    "H03-PROB-SALES-1": {
      "id": "H03-PROB-SALES-1",
      "kind": "Probation review",
      "title": "Amara Okafor · Lead generation",
      "text": "Missed the initial qualified-lead target. The review records that an assigned territory arrived in week four and that the revised target was met once it was available.",
      "caseId": "H03"
    },
    "H03-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H03-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Amara Okafor · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H03"
    },
    "H03-SCREEN-CULTURE-FEEDBACK": {
      "id": "H03-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Amara Okafor · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H03"
    },
    "H03-SCREEN-CULTURE-MISTAKES": {
      "id": "H03-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Amara Okafor · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H03"
    },
    "H03-SCREEN-CULTURE-RISKS": {
      "id": "H03-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Amara Okafor · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H03"
    },
    "H03-STAGE-ROLE": {
      "id": "H03-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Amara Okafor · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H03"
    },
    "H03-STAGE-SCREEN": {
      "id": "H03-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Amara Okafor · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H03"
    },
    "H03-WORK": {
      "id": "H03-WORK",
      "kind": "Working conditions",
      "title": "Amara Okafor · Working conditions",
      "text": "Sales Operations assigned her territory in week four following a planning delay. The review used a revised lead target from the territory assignment date.",
      "caseId": "H03"
    },
    "H03-WORK-EVIDENCE-SALES-2": {
      "id": "H03-WORK-EVIDENCE-SALES-2",
      "kind": "Probation review",
      "title": "Amara Okafor · Lead qualification",
      "text": "Checked fit, urgency and buyer needs before progressing leads during supervised and independent calls.",
      "caseId": "H03"
    },
    "H03-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H03-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Amara Okafor · Outbound outreach",
      "text": "Reviewed how often prospects replied in his first month and rewrote an opening line that sounded too generic.",
      "caseId": "H03"
    },
    "H04-ASSESS-SALES-2": {
      "id": "H04-ASSESS-SALES-2",
      "kind": "Interview notes",
      "title": "Jonah Reed · Lead qualification",
      "text": "Used a mock discovery call to separate interest from an active buying need.",
      "caseId": "H04"
    },
    "H04-ASSESS-SDR-OUTREACH": {
      "id": "H04-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Jonah Reed · Outbound outreach",
      "text": "Personalised a first email around the account’s expansion plans.",
      "caseId": "H04"
    },
    "H04-DECISION-CULTURE-MISTAKES": {
      "id": "H04-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Jonah Reed · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H04"
    },
    "H04-FINAL-REVIEW": {
      "id": "H04-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Jonah Reed · Final probation review",
      "text": "Failed probation. In the final two pipeline reviews, stalled conversations lacked scheduled next steps even after coaching.",
      "caseId": "H04"
    },
    "H04-INTERVIEW": {
      "id": "H04-INTERVIEW",
      "kind": "Interview notes",
      "title": "Jonah Reed · Role interview",
      "text": "Described intent to contact inactive accounts. The interviewer scored the exercise below the bar because it lacked a worked example or next-step plan. The debrief explicitly accepted the risk of restarting stalled conversations, with coaching planned. This was the rating for the exercise, not a separate rating for lead generation.",
      "caseId": "H04"
    },
    "H04-PROB-CULTURE-COMMITMENTS": {
      "id": "H04-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Jonah Reed · Follow-through",
      "text": "Several promised handoffs stayed open without an update.",
      "caseId": "H04"
    },
    "H04-PROB-CULTURE-FEEDBACK": {
      "id": "H04-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Jonah Reed · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H04"
    },
    "H04-PROB-CULTURE-MISTAKES": {
      "id": "H04-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Jonah Reed · Correcting mistakes",
      "text": "Did not follow up on a duplicate outreach list after it was found; a colleague corrected it.",
      "caseId": "H04"
    },
    "H04-PROB-CULTURE-RISKS": {
      "id": "H04-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Jonah Reed · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H04"
    },
    "H04-PROB-LEAD-SOURCING": {
      "id": "H04-PROB-LEAD-SOURCING",
      "kind": "Probation review",
      "title": "Lead generation",
      "text": "The probation review did not record an observation about finding or prioritising target companies.",
      "caseId": "H04"
    },
    "H04-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H04-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Jonah Reed · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H04"
    },
    "H04-SCREEN-CULTURE-FEEDBACK": {
      "id": "H04-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Jonah Reed · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H04"
    },
    "H04-SCREEN-CULTURE-MISTAKES": {
      "id": "H04-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Jonah Reed · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H04"
    },
    "H04-SCREEN-CULTURE-RISKS": {
      "id": "H04-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Jonah Reed · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H04"
    },
    "H04-STAGE-ROLE": {
      "id": "H04-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Jonah Reed · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H04"
    },
    "H04-STAGE-SCREEN": {
      "id": "H04-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Jonah Reed · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H04"
    },
    "H04-WORK": {
      "id": "H04-WORK",
      "kind": "Working conditions",
      "title": "Jonah Reed · Working conditions",
      "text": "Territory and CRM access were available in week one. A manager ran weekly coaching from week two.",
      "caseId": "H04"
    },
    "H04-WORK-EVIDENCE-SALES-2": {
      "id": "H04-WORK-EVIDENCE-SALES-2",
      "kind": "Probation review",
      "title": "Jonah Reed · Lead qualification",
      "text": "Checked the prospect’s active need and buying timeline in two sampled calls. The final review did not cite this skill.",
      "caseId": "H04"
    },
    "H04-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H04-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Jonah Reed · Outbound outreach",
      "text": "Wrote account-specific messages independently in weekly outreach reviews.",
      "caseId": "H04"
    },
    "H05-ASSESS-CSR-REPLIES": {
      "id": "H05-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Inez Park · Customer communication",
      "text": "Set a clear expectation about when the customer would hear back.",
      "caseId": "H05"
    },
    "H05-ASSESS-SUPPORT-2": {
      "id": "H05-ASSESS-SUPPORT-2",
      "kind": "Interview notes",
      "title": "Inez Park · Applying support policies",
      "text": "Used the policy and transaction history to check whether an exception applied.",
      "caseId": "H05"
    },
    "H05-DECISION-CULTURE-FEEDBACK": {
      "id": "H05-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Inez Park · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H05"
    },
    "H05-DECISION-SUPPORT-1": {
      "id": "H05-DECISION-SUPPORT-1",
      "kind": "Probation decision",
      "title": "Inez Park · Probation decision",
      "text": "The manager noted consistent ownership of escalations as one reason for the strong pass.",
      "caseId": "H05"
    },
    "H05-FINAL-REVIEW": {
      "id": "H05-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Inez Park · Final probation review",
      "text": "Strong pass. The manager noted consistent ownership of escalations as one reason for the strong pass.",
      "caseId": "H05"
    },
    "H05-INTERVIEW": {
      "id": "H05-INTERVIEW",
      "kind": "Interview notes",
      "title": "Inez Park · Role interview",
      "text": "Prioritized a high-impact incident and documented the receiving queue and customer update. The panel noted her written triage.",
      "caseId": "H05"
    },
    "H05-PROB-CULTURE-COMMITMENTS": {
      "id": "H05-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Inez Park · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H05"
    },
    "H05-PROB-CULTURE-FEEDBACK": {
      "id": "H05-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Inez Park · Acting on feedback",
      "text": "Revised the customer reply after feedback but did not check if the change solved the problem.",
      "caseId": "H05"
    },
    "H05-PROB-CULTURE-MISTAKES": {
      "id": "H05-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Inez Park · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H05"
    },
    "H05-PROB-CULTURE-RISKS": {
      "id": "H05-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Inez Park · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H05"
    },
    "H05-PROB-SUPPORT-1": {
      "id": "H05-PROB-SUPPORT-1",
      "kind": "Probation review",
      "title": "Inez Park · Prioritising and escalating support cases",
      "text": "Met independent triage targets. When ownership was unclear, she opened a coordination thread, kept the customer updated and confirmed an accepting team.",
      "caseId": "H05"
    },
    "H05-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H05-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Inez Park · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H05"
    },
    "H05-SCREEN-CULTURE-FEEDBACK": {
      "id": "H05-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Inez Park · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H05"
    },
    "H05-SCREEN-CULTURE-MISTAKES": {
      "id": "H05-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Inez Park · Correcting mistakes",
      "text": "Waited for someone else to spot the error and did not follow up on the fix.",
      "caseId": "H05"
    },
    "H05-SCREEN-CULTURE-RISKS": {
      "id": "H05-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Inez Park · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H05"
    },
    "H05-STAGE-ROLE": {
      "id": "H05-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Inez Park · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H05"
    },
    "H05-STAGE-SCREEN": {
      "id": "H05-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Inez Park · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H05"
    },
    "H05-WORK": {
      "id": "H05-WORK",
      "kind": "Working conditions",
      "title": "Inez Park · Working conditions",
      "text": "Support platform, permissions and sample queue access were provided during the first week.",
      "caseId": "H05"
    },
    "H05-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H05-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Inez Park · Customer communication",
      "text": "Improved draft replies after feedback and used clearer timelines in follow-ups.",
      "caseId": "H05"
    },
    "H05-WORK-EVIDENCE-SUPPORT-2": {
      "id": "H05-WORK-EVIDENCE-SUPPORT-2",
      "kind": "Probation review",
      "title": "Inez Park · Applying support policies",
      "text": "Verified the payment history and recorded why the policy applied.",
      "caseId": "H05"
    },
    "H06-ASSESS-CSR-REPLIES": {
      "id": "H06-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Ravi Shah · Customer communication",
      "text": "Wrote a short reply stating the decision and what the customer could do next.",
      "caseId": "H06"
    },
    "H06-ASSESS-SUPPORT-2": {
      "id": "H06-ASSESS-SUPPORT-2",
      "kind": "Interview notes",
      "title": "Ravi Shah · Applying support policies",
      "text": "Applied the transfer policy to a sample case after checking the transaction status.",
      "caseId": "H06"
    },
    "H06-DECISION-CULTURE-COMMITMENTS": {
      "id": "H06-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Ravi Shah · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H06"
    },
    "H06-DECISION-SUPPORT-1": {
      "id": "H06-DECISION-SUPPORT-1",
      "kind": "Probation decision",
      "title": "Ravi Shah · Probation decision",
      "text": "The manager noted unassigned escalations when deciding to pass Ravi with a development plan rather than a strong pass.",
      "caseId": "H06"
    },
    "H06-FINAL-REVIEW": {
      "id": "H06-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Ravi Shah · Final probation review",
      "text": "Pass with development areas. The manager noted unassigned escalations when deciding to pass Ravi with a development plan rather than a strong pass.",
      "caseId": "H06"
    },
    "H06-INTERVIEW": {
      "id": "H06-INTERVIEW",
      "kind": "Interview notes",
      "title": "Ravi Shah · Role interview",
      "text": "Listed severity levels. The interviewer noted a missing plan for who would own a cross-team escalation. The panel set the answer aside and the debrief records that it did not discuss that risk.",
      "caseId": "H06"
    },
    "H06-OFFSTAGE": {
      "id": "H06-OFFSTAGE",
      "kind": "Interview notes",
      "title": "Ravi Shah · Off-stage values note",
      "text": "An interviewer later asked about a commitment during the role interview. The recruiter screen entry remains unknown.",
      "caseId": "H06"
    },
    "H06-PROB-CULTURE-COMMITMENTS": {
      "id": "H06-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Ravi Shah · Follow-through",
      "text": "Needed a reminder to tell colleagues when the case follow-up would be ready.",
      "caseId": "H06"
    },
    "H06-PROB-CULTURE-FEEDBACK": {
      "id": "H06-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Ravi Shah · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H06"
    },
    "H06-PROB-CULTURE-MISTAKES": {
      "id": "H06-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Ravi Shah · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H06"
    },
    "H06-PROB-CULTURE-RISKS": {
      "id": "H06-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Ravi Shah · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H06"
    },
    "H06-PROB-SUPPORT-1": {
      "id": "H06-PROB-SUPPORT-1",
      "kind": "Probation review",
      "title": "Ravi Shah · Prioritising and escalating support cases",
      "text": "Handled routine tickets. Two escalations sat without an owner while he waited for another team to respond. The manager documented coaching on ownership and customer updates.",
      "caseId": "H06"
    },
    "H06-SCREEN-CULTURE-FEEDBACK": {
      "id": "H06-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Ravi Shah · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H06"
    },
    "H06-SCREEN-CULTURE-MISTAKES": {
      "id": "H06-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Ravi Shah · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H06"
    },
    "H06-SCREEN-CULTURE-RISKS": {
      "id": "H06-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Ravi Shah · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H06"
    },
    "H06-STAGE-ROLE": {
      "id": "H06-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Ravi Shah · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H06"
    },
    "H06-STAGE-SCREEN": {
      "id": "H06-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Ravi Shah · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H06"
    },
    "H06-WORK": {
      "id": "H06-WORK",
      "kind": "Working conditions",
      "title": "Ravi Shah · Working conditions",
      "text": "Production support tools and queue visibility were available in week one.",
      "caseId": "H06"
    },
    "H06-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H06-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Ravi Shah · Customer communication",
      "text": "Sent replies that gave customers a clear next step and avoided repeat questions.",
      "caseId": "H06"
    },
    "H06-WORK-EVIDENCE-SUPPORT-2": {
      "id": "H06-WORK-EVIDENCE-SUPPORT-2",
      "kind": "Probation review",
      "title": "Ravi Shah · Applying support policies",
      "text": "Checked the transaction history before advising customers about delayed transfers.",
      "caseId": "H06"
    },
    "H07-ASSESS-CSR-REPLIES": {
      "id": "H07-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Nia Flores · Customer communication",
      "text": "Explained a denial without quoting internal policy language.",
      "caseId": "H07"
    },
    "H07-ASSESS-SUPPORT-2": {
      "id": "H07-ASSESS-SUPPORT-2",
      "kind": "Interview notes",
      "title": "Nia Flores · Applying support policies",
      "text": "Explained which facts mattered before advising a customer about a delayed transfer.",
      "caseId": "H07"
    },
    "H07-DECISION-SUPPORT-1": {
      "id": "H07-DECISION-SUPPORT-1",
      "kind": "Probation decision",
      "title": "Nia Flores · Probation decision",
      "text": "The manager did not count the missed initial target against Nia because she lacked queue access. She met the revised target after access was granted.",
      "caseId": "H07"
    },
    "H07-FINAL-REVIEW": {
      "id": "H07-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Nia Flores · Final probation review",
      "text": "Pass with development areas. The available record does not state which job skills drove the outcome.",
      "caseId": "H07"
    },
    "H07-INTERVIEW": {
      "id": "H07-INTERVIEW",
      "kind": "Interview notes",
      "title": "Nia Flores · Role interview",
      "text": "Prioritized a blocked customer and documented a routing decision. The panel discussed her rationale.",
      "caseId": "H07"
    },
    "H07-PROB-CULTURE-COMMITMENTS": {
      "id": "H07-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Nia Flores · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H07"
    },
    "H07-PROB-CULTURE-FEEDBACK": {
      "id": "H07-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Nia Flores · Acting on feedback",
      "text": "Used the revised wording after feedback but kept leaving the next step out of replies.",
      "caseId": "H07"
    },
    "H07-PROB-CULTURE-MISTAKES": {
      "id": "H07-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Nia Flores · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H07"
    },
    "H07-PROB-CULTURE-RISKS": {
      "id": "H07-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Nia Flores · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H07"
    },
    "H07-PROB-SUPPORT-1": {
      "id": "H07-PROB-SUPPORT-1",
      "kind": "Probation review",
      "title": "Nia Flores · Prioritising and escalating support cases",
      "text": "Missed the independent triage target during restricted access. After full access was granted, she cleared the independent practice queue to the revised benchmark.",
      "caseId": "H07"
    },
    "H07-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H07-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Nia Flores · Follow-through",
      "text": "Missed the agreed date and left the colleague to chase an update.",
      "caseId": "H07"
    },
    "H07-SCREEN-CULTURE-FEEDBACK": {
      "id": "H07-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Nia Flores · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H07"
    },
    "H07-SCREEN-CULTURE-MISTAKES": {
      "id": "H07-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Nia Flores · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H07"
    },
    "H07-SCREEN-CULTURE-RISKS": {
      "id": "H07-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Nia Flores · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H07"
    },
    "H07-STAGE-ROLE": {
      "id": "H07-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Nia Flores · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H07"
    },
    "H07-STAGE-SCREEN": {
      "id": "H07-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Nia Flores · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H07"
    },
    "H07-WORK": {
      "id": "H07-WORK",
      "kind": "Working conditions",
      "title": "Nia Flores · Working conditions",
      "text": "Production support tool and queue-history access were delayed until week five. The manager assigned shadowing before access and revised the independent triage benchmark.",
      "caseId": "H07"
    },
    "H07-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H07-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Nia Flores · Customer communication",
      "text": "Closed routine cases with an explanation and a practical next action.",
      "caseId": "H07"
    },
    "H07-WORK-EVIDENCE-SUPPORT-2": {
      "id": "H07-WORK-EVIDENCE-SUPPORT-2",
      "kind": "Probation review",
      "title": "Nia Flores · Applying support policies",
      "text": "Checked both the transfer status and the policy before suggesting a retry.",
      "caseId": "H07"
    },
    "H08-ASSESS-CSR-REPLIES": {
      "id": "H08-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Lila Moreno · Customer communication",
      "text": "Explained the decision politely but left the customer unsure what to do next.",
      "caseId": "H08"
    },
    "H08-ASSESS-SUPPORT-2": {
      "id": "H08-ASSESS-SUPPORT-2",
      "kind": "Interview notes",
      "title": "Lila Moreno · Applying support policies",
      "text": "Used the policy and transaction history to check whether an exception applied.",
      "caseId": "H08"
    },
    "H08-DECISION-CULTURE-RISKS": {
      "id": "H08-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Lila Moreno · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H08"
    },
    "H08-DECISION-SUPPORT-1": {
      "id": "H08-DECISION-SUPPORT-1",
      "kind": "Probation decision",
      "title": "Lila Moreno · Probation decision",
      "text": "The manager noted escalations left without a named owner as one reason Lila did not pass. The review also notes that two coaching sessions were cancelled.",
      "caseId": "H08",
      "summary": "Escalated tickets were left without a named owner."
    },
    "H08-FINAL-REVIEW": {
      "id": "H08-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Lila Moreno · Final probation review",
      "text": "Failed probation. The manager noted escalations left without a named owner as one reason Lila did not pass. The review also notes that two coaching sessions were cancelled.",
      "caseId": "H08"
    },
    "H08-INTERVIEW": {
      "id": "H08-INTERVIEW",
      "kind": "Interview notes",
      "title": "Lila Moreno · Role interview",
      "text": "The scenario was introduced but the interview ended early. The interviewer explicitly marked the exercise unassessed. The panel did not use it.",
      "caseId": "H08"
    },
    "H08-PROB-CULTURE-COMMITMENTS": {
      "id": "H08-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Lila Moreno · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H08"
    },
    "H08-PROB-CULTURE-FEEDBACK": {
      "id": "H08-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Lila Moreno · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H08"
    },
    "H08-PROB-CULTURE-MISTAKES": {
      "id": "H08-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Lila Moreno · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H08"
    },
    "H08-PROB-CULTURE-RISKS": {
      "id": "H08-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Lila Moreno · Raising risks early",
      "text": "Raised a growing queue backlog only after the team had already missed its chance to respond.",
      "caseId": "H08"
    },
    "H08-PROB-SUPPORT-1": {
      "id": "H08-PROB-SUPPORT-1",
      "kind": "Probation review",
      "title": "Lila Moreno · Prioritising and escalating support cases",
      "text": "Correctly classified routine cases. On two ambiguous escalations the ticket remained unowned and the customer missed an update.",
      "caseId": "H08"
    },
    "H08-PROB-SUPPORT-1-COACHING": {
      "id": "H08-PROB-SUPPORT-1-COACHING",
      "kind": "Probation review",
      "title": "Lila Moreno · Prioritising and escalating support cases",
      "text": "The review also records two planned escalation coaching sessions cancelled during queue coverage shortages.",
      "caseId": "H08"
    },
    "H08-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H08-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Lila Moreno · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H08"
    },
    "H08-SCREEN-CULTURE-FEEDBACK": {
      "id": "H08-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Lila Moreno · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H08"
    },
    "H08-SCREEN-CULTURE-MISTAKES": {
      "id": "H08-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Lila Moreno · Correcting mistakes",
      "text": "Acknowledged and fixed the issue but did not change the process.",
      "caseId": "H08"
    },
    "H08-SCREEN-CULTURE-RISKS": {
      "id": "H08-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Lila Moreno · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H08"
    },
    "H08-STAGE-ROLE": {
      "id": "H08-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Lila Moreno · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H08"
    },
    "H08-STAGE-SCREEN": {
      "id": "H08-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Lila Moreno · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "H08"
    },
    "H08-WORK": {
      "id": "H08-WORK",
      "kind": "Working conditions",
      "title": "Lila Moreno · Working conditions",
      "text": "Core support tools and queue access were available in week one. An escalation mentor was assigned in week two. Two planned coaching sessions were cancelled during queue coverage shortages.",
      "caseId": "H08"
    },
    "H08-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H08-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Lila Moreno · Customer communication",
      "text": "Improved draft replies after feedback and used clearer timelines in follow-ups.",
      "caseId": "H08"
    },
    "H08-WORK-EVIDENCE-SUPPORT-2": {
      "id": "H08-WORK-EVIDENCE-SUPPORT-2",
      "kind": "Probation review",
      "title": "Lila Moreno · Applying support policies",
      "text": "Applied transfer policy correctly on the sampled cases. The decision noted escalation ownership, not policy checks.",
      "caseId": "H08"
    },
    "H11-ASSESS-PM-ALIGN": {
      "id": "H11-ASSESS-PM-ALIGN",
      "kind": "Interview notes",
      "title": "Priya Mehta · Agreeing priorities with stakeholders",
      "text": "Explained what could wait but did not say how the final decision was communicated.",
      "caseId": "H11"
    },
    "H11-ASSESS-PM-MEASURE": {
      "id": "H11-ASSESS-PM-MEASURE",
      "kind": "Interview notes",
      "title": "Priya Mehta · Defining product success metrics",
      "text": "Named the decision the measurement should inform and the risk of a misleading baseline.",
      "caseId": "H11"
    },
    "H11-DECISION-CULTURE-COMMITMENTS": {
      "id": "H11-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Priya Mehta · Follow-through",
      "text": "The probation decision noted this gap.",
      "caseId": "H11",
      "summary": "Partners weren’t told the release would be late until after the promised date."
    },
    "H11-DECISION-PRODUCT-1": {
      "id": "H11-DECISION-PRODUCT-1",
      "kind": "Probation decision",
      "title": "Priya Mehta · Probation decision",
      "text": "The manager noted not choosing what to ship first as one reason Priya did not pass probation.",
      "caseId": "H11",
      "summary": "Release scope wasn’t cut to fit capacity, delaying launch."
    },
    "H11-FINAL-REVIEW": {
      "id": "H11-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Priya Mehta · Final probation review",
      "text": "Failed probation. The manager noted not choosing what to ship first as one reason Priya did not pass probation. The probation decision noted this gap.",
      "caseId": "H11"
    },
    "H11-INTERVIEW": {
      "id": "H11-INTERVIEW",
      "kind": "Interview notes",
      "title": "Priya Mehta · Role interview",
      "text": "The interview covered past launches. It did not ask Priya to choose what to ship with limited time.",
      "caseId": "H11"
    },
    "H11-PROB-CULTURE-COMMITMENTS": {
      "id": "H11-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Priya Mehta · Follow-through",
      "text": "Two partners learned the release date had moved only after the promised delivery date. The review noted late updates separately from choosing what to ship.",
      "caseId": "H11"
    },
    "H11-PROB-CULTURE-FEEDBACK": {
      "id": "H11-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Priya Mehta · Acting on feedback",
      "text": "Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.",
      "caseId": "H11"
    },
    "H11-PROB-CULTURE-MISTAKES": {
      "id": "H11-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Priya Mehta · Correcting mistakes",
      "text": "Corrected a mislabeled metric in the launch report but didn’t tell the teams using the first version.",
      "caseId": "H11"
    },
    "H11-PROB-CULTURE-RISKS": {
      "id": "H11-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Priya Mehta · Raising risks early",
      "text": "Flagged a launch dependency early, explained what was at risk and asked for a decision.",
      "caseId": "H11"
    },
    "H11-PROB-PRODUCT-1": {
      "id": "H11-PROB-PRODUCT-1",
      "kind": "Probation review",
      "title": "Priya Mehta · Product prioritisation",
      "text": "Priya kept three features in scope when the team had time for one. The launch slipped by three weeks.",
      "caseId": "H11"
    },
    "H11-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H11-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Priya Mehta · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H11"
    },
    "H11-SCREEN-CULTURE-FEEDBACK": {
      "id": "H11-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Priya Mehta · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H11"
    },
    "H11-SCREEN-CULTURE-MISTAKES": {
      "id": "H11-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Priya Mehta · Correcting mistakes",
      "text": "Acknowledged and fixed the issue but did not change the process.",
      "caseId": "H11"
    },
    "H11-SCREEN-CULTURE-RISKS": {
      "id": "H11-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Priya Mehta · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H11"
    },
    "H11-SHARED-SCREEN": {
      "id": "H11-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Priya Mehta · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H11"
    },
    "H11-STAGE-PM-ALIGN": {
      "id": "H11-STAGE-PM-ALIGN",
      "kind": "Stage record",
      "title": "Priya Mehta · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H11"
    },
    "H11-STAGE-PM-MEASURE": {
      "id": "H11-STAGE-PM-MEASURE",
      "kind": "Stage record",
      "title": "Priya Mehta · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H11"
    },
    "H11-STAGE-ROLE": {
      "id": "H11-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Priya Mehta · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H11"
    },
    "H11-WORK": {
      "id": "H11-WORK",
      "kind": "Working conditions",
      "title": "Priya Mehta · Working conditions",
      "text": "Engineering gave Priya capacity estimates before planning. She could move features to the next release.",
      "caseId": "H11"
    },
    "H11-WORK-EVIDENCE-PM-ALIGN": {
      "id": "H11-WORK-EVIDENCE-PM-ALIGN",
      "kind": "Probation review",
      "title": "Priya Mehta · Agreeing priorities with stakeholders",
      "text": "Got agreement on what to defer and updated the team before implementation.",
      "caseId": "H11"
    },
    "H11-WORK-EVIDENCE-PM-MEASURE": {
      "id": "H11-WORK-EVIDENCE-PM-MEASURE",
      "kind": "Probation review",
      "title": "Priya Mehta · Defining product success metrics",
      "text": "Set the launch baseline before release. The decision noted the delay from retaining too much scope, not measurement.",
      "caseId": "H11"
    },
    "H12-ASSESS-PM-ALIGN": {
      "id": "H12-ASSESS-PM-ALIGN",
      "kind": "Interview notes",
      "title": "Samir Haddad · Agreeing priorities with stakeholders",
      "text": "Explained how a scope disagreement ended with a decision the team could act on.",
      "caseId": "H12"
    },
    "H12-ASSESS-PM-MEASURE": {
      "id": "H12-ASSESS-PM-MEASURE",
      "kind": "Interview notes",
      "title": "Samir Haddad · Defining product success metrics",
      "text": "Chose successful verification completion as the primary measure, set a comparison baseline and flagged traffic-mix changes.",
      "caseId": "H12"
    },
    "H12-DECISION-CULTURE-FEEDBACK": {
      "id": "H12-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Samir Haddad · Acting on feedback",
      "text": "The probation decision noted this gap.",
      "caseId": "H12"
    },
    "H12-DECISION-PRODUCT-1": {
      "id": "H12-DECISION-PRODUCT-1",
      "kind": "Probation decision",
      "title": "Samir Haddad · Probation decision",
      "text": "The manager noted the help Samir needed to decide what to ship as a reason to pass him with a development plan.",
      "caseId": "H12"
    },
    "H12-FINAL-REVIEW": {
      "id": "H12-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Samir Haddad · Final probation review",
      "text": "Pass with development areas. Shipped the key fix once scope was agreed. Development priorities: agree what to defer, set a baseline before launch and check whether changes made after feedback addressed the problem.",
      "caseId": "H12"
    },
    "H12-INTERVIEW": {
      "id": "H12-INTERVIEW",
      "kind": "Interview notes",
      "title": "Samir Haddad · Role interview",
      "text": "Samir tried to keep all three requests in the plan. The interviewer flagged that he hadn’t made a choice, but the hiring panel did not discuss it.",
      "caseId": "H12"
    },
    "H12-PROB-CULTURE-COMMITMENTS": {
      "id": "H12-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Samir Haddad · Follow-through",
      "text": "Delivered the agreed release plan and closed the loop with colleagues.",
      "caseId": "H12"
    },
    "H12-PROB-CULTURE-FEEDBACK": {
      "id": "H12-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Samir Haddad · Acting on feedback",
      "text": "Revised the planning brief after feedback but did not check if the change solved the problem.",
      "caseId": "H12"
    },
    "H12-PROB-CULTURE-MISTAKES": {
      "id": "H12-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Samir Haddad · Correcting mistakes",
      "text": "Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.",
      "caseId": "H12"
    },
    "H12-PROB-CULTURE-RISKS": {
      "id": "H12-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Samir Haddad · Raising risks early",
      "text": "Flagged a launch dependency early, explained what was at risk and asked for a decision.",
      "caseId": "H12"
    },
    "H12-PROB-PRODUCT-1": {
      "id": "H12-PROB-PRODUCT-1",
      "kind": "Probation review",
      "title": "Samir Haddad · Product prioritisation",
      "text": "Samir initially kept every request in the release. The team shipped the key fix on time after his manager helped him decide what could wait.",
      "caseId": "H12"
    },
    "H12-REVIEW-PM-ALIGN": {
      "id": "H12-REVIEW-PM-ALIGN",
      "kind": "Probation decision",
      "title": "Samir Haddad · Final probation decision",
      "text": "Initially left the scope decision open. After feedback he circulated a decision agreed with Engineering.",
      "caseId": "H12"
    },
    "H12-REVIEW-PM-MEASURE": {
      "id": "H12-REVIEW-PM-MEASURE",
      "kind": "Probation decision",
      "title": "Samir Haddad · Final probation decision",
      "text": "The development plan includes defining a pre-launch baseline so changes can be evaluated.",
      "caseId": "H12",
      "summary": "The development plan includes defining a pre-launch baseline so changes can be evaluated.",
      "repeatsProbationFeedback": false
    },
    "H12-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H12-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Samir Haddad · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H12"
    },
    "H12-SCREEN-CULTURE-FEEDBACK": {
      "id": "H12-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Samir Haddad · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H12"
    },
    "H12-SCREEN-CULTURE-MISTAKES": {
      "id": "H12-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Samir Haddad · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H12"
    },
    "H12-SCREEN-CULTURE-RISKS": {
      "id": "H12-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Samir Haddad · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H12"
    },
    "H12-SHARED-SCREEN": {
      "id": "H12-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Samir Haddad · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H12"
    },
    "H12-STAGE-PM-ALIGN": {
      "id": "H12-STAGE-PM-ALIGN",
      "kind": "Stage record",
      "title": "Samir Haddad · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H12"
    },
    "H12-STAGE-PM-MEASURE": {
      "id": "H12-STAGE-PM-MEASURE",
      "kind": "Stage record",
      "title": "Samir Haddad · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H12"
    },
    "H12-STAGE-ROLE": {
      "id": "H12-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Samir Haddad · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H12"
    },
    "H12-WORK": {
      "id": "H12-WORK",
      "kind": "Working conditions",
      "title": "Samir Haddad · Working conditions",
      "text": "Engineering shared estimates at the start of planning. The manager stepped in at the second review.",
      "caseId": "H12"
    },
    "H12-WORK-EVIDENCE-PM-ALIGN": {
      "id": "H12-WORK-EVIDENCE-PM-ALIGN",
      "kind": "Probation review",
      "title": "Samir Haddad · Agreeing priorities with stakeholders",
      "text": "Initially left the scope decision open. After feedback he circulated a decision agreed with Engineering.",
      "caseId": "H12"
    },
    "H12-WORK-EVIDENCE-PM-MEASURE": {
      "id": "H12-WORK-EVIDENCE-PM-MEASURE",
      "kind": "Probation review",
      "title": "Samir Haddad · Defining product success metrics",
      "text": "Released the identity verification change without recording the previous completion rate. The team could not tell whether completion improved.",
      "caseId": "H12"
    },
    "H13-ASSESS-PM-ALIGN": {
      "id": "H13-ASSESS-PM-ALIGN",
      "kind": "Interview notes",
      "title": "Nina Costa · Agreeing priorities with stakeholders",
      "text": "Described sharing trade-offs with Sales and Engineering before committing to a date.",
      "caseId": "H13"
    },
    "H13-ASSESS-PM-MEASURE": {
      "id": "H13-ASSESS-PM-MEASURE",
      "kind": "Interview notes",
      "title": "Nina Costa · Defining product success metrics",
      "text": "Chose first-session activation, specified a pre-launch baseline and explained why acquisition mix could distort the result.",
      "caseId": "H13"
    },
    "H13-DECISION-CULTURE-RISKS": {
      "id": "H13-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Nina Costa · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H13"
    },
    "H13-DECISION-PRODUCT-1": {
      "id": "H13-DECISION-PRODUCT-1",
      "kind": "Probation decision",
      "title": "Nina Costa · Probation decision",
      "text": "The manager noted deciding what to ship and getting the fix out on time as one reason Nina had a strong pass.",
      "caseId": "H13"
    },
    "H13-FINAL-REVIEW": {
      "id": "H13-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Nina Costa · Final probation review",
      "text": "Strong pass. Prioritised the checkout fix and delivered it on time. The launch measurement review separately noted the missing success threshold.",
      "caseId": "H13"
    },
    "H13-INTERVIEW": {
      "id": "H13-INTERVIEW",
      "kind": "Interview notes",
      "title": "Nina Costa · Role interview",
      "text": "Nina chose the sign-in fix over a new report because customers couldn’t access the product. She said when the team could build the report instead.",
      "caseId": "H13"
    },
    "H13-PROB-CULTURE-COMMITMENTS": {
      "id": "H13-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Nina Costa · Follow-through",
      "text": "Delivered the agreed release plan and closed the loop with colleagues.",
      "caseId": "H13"
    },
    "H13-PROB-CULTURE-FEEDBACK": {
      "id": "H13-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Nina Costa · Acting on feedback",
      "text": "Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.",
      "caseId": "H13"
    },
    "H13-PROB-CULTURE-MISTAKES": {
      "id": "H13-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Nina Costa · Correcting mistakes",
      "text": "Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.",
      "caseId": "H13"
    },
    "H13-PROB-CULTURE-RISKS": {
      "id": "H13-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Nina Costa · Raising risks early",
      "text": "Raised a launch dependency only after the team had already missed its chance to respond.",
      "caseId": "H13"
    },
    "H13-PROB-PRODUCT-1": {
      "id": "H13-PROB-PRODUCT-1",
      "kind": "Probation review",
      "title": "Nina Costa · Product prioritisation",
      "text": "Nina fixed a checkout problem before starting a redesign. She agreed what could wait with the team, and the fix shipped on time.",
      "caseId": "H13"
    },
    "H13-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H13-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Nina Costa · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H13"
    },
    "H13-SCREEN-CULTURE-FEEDBACK": {
      "id": "H13-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Nina Costa · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H13"
    },
    "H13-SCREEN-CULTURE-MISTAKES": {
      "id": "H13-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Nina Costa · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H13"
    },
    "H13-SCREEN-CULTURE-RISKS": {
      "id": "H13-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Nina Costa · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H13"
    },
    "H13-SHARED-SCREEN": {
      "id": "H13-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Nina Costa · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H13"
    },
    "H13-STAGE-PM-ALIGN": {
      "id": "H13-STAGE-PM-ALIGN",
      "kind": "Stage record",
      "title": "Nina Costa · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H13"
    },
    "H13-STAGE-PM-MEASURE": {
      "id": "H13-STAGE-PM-MEASURE",
      "kind": "Stage record",
      "title": "Nina Costa · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H13"
    },
    "H13-STAGE-ROLE": {
      "id": "H13-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Nina Costa · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H13"
    },
    "H13-WORK": {
      "id": "H13-WORK",
      "kind": "Working conditions",
      "title": "Nina Costa · Working conditions",
      "text": "Engineering shared estimates before planning. Nina could decide which work stayed in the release.",
      "caseId": "H13"
    },
    "H13-WORK-EVIDENCE-PM-ALIGN": {
      "id": "H13-WORK-EVIDENCE-PM-ALIGN",
      "kind": "Probation review",
      "title": "Nina Costa · Agreeing priorities with stakeholders",
      "text": "Resolved a disagreement about a launch dependency and confirmed the decision in writing.",
      "caseId": "H13"
    },
    "H13-WORK-EVIDENCE-PM-MEASURE": {
      "id": "H13-WORK-EVIDENCE-PM-MEASURE",
      "kind": "Probation review",
      "title": "Nina Costa · Defining product success metrics",
      "text": "The activation change shipped without an agreed success threshold. The team tracked uptake but could not judge whether the change worked.",
      "caseId": "H13"
    },
    "H21-ASSESS-SALES-1": {
      "id": "H21-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Alba Ortiz · Lead generation",
      "text": "Picked prospects using firm size and a buying trigger.",
      "caseId": "H21"
    },
    "H21-ASSESS-SDR-OUTREACH": {
      "id": "H21-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Alba Ortiz · Outbound outreach",
      "text": "Wrote an opener tied to a recent product launch.",
      "caseId": "H21"
    },
    "H21-FINAL-REVIEW": {
      "id": "H21-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Alba Ortiz · Final probation review",
      "text": "Failed probation. Three prospects reached Sales without notes on urgency or fit. The probation decision noted those handovers. Passed leads to the Sales queue without a named owner confirming receipt. The review noted this separately from incomplete qualification notes.",
      "caseId": "H21"
    },
    "H21-INTERVIEW": {
      "id": "H21-INTERVIEW",
      "kind": "Interview notes",
      "title": "Alba Ortiz · Role interview",
      "text": "Checked that the buyer fit the target, confirmed the problem and asked when it needed solving before passing the lead to Sales.",
      "caseId": "H21"
    },
    "H21-PROB-CULTURE-COMMITMENTS": {
      "id": "H21-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Alba Ortiz · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H21"
    },
    "H21-PROB-CULTURE-FEEDBACK": {
      "id": "H21-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Alba Ortiz · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H21"
    },
    "H21-PROB-CULTURE-HANDOVER": {
      "id": "H21-PROB-CULTURE-HANDOVER",
      "kind": "Probation review",
      "title": "Alba Ortiz · Take ownership of handovers",
      "text": "Passed leads to the Sales queue without a named owner confirming receipt. The review noted this separately from incomplete qualification notes.",
      "caseId": "H21"
    },
    "H21-PROB-CULTURE-MISTAKES": {
      "id": "H21-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Alba Ortiz · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H21"
    },
    "H21-PROB-CULTURE-RISKS": {
      "id": "H21-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Alba Ortiz · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H21"
    },
    "H21-PROB-SALES-2": {
      "id": "H21-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Alba Ortiz · Lead qualification",
      "text": "In two reviewed calls, checked fit, need and timing before qualifying the leads. The notes sent to Sales were incomplete.",
      "caseId": "H21"
    },
    "H21-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H21-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Alba Ortiz · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H21"
    },
    "H21-SCREEN-CULTURE-FEEDBACK": {
      "id": "H21-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Alba Ortiz · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H21"
    },
    "H21-SCREEN-CULTURE-MISTAKES": {
      "id": "H21-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Alba Ortiz · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H21"
    },
    "H21-SCREEN-CULTURE-RISKS": {
      "id": "H21-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Alba Ortiz · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H21"
    },
    "H21-SHARED-SCREEN": {
      "id": "H21-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Alba Ortiz · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H21"
    },
    "H21-STAGE-ROLE": {
      "id": "H21-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Alba Ortiz · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H21"
    },
    "H21-WORK": {
      "id": "H21-WORK",
      "kind": "Working conditions",
      "title": "Alba Ortiz · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H21"
    },
    "H21-WORK-EVIDENCE-SALES-1": {
      "id": "H21-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Alba Ortiz · Lead generation",
      "text": "Met the first two prospect-list targets. The probation decision noted handover notes, not lead sourcing.",
      "caseId": "H21"
    },
    "H21-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H21-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Alba Ortiz · Outbound outreach",
      "text": "Reviewed how often prospects replied in his first month and rewrote an opening line that sounded too generic.",
      "caseId": "H21"
    },
    "H22-ASSESS-SALES-1": {
      "id": "H22-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Daniel Price · Lead generation",
      "text": "Picked plausible accounts by company size, but could not explain which ones to contact first or what made them likely buyers.",
      "caseId": "H22"
    },
    "H22-ASSESS-SDR-OUTREACH": {
      "id": "H22-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Daniel Price · Outbound outreach",
      "text": "Personalised a first email around the account’s expansion plans.",
      "caseId": "H22"
    },
    "H22-DECISION-CULTURE-COMMITMENTS": {
      "id": "H22-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Daniel Price · Follow-through",
      "text": "The probation decision noted this gap.",
      "caseId": "H22"
    },
    "H22-FINAL-REVIEW": {
      "id": "H22-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Daniel Price · Final probation review",
      "text": "Pass with development areas. Sales returned four leads because the handover did not say what each buyer needed. That contributed to the development plan. Follow-through: Missed two agreed updates to Sales. The review noted the missed commitments alongside the handover documentation gap.",
      "caseId": "H22"
    },
    "H22-INTERVIEW": {
      "id": "H22-INTERVIEW",
      "kind": "Interview notes",
      "title": "Daniel Price · Role interview",
      "text": "Confirmed the buyer fit and had an active need, then checked timing before deciding to progress the lead.",
      "caseId": "H22"
    },
    "H22-PROB-CULTURE-COMMITMENTS": {
      "id": "H22-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Daniel Price · Follow-through",
      "text": "Missed two agreed updates to Sales. The review noted the missed commitments alongside the handover documentation gap.",
      "caseId": "H22"
    },
    "H22-PROB-CULTURE-FEEDBACK": {
      "id": "H22-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Daniel Price · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H22"
    },
    "H22-PROB-CULTURE-MISTAKES": {
      "id": "H22-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Daniel Price · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H22"
    },
    "H22-PROB-CULTURE-RISKS": {
      "id": "H22-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Daniel Price · Raising risks early",
      "text": "No observation recorded for this behaviour.",
      "caseId": "H22"
    },
    "H22-PROB-SALES-2": {
      "id": "H22-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Daniel Price · Lead qualification",
      "text": "Confirmed buyer need and timing in sampled calls. Sales returned the leads for incomplete notes, not incorrect qualification.",
      "caseId": "H22"
    },
    "H22-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H22-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Daniel Price · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H22"
    },
    "H22-SCREEN-CULTURE-FEEDBACK": {
      "id": "H22-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Daniel Price · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H22"
    },
    "H22-SCREEN-CULTURE-MISTAKES": {
      "id": "H22-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Daniel Price · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H22"
    },
    "H22-SCREEN-CULTURE-RISKS": {
      "id": "H22-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Daniel Price · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H22"
    },
    "H22-SHARED-SCREEN": {
      "id": "H22-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Daniel Price · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H22"
    },
    "H22-STAGE-ROLE": {
      "id": "H22-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Daniel Price · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H22"
    },
    "H22-WORK": {
      "id": "H22-WORK",
      "kind": "Working conditions",
      "title": "Daniel Price · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H22"
    },
    "H22-WORK-EVIDENCE-SALES-1": {
      "id": "H22-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Daniel Price · Lead generation",
      "text": "Added qualified companies to the prospect list in consecutive weekly reviews.",
      "caseId": "H22"
    },
    "H22-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H22-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Daniel Price · Outbound outreach",
      "text": "Wrote account-specific messages independently in weekly outreach reviews.",
      "caseId": "H22"
    },
    "H23-ASSESS-SALES-1": {
      "id": "H23-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Noor Ahmed · Lead generation",
      "text": "Used an expansion announcement to identify relevant accounts.",
      "caseId": "H23"
    },
    "H23-ASSESS-SDR-OUTREACH": {
      "id": "H23-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Noor Ahmed · Outbound outreach",
      "text": "Explained the business reason for the message instead of relying on a template.",
      "caseId": "H23"
    },
    "H23-DECISION-CULTURE-COMMITMENTS": {
      "id": "H23-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Noor Ahmed · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H23"
    },
    "H23-DECISION-CULTURE-MISTAKES": {
      "id": "H23-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Noor Ahmed · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H23"
    },
    "H23-FINAL-REVIEW": {
      "id": "H23-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Noor Ahmed · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H23"
    },
    "H23-INTERVIEW": {
      "id": "H23-INTERVIEW",
      "kind": "Interview notes",
      "title": "Noor Ahmed · Role interview",
      "text": "Checked fit and need but did not ask when the buyer would decide.",
      "caseId": "H23"
    },
    "H23-PROB-CULTURE-COMMITMENTS": {
      "id": "H23-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Noor Ahmed · Follow-through",
      "text": "Needed a reminder to tell colleagues when the prospect list would be ready.",
      "caseId": "H23"
    },
    "H23-PROB-CULTURE-FEEDBACK": {
      "id": "H23-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Noor Ahmed · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H23"
    },
    "H23-PROB-CULTURE-MISTAKES": {
      "id": "H23-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Noor Ahmed · Correcting mistakes",
      "text": "Corrected a duplicate outreach list after feedback but left no check to catch it next time.",
      "caseId": "H23"
    },
    "H23-PROB-CULTURE-RISKS": {
      "id": "H23-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Noor Ahmed · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H23"
    },
    "H23-PROB-SALES-2": {
      "id": "H23-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Noor Ahmed · Lead qualification",
      "text": "Recorded why three buyers met the fit, need and timing checks and paused a lead without a decision date.",
      "caseId": "H23"
    },
    "H23-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H23-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Noor Ahmed · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H23"
    },
    "H23-SCREEN-CULTURE-FEEDBACK": {
      "id": "H23-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Noor Ahmed · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H23"
    },
    "H23-SCREEN-CULTURE-MISTAKES": {
      "id": "H23-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Noor Ahmed · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H23"
    },
    "H23-SCREEN-CULTURE-RISKS": {
      "id": "H23-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Noor Ahmed · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H23"
    },
    "H23-SHARED-SCREEN": {
      "id": "H23-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Noor Ahmed · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H23"
    },
    "H23-STAGE-ROLE": {
      "id": "H23-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Noor Ahmed · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H23"
    },
    "H23-WORK": {
      "id": "H23-WORK",
      "kind": "Working conditions",
      "title": "Noor Ahmed · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H23"
    },
    "H23-WORK-EVIDENCE-SALES-1": {
      "id": "H23-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Noor Ahmed · Lead generation",
      "text": "Used new account information to revise the list before starting outreach.",
      "caseId": "H23"
    },
    "H23-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H23-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Noor Ahmed · Outbound outreach",
      "text": "Tested two relevant openers and explained which one earned more useful replies.",
      "caseId": "H23"
    },
    "H24-ASSESS-SALES-1": {
      "id": "H24-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Tomas Vega · Lead generation",
      "text": "Picked prospects using firm size and a buying trigger.",
      "caseId": "H24"
    },
    "H24-ASSESS-SDR-OUTREACH": {
      "id": "H24-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Tomas Vega · Outbound outreach",
      "text": "Mentioned the account’s expansion in the first email but gave the buyer no specific reason to take a call.",
      "caseId": "H24"
    },
    "H24-DECISION-CULTURE-FEEDBACK": {
      "id": "H24-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Tomas Vega · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H24"
    },
    "H24-DECISION-CULTURE-RISKS": {
      "id": "H24-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Tomas Vega · Raising risks early",
      "text": "The probation decision noted this gap.",
      "caseId": "H24"
    },
    "H24-FINAL-REVIEW": {
      "id": "H24-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Tomas Vega · Final probation review",
      "text": "Pass with development areas. The review noted Raising risks early: Raised an incomplete prospect list only after the team had already missed its chance to respond.",
      "caseId": "H24"
    },
    "H24-INTERVIEW": {
      "id": "H24-INTERVIEW",
      "kind": "Interview notes",
      "title": "Tomas Vega · Role interview",
      "text": "Checked account fit and the buyer’s deadline. Kept the lead in discovery until the buyer confirmed a need.",
      "caseId": "H24"
    },
    "H24-PROB-CULTURE-COMMITMENTS": {
      "id": "H24-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Tomas Vega · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H24"
    },
    "H24-PROB-CULTURE-FEEDBACK": {
      "id": "H24-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Tomas Vega · Acting on feedback",
      "text": "Acknowledged the feedback on the call summary but repeated the same issue on the next one.",
      "caseId": "H24"
    },
    "H24-PROB-CULTURE-MISTAKES": {
      "id": "H24-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Tomas Vega · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H24"
    },
    "H24-PROB-CULTURE-RISKS": {
      "id": "H24-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Tomas Vega · Raising risks early",
      "text": "Raised an incomplete prospect list only after the team had already missed its chance to respond.",
      "caseId": "H24"
    },
    "H24-PROB-SALES-2": {
      "id": "H24-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Tomas Vega · Lead qualification",
      "text": "Left weak-fit prospects in discovery until the buyer confirmed a problem and a purchase window.",
      "caseId": "H24"
    },
    "H24-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H24-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Tomas Vega · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H24"
    },
    "H24-SCREEN-CULTURE-FEEDBACK": {
      "id": "H24-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Tomas Vega · Acting on feedback",
      "text": "Agreed with the feedback but could not describe a change.",
      "caseId": "H24"
    },
    "H24-SCREEN-CULTURE-MISTAKES": {
      "id": "H24-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Tomas Vega · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H24"
    },
    "H24-SCREEN-CULTURE-RISKS": {
      "id": "H24-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Tomas Vega · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H24"
    },
    "H24-SHARED-SCREEN": {
      "id": "H24-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Tomas Vega · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H24"
    },
    "H24-STAGE-ROLE": {
      "id": "H24-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Tomas Vega · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H24"
    },
    "H24-WORK": {
      "id": "H24-WORK",
      "kind": "Working conditions",
      "title": "Tomas Vega · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H24"
    },
    "H24-WORK-EVIDENCE-SALES-1": {
      "id": "H24-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Tomas Vega · Lead generation",
      "text": "Built a focused prospect list in the first month and removed accounts without a viable buyer.",
      "caseId": "H24"
    },
    "H24-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H24-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Tomas Vega · Outbound outreach",
      "text": "Reviewed how often prospects replied in his first month and rewrote an opening line that sounded too generic.",
      "caseId": "H24"
    },
    "H25-ASSESS-SALES-1": {
      "id": "H25-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Mae Collins · Lead generation",
      "text": "Sorted accounts by likely fit before building the list.",
      "caseId": "H25"
    },
    "H25-ASSESS-SDR-OUTREACH": {
      "id": "H25-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Mae Collins · Outbound outreach",
      "text": "Personalised a first email around the account’s expansion plans.",
      "caseId": "H25"
    },
    "H25-FINAL-REVIEW": {
      "id": "H25-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Mae Collins · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H25"
    },
    "H25-INTERVIEW": {
      "id": "H25-INTERVIEW",
      "kind": "Interview notes",
      "title": "Mae Collins · Role interview",
      "text": "Confirmed need and timing but spotted that the account fell outside the target profile. Did not advance the lead.",
      "caseId": "H25"
    },
    "H25-PROB-CULTURE-COMMITMENTS": {
      "id": "H25-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Mae Collins · Follow-through",
      "text": "Sent the agreed prospect list but only confirmed who would take the next steps after a reminder.",
      "caseId": "H25"
    },
    "H25-PROB-CULTURE-FEEDBACK": {
      "id": "H25-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Mae Collins · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H25"
    },
    "H25-PROB-CULTURE-MISTAKES": {
      "id": "H25-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Mae Collins · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H25"
    },
    "H25-PROB-CULTURE-RISKS": {
      "id": "H25-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Mae Collins · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H25"
    },
    "H25-PROB-SALES-2": {
      "id": "H25-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Mae Collins · Lead qualification",
      "text": "Confirmed the buying window and active need in sampled leads before deciding which to progress.",
      "caseId": "H25"
    },
    "H25-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H25-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Mae Collins · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H25"
    },
    "H25-SCREEN-CULTURE-FEEDBACK": {
      "id": "H25-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Mae Collins · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H25"
    },
    "H25-SCREEN-CULTURE-MISTAKES": {
      "id": "H25-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Mae Collins · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H25"
    },
    "H25-SCREEN-CULTURE-RISKS": {
      "id": "H25-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Mae Collins · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H25"
    },
    "H25-SHARED-SCREEN": {
      "id": "H25-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Mae Collins · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H25"
    },
    "H25-STAGE-ROLE": {
      "id": "H25-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Mae Collins · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H25"
    },
    "H25-WORK": {
      "id": "H25-WORK",
      "kind": "Working conditions",
      "title": "Mae Collins · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H25"
    },
    "H25-WORK-EVIDENCE-SALES-1": {
      "id": "H25-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Mae Collins · Lead generation",
      "text": "Added qualified companies to the prospect list in consecutive weekly reviews.",
      "caseId": "H25"
    },
    "H25-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H25-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Mae Collins · Outbound outreach",
      "text": "Wrote account-specific messages independently in weekly outreach reviews.",
      "caseId": "H25"
    },
    "H26-ASSESS-SALES-1": {
      "id": "H26-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Lucia Rivas · Lead generation",
      "text": "Used an expansion announcement to identify relevant accounts.",
      "caseId": "H26"
    },
    "H26-ASSESS-SDR-OUTREACH": {
      "id": "H26-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Lucia Rivas · Outbound outreach",
      "text": "Explained the business reason for the message instead of relying on a template.",
      "caseId": "H26"
    },
    "H26-FINAL-REVIEW": {
      "id": "H26-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Lucia Rivas · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H26"
    },
    "H26-INTERVIEW": {
      "id": "H26-INTERVIEW",
      "kind": "Interview notes",
      "title": "Lucia Rivas · Role interview",
      "text": "Checked fit, confirmed a specific need and used the buyer’s renewal date to decide when to advance the lead.",
      "caseId": "H26"
    },
    "H26-PROB-CULTURE-COMMITMENTS": {
      "id": "H26-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Lucia Rivas · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H26"
    },
    "H26-PROB-CULTURE-FEEDBACK": {
      "id": "H26-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Lucia Rivas · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H26"
    },
    "H26-PROB-CULTURE-MISTAKES": {
      "id": "H26-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Lucia Rivas · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H26"
    },
    "H26-PROB-CULTURE-RISKS": {
      "id": "H26-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Lucia Rivas · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H26"
    },
    "H26-PROB-SALES-2": {
      "id": "H26-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Lucia Rivas · Lead qualification",
      "text": "No live discovery calls were available to review until the account list and CRM permissions arrived.",
      "caseId": "H26"
    },
    "H26-REVIEW-SDR-OUTREACH": {
      "id": "H26-REVIEW-SDR-OUTREACH",
      "kind": "Probation decision",
      "title": "Lucia Rivas · Final probation decision",
      "text": "Access to the email tooling was delayed, so the first outbound target was excluded from the review.",
      "caseId": "H26"
    },
    "H26-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H26-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Lucia Rivas · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H26"
    },
    "H26-SCREEN-CULTURE-FEEDBACK": {
      "id": "H26-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Lucia Rivas · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H26"
    },
    "H26-SCREEN-CULTURE-MISTAKES": {
      "id": "H26-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Lucia Rivas · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H26"
    },
    "H26-SCREEN-CULTURE-RISKS": {
      "id": "H26-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Lucia Rivas · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H26"
    },
    "H26-SHARED-SCREEN": {
      "id": "H26-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Lucia Rivas · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H26"
    },
    "H26-STAGE-ROLE": {
      "id": "H26-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Lucia Rivas · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H26"
    },
    "H26-WORK": {
      "id": "H26-WORK",
      "kind": "Working conditions",
      "title": "Lucia Rivas · Working conditions",
      "text": "The account list and CRM permissions arrived three weeks after the planned start.",
      "caseId": "H26"
    },
    "H26-WORK-EVIDENCE-SALES-1": {
      "id": "H26-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Lucia Rivas · Lead generation",
      "text": "",
      "caseId": "H26"
    },
    "H26-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H26-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Lucia Rivas · Outbound outreach",
      "text": "Access to the email tooling was delayed, so the first outbound target was excluded from the review.",
      "caseId": "H26"
    },
    "H27-ASSESS-SALES-1": {
      "id": "H27-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Leo Martins · Lead generation",
      "text": "Picked prospects using firm size and a buying trigger.",
      "caseId": "H27"
    },
    "H27-ASSESS-SDR-OUTREACH": {
      "id": "H27-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Leo Martins · Outbound outreach",
      "text": "Wrote an opener tied to a recent product launch.",
      "caseId": "H27"
    },
    "H27-DECISION-CULTURE-RISKS": {
      "id": "H27-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Leo Martins · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H27"
    },
    "H27-FINAL-DECISION-SALES-1": {
      "id": "H27-FINAL-DECISION-SALES-1",
      "kind": "Probation decision",
      "title": "Leo Martins · Probation decision",
      "text": "This was one reason for the failed probation.",
      "caseId": "H27",
      "summary": "Prospect lists repeatedly included accounts outside the agreed target, even after feedback.",
      "repeatsProbationFeedback": true
    },
    "H27-FINAL-REVIEW": {
      "id": "H27-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Leo Martins · Final probation review",
      "text": "Failed probation. The manager gave this as one reason for the failed probation: Prospect lists repeatedly included accounts outside the agreed target, even after feedback.",
      "caseId": "H27"
    },
    "H27-PROB-CULTURE-COMMITMENTS": {
      "id": "H27-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Leo Martins · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H27"
    },
    "H27-PROB-CULTURE-FEEDBACK": {
      "id": "H27-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Leo Martins · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H27"
    },
    "H27-PROB-CULTURE-MISTAKES": {
      "id": "H27-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Leo Martins · Correcting mistakes",
      "text": "Reported a duplicate outreach list, corrected the record and added a check to prevent a repeat.",
      "caseId": "H27"
    },
    "H27-PROB-CULTURE-RISKS": {
      "id": "H27-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Leo Martins · Raising risks early",
      "text": "Raised an incomplete prospect list only after the team had already missed its chance to respond.",
      "caseId": "H27"
    },
    "H27-PROB-SALES-2": {
      "id": "H27-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Leo Martins · Lead qualification",
      "text": "The review discussed outreach reply rates but recorded no lead qualification observation.",
      "caseId": "H27"
    },
    "H27-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H27-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Leo Martins · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H27"
    },
    "H27-SCREEN-CULTURE-FEEDBACK": {
      "id": "H27-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Leo Martins · Acting on feedback",
      "text": "Agreed with the feedback but could not describe a change.",
      "caseId": "H27"
    },
    "H27-SCREEN-CULTURE-MISTAKES": {
      "id": "H27-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Leo Martins · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H27"
    },
    "H27-SCREEN-CULTURE-RISKS": {
      "id": "H27-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Leo Martins · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H27"
    },
    "H27-SHARED-SCREEN": {
      "id": "H27-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Leo Martins · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H27"
    },
    "H27-STAGE-ROLE": {
      "id": "H27-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Leo Martins · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H27"
    },
    "H27-WORK": {
      "id": "H27-WORK",
      "kind": "Working conditions",
      "title": "Leo Martins · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H27"
    },
    "H27-WORK-EVIDENCE-SALES-1": {
      "id": "H27-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Leo Martins · Lead generation",
      "text": "Prospect lists still included companies outside the target market after feedback.",
      "caseId": "H27"
    },
    "H27-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H27-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Leo Martins · Outbound outreach",
      "text": "Consistently gave prospects a clear reason to reply.",
      "caseId": "H27"
    },
    "H28-ASSESS-SALES-1": {
      "id": "H28-ASSESS-SALES-1",
      "kind": "Interview notes",
      "title": "Fatima Saleh · Lead generation",
      "text": "Sorted accounts by likely fit before building the list.",
      "caseId": "H28"
    },
    "H28-ASSESS-SDR-OUTREACH": {
      "id": "H28-ASSESS-SDR-OUTREACH",
      "kind": "Interview notes",
      "title": "Fatima Saleh · Outbound outreach",
      "text": "Personalised a first email around the account’s expansion plans.",
      "caseId": "H28"
    },
    "H28-DECISION-CULTURE-MISTAKES": {
      "id": "H28-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Fatima Saleh · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H28"
    },
    "H28-FINAL-REVIEW": {
      "id": "H28-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Fatima Saleh · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H28"
    },
    "H28-INTERVIEW": {
      "id": "H28-INTERVIEW",
      "kind": "Interview notes",
      "title": "Fatima Saleh · Role interview",
      "text": "Confirmed the account fit, asked what the buyer needed to fix and checked their decision date before advancing the lead.",
      "caseId": "H28"
    },
    "H28-PROB-CULTURE-COMMITMENTS": {
      "id": "H28-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Fatima Saleh · Follow-through",
      "text": "Delivered the agreed prospect list and closed the loop with colleagues.",
      "caseId": "H28"
    },
    "H28-PROB-CULTURE-FEEDBACK": {
      "id": "H28-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Fatima Saleh · Acting on feedback",
      "text": "Applied feedback to the next call summary and checked with the reviewer that it resolved the issue.",
      "caseId": "H28"
    },
    "H28-PROB-CULTURE-MISTAKES": {
      "id": "H28-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Fatima Saleh · Correcting mistakes",
      "text": "Corrected a duplicate outreach list after feedback but left no check to catch it next time.",
      "caseId": "H28"
    },
    "H28-PROB-CULTURE-RISKS": {
      "id": "H28-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Fatima Saleh · Raising risks early",
      "text": "Flagged an incomplete prospect list early, explained what was at risk and asked for a decision.",
      "caseId": "H28"
    },
    "H28-PROB-SALES-2": {
      "id": "H28-PROB-SALES-2",
      "kind": "Probation review",
      "title": "Fatima Saleh · Lead qualification",
      "text": "Confirmed fit, need and buying window on sampled calls in a new segment before passing the leads to Sales.",
      "caseId": "H28"
    },
    "H28-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H28-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Fatima Saleh · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H28"
    },
    "H28-SCREEN-CULTURE-FEEDBACK": {
      "id": "H28-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Fatima Saleh · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H28"
    },
    "H28-SCREEN-CULTURE-MISTAKES": {
      "id": "H28-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Fatima Saleh · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H28"
    },
    "H28-SCREEN-CULTURE-RISKS": {
      "id": "H28-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Fatima Saleh · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H28"
    },
    "H28-SHARED-SCREEN": {
      "id": "H28-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Fatima Saleh · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H28"
    },
    "H28-STAGE-ROLE": {
      "id": "H28-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Fatima Saleh · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H28"
    },
    "H28-WORK": {
      "id": "H28-WORK",
      "kind": "Working conditions",
      "title": "Fatima Saleh · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H28"
    },
    "H28-WORK-EVIDENCE-SALES-1": {
      "id": "H28-WORK-EVIDENCE-SALES-1",
      "kind": "Probation review",
      "title": "Fatima Saleh · Lead generation",
      "text": "Added qualified companies to the prospect list in consecutive weekly reviews.",
      "caseId": "H28"
    },
    "H28-WORK-EVIDENCE-SDR-OUTREACH": {
      "id": "H28-WORK-EVIDENCE-SDR-OUTREACH",
      "kind": "Probation review",
      "title": "Fatima Saleh · Outbound outreach",
      "text": "Wrote account-specific messages independently in weekly outreach reviews.",
      "caseId": "H28"
    },
    "H29-ASSESS-CSR-REPLIES": {
      "id": "H29-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Ava Lewis · Customer communication",
      "text": "Explained the decision politely but left the customer unsure what to do next.",
      "caseId": "H29"
    },
    "H29-ASSESS-SUPPORT-1": {
      "id": "H29-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Ava Lewis · Prioritising and escalating support cases",
      "text": "Routed an ambiguous case to the right team and set a follow-up time.",
      "caseId": "H29"
    },
    "H29-DECISION-CULTURE-COMMITMENTS": {
      "id": "H29-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Ava Lewis · Follow-through",
      "text": "The probation decision noted this gap.",
      "caseId": "H29",
      "summary": "Payments Operations had to chase promised updates."
    },
    "H29-DECISION-CULTURE-FEEDBACK": {
      "id": "H29-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Ava Lewis · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H29"
    },
    "H29-DECISION-SUPPORT-2": {
      "id": "H29-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Ava Lewis · Probation decision",
      "text": "Told customers to retry transfers before checking whether the originals were still pending. One customer started a second transfer. The review noted this in the probation decision.",
      "caseId": "H29",
      "summary": "Customers were advised to retry transfers without checking whether the originals were still pending."
    },
    "H29-FINAL-REVIEW": {
      "id": "H29-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Ava Lewis · Final probation review",
      "text": "Failed probation. Told customers to retry transfers before checking whether the originals were still pending. One customer started a second transfer. The review noted this in the probation decision. The probation decision noted this gap.",
      "caseId": "H29"
    },
    "H29-INTERVIEW": {
      "id": "H29-INTERVIEW",
      "kind": "Interview notes",
      "title": "Ava Lewis · Role interview",
      "text": "Checked a transfer marked failed and applied the supplied retry policy.",
      "caseId": "H29"
    },
    "H29-PROB-CULTURE-COMMITMENTS": {
      "id": "H29-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Ava Lewis · Follow-through",
      "text": "Promised Payments Operations an update on two delayed transfers, but only sent the updates after they chased. This was separate from the advice given to customers.",
      "caseId": "H29"
    },
    "H29-PROB-CULTURE-FEEDBACK": {
      "id": "H29-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Ava Lewis · Acting on feedback",
      "text": "Revised the customer reply after feedback but did not check if the change solved the problem.",
      "caseId": "H29"
    },
    "H29-PROB-CULTURE-MISTAKES": {
      "id": "H29-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Ava Lewis · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H29"
    },
    "H29-PROB-CULTURE-RISKS": {
      "id": "H29-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Ava Lewis · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H29"
    },
    "H29-PROB-SUPPORT-2": {
      "id": "H29-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Ava Lewis · Applying support policies",
      "text": "Told customers to retry transfers before checking whether the originals were still pending. One customer started a second transfer.",
      "caseId": "H29"
    },
    "H29-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H29-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Ava Lewis · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H29"
    },
    "H29-SCREEN-CULTURE-FEEDBACK": {
      "id": "H29-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Ava Lewis · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H29"
    },
    "H29-SCREEN-CULTURE-MISTAKES": {
      "id": "H29-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Ava Lewis · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H29"
    },
    "H29-SCREEN-CULTURE-RISKS": {
      "id": "H29-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Ava Lewis · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H29"
    },
    "H29-SHARED-SCREEN": {
      "id": "H29-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Ava Lewis · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H29"
    },
    "H29-STAGE-ROLE": {
      "id": "H29-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Ava Lewis · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H29"
    },
    "H29-WORK": {
      "id": "H29-WORK",
      "kind": "Working conditions",
      "title": "Ava Lewis · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H29"
    },
    "H29-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H29-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Ava Lewis · Customer communication",
      "text": "Gave clear next steps in audited replies. The concern was advice given without checking transfer status, not writing quality.",
      "caseId": "H29"
    },
    "H29-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H29-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Ava Lewis · Prioritising and escalating support cases",
      "text": "Moved an urgent ticket ahead of routine requests and confirmed the handover.",
      "caseId": "H29"
    },
    "H30-ASSESS-CSR-REPLIES": {
      "id": "H30-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Mateo Gil · Customer communication",
      "text": "Wrote a short reply stating the decision and what the customer could do next.",
      "caseId": "H30"
    },
    "H30-ASSESS-SUPPORT-1": {
      "id": "H30-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Mateo Gil · Prioritising and escalating support cases",
      "text": "Put the blocked customer first and named who would take the escalation.",
      "caseId": "H30"
    },
    "H30-DECISION-CULTURE-COMMITMENTS": {
      "id": "H30-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Mateo Gil · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H30"
    },
    "H30-DECISION-SUPPORT-2": {
      "id": "H30-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Mateo Gil · Probation decision",
      "text": "The manager gave this as one reason for the failed probation: Customers were told to retry transfers that were still pending.",
      "caseId": "H30",
      "summary": "Customers were told to retry transfers that were still pending.",
      "repeatsProbationFeedback": true
    },
    "H30-FINAL-REVIEW": {
      "id": "H30-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Mateo Gil · Final probation review",
      "text": "Failed probation. The manager gave this as one reason for the failed probation: Customers were told to retry transfers that were still pending. Named a likely owner for the customer escalation but did not confirm who had accepted it.",
      "caseId": "H30"
    },
    "H30-INTERVIEW": {
      "id": "H30-INTERVIEW",
      "kind": "Interview notes",
      "title": "Mateo Gil · Role interview",
      "text": "Wrote the expected reply for a transfer clearly marked failed.",
      "caseId": "H30"
    },
    "H30-PROB-CULTURE-COMMITMENTS": {
      "id": "H30-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Mateo Gil · Follow-through",
      "text": "Needed a reminder to tell colleagues when the case follow-up would be ready.",
      "caseId": "H30"
    },
    "H30-PROB-CULTURE-FEEDBACK": {
      "id": "H30-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Mateo Gil · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H30"
    },
    "H30-PROB-CULTURE-HANDOVER": {
      "id": "H30-PROB-CULTURE-HANDOVER",
      "kind": "Probation review",
      "title": "Mateo Gil · Take ownership of handovers",
      "text": "Named a likely owner for the customer escalation but did not confirm who had accepted it.",
      "caseId": "H30"
    },
    "H30-PROB-CULTURE-MISTAKES": {
      "id": "H30-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Mateo Gil · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H30"
    },
    "H30-PROB-CULTURE-RISKS": {
      "id": "H30-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Mateo Gil · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H30"
    },
    "H30-PROB-SUPPORT-2": {
      "id": "H30-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Mateo Gil · Applying support policies",
      "text": "After coaching, two sampled replies still advised customers to retry without checking whether the original transfers were pending.",
      "caseId": "H30"
    },
    "H30-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H30-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Mateo Gil · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H30"
    },
    "H30-SCREEN-CULTURE-FEEDBACK": {
      "id": "H30-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Mateo Gil · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H30"
    },
    "H30-SCREEN-CULTURE-MISTAKES": {
      "id": "H30-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Mateo Gil · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H30"
    },
    "H30-SCREEN-CULTURE-RISKS": {
      "id": "H30-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Mateo Gil · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H30"
    },
    "H30-SHARED-SCREEN": {
      "id": "H30-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Mateo Gil · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H30"
    },
    "H30-STAGE-ROLE": {
      "id": "H30-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Mateo Gil · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H30"
    },
    "H30-WORK": {
      "id": "H30-WORK",
      "kind": "Working conditions",
      "title": "Mateo Gil · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H30"
    },
    "H30-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H30-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Mateo Gil · Customer communication",
      "text": "Sent replies that gave customers a clear next step and avoided repeat questions.",
      "caseId": "H30"
    },
    "H30-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H30-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Mateo Gil · Prioritising and escalating support cases",
      "text": "Prioritised urgent cases and checked the receiving team accepted escalations.",
      "caseId": "H30"
    },
    "H31-ASSESS-CSR-REPLIES": {
      "id": "H31-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Imani Brooks · Customer communication",
      "text": "Explained a denial without quoting internal policy language.",
      "caseId": "H31"
    },
    "H31-ASSESS-SUPPORT-1": {
      "id": "H31-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Imani Brooks · Prioritising and escalating support cases",
      "text": "Set a reasonable priority but forgot to confirm who would accept the escalation.",
      "caseId": "H31"
    },
    "H31-DECISION-SUPPORT-2": {
      "id": "H31-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Imani Brooks · Probation decision",
      "text": "Advised customers to retry two delayed transfers without checking the transaction record. Both were still pending. The review noted this in the probation decision.",
      "caseId": "H31"
    },
    "H31-FINAL-REVIEW": {
      "id": "H31-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Imani Brooks · Final probation review",
      "text": "Pass with development areas. Advised customers to retry two delayed transfers without checking the transaction record. Both were still pending. The review noted this in the probation decision.",
      "caseId": "H31"
    },
    "H31-INTERVIEW": {
      "id": "H31-INTERVIEW",
      "kind": "Interview notes",
      "title": "Imani Brooks · Role interview",
      "text": "Used the policy and the supplied transaction record to explain what to do after a failed transfer.",
      "caseId": "H31"
    },
    "H31-PROB-CULTURE-COMMITMENTS": {
      "id": "H31-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Imani Brooks · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H31"
    },
    "H31-PROB-CULTURE-FEEDBACK": {
      "id": "H31-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Imani Brooks · Acting on feedback",
      "text": "No observation recorded for this behaviour.",
      "caseId": "H31"
    },
    "H31-PROB-CULTURE-MISTAKES": {
      "id": "H31-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Imani Brooks · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H31"
    },
    "H31-PROB-CULTURE-RISKS": {
      "id": "H31-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Imani Brooks · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H31"
    },
    "H31-PROB-SUPPORT-2": {
      "id": "H31-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Imani Brooks · Applying support policies",
      "text": "Advised customers to retry two delayed transfers without checking the transaction record. Both were still pending.",
      "caseId": "H31"
    },
    "H31-REVIEW-SUPPORT-1": {
      "id": "H31-REVIEW-SUPPORT-1",
      "kind": "Probation decision",
      "title": "Imani Brooks · Final probation decision",
      "text": "Escalation ownership improved by week three after feedback.",
      "caseId": "H31"
    },
    "H31-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H31-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Imani Brooks · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H31"
    },
    "H31-SCREEN-CULTURE-FEEDBACK": {
      "id": "H31-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Imani Brooks · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H31"
    },
    "H31-SCREEN-CULTURE-MISTAKES": {
      "id": "H31-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Imani Brooks · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H31"
    },
    "H31-SCREEN-CULTURE-RISKS": {
      "id": "H31-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Imani Brooks · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H31"
    },
    "H31-SHARED-SCREEN": {
      "id": "H31-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Imani Brooks · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H31"
    },
    "H31-STAGE-ROLE": {
      "id": "H31-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Imani Brooks · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H31"
    },
    "H31-WORK": {
      "id": "H31-WORK",
      "kind": "Working conditions",
      "title": "Imani Brooks · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H31"
    },
    "H31-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H31-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Imani Brooks · Customer communication",
      "text": "Closed routine cases with an explanation and a practical next action.",
      "caseId": "H31"
    },
    "H31-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H31-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Imani Brooks · Prioritising and escalating support cases",
      "text": "Escalation ownership improved by week three after feedback.",
      "caseId": "H31"
    },
    "H32-ASSESS-CSR-REPLIES": {
      "id": "H32-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Hugo Martin · Customer communication",
      "text": "Set a clear expectation about when the customer would hear back.",
      "caseId": "H32"
    },
    "H32-ASSESS-SUPPORT-1": {
      "id": "H32-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Hugo Martin · Prioritising and escalating support cases",
      "text": "Routed an ambiguous case to the right team and set a follow-up time.",
      "caseId": "H32"
    },
    "H32-DECISION-CULTURE-RISKS": {
      "id": "H32-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Hugo Martin · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H32"
    },
    "H32-DECISION-SUPPORT-2": {
      "id": "H32-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Hugo Martin · Probation decision",
      "text": "Checked payment history and the transfer status before responding. The review noted this in the probation decision.",
      "caseId": "H32"
    },
    "H32-FINAL-REVIEW": {
      "id": "H32-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Hugo Martin · Final probation review",
      "text": "Strong pass. Checked payment history and the transfer status before responding. The review noted this in the probation decision.",
      "caseId": "H32"
    },
    "H32-INTERVIEW": {
      "id": "H32-INTERVIEW",
      "kind": "Interview notes",
      "title": "Hugo Martin · Role interview",
      "text": "Read the transfer status and gave the customer the correct next step.",
      "caseId": "H32"
    },
    "H32-PROB-CULTURE-COMMITMENTS": {
      "id": "H32-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Hugo Martin · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H32"
    },
    "H32-PROB-CULTURE-FEEDBACK": {
      "id": "H32-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Hugo Martin · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H32"
    },
    "H32-PROB-CULTURE-MISTAKES": {
      "id": "H32-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Hugo Martin · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H32"
    },
    "H32-PROB-CULTURE-RISKS": {
      "id": "H32-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Hugo Martin · Raising risks early",
      "text": "Mentioned a growing queue backlog but needed prompting to explain the impact.",
      "caseId": "H32"
    },
    "H32-PROB-SUPPORT-2": {
      "id": "H32-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Hugo Martin · Applying support policies",
      "text": "Checked payment history and the transfer status before responding.",
      "caseId": "H32"
    },
    "H32-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H32-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Hugo Martin · Follow-through",
      "text": "Replanned the work but only told the colleague after they asked.",
      "caseId": "H32"
    },
    "H32-SCREEN-CULTURE-FEEDBACK": {
      "id": "H32-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Hugo Martin · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H32"
    },
    "H32-SCREEN-CULTURE-MISTAKES": {
      "id": "H32-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Hugo Martin · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H32"
    },
    "H32-SCREEN-CULTURE-RISKS": {
      "id": "H32-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Hugo Martin · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H32"
    },
    "H32-SHARED-SCREEN": {
      "id": "H32-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Hugo Martin · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H32"
    },
    "H32-STAGE-ROLE": {
      "id": "H32-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Hugo Martin · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H32"
    },
    "H32-WORK": {
      "id": "H32-WORK",
      "kind": "Working conditions",
      "title": "Hugo Martin · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H32"
    },
    "H32-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H32-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Hugo Martin · Customer communication",
      "text": "Improved draft replies after feedback and used clearer timelines in follow-ups.",
      "caseId": "H32"
    },
    "H32-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H32-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Hugo Martin · Prioritising and escalating support cases",
      "text": "Moved an urgent ticket ahead of routine requests and confirmed the handover.",
      "caseId": "H32"
    },
    "H33-ASSESS-CSR-REPLIES": {
      "id": "H33-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Mina Ho · Customer communication",
      "text": "The reply-writing question was skipped when the interview ran over. Policy reasoning was scored separately.",
      "caseId": "H33"
    },
    "H33-ASSESS-SUPPORT-1": {
      "id": "H33-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Mina Ho · Prioritising and escalating support cases",
      "text": "Put the blocked customer first and named who would take the escalation.",
      "caseId": "H33"
    },
    "H33-DECISION-CULTURE-MISTAKES": {
      "id": "H33-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Mina Ho · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H33"
    },
    "H33-DECISION-SUPPORT-2": {
      "id": "H33-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Mina Ho · Probation decision",
      "text": "Checked transfer exceptions and documented why each applied. The review noted this in the probation decision.",
      "caseId": "H33"
    },
    "H33-FINAL-REVIEW": {
      "id": "H33-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Mina Ho · Final probation review",
      "text": "Strong pass. Checked transfer exceptions and documented why each applied. The review noted this in the probation decision.",
      "caseId": "H33"
    },
    "H33-INTERVIEW": {
      "id": "H33-INTERVIEW",
      "kind": "Interview notes",
      "title": "Mina Ho · Role interview",
      "text": "Explained the next step for a failed transfer in clear language.",
      "caseId": "H33"
    },
    "H33-PROB-CULTURE-COMMITMENTS": {
      "id": "H33-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Mina Ho · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H33"
    },
    "H33-PROB-CULTURE-FEEDBACK": {
      "id": "H33-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Mina Ho · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H33"
    },
    "H33-PROB-CULTURE-MISTAKES": {
      "id": "H33-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Mina Ho · Correcting mistakes",
      "text": "Did not follow up on a wrongly closed case after it was found; a colleague corrected it.",
      "caseId": "H33"
    },
    "H33-PROB-CULTURE-RISKS": {
      "id": "H33-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Mina Ho · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H33"
    },
    "H33-PROB-SUPPORT-2": {
      "id": "H33-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Mina Ho · Applying support policies",
      "text": "Checked transfer exceptions and documented why each applied.",
      "caseId": "H33"
    },
    "H33-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H33-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Mina Ho · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H33"
    },
    "H33-SCREEN-CULTURE-FEEDBACK": {
      "id": "H33-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Mina Ho · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H33"
    },
    "H33-SCREEN-CULTURE-MISTAKES": {
      "id": "H33-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Mina Ho · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H33"
    },
    "H33-SCREEN-CULTURE-RISKS": {
      "id": "H33-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Mina Ho · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H33"
    },
    "H33-SHARED-SCREEN": {
      "id": "H33-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Mina Ho · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H33"
    },
    "H33-STAGE-ROLE": {
      "id": "H33-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Mina Ho · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H33"
    },
    "H33-WORK": {
      "id": "H33-WORK",
      "kind": "Working conditions",
      "title": "Mina Ho · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H33"
    },
    "H33-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H33-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Mina Ho · Customer communication",
      "text": "Sent replies that gave customers a clear next step and avoided repeat questions.",
      "caseId": "H33"
    },
    "H33-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H33-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Mina Ho · Prioritising and escalating support cases",
      "text": "Prioritised urgent cases and checked the receiving team accepted escalations.",
      "caseId": "H33"
    },
    "H34-ASSESS-CSR-REPLIES": {
      "id": "H34-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Erik Holm · Customer communication",
      "text": "Explained a denial without quoting internal policy language.",
      "caseId": "H34"
    },
    "H34-ASSESS-SUPPORT-1": {
      "id": "H34-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Erik Holm · Prioritising and escalating support cases",
      "text": "Put the locked-out customer first but left the next owner unconfirmed.",
      "caseId": "H34"
    },
    "H34-DECISION-SUPPORT-2": {
      "id": "H34-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Erik Holm · Probation decision",
      "text": "Could not check some transfers before access was enabled; the review excluded this. The review did not count this against the hire.",
      "caseId": "H34"
    },
    "H34-FINAL-REVIEW": {
      "id": "H34-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Erik Holm · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H34"
    },
    "H34-INTERVIEW": {
      "id": "H34-INTERVIEW",
      "kind": "Interview notes",
      "title": "Erik Holm · Role interview",
      "text": "Answered the customer and explained the exception in the provided example.",
      "caseId": "H34"
    },
    "H34-PROB-CULTURE-COMMITMENTS": {
      "id": "H34-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Erik Holm · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H34"
    },
    "H34-PROB-CULTURE-FEEDBACK": {
      "id": "H34-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Erik Holm · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H34"
    },
    "H34-PROB-CULTURE-MISTAKES": {
      "id": "H34-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Erik Holm · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H34"
    },
    "H34-PROB-CULTURE-RISKS": {
      "id": "H34-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Erik Holm · Raising risks early",
      "text": "Flagged a growing queue before handover but didn’t explain which cases were at risk.",
      "caseId": "H34"
    },
    "H34-PROB-SUPPORT-2": {
      "id": "H34-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Erik Holm · Applying support policies",
      "text": "Once access was enabled, checked transfer status before advising customers whether to retry.",
      "caseId": "H34"
    },
    "H34-REVIEW-SUPPORT-1": {
      "id": "H34-REVIEW-SUPPORT-1",
      "kind": "Probation decision",
      "title": "Erik Holm · Final probation decision",
      "text": "Could not fully own cases before transaction access was granted. The review did not count that period.",
      "caseId": "H34"
    },
    "H34-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H34-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Erik Holm · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H34"
    },
    "H34-SCREEN-CULTURE-FEEDBACK": {
      "id": "H34-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Erik Holm · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H34"
    },
    "H34-SCREEN-CULTURE-MISTAKES": {
      "id": "H34-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Erik Holm · Correcting mistakes",
      "text": "Waited for someone else to spot the error and did not follow up on the fix.",
      "caseId": "H34"
    },
    "H34-SCREEN-CULTURE-RISKS": {
      "id": "H34-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Erik Holm · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H34"
    },
    "H34-SHARED-SCREEN": {
      "id": "H34-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Erik Holm · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H34"
    },
    "H34-STAGE-ROLE": {
      "id": "H34-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Erik Holm · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H34"
    },
    "H34-WORK": {
      "id": "H34-WORK",
      "kind": "Working conditions",
      "title": "Erik Holm · Working conditions",
      "text": "Access to the full transaction history arrived in week three.",
      "caseId": "H34"
    },
    "H34-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H34-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Erik Holm · Customer communication",
      "text": "Closed routine cases with an explanation and a practical next action.",
      "caseId": "H34"
    },
    "H34-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H34-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Erik Holm · Prioritising and escalating support cases",
      "text": "Could not fully own cases before transaction access was granted. The review did not count that period.",
      "caseId": "H34"
    },
    "H35-ASSESS-CSR-REPLIES": {
      "id": "H35-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Jade Okoye · Customer communication",
      "text": "Set a clear expectation about when the customer would hear back.",
      "caseId": "H35"
    },
    "H35-ASSESS-SUPPORT-1": {
      "id": "H35-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Jade Okoye · Prioritising and escalating support cases",
      "text": "Routed an ambiguous case to the right team and set a follow-up time.",
      "caseId": "H35"
    },
    "H35-DECISION-CULTURE-COMMITMENTS": {
      "id": "H35-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Jade Okoye · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H35"
    },
    "H35-DECISION-CULTURE-MISTAKES": {
      "id": "H35-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Jade Okoye · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H35"
    },
    "H35-DECISION-SUPPORT-2": {
      "id": "H35-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Jade Okoye · Probation decision",
      "text": "Once needed a reminder to check the original transfer before replying. The review kept this as coaching only.",
      "caseId": "H35"
    },
    "H35-FINAL-REVIEW": {
      "id": "H35-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Jade Okoye · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H35"
    },
    "H35-INTERVIEW": {
      "id": "H35-INTERVIEW",
      "kind": "Interview notes",
      "title": "Jade Okoye · Role interview",
      "text": "Applied the supplied policy and described a clear next step.",
      "caseId": "H35"
    },
    "H35-PROB-CULTURE-COMMITMENTS": {
      "id": "H35-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Jade Okoye · Follow-through",
      "text": "Needed a reminder to tell colleagues when the case follow-up would be ready.",
      "caseId": "H35"
    },
    "H35-PROB-CULTURE-FEEDBACK": {
      "id": "H35-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Jade Okoye · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H35"
    },
    "H35-PROB-CULTURE-MISTAKES": {
      "id": "H35-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Jade Okoye · Correcting mistakes",
      "text": "Corrected a wrongly closed case after feedback but left no check to catch it next time.",
      "caseId": "H35"
    },
    "H35-PROB-CULTURE-RISKS": {
      "id": "H35-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Jade Okoye · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H35"
    },
    "H35-PROB-SUPPORT-2": {
      "id": "H35-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Jade Okoye · Applying support policies",
      "text": "Once needed a reminder to check the original transfer before replying.",
      "caseId": "H35"
    },
    "H35-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H35-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Jade Okoye · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H35"
    },
    "H35-SCREEN-CULTURE-FEEDBACK": {
      "id": "H35-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Jade Okoye · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H35"
    },
    "H35-SCREEN-CULTURE-MISTAKES": {
      "id": "H35-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Jade Okoye · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H35"
    },
    "H35-SCREEN-CULTURE-RISKS": {
      "id": "H35-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Jade Okoye · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H35"
    },
    "H35-SHARED-SCREEN": {
      "id": "H35-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Jade Okoye · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H35"
    },
    "H35-STAGE-ROLE": {
      "id": "H35-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Jade Okoye · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H35"
    },
    "H35-WORK": {
      "id": "H35-WORK",
      "kind": "Working conditions",
      "title": "Jade Okoye · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H35"
    },
    "H35-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H35-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Jade Okoye · Customer communication",
      "text": "Improved draft replies after feedback and used clearer timelines in follow-ups.",
      "caseId": "H35"
    },
    "H35-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H35-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Jade Okoye · Prioritising and escalating support cases",
      "text": "Moved an urgent ticket ahead of routine requests and confirmed the handover.",
      "caseId": "H35"
    },
    "H36-ASSESS-CSR-REPLIES": {
      "id": "H36-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Nico Rossi · Customer communication",
      "text": "Explained the decision politely but left the customer unsure what to do next.",
      "caseId": "H36"
    },
    "H36-ASSESS-SUPPORT-1": {
      "id": "H36-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Nico Rossi · Prioritising and escalating support cases",
      "text": "Put the blocked customer first and named who would take the escalation.",
      "caseId": "H36"
    },
    "H36-DECISION-CULTURE-FEEDBACK": {
      "id": "H36-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Nico Rossi · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H36"
    },
    "H36-DECISION-SUPPORT-2": {
      "id": "H36-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Nico Rossi · Probation decision",
      "text": "Verified the decline reason before advising the customer. The review noted this in the probation decision.",
      "caseId": "H36"
    },
    "H36-FINAL-REVIEW": {
      "id": "H36-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Nico Rossi · Final probation review",
      "text": "Strong pass. Verified the decline reason before advising the customer. The review noted this in the probation decision.",
      "caseId": "H36"
    },
    "H36-INTERVIEW": {
      "id": "H36-INTERVIEW",
      "kind": "Interview notes",
      "title": "Nico Rossi · Role interview",
      "text": "Explained what to say when a transfer is declined.",
      "caseId": "H36"
    },
    "H36-PROB-CULTURE-COMMITMENTS": {
      "id": "H36-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Nico Rossi · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H36"
    },
    "H36-PROB-CULTURE-FEEDBACK": {
      "id": "H36-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Nico Rossi · Acting on feedback",
      "text": "Revised the customer reply after feedback but did not check if the change solved the problem.",
      "caseId": "H36"
    },
    "H36-PROB-CULTURE-MISTAKES": {
      "id": "H36-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Nico Rossi · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H36"
    },
    "H36-PROB-CULTURE-RISKS": {
      "id": "H36-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Nico Rossi · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H36"
    },
    "H36-PROB-SUPPORT-2": {
      "id": "H36-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Nico Rossi · Applying support policies",
      "text": "Verified the decline reason before advising the customer.",
      "caseId": "H36"
    },
    "H36-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H36-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Nico Rossi · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H36"
    },
    "H36-SCREEN-CULTURE-FEEDBACK": {
      "id": "H36-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Nico Rossi · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H36"
    },
    "H36-SCREEN-CULTURE-MISTAKES": {
      "id": "H36-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Nico Rossi · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H36"
    },
    "H36-SCREEN-CULTURE-RISKS": {
      "id": "H36-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Nico Rossi · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H36"
    },
    "H36-SHARED-SCREEN": {
      "id": "H36-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Nico Rossi · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H36"
    },
    "H36-STAGE-ROLE": {
      "id": "H36-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Nico Rossi · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H36"
    },
    "H36-WORK": {
      "id": "H36-WORK",
      "kind": "Working conditions",
      "title": "Nico Rossi · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H36"
    },
    "H36-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H36-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Nico Rossi · Customer communication",
      "text": "Sent replies that gave customers a clear next step and avoided repeat questions.",
      "caseId": "H36"
    },
    "H36-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H36-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Nico Rossi · Prioritising and escalating support cases",
      "text": "Prioritised urgent cases and checked the receiving team accepted escalations.",
      "caseId": "H36"
    },
    "H37-ASSESS-CSR-REPLIES": {
      "id": "H37-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Emma Berg · Customer communication",
      "text": "Explained a denial without quoting internal policy language.",
      "caseId": "H37"
    },
    "H37-ASSESS-SUPPORT-1": {
      "id": "H37-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Emma Berg · Prioritising and escalating support cases",
      "text": "Distinguished an urgent loss of access from a routine billing question.",
      "caseId": "H37"
    },
    "H37-DECISION-CULTURE-COMMITMENTS": {
      "id": "H37-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Emma Berg · Follow-through",
      "text": "The probation decision noted this gap.",
      "caseId": "H37"
    },
    "H37-DECISION-CULTURE-RISKS": {
      "id": "H37-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Emma Berg · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H37"
    },
    "H37-DECISION-SUPPORT-2": {
      "id": "H37-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Emma Berg · Probation decision",
      "text": "Needed a second review after advising a customer without checking whether the transfer was still pending. The review noted this in the probation decision.",
      "caseId": "H37"
    },
    "H37-FINAL-REVIEW": {
      "id": "H37-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Emma Berg · Final probation review",
      "text": "Pass with development areas. Needed a second review after advising a customer without checking whether the transfer was still pending. The review noted this in the probation decision. Follow-through: Payments Operations had to chase two promised updates. The manager noted this as a separate development point.",
      "caseId": "H37"
    },
    "H37-PROB-CULTURE-COMMITMENTS": {
      "id": "H37-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Emma Berg · Follow-through",
      "text": "Payments Operations had to chase two promised updates. The manager noted this as a separate development point.",
      "caseId": "H37"
    },
    "H37-PROB-CULTURE-FEEDBACK": {
      "id": "H37-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Emma Berg · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H37"
    },
    "H37-PROB-CULTURE-MISTAKES": {
      "id": "H37-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Emma Berg · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H37"
    },
    "H37-PROB-CULTURE-RISKS": {
      "id": "H37-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Emma Berg · Raising risks early",
      "text": "Raised a growing queue backlog only after the team had already missed its chance to respond.",
      "caseId": "H37"
    },
    "H37-PROB-SUPPORT-2": {
      "id": "H37-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Emma Berg · Applying support policies",
      "text": "Needed a second review after advising a customer without checking whether the transfer was still pending.",
      "caseId": "H37"
    },
    "H37-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H37-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Emma Berg · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H37"
    },
    "H37-SCREEN-CULTURE-FEEDBACK": {
      "id": "H37-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Emma Berg · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H37"
    },
    "H37-SCREEN-CULTURE-MISTAKES": {
      "id": "H37-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Emma Berg · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H37"
    },
    "H37-SCREEN-CULTURE-RISKS": {
      "id": "H37-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Emma Berg · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H37"
    },
    "H37-SHARED-SCREEN": {
      "id": "H37-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Emma Berg · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H37"
    },
    "H37-STAGE-ROLE": {
      "id": "H37-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Emma Berg · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H37"
    },
    "H37-WORK": {
      "id": "H37-WORK",
      "kind": "Working conditions",
      "title": "Emma Berg · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H37"
    },
    "H37-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H37-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Emma Berg · Customer communication",
      "text": "Closed routine cases with an explanation and a practical next action.",
      "caseId": "H37"
    },
    "H37-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H37-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Emma Berg · Prioritising and escalating support cases",
      "text": "Kept a named owner on unresolved cases in the queue review.",
      "caseId": "H37"
    },
    "H38-ASSESS-CSR-REPLIES": {
      "id": "H38-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Yara Ali · Customer communication",
      "text": "Set a clear expectation about when the customer would hear back.",
      "caseId": "H38"
    },
    "H38-ASSESS-SUPPORT-1": {
      "id": "H38-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Yara Ali · Prioritising and escalating support cases",
      "text": "Routed an ambiguous case to the right team and set a follow-up time.",
      "caseId": "H38"
    },
    "H38-DECISION-SUPPORT-2": {
      "id": "H38-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Yara Ali · Probation decision",
      "text": "Checked the transaction history and routed a genuine exception to the right team. The review noted this in the probation decision.",
      "caseId": "H38"
    },
    "H38-FINAL-REVIEW": {
      "id": "H38-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Yara Ali · Final probation review",
      "text": "Strong pass. Checked the transaction history and routed a genuine exception to the right team. The review noted this in the probation decision.",
      "caseId": "H38"
    },
    "H38-INTERVIEW": {
      "id": "H38-INTERVIEW",
      "kind": "Interview notes",
      "title": "Yara Ali · Role interview",
      "text": "Explained the expected transfer time without promising an exception.",
      "caseId": "H38"
    },
    "H38-PROB-CULTURE-COMMITMENTS": {
      "id": "H38-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Yara Ali · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H38"
    },
    "H38-PROB-CULTURE-FEEDBACK": {
      "id": "H38-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Yara Ali · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H38"
    },
    "H38-PROB-CULTURE-MISTAKES": {
      "id": "H38-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Yara Ali · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H38"
    },
    "H38-PROB-CULTURE-RISKS": {
      "id": "H38-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Yara Ali · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H38"
    },
    "H38-PROB-SUPPORT-2": {
      "id": "H38-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Yara Ali · Applying support policies",
      "text": "Checked the transaction history and routed a genuine exception to the right team.",
      "caseId": "H38"
    },
    "H38-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H38-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Yara Ali · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H38"
    },
    "H38-SCREEN-CULTURE-FEEDBACK": {
      "id": "H38-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Yara Ali · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H38"
    },
    "H38-SCREEN-CULTURE-MISTAKES": {
      "id": "H38-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Yara Ali · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H38"
    },
    "H38-SCREEN-CULTURE-RISKS": {
      "id": "H38-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Yara Ali · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H38"
    },
    "H38-SHARED-SCREEN": {
      "id": "H38-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Yara Ali · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H38"
    },
    "H38-STAGE-ROLE": {
      "id": "H38-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Yara Ali · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H38"
    },
    "H38-WORK": {
      "id": "H38-WORK",
      "kind": "Working conditions",
      "title": "Yara Ali · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H38"
    },
    "H38-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H38-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Yara Ali · Customer communication",
      "text": "Improved draft replies after feedback and used clearer timelines in follow-ups.",
      "caseId": "H38"
    },
    "H38-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H38-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Yara Ali · Prioritising and escalating support cases",
      "text": "Moved an urgent ticket ahead of routine requests and confirmed the handover.",
      "caseId": "H38"
    },
    "H39-ASSESS-CSR-REPLIES": {
      "id": "H39-ASSESS-CSR-REPLIES",
      "kind": "Interview notes",
      "title": "Sam Kelly · Customer communication",
      "text": "Wrote a short reply stating the decision and what the customer could do next.",
      "caseId": "H39"
    },
    "H39-ASSESS-SUPPORT-1": {
      "id": "H39-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Sam Kelly · Prioritising and escalating support cases",
      "text": "Put the blocked customer first and named who would take the escalation.",
      "caseId": "H39"
    },
    "H39-DECISION-CULTURE-RISKS": {
      "id": "H39-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Sam Kelly · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H39"
    },
    "H39-DECISION-SUPPORT-2": {
      "id": "H39-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Sam Kelly · Probation decision",
      "text": "Recorded why a transfer couldn’t be retried and did not need rework. The review noted this in the probation decision.",
      "caseId": "H39"
    },
    "H39-FINAL-REVIEW": {
      "id": "H39-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Sam Kelly · Final probation review",
      "text": "Strong pass. Recorded why a transfer couldn’t be retried and did not need rework. The review noted this in the probation decision.",
      "caseId": "H39"
    },
    "H39-INTERVIEW": {
      "id": "H39-INTERVIEW",
      "kind": "Interview notes",
      "title": "Sam Kelly · Role interview",
      "text": "Separated the policy decision from the customer-facing explanation.",
      "caseId": "H39"
    },
    "H39-PROB-CULTURE-COMMITMENTS": {
      "id": "H39-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Sam Kelly · Follow-through",
      "text": "Delivered the agreed case follow-up and closed the loop with colleagues.",
      "caseId": "H39"
    },
    "H39-PROB-CULTURE-FEEDBACK": {
      "id": "H39-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Sam Kelly · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H39"
    },
    "H39-PROB-CULTURE-MISTAKES": {
      "id": "H39-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Sam Kelly · Correcting mistakes",
      "text": "Reported a wrongly closed case, corrected the record and added a check to prevent a repeat.",
      "caseId": "H39"
    },
    "H39-PROB-CULTURE-RISKS": {
      "id": "H39-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Sam Kelly · Raising risks early",
      "text": "Mentioned a growing queue backlog but needed prompting to explain the impact.",
      "caseId": "H39"
    },
    "H39-PROB-SUPPORT-2": {
      "id": "H39-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Sam Kelly · Applying support policies",
      "text": "Recorded why a transfer couldn’t be retried and did not need rework.",
      "caseId": "H39"
    },
    "H39-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H39-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Sam Kelly · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H39"
    },
    "H39-SCREEN-CULTURE-FEEDBACK": {
      "id": "H39-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Sam Kelly · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H39"
    },
    "H39-SCREEN-CULTURE-MISTAKES": {
      "id": "H39-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Sam Kelly · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H39"
    },
    "H39-SCREEN-CULTURE-RISKS": {
      "id": "H39-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Sam Kelly · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H39"
    },
    "H39-SHARED-SCREEN": {
      "id": "H39-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Sam Kelly · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H39"
    },
    "H39-STAGE-ROLE": {
      "id": "H39-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Sam Kelly · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H39"
    },
    "H39-WORK": {
      "id": "H39-WORK",
      "kind": "Working conditions",
      "title": "Sam Kelly · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H39"
    },
    "H39-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H39-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Sam Kelly · Customer communication",
      "text": "Sent replies that gave customers a clear next step and avoided repeat questions.",
      "caseId": "H39"
    },
    "H39-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H39-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Sam Kelly · Prioritising and escalating support cases",
      "text": "Prioritised urgent cases and checked the receiving team accepted escalations.",
      "caseId": "H39"
    },
    "H40-ASSESS-SUPPORT-1": {
      "id": "H40-ASSESS-SUPPORT-1",
      "kind": "Interview notes",
      "title": "Celia Torres · Prioritising and escalating support cases",
      "text": "Distinguished an urgent loss of access from a routine billing question.",
      "caseId": "H40"
    },
    "H40-DECISION-CULTURE-COMMITMENTS": {
      "id": "H40-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Celia Torres · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H40"
    },
    "H40-DECISION-CULTURE-MISTAKES": {
      "id": "H40-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Celia Torres · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H40"
    },
    "H40-DECISION-SUPPORT-2": {
      "id": "H40-DECISION-SUPPORT-2",
      "kind": "Probation decision",
      "title": "Celia Torres · Probation decision",
      "text": "Resolved cases with incomplete transfer details by checking the transaction record. The review noted this in the probation decision.",
      "caseId": "H40"
    },
    "H40-FINAL-REVIEW": {
      "id": "H40-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Celia Torres · Final probation review",
      "text": "Strong pass. Resolved cases with incomplete transfer details by checking the transaction record. The review noted this in the probation decision.",
      "caseId": "H40"
    },
    "H40-INTERVIEW": {
      "id": "H40-INTERVIEW",
      "kind": "Interview notes",
      "title": "Celia Torres · Role interview",
      "text": "Applied the policy excerpt and summarised it clearly to the customer.",
      "caseId": "H40"
    },
    "H40-PROB-CULTURE-COMMITMENTS": {
      "id": "H40-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Celia Torres · Follow-through",
      "text": "Missed the agreed date for the case follow-up and left colleagues to find out for themselves.",
      "caseId": "H40"
    },
    "H40-PROB-CULTURE-FEEDBACK": {
      "id": "H40-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Celia Torres · Acting on feedback",
      "text": "Applied feedback to the next customer reply and checked with the reviewer that it resolved the issue.",
      "caseId": "H40"
    },
    "H40-PROB-CULTURE-MISTAKES": {
      "id": "H40-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Celia Torres · Correcting mistakes",
      "text": "Did not follow up on a wrongly closed case after it was found; a colleague corrected it.",
      "caseId": "H40"
    },
    "H40-PROB-CULTURE-RISKS": {
      "id": "H40-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Celia Torres · Raising risks early",
      "text": "Flagged a growing queue backlog early, explained what was at risk and asked for a decision.",
      "caseId": "H40"
    },
    "H40-PROB-SUPPORT-2": {
      "id": "H40-PROB-SUPPORT-2",
      "kind": "Probation review",
      "title": "Celia Torres · Applying support policies",
      "text": "Resolved cases with incomplete transfer details by checking the transaction record.",
      "caseId": "H40"
    },
    "H40-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H40-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Celia Torres · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H40"
    },
    "H40-SCREEN-CULTURE-FEEDBACK": {
      "id": "H40-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Celia Torres · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H40"
    },
    "H40-SCREEN-CULTURE-MISTAKES": {
      "id": "H40-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Celia Torres · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H40"
    },
    "H40-SCREEN-CULTURE-RISKS": {
      "id": "H40-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Celia Torres · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H40"
    },
    "H40-SHARED-SCREEN": {
      "id": "H40-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Celia Torres · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H40"
    },
    "H40-STAGE-ROLE": {
      "id": "H40-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Celia Torres · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H40"
    },
    "H40-WORK": {
      "id": "H40-WORK",
      "kind": "Working conditions",
      "title": "Celia Torres · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H40"
    },
    "H40-WORK-EVIDENCE-CSR-REPLIES": {
      "id": "H40-WORK-EVIDENCE-CSR-REPLIES",
      "kind": "Probation review",
      "title": "Celia Torres · Customer communication",
      "text": "No reply samples were attached to the final review.",
      "caseId": "H40"
    },
    "H40-WORK-EVIDENCE-SUPPORT-1": {
      "id": "H40-WORK-EVIDENCE-SUPPORT-1",
      "kind": "Probation review",
      "title": "Celia Torres · Prioritising and escalating support cases",
      "text": "Kept a named owner on unresolved cases in the queue review.",
      "caseId": "H40"
    },
    "H41-ASSESS-ENG-EXPLAIN": {
      "id": "H41-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Owen Patel · Communicating release risks",
      "text": "Separated likely user impact from a technical concern that only needed monitoring.",
      "caseId": "H41"
    },
    "H41-ASSESS-ENG-VERIFY": {
      "id": "H41-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Owen Patel · Testing software changes",
      "text": "Explained which checks would catch a bad release before it reached customers.",
      "caseId": "H41"
    },
    "H41-DECISION-CULTURE-FEEDBACK": {
      "id": "H41-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Owen Patel · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H41"
    },
    "H41-DECISION-ENGINEER-1": {
      "id": "H41-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Owen Patel · Probation decision",
      "text": "Used a failing test to find and fix a configuration bug. The review noted this in the probation decision.",
      "caseId": "H41"
    },
    "H41-FINAL-REVIEW": {
      "id": "H41-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Owen Patel · Final probation review",
      "text": "Strong pass. Used a failing test to find and fix a configuration bug. The review noted this in the probation decision.",
      "caseId": "H41"
    },
    "H41-INTERVIEW": {
      "id": "H41-INTERVIEW",
      "kind": "Interview notes",
      "title": "Owen Patel · Role interview",
      "text": "Identified a bad default in the timed prompt and gave a clear fix.",
      "caseId": "H41"
    },
    "H41-PROB-CULTURE-COMMITMENTS": {
      "id": "H41-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Owen Patel · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H41"
    },
    "H41-PROB-CULTURE-FEEDBACK": {
      "id": "H41-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Owen Patel · Acting on feedback",
      "text": "Revised the code review after feedback but did not check if the change solved the problem.",
      "caseId": "H41"
    },
    "H41-PROB-CULTURE-MISTAKES": {
      "id": "H41-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Owen Patel · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H41"
    },
    "H41-PROB-CULTURE-RISKS": {
      "id": "H41-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Owen Patel · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H41"
    },
    "H41-PROB-ENGINEER-1": {
      "id": "H41-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Owen Patel · Debugging issues",
      "text": "Used a failing test to find and fix a configuration bug.",
      "caseId": "H41"
    },
    "H41-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H41-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Owen Patel · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H41"
    },
    "H41-SCREEN-CULTURE-FEEDBACK": {
      "id": "H41-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Owen Patel · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H41"
    },
    "H41-SCREEN-CULTURE-MISTAKES": {
      "id": "H41-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Owen Patel · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H41"
    },
    "H41-SCREEN-CULTURE-RISKS": {
      "id": "H41-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Owen Patel · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H41"
    },
    "H41-SHARED-SCREEN": {
      "id": "H41-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Owen Patel · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H41"
    },
    "H41-STAGE-ENG-EXPLAIN": {
      "id": "H41-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Owen Patel · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H41"
    },
    "H41-STAGE-ENG-VERIFY": {
      "id": "H41-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Owen Patel · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H41"
    },
    "H41-STAGE-ROLE": {
      "id": "H41-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Owen Patel · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H41"
    },
    "H41-WORK": {
      "id": "H41-WORK",
      "kind": "Working conditions",
      "title": "Owen Patel · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H41"
    },
    "H41-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H41-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Owen Patel · Communicating release risks",
      "text": "Summarised an incident in terms of user impact and next steps.",
      "caseId": "H41"
    },
    "H41-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H41-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Owen Patel · Testing software changes",
      "text": "Used a regression test and a rollout check on consecutive changes.",
      "caseId": "H41"
    },
    "H42-ASSESS-ENG-EXPLAIN": {
      "id": "H42-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Mila Novak · Communicating release risks",
      "text": "Explained who could be affected, but did not give the team a clear trigger for stopping rollout.",
      "caseId": "H42"
    },
    "H42-ASSESS-ENG-VERIFY": {
      "id": "H42-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Mila Novak · Testing software changes",
      "text": "Proposed a regression test for duplicate events and a safe rollout check.",
      "caseId": "H42"
    },
    "H42-DECISION-CULTURE-COMMITMENTS": {
      "id": "H42-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Mila Novak · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H42"
    },
    "H42-DECISION-ENGINEER-1": {
      "id": "H42-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Mila Novak · Probation decision",
      "text": "Independently traced duplicate payment notifications through logs and added a regression test. The review noted this in the probation decision.",
      "caseId": "H42"
    },
    "H42-FINAL-REVIEW": {
      "id": "H42-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Mila Novak · Final probation review",
      "text": "Strong pass. Independently traced duplicate payment notifications through logs and added regression and rollout checks.",
      "caseId": "H42"
    },
    "H42-INTERVIEW": {
      "id": "H42-INTERVIEW",
      "kind": "Interview notes",
      "title": "Mila Novak · Role interview",
      "text": "Picked the most likely cause in the supplied example and explained how to verify it without relying on a second retry.",
      "caseId": "H42"
    },
    "H42-PROB-CULTURE-COMMITMENTS": {
      "id": "H42-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Mila Novak · Follow-through",
      "text": "Needed a reminder to tell colleagues when the patch would be ready.",
      "caseId": "H42"
    },
    "H42-PROB-CULTURE-FEEDBACK": {
      "id": "H42-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Mila Novak · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H42"
    },
    "H42-PROB-CULTURE-MISTAKES": {
      "id": "H42-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Mila Novak · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H42"
    },
    "H42-PROB-CULTURE-RISKS": {
      "id": "H42-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Mila Novak · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H42"
    },
    "H42-PROB-ENGINEER-1": {
      "id": "H42-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Mila Novak · Debugging issues",
      "text": "Independently traced duplicate payment notifications through logs and added a regression test.",
      "caseId": "H42"
    },
    "H42-REVIEW-ENG-VERIFY": {
      "id": "H42-REVIEW-ENG-VERIFY",
      "kind": "Probation decision",
      "title": "Mila Novak · Final probation decision",
      "text": "Added regression and rollout checks to the independent fix in the second month. The manager noted this work in the final review.",
      "caseId": "H42"
    },
    "H42-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H42-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Mila Novak · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H42"
    },
    "H42-SCREEN-CULTURE-FEEDBACK": {
      "id": "H42-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Mila Novak · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H42"
    },
    "H42-SCREEN-CULTURE-MISTAKES": {
      "id": "H42-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Mila Novak · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H42"
    },
    "H42-SCREEN-CULTURE-RISKS": {
      "id": "H42-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Mila Novak · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H42"
    },
    "H42-SHARED-SCREEN": {
      "id": "H42-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Mila Novak · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H42"
    },
    "H42-STAGE-ENG-EXPLAIN": {
      "id": "H42-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Mila Novak · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H42"
    },
    "H42-STAGE-ENG-VERIFY": {
      "id": "H42-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Mila Novak · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H42"
    },
    "H42-STAGE-ROLE": {
      "id": "H42-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Mila Novak · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H42"
    },
    "H42-WORK": {
      "id": "H42-WORK",
      "kind": "Working conditions",
      "title": "Mila Novak · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H42"
    },
    "H42-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H42-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Mila Novak · Communicating release risks",
      "text": "Explained the release risk and rollback action in a cross-team review.",
      "caseId": "H42"
    },
    "H42-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H42-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Mila Novak · Testing software changes",
      "text": "Added regression and rollout checks to the independent fix in the second month.",
      "caseId": "H42"
    },
    "H43-ASSESS-ENG-EXPLAIN": {
      "id": "H43-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Nadia Yusuf · Communicating release risks",
      "text": "Explained an ambiguous failure mode without assuming the audience knew the service.",
      "caseId": "H43"
    },
    "H43-DECISION-ENGINEER-1": {
      "id": "H43-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Nadia Yusuf · Probation decision",
      "text": "Reproduced an invoice rounding bug and checked related calculations. The review noted this in the probation decision.",
      "caseId": "H43"
    },
    "H43-FINAL-REVIEW": {
      "id": "H43-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Nadia Yusuf · Final probation review",
      "text": "Strong pass. Reproduced an invoice rounding bug and checked related calculations. The review noted this in the probation decision.",
      "caseId": "H43"
    },
    "H43-INTERVIEW": {
      "id": "H43-INTERVIEW",
      "kind": "Interview notes",
      "title": "Nadia Yusuf · Role interview",
      "text": "Explained the likely cause and described how to confirm it.",
      "caseId": "H43"
    },
    "H43-PROB-CULTURE-COMMITMENTS": {
      "id": "H43-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H43"
    },
    "H43-PROB-CULTURE-FEEDBACK": {
      "id": "H43-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H43"
    },
    "H43-PROB-CULTURE-MISTAKES": {
      "id": "H43-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H43"
    },
    "H43-PROB-CULTURE-RISKS": {
      "id": "H43-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H43"
    },
    "H43-PROB-ENGINEER-1": {
      "id": "H43-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Debugging issues",
      "text": "Reproduced an invoice rounding bug and checked related calculations.",
      "caseId": "H43"
    },
    "H43-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H43-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Nadia Yusuf · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H43"
    },
    "H43-SCREEN-CULTURE-FEEDBACK": {
      "id": "H43-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Nadia Yusuf · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H43"
    },
    "H43-SCREEN-CULTURE-MISTAKES": {
      "id": "H43-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Nadia Yusuf · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H43"
    },
    "H43-SCREEN-CULTURE-RISKS": {
      "id": "H43-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Nadia Yusuf · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H43"
    },
    "H43-SHARED-SCREEN": {
      "id": "H43-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Nadia Yusuf · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H43"
    },
    "H43-STAGE-ENG-EXPLAIN": {
      "id": "H43-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Nadia Yusuf · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H43"
    },
    "H43-STAGE-ENG-VERIFY": {
      "id": "H43-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Nadia Yusuf · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H43"
    },
    "H43-STAGE-ROLE": {
      "id": "H43-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Nadia Yusuf · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H43"
    },
    "H43-WORK": {
      "id": "H43-WORK",
      "kind": "Working conditions",
      "title": "Nadia Yusuf · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H43"
    },
    "H43-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H43-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Communicating release risks",
      "text": "Recorded what to monitor and when to stop the rollout.",
      "caseId": "H43"
    },
    "H43-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H43-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Nadia Yusuf · Testing software changes",
      "text": "Verified the patch in staging, but the final review did not discuss release checks.",
      "caseId": "H43"
    },
    "H44-ASSESS-ENG-EXPLAIN": {
      "id": "H44-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Jonas Meyer · Communicating release risks",
      "text": "Separated likely user impact from a technical concern that only needed monitoring.",
      "caseId": "H44"
    },
    "H44-ASSESS-ENG-VERIFY": {
      "id": "H44-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Jonas Meyer · Testing software changes",
      "text": "Proposed a regression test for duplicate events but omitted how to check the release after rollout.",
      "caseId": "H44"
    },
    "H44-DECISION-CULTURE-RISKS": {
      "id": "H44-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Jonas Meyer · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H44"
    },
    "H44-DECISION-ENGINEER-1": {
      "id": "H44-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Jonas Meyer · Probation decision",
      "text": "Follow-up development area: isolate the cause of intermittent issues independently before handing over a proposed fix.",
      "caseId": "H44",
      "summary": "Follow-up development area: isolate the cause of intermittent issues independently before handing over a proposed fix.",
      "repeatsProbationFeedback": false
    },
    "H44-FINAL-REVIEW": {
      "id": "H44-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Jonas Meyer · Final probation review",
      "text": "Pass with development areas. Implemented fixes for known configuration faults and explained user impact clearly. Needs to isolate intermittent issues independently.",
      "caseId": "H44"
    },
    "H44-INTERVIEW": {
      "id": "H44-INTERVIEW",
      "kind": "Interview notes",
      "title": "Jonas Meyer · Role interview",
      "text": "Isolated the faulty config from the example, explained the fix and described a check that would catch a recurrence.",
      "caseId": "H44"
    },
    "H44-PROB-CULTURE-COMMITMENTS": {
      "id": "H44-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Jonas Meyer · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H44"
    },
    "H44-PROB-CULTURE-FEEDBACK": {
      "id": "H44-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Jonas Meyer · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H44"
    },
    "H44-PROB-CULTURE-MISTAKES": {
      "id": "H44-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Jonas Meyer · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H44"
    },
    "H44-PROB-CULTURE-RISKS": {
      "id": "H44-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Jonas Meyer · Raising risks early",
      "text": "Raised a slow database migration only after the team had already missed its chance to respond.",
      "caseId": "H44"
    },
    "H44-PROB-ENGINEER-1": {
      "id": "H44-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Jonas Meyer · Debugging issues",
      "text": "Could fix known configuration faults, but needed a teammate to isolate the cause of two intermittent jobs before he could fix them.",
      "caseId": "H44"
    },
    "H44-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H44-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Jonas Meyer · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H44"
    },
    "H44-SCREEN-CULTURE-FEEDBACK": {
      "id": "H44-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Jonas Meyer · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H44"
    },
    "H44-SCREEN-CULTURE-MISTAKES": {
      "id": "H44-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Jonas Meyer · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H44"
    },
    "H44-SCREEN-CULTURE-RISKS": {
      "id": "H44-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Jonas Meyer · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H44"
    },
    "H44-SHARED-SCREEN": {
      "id": "H44-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Jonas Meyer · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H44"
    },
    "H44-STAGE-ENG-EXPLAIN": {
      "id": "H44-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Jonas Meyer · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H44"
    },
    "H44-STAGE-ENG-VERIFY": {
      "id": "H44-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Jonas Meyer · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H44"
    },
    "H44-STAGE-ROLE": {
      "id": "H44-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Jonas Meyer · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H44"
    },
    "H44-WORK": {
      "id": "H44-WORK",
      "kind": "Working conditions",
      "title": "Jonas Meyer · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H44"
    },
    "H44-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H44-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Jonas Meyer · Communicating release risks",
      "text": "Summarised an incident in terms of user impact and next steps.",
      "caseId": "H44"
    },
    "H44-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H44-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Jonas Meyer · Testing software changes",
      "text": "Used a regression test and a rollout check on consecutive changes.",
      "caseId": "H44"
    },
    "H45-ASSESS-ENG-EXPLAIN": {
      "id": "H45-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Aisha Rahman · Communicating release risks",
      "text": "Named failure modes but did not connect them to what a user would notice.",
      "caseId": "H45"
    },
    "H45-ASSESS-ENG-VERIFY": {
      "id": "H45-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Aisha Rahman · Testing software changes",
      "text": "Proposed a regression test for duplicate events and a safe rollout check.",
      "caseId": "H45"
    },
    "H45-DECISION-CULTURE-MISTAKES": {
      "id": "H45-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Aisha Rahman · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H45"
    },
    "H45-FINAL-REVIEW": {
      "id": "H45-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Aisha Rahman · Final probation review",
      "text": "Strong pass. Verified releases with tests and explained rollback actions clearly. The separate debugging assessment records where help was needed to isolate intermittent failures.",
      "caseId": "H45"
    },
    "H45-INTERVIEW": {
      "id": "H45-INTERVIEW",
      "kind": "Interview notes",
      "title": "Aisha Rahman · Role interview",
      "text": "Traced the example retry fault to a single branch and explained how to verify the proposed fix.",
      "caseId": "H45"
    },
    "H45-PROB-CULTURE-COMMITMENTS": {
      "id": "H45-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Aisha Rahman · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H45"
    },
    "H45-PROB-CULTURE-FEEDBACK": {
      "id": "H45-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Aisha Rahman · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H45"
    },
    "H45-PROB-CULTURE-MISTAKES": {
      "id": "H45-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Aisha Rahman · Correcting mistakes",
      "text": "Corrected an incorrect deployment setting after feedback but left no check to catch it next time.",
      "caseId": "H45"
    },
    "H45-PROB-CULTURE-RISKS": {
      "id": "H45-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Aisha Rahman · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H45"
    },
    "H45-PROB-ENGINEER-1": {
      "id": "H45-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Aisha Rahman · Debugging issues",
      "text": "Needed help to narrow down intermittent payment failures when the initial reports lacked enough detail to reproduce them.",
      "caseId": "H45"
    },
    "H45-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H45-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Aisha Rahman · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H45"
    },
    "H45-SCREEN-CULTURE-FEEDBACK": {
      "id": "H45-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Aisha Rahman · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H45"
    },
    "H45-SCREEN-CULTURE-MISTAKES": {
      "id": "H45-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Aisha Rahman · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H45"
    },
    "H45-SCREEN-CULTURE-RISKS": {
      "id": "H45-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Aisha Rahman · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H45"
    },
    "H45-SHARED-SCREEN": {
      "id": "H45-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Aisha Rahman · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H45"
    },
    "H45-STAGE-ENG-EXPLAIN": {
      "id": "H45-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Aisha Rahman · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H45"
    },
    "H45-STAGE-ENG-VERIFY": {
      "id": "H45-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Aisha Rahman · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H45"
    },
    "H45-STAGE-ROLE": {
      "id": "H45-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Aisha Rahman · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H45"
    },
    "H45-WORK": {
      "id": "H45-WORK",
      "kind": "Working conditions",
      "title": "Aisha Rahman · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H45"
    },
    "H45-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H45-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Aisha Rahman · Communicating release risks",
      "text": "Explained the release risk and rollback action in a cross-team review.",
      "caseId": "H45"
    },
    "H45-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H45-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Aisha Rahman · Testing software changes",
      "text": "Added a failing test before the fix and checked the production signal after release.",
      "caseId": "H45"
    },
    "H46-ASSESS-ENG-EXPLAIN": {
      "id": "H46-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Felix Mora · Communicating release risks",
      "text": "Explained an ambiguous failure mode without assuming the audience knew the service.",
      "caseId": "H46"
    },
    "H46-ASSESS-ENG-VERIFY": {
      "id": "H46-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Felix Mora · Testing software changes",
      "text": "Identified an edge case the existing tests did not cover.",
      "caseId": "H46"
    },
    "H46-DECISION-CULTURE-FEEDBACK": {
      "id": "H46-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Felix Mora · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H46"
    },
    "H46-DECISION-ENGINEER-1": {
      "id": "H46-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Felix Mora · Probation decision",
      "text": "Found a cache invalidation issue and documented the rollback path. The review noted this in the probation decision.",
      "caseId": "H46"
    },
    "H46-FINAL-REVIEW": {
      "id": "H46-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Felix Mora · Final probation review",
      "text": "Strong pass. Found a cache invalidation issue and documented the rollback path. The review noted this in the probation decision.",
      "caseId": "H46"
    },
    "H46-INTERVIEW": {
      "id": "H46-INTERVIEW",
      "kind": "Interview notes",
      "title": "Felix Mora · Role interview",
      "text": "Isolated the broken branch and explained a useful test.",
      "caseId": "H46"
    },
    "H46-PROB-CULTURE-COMMITMENTS": {
      "id": "H46-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Felix Mora · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H46"
    },
    "H46-PROB-CULTURE-FEEDBACK": {
      "id": "H46-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Felix Mora · Acting on feedback",
      "text": "Acknowledged the feedback on the code review but repeated the same issue on the next one.",
      "caseId": "H46"
    },
    "H46-PROB-CULTURE-MISTAKES": {
      "id": "H46-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Felix Mora · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H46"
    },
    "H46-PROB-CULTURE-RISKS": {
      "id": "H46-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Felix Mora · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H46"
    },
    "H46-PROB-ENGINEER-1": {
      "id": "H46-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Felix Mora · Debugging issues",
      "text": "Found a cache invalidation issue and documented the rollback path.",
      "caseId": "H46"
    },
    "H46-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H46-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Felix Mora · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H46"
    },
    "H46-SCREEN-CULTURE-FEEDBACK": {
      "id": "H46-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Felix Mora · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H46"
    },
    "H46-SCREEN-CULTURE-MISTAKES": {
      "id": "H46-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Felix Mora · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H46"
    },
    "H46-SCREEN-CULTURE-RISKS": {
      "id": "H46-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Felix Mora · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H46"
    },
    "H46-SHARED-SCREEN": {
      "id": "H46-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Felix Mora · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H46"
    },
    "H46-STAGE-ENG-EXPLAIN": {
      "id": "H46-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Felix Mora · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H46"
    },
    "H46-STAGE-ENG-VERIFY": {
      "id": "H46-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Felix Mora · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H46"
    },
    "H46-STAGE-ROLE": {
      "id": "H46-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Felix Mora · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H46"
    },
    "H46-WORK": {
      "id": "H46-WORK",
      "kind": "Working conditions",
      "title": "Felix Mora · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H46"
    },
    "H46-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H46-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Felix Mora · Communicating release risks",
      "text": "Recorded what to monitor and when to stop the rollout.",
      "caseId": "H46"
    },
    "H46-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H46-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Felix Mora · Testing software changes",
      "text": "Verified a patch in staging and showed which regression case it covered.",
      "caseId": "H46"
    },
    "H47-ASSESS-ENG-EXPLAIN": {
      "id": "H47-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Leila Deane · Communicating release risks",
      "text": "Separated likely user impact from a technical concern that only needed monitoring.",
      "caseId": "H47"
    },
    "H47-ASSESS-ENG-VERIFY": {
      "id": "H47-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Leila Deane · Testing software changes",
      "text": "Explained which checks would catch a bad release before it reached customers.",
      "caseId": "H47"
    },
    "H47-DECISION-CULTURE-COMMITMENTS": {
      "id": "H47-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Leila Deane · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H47"
    },
    "H47-DECISION-ENGINEER-1": {
      "id": "H47-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Leila Deane · Probation decision",
      "text": "Traced notification delays to a configuration change and verified recovery. The review noted this in the probation decision.",
      "caseId": "H47"
    },
    "H47-FINAL-REVIEW": {
      "id": "H47-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Leila Deane · Final probation review",
      "text": "Strong pass. Traced notification delays to a configuration change and verified recovery. The review noted this in the probation decision.",
      "caseId": "H47"
    },
    "H47-INTERVIEW": {
      "id": "H47-INTERVIEW",
      "kind": "Interview notes",
      "title": "Leila Deane · Role interview",
      "text": "Reached a plausible explanation and checked it against the prompt.",
      "caseId": "H47"
    },
    "H47-PROB-CULTURE-COMMITMENTS": {
      "id": "H47-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Leila Deane · Follow-through",
      "text": "Missed the agreed date for the patch and left colleagues to find out for themselves.",
      "caseId": "H47"
    },
    "H47-PROB-CULTURE-FEEDBACK": {
      "id": "H47-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Leila Deane · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H47"
    },
    "H47-PROB-CULTURE-MISTAKES": {
      "id": "H47-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Leila Deane · Correcting mistakes",
      "text": "No observation recorded for this behaviour.",
      "caseId": "H47"
    },
    "H47-PROB-CULTURE-RISKS": {
      "id": "H47-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Leila Deane · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H47"
    },
    "H47-PROB-ENGINEER-1": {
      "id": "H47-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Leila Deane · Debugging issues",
      "text": "Traced notification delays to a configuration change and verified recovery.",
      "caseId": "H47"
    },
    "H47-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H47-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Leila Deane · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H47"
    },
    "H47-SCREEN-CULTURE-FEEDBACK": {
      "id": "H47-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Leila Deane · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H47"
    },
    "H47-SCREEN-CULTURE-MISTAKES": {
      "id": "H47-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Leila Deane · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H47"
    },
    "H47-SCREEN-CULTURE-RISKS": {
      "id": "H47-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Leila Deane · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H47"
    },
    "H47-SHARED-SCREEN": {
      "id": "H47-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Leila Deane · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H47"
    },
    "H47-STAGE-ENG-EXPLAIN": {
      "id": "H47-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Leila Deane · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H47"
    },
    "H47-STAGE-ENG-VERIFY": {
      "id": "H47-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Leila Deane · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H47"
    },
    "H47-STAGE-ROLE": {
      "id": "H47-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Leila Deane · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H47"
    },
    "H47-WORK": {
      "id": "H47-WORK",
      "kind": "Working conditions",
      "title": "Leila Deane · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H47"
    },
    "H47-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H47-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Leila Deane · Communicating release risks",
      "text": "Summarised an incident in terms of user impact and next steps.",
      "caseId": "H47"
    },
    "H47-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H47-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Leila Deane · Testing software changes",
      "text": "Used a regression test and a rollout check on consecutive changes.",
      "caseId": "H47"
    },
    "H48-ASSESS-ENG-EXPLAIN": {
      "id": "H48-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Marek Zielinski · Communicating release risks",
      "text": "Explained who would be affected by a rollback and what would trigger it.",
      "caseId": "H48"
    },
    "H48-ASSESS-ENG-VERIFY": {
      "id": "H48-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Marek Zielinski · Testing software changes",
      "text": "Proposed a regression test for duplicate events and a safe rollout check.",
      "caseId": "H48"
    },
    "H48-DECISION-CULTURE-FEEDBACK": {
      "id": "H48-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Marek Zielinski · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H48"
    },
    "H48-DECISION-CULTURE-MISTAKES": {
      "id": "H48-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Marek Zielinski · Correcting mistakes",
      "text": "The probation decision noted this gap.",
      "caseId": "H48"
    },
    "H48-DECISION-ENGINEER-1": {
      "id": "H48-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Marek Zielinski · Probation decision",
      "text": "A teammate still had to reproduce unfamiliar bugs and help isolate their causes late in probation. This was one reason for the decision.",
      "caseId": "H48",
      "summary": "A teammate still had to reproduce unfamiliar bugs and help isolate their causes late in probation. This was one reason for the decision.",
      "repeatsProbationFeedback": false
    },
    "H48-FINAL-REVIEW": {
      "id": "H48-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Marek Zielinski · Final probation review",
      "text": "Failed probation. Still needed another engineer to reproduce unfamiliar bugs and isolate their causes late in probation. Also did not follow up on an incorrect deployment setting.",
      "caseId": "H48"
    },
    "H48-INTERVIEW": {
      "id": "H48-INTERVIEW",
      "kind": "Interview notes",
      "title": "Marek Zielinski · Role interview",
      "text": "Identified the incorrect timeout from the failure described in the exercise and explained how to check the fix.",
      "caseId": "H48"
    },
    "H48-PROB-CULTURE-COMMITMENTS": {
      "id": "H48-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Marek Zielinski · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H48"
    },
    "H48-PROB-CULTURE-FEEDBACK": {
      "id": "H48-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Marek Zielinski · Acting on feedback",
      "text": "Revised the code review after feedback but did not check if the change solved the problem.",
      "caseId": "H48"
    },
    "H48-PROB-CULTURE-MISTAKES": {
      "id": "H48-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Marek Zielinski · Correcting mistakes",
      "text": "Did not follow up on an incorrect deployment setting after it was found; a colleague corrected it.",
      "caseId": "H48"
    },
    "H48-PROB-CULTURE-RISKS": {
      "id": "H48-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Marek Zielinski · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H48"
    },
    "H48-PROB-ENGINEER-1": {
      "id": "H48-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Marek Zielinski · Debugging issues",
      "text": "In the final month, a teammate still had to reproduce two unfamiliar incidents and isolate the cause before he could proceed.",
      "caseId": "H48"
    },
    "H48-REVIEW-ENG-VERIFY": {
      "id": "H48-REVIEW-ENG-VERIFY",
      "kind": "Probation decision",
      "title": "Marek Zielinski · Final probation decision",
      "text": "Needed a second review to check staging results before release; kept as a coaching point.",
      "caseId": "H48"
    },
    "H48-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H48-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Marek Zielinski · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H48"
    },
    "H48-SCREEN-CULTURE-FEEDBACK": {
      "id": "H48-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Marek Zielinski · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H48"
    },
    "H48-SCREEN-CULTURE-MISTAKES": {
      "id": "H48-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Marek Zielinski · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H48"
    },
    "H48-SCREEN-CULTURE-RISKS": {
      "id": "H48-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Marek Zielinski · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H48"
    },
    "H48-SHARED-SCREEN": {
      "id": "H48-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Marek Zielinski · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H48"
    },
    "H48-STAGE-ENG-EXPLAIN": {
      "id": "H48-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Marek Zielinski · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H48"
    },
    "H48-STAGE-ENG-VERIFY": {
      "id": "H48-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Marek Zielinski · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H48"
    },
    "H48-STAGE-ROLE": {
      "id": "H48-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Marek Zielinski · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H48"
    },
    "H48-WORK": {
      "id": "H48-WORK",
      "kind": "Working conditions",
      "title": "Marek Zielinski · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H48"
    },
    "H48-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H48-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Marek Zielinski · Communicating release risks",
      "text": "Explained the release risk and rollback action in a cross-team review.",
      "caseId": "H48"
    },
    "H48-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H48-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Marek Zielinski · Testing software changes",
      "text": "Needed a second review to check staging results before release; kept as a coaching point.",
      "caseId": "H48"
    },
    "H49-ASSESS-ENG-EXPLAIN": {
      "id": "H49-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Rosa Mendes · Communicating release risks",
      "text": "Explained who could be affected, but did not give the team a clear trigger for stopping rollout.",
      "caseId": "H49"
    },
    "H49-ASSESS-ENG-VERIFY": {
      "id": "H49-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Rosa Mendes · Testing software changes",
      "text": "Identified an edge case the existing tests did not cover.",
      "caseId": "H49"
    },
    "H49-DECISION-CULTURE-RISKS": {
      "id": "H49-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Rosa Mendes · Raising risks early",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H49"
    },
    "H49-DECISION-ENGINEER-1": {
      "id": "H49-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Rosa Mendes · Probation decision",
      "text": "The review excluded time lost while waiting for staging permissions. The review did not count this against the hire.",
      "caseId": "H49"
    },
    "H49-FINAL-REVIEW": {
      "id": "H49-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Rosa Mendes · Final probation review",
      "text": "Strong pass. The available record does not state which job skills drove the outcome.",
      "caseId": "H49"
    },
    "H49-INTERVIEW": {
      "id": "H49-INTERVIEW",
      "kind": "Interview notes",
      "title": "Rosa Mendes · Role interview",
      "text": "Diagnosed the defect and proposed a focused test.",
      "caseId": "H49"
    },
    "H49-PROB-CULTURE-COMMITMENTS": {
      "id": "H49-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Rosa Mendes · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H49"
    },
    "H49-PROB-CULTURE-FEEDBACK": {
      "id": "H49-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Rosa Mendes · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H49"
    },
    "H49-PROB-CULTURE-MISTAKES": {
      "id": "H49-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Rosa Mendes · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H49"
    },
    "H49-PROB-CULTURE-RISKS": {
      "id": "H49-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Rosa Mendes · Raising risks early",
      "text": "Raised a slow database migration only after the team had already missed its chance to respond.",
      "caseId": "H49"
    },
    "H49-PROB-ENGINEER-1": {
      "id": "H49-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Rosa Mendes · Debugging issues",
      "text": "Reproduced an intermittent checkout error, traced it to a missing configuration value and verified the fix with a regression test.",
      "caseId": "H49"
    },
    "H49-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H49-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Rosa Mendes · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H49"
    },
    "H49-SCREEN-CULTURE-FEEDBACK": {
      "id": "H49-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Rosa Mendes · Acting on feedback",
      "text": "Agreed with the feedback but could not describe a change.",
      "caseId": "H49"
    },
    "H49-SCREEN-CULTURE-MISTAKES": {
      "id": "H49-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Rosa Mendes · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H49"
    },
    "H49-SCREEN-CULTURE-RISKS": {
      "id": "H49-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Rosa Mendes · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H49"
    },
    "H49-SHARED-SCREEN": {
      "id": "H49-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Rosa Mendes · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H49"
    },
    "H49-STAGE-ENG-EXPLAIN": {
      "id": "H49-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Rosa Mendes · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H49"
    },
    "H49-STAGE-ENG-VERIFY": {
      "id": "H49-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Rosa Mendes · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H49"
    },
    "H49-STAGE-ROLE": {
      "id": "H49-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Rosa Mendes · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H49"
    },
    "H49-WORK": {
      "id": "H49-WORK",
      "kind": "Working conditions",
      "title": "Rosa Mendes · Working conditions",
      "text": "Staging permissions arrived in the third week.",
      "caseId": "H49"
    },
    "H49-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H49-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Rosa Mendes · Communicating release risks",
      "text": "Recorded what to monitor and when to stop the rollout.",
      "caseId": "H49"
    },
    "H49-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H49-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Rosa Mendes · Testing software changes",
      "text": "Verified a patch in staging and showed which regression case it covered.",
      "caseId": "H49"
    },
    "H50-ASSESS-ENG-EXPLAIN": {
      "id": "H50-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Kofi Mensah · Communicating release risks",
      "text": "Separated likely user impact from a technical concern that only needed monitoring.",
      "caseId": "H50"
    },
    "H50-ASSESS-ENG-VERIFY": {
      "id": "H50-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Kofi Mensah · Testing software changes",
      "text": "Explained which checks would catch a bad release before it reached customers.",
      "caseId": "H50"
    },
    "H50-DECISION-CULTURE-MISTAKES": {
      "id": "H50-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Kofi Mensah · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H50"
    },
    "H50-FINAL-REVIEW": {
      "id": "H50-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Kofi Mensah · Final probation review",
      "text": "Strong pass. Consistently ran regression and rollout checks and explained when to stop a release. The separate debugging review records where another engineer helped isolate the cause.",
      "caseId": "H50"
    },
    "H50-INTERVIEW": {
      "id": "H50-INTERVIEW",
      "kind": "Interview notes",
      "title": "Kofi Mensah · Role interview",
      "text": "Used the failure trace in the prompt to identify an incorrect retry setting and proposed a test to verify the fix.",
      "caseId": "H50"
    },
    "H50-PROB-CULTURE-COMMITMENTS": {
      "id": "H50-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Kofi Mensah · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H50"
    },
    "H50-PROB-CULTURE-FEEDBACK": {
      "id": "H50-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Kofi Mensah · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H50"
    },
    "H50-PROB-CULTURE-MISTAKES": {
      "id": "H50-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Kofi Mensah · Correcting mistakes",
      "text": "Did not follow up on an incorrect deployment setting after it was found; a colleague corrected it.",
      "caseId": "H50"
    },
    "H50-PROB-CULTURE-RISKS": {
      "id": "H50-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Kofi Mensah · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H50"
    },
    "H50-PROB-ENGINEER-1": {
      "id": "H50-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Kofi Mensah · Debugging issues",
      "text": "Needed another engineer to establish a reproduction and isolate the cause of two failed payment jobs with unclear symptoms.",
      "caseId": "H50"
    },
    "H50-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H50-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Kofi Mensah · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H50"
    },
    "H50-SCREEN-CULTURE-FEEDBACK": {
      "id": "H50-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Kofi Mensah · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H50"
    },
    "H50-SCREEN-CULTURE-MISTAKES": {
      "id": "H50-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Kofi Mensah · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H50"
    },
    "H50-SCREEN-CULTURE-RISKS": {
      "id": "H50-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Kofi Mensah · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H50"
    },
    "H50-SHARED-SCREEN": {
      "id": "H50-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Kofi Mensah · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H50"
    },
    "H50-STAGE-ENG-EXPLAIN": {
      "id": "H50-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Kofi Mensah · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H50"
    },
    "H50-STAGE-ENG-VERIFY": {
      "id": "H50-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Kofi Mensah · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H50"
    },
    "H50-STAGE-ROLE": {
      "id": "H50-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Kofi Mensah · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H50"
    },
    "H50-WORK": {
      "id": "H50-WORK",
      "kind": "Working conditions",
      "title": "Kofi Mensah · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H50"
    },
    "H50-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H50-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Kofi Mensah · Communicating release risks",
      "text": "Explained when to stop the rollout and who to contact if retries spiked.",
      "caseId": "H50"
    },
    "H50-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H50-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Kofi Mensah · Testing software changes",
      "text": "Used a regression test and a rollout check on consecutive changes.",
      "caseId": "H50"
    },
    "H51-ASSESS-ENG-EXPLAIN": {
      "id": "H51-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Liv Svensson · Communicating release risks",
      "text": "Explained who would be affected by a rollback and what would trigger it.",
      "caseId": "H51"
    },
    "H51-ASSESS-ENG-VERIFY": {
      "id": "H51-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Liv Svensson · Testing software changes",
      "text": "Proposed a regression test for duplicate events but omitted how to check the release after rollout.",
      "caseId": "H51"
    },
    "H51-DECISION-ENGINEER-1": {
      "id": "H51-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Liv Svensson · Probation decision",
      "text": "Triaged and tested fixes for two unrelated integration failures. The review noted this in the probation decision.",
      "caseId": "H51"
    },
    "H51-FINAL-REVIEW": {
      "id": "H51-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Liv Svensson · Final probation review",
      "text": "Strong pass. Triaged and tested fixes for two unrelated integration failures. The review noted this in the probation decision.",
      "caseId": "H51"
    },
    "H51-INTERVIEW": {
      "id": "H51-INTERVIEW",
      "kind": "Interview notes",
      "title": "Liv Svensson · Role interview",
      "text": "Gave a clear debugging sequence in the exercise.",
      "caseId": "H51"
    },
    "H51-PROB-CULTURE-COMMITMENTS": {
      "id": "H51-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Liv Svensson · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H51"
    },
    "H51-PROB-CULTURE-FEEDBACK": {
      "id": "H51-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Liv Svensson · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H51"
    },
    "H51-PROB-CULTURE-MISTAKES": {
      "id": "H51-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Liv Svensson · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H51"
    },
    "H51-PROB-CULTURE-RISKS": {
      "id": "H51-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Liv Svensson · Raising risks early",
      "text": "No observation recorded for this behaviour.",
      "caseId": "H51"
    },
    "H51-PROB-ENGINEER-1": {
      "id": "H51-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Liv Svensson · Debugging issues",
      "text": "Triaged and tested fixes for two unrelated integration failures.",
      "caseId": "H51"
    },
    "H51-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H51-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Liv Svensson · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H51"
    },
    "H51-SCREEN-CULTURE-FEEDBACK": {
      "id": "H51-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Liv Svensson · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H51"
    },
    "H51-SCREEN-CULTURE-MISTAKES": {
      "id": "H51-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Liv Svensson · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H51"
    },
    "H51-SCREEN-CULTURE-RISKS": {
      "id": "H51-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Liv Svensson · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H51"
    },
    "H51-SHARED-SCREEN": {
      "id": "H51-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Liv Svensson · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H51"
    },
    "H51-STAGE-ENG-EXPLAIN": {
      "id": "H51-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Liv Svensson · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H51"
    },
    "H51-STAGE-ENG-VERIFY": {
      "id": "H51-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Liv Svensson · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H51"
    },
    "H51-STAGE-ROLE": {
      "id": "H51-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Liv Svensson · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H51"
    },
    "H51-WORK": {
      "id": "H51-WORK",
      "kind": "Working conditions",
      "title": "Liv Svensson · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H51"
    },
    "H51-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H51-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Liv Svensson · Communicating release risks",
      "text": "Explained the release risk and rollback action in a cross-team review.",
      "caseId": "H51"
    },
    "H51-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H51-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Liv Svensson · Testing software changes",
      "text": "Added a failing test before the fix and checked the production signal after release.",
      "caseId": "H51"
    },
    "H52-ASSESS-ENG-EXPLAIN": {
      "id": "H52-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Aria Khan · Communicating release risks",
      "text": "Explained an ambiguous failure mode without assuming the audience knew the service.",
      "caseId": "H52"
    },
    "H52-ASSESS-ENG-VERIFY": {
      "id": "H52-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Aria Khan · Testing software changes",
      "text": "Identified an edge case the existing tests did not cover.",
      "caseId": "H52"
    },
    "H52-DECISION-CULTURE-COMMITMENTS": {
      "id": "H52-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Aria Khan · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H52"
    },
    "H52-DECISION-CULTURE-FEEDBACK": {
      "id": "H52-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Aria Khan · Acting on feedback",
      "text": "The probation decision noted this gap.",
      "caseId": "H52"
    },
    "H52-DECISION-CULTURE-MISTAKES": {
      "id": "H52-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Aria Khan · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H52"
    },
    "H52-DECISION-ENGINEER-1": {
      "id": "H52-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Aria Khan · Probation decision",
      "text": "The guided diagnosis was noted as progress, not a reason for the outcome.",
      "caseId": "H52"
    },
    "H52-FINAL-DECISION-ENG-VERIFY": {
      "id": "H52-FINAL-DECISION-ENG-VERIFY",
      "kind": "Probation decision",
      "title": "Aria Khan · Probation decision",
      "text": "The manager gave this as one reason for the failed probation: Changes reached staging without the agreed regression checks after paired practice.",
      "caseId": "H52",
      "summary": "Changes reached staging without the agreed regression checks after paired practice.",
      "repeatsProbationFeedback": true
    },
    "H52-FINAL-REVIEW": {
      "id": "H52-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Aria Khan · Final probation review",
      "text": "Failed probation. The manager gave this as one reason for the failed probation: Changes reached staging without the agreed regression checks after paired practice. The probation decision noted this gap.",
      "caseId": "H52"
    },
    "H52-INTERVIEW": {
      "id": "H52-INTERVIEW",
      "kind": "Interview notes",
      "title": "Aria Khan · Role interview",
      "text": "Could not narrow the cause before the timer ended.",
      "caseId": "H52"
    },
    "H52-PROB-CULTURE-COMMITMENTS": {
      "id": "H52-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Aria Khan · Follow-through",
      "text": "Needed a reminder to tell colleagues when the patch would be ready.",
      "caseId": "H52"
    },
    "H52-PROB-CULTURE-FEEDBACK": {
      "id": "H52-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Aria Khan · Acting on feedback",
      "text": "Revised the code review after feedback but did not check if the change solved the problem.",
      "caseId": "H52"
    },
    "H52-PROB-CULTURE-MISTAKES": {
      "id": "H52-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Aria Khan · Correcting mistakes",
      "text": "Corrected an incorrect deployment setting after feedback but left no check to catch it next time.",
      "caseId": "H52"
    },
    "H52-PROB-CULTURE-RISKS": {
      "id": "H52-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Aria Khan · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H52"
    },
    "H52-PROB-ENGINEER-1": {
      "id": "H52-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Aria Khan · Debugging issues",
      "text": "Diagnosed familiar issues but still needed help with unfamiliar ones.",
      "caseId": "H52"
    },
    "H52-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H52-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Aria Khan · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H52"
    },
    "H52-SCREEN-CULTURE-FEEDBACK": {
      "id": "H52-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Aria Khan · Acting on feedback",
      "text": "Agreed with the feedback but could not describe a change.",
      "caseId": "H52"
    },
    "H52-SCREEN-CULTURE-MISTAKES": {
      "id": "H52-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Aria Khan · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H52"
    },
    "H52-SCREEN-CULTURE-RISKS": {
      "id": "H52-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Aria Khan · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H52"
    },
    "H52-SHARED-SCREEN": {
      "id": "H52-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Aria Khan · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H52"
    },
    "H52-STAGE-ENG-EXPLAIN": {
      "id": "H52-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Aria Khan · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H52"
    },
    "H52-STAGE-ENG-VERIFY": {
      "id": "H52-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Aria Khan · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H52"
    },
    "H52-STAGE-ROLE": {
      "id": "H52-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Aria Khan · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H52"
    },
    "H52-WORK": {
      "id": "H52-WORK",
      "kind": "Working conditions",
      "title": "Aria Khan · Working conditions",
      "text": "Weekly pairing was part of the development plan.",
      "caseId": "H52"
    },
    "H52-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H52-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Aria Khan · Communicating release risks",
      "text": "Recorded what to monitor and when to stop the rollout.",
      "caseId": "H52"
    },
    "H52-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H52-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Aria Khan · Testing software changes",
      "text": "After paired practice, two changes went to staging without the agreed regression checks; the same issue was caught again in review.",
      "caseId": "H52"
    },
    "H53-ASSESS-ENG-EXPLAIN": {
      "id": "H53-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Bruno Costa · Communicating release risks",
      "text": "Separated likely user impact from a technical concern that only needed monitoring.",
      "caseId": "H53"
    },
    "H53-ASSESS-ENG-VERIFY": {
      "id": "H53-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Bruno Costa · Testing software changes",
      "text": "Explained which checks would catch a bad release before it reached customers.",
      "caseId": "H53"
    },
    "H53-DECISION-CULTURE-FEEDBACK": {
      "id": "H53-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Bruno Costa · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H53"
    },
    "H53-DECISION-ENGINEER-1": {
      "id": "H53-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Bruno Costa · Probation decision",
      "text": "Found and corrected inconsistent feature settings across deployments. The review noted this in the probation decision.",
      "caseId": "H53"
    },
    "H53-FINAL-REVIEW": {
      "id": "H53-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Bruno Costa · Final probation review",
      "text": "Strong pass. Found and corrected inconsistent feature settings across deployments. The review noted this in the probation decision.",
      "caseId": "H53"
    },
    "H53-INTERVIEW": {
      "id": "H53-INTERVIEW",
      "kind": "Interview notes",
      "title": "Bruno Costa · Role interview",
      "text": "Narrowed the cause and explained how to prove it.",
      "caseId": "H53"
    },
    "H53-PROB-CULTURE-COMMITMENTS": {
      "id": "H53-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Bruno Costa · Follow-through",
      "text": "Delivered the agreed patch and closed the loop with colleagues.",
      "caseId": "H53"
    },
    "H53-PROB-CULTURE-FEEDBACK": {
      "id": "H53-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Bruno Costa · Acting on feedback",
      "text": "Acknowledged the feedback on the code review but repeated the same issue on the next one.",
      "caseId": "H53"
    },
    "H53-PROB-CULTURE-MISTAKES": {
      "id": "H53-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Bruno Costa · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H53"
    },
    "H53-PROB-CULTURE-RISKS": {
      "id": "H53-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Bruno Costa · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H53"
    },
    "H53-PROB-ENGINEER-1": {
      "id": "H53-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Bruno Costa · Debugging issues",
      "text": "Found and corrected inconsistent feature settings across deployments.",
      "caseId": "H53"
    },
    "H53-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H53-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Bruno Costa · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H53"
    },
    "H53-SCREEN-CULTURE-FEEDBACK": {
      "id": "H53-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Bruno Costa · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H53"
    },
    "H53-SCREEN-CULTURE-MISTAKES": {
      "id": "H53-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Bruno Costa · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H53"
    },
    "H53-SCREEN-CULTURE-RISKS": {
      "id": "H53-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Bruno Costa · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H53"
    },
    "H53-SHARED-SCREEN": {
      "id": "H53-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Bruno Costa · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H53"
    },
    "H53-STAGE-ENG-EXPLAIN": {
      "id": "H53-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Bruno Costa · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H53"
    },
    "H53-STAGE-ENG-VERIFY": {
      "id": "H53-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Bruno Costa · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H53"
    },
    "H53-STAGE-ROLE": {
      "id": "H53-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Bruno Costa · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H53"
    },
    "H53-WORK": {
      "id": "H53-WORK",
      "kind": "Working conditions",
      "title": "Bruno Costa · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H53"
    },
    "H53-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H53-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Bruno Costa · Communicating release risks",
      "text": "Summarised an incident in terms of user impact and next steps.",
      "caseId": "H53"
    },
    "H53-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H53-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Bruno Costa · Testing software changes",
      "text": "Used a regression test and a rollout check on consecutive changes.",
      "caseId": "H53"
    },
    "H54-ASSESS-ENG-EXPLAIN": {
      "id": "H54-ASSESS-ENG-EXPLAIN",
      "kind": "Interview notes",
      "title": "Tessa Lin · Communicating release risks",
      "text": "Explained who would be affected by a rollback and what would trigger it.",
      "caseId": "H54"
    },
    "H54-ASSESS-ENG-VERIFY": {
      "id": "H54-ASSESS-ENG-VERIFY",
      "kind": "Interview notes",
      "title": "Tessa Lin · Testing software changes",
      "text": "Proposed a regression test for duplicate events and a safe rollout check.",
      "caseId": "H54"
    },
    "H54-DECISION-ENGINEER-1": {
      "id": "H54-DECISION-ENGINEER-1",
      "kind": "Probation decision",
      "title": "Tessa Lin · Probation decision",
      "text": "Verified a fix for intermittent timeouts without introducing extra retries. The review noted this in the probation decision.",
      "caseId": "H54"
    },
    "H54-FINAL-REVIEW": {
      "id": "H54-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Tessa Lin · Final probation review",
      "text": "Strong pass. Verified a fix for intermittent timeouts without introducing extra retries. The review noted this in the probation decision.",
      "caseId": "H54"
    },
    "H54-INTERVIEW": {
      "id": "H54-INTERVIEW",
      "kind": "Interview notes",
      "title": "Tessa Lin · Role interview",
      "text": "Identified the error path and described the next check.",
      "caseId": "H54"
    },
    "H54-PROB-CULTURE-COMMITMENTS": {
      "id": "H54-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Tessa Lin · Follow-through",
      "text": "Finished the regression checks but only sent the promised update after a reminder.",
      "caseId": "H54"
    },
    "H54-PROB-CULTURE-FEEDBACK": {
      "id": "H54-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Tessa Lin · Acting on feedback",
      "text": "Applied feedback to the next code review and checked with the reviewer that it resolved the issue.",
      "caseId": "H54"
    },
    "H54-PROB-CULTURE-MISTAKES": {
      "id": "H54-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Tessa Lin · Correcting mistakes",
      "text": "Reported an incorrect deployment setting, corrected the record and added a check to prevent a repeat.",
      "caseId": "H54"
    },
    "H54-PROB-CULTURE-RISKS": {
      "id": "H54-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Tessa Lin · Raising risks early",
      "text": "Flagged a slow database migration early, explained what was at risk and asked for a decision.",
      "caseId": "H54"
    },
    "H54-PROB-ENGINEER-1": {
      "id": "H54-PROB-ENGINEER-1",
      "kind": "Probation review",
      "title": "Tessa Lin · Debugging issues",
      "text": "Verified a fix for intermittent timeouts without introducing extra retries.",
      "caseId": "H54"
    },
    "H54-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H54-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Tessa Lin · Follow-through",
      "text": "Replanned the work but only told the colleague after they asked.",
      "caseId": "H54"
    },
    "H54-SCREEN-CULTURE-FEEDBACK": {
      "id": "H54-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Tessa Lin · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H54"
    },
    "H54-SCREEN-CULTURE-MISTAKES": {
      "id": "H54-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Tessa Lin · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H54"
    },
    "H54-SCREEN-CULTURE-RISKS": {
      "id": "H54-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Tessa Lin · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H54"
    },
    "H54-SHARED-SCREEN": {
      "id": "H54-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Tessa Lin · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H54"
    },
    "H54-STAGE-ENG-EXPLAIN": {
      "id": "H54-STAGE-ENG-EXPLAIN",
      "kind": "Stage record",
      "title": "Tessa Lin · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H54"
    },
    "H54-STAGE-ENG-VERIFY": {
      "id": "H54-STAGE-ENG-VERIFY",
      "kind": "Stage record",
      "title": "Tessa Lin · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H54"
    },
    "H54-STAGE-ROLE": {
      "id": "H54-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Tessa Lin · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H54"
    },
    "H54-WORK": {
      "id": "H54-WORK",
      "kind": "Working conditions",
      "title": "Tessa Lin · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H54"
    },
    "H54-WORK-EVIDENCE-ENG-EXPLAIN": {
      "id": "H54-WORK-EVIDENCE-ENG-EXPLAIN",
      "kind": "Probation review",
      "title": "Tessa Lin · Communicating release risks",
      "text": "Explained the release risk and rollback action in a cross-team review.",
      "caseId": "H54"
    },
    "H54-WORK-EVIDENCE-ENG-VERIFY": {
      "id": "H54-WORK-EVIDENCE-ENG-VERIFY",
      "kind": "Probation review",
      "title": "Tessa Lin · Testing software changes",
      "text": "Added a failing test before the fix and checked the production signal after release.",
      "caseId": "H54"
    },
    "H55-ASSESS-PM-ALIGN": {
      "id": "H55-ASSESS-PM-ALIGN",
      "kind": "Interview notes",
      "title": "Eva Laurent · Agreeing priorities with stakeholders",
      "text": "Described sharing trade-offs with Sales and Engineering before committing to a date.",
      "caseId": "H55"
    },
    "H55-ASSESS-PM-MEASURE": {
      "id": "H55-ASSESS-PM-MEASURE",
      "kind": "Interview notes",
      "title": "Eva Laurent · Defining product success metrics",
      "text": "Chose activation as the relevant measure but did not set a baseline for comparison.",
      "caseId": "H55"
    },
    "H55-DECISION-PRODUCT-1": {
      "id": "H55-DECISION-PRODUCT-1",
      "kind": "Probation decision",
      "title": "Eva Laurent · Probation decision",
      "text": "Put an order accuracy fix first and agreed a later date for the report. The review noted this in the probation decision.",
      "caseId": "H55"
    },
    "H55-FINAL-REVIEW": {
      "id": "H55-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Eva Laurent · Final probation review",
      "text": "Strong pass. Put an order accuracy fix first and agreed a later date for the report. The review noted this in the probation decision.",
      "caseId": "H55"
    },
    "H55-INTERVIEW": {
      "id": "H55-INTERVIEW",
      "kind": "Interview notes",
      "title": "Eva Laurent · Role interview",
      "text": "Chose to fix order errors before building a requested report and said what could wait.",
      "caseId": "H55"
    },
    "H55-PROB-CULTURE-COMMITMENTS": {
      "id": "H55-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Eva Laurent · Follow-through",
      "text": "Delivered the agreed release plan and closed the loop with colleagues.",
      "caseId": "H55"
    },
    "H55-PROB-CULTURE-FEEDBACK": {
      "id": "H55-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Eva Laurent · Acting on feedback",
      "text": "Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.",
      "caseId": "H55"
    },
    "H55-PROB-CULTURE-MISTAKES": {
      "id": "H55-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Eva Laurent · Correcting mistakes",
      "text": "Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.",
      "caseId": "H55"
    },
    "H55-PROB-CULTURE-RISKS": {
      "id": "H55-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Eva Laurent · Raising risks early",
      "text": "Flagged a launch dependency early, explained what was at risk and asked for a decision.",
      "caseId": "H55"
    },
    "H55-PROB-PRODUCT-1": {
      "id": "H55-PROB-PRODUCT-1",
      "kind": "Probation review",
      "title": "Eva Laurent · Product prioritisation",
      "text": "Put an order accuracy fix first and agreed a later date for the report.",
      "caseId": "H55"
    },
    "H55-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H55-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Eva Laurent · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H55"
    },
    "H55-SCREEN-CULTURE-FEEDBACK": {
      "id": "H55-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Eva Laurent · Acting on feedback",
      "text": "Agreed with the feedback but could not describe a change.",
      "caseId": "H55"
    },
    "H55-SCREEN-CULTURE-MISTAKES": {
      "id": "H55-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Eva Laurent · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H55"
    },
    "H55-SCREEN-CULTURE-RISKS": {
      "id": "H55-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Eva Laurent · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H55"
    },
    "H55-SHARED-SCREEN": {
      "id": "H55-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Eva Laurent · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H55"
    },
    "H55-STAGE-PM-ALIGN": {
      "id": "H55-STAGE-PM-ALIGN",
      "kind": "Stage record",
      "title": "Eva Laurent · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H55"
    },
    "H55-STAGE-PM-MEASURE": {
      "id": "H55-STAGE-PM-MEASURE",
      "kind": "Stage record",
      "title": "Eva Laurent · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H55"
    },
    "H55-STAGE-ROLE": {
      "id": "H55-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Eva Laurent · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H55"
    },
    "H55-WORK": {
      "id": "H55-WORK",
      "kind": "Working conditions",
      "title": "Eva Laurent · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H55"
    },
    "H55-WORK-EVIDENCE-PM-ALIGN": {
      "id": "H55-WORK-EVIDENCE-PM-ALIGN",
      "kind": "Probation review",
      "title": "Eva Laurent · Agreeing priorities with stakeholders",
      "text": "Resolved a disagreement about a launch dependency and confirmed the decision in writing.",
      "caseId": "H55"
    },
    "H55-WORK-EVIDENCE-PM-MEASURE": {
      "id": "H55-WORK-EVIDENCE-PM-MEASURE",
      "kind": "Probation review",
      "title": "Eva Laurent · Defining product success metrics",
      "text": "Spotted a tracking issue at the second-month review and corrected the baseline.",
      "caseId": "H55"
    },
    "H56-ASSESS-PM-ALIGN": {
      "id": "H56-ASSESS-PM-ALIGN",
      "kind": "Interview notes",
      "title": "Idris Walker · Agreeing priorities with stakeholders",
      "text": "Gave an example of documenting who agreed to defer a request and why.",
      "caseId": "H56"
    },
    "H56-ASSESS-PM-MEASURE": {
      "id": "H56-ASSESS-PM-MEASURE",
      "kind": "Interview notes",
      "title": "Idris Walker · Defining product success metrics",
      "text": "Proposed an account setup completion measure, a baseline window and a check for changes in the mix of new accounts.",
      "caseId": "H56"
    },
    "H56-DECISION-CULTURE-RISKS": {
      "id": "H56-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Idris Walker · Raising risks early",
      "text": "The probation decision noted this gap.",
      "caseId": "H56"
    },
    "H56-DECISION-PRODUCT-1": {
      "id": "H56-DECISION-PRODUCT-1",
      "kind": "Probation decision",
      "title": "Idris Walker · Probation decision",
      "text": "Kept the most important feature in scope when capacity changed. The review noted this in the probation decision.",
      "caseId": "H56"
    },
    "H56-FINAL-DECISION-PM-MEASURE": {
      "id": "H56-FINAL-DECISION-PM-MEASURE",
      "kind": "Probation decision",
      "title": "Idris Walker · Probation decision",
      "text": "Two account setup changes went live without an agreed success measure or baseline, even after feedback on the first plan. This was one reason for the decision.",
      "caseId": "H56",
      "summary": "Two account setup changes went live without an agreed success measure or baseline, even after feedback on the first plan. This was one reason for the decision.",
      "repeatsProbationFeedback": false
    },
    "H56-FINAL-REVIEW": {
      "id": "H56-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Idris Walker · Final probation review",
      "text": "Failed probation. Kept the most important feature in scope, but released changes without an agreed way to judge success and raised a launch risk too late for the team to respond.",
      "caseId": "H56"
    },
    "H56-INTERVIEW": {
      "id": "H56-INTERVIEW",
      "kind": "Interview notes",
      "title": "Idris Walker · Role interview",
      "text": "Chose one item for the release and explained the trade-off to the mock stakeholder.",
      "caseId": "H56"
    },
    "H56-PROB-CULTURE-COMMITMENTS": {
      "id": "H56-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Idris Walker · Follow-through",
      "text": "Delivered the agreed release plan and closed the loop with colleagues.",
      "caseId": "H56"
    },
    "H56-PROB-CULTURE-FEEDBACK": {
      "id": "H56-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Idris Walker · Acting on feedback",
      "text": "Applied feedback to the next planning brief and checked with the reviewer that it resolved the issue.",
      "caseId": "H56"
    },
    "H56-PROB-CULTURE-MISTAKES": {
      "id": "H56-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Idris Walker · Correcting mistakes",
      "text": "Reported an outdated release estimate, corrected the record and added a check to prevent a repeat.",
      "caseId": "H56"
    },
    "H56-PROB-CULTURE-RISKS": {
      "id": "H56-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Idris Walker · Raising risks early",
      "text": "Raised a launch risk after the team lost its chance to adjust the release.",
      "caseId": "H56"
    },
    "H56-PROB-PRODUCT-1": {
      "id": "H56-PROB-PRODUCT-1",
      "kind": "Probation review",
      "title": "Idris Walker · Product prioritisation",
      "text": "Kept the most important feature in scope when capacity changed.",
      "caseId": "H56"
    },
    "H56-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H56-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Idris Walker · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H56"
    },
    "H56-SCREEN-CULTURE-FEEDBACK": {
      "id": "H56-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Idris Walker · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "H56"
    },
    "H56-SCREEN-CULTURE-MISTAKES": {
      "id": "H56-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Idris Walker · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H56"
    },
    "H56-SCREEN-CULTURE-RISKS": {
      "id": "H56-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Idris Walker · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H56"
    },
    "H56-SHARED-SCREEN": {
      "id": "H56-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Idris Walker · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H56"
    },
    "H56-STAGE-PM-ALIGN": {
      "id": "H56-STAGE-PM-ALIGN",
      "kind": "Stage record",
      "title": "Idris Walker · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H56"
    },
    "H56-STAGE-PM-MEASURE": {
      "id": "H56-STAGE-PM-MEASURE",
      "kind": "Stage record",
      "title": "Idris Walker · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H56"
    },
    "H56-STAGE-ROLE": {
      "id": "H56-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Idris Walker · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H56"
    },
    "H56-WORK": {
      "id": "H56-WORK",
      "kind": "Working conditions",
      "title": "Idris Walker · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H56"
    },
    "H56-WORK-EVIDENCE-PM-ALIGN": {
      "id": "H56-WORK-EVIDENCE-PM-ALIGN",
      "kind": "Probation review",
      "title": "Idris Walker · Agreeing priorities with stakeholders",
      "text": "Got agreement on what to defer and updated the team before implementation.",
      "caseId": "H56"
    },
    "H56-WORK-EVIDENCE-PM-MEASURE": {
      "id": "H56-WORK-EVIDENCE-PM-MEASURE",
      "kind": "Probation review",
      "title": "Idris Walker · Defining product success metrics",
      "text": "Two account setup changes went live without a workable success measure or baseline, including after the first plan was reviewed.",
      "caseId": "H56"
    },
    "H57-ASSESS-MKT-AUDIENCE": {
      "id": "H57-ASSESS-MKT-AUDIENCE",
      "kind": "Interview notes",
      "title": "Cora Díaz · Audience targeting",
      "text": "Selected a buyer segment and explained whom to exclude.",
      "caseId": "H57"
    },
    "H57-ASSESS-MKT-DELIVERY": {
      "id": "H57-ASSESS-MKT-DELIVERY",
      "kind": "Interview notes",
      "title": "Cora Díaz · Campaign budget management",
      "text": "Set a small spending cap and gave a clear stop condition.",
      "caseId": "H57"
    },
    "H57-DECISION-CULTURE-COMMITMENTS": {
      "id": "H57-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Cora Díaz · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H57"
    },
    "H57-DECISION-CULTURE-MISTAKES": {
      "id": "H57-DECISION-CULTURE-MISTAKES",
      "kind": "Probation decision",
      "title": "Cora Díaz · Correcting mistakes",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H57"
    },
    "H57-DECISION-MARKETING-1": {
      "id": "H57-DECISION-MARKETING-1",
      "kind": "Probation decision",
      "title": "Cora Díaz · Probation decision",
      "text": "Found that one campaign drove interest but few qualified registrations. The review noted this in the probation decision.",
      "caseId": "H57"
    },
    "H57-FINAL-REVIEW": {
      "id": "H57-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Cora Díaz · Final probation review",
      "text": "Strong pass. Found that one campaign drove interest but few qualified registrations. The review noted this in the probation decision.",
      "caseId": "H57"
    },
    "H57-INTERVIEW": {
      "id": "H57-INTERVIEW",
      "kind": "Interview notes",
      "title": "Cora Díaz · Role interview",
      "text": "Chose qualified sign-ups rather than clicks and checked the tracking plan.",
      "caseId": "H57"
    },
    "H57-PROB-CULTURE-COMMITMENTS": {
      "id": "H57-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Cora Díaz · Follow-through",
      "text": "Missed the agreed date for the campaign brief and left colleagues to find out for themselves.",
      "caseId": "H57"
    },
    "H57-PROB-CULTURE-FEEDBACK": {
      "id": "H57-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Cora Díaz · Acting on feedback",
      "text": "Applied feedback to the next campaign report and checked with the reviewer that it resolved the issue.",
      "caseId": "H57"
    },
    "H57-PROB-CULTURE-MISTAKES": {
      "id": "H57-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Cora Díaz · Correcting mistakes",
      "text": "Did not follow up on a broken tracking link after it was found; a colleague corrected it.",
      "caseId": "H57"
    },
    "H57-PROB-CULTURE-RISKS": {
      "id": "H57-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Cora Díaz · Raising risks early",
      "text": "Flagged broken campaign tracking early, explained what was at risk and asked for a decision.",
      "caseId": "H57"
    },
    "H57-PROB-MARKETING-1": {
      "id": "H57-PROB-MARKETING-1",
      "kind": "Probation review",
      "title": "Cora Díaz · Measuring campaign performance",
      "text": "Found that one campaign drove interest but few qualified registrations.",
      "caseId": "H57"
    },
    "H57-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H57-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Cora Díaz · Follow-through",
      "text": "Replanned the work but only told the colleague after they asked.",
      "caseId": "H57"
    },
    "H57-SCREEN-CULTURE-FEEDBACK": {
      "id": "H57-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Cora Díaz · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H57"
    },
    "H57-SCREEN-CULTURE-MISTAKES": {
      "id": "H57-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Cora Díaz · Correcting mistakes",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H57"
    },
    "H57-SCREEN-CULTURE-RISKS": {
      "id": "H57-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Cora Díaz · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "H57"
    },
    "H57-SHARED-SCREEN": {
      "id": "H57-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Cora Díaz · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H57"
    },
    "H57-STAGE-MKT-AUDIENCE": {
      "id": "H57-STAGE-MKT-AUDIENCE",
      "kind": "Stage record",
      "title": "Cora Díaz · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H57"
    },
    "H57-STAGE-MKT-DELIVERY": {
      "id": "H57-STAGE-MKT-DELIVERY",
      "kind": "Stage record",
      "title": "Cora Díaz · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H57"
    },
    "H57-STAGE-ROLE": {
      "id": "H57-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Cora Díaz · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H57"
    },
    "H57-WORK": {
      "id": "H57-WORK",
      "kind": "Working conditions",
      "title": "Cora Díaz · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H57"
    },
    "H57-WORK-EVIDENCE-MKT-AUDIENCE": {
      "id": "H57-WORK-EVIDENCE-MKT-AUDIENCE",
      "kind": "Probation review",
      "title": "Cora Díaz · Audience targeting",
      "text": "Narrowed the audience before launch based on product usage.",
      "caseId": "H57"
    },
    "H57-WORK-EVIDENCE-MKT-DELIVERY": {
      "id": "H57-WORK-EVIDENCE-MKT-DELIVERY",
      "kind": "Probation review",
      "title": "Cora Díaz · Campaign budget management",
      "text": "Campaign spend was owned by her manager until after probation; there was no independent budget evidence.",
      "caseId": "H57"
    },
    "H58-ASSESS-MKT-AUDIENCE": {
      "id": "H58-ASSESS-MKT-AUDIENCE",
      "kind": "Interview notes",
      "title": "Bilal Haddad · Audience targeting",
      "text": "Chose existing customers for the test and explained why prospects were a separate group.",
      "caseId": "H58"
    },
    "H58-ASSESS-MKT-DELIVERY": {
      "id": "H58-ASSESS-MKT-DELIVERY",
      "kind": "Interview notes",
      "title": "Bilal Haddad · Campaign budget management",
      "text": "Planned a staged launch and checked which channel would use the budget first.",
      "caseId": "H58"
    },
    "H58-DECISION-CULTURE-FEEDBACK": {
      "id": "H58-DECISION-CULTURE-FEEDBACK",
      "kind": "Probation decision",
      "title": "Bilal Haddad · Acting on feedback",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H58"
    },
    "H58-DECISION-CULTURE-RISKS": {
      "id": "H58-DECISION-CULTURE-RISKS",
      "kind": "Probation decision",
      "title": "Bilal Haddad · Raising risks early",
      "text": "The probation decision noted this gap.",
      "caseId": "H58"
    },
    "H58-DECISION-MARKETING-1": {
      "id": "H58-DECISION-MARKETING-1",
      "kind": "Probation decision",
      "title": "Bilal Haddad · Probation decision",
      "text": "Needed a second review to separate returning customers from new leads. The review kept this as coaching only.",
      "caseId": "H58"
    },
    "H58-FINAL-DECISION-MKT-DELIVERY": {
      "id": "H58-FINAL-DECISION-MKT-DELIVERY",
      "kind": "Probation decision",
      "title": "Bilal Haddad · Probation decision",
      "text": "The manager gave this as one reason for the failed probation: Pilot campaigns exceeded their approved budget after a spend warning.",
      "caseId": "H58",
      "summary": "Pilot campaigns exceeded their approved budget after a spend warning.",
      "repeatsProbationFeedback": true
    },
    "H58-FINAL-REVIEW": {
      "id": "H58-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Bilal Haddad · Final probation review",
      "text": "Failed probation. The manager gave this as one reason for the failed probation: Pilot campaigns exceeded their approved budget after a spend warning. The probation decision noted this gap.",
      "caseId": "H58"
    },
    "H58-INTERVIEW": {
      "id": "H58-INTERVIEW",
      "kind": "Interview notes",
      "title": "Bilal Haddad · Role interview",
      "text": "Proposed comparing a new campaign with the previous cohort.",
      "caseId": "H58"
    },
    "H58-PROB-CULTURE-COMMITMENTS": {
      "id": "H58-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Bilal Haddad · Follow-through",
      "text": "Delivered the agreed campaign brief and closed the loop with colleagues.",
      "caseId": "H58"
    },
    "H58-PROB-CULTURE-FEEDBACK": {
      "id": "H58-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Bilal Haddad · Acting on feedback",
      "text": "Revised the campaign report after feedback but did not check if the change solved the problem.",
      "caseId": "H58"
    },
    "H58-PROB-CULTURE-MISTAKES": {
      "id": "H58-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Bilal Haddad · Correcting mistakes",
      "text": "Reported a broken tracking link, corrected the record and added a check to prevent a repeat.",
      "caseId": "H58"
    },
    "H58-PROB-CULTURE-RISKS": {
      "id": "H58-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Bilal Haddad · Raising risks early",
      "text": "Flagged the risk of exceeding the campaign budget only after the team could no longer stop the spend.",
      "caseId": "H58"
    },
    "H58-PROB-MARKETING-1": {
      "id": "H58-PROB-MARKETING-1",
      "kind": "Probation review",
      "title": "Bilal Haddad · Measuring campaign performance",
      "text": "Needed a second review to separate returning customers from new leads.",
      "caseId": "H58"
    },
    "H58-REVIEW-MKT-AUDIENCE": {
      "id": "H58-REVIEW-MKT-AUDIENCE",
      "kind": "Probation decision",
      "title": "Bilal Haddad · Final probation decision",
      "text": "Was asked to separate new prospects and existing customers in future briefs.",
      "caseId": "H58"
    },
    "H58-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H58-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Bilal Haddad · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "H58"
    },
    "H58-SCREEN-CULTURE-FEEDBACK": {
      "id": "H58-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Bilal Haddad · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "H58"
    },
    "H58-SCREEN-CULTURE-MISTAKES": {
      "id": "H58-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Bilal Haddad · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "H58"
    },
    "H58-SCREEN-CULTURE-RISKS": {
      "id": "H58-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Bilal Haddad · Raising risks early",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H58"
    },
    "H58-SHARED-SCREEN": {
      "id": "H58-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Bilal Haddad · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H58"
    },
    "H58-STAGE-MKT-AUDIENCE": {
      "id": "H58-STAGE-MKT-AUDIENCE",
      "kind": "Stage record",
      "title": "Bilal Haddad · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H58"
    },
    "H58-STAGE-MKT-DELIVERY": {
      "id": "H58-STAGE-MKT-DELIVERY",
      "kind": "Stage record",
      "title": "Bilal Haddad · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H58"
    },
    "H58-STAGE-ROLE": {
      "id": "H58-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Bilal Haddad · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H58"
    },
    "H58-WORK": {
      "id": "H58-WORK",
      "kind": "Working conditions",
      "title": "Bilal Haddad · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H58"
    },
    "H58-WORK-EVIDENCE-MKT-AUDIENCE": {
      "id": "H58-WORK-EVIDENCE-MKT-AUDIENCE",
      "kind": "Probation review",
      "title": "Bilal Haddad · Audience targeting",
      "text": "Was asked to separate new prospects and existing customers in future briefs.",
      "caseId": "H58"
    },
    "H58-WORK-EVIDENCE-MKT-DELIVERY": {
      "id": "H58-WORK-EVIDENCE-MKT-DELIVERY",
      "kind": "Probation review",
      "title": "Bilal Haddad · Campaign budget management",
      "text": "Two pilot campaigns kept spending after their agreed stop limits, including one after the manager reviewed how to pause it.",
      "caseId": "H58"
    },
    "H59-ASSESS-MKT-AUDIENCE": {
      "id": "H59-ASSESS-MKT-AUDIENCE",
      "kind": "Interview notes",
      "title": "Hana Lee · Audience targeting",
      "text": "Picked a segment but did not explain how she would exclude existing customers.",
      "caseId": "H59"
    },
    "H59-ASSESS-MKT-DELIVERY": {
      "id": "H59-ASSESS-MKT-DELIVERY",
      "kind": "Interview notes",
      "title": "Hana Lee · Campaign budget management",
      "text": "Allocated the budget across channels but did not say when to pause a campaign that was not working.",
      "caseId": "H59"
    },
    "H59-DECISION-CULTURE-COMMITMENTS": {
      "id": "H59-DECISION-CULTURE-COMMITMENTS",
      "kind": "Probation decision",
      "title": "Hana Lee · Follow-through",
      "text": "The manager recorded this as coaching only.",
      "caseId": "H59"
    },
    "H59-DECISION-MARKETING-1": {
      "id": "H59-DECISION-MARKETING-1",
      "kind": "Probation decision",
      "title": "Hana Lee · Probation decision",
      "text": "Verified the tags before comparing channels and paused one with no qualified sign-ups. The review noted this in the probation decision.",
      "caseId": "H59"
    },
    "H59-FINAL-REVIEW": {
      "id": "H59-FINAL-REVIEW",
      "kind": "Probation decision",
      "title": "Hana Lee · Final probation review",
      "text": "Strong pass. Verified the tags before comparing channels and paused one with no qualified sign-ups. The review noted this in the probation decision.",
      "caseId": "H59"
    },
    "H59-INTERVIEW": {
      "id": "H59-INTERVIEW",
      "kind": "Interview notes",
      "title": "Hana Lee · Role interview",
      "text": "Checked tracking and explained what evidence would justify more spend.",
      "caseId": "H59"
    },
    "H59-PROB-CULTURE-COMMITMENTS": {
      "id": "H59-PROB-CULTURE-COMMITMENTS",
      "kind": "Probation review",
      "title": "Hana Lee · Follow-through",
      "text": "Needed a reminder to tell colleagues when the campaign brief would be ready.",
      "caseId": "H59"
    },
    "H59-PROB-CULTURE-FEEDBACK": {
      "id": "H59-PROB-CULTURE-FEEDBACK",
      "kind": "Probation review",
      "title": "Hana Lee · Acting on feedback",
      "text": "Applied feedback to the next campaign report and checked with the reviewer that it resolved the issue.",
      "caseId": "H59"
    },
    "H59-PROB-CULTURE-MISTAKES": {
      "id": "H59-PROB-CULTURE-MISTAKES",
      "kind": "Probation review",
      "title": "Hana Lee · Correcting mistakes",
      "text": "Reported a broken tracking link, corrected the record and added a check to prevent a repeat.",
      "caseId": "H59"
    },
    "H59-PROB-CULTURE-RISKS": {
      "id": "H59-PROB-CULTURE-RISKS",
      "kind": "Probation review",
      "title": "Hana Lee · Raising risks early",
      "text": "Flagged broken campaign tracking early, explained what was at risk and asked for a decision.",
      "caseId": "H59"
    },
    "H59-PROB-MARKETING-1": {
      "id": "H59-PROB-MARKETING-1",
      "kind": "Probation review",
      "title": "Hana Lee · Measuring campaign performance",
      "text": "Verified the tags before comparing channels and paused one with no qualified sign-ups.",
      "caseId": "H59"
    },
    "H59-SCREEN-CULTURE-COMMITMENTS": {
      "id": "H59-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Hana Lee · Follow-through",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H59"
    },
    "H59-SCREEN-CULTURE-FEEDBACK": {
      "id": "H59-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Hana Lee · Acting on feedback",
      "text": "This behaviour was not assessed in the interview.",
      "caseId": "H59"
    },
    "H59-SCREEN-CULTURE-MISTAKES": {
      "id": "H59-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Hana Lee · Correcting mistakes",
      "text": "Waited for someone else to spot the error and did not follow up on the fix.",
      "caseId": "H59"
    },
    "H59-SCREEN-CULTURE-RISKS": {
      "id": "H59-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Hana Lee · Raising risks early",
      "text": "Mentioned the risk in a status update without saying who was affected or what needed deciding.",
      "caseId": "H59"
    },
    "H59-SHARED-SCREEN": {
      "id": "H59-SHARED-SCREEN",
      "kind": "Stage record",
      "title": "Hana Lee · Recruiter screen",
      "text": "Recruiter screen recorded.",
      "caseId": "H59"
    },
    "H59-STAGE-MKT-AUDIENCE": {
      "id": "H59-STAGE-MKT-AUDIENCE",
      "kind": "Stage record",
      "title": "Hana Lee · Work sample",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H59"
    },
    "H59-STAGE-MKT-DELIVERY": {
      "id": "H59-STAGE-MKT-DELIVERY",
      "kind": "Stage record",
      "title": "Hana Lee · Hiring manager interview",
      "text": "Attendance was recorded for this stage. Individual skill results are recorded separately.",
      "caseId": "H59"
    },
    "H59-STAGE-ROLE": {
      "id": "H59-STAGE-ROLE",
      "kind": "Stage record",
      "title": "Hana Lee · Role interview attendance",
      "text": "The candidate attended the scheduled role interview.",
      "caseId": "H59"
    },
    "H59-WORK": {
      "id": "H59-WORK",
      "kind": "Working conditions",
      "title": "Hana Lee · Working conditions",
      "text": "The standard tools and materials were available from the start.",
      "caseId": "H59"
    },
    "H59-WORK-EVIDENCE-MKT-AUDIENCE": {
      "id": "H59-WORK-EVIDENCE-MKT-AUDIENCE",
      "kind": "Probation review",
      "title": "Hana Lee · Audience targeting",
      "text": "Reviewed sign-up quality by audience before repeating the campaign.",
      "caseId": "H59"
    },
    "H59-WORK-EVIDENCE-MKT-DELIVERY": {
      "id": "H59-WORK-EVIDENCE-MKT-DELIVERY",
      "kind": "Probation review",
      "title": "Hana Lee · Campaign budget management",
      "text": "Kept expenditure under the cap and documented why one channel was paused.",
      "caseId": "H59"
    },
    "ROLE-ENGINEER-1": {
      "id": "ROLE-ENGINEER-1",
      "kind": "Role definition",
      "title": "Software Engineer · Responsibilities",
      "text": "Debug unfamiliar issues, verify changes before release, and communicate technical risks.",
      "caseId": null
    },
    "ROLE-MARKETING-1": {
      "id": "ROLE-MARKETING-1",
      "kind": "Role definition",
      "title": "Growth Marketing Specialist · Responsibilities",
      "text": "Choose campaign audiences, run campaigns within budget, and measure results against a baseline.",
      "caseId": null
    },
    "ROLE-PRODUCT": {
      "id": "ROLE-PRODUCT",
      "kind": "Role definition",
      "title": "Product Manager",
      "text": "Choose what to ship, define how to measure success, and agree trade-offs with stakeholders.",
      "caseId": null
    },
    "ROLE-SALES": {
      "id": "ROLE-SALES",
      "kind": "Role definition",
      "title": "Business Development Representative",
      "text": "Find and qualify prospects, write relevant outreach, and give the account executive enough context to pick up the conversation.",
      "caseId": null
    },
    "ROLE-SUPPORT": {
      "id": "ROLE-SUPPORT",
      "kind": "Role definition",
      "title": "Customer Support Specialist",
      "text": "Prioritise cases by urgency, apply policy using transaction records, and write clear customer replies with a next step.",
      "caseId": null
    },
    "ROLE-SUPPORT-2": {
      "id": "ROLE-SUPPORT-2",
      "kind": "Role definition",
      "title": "Customer Support Representative · Responsibilities",
      "text": "Prioritise cases by urgency, apply policy using transaction records, and write clear customer replies with a next step.",
      "caseId": null
    },
    "S09-SCREEN-CULTURE-COMMITMENTS": {
      "id": "S09-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Ellis Grant · Follow-through",
      "text": "Flagged a slipping deadline before it passed, agreed a new date and confirmed delivery.",
      "caseId": "S09"
    },
    "S09-SCREEN-CULTURE-FEEDBACK": {
      "id": "S09-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Ellis Grant · Acting on feedback",
      "text": "Changed the next draft, asked for targeted feedback and checked the result.",
      "caseId": "S09"
    },
    "S09-SCREEN-CULTURE-MISTAKES": {
      "id": "S09-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Ellis Grant · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "S09"
    },
    "S09-STAGE-SCREEN": {
      "id": "S09-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Ellis Grant · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "S09"
    },
    "S10-SCREEN-CULTURE-COMMITMENTS": {
      "id": "S10-SCREEN-CULTURE-COMMITMENTS",
      "kind": "Recruiter screen",
      "title": "Ari Patel · Follow-through",
      "text": "Replanned the work but only told the colleague after they asked. No rating was recorded.",
      "caseId": "S10"
    },
    "S10-SCREEN-CULTURE-FEEDBACK": {
      "id": "S10-SCREEN-CULTURE-FEEDBACK",
      "kind": "Recruiter screen",
      "title": "Ari Patel · Acting on feedback",
      "text": "Made a change but did not check whether it addressed the feedback.",
      "caseId": "S10"
    },
    "S10-SCREEN-CULTURE-MISTAKES": {
      "id": "S10-SCREEN-CULTURE-MISTAKES",
      "kind": "Recruiter screen",
      "title": "Ari Patel · Correcting mistakes",
      "text": "Reported the error promptly, fixed the impact and added a check to prevent a repeat.",
      "caseId": "S10"
    },
    "S10-SCREEN-CULTURE-RISKS": {
      "id": "S10-SCREEN-CULTURE-RISKS",
      "kind": "Recruiter screen",
      "title": "Ari Patel · Raising risks early",
      "text": "Raised a credible blocker with options before the deadline and asked who should make the call.",
      "caseId": "S10"
    },
    "S10-STAGE-SCREEN": {
      "id": "S10-STAGE-SCREEN",
      "kind": "Stage record",
      "title": "Ari Patel · Recruiter screen attendance",
      "text": "The candidate attended the designated recruiter screen.",
      "caseId": "S10"
    },
    "SC-CSR-REPLIES": {
      "id": "SC-CSR-REPLIES",
      "kind": "Scorecard",
      "title": "Customer Support Representative · Customer reply exercise",
      "text": "Explain the decision and next step in language a customer can act on.",
      "caseId": null
    },
    "SC-CULTURE-COMMITMENTS": {
      "id": "SC-CULTURE-COMMITMENTS",
      "kind": "Scorecard",
      "title": "Follow-through",
      "text": "Tell me about a commitment you made to a colleague that was at risk. What did you do, and how did they find out what happened?",
      "caseId": null
    },
    "SC-CULTURE-FEEDBACK": {
      "id": "SC-CULTURE-FEEDBACK",
      "kind": "Scorecard",
      "title": "Acting on feedback",
      "text": "Tell me about feedback that changed how you worked. What did you change, and how did you check if it helped?",
      "caseId": null
    },
    "SC-CULTURE-MISTAKES": {
      "id": "SC-CULTURE-MISTAKES",
      "kind": "Scorecard",
      "title": "Correcting mistakes",
      "text": "Tell me about a mistake you made that affected someone else. How did you put it right and prevent it happening again?",
      "caseId": null
    },
    "SC-CULTURE-RISKS": {
      "id": "SC-CULTURE-RISKS",
      "kind": "Scorecard",
      "title": "Raising risks early",
      "text": "Tell me about spotting a risk before others did. When did you raise it, and what decision did you ask for?",
      "caseId": null
    },
    "SC-ENG-EXPLAIN": {
      "id": "SC-ENG-EXPLAIN",
      "kind": "Scorecard",
      "title": "Software Engineer · Release risk discussion",
      "text": "Explain a release risk, its user impact, and when the team should stop or roll back.",
      "caseId": null
    },
    "SC-ENG-VERIFY": {
      "id": "SC-ENG-VERIFY",
      "kind": "Scorecard",
      "title": "Software Engineer · Code review and testing",
      "text": "Identify an edge case in a patch, then propose a test and a rollout check.",
      "caseId": null
    },
    "SC-ENGINEER-1": {
      "id": "SC-ENGINEER-1",
      "kind": "Scorecard",
      "title": "Software Engineer · Timed debugging exercise",
      "text": "Diagnose a bug in an unfamiliar service and explain a fix within 25 minutes, without access to the codebase or logs.",
      "caseId": null
    },
    "SC-MARKETING-1": {
      "id": "SC-MARKETING-1",
      "kind": "Scorecard",
      "title": "Growth Marketing Specialist · Campaign measurement exercise",
      "text": "Choose a success measure, check the tracking and explain how you would compare results with a baseline.",
      "caseId": null
    },
    "SC-MKT-AUDIENCE": {
      "id": "SC-MKT-AUDIENCE",
      "kind": "Scorecard",
      "title": "Growth Marketing Specialist · Campaign brief",
      "text": "Pick an audience from the brief, explain why it fits the campaign goal and say who to exclude.",
      "caseId": null
    },
    "SC-MKT-DELIVERY": {
      "id": "SC-MKT-DELIVERY",
      "kind": "Scorecard",
      "title": "Growth Marketing Specialist · Channel and budget discussion",
      "text": "Plan a small campaign across channels, set a spend limit and explain when to pause.",
      "caseId": null
    },
    "SC-PM-ALIGN": {
      "id": "SC-PM-ALIGN",
      "kind": "Scorecard",
      "title": "Product Manager · Stakeholder example",
      "text": "Describe a disagreement about scope and show how you reached and communicated a decision.",
      "caseId": null
    },
    "SC-PM-MEASURE": {
      "id": "SC-PM-MEASURE",
      "kind": "Scorecard",
      "title": "Product Manager · Launch measurement plan",
      "text": "Choose a success measure and a baseline; explain what could distort the result.",
      "caseId": null
    },
    "SC-PRODUCT-1": {
      "id": "SC-PRODUCT-1",
      "kind": "Scorecard",
      "title": "Product prioritisation · v1 · Release planning",
      "text": "Given three competing requests and time for one, pick what to ship, explain why, and name what can wait.",
      "caseId": null
    },
    "SC-SALES-1": {
      "id": "SC-SALES-1",
      "kind": "Scorecard",
      "title": "Lead generation · v1 · Prospecting",
      "text": "Build a qualified prospect list, tailor outreach and explain how to keep pipeline moving.",
      "caseId": null
    },
    "SC-SALES-2": {
      "id": "SC-SALES-2",
      "kind": "Scorecard",
      "title": "Business Development Representative · Lead qualification exercise",
      "text": "Assess buyer fit, need and timing in a mock discovery call. The interview does not score how the decision is documented for the handover.",
      "caseId": null
    },
    "SC-SDR-OUTREACH": {
      "id": "SC-SDR-OUTREACH",
      "kind": "Scorecard",
      "title": "Business Development Representative · Prospect and outreach exercise",
      "text": "Write a first message that connects an account’s situation to a reason to speak.",
      "caseId": null
    },
    "SC-SUPPORT-1": {
      "id": "SC-SUPPORT-1",
      "kind": "Scorecard",
      "title": "Prioritising and escalating support cases · v1 · Triage",
      "text": "Prioritize by impact and urgency and document the route for ambiguous escalations.",
      "caseId": null
    },
    "SC-SUPPORT-2": {
      "id": "SC-SUPPORT-2",
      "kind": "Scorecard",
      "title": "Customer Support Representative · Customer reply exercise",
      "text": "Use the supplied transfer policy and transaction record to decide what to tell a customer whose transfer failed. Explain which facts support your advice.",
      "caseId": null
    }
  }
};

export const demoImportSetup = {
  "roles": [
    {
      "id": "SALES",
      "version": "1",
      "name": "Business Development Representative",
      "skills": [
        {
          "id": "SALES-1",
          "name": "Lead generation",
          "expectation": "Find and prioritise companies that match the target customer.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "SALES-2",
          "name": "Lead qualification",
          "expectation": "Check whether the buyer is a good fit, has a real need and is ready to move forward.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "SDR-OUTREACH",
          "name": "Outbound outreach",
          "expectation": "Write a first message that gives the prospect a reason to reply.",
          "expected": true,
          "probationTarget": true
        }
      ]
    },
    {
      "id": "SUPPORT",
      "version": "1",
      "name": "Customer Support Representative",
      "skills": [
        {
          "id": "SUPPORT-1",
          "name": "Prioritising and escalating support cases",
          "expectation": "Decide what’s urgent and who should take escalated cases.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "SUPPORT-2",
          "name": "Applying support policies",
          "expectation": "Check what happened and apply the policy before advising the customer.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "CSR-REPLIES",
          "name": "Customer communication",
          "expectation": "Explain the decision and what happens next.",
          "expected": true,
          "probationTarget": true
        }
      ]
    },
    {
      "id": "PRODUCT",
      "version": "1",
      "name": "Product Manager",
      "skills": [
        {
          "id": "PRODUCT-1",
          "name": "Product prioritisation",
          "expectation": "Decide what to ship first and what can wait.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "PM-MEASURE",
          "name": "Defining product success metrics",
          "expectation": "Before launch, decide what to measure and what to compare it with.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "PM-ALIGN",
          "name": "Agreeing priorities with stakeholders",
          "expectation": "Get the people affected to agree what stays in scope and what waits.",
          "expected": true,
          "probationTarget": true
        }
      ]
    },
    {
      "id": "ENGINEER",
      "version": "1",
      "name": "Software Engineer",
      "skills": [
        {
          "id": "ENGINEER-1",
          "name": "Debugging issues",
          "expectation": "Find the cause of a bug and explain how to fix it.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "ENG-VERIFY",
          "name": "Testing software changes",
          "expectation": "Check for problems a change could introduce before it goes live.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "ENG-EXPLAIN",
          "name": "Communicating release risks",
          "expectation": "Explain who could be affected and when to pause or undo a release.",
          "expected": true,
          "probationTarget": true
        }
      ]
    },
    {
      "id": "MARKETING",
      "version": "1",
      "name": "Growth Marketing Specialist",
      "skills": [
        {
          "id": "MARKETING-1",
          "name": "Measuring campaign performance",
          "expectation": "Compare results with the campaign goal and starting point.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "MKT-AUDIENCE",
          "name": "Audience targeting",
          "expectation": "Choose who to reach based on the campaign goal.",
          "expected": true,
          "probationTarget": true
        },
        {
          "id": "MKT-DELIVERY",
          "name": "Campaign budget management",
          "expectation": "Allocate spend across channels and decide when to pause.",
          "expected": true,
          "probationTarget": true
        }
      ]
    }
  ],
  "scorecards": [
    {
      "id": "DEMO-SALES-V1",
      "name": "Business Development Representative",
      "roleId": "SALES",
      "roleVersion": "1",
      "complete": true,
      "questions": [
        {
          "id": "Q-SALES-1",
          "skillId": "SALES-1",
          "stage": "Role interview",
          "text": "Build a qualified prospect list, tailor outreach and explain how to keep pipeline moving."
        },
        {
          "id": "Q-SALES-2",
          "skillId": "SALES-2",
          "stage": "Role interview",
          "text": "Assess buyer fit, need and timing in a mock discovery call. The interview does not score how the decision is documented for the handover."
        },
        {
          "id": "Q-SDR-OUTREACH",
          "skillId": "SDR-OUTREACH",
          "stage": "Role interview",
          "text": "Write a first message that connects an account’s situation to a reason to speak."
        }
      ]
    },
    {
      "id": "DEMO-SUPPORT-V1",
      "name": "Support",
      "roleId": "SUPPORT",
      "roleVersion": "1",
      "complete": true,
      "questions": [
        {
          "id": "Q-SUPPORT-1",
          "skillId": "SUPPORT-1",
          "stage": "Role interview",
          "text": "Prioritize by impact and urgency and document the route for ambiguous escalations."
        },
        {
          "id": "Q-SUPPORT-2",
          "skillId": "SUPPORT-2",
          "stage": "Role interview",
          "text": "Use the supplied transfer policy and transaction record to decide what to tell a customer whose transfer failed. Explain which facts support your advice."
        },
        {
          "id": "Q-CSR-REPLIES",
          "skillId": "CSR-REPLIES",
          "stage": "Role interview",
          "text": "Explain the decision and next step in language a customer can act on."
        }
      ]
    },
    {
      "id": "DEMO-PRODUCT-V1",
      "name": "Product",
      "roleId": "PRODUCT",
      "roleVersion": "1",
      "complete": true,
      "questions": [
        {
          "id": "Q-PRODUCT-1",
          "skillId": "PRODUCT-1",
          "stage": "Role interview",
          "text": "Given three competing requests and time for one, pick what to ship, explain why, and name what can wait."
        },
        {
          "id": "Q-PM-MEASURE",
          "skillId": "PM-MEASURE",
          "stage": "Work sample",
          "text": "Choose a success measure and a baseline; explain what could distort the result."
        },
        {
          "id": "Q-PM-ALIGN",
          "skillId": "PM-ALIGN",
          "stage": "Hiring manager interview",
          "text": "Describe a disagreement about scope and show how you reached and communicated a decision."
        }
      ]
    },
    {
      "id": "DEMO-ENGINEER-V1",
      "name": "Engineering",
      "roleId": "ENGINEER",
      "roleVersion": "1",
      "complete": true,
      "questions": [
        {
          "id": "Q-ENGINEER-1",
          "skillId": "ENGINEER-1",
          "stage": "Role interview",
          "text": "Diagnose a bug in an unfamiliar service and explain a fix within 25 minutes, without access to the codebase or logs."
        },
        {
          "id": "Q-ENG-VERIFY",
          "skillId": "ENG-VERIFY",
          "stage": "Work sample",
          "text": "Identify an edge case in a patch, then propose a test and a rollout check."
        },
        {
          "id": "Q-ENG-EXPLAIN",
          "skillId": "ENG-EXPLAIN",
          "stage": "Hiring manager interview",
          "text": "Explain a release risk, its user impact, and when the team should stop or roll back."
        }
      ]
    },
    {
      "id": "DEMO-MARKETING-V1",
      "name": "Growth Marketing",
      "roleId": "MARKETING",
      "roleVersion": "1",
      "complete": true,
      "questions": [
        {
          "id": "Q-MARKETING-1",
          "skillId": "MARKETING-1",
          "stage": "Role interview",
          "text": "Choose a success measure, check the tracking and explain how you would compare results with a baseline."
        },
        {
          "id": "Q-MKT-AUDIENCE",
          "skillId": "MKT-AUDIENCE",
          "stage": "Work sample",
          "text": "Pick an audience from the brief, explain why it fits the campaign goal and say who to exclude."
        },
        {
          "id": "Q-MKT-DELIVERY",
          "skillId": "MKT-DELIVERY",
          "stage": "Hiring manager interview",
          "text": "Plan a small campaign across channels, set a spend limit and explain when to pause."
        }
      ]
    }
  ],
  "behaviourScorecards": [
    {
      "id": "DEMO-CORE-V1",
      "mode": "subset",
      "behaviours": [
        {
          "id": "CULTURE-COMMITMENTS",
          "name": "Follow-through",
          "expectation": "Stay accountable until the work is done or someone else has clearly taken it on. Keep the people affected informed.",
          "questionId": "Q-CULTURE-COMMITMENTS",
          "stage": "Recruiter screen",
          "question": "Tell me about a commitment you made to a colleague that was at risk. What did you do, and how did they find out what happened?"
        },
        {
          "id": "CULTURE-RISKS",
          "name": "Raising risks early",
          "expectation": "Raise a credible risk early enough for others to decide what to do.",
          "questionId": "Q-CULTURE-RISKS",
          "stage": "Recruiter screen",
          "question": "Tell me about spotting a risk before others did. When did you raise it, and what decision did you ask for?"
        },
        {
          "id": "CULTURE-MISTAKES",
          "name": "Correcting mistakes",
          "expectation": "Acknowledge mistakes, limit the impact and prevent a repeat.",
          "questionId": "Q-CULTURE-MISTAKES",
          "stage": "Recruiter screen",
          "question": "Tell me about a mistake you made that affected someone else. How did you put it right and prevent it happening again?"
        },
        {
          "id": "CULTURE-FEEDBACK",
          "name": "Acting on feedback",
          "expectation": "Make a specific change after feedback and check whether it helped.",
          "questionId": "Q-CULTURE-FEEDBACK",
          "stage": "Recruiter screen",
          "question": "Tell me about feedback that changed how you worked. What did you change, and how did you check if it helped?"
        }
      ]
    }
  ]
};
