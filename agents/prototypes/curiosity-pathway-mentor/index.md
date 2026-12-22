# A Curiosity-Preserving AI Mentor

[Source on Capability Matters](https://capabilitymatters.org/prototypes/curiosity-pathway-mentor/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-0780) 

## What is this resource?

An authored challenge menu and local reflection journal. It does not infer interests, evaluate work or adapt difficulty.

## How should I use it?

1. Choose a challenge and start the cycle. Record your attempt in a format and language that work for you.
2. Open reflection, describe what you learned or would change, and choose the next challenge.

## How does this connect to LENS and learning engineering?

Learner choice and reflection can support self-regulation when there are usable opportunities to act. LENS asks whether the learner develops independent inquiry across new tasks; the journal preserves reflection without treating activity counts as learning.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Personalized AI mentors may optimize completion, hints, and immediate success while unintentionally reducing exploration, learner agency, or tolerance for difficulty. A system that predicts the learner too aggressively can become a path optimizer instead of a partner in discovery.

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

Explain how a design could help people pursue increasingly complex learning with agency, reflection, and sustained curiosity, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/curiosity-pathway-mentor/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Local practice controls 

## Choose, try, reflect, choose again

This is an authored challenge menu and local journal. It does not infer your interests, evaluate your work, or change difficulty. Use any language; describe a drawing, code experiment, or spoken attempt if useful.

My learning goal My chosen path My own challenge (used only for “My own challenge”) 

Starting again clears unfinished work. Completed cycles stay in this session’s next journal export until Reset or reload. Changing the goal or path requires a new start.

Use invented or non-identifying details. Nothing is saved automatically. Downloads contain your text; you decide whether to share them.

Why this design? 

The design supports autonomy, competence, metacognition, and human oversight. Personalization is treated as a hypothesis about support, not a hidden judgment about ability or motivation.

What are we testing? 

An attempt and reflection cycle can support exploration while preserving learner choice.

What would change our minds? 

Learners complete cycles but avoid uncertainty or cannot explain what evidence changed their thinking.

What should we instrument? 

Compare independent explanations and transfer to a new challenge with a paper choice journal. Counts of cycles are activity, not learning.

Critical review of this working prototype

**Strongest assumption:** Authored challenge choices plus attempt/reflection cycles support exploration without taking over learner decisions.

**Likely failure:** A journal rewards completion or lets learners switch away from every difficulty without explaining evidence; a revised attempt can inherit stale reflection.

**Test that could change the design:** Compare with a paper choice journal on a new project. Reject if cycle completion rises while independent explanations, willingness to test ideas, or transfer decline.

**Non-AI comparison:** A human mentor and a learner-owned paper experiment journal with challenge cards.

**Evidence to collect:** Human review of prediction/test quality, evidence-based reflection, later independent project complexity, and voluntary path-change reasons. Cycle count is not a learning score.

**Human control and access:** Authored paths center game design; the own-challenge option allows other interests. No ability inference or automatic simplification. Text descriptions of oral, visual, and coding attempts are allowed; no upload, telemetry, or automatic sharing.

### Changes made during review

- Required an actual recorded attempt before exposing optional hints and reflection.
- Required a reflection and reason for the learner-selected next step.
- Preserved selected path even when the learner chooses switching, pausing, or human support.
- Invalidated active cycles on goal/path edits and cleared stale reflections when attempts change.
- Retained completed cycles in a local exportable journal and cleared them on reset.
- Disabled no-JavaScript input/submission and completed all eight design-cycle steps.
- Smallest next experiment: a mentor reviews one attempt and an unseen transfer task with the learner.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Design an AI mentor that begins with learner-chosen goals, uses short challenge cycles, offers optional creative pathways, and periodically asks the learner to decide what to pursue next. Human mentors can see the rationale for interventions and override the system.

### Representative use case

A teenager learning game design alternates between coding challenges and visual design choices. The AI notices repeated debugging difficulty but offers two next-step paths rather than automatically simplifying the task.

### Questions worth carrying forward

- How do we measure curiosity without reducing it to clicks or facial signals?
- When should the mentor challenge rather than accommodate?
- Does learner choice improve persistence and transfer over time?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Niemiec, C. P., & Ryan, R. M. Autonomy, competence, and relatedness in the classroom: Applying self-determination theory to educational practice.](https://doi.org/10.1177/1477878509104318) (2009)  
Motivation, learner agency, and challenge/support balance.
- [UNESCO. AI Competency Framework for Students.](https://www.unesco.org/en/articles/ai-competency-framework-students) (2024)  
Student AI literacy, critical judgment, and co-creation.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.
- [Education Endowment Foundation. Metacognition and Self-Regulated Learning, 2nd ed.](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition/) (2025)  
Metacognitive prompts, self-monitoring, and fading support.
- [Chi, M. T. H., & Wylie, R. The ICAP Framework: Linking Cognitive Engagement to Active Learning Outcomes.](https://doi.org/10.1080/00461520.2014.965823) (2014)  
Designing learner actions rather than optimizing superficial engagement.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to pursue increasingly complex learning with agency, reflection, and sustained curiosity, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: independent project complexity, persistence, self-explanation, choice patterns, transfer, and mentor override. A key disconfirming signal is: the mentor keeps learners active but narrows exploration or makes challenge avoidance easier.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
