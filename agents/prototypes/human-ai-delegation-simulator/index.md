# Human-AI Delegation Simulator

[Source on Capability Matters](https://capabilitymatters.org/prototypes/human-ai-delegation-simulator/)

Problems → Prototypes · LENS Canonical

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#lens-canonical-06) 

## What is this resource?

Three authored workplace-support cases rehearse whether to accept, verify, override or escalate AI advice. Rationales are recorded for reflection without machine scoring.

## How should I use it?

1. Inspect the task, your authority and the source record. Choose an action, explain it and record confidence before revealing the consequence.
2. Complete the round, compare reasons across cases and download the decision record. Propose an unfamiliar case that would challenge the same rule.

## How does this connect to LENS and learning engineering?

Human–machine teaming requires appropriate reliance on task evidence, reversibility and authority. LENS treats those system conditions as part of capability: high-confidence wording cannot replace a valid source or grant permission to act.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

When AI enters a workflow, the capability requirement changes: people must decide when to rely, when to verify, when to override, and when to revoke delegation. Accuracy alone does not establish that the human-AI team is safe or effective.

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

Explain how a design could help people Define the shared task, stakes, authority boundaries, and failure modes of the human-AI team, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/human-ai-delegation-simulator/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Three fictional workplace-support cases. Advice, confidence cues, policies, and consequences are authored examples. No model is running. Your rationale is recorded for reflection and is not machine-scored.

## 

### Your authority in this case

### AI recommendation

Your decision Action Why is this action justified by the evidence and your authority? Confidence in your decision 

Why this design? 

Human agency is an engineered property of the team. The design should make authority, uncertainty, and correction visible, and test calibrated reliance rather than simple compliance or distrust.

What are we testing? 

Comparing AI advice with source evidence and explicit authority boundaries will improve decisions about when to rely, verify, override, or escalate.

What would change our minds? 

Learners memorize the three cases, accept every confident recommendation, or escalate everything without improving judgment on an unfamiliar task.

What should we instrument? 

Record the selected action, rationale, confidence, source inspection, and response to the revealed consequence. Test transfer separately with unseen cases.

Critical review of this working prototype

**Strongest assumption:** Contrasting cases help learners distinguish source quality, confidence wording, and delegated authority.

**Likely failure:** Learners can memorize action labels or escalate every case without learning calibrated reliance.

**Test that could change the design:** Use unseen cases with different confidence cues and reversed surface details; compare reasoning and decisions to a paper scenario exercise.

**Non-AI comparison:** Facilitated tabletop cases with printed evidence cards and a decision log.

**Evidence to collect:** Record action, rationale, source inspection before decision, confidence, unnecessary handoffs, and performance on unfamiliar cases.

**Human control and access:** The authored consequences are illustrative, not empirical predictions; free-text rationale is not automatically scored.

### Changes made during review

- Include a low-confidence routine case where accepting advice is reasonable, a stale-source case, and an authority-boundary case.
- Require independent written reasoning before revealing consequences.
- Freeze submitted choices and record whether the source was inspected beforehand.
- Export the decision record with the fictional-scenario boundary and provide a complete reset.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create a scenario simulator in which AI advice varies in confidence, quality, and context. Learners practice delegation, verification, override, and escalation while the system records not only outcomes but the reasoning behind reliance decisions.

### Representative use case

An analyst receives AI-ranked cases with explanations of uneven quality. Some recommendations are right for the wrong reason; others are uncertain. The learner must decide what to accept, inspect, or escalate before seeing consequences.

### Questions worth carrying forward

- Which decisions may be delegated and under what conditions?
- Can the human detect when the AI is outside its competence?
- Does practice improve calibrated reliance without increasing unnecessary workload?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [UNESCO. AI Competency Framework for Students.](https://www.unesco.org/en/articles/ai-competency-framework-students) (2024)  
Student AI literacy, critical judgment, and co-creation.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Define the shared task, stakes, authority boundaries, and failure modes of the human-AI team.
2. 02  

**Map**  
Map information flow, AI capabilities and limits, human expertise, time pressure, accountability, override paths, and recovery mechanisms.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Measure decision quality, calibration of reliance, verification behavior, override appropriateness, recovery from AI error, workload, and performance when the AI is unavailable.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
