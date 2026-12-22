# A Practice Lab for Teacher AI Adoption

[Source on Capability Matters](https://capabilitymatters.org/prototypes/teacher-ai-practice-lab/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-4953) 

## What is this resource?

An authored classroom decision rehearsal with contrasting consequences. No AI model is running.

## How should I use it?

1. Read the classroom scenario and available evidence, then commit a decision and rationale before revealing consequences.
2. Compare the feedback with your reason and try another scenario. Identify a safeguard you would test in an unfamiliar classroom situation.

## How does this connect to LENS and learning engineering?

Contrasting cases and feedback rehearse context-sensitive judgment. LENS requires transfer beyond memorized labels: assess whether a teacher can justify safeguards under new learner, access and oversight conditions.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

AI adoption in schools often depends on a few enthusiastic users while other educators receive tool demos without enough time to build judgment about when AI is useful, risky, or instructionally counterproductive.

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

Explain how a design could help people make context-sensitive instructional decisions about AI use, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/teacher-ai-practice-lab/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Why this design? 

Teacher learning should involve application, reflection, feedback, and opportunities to revise—not one-time compliance training. The goal is professional judgment and human agency in a teacher–AI–student system.

What are we testing? 

Contrasting consequences after an independent decision improve context-sensitive teacher judgment.

What would change our minds? 

Teachers repeat preferred labels but cannot justify a decision on an unseen classroom scenario.

What should we instrument? 

Compare unseen scenario decisions and observed classroom safeguards with a paper-case discussion; confidence alone is insufficient.

Critical review of this working prototype

**Strongest assumption:** Choosing and explaining before authored consequences improves instructional judgment on unfamiliar cases.

**Likely failure:** Participants learn that rubric-grounded AI is always preferred, or mistake fixed prose for a scored expert assessment.

**Test that could change the design:** Randomly compare this lab with paper cases; use a new classroom scenario with different policy and have blinded educators assess justification and safeguards.

**Non-AI comparison:** Facilitated paper-case comparison and peer review of lesson plans.

**Evidence to collect:** Independent transfer decisions, implementation safeguards, learner revision quality and confidence calibration; clicks and completion are not learning.

**Human control and access:** No real student data; fictional policy is not local authorization. Free text is unscored and local. Exports can contain personal reflections. Keyboard-native controls and paper alternatives preserve access.

### Changes made during review

- Added a useful teacher-only alternative in both cases and a failure inside the rubric-grounded path.
- Required reasoning before consequences, added revision/export, and invalidate feedback on every initial-input change.
- Next smallest experiment: educator review of the two case consequence sets before a transfer pilot.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Build a scenario-based professional learning lab where teachers practice making AI-use decisions, try bounded tools on authentic planning tasks, see failure cases, and receive feedback tied to an explicit competency framework and local policy.

### Representative use case

A teacher chooses whether to use AI to generate feedback on student writing, then compares three configurations: unrestricted generation, rubric-grounded suggestions, and teacher-only planning support.

### Questions worth carrying forward

- Which competencies predict responsible classroom use?
- What kinds of practice change teacher behavior rather than only attitudes?
- How should local policy and subject-area pedagogy alter the scenarios?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [UNESCO. AI Competency Framework for Teachers.](https://www.unesco.org/en/articles/ai-competency-framework-teachers) (2024)  
Teacher professional learning and responsible AI adoption.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.
- [Education Endowment Foundation. Metacognition and Self-Regulated Learning, 2nd ed.](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition/) (2025)  
Metacognitive prompts, self-monitoring, and fading support.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to make context-sensitive instructional decisions about AI use, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: teacher, students, curriculum, school policy, AI tools, professional learning team, and leadership. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: scenario judgment, classroom implementation quality, policy alignment, teacher confidence calibration, and student learning evidence. A key disconfirming signal is: teachers report higher confidence but make no better instructional or risk-management decisions.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
