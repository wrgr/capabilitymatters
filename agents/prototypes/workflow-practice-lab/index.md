# XR + AI for Safe Practice of Complex Workflows

[Source on Capability Matters](https://capabilitymatters.org/prototypes/workflow-practice-lab/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-8387) 

## What is this resource?

A two-dimensional workflow and fault rehearsal using fictional conditions. It implements no XR environment.

## How should I use it?

1. Inspect the workflow and evidence, choose an action, and observe the resulting state and feedback.
2. Repeat with a different decision and explain which cue supported recovery from the fault.

## How does this connect to LENS and learning engineering?

Practice should connect a diagnostic cue to an action and its consequence. In LENS, recovery depends on the workflow, information and authority as well as individual skill; simulation success needs a separate transfer check in the intended work setting.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Complex technical workflows are hard to learn from manuals and slide decks because learners must coordinate spatial, procedural, and decision knowledge. High-fidelity simulation can be expensive, while low-cost digital training often lacks realistic practice.

Status **Runnable 2D precursor · no XR or AI** 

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

Explain how a design could help people execute and troubleshoot a complex workflow safely and independently, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/workflow-practice-lab/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Why this design? 

Multimedia should reduce extraneous processing and make invisible relationships visible, while simulation enables repeated practice without real-world risk. Feedback should move from guidance toward independence as competence grows.

What are we testing? 

Predicting state changes and recovering from a signal fault supports independent sequence reasoning.

What would change our minds? 

Learners finish by trial and error but cannot explain or transfer the sequence beyond this toy station.

What should we instrument? 

Compare blocked attempts, prediction explanations, hint use and independent transfer with a paper troubleshooting exercise; separately validate any real equipment workflow.

Critical review of this working prototype

**Strongest assumption:** Prediction and visible state changes support sequence understanding and fault recovery better than reading a procedure.

**Likely failure:** Trial-and-error completion or hint following is mistaken for transfer; a previously passed test becomes stale after a change.

**Test that could change the design:** Compare with paper fault cards, then remove hints and change a supervised mock station’s fault. Reject the design if independent recovery does not improve.

**Non-AI comparison:** Paper sequence cards, diagnostic trace and trainer-led tabletop troubleshooting.

**Evidence to collect:** Blocked attempts, predictions, hints and evidence-led recovery are local observations; assess transfer independently and compare cost with paper practice.

**Human control and access:** Clearly labeled 2D precursor without XR or AI; fictional power constraints are not equipment instructions. No timing or motion requirement; native keyboard controls and textual state labels. No remote collection.

### Changes made during review

- Added an actual state machine, injected signal fault, diagnostic inspection, evidence-gated repair and release gate.
- Invalidated passed verification whenever configuration, wiring or power isolation changes state.
- Added predictions, observable action history, hints, reset and export; no procedure-competence score.
- Next smallest experiment: a second fault variant with trainer-reviewed transitions before evaluating real workflow transfer.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Prototype a lightweight 3D or XR scenario with an AI coach that observes task sequence, asks the learner to predict the next step, and provides graduated feedback. The first version should simulate only one high-value workflow rather than build a broad virtual world.

### Representative use case

A new employee practices configuring a piece of enterprise equipment in a virtual environment, including one realistic fault that requires diagnosis rather than rote sequence-following.

### Questions worth carrying forward

- Which elements require spatial simulation and which can remain 2D?
- Does immersive practice transfer to the real workflow?
- Is added realism worth the cost and cognitive load?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Mayer, R. E., & Fiorella, L. Introduction to Multimedia Learning, in The Cambridge Handbook of Multimedia Learning, 3rd ed.](https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/introduction-to-multimedia-learning/30ABD6E79E538FDA038EC264C5F870A6) (2021)  
Multiple representations, multimedia, and cognitive-load-aware design.
- [McGaghie, W. C., et al. Does simulation-based medical education with deliberate practice yield better results than traditional clinical education? Academic Medicine.](https://doi.org/10.1097/ACM.0b013e318217e119) (2011)  
Simulation, deliberate practice, and repeated performance with feedback.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [CAST. Universal Design for Learning Guidelines, Version 3.0.](https://udlguidelines.cast.org/) (2024)  
Accessibility, learner agency, multiple representations, and barrier-aware design.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to execute and troubleshoot a complex workflow safely and independently, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: learner, trainer, workflow, equipment model, XR interface, AI coach, and workplace safety constraints. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: sequence accuracy, diagnosis quality, transfer to real task, error recovery, time-to-competence, and simulator cost. A key disconfirming signal is: the simulation feels realistic but does not improve real-world performance beyond simpler practice.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
