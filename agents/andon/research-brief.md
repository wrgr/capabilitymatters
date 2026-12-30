# Beyond the Andon Cord — Research Brief

[Source on Capability Matters](https://capabilitymatters.org/andon/research-brief.html)

[ Capability Matters ](https://capabilitymatters.org/) 

Menu 

[Approach](https://capabilitymatters.org/approach/) [Cases](https://capabilitymatters.org/learning-map/?type=case) [Activities](https://capabilitymatters.org/learning-map/?type=activity) [Teaching](https://capabilitymatters.org/learning-map/?type=teach) [Learning Map](https://capabilitymatters.org/learning-map/?reset=1) [Read the casebook (PDF)](https://capabilitymatters.org/capability-matters-casebook-draft.pdf) [My notebook](https://capabilitymatters.org/learning-notebook/) 

RESEARCH BRIEF · 7 OCTOBER 2026

Beyond the Andon Cord: The Management System Behind the Signal

## What is this resource?

A historical research brief distinguishing Andon source evidence, interpretation and proposed simulation design.

## How should I use it?

1. Read the statement of purpose and source synthesis, then follow the primary references before applying the interpretation to a workplace.
2. Compare a management obligation in the brief with the corresponding action and measure in the Andon simulation.

## How does this connect to LENS and learning engineering?

The brief connects a visible signal with the system’s obligation to provide timely help. LENS asks how the combination of workforce capability, authority and support changes performance; installing a signal alone cannot establish improvement.

- [Try the Andon Operations Lab](https://capabilitymatters.org/andon/)
- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

Purpose: inform a logistics prototype and a React decision game. Evidence, interpretation, and proposed design are distinguished below.

**The principle most relevant to this project**

People doing the work are expected to expose abnormalities. Management must make that possible and provide timely help. The cord makes this reciprocal obligation operational. Its technical foundation is _jidoka_: detect abnormalities and build quality into the process.

This is a synthesis of Toyota’s account and John Shook’s firsthand description, not an official Toyota quotation. \[1, 2\]

## 1\. What sits underneath Andon?

**Evidence: jidoka.** Toyota describes a system that detects abnormal work and stops or contains it so defects do not propagate. Andon makes the condition visible and calls attention to it. Toyota stresses understanding and improving manual work before embedding that understanding in automation, alongside developing people who can improve the process. \[1\]

**Evidence: reciprocal responsibility.** Shook’s account of New United Motor Manufacturing, Inc. (NUMMI) describes workers’ responsibility to surface problems and management’s commitment to provide help within the work cycle. Successful work requires clear expectations, training, tools, and support. His account also connects changes in everyday behavior with changes in culture. It is participant testimony, not a controlled causal study. \[2\]

**Evidence: work as a hypothesis.** Spear and Bowen’s research treats specified activities, connections, and pathways as hypotheses tested in operation. Deviations reveal limits in the current design; improvement involves disciplined experiments. Standardization makes a discrepancy interpretable rather than treating the current method as permanently correct. \[3\]

**Evidence: the wider philosophy.** The Toyota Way 2001 joins continuous improvement with respect for people. These are the pillars of that management philosophy; jidoka and Just-in-Time are the pillars of the Toyota Production System (TPS). They are related frameworks, not interchangeable lists. \[4\]

## 2\. The cord does not always stop everything immediately

In Toyota’s fixed-position assembly system, an operator signals a problem and the team leader responds. If it can be resolved within the remaining cycle, the line can continue; otherwise it stops at the designated boundary. This differs from equipment that stops automatically on detecting an abnormality. Containment must suit the hazard and process. A logistics adaptation should specify whether to hold an item, batch, task, dispatch, or wider operation. \[1, 5\]

## 3\. Management has work to do after the signal

The Lean Enterprise Institute describes frontline management as creating conditions for reliable work and improvement, with prompt support when Andon calls for help. A visible board is only useful if the response can be relied upon. \[6\]

**Design interpretation:** the complete loop is an explicit expected condition, early signal, named responder, appropriate containment, investigation where the work occurs, a tested countermeasure, verification, and a revised standard. Restoring flow closes an incident; reducing recurrence requires an additional learning loop. The signal should summon assistance rather than merely create a ticket.

| Superficial implementation                | Principle-preserving implementation                                  |
| ----------------------------------------- | -------------------------------------------------------------------- |
| Install an alert button.                  | Define what triggers it, who responds, and by when.                  |
| Reward fewer alerts.                      | Check reporting, downstream escapes, and recurrence together.        |
| Have a specialist rescue every exception. | Support recovery and develop the worker’s diagnostic capability.     |
| Declare closure when the queue clears.    | Check whether a tested change holds during repeat work.              |
| Automate an unclear process.              | Understand the work and failure conditions before automating checks. |

## 4\. Proposed logistics pilot

**Proposal, not evidence of effectiveness:** start with one repeatable workflow, such as order verification before dispatch. Specify the normal condition, deviation threshold, person authorized to signal, responder and response deadline, containment boundary, escalation path, restart evidence, and improvement owner. Observe actual work with operators before encoding these rules.

Measure time from signal to help, time to containment, downstream defect escapes, repeat occurrences per unit of exposure, and usable customer output. Assess reporting willingness alongside alert volume. Evaluate learning with an unfamiliar scenario and an explanation of the decision, not clicks, play time, or favorable game scores alone.

For an artificial intelligence (AI) tool, treat stale or unsupported recommendations as possible abnormalities. Specify what evidence supports its output and when a human must verify it. This is an application of the principles, not a claim that Toyota prescribed this AI architecture.

## 5\. React game: Andon Operations Lab (updated)

**Current implementation:** a manager monitors incoming orders, deadlines, station queues, help requests, customer reports, and a finite pool of responders over a two-hour fictional shift. Parameterized operator personas vary processing speed, detection, and reporting. The player can investigate, recover, release, dismiss, coach, or test and roll out a process change.

Metrics come from the order record: valid on-time deliveries divided by due orders, defect escapes, backlog, first-response time, unanswered signals, and hold order-minutes. No composite score or direct action points are used. Customer reports arrive after dispatch; full quality outcomes are revealed at shift review. A seeded replay preserves arrivals and underlying hazards for comparison.

**Model limits:** parameters and behavioral relationships are invented, not calibrated Toyota or DLA data. Recovery always succeeds when a qualified responder completes it. Trials use four synthetic challenge cases and can mislead. Relevant rolled-out changes prevent 80% of modeled exposures and add processing time. The in-game model panel documents all assumptions. This is a teaching prototype; learning and operational validity require independent evaluation.

## Sources

1. Toyota Motor Corporation. [Toyota Production System](https://global.toyota/en/company/vision-and-philosophy/production-system/). Official explanation of jidoka, Just-in-Time, and human capability.
2. John Shook (2009). [How NUMMI Changed Its Culture](https://www.lean.org/the-lean-post/articles/how-nummi-changed-its-culture/). Firsthand account of responsibility, support, and changing work behavior.
3. H. Kent Bowen and Steven Spear (1999). [Decoding the DNA of the Toyota Production System](https://www.library.hbs.edu/working-knowledge/decoding-the-dna-of-the-toyota-production-system). Harvard Business School summary of the authors’ research. This brief uses the accessible summary rather than asserting access to the full journal article.
4. Toyota Motor Corporation. [Toyota Way 2001](https://www.toyota-global.com/company/history%5Fof%5Ftoyota/75years/data/conditions/philosophy/toyotaway2001.html). Official management values.
5. John Shook (2009). [Five Missing Pieces in Your Standardized Work, Part 3](https://www.lean.org/the-lean-post/articles/five-missing-pieces-in-your-standardized-work-part-3-of-3/). Fixed-position stopping and social/technical work design.
6. Lean Enterprise Institute. [Line Management](https://www.lean.org/explore-lean/line-management/). Frontline leaders’ responsibility to support reliable work and improvement.

**Glossary:** TPS: Toyota Production System. DLA: Defense Logistics Agency. AI: artificial intelligence. NUMMI: New United Motor Manufacturing, Inc. Jidoka: built-in quality, often described as automation with a human touch. Andon: visual operating-status/help signal. Kaizen: continuous improvement. Just-in-Time: production coordinated to need, timing, and quantity.
