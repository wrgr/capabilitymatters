# A Capability Map for Workforce Learning Systems

[Source on Capability Matters](https://capabilitymatters.org/prototypes/workforce-capability-map/)

Problems → Prototypes · LENS

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-5636) 

## What is this resource?

A role-based map of required capabilities and selected evidence. Coverage describes the evidence supplied, not worker readiness.

## How should I use it?

1. Select a role and inspect the required capabilities. Mark evidence that is actually available and read the coverage summary.
2. Switch roles to compare requirements, then return to check the preserved selections. Identify an unseen task or condition that the evidence does not cover.

## How does this connect to LENS and learning engineering?

LENS capability claims include valued work and operating conditions. Mapping evidence to tasks makes coverage gaps explicit, while separating completion records from demonstrated performance and avoiding an unsupported readiness score.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Large organizations often accumulate courses, credentials, and learning platforms without a shared model of the capabilities employees need to perform. Completion data then becomes easier to measure than readiness for real work.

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

Explain how a design could help people perform a defined workplace capability in context, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/workforce-capability-map/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Role 

ROLE OUTCOME

↓

↓

### Evidence coverage

Select the evidence you actually have for this person. Coverage shows which tasks have been observed; it does not establish that performance met the standard.

Why this design? 

The learning architecture begins with performance and transfer rather than content inventory. AI supports navigation through the model, but human experts define what competent performance looks like and what evidence is credible.

What are we testing? 

Starting from observable work and credible evidence, rather than course inventories, will reveal different readiness gaps and remove some unnecessary training recommendations.

What would change our minds? 

The graph becomes another taxonomy: managers cannot agree on observable tasks, evidence is disconnected from performance, or recommendations simply route people to existing courses.

What should we instrument? 

Track manager agreement on capability definitions, evidence-to-performance relationships, time-to-readiness, task performance, course recommendations avoided, and graph nodes that repeatedly fail expert review.

Critical review of this working prototype

**Strongest assumption:** Mapping roles to observed tasks can replace indiscriminate course assignment with targeted evidence collection.

**Likely failure:** Checking that evidence exists can be mistaken for proof that performance met a standard.

**Test that could change the design:** Compare recommendations made from this map with recommendations from a course-completion list, then inspect actual task performance and unnecessary training.

**Non-AI comparison:** A manager reviews a role/task/evidence worksheet with a colleague.

**Evidence to collect:** Track task coverage, quality of the standard, observed performance, transfer, and training recommendations avoided.

**Human control and access:** Evidence absence is uncertainty, not a worker deficit. Keep observation coverage separate from judgments of readiness.

### Changes made during review

- Rename the diagnostic to evidence coverage and clarify what checkmarks establish.
- Preserve separate selections when switching roles.
- Require review against standards even when all representative tasks have evidence.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create a capability graph that links role outcomes to observable tasks, prerequisite knowledge, practice opportunities, and evidence. An AI coach can recommend practice from the graph and explain why, while managers and learning teams control the capability model.

### Representative use case

A new team lead is not assigned 'leadership content' broadly; the system identifies a need to run a difficult feedback conversation and recommends a short scenario, reflection, and live manager practice.

### Questions worth carrying forward

- Can the organization agree on observable capabilities across roles?
- Which evidence predicts performance on the job?
- Does recommendation improve readiness or simply increase learning activity?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Barnett, S. M., & Ceci, S. J. When and where do we apply what we learn? A taxonomy for far transfer. Psychological Bulletin.](https://doi.org/10.1037/0033-2909.128.4.612) (2002)  
Transfer as a design and evaluation target.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to perform a defined workplace capability in context, not merely complete related training, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: employee, manager, learning team, role tasks, performance data, capability graph, and AI coach. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: task performance, transfer, time-to-readiness, manager agreement, recommendation uptake, and course reduction. A key disconfirming signal is: the graph becomes another taxonomy disconnected from actual work performance.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
