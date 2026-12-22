# Linking Frontline Training to Operational Performance

[Source on Capability Matters](https://capabilitymatters.org/prototypes/frontline-performance-diagnostic/)

Problems → Prototypes · LENS

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-3099) 

## What is this resource?

A structured review of possible explanations for a fictional frontline performance gap. It keeps training hypotheses separate from constraints on doing the work.

## How should I use it?

1. Inspect the supplied task, observations and conditions; revise the fictional example using de-identified descriptions.
2. Review explanations, compare evidence gaps and next checks, then export the review if useful.

## How does this connect to LENS and learning engineering?

Performance analysis asks whether the barrier is knowledge, tools, access, authority or capacity before choosing an intervention. This is central to LENS coupling of people and systems: additional training cannot supply a missing permission or repair a broken workflow.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Organizations often measure training completion separately from the operational outcomes the training is supposed to improve. This makes it hard to know whether a performance problem is caused by knowledge, workflow design, equipment, incentives, staffing, or something else.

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

Explain how a design could help people perform a frontline task reliably and diagnose whether failures are learnable or systemic, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/frontline-performance-diagnostic/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

This local decision checklist separates observations, hypotheses, and operating conditions. It cannot diagnose causes or workers. Use an anonymized task example; do not enter personnel, patient, or incident identifiers.

Local review inputs Task to investigate Expected observable performance 

Evidence and worker perspective Observation source What happened, under which conditions? Task performance with appropriate supports Supported-condition observation / reference Worker explanation, disagreement, or missing perspective 

Instructions / workflow Condition observed Observation supporting this choice 

Equipment / interface Condition observed Observation supporting this choice 

Staffing / time Condition observed Observation supporting this choice 

Incentives / competing goals Condition observed Observation supporting this choice 

Why this design? 

The human–learner-system frame resists treating every performance gap as a training problem. When learning is appropriate, practice and feedback are tied directly to the target work; when it is not, the system recommends redesign or escalation.

What are we testing? 

A structured observation review can prevent unnecessary training by making system constraints and missing evidence explicit.

What would change our minds? 

Reviewers still attribute equipment or staffing failures to workers, or recommend training from completion and throughput proxies.

What should we instrument? 

Measure false training recommendations, worker agreement, comparable task error rates, rework, burden, and delayed transfer.

Critical review of this working prototype

**Strongest assumption:** Supervisors can supply sufficiently specific task observations to separate a testable learning hypothesis from reported operating constraints.

**Likely failure:** Low throughput or completion data becomes a worker-deficit label; unknown equipment conditions are silently treated as normal; mixed causes collapse into a training recommendation.

**Test that could change the design:** Give reviewers blinded cases containing equipment failures, staffing constraints, and genuine practice gaps. Compare false training recommendations and worker disagreement against a facilitated walkthrough without the tool.

**Non-AI comparison:** A worker-led task walkthrough with a supervisor and process owner using an observation checklist.

**Evidence to collect:** Compare errors per comparable task opportunity, rework, operating conditions, worker burden, delayed independent performance, and false training recommendations. Completion alone is not an outcome; the tool collects no telemetry.

**Human control and access:** Reported direct observation remains unverified. Supervisors can mischaracterize conditions or accommodations. Workers need a way to dispute interpretations; no ranking or employment decisions are justified. Enter anonymized descriptions only; exports contain those descriptions.

### Changes made during review

- Kept unknown observations, reported system constraints, and training hypotheses in separate outputs.
- Withheld training hypotheses from proxy-only data, missing task observations, and undocumented supported-condition claims.
- Treated unchecked conditions and unsupported absent/present selections as unknown, preserving mixed explanations and prioritizing process-owner investigation.
- Added worker perspective, consent-based observation, accommodations, and an explicit prohibition on recreating unsafe conditions. Next smallest prototype: paired worker/supervisor review of one anonymized task observation.
- Applied parent review's privacy correction: disable the entire form fieldset until submit interception is registered, including a noscript explanation.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create an AI-assisted performance diagnostic that combines a capability model with operational error patterns and supervisor observations. Before recommending training, it asks whether the gap is actually learnable and identifies alternative system levers.

### Representative use case

A manufacturing line shows repeated setup errors. The tool compares errors with task steps and finds that one issue is knowledge-based, another is caused by an ambiguous interface, and only the first should trigger practice.

### Questions worth carrying forward

- Can the diagnostic distinguish learning gaps from system failures with acceptable reliability?
- Which operational measures are fair evidence of capability?
- Does the prototype reduce unnecessary training and improve actual performance?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [Barnett, S. M., & Ceci, S. J. When and where do we apply what we learn? A taxonomy for far transfer. Psychological Bulletin.](https://doi.org/10.1037/0033-2909.128.4.612) (2002)  
Transfer as a design and evaluation target.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to perform a frontline task reliably and diagnose whether failures are learnable or systemic, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: worker, supervisor, workflow, equipment/interface, operating conditions, performance data, and AI diagnostic. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: error rate, rework, training avoided, transfer, supervisor agreement, and false training recommendations. A key disconfirming signal is: the tool labels system problems as learner deficits or optimizes a metric workers cannot fully control.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
