# An AI Academic Navigator for Two-Year Colleges

[Source on Capability Matters](https://capabilitymatters.org/prototypes/academic-navigation-practice/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-8940) 

## What is this resource?

A navigation rehearsal grounded in authored, fictional college policies and source records. It provides no live institutional advice.

## How should I use it?

1. Read the student situation, inspect the available policy source, and choose the next action with a rationale.
2. Compare the revealed consequence with the policy conditions and identify when a real case would need an authorized adviser.

## How does this connect to LENS and learning engineering?

The capability is finding and interpreting the right source under stated conditions. LENS treats reliable information and escalation routes as part of performance, so memorizing an answer without checking applicability is insufficient.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Students in open-access and two-year institutions often navigate fragmented academic, financial, technology, and support systems while balancing work and family responsibilities. Generic AI can provide 24/7 help but may confidently invent institutional rules or conceal where human support is necessary.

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

Explain how a design could help people navigate institutional systems and make informed next-step decisions, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/academic-navigation-practice/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Local practice controls 

## Fictional college navigation practice

These authored cards are approved only for this exercise. They describe no real institution. This tool selects cards and prepares questions; it cannot answer institutional policy questions or contact an office.

### F1 · Fictional catalog

The published course schedule lists meeting times and delivery format. An advisor helps learners check program sequencing.

### F2 · Fictional enrollment guide

Before changing enrollment, ask advising about progress and the aid office about any funding implications. These offices provide the binding answer for the learner’s circumstances.

### F3 · Fictional access services guide

Access services explains its request process privately. Do not put personal records into this practice tool.

Choose a topic (you can override this at any time) Practice question Prepare a next step 

Use invented or non-identifying details. Nothing is saved automatically. Downloads contain your text; you decide whether to share them.

Why this design? 

The learning goal is institutional self-navigation: knowing what to ask, how to interpret information, and when to seek human help. Human-centered AI design requires calibrated confidence and clear boundaries.

What are we testing? 

Visible sources and human referrals help students choose a safe next action.

What would change our minds? 

Students still treat fictional source cards as real rules or avoid necessary human support.

What should we instrument? 

Compare referral accuracy and explanation of next steps with a static office directory; no telemetry is collected.

Critical review of this working prototype

**Strongest assumption:** Visible fictional source cards improve safe self-navigation compared with a static office directory.

**Likely failure:** A schedule selection can hide an enrollment or funding question; readers may mistake practice cards for actual college rules.

**Test that could change the design:** Give learners ambiguous schedule/drop questions and an office-directory control. Reject the design if learners act without verification or cannot identify the responsible office.

**Non-AI comparison:** An accessible printed office directory with example questions and phone/in-person routes.

**Evidence to collect:** Observe correct referral, teach-back of next action, and later successful human follow-through; clicks are not learning. No telemetry is collected.

**Human control and access:** Keyword routing can miss paraphrases and other languages. All outputs retain source scope and human verification; no institutional policy, eligibility, or clinical decision is made. Downloads are user-controlled and may include private text.

### Changes made during review

- Added sensitive-question override independent of topic selection.
- Kept all fictional approved sources visible before use.
- Added unsupported and wellbeing routes, verification checklist, and understanding prompt.
- Disabled all form controls in server markup until local handlers are installed, preventing no-JavaScript GET submission of entries.
- Restored the full eight-step path from shared metadata without changing shared files.
- Smallest next experiment: observe a human-reviewed teach-back using an unseen institution directory.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create a retrieval-grounded academic navigator using only approved institutional sources. It explains options, checks understanding, and escalates financial aid, disability, mental health, or policy-sensitive questions to people rather than making decisions.

### Representative use case

A working adult asks how dropping one course might affect progress. The navigator identifies the relevant institutional resources, explains which variables matter, and routes the student to the appropriate office for a binding answer.

### Questions worth carrying forward

- Which questions are safe to automate?
- Does the navigator improve successful follow-through, not merely chat satisfaction?
- Are nontraditional learners using and trusting the system equitably?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.
- [UNESCO. Guidance for Generative AI in Education and Research.](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research) (2023)  
Ethical/pedagogical guardrails for generative AI.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [CAST. Universal Design for Learning Guidelines, Version 3.0.](https://udlguidelines.cast.org/) (2024)  
Accessibility, learner agency, multiple representations, and barrier-aware design.
- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to navigate institutional systems and make informed next-step decisions, not simply low engagement, low tool use, or a workflow inconvenience.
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
Predefine evidence: correct action, successful referral, resolution time, hallucination rate, trust calibration, and access by learner group. A key disconfirming signal is: usage is high but students still miss deadlines, choose wrong actions, or avoid human support when needed.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
