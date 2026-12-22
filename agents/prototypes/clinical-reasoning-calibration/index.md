# A Clinical Reasoning + AI Calibration Coach

[Source on Capability Matters](https://capabilitymatters.org/prototypes/clinical-reasoning-calibration/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-2579) 

## What is this resource?

A source-checking exercise using fictional clinical records and authored decisions. It is not clinical advice or a competence certification.

## How should I use it?

1. Read the fictional source records and record an independent assessment, uncertainty and confidence before revealing the fallible advice.
2. Inspect the advice, cite the source evidence for accepting, challenging or investigating it, and compare the source-check feedback. Revise and export your reflection if useful.

## How does this connect to LENS and learning engineering?

Calibration concerns how confidence tracks evidence, not how certain a response sounds. LENS connects diagnostic reasoning with source access, uncertainty and authority; a correct practiced response cannot establish safe clinical performance.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Clinical trainees increasingly encounter AI-supported decisions, but learning to use AI safely requires more than knowing what a tool can output. Learners must integrate foundational knowledge, uncertainty, patient context, and the possibility that the AI is wrong.

Status **Fictional source-check exercise · not clinician validated** 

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

Explain how a design could help people integrate AI advice into independent, evidence-based professional judgment, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/clinical-reasoning-calibration/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Why this design? 

Simulation with deliberate practice can support complex professional judgment when feedback is explicit and repeated. Metacognitive prompts make uncertainty and self-monitoring visible; the AI is deliberately treated as fallible evidence, not an authority.

What are we testing? 

An independent record assessment before fallible advice promotes evidence-based acceptance and challenge.

What would change our minds? 

Learners always reject the advice or match case labels without independently checking new source records.

What should we instrument? 

Observe source checks, uncertainty explanations and revisions on unseen records. Human review is required; this exercise cannot measure clinical competence or patient outcomes.

Critical review of this working prototype

**Strongest assumption:** Independent assessment before advice teaches calibrated source checking rather than categorical trust or distrust.

**Likely failure:** Learners always challenge AI, mistake an administrative record match for clinical competence, or revise the supposedly independent response after viewing advice.

**Test that could change the design:** Use unseen fictional packets with supported, incomplete and conflicting advice; compare with unaided source checking and blind human review of explanations. Reject if participants always challenge advice regardless of evidence.

**Non-AI comparison:** Paper handoff packets with deliberately fallible peer summaries and facilitated source checking.

**Evidence to collect:** Structured record comparisons, source citations, confidence changes and independently reviewed transfer reflections. No clinical-competence or free-text score; no patient-outcome inference.

**Human control and access:** Entirely fictional administrative records and scripted advice. Explicitly not clinician validated; no diagnoses or treatment guidance. No patient data requested, no network storage, and exports require deliberate action. Native controls and untimed practice support keyboard access.

### Changes made during review

- Included a supported bounded claim alongside misleading and incomplete suggestions to counter blanket distrust.
- Required three independent reflections plus confidence before advice; disabled committed fields and clear downstream results when revising.
- Marked post-advice reassessments in exports, including revisits to a case within the same run; reset explicitly cannot undo exposure.
- Added structured source checks, unscored rationale, revision/export and explicit clinician-validation limitation.
- Next smallest experiment: clinician and educator review of source-check wording before a supervised unseen-record transfer study.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create a clinical reasoning simulator in which an AI assistant sometimes offers useful, incomplete, or misleading suggestions. The learner must state an independent assessment, identify what evidence would change the decision, and explicitly answer 'what might I be missing?' before seeing expert feedback.

### Representative use case

A simulated patient case includes an AI-generated differential diagnosis that omits a less common but consequential possibility. The learner decides whether to accept, challenge, or investigate the suggestion.

### Questions worth carrying forward

- How often should the AI be wrong to teach calibration without creating distrust?
- Which measures capture reasoning quality rather than answer matching?
- Does practice change behavior in authentic clinical settings?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [McGaghie, W. C., et al. Does simulation-based medical education with deliberate practice yield better results than traditional clinical education? Academic Medicine.](https://doi.org/10.1097/ACM.0b013e318217e119) (2011)  
Simulation, deliberate practice, and repeated performance with feedback.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [Education Endowment Foundation. Metacognition and Self-Regulated Learning, 2nd ed.](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition/) (2025)  
Metacognitive prompts, self-monitoring, and fading support.
- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.
- [UNESCO. AI Competency Framework for Students.](https://www.unesco.org/en/articles/ai-competency-framework-students) (2024)  
Student AI literacy, critical judgment, and co-creation.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to integrate AI advice into independent, evidence-based professional judgment, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: trainee, supervisor, patient case, clinical knowledge, AI assistant, institutional policy, and safety constraints. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: diagnostic reasoning, appropriate challenge of AI, uncertainty calibration, transfer, safety-critical misses, and explanation quality. A key disconfirming signal is: learners learn to distrust or obey the AI categorically instead of calibrating trust to evidence.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
