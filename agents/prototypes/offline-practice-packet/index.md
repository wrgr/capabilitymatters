# Low-Bandwidth AI Support for Small and Rural Schools

[Source on Capability Matters](https://capabilitymatters.org/prototypes/offline-practice-packet/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-3268) 

## What is this resource?

A deterministic worksheet builder that blanks selected terms in exact approved source sentences and adds explanation and transfer prompts.

## How should I use it?

1. Paste approved source statements and select terms copied from them; choose guided or independent support.
2. Build and inspect the learner packet and separate teacher guide, then download them. Saved text works offline; the website itself is not cached offline.

## How does this connect to LENS and learning engineering?

This couples instructional scaffolding with a connectivity constraint. LENS asks whether source fidelity, preparation burden and independent explanation improve together; filling blanks alone cannot establish conceptual understanding or transfer.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

AI-enabled learning tools are often designed around reliable broadband, abundant devices, and specialist support. Those assumptions can make the technology least usable in the schools where access to expert instruction and staff capacity are already constrained.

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

Explain how a design could help people deliver and adapt high-quality instruction despite limited infrastructure, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/offline-practice-packet/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

A deterministic worksheet builder: it blanks your selected terms in exact source sentences and adds explanation and transfer prompts. It cannot verify curriculum facts or reading level. Download the learner packet and separate teacher guide; saved text files work offline. This website is not cached offline and does not synchronize.

Configure your draft Source title / curriculum reference Paste approved source statements, one per line (up to 12 lines) Target words or phrases copied from the source, one per line (up to 6) Practice support 

Why this design? 

The goal is not 'AI access' but improved instructional capacity under real constraints. Human-centered design requires explicit modeling of infrastructure, teacher time, local curriculum, and data risk alongside learner needs.

What are we testing? 

Source-linked exercises reduce preparation time without lowering instructional quality in low-connectivity settings.

What would change our minds? 

Teachers spend more time repairing packets than writing them, or learners recall terms without explaining or transferring concepts.

What should we instrument? 

Compare preparation time, source fidelity, explanation quality, new-example performance, and success opening a saved packet offline. No telemetry is collected.

Critical review of this working prototype

**Strongest assumption:** Literal source-grounded exercises save teacher preparation time while supporting explanation and transfer under limited connectivity.

**Likely failure:** Cloze recall is mistaken for understanding, an unmatched term produces invented content, or users expect the website to load offline.

**Test that could change the design:** Time a teacher preparing and repairing this packet versus a manual worksheet, then test learners on a new example. Open the saved text with networking disabled. Reject if repair costs exceed savings or only term recall improves. Next smallest prototype: one teacher-reviewed science packet used on paper.

**Non-AI comparison:** Copy approved source notes into a printed worksheet with teacher-authored retrieval and explanation questions.

**Evidence to collect:** Preparation plus repair time, exact source fidelity, explanation quality, novel-example transfer, and saved-file opening success; no automatic learning scores or telemetry.

**Human control and access:** Source facts, reading level, rights, and contextual suitability require teacher judgment. The source remains in the learner packet for supported practice, so this is not a secure assessment. No caching or synchronization is implemented. Oral and paper responses are supported.

### Changes made during review

- Separated teacher keys from learner downloads and cited the exact source line for every answer.
- Rejected unmatched/partial-word targets, duplicates, and oversized source line sets rather than fabricating or silently truncating.
- Critical review identified term-only lines as unusable exercises; added a context guard and regression assertion.
- Kept explanation and transfer prompts at both support levels and explicitly limited offline claims to downloaded text files.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Prototype a low-bandwidth, teacher-first AI assistant that works from locally cached curriculum materials, generates offline-ready practice and explanations, and synchronizes only when connectivity is available. High-stakes decisions stay with educators, and the design includes a non-AI fallback.

### Representative use case

A small secondary school with intermittent internet uses the assistant to prepare differentiated science practice packets and teacher discussion prompts from an approved local curriculum set.

### Questions worth carrying forward

- What useful functions still work with weak connectivity?
- Does the tool reduce teacher preparation time without lowering instructional quality?
- Are learning gains comparable when the AI is intermittently available?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [UNESCO. Guidance for Generative AI in Education and Research.](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research) (2023)  
Ethical/pedagogical guardrails for generative AI.
- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.
- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [Amershi, S., et al. Guidelines for Human-AI Interaction. CHI 2019.](https://doi.org/10.1145/3290605.3300233) (2019)  
Human-AI interaction design and calibrated reliance.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to deliver and adapt high-quality instruction despite limited infrastructure, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: learners, teachers, local curriculum, devices, connectivity, school leadership, AI assistant, and offline workflow. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: teacher time, task quality, learner performance, uptime dependence, equity of access, and fallback success. A key disconfirming signal is: the system saves time only when connectivity and technical support are already strong.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
