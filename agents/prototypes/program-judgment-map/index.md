# Judgment-First Architecture for Online Programs

[Source on Capability Matters](https://capabilitymatters.org/prototypes/program-judgment-map/)

Problems → Prototypes · LENS

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-0516) 

## What is this resource?

A checklist for mapping one judgment capability across three program stages. It does not analyze student work or generate assessments.

## How should I use it?

1. State the observable capability and faculty-agreed performance standard, then select task opportunities and evidence for each stage.
2. Review the map and gaps. Revise a stage to include an independent, unfamiliar task and compare the resulting coverage.

## How does this connect to LENS and learning engineering?

Scaffolding should progress toward independent judgment. LENS links program design to demonstrable capability: curricular coverage and course completion do not show transfer without reviewed performance against a shared standard.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Online programs can scale procedural learning efficiently while leaving higher-order judgment fragmented across individual courses. Institutions also collect large amounts of activity data without an explicit model linking those data to how judgment develops across a program.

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

Explain how a design could help people exercise domain judgment across varied and increasingly complex situations, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/program-judgment-map/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Map one judgment capability across three stages. This local checklist does not generate cases or analyze student work. Use de-identified evidence descriptions, not student records.

Local review inputs Observable judgment capability Faculty-agreed performance standard 

Stage 1 Course / setting Planned task opportunity Planned task context Evidence currently available Observed sample context Observed performance against the standard Evidence description / reference and complexity 

Stage 2 Course / setting Planned task opportunity Planned task context Evidence currently available Observed sample context Observed performance against the standard Evidence description / reference and complexity 

Stage 3 Course / setting Planned task opportunity Planned task context Evidence currently available Observed sample context Observed performance against the standard Evidence description / reference and complexity 

Why this design? 

The design makes transfer and progressively complex performance the organizing principle. AI supports case variation and analysis, while faculty define the capability, standards, and acceptable evidence.

What are we testing? 

Faculty can use a shared standard to expose missing independent transfer opportunities across courses.

What would change our minds? 

Faculty identify the same gaps without the map, or mapped coverage fails to predict performance on unseen cases.

What should we instrument? 

Measure changes to assessments, delayed unseen-case performance, and faculty rubric agreement; keep completion separate.

Critical review of this working prototype

**Strongest assumption:** Faculty can agree on observable judgment and identify actionable missing transfer opportunities using three program stages.

**Likely failure:** A planned capstone, completion record, or undocumented claim of success is mistaken for demonstrated independent transfer.

**Test that could change the design:** Have faculty independently map three courses, then compare map findings with blinded rubric ratings on delayed unseen cases. Reject the coverage interpretation if ratings disagree or course assessments remain unchanged.

**Non-AI comparison:** A faculty workshop using a shared rubric and a three-column curriculum matrix.

**Evidence to collect:** Track assessments changed, missing opportunities resolved, rubric agreement, and delayed unseen-case performance separately from completion. No telemetry is collected by this prototype.

**Human control and access:** Self-reported evidence quality cannot be verified. A rigid independence requirement can disadvantage learners using legitimate accommodations; faculty should preserve accessible equivalent tasks. No student identifiers are needed. Exported files contain entered descriptions.

### Changes made during review

- Cross-review found observed transfer incorrectly depended on the planned context and opportunity. Added a separate observed sample context, default unknown, and removed all planned conditions from observed transfer eligibility. Only explicitly new, documented independent samples can support observed transfer; planned opportunity outputs remain separate.
- Required an evidence description and a met-standard report before listing a successful transfer sample; guided work, familiar observed samples, and completion cannot qualify.
- Added explicit limits on judging complexity, evidence quality, readiness, and general transfer.
- Every revision clears results and disables export; rendering uses textContent. Next smallest prototype: compare two faculty ratings of one unseen-case sample.
- Parent review found the default GET fallback could leak named fields without JavaScript. All inputs now start in a disabled fieldset, enabled only after local handlers register, with a noscript explanation.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Build a program-level capability map for judgment, then use AI to generate case variations, surface evidence gaps, and help faculty compare where learners practice and demonstrate the capability across courses. The analytics layer reports evidence against the model rather than generic engagement.

### Representative use case

A professional master's program defines a target capability such as 'choose among competing interventions under uncertainty' and traces where learners encounter, practice, and demonstrate it from entry to capstone.

### Questions worth carrying forward

- Can faculty agree on a small set of program-level judgment capabilities?
- Which measures predict later performance?
- Does the architecture reveal unnecessary content or missing practice opportunities?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Barnett, S. M., & Ceci, S. J. When and where do we apply what we learn? A taxonomy for far transfer. Psychological Bulletin.](https://doi.org/10.1037/0033-2909.128.4.612) (2002)  
Transfer as a design and evaluation target.
- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [Chi, M. T. H., & Wylie, R. The ICAP Framework: Linking Cognitive Engagement to Active Learning Outcomes.](https://doi.org/10.1080/00461520.2014.965823) (2014)  
Designing learner actions rather than optimizing superficial engagement.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to exercise domain judgment across varied and increasingly complex situations, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: learner, faculty, courses, assessments, program outcomes, analytics, AI case generator, and institutional governance. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: program-level performance progression, transfer, assessment alignment, faculty agreement, completion, and data usefulness. A key disconfirming signal is: the institution creates a sophisticated map but courses and assessments continue unchanged.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
