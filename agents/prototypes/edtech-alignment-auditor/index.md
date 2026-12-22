# An EdTech Alignment Auditor: Is the App Actually Teaching?

[Source on Capability Matters](https://capabilitymatters.org/prototypes/edtech-alignment-auditor/)

Problems → Prototypes · LXD

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-7161) 

## What is this resource?

A local heuristic check of alignment among a learning goal, assessment and proposed AI role. Its interpretation is provisional.

## How should I use it?

1. Enter an observable goal, assessment, learner context and AI role, including the independent evidence that will remain.
2. Audit the alignment, read missing-evidence warnings, and change the assessment or delegation plan before comparing the result.

## How does this connect to LENS and learning engineering?

Constructive alignment connects intended performance with opportunities to practice and demonstrate it. LENS adds the system conditions: an AI-produced artifact may meet the task requirement while concealing whether the learner can do the work.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Students can be highly fluent with devices and learning apps while the activity itself remains weakly connected to the intended lesson. Schools often evaluate tools by engagement, usability, or vendor claims rather than by the learner actions and evidence the tool produces.

Status **Runnable thin-slice prototype** 

This page is a teaching prototype, not a validated product. Its local interaction is intentionally inspectable so the design assumption stays visible.

Consider the human, the science and the system

Human

Whose purpose does this serve, and how can affected people shape, question or decline it?

Science

Which learning assumption is being tested? What result would change your explanation or next design?

System

Who operates, supports and recovers the intervention, and under what conditions can it work?

[Explore the three foundations →](https://capabilitymatters.org/approach/#foundations)

**Before you explore**

Explain how a design could help people select and configure technology that elicits the intended learner thinking, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/edtech-alignment-auditor/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Learning objective Digital activity What evidence will the learner produce? Who performs the reasoning in this activity? Is a learner-produced explanation or direct performance artifact collected? 

Confirm the actual task and collected evidence, not just words in the description. Watching a teacher explain is not learner reasoning. Completion without a learner response is not a reasoning artifact. Any text edit resets both confirmations.

Inspect the heuristic

This thin slice uses verb cues for a provisional mapping: passive, active, constructive, or interactive. Keywords cannot resolve who performs an action or whether a description denies that evidence exists. Your actor and artifact confirmations therefore gate the interpretation. Confirmations are self-reports, not validation of learning or evidence quality. The comparison and teacher override matter more than the classifier.

Why this design? 

The design makes the learner action—not the technology—the unit of analysis. It distinguishes passive, active, constructive, and interactive engagement and asks whether feedback is connected to the learning goal.

What are we testing? 

Making the intended cognitive work and the actual learner action visible side by side will help educators detect seductive-but-misaligned technology use before implementation.

What would change our minds? 

Teachers agree with the audit but make no different lesson decisions, or the tool systematically mistakes surface verbs and app features for the actual cognitive work learners perform.

What should we instrument? 

Track teacher agreement with the mapping, override reasons, lesson revisions, quality of learner evidence, and downstream performance. Treat the automated classification as a prompt for judgment, not a score.

Critical review of this working prototype

**Strongest assumption:** Side-by-side objective, activity, and evidence descriptions help educators notice mismatches.

**Likely failure:** Keywords can mistake a teacher explanation for learner reasoning and treat explicitly absent written responses as reasoning evidence. Users can also confirm a learner artifact without inspecting it.

**Test that could change the design:** Compare this confirmed audit with a three-column paper review on unfamiliar lessons containing teacher demonstrations, absent learner responses and genuine independent explanations. Have blinded reviewers inspect the actual artifacts and revised tasks; reject the added controls if they only increase agreement with labels.

**Non-AI comparison:** A three-column lesson-review worksheet reviewed by another teacher.

**Evidence to collect:** Record teacher disagreement, lesson changes, learner products, and performance on a new task; classifier agreement alone is insufficient.

**Human control and access:** Actor and artifact confirmations are self-reports, not validated evidence. Keep unknown available and warn on uncertainty; do not infer learner reasoning from teacher/tool explanations. Native labeled controls support keyboard use. No learner text is sent remotely or interpreted as HTML.

### Changes made during review

- Repair the script syntax error that prevented the app from running.
- Require all inputs and hide stale results after edits.
- Flag unclear evidence and accuracy-only evidence for reasoning objectives.
- Replace reading-specific redesign advice with task-neutral guidance.
- Add explicit reasoning-actor and learner-artifact confirmations, both defaulting to unknown; unknown, supplied reasoning and absent artifacts override reassuring keyword matches with warnings.
- Reset both confirmations and clear the old override after any source-text edit; confirmation changes invalidate displayed results.
- Replace the Evidence actually proves heading with a cues-and-confirmation label; keep no mismatch explicitly provisional and identify confirmations as self-reports.
- Next smallest test: ask educators to verify these confirmations against actual learner task/output samples before expanding the classifier.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create an AI-assisted alignment auditor that takes a learning objective, lesson plan, and description or capture of a digital activity, then maps the activity to the cognitive work learners are actually asked to do. It suggests a stronger task or teacher prompt when alignment is weak.

### Representative use case

A literacy app asks learners to tap vocabulary definitions. The auditor identifies that the lesson target is inferential reading and proposes a short evidence-based explanation task before the app is used.

### Questions worth carrying forward

- Can the auditor reliably distinguish engaging activity from useful cognitive work?
- How should teacher judgment override automated mappings?
- Does using the auditor improve lesson-level evidence of learning?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Chi, M. T. H., & Wylie, R. The ICAP Framework: Linking Cognitive Engagement to Active Learning Outcomes.](https://doi.org/10.1080/00461520.2014.965823) (2014)  
Designing learner actions rather than optimizing superficial engagement.
- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [CAST. Universal Design for Learning Guidelines, Version 3.0.](https://udlguidelines.cast.org/) (2024)  
Accessibility, learner agency, multiple representations, and barrier-aware design.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to select and configure technology that elicits the intended learner thinking, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: teacher, learners, lesson objective, digital tool, AI auditor, curriculum, and classroom workflow. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: objective-task alignment, quality of learner evidence, teacher decision quality, student performance, and tool abandonment. A key disconfirming signal is: teachers produce better-looking lesson plans but learner actions and outcomes remain unchanged.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
