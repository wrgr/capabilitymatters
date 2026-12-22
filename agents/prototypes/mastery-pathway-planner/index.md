# Mastery Pathways for Mixed-Readiness Classrooms

[Source on Capability Matters](https://capabilitymatters.org/prototypes/mastery-pathway-planner/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-4481) 

## What is this resource?

A fixed fraction-learning pathway based on teacher-entered observations, transparent rules and reasoned overrides. It does not diagnose a learner or certify mastery.

## How should I use it?

1. Record prerequisite, explanation and transfer observations for adding fractions. Keep unobserved evidence distinct from observed difficulty.
2. Describe the work and support provided, then plan next evidence and practice. Try a teacher override with a reason and inspect the changed route.

## How does this connect to LENS and learning engineering?

Mastery decisions need evidence of independent performance and suitable support. LENS links learning progression to accessible task opportunities; a missing observation or an inaccessible written task must not become a judgment of incapacity.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

A single classroom can contain wide variation in prior knowledge and pace, while teachers have limited time to diagnose every learner and create individualized practice. AI personalization can help, but only if it is tied to clear mastery evidence rather than opaque engagement scores.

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

Explain how a design could help people reach and demonstrate mastery from different starting points, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/mastery-pathway-planner/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

## One target: adding fractions with unlike denominators

Use a drawing of 2/3 = 4/6, an explanation of 1/2 + 1/3, and a new-context task to inform judgments. Start unobserved when evidence is missing. Do not enter learner names.

A fixed fraction-learning pathway using teacher-entered judgments. The rules show their reasoning, keep missing evidence separate from observed difficulty, and allow a reasoned teacher override. This tool does not diagnose learners or certify mastery.

Configure your draft Prerequisite: represents equivalent fractions using the same whole Explanation: justifies common units when adding unlike denominators Transfer: independently solves and justifies a new-context problem Observed work and support given (required for any observed judgment; omit names) Teacher decision Reason for override (required when overriding) 

Why this design? 

Personalization should adapt support while holding the capability target and evidence standard stable. Feedback, metacognitive monitoring, and opportunities to transfer learning matter more than merely accelerating task completion.

What are we testing? 

Transparent evidence-based routes help teachers adapt support while keeping the mastery standard stable.

What would change our minds? 

Routes track missing data or task speed rather than conceptual learning, or reduce access to transfer work.

What should we instrument? 

Review independent explanation, new-context performance, delayed retention, teacher override reasons, and opportunity to attempt transfer. No telemetry is collected.

Critical review of this working prototype

**Strongest assumption:** Teacher-entered evidence and visible routing help adapt fraction practice without lowering the common learning target.

**Likely failure:** Unobserved work is read as low performance, inconsistent judgments cause unnecessary remediation, or a pathway traps a learner in prerequisite practice.

**Test that could change the design:** Give teachers mixed and missing evidence, including correct transfer with an incomplete diagnostic, and compare decisions with a paper evidence matrix. Reject if the tool causes unnecessary repetition or narrows access to transfer. Next smallest prototype: observe one teacher reviewing three contrasting work samples.

**Non-AI comparison:** A fraction evidence matrix, manipulatives, and a short teacher conference.

**Evidence to collect:** Independent conceptual explanation, fresh-context performance, delayed retention, time in prerequisite practice, opportunities for transfer, and reasons for overrides. No telemetry or learner profiles are implemented.

**Human control and access:** Judgments are supplied by teachers and not automatically assessed. Missing evidence, language, disability, and speed must not become ability labels. Fixed examples can leak answers if reused as assessment. No identifying data is needed, and teachers can override with a reason.

### Changes made during review

- Defaulted all evidence to unobserved and required descriptions for observed judgments.
- Preserved rule reasoning and evidence alongside a teacher override; required an override reason.
- Critical review found that uneven evidence could over-route to prerequisite support: added an explicit reconciliation warning and a new-context opportunity each practice cycle.
- Kept the standard stable, required later evidence before durable-mastery conclusions, and separated example solutions into a teacher guide.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Build a teacher-facing mastery pathway tool that links each learning objective to diagnostic tasks, prerequisite skills, practice options, and observable mastery evidence. AI can propose next activities, but teachers see and can override the reasoning.

### Representative use case

In a mathematics unit, one learner receives prerequisite fraction practice, another receives a transfer problem, and both must demonstrate the same target concept through an explanation and novel problem.

### Questions worth carrying forward

- Which evidence is sufficient to advance a learner?
- How transparent must the recommendation logic be for teachers and families?
- Does the system narrow or widen opportunity gaps over time?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [Education Endowment Foundation. Metacognition and Self-Regulated Learning, 2nd ed.](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition/) (2025)  
Metacognitive prompts, self-monitoring, and fading support.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to reach and demonstrate mastery from different starting points, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: learners, teacher, curriculum progression, diagnostic tasks, AI recommender, and classroom schedule. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: mastery, time-to-mastery, transfer, teacher override patterns, opportunity gaps, and learner self-monitoring. A key disconfirming signal is: the system optimizes completion pace without improving durable mastery or equity.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
