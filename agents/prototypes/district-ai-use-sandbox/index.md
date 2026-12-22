# A District AI Use Framework That Protects Learning

[Source on Capability Matters](https://capabilitymatters.org/prototypes/district-ai-use-sandbox/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-9575) 

## What is this resource?

A rule-based rehearsal for routing a proposed classroom AI use through review. It is not a policy checker or an approval system.

## How should I use it?

1. Describe a fictional instructional purpose and the evidence that must remain the learner’s own.
2. Select age, use, information and oversight conditions, then draft the review route. Change one condition and compare the safeguards.

## How does this connect to LENS and learning engineering?

This treats AI use as a human-system design decision: instructional purpose, privacy and accountable review must align. LENS asks whether the use preserves opportunities to demonstrate capability, rather than whether a tool can generate an acceptable artifact.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Schools are adopting generative AI faster than many districts can define what responsible use looks like. Simple bans or blanket permission do not distinguish between AI that supports learning, AI that replaces learning, and AI that creates unacceptable privacy or equity risks.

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

Explain how a design could help people make and explain responsible decisions about AI use in learning, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/district-ai-use-sandbox/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

A local decision rehearsal using explicit rules, not a policy checker. No route grants institutional or legal approval. Use fictional examples; do not enter student records.

Configure your draft Instructional purpose (use a fictional scenario) What evidence must remain the learner’s own? Learner age band Proposed use Information that would enter the proposed tool Human oversight 

Why this design? 

The design treats AI literacy and governance as part of the learning system, not as a separate compliance layer. Policy should preserve human agency, make expectations teachable, and align tool use with a specific learning purpose and observable evidence.

What are we testing? 

Making risk rules visible improves decisions on unfamiliar classroom uses.

What would change our minds? 

Teachers interpret the sandbox route as approval, or cannot transfer the reasoning to a new scenario.

What should we instrument? 

Compare scenario explanations, independent learning evidence, review burden, and access across a small teacher-led trial. No telemetry is collected here.

Critical review of this working prototype

**Strongest assumption:** Visible classification reasons help teachers reason about unfamiliar uses; this has not been tested with users.

**Likely failure:** A low-risk-looking route is mistaken for permission; missing data handling is treated as safe.

**Test that could change the design:** Give teachers unseen scenarios after using the sandbox. Reject the design if they cite its route as authorization or miss unknown data handling. Next smallest prototype: observe five teachers explaining one changed scenario.

**Non-AI comparison:** A district-authored decision checklist discussed with a data steward.

**Evidence to collect:** Measure explanation quality and unaided task integrity, plus reviewer time and access barriers, rather than form completion. No telemetry is implemented.

**Human control and access:** Age bands are rough prompts, not legal thresholds. Local policy and vendor terms are not checked. Enter fictional examples only; downloads may contain entered text. Keyboard labels and text outputs support access.

### Changes made during review

- Used BOUNDED TRIAL DISCUSSION rather than approval language and repeated the approval limitation in exports.
- Unknown data, younger learner interaction, missing advance oversight, and generation independently trigger review.
- Disabled input and submission until local JavaScript attaches, avoiding accidental native form submission when scripts are unavailable.
- Input revisions and reset invalidate exportable results; user text is rendered with textContent.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Develop a policy-and-practice sandbox that classifies proposed AI uses by learner age, instructional purpose, data sensitivity, human oversight, and the capability at risk. It generates a draft classroom protocol and student-facing explanation, while routing high-risk uses for human review.

### Representative use case

A district considers AI feedback on middle-school writing. The sandbox distinguishes brainstorming, formative feedback, and full-text generation, then asks what evidence must remain visibly the student's own.

### Questions worth carrying forward

- Which uses should be encouraged, constrained, or prohibited by age and task?
- How will teachers and students learn the policy rather than merely acknowledge it?
- What evidence would show that a rule improves learning instead of only reducing incidents?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [UNESCO. Guidance for Generative AI in Education and Research.](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research) (2023)  
Ethical/pedagogical guardrails for generative AI.
- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.
- [UNESCO. AI Competency Framework for Students.](https://www.unesco.org/en/articles/ai-competency-framework-students) (2024)  
Student AI literacy, critical judgment, and co-creation.
- [UNESCO. AI Competency Framework for Teachers.](https://www.unesco.org/en/articles/ai-competency-framework-teachers) (2024)  
Teacher professional learning and responsible AI adoption.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to make and explain responsible decisions about AI use in learning, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: students, teachers, families, district leaders, approved tools, data governance, curriculum, and local policy. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: policy comprehension, consistency of decisions, learning-task integrity, privacy incidents, teacher workload, and equity of access. A key disconfirming signal is: rules are followed superficially but teachers and students cannot reason about new AI situations.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
