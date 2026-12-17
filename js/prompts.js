/* EvolveBA AI prompt library (UK edition). Source: "AI prompt library for business analysts (UK)".
   Each section: [title, intro, [[id, title, use-when, prompt], ...]] */
window.PROMPT_CONTEXT = `I am a business analyst working on the following initiative. Please use this context for everything I ask in this conversation.

Organisation: [type of organisation, sector, approximate size]
Initiative: [one or two sentences on what the change or project is]
Business problem or opportunity: [what is driving this work]
Key stakeholders: [roles, not names]
Constraints: [budget, deadlines, regulation, technology, policy]
My role and stage: [e.g. BA in discovery phase, agile delivery team, Scrum]
Standards I follow: [e.g. BABOK v3, BCS practices, MoSCoW, Gherkin]

Working rules:
- Use UK English.
- If information is missing, ask me up to 3 clarifying questions before answering.
- Clearly label anything that is an assumption rather than a fact I have given you.
- Do not invent statistics, regulations or sources.`;

window.PROMPT_FOLLOWUP = `Before I use your answer: list every assumption you made, anything you are unsure about, and the 3 questions I should ask a human expert to validate it.`;

window.PROMPTS = [
['Discovery and problem framing', 'Use these before anyone talks about solutions. They help you find the real problem behind the request.', [
['1.1', 'Sharpen the problem statement', 'you’ve been handed a vague request such as “we need a new system”.',
`Act as a senior business analyst. Here is the request I have received from the business:

[paste the request, email or brief]

1. Rewrite it as a clear problem statement using the format: "The problem of [X] affects [who], the impact of which is [Y]. A successful solution would [Z]."
2. Separate what is a genuine problem from what is a pre-decided solution.
3. List the assumptions hidden in the request.
4. Give me 5 questions I should ask the sponsor to confirm the real problem.`],
['1.2', 'Challenge the brief with root-cause questioning', 'you suspect the stated problem is a symptom.',
`The stated problem is: [problem].
Using the 5 Whys technique, generate three different plausible chains of "why" that could sit behind this problem. For each chain:
- show each "why" step
- name the likely root cause
- tell me what evidence I would need to confirm or rule it out
End with which chain you would investigate first and why.`],
['1.3', 'Build a discovery question bank', 'preparing for your first conversations on a new initiative.',
`Create a discovery question bank for this initiative. Group the questions under: business goals, current process, pain points, people and skills, data, technology, regulation and risk, and measures of success.
For each group, give 5 open questions. Mark the 2 most important in each group with (priority).
Avoid leading questions and questions that assume a solution.`],
['1.4', 'Run a structured context scan', 'you need to understand the wider environment quickly.',
`Carry out a PESTLE and SWOT analysis for this initiative based only on the context I have given and the notes below.

[paste any notes, strategy extracts or background]

Present each as a table. For every point, mark it as "From my input" or "Assumption to verify". Then list the 3 factors that most affect the success of the initiative and explain why.`],
['1.5', 'Define scope boundaries', 'scope is fuzzy or keeps creeping.',
`Based on the problem statement below, draft a scope definition.

[paste problem statement]

Include:
1. In scope (processes, teams, systems, locations)
2. Out of scope, with a one-line reason for each
3. Items that are unclear and need a decision, with who should decide
4. A text description of a context diagram: the system or process at the centre, each external entity, and the information flowing in and out`]
]],
['Stakeholder analysis and engagement', 'AI can’t build relationships for you, but it can help you prepare for them. Use roles rather than names when describing people.', [
['2.1', 'Identify missing stakeholders', 'you have a first stakeholder list and want to check for gaps.',
`Here is my current stakeholder list for this initiative:
[list roles]

1. Suggest stakeholder groups I may have missed. Think about upstream and downstream teams, regulators, customers, suppliers, support teams and people who will lose something because of this change.
2. For each suggestion, explain why they matter and the risk of leaving them out.`],
['2.2', 'Build a power/interest analysis', 'planning how to engage each stakeholder.',
`For each stakeholder below, estimate their power (high/low) and interest (high/low) based on the context and my notes. Then put them into the four quadrants: manage closely, keep satisfied, keep informed, monitor.

[stakeholder roles plus any notes on attitude or influence]

Present as a table with columns: stakeholder, power, interest, quadrant, likely concerns, recommended engagement approach, frequency. Flag any placement that is a guess.`],
['2.3', 'Plan for a resistant stakeholder', 'someone is blocking, sceptical or disengaged.',
`A key stakeholder, [role], is resistant to this change. What I have observed: [behaviours, comments].

1. Give me 4 possible underlying reasons for their resistance (e.g. loss of control, workload, past failures, fear of job change).
2. For each, suggest a question I could ask to test that reason without making them defensive.
3. Suggest an approach for my next conversation with them, including how to open it.`],
['2.4', 'Draft a RACI matrix', 'decision rights and responsibilities are unclear.',
`Create a RACI matrix for the following activities and roles.
Activities: [list, e.g. approve requirements, sign off UAT, own data migration]
Roles: [list]

Rules: exactly one Accountable per activity; flag any activity with no Responsible, or where too many people are Consulted. After the table, list the decisions I need to confirm with the sponsor.`],
['2.5', 'Tailor a message to different stakeholders', 'the same update needs to land with different audiences.',
`Here is an update on the initiative:
[paste update]

Rewrite it three ways:
1. For the executive sponsor: 5 lines maximum, focused on outcomes, risks and decisions needed.
2. For operational team leads: what changes for their teams and when.
3. For the delivery team: detail, dependencies and next actions.
Keep every version factually identical.`]
]],
['Elicitation: interviews, workshops and documents', 'AI is strongest before and after elicitation: preparing, then making sense of what you heard. The conversation itself stays human.', [
['3.1', 'Prepare an interview guide', 'you have a one-to-one with a stakeholder.',
`I am interviewing a [role] about [topic]. The interview is [length] minutes. My objectives are: [objectives].

Create an interview guide with:
- a short opening that explains purpose and how notes will be used
- questions in a logical flow, from broad to specific
- follow-up probes for each main question
- 2 questions that uncover workarounds and unofficial processes
- a closing that confirms next steps
Mark which questions to drop if time runs short.`],
['3.2', 'Design a requirements workshop', 'you need to bring a group together to agree requirements or a process.',
`Design a [length] workshop with [number] participants from [roles]. Goal: [desired outcome].

Provide:
1. An agenda with timings
2. A facilitation technique for each section (e.g. brainstorming, affinity mapping, dot voting, MoSCoW)
3. Materials and pre-work needed
4. How to handle a dominant voice and how to bring in quiet participants
5. The outputs I should leave the room with`],
['3.3', 'Turn raw notes into structured findings', 'you have messy notes or a transcript after a session.',
`Below are my raw notes from a [interview/workshop] with [roles].

[paste notes or transcript]

Organise them into:
1. Key themes, with supporting points
2. Pain points (with who raised them and how often)
3. Candidate requirements, written as "The [user/system] needs to..."
4. Business rules mentioned
5. Contradictions or conflicting views
6. Open questions and gaps to follow up
Only use what is in the notes. Do not add requirements that were not discussed.`],
['3.4', 'Extract requirements from existing documents', 'analysing policies, procedures, contracts or legacy specs.',
`Analyse the document below and extract anything relevant to [initiative].

[paste or attach document]

Present as a table with columns: ID, extract (quoted briefly), type (business rule / requirement / constraint / definition), source section, notes. Then list terms that need a glossary definition and any statements that look outdated or contradictory.`],
['3.5', 'Write a follow-up summary for participants', 'confirming understanding after a session.',
`Using the structured findings above, write a short follow-up email to participants. Include: thank you, a summary of what I heard (bullets), decisions made, open questions with owners, and next steps with dates as [DATE] placeholders. Ask them to correct anything I have misunderstood by [DATE]. Friendly, professional tone, under 250 words.`]
]],
['Requirements, user stories and acceptance criteria', 'Use AI to draft and stress-test requirements. Stakeholders still validate them.', [
['4.1', 'Turn needs into well-formed requirements', 'you have candidate requirements that need tidying.',
`Rewrite the candidate requirements below so each one is clear, atomic, testable and solution-neutral.

[paste candidate requirements]

For each, give: ID, requirement, type (business / stakeholder / functional / non-functional / transition), rationale, source, and a suggested MoSCoW priority marked as "to confirm". Split any requirement that contains more than one need. Flag vague words such as "fast", "easy" or "user-friendly" and suggest measurable alternatives.`],
['4.2', 'Write user stories with acceptance criteria', 'working in an agile team.',
`Write user stories for the following requirement or feature:
[paste requirement]

For each story:
- Use the format "As a [role], I want [goal], so that [benefit]"
- Check it against INVEST and note any criterion it fails
- Write 3 to 6 acceptance criteria in Gherkin (Given / When / Then), including at least one unhappy path
- Suggest how to split it if it is too large for one sprint`],
['4.3', 'Uncover non-functional requirements', 'the team has focused only on features.',
`For this initiative, generate questions to elicit non-functional requirements under: performance, availability, security, privacy and UK GDPR, accessibility (WCAG 2.2), usability, scalability, auditability, data retention, and support.
For each category, give 2 questions and an example of a measurable requirement I could adapt.`],
['4.4', 'Find edge cases and exceptions', 'a story or process looks too simple.',
`Here is a user story or process step:
[paste]

List edge cases, exceptions and error scenarios the team may not have considered. Group them by: invalid or missing data, timing and concurrency, permissions, integrations failing, volume, and unusual but legitimate user behaviour. For each, suggest the question to ask the product owner.`],
['4.5', 'Check a requirements set for quality', 'before sign-off or backlog refinement.',
`Review the requirements below as a critical QA reviewer.

[paste requirements]

Identify:
1. Ambiguous or untestable statements
2. Duplicates and overlaps
3. Conflicts between requirements
4. Gaps (likely needs not covered)
5. Requirements that describe a solution rather than a need
Give a table with requirement ID, issue, severity (high/medium/low), and suggested rewrite.`],
['4.6', 'Build a traceability matrix', 'you need to show every requirement links to an objective and a test.',
`Create a requirements traceability matrix from the inputs below.
Business objectives: [list with IDs]
Requirements: [list with IDs]
Test cases or stories: [list with IDs, if available]

Show which requirements support which objectives and which tests cover them. Highlight orphan requirements (no objective), objectives with no requirements, and requirements with no test.`]
]],
['Process analysis and improvement', 'AI can turn a verbal description into a structured process quickly. Always walk the result through with the people who do the work.', [
['5.1', 'Structure an as-is process', 'you have a narrative description of how work gets done.',
`Below is a description of the current process for [process name].

[paste description or notes]

Convert it into:
1. A numbered step list with: step, actor/role, system used, input, output, and decision points
2. A swimlane layout described as text (lanes and the steps in each)
3. Mermaid flowchart code I can paste into a diagram tool
4. Gaps where the description is unclear and I need to ask questions`],
['5.2', 'Find waste and bottlenecks', 'looking for improvement opportunities.',
`Analyse the as-is process above using Lean principles. Identify the 8 wastes (DOWNTIME: defects, overproduction, waiting, non-utilised talent, transport, inventory, motion, extra processing) where they appear.
Also identify handoffs, manual rekeying, approval delays and likely bottlenecks. Present as a table: step, issue, waste type, likely impact, and the evidence I should collect to confirm it.`],
['5.3', 'Design a to-be process', 'moving from problems to a future state.',
`Propose a to-be process that addresses the issues identified. Objectives: [e.g. reduce cycle time, remove manual steps, improve compliance].

Provide:
1. The to-be step list in the same format as the as-is
2. A comparison table: what changes, why, and the expected benefit
3. Which changes need technology and which need only process or policy change
4. Risks and impacts on roles, skills and controls`],
['5.4', 'Run a gap analysis', 'comparing current state with the target state.',
`Compare the current state and target state below across people, process, technology, data and governance.
Current: [paste]
Target: [paste]

Give a table: area, current state, target state, gap, action needed to close it, and dependency. End with the 3 gaps that would cause the most harm if ignored.`],
['5.5', 'Write a standard operating procedure', 'a new or changed process needs documenting for users.',
`Write a standard operating procedure for the to-be process for [audience]. Include purpose, scope, roles, prerequisites, numbered steps in plain English, exceptions and what to do, and controls. Reading age around 12. Use UK English.`]
]],
['Data and root cause analysis', 'Many AI tools can now analyse uploaded spreadsheets. Remove or anonymise personal data first, and check any calculations that matter.', [
['6.1', 'Make sense of a dataset', 'you’ve been given a spreadsheet or export and need quick insight.',
`I have attached [describe dataset: what it contains, period covered, number of rows].
My question is: [business question].

1. Describe the data structure and any quality issues (missing values, duplicates, outliers, inconsistent formats).
2. Answer my question with the relevant figures, and show how you calculated them.
3. Suggest 3 charts that would best communicate the findings, and why.
4. Tell me what the data cannot tell me and what extra data would help.`],
['6.2', 'Build a fishbone (Ishikawa) analysis', 'a problem has many possible causes.',
`Problem (the effect): [problem].
Build a fishbone analysis using the categories: people, process, technology, data, environment and policy.
For each category, list plausible causes based on my context and notes: [paste notes].
Mark each cause as "evidence exists" or "hypothesis". Recommend which 3 causes to investigate first and how.`],
['6.3', 'Draft a data dictionary', 'defining data for a new system, report or migration.',
`Create a data dictionary for the following entities and fields:
[list entities and fields, or paste sample data]

Columns: entity, field name, business definition, data type, format, mandatory (Y/N), valid values or rules, source system, owner, sensitivity (e.g. personal data, special category). Flag fields whose definition I need to confirm with the business.`],
['6.4', 'Define KPIs and success measures', 'agreeing how the benefits of the change will be measured.',
`For the objectives below, suggest SMART KPIs.
[objectives]

For each KPI give: definition, formula, data source, baseline needed, target (as a placeholder), reporting frequency, owner, and one leading indicator. Warn me about any KPI that could drive the wrong behaviour.`]
]],
['Options, business case and solution evaluation', 'These prompts help you widen the options and test the case. Real costs and benefits must come from your organisation, not the AI.', [
['7.1', 'Generate a broad set of options', 'the team has jumped to one solution.',
`For the problem below, generate at least 6 genuinely different options, including: do nothing, do minimum, a process or policy change only, buy an off-the-shelf product, configure existing systems, and build bespoke.

[problem statement and key requirements]

For each option, give a short description, main benefits, main drawbacks, rough relative cost and effort (low/medium/high), and key risks.`],
['7.2', 'Score options with weighted criteria', 'you need a transparent, defensible comparison.',
`Create a weighted scoring matrix for the options above.
Criteria and weights: [e.g. strategic fit 25%, cost 20%, time to deliver 15%, risk 15%, user impact 15%, scalability 10%]

Score each option 1 to 5 against each criterion, with a one-line justification per score. Calculate weighted totals and show the working. Then tell me how the ranking changes if [criterion] doubles in weight.`],
['7.3', 'Structure a business case', 'writing a business case or investment paper.',
`Draft a business case outline for the recommended option using the five-case model (strategic, economic, commercial, financial, management).
For each section, write the headings, the key questions it must answer, and the evidence I need to gather. Use [PLACEHOLDER] for all figures. Do not invent costs, benefits or numbers.`],
['7.4', 'Build a risk and assumption log', 'starting or reviewing an initiative.',
`From everything discussed in this conversation, create:
1. A risk log: ID, risk ("There is a risk that... caused by... resulting in..."), likelihood, impact, owner (role), mitigation
2. An assumptions log: assumption, why it matters, how to validate it, by when
3. A dependencies list
Rank the top 5 risks and explain your reasoning.`],
['7.5', 'Evaluate a solution after go-live', 'checking whether the change delivered its value.',
`The solution went live on [date]. The expected benefits were: [list]. Here is what we have measured and heard since: [data and feedback].

Assess: which benefits are being realised, partly realised or not realised; likely reasons; unintended consequences; and recommendations to improve value. Separate conclusions supported by the data from those that need more evidence.`]
]],
['Critical challenge and quality assurance', 'This is where AI adds the most to good analysis. Use it as a sparring partner that pushes back, not as a tool that agrees with you.', [
['8.1', 'Play devil’s advocate', 'you’re about to present a recommendation.',
`Here is my analysis and recommendation:
[paste]

Act as a sceptical senior stakeholder who disagrees with it. Give me the 7 hardest challenges you would raise, ranked by how damaging they are. For each, suggest how I could strengthen my analysis or response. Be direct; do not soften your critique.`],
['8.2', 'Expose your assumptions and biases', 'you’ve been close to the work for a while.',
`Review my analysis below for hidden assumptions and cognitive biases (e.g. confirmation bias, anchoring, sunk cost, availability, groupthink).

[paste analysis]

For each one, quote where it appears, explain the bias, and suggest a question or test to check it.`],
['8.3', 'Simulate stakeholder perspectives', 'preparing for a review or steering group.',
`Review this proposal from the perspective of each of these roles: [e.g. finance director, frontline team leader, IT security, customer, data protection officer].

[paste proposal]

For each role, give their likely first reaction, top 3 concerns, and the question they are most likely to ask. Then tell me which perspective my proposal handles worst.`],
['8.4', 'Run a pre-mortem', 'before a project or change commits significant resource.',
`Imagine it is [12 months] from now and this initiative has failed badly. Write the 8 most likely reasons it failed, covering people, process, technology, data, adoption and governance. For each, give an early warning sign I could monitor now and a preventive action.`],
['8.5', 'Peer-review a BA deliverable', 'you want a second opinion before sharing a document.',
`Review the attached [BRD / process map / user stories / business case] as an experienced BA reviewer. Assess it for: clarity, completeness, consistency, traceability to objectives, appropriate level of detail for [audience], and structure.
Give a short overall assessment, then a table of specific issues with location, issue, severity and suggested fix. Finish with the 3 changes that would most improve it.`]
]],
['Communication and presentation', 'Good analysis is wasted if it doesn’t land. These prompts help you shape the message for the audience.', [
['9.1', 'Write an executive summary', 'senior people need the headline in a minute.',
`Write an executive summary of the analysis below for [audience]. Use the structure: situation, complication, recommendation, decision needed. Maximum 200 words. Lead with the recommendation. Avoid jargon and acronyms.

[paste analysis]`],
['9.2', 'Turn analysis into a slide storyline', 'preparing a presentation for a steering group or showcase.',
`Turn my analysis into a storyline for a [number]-slide presentation to [audience]. For each slide, give: an action title (a full sentence stating the key message), 3 supporting points, and the visual that would work best (chart type, diagram or table). The titles alone should tell the whole story.`],
['9.3', 'Explain a technical concept to a business audience', 'bridging between technical and business teams.',
`Explain [technical concept, e.g. API integration, data migration, technical debt] to [audience] in plain English. Use one everyday analogy, explain why it matters to this initiative, and state what decision or action, if any, they need to take. Under 150 words.`],
['9.4', 'Prepare for tough questions', 'before a meeting where your work will be scrutinised.',
`I am presenting [topic] to [audience] on [date]. Here is my material:
[paste or summarise]

List the 10 questions I am most likely to be asked, including awkward ones. For each, suggest a concise, honest answer in 2 or 3 sentences, and tell me where I need more evidence before the meeting.`]
]]
];
