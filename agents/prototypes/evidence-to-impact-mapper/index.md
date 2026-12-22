# Evidence-to-Impact Mapper

[Source on Capability Matters](https://capabilitymatters.org/prototypes/evidence-to-impact-mapper/)

Problems → Prototypes · LENS Canonical

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#lens-canonical-05) 

## What is this resource?

A planner that distinguishes activity, capability, transfer and operational impact. It organizes entries and checks evidence categories without evaluating measure quality or estimating effects.

## How should I use it?

1. Name the operational decision, needed capability and proposed activity. Select an evidence type and state an observable criterion.
2. Plan a transfer check, comparison and rival explanation. Build the map, inspect its claim limits, and download the plan.

## How does this connect to LENS and learning engineering?

This applies evidence-centered evaluation to LENS capability claims. Completion, independent performance and operational impact require different evidence; a before-and-after change must be examined alongside competing explanations.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Organizations often know who completed training but cannot tell whether the targeted capability changed, transferred to work, or contributed to the operational outcome that justified the intervention.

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

Explain how a design could help people Specify the operational decision the evidence must support and the claim being tested, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/evidence-to-impact-mapper/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

## Plan what would count as evidence

Start with a decision your team needs to make. Map what learners will demonstrate, then name what could make the apparent effect misleading.

The filled example is fictional. This planner organizes your entries and checks your selected evidence types. It does not evaluate the quality of your measures or estimate causal effects.

1\. Outcome and capability Operational outcome and decision Observable capability needed Proposed learning activity 

2\. Evidence near the learning activity Primary evidence type What will you observe, and when? Criterion that would support or challenge the capability claim 

3\. Transfer and rival explanations Transfer check Transfer observation and timing (required when planned) Comparison design A rival explanation to investigate 

Why this design? 

Measurement is part of the design, not a post hoc dashboard. The prototype should make causal claims smaller and clearer, distinguish capability evidence from operational outcomes, and preserve uncertainty when attribution is weak.

What are we testing? 

Making the links between practice, observable capability, transfer, and operational impact explicit will help teams choose evidence that can challenge their intervention.

What would change our minds? 

Teams complete the planner but retain completion-only measures, ignore rival explanations, or make the same impact claims regardless of the evidence collected.

What should we instrument? 

Compare the original measurement plan with the revised plan, check whether measures are collected, and ask an independent reviewer which claims the resulting evidence supports.

Critical review of this working prototype

**Strongest assumption:** An explicit evidence chain makes unsupported impact claims easier to recognize before deployment.

**Likely failure:** A completed form or a selected performance label can create an appearance of rigorous measurement without an adequate task or comparison.

**Test that could change the design:** Compare original and revised measurement plans using independent reviewers, then check whether teams collect disconfirming evidence and narrow claims when needed.

**Non-AI comparison:** A paper logic model with a measurement reviewer and a rival-explanations checklist.

**Evidence to collect:** Measure changes in work samples, transfer checks, comparison logic, and claim restraint, not form completion.

**Human control and access:** User selections are self-descriptions; the tool does not validate a measure, estimate an effect, or establish attribution.

### Changes made during review

- Separate participation, self-report, and direct performance evidence.
- Require a described transfer observation when one is selected.
- State limits for absent, before/after, and concurrent comparisons.
- Invalidate the export when inputs change; include the stated performance criterion in the download.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Build an AI-assisted measurement planner that begins with a system outcome, maps the human capability hypothesized to influence it, proposes observable proximal and transfer measures, and surfaces rival explanations before deployment.

### Representative use case

A service team wants to reduce repeat customer escalations. Instead of treating course completion as evidence, the tool links a specific diagnostic capability to scored work samples, field observations, and downstream escalation patterns.

### Questions worth carrying forward

- What evidence would convince us the capability changed?
- What outcome is close enough to the intervention to attribute reasonably?
- Which rival explanations would make the apparent effect disappear?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [Hattie, J., & Timperley, H. The Power of Feedback. Review of Educational Research.](https://doi.org/10.3102/003465430298487) (2007)  
Feedback design and evidence-producing practice.
- [Barnett, S. M., & Ceci, S. J. When and where do we apply what we learn? A taxonomy for far transfer. Psychological Bulletin.](https://doi.org/10.1037/0033-2909.128.4.612) (2002)  
Transfer as a design and evaluation target.
- [National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://doi.org/10.6028/NIST.AI.100-1) (2023)  
Risk, governance, measurement, and accountable deployment.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Specify the operational decision the evidence must support and the claim being tested.
2. 02  

**Map**  
Build a causal map linking intervention, learner behavior, capability, context, and system outcome; name rival explanations and measurement threats.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine work samples, transfer measures, operational indicators, comparison logic, subgroup checks, and stopping rules for claims the evidence cannot support.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
