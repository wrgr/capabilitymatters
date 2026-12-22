# An AI Debate Coach for Evidence, Reasoning, and Voice

[Source on Capability Matters](https://capabilitymatters.org/prototypes/ai-debate-coach/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-2195) 

## What is this resource?

A learner-first argument rehearsal with local feedback rules; it does not draft a speech or run a language model.

## How should I use it?

1. Enter a claim, evidence and the reasoning that connects them; record confidence before selecting Challenge my reasoning.
2. Answer the skeptical follow-up in your own revision, then use Compare my revision to inspect what changed.

## How does this connect to LENS and learning engineering?

Generating an answer before feedback makes reasoning visible, and revision supports metacognitive monitoring. LENS asks whether that practice improves independent argument and evidence judgment on a new motion, rather than just producing more fluent text.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Students often need far more low-stakes rehearsal in argumentation and public speaking than a teacher or coach can provide. Generic generative AI can produce polished arguments for learners, however, which risks replacing the very reasoning and voice the practice is meant to develop.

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

Explain how a design could help people construct, defend, and revise an evidence-based argument in real time, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/ai-debate-coach/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Practice motion 

## Schools should require community service for graduation.

Make the strongest case you can. The coach will not draft your speech; it will help you inspect the reasoning you already supplied.

1\. Your claim 2\. Your strongest evidence 3\. Why does that evidence support the claim? 

Confidence before feedback 

Inspect what this prototype is actually doing

No language model is running in this thin slice. The local rules look for whether the learner supplied all three argument parts, whether the evidence contains source-like specificity, and whether the reasoning explicitly connects evidence to the claim. A production version would replace these heuristics with a bounded model and expert-validated rubric, while preserving the same learner-first sequence.

Why this design? 

The core mechanism is deliberate, repeated practice with specific feedback and self-explanation. Human judgment remains central: a teacher or coach sets norms, evaluates rhetoric and ethics, and helps learners interpret feedback rather than treating an AI score as authoritative.

What are we testing? 

Requiring an initial claim, evidence, and reasoning before feedback will produce better revision and counterargument handling than giving model language first.

What would change our minds? 

Learners become more fluent with the interface but their independent reasoning, source judgment, or live responses do not improve—or their wording becomes more homogeneous.

What should we instrument? 

Capture the learner's first attempt, confidence, identified evidence, revision delta, response to a counterargument, and whether the final response still contains unsupported claims. Do not infer ability from typing speed or verbosity.

Critical review of this working prototype

**Strongest assumption:** A challenge after an independent argument helps learners revise their own reasoning.

**Likely failure:** Keyword cues can reward formulaic wording, and an edited input can corrupt the comparison with the original attempt.

**Test that could change the design:** Compare independent arguments on a new motion after practice with this coach versus a paper claim-evidence-reasoning checklist; use blinded human ratings.

**Non-AI comparison:** A peer or teacher uses the same claim-evidence-reasoning checklist and asks one skeptical question.

**Evidence to collect:** Inspect original arguments, revisions, source use, live transfer, confidence, and dependence on suggested wording. Word counts are not learning scores.

**Human control and access:** Surface words are weak proxies for argument quality; learners need readable feedback and control over their own voice.

### Changes made during review

- Compare with a captured submitted attempt rather than mutable form values.
- Invalidate feedback, revision, and comparison whenever any initial input changes; require resubmission.
- Clear old comparison results when revising or resubmitting.
- Label keyword matches as cues rather than demonstrated reasoning quality.
- Keep feedback hidden until the learner submits an attempt.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create an AI rehearsal partner that listens to or reads a learner's argument, identifies the claim-evidence-reasoning structure, poses a counterargument, and gives process-focused feedback. It should never write the final speech by default and should make uncertainty and source quality visible.

### Representative use case

A learner preparing a school debate gives a two-minute opening statement. The coach asks one skeptical follow-up, highlights an unsupported inference, and invites a revised response before showing any model language.

### Questions worth carrying forward

- Does repeated AI rehearsal improve live performance with a human audience?
- Which feedback prompts strengthen reasoning without homogenizing student voice?
- How should the system handle controversial topics or biased source material?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [McGaghie, W. C., et al. Does simulation-based medical education with deliberate practice yield better results than traditional clinical education? Academic Medicine.](https://doi.org/10.1097/ACM.0b013e318217e119) (2011)  
Simulation, deliberate practice, and repeated performance with feedback.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [UNESCO. AI Competency Framework for Students.](https://www.unesco.org/en/articles/ai-competency-framework-students) (2024)  
Student AI literacy, critical judgment, and co-creation.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to construct, defend, and revise an evidence-based argument in real time, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: learner, coach or teacher, peers/audience, source materials, AI rehearsal partner, and debate norms. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: argument quality, response to counterarguments, source use, oral confidence, transfer to live debate, and reliance on AI wording. A key disconfirming signal is: fluency improves but original reasoning, source judgment, or authentic voice declines.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
