# How agents use Capability Matters

[Source on Capability Matters](https://capabilitymatters.org/agents/)

## What is this resource?

A two-page guide to using an AI agent to investigate a work problem and propose a test. The Andon example connects a case, its sources and a practice activity.

## How should I use it?

1. Try the quoted prompt with an agent connected to Capability Matters. Open the Toyota case to compare the answer with the source record.
2. Follow the knowledge graph to the practice guide, then use the second page to check what the agent can access and where its evidence ends.

## How does this connect to LENS and learning engineering?

LENS connects human judgment to the conditions under which people work. Learning engineering makes a proposed change testable by naming a task, an observable response and a reason to revise the design.

- [LENS: capabilities and conditions](https://capabilitymatters.org/show-your-work/)
- [Learning Engineering Commons](https://lecommons.org/)

[Download the two-page PDF](https://capabilitymatters.org/agents/agent-guide.pdf) [Jump to what we share ↓](https://capabilitymatters.org/agents/#what-we-share) [MCP setup guide](https://github.com/wrgr/capabilitymatters/tree/main/mcp)

A team lead wants to know whether a new reporting system is helping. An AI agent can find a comparable case, trace the evidence and draft a small test for the team to review.

**Try this prompt** 

> “Our team flagged twice as many problems this month. Are we spotting more issues or seeing repeats? Use Capability Matters to find a case, cite sources and suggest one test.”

1. ## Find a comparable case  
The agent uses `search` to find the [Toyota Andon case](https://capabilitymatters.org/case-studies/toyota-production-system-andon-cord/). Workers could signal a problem during production. Its value depended on who answered and what they could do.
2. ## Check what the evidence supports  
With `fetch`, the agent reads the full case. [John Shook](https://www.lean.org/downloads/35.pdf) describes prompt help. Some workers interviewed by [Paul Adler](https://faculty.marshall.usc.edu/Paul-Adler/research/NUMMI%28ROB%29-1.pdf) reported pressure to avoid calling. The agent cites both accounts and explains why the number of calls alone cannot settle the question.
3. ## Follow the connections  
The `connections` tool follows links in the knowledge graph from the case to its sources, the [Andon Operations Lab](https://capabilitymatters.org/andon/) and its [learning guide](https://capabilitymatters.org/guides/andon/). The team can rehearse a response in the lab. The simulation cannot establish what happened at work.

## What the agent hands back

A short brief with citations and a proposed check. Sample ten recent alerts and ten from the prior month. Compare time to first help and count repeat problems. Ask staff which problems went unreported. The team decides what to change.

**To try it yourself,** [connect the MCP server](https://github.com/wrgr/capabilitymatters/tree/main/mcp) to your agent and paste the prompt above. Without an agent, open the case and follow the same steps in your browser.

[Read the case and source notes](https://capabilitymatters.org/case-studies/toyota-production-system-andon-cord/) [MCP Registry record](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.wrgr%2Fcapability-matters/versions/latest) [Download MCP bundle](https://github.com/wrgr/capabilitymatters/releases/latest/download/capability-matters.mcpb)

## What we share with agents

Agents can read the public collection online or use a downloadable copy through the [Model Context Protocol (MCP)](https://modelcontextprotocol.io/introduction). Both routes preserve links to the original pages so readers can check the work.

Public documents

Case studies, learning guides, experiments, design briefs, prototypes and readings. The [catalog](https://capabilitymatters.org/agents/catalog.json) gives each page a title, summary, category and source URL. [The reading index](https://capabilitymatters.org/llms.txt) links to Markdown copies.

Knowledge graph

The [JSON-LD graph](https://capabilitymatters.org/agents/graph.jsonld) shows which guide follows another, which cases exercise a competency and which sources a case cites. A source that inspired a design has a different label from a case citation. Neither establishes that a prototype works.

Evidence and limits

Cases carry competing explanations, disclosures and limits where the authors provide them. A citation points to the source. The offline bundle does not include a copy of each external paper.

Access and privacy

The server reads its bundled documents. It cannot access your saved reflections, open local files on request, run a lab or send a prompt to another service. Your agent provider handles what you enter in its chat.

Updates

When the published collection changes, a tested [MCP release](https://github.com/wrgr/capabilitymatters/releases/latest) follows the site deployment. An installed copy stays at its current version until you update it. Unlisted pages and private course materials stay out of the export.

## Study learning engineering at Johns Hopkins

The Johns Hopkins School of Education offers the [Master of Education in Learning Design and Technology](https://education.jhu.edu/masters-programs/master-of-education-in-learning-design-and-technology/). Its [Learning Engineering for Next-Generation Systems (LENS) concentration](https://education.jhu.edu/masters-programs/master-of-education-in-learning-design-and-technology/learning-engineering-next-generation-systems-concentration/) explores how people and systems perform together.

[capabilitymatters.org/agents/](https://capabilitymatters.org/agents/) [MCP installation guide](https://github.com/wrgr/capabilitymatters/tree/main/mcp)
