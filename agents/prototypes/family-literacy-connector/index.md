# A Family–School AI Connector for Literacy Support

[Source on Capability Matters](https://capabilitymatters.org/prototypes/family-literacy-connector/)

Problems → Prototypes · AILE

[← Back to this problem brief](https://capabilitymatters.org/problems-to-prototypes/#example-aile-8061) 

## What is this resource?

A builder for optional, strategy-specific family literacy activities using fixed prompts. It supplies no AI assessment or translation and sends no reports.

## How should I use it?

1. Enter a weekly target and a familiar context, then choose a strategy, time and oral or text format.
2. Prepare the home activity and inspect its download. A separate family note is optional and stays under your control.

## How does this connect to LENS and learning engineering?

Practice in familiar settings may help a strategy transfer, but opportunity and family burden are part of the design. LENS pairs learner development with accessible conditions and agency; missing family reports cannot be treated as missing competence.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Literacy support is distributed across classrooms, homes, community programs, and digital tools, yet families and educators often lack a shared picture of what the learner is practicing and how to help. AI personalization can add another disconnected layer if it is not designed around relationships and instructional goals.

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

Explain how a design could help people apply a literacy strategy across school and home contexts, and what evidence would justify another iteration.

[Learning guide & reflection →](https://capabilitymatters.org/guides/family-literacy-connector/) [Learning map](https://capabilitymatters.org/learning-map/)

Try it

This exercise runs locally using simple rules. Your entries stay on this page and clear when you reload. No AI service is called.

Fixed, strategy-specific conversation prompts adapt to your time and format. No AI assessment, translation, account, family identifier, or automatic teacher reporting. Family observations are excluded from the activity download; a separate optional note stays under your control.

Configure your draft Teacher-configured weekly target Literacy strategy Short passage, familiar story, or everyday context (omit private details) Available time Accessible format Optional explanation written by a teacher or family in a preferred language (no machine translation) Optional family observation Optional question or observation (no names or identifying details) Prepare a separate note for you to review and share? 

Why this design? 

Learning support should connect school goals to meaningful contexts while respecting family knowledge and cultural assets. The AI is a communication and scaffolding layer; the teacher and family remain the interpreters of learner needs.

What are we testing? 

Short, optional activities help families support a strategy in familiar contexts.

What would change our minds? 

Family burden rises while strategy use on an independent classroom task does not improve.

What should we instrument? 

Invite voluntary feedback on usefulness and burden; compare strategy use on new classroom texts. Missing family reports are not scored. No telemetry is collected.

Critical review of this working prototype

**Strongest assumption:** A brief strategy-specific conversation transfers literacy practice between classroom and home without burdening families.

**Likely failure:** Teachers interpret absent home reports as poor performance, or families inadvertently export private observations with the activity.

**Test that could change the design:** Compare a paper prompt and this activity over a week using voluntary burden feedback and an independent new-text task. Reject if reporting grows without better strategy use or trust. Next smallest prototype: test one oral invitation with families in their preferred language.

**Non-AI comparison:** A teacher-written take-home conversation card and optional personal conversation.

**Evidence to collect:** Observe explanations on a new classroom text; invite optional usefulness and time feedback. Do not grade participation or count messages as learning. No telemetry is implemented.

**Human control and access:** Templates do not assess responses or translate text. Human-supplied preferred-language text needs human review. No identity fields; oral, drawing, pointing, and any-language responses are allowed. Downloads remain a possible disclosure route.

### Changes made during review

- Separated activity and opt-in family note exports; story and preferred-language explanation are omitted from the sharing note.
- Defaulted observations to unobserved and explicitly distinguished that from difficulty.
- Added oral access, a three-minute stopping point, and permission to adapt or decline.
- Changed the generic teacher-guide label to an optional sharing-note label so families retain control.

This is a design and implementation review, not an empirical validation of learning outcomes.

Open the underlying design brief and iteration path

## A first prototype

Create a teacher-configured family learning companion that translates a weekly literacy target into short home activities, optional multilingual explanations, and questions families can use to notice progress. The system reports patterns back to the teacher without treating home behavior as a surveillance signal.

### Representative use case

A learner is practicing inference in short texts. The family companion suggests a five-minute conversation using a familiar story or local event, then lets the family record what was easy or confusing.

### Questions worth carrying forward

- What information is genuinely useful to families?
- How much data should flow back to school?
- Does the prototype strengthen literacy performance and family participation without increasing burden or inequity?

### Evidence anchors

These sources motivate the design; they do not validate this prototype.

- [National Academies of Sciences, Engineering, and Medicine. Promoting the Educational Success of Children and Youth Learning English: Promising Futures.](https://nap.nationalacademies.org/catalog/24677/promoting-the-educational-success-of-children-and-youth-learning-english) (2017)  
Multilingual learner design and asset-based language support.
- [Paris, D. Culturally Sustaining Pedagogy: A Needed Change in Stance, Terminology, and Practice. Educational Researcher.](https://doi.org/10.3102/0013189X12441244) (2012)  
Culture, identity, language, and inclusive learning design.
- [National Academies of Sciences, Engineering, and Medicine. How People Learn II: Learners, Contexts, and Cultures.](https://doi.org/10.17226/24783) (2018)  
Broad learning-science anchor for learner/context/system modeling and transfer.
- [U.S. Department of Education, Office of Educational Technology. Artificial Intelligence and the Future of Teaching and Learning: Insights and Recommendations.](https://www.ed.gov/media/document/ai-reportpdf-43861.pdf) (2023)  
Human-centered AI in education; governance and instructional use.
- [UNESCO. Guidance for Generative AI in Education and Research.](https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research) (2023)  
Ethical/pedagogical guardrails for generative AI.

LENS iteration cycle 

## One possible first pass

_Evaluate → Understand · 8\. Refine throughout_ 

1. 01  

**Understand**  
Validate that the real gap is the ability to apply a literacy strategy across school and home contexts, not simply low engagement, low tool use, or a workflow inconvenience.
2. 02  

**Map**  
Map the system: learner, family, teacher, community context, curriculum target, AI companion, and privacy boundaries. Identify where the capability currently succeeds, breaks down, or is masked by other constraints.
3. 03  

**Design**  
Compare an AI intervention with simpler non-AI options. Specify what the human decides, what the AI may suggest, and which tradeoffs are acceptable.
4. 04  

**Build**  
Create the smallest usable prototype around one representative task, with expert-curated content, visible uncertainty, and an easy human override.
5. 05  

**Instrument**  
Predefine evidence: strategy use, reading performance, family participation, teacher usefulness, burden, and subgroup access. A key disconfirming signal is: communication volume increases without improvement in learner strategy use or family trust.
6. 06  

**Experiment**  
Pilot with a small, representative group in a near-real setting; preserve a baseline or comparison condition and document implementation conditions.
7. 07  

**Evaluate**  
Look for capability growth and transfer, not just satisfaction or activity. Inspect subgroup patterns, human workload, errors, and unintended adaptations.
8. 08  

**Refine**  
Let the evidence change the problem model. Default back to UNDERSTAND if the assumed gap was wrong; otherwise revisit the earliest step invalidated by the evidence.
