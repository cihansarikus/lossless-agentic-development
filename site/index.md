---
layout: default
date: 2026-12-14
title: "Building with AI Coding Agents without Losing Context (LAD)"
description: "Your AI coding agent forgets your rules, copies legacy code or says tests pass when they do not? An agentic software development methodology that keeps context."
image:
  path: /assets/share-card-en-v3.png
  width: 1200
  height: 630
  alt: "Lossless Agentic Development (LAD): agents write, humans decide, nothing gets lost"
faq:
  - q: "My AI coding agent forgets my project rules and yesterday's decisions in every new session. What should I do?"
    a: "Write rules and decisions into a versioned, shared knowledge base that the agent reads in every session, and keep rules, references, drafts and decisions apart. See Part 1."
  - q: "My CLAUDE.md or AGENTS.md has grown too long and the agent skips rules. How do I fix it?"
    a: "Keep only the few rules needed in every session in the root instruction file, plus a table that says which file to open for which kind of work. Start long documents with a summary. See Part 1."
  - q: "The agent copies old or half-finished code as if it were the pattern to follow. How do I stop that?"
    a: "Treat existing code as a reference, not as unquestioned truth. The agent reports the existing structure first, and the developer decides whether to continue, refactor or delete. Separate patches from design. See Part 2."
  - q: "The agent fixes one place and breaks another. What helps?"
    a: "Have the agent read the code in full before changing it, run an impact analysis, and write the test first when behavior changes. See Part 2."
  - q: "We keep fixing the same bug again and again. How do we break the cycle?"
    a: "Fix the root cause, not the symptom. When the same patch shows up a third time, treat it as a design finding and protect the permanent fix with a guard test. See Part 2."
  - q: "The agent builds exactly what I asked for, but it was not what I actually needed. How do I catch that earlier?"
    a: "Confirm the design before any code is written. The agent presents options, the developer chooses, and the chosen design is written down. See Part 3."
  - q: "The agent says it is done or that tests pass, and I cannot tell whether that is true. How can I trust it?"
    a: "Do not treat a statement as evidence. At closing, build and test results are shown as command output, tests are run independently, and every claim carries an evidence level. See Parts 3 and 4."
  - q: "Human approval on every step slows us down, and without it mistakes slip through. Where is the balance?"
    a: "Use a small number of gates and write down each gate's exemptions up front. Work that touches security gets no exemption from the security questions. See the gate map in Part 3."
  - q: "AI code review produces too many false alarms and I cannot trust its findings. What should I change?"
    a: "Split the review into review agents that each focus on one topic (lenses) and have a separate agent, which does not see the reasoning, score each finding. That is how false positives get filtered out. See Part 4."
  - q: "Every developer's AI agent behaves differently on the same team. How do we make it consistent?"
    a: "Keep the rules in a shared knowledge base and distribute the agent settings (plugins, permissions, skill mapping) to the team. See Part 5."
  - q: "My AI coding agent hallucinates: it writes about a function, a test or a source that does not exist. How do I deal with that?"
    a: "No process removes hallucination entirely. Reduce its causes: have the agent read the code instead of guessing. Catch what remains: every claim carries an evidence level, a separate agent that does not see the reasoning scores the findings, and research output is verified at the source. See Parts 2 and 4."
  - q: "Is there an end-to-end method for working with AI coding agents on a new or existing (legacy, brownfield) codebase?"
    a: "This article describes one: a knowledge base, human-in-the-loop decision gates, layered review and evidence. Part 6 says where to start, step by step."
lang: en
locale: en_US
seo:
  type: Article
permalink: /
---

# Lossless Agentic Development (LAD): Building with AI Coding Agents from Day One to Day One Hundred, without Losing Context or Breaking Working Code

Cihan Sarıkuş · [Türkçe](tr/)

An approach to developing a new or existing (legacy, brownfield) codebase with AI coding agents (Claude Code, Cursor and similar) without losing context or breaking working code.

**Agents write, humans decide, nothing gets lost.**

## Where Did This Article Come From?

AI agents made day one of a software project easy. Standing up a working application in an empty repo is now fast. The hard part starts after that first day.

We saw this in our own review process. We wanted to know how many times we had written the same warning, so we went back and scanned the comments on closed MRs/PRs (merge requests / pull requests). One problem topped the list. Agents treated the half-finished structures they found in the codebase as examples and carried them into new work. And on every new change, we had to write the same warning again from scratch.

The agents could already write code. What was missing was a way for the decisions we made yesterday to reach today's session. In this article I describe the engineering setup we built to prevent the loss of decisions and context, and how you can adapt it to your own projects.

A short note on terminology. **"Lossless"** here does not mean a context compaction technique. It means that four things (context, behavior, decisions and findings) are not lost across sessions, people and time. Another article has used the abbreviation LAD for "LLM Assisted Development". This article has nothing to do with that concept.

**In short**

- **Context breaks between sessions, over time and between people.** The first step is to write rules and decisions down in one place the agent can reach in every session, separated by type.
- **Shipping a first version in an empty repo is easy, but changing an existing system without breaking it is hard.** The agent takes existing code as its example, good and bad alike. That is why you need impact analysis, a separation between temporary patch and permanent design, and tests that protect decisions.
- **Whoever verifies the work must not see the reasoning behind it (blind verification).** The human makes the decision. Verification is done by another agent or another developer who has not seen the reasoning.
- **Review is not a single step but seven layers.** These layers run from closing checks to the periodic system-wide audit.
- **Narrative is not evidence.** Code comments, test names, commit messages and MR/PR descriptions do not count as evidence on their own. Every finding is reported together with concrete output that shows how it was verified.
- **The structure is the same for one person and for a team.** Working alone, you record the decision today and later check the change against that record. On a team, another developer does the check.

## Where to Look for Your Problem

If you came to this article with a problem, the table below points you to the right part.

| The Problem You Have | What This Article Suggests | Where? |
| --- | --- | --- |
| Every new session, the agent has forgotten my project rules and what I decided yesterday (no persistent memory across sessions). | Write rules and decisions into a knowledge base the agent reads in every session | [Part 1](#part-1) |
| My CLAUDE.md or AGENTS.md has gotten too long and the agent skips rules. | Put the summary first and keep only pointers in the root file | [Part 1, summary first](#summary-first) |
| The agent keeps copying old or half-finished code into new work. | Have it question existing code, and separate patch from design | [Part 2, item 3](#existing-code) |
| The agent fixes one thing and breaks another (regressions). | Read first, run an impact analysis, write the test first | [Part 2, impact analysis](#impact-analysis) |
| We keep fixing the same bug. | Find the root cause and lock in the permanent fix with a guard test | [Part 2, item 5](#recurring) |
| The agent writes about a function, a test or a source that does not exist as if it did (hallucination). | Read before editing, state every claim with its evidence, verify independently | [Part 2](#read-first) and [Part 4](#part-4) |
| The agent does what I asked for, but it turns out that's not what I wanted (wrong requirements). | Design confirmation before code | [Part 3, design confirmation](#design-confirmation) |
| The agent says "done" and "tests pass", but I can't tell whether that's true. | Closing check and evidence level | [Part 3](#flow) and [Part 4](#evidence-level) |
| Approving every step slows us down, but when we don't, mistakes slip through (human-in-the-loop checkpoints). | The gate map and exemptions | [Part 3, the gate map](#gate-map) |
| AI review produces too many false alarms (false positives) and I can't trust its findings. | Review agents that each focus on one topic (lenses) and independent scoring | [Part 4, independent scoring](#independent-scoring) |
| Everyone on the team gets different behavior from their agent. | A shared knowledge base and distributed agent settings | [Part 5](#agent-settings) |
| We want an end-to-end method for working with coding agents on a new or existing (legacy, brownfield) codebase. | Step-by-step adoption | [Part 6](#part-6) |

## Two Core Problems: Broken Context and Day One Hundred

We are building a product. Our engineering practices, such as requirements analysis, system design, testing, review and decision records, were in place before AI. We did not replace those habits with AI. We put AI inside them. Today agents write most of the code. Humans decide what gets written, how it is verified and what is accepted.

We ran into two problems along the way. Neither was about whether the agent could write code.

![Context breaks between sessions, and by day one hundred existing code breaks as it changes](assets/diagrams/two-problems-en.svg)

### Problem 1: Context Breaks

If in one session you explain your layer boundaries, your approach to error handling and which library you chose and why, the agent produces work that fits your standards. But the context you passed on does not carry over to the next session on its own. The session you open tomorrow does not know about today's decision. Three months from now, you will not remember why you made that decision either. Parallel sessions and subagents do not see each other's context. So even when you work alone, you are really working with many "teammates". Every new session, every month that passes and every parallel agent is one of them.

On a team the problem multiplies. Four developers' four agents work from four different rule sets. Each agent is consistent within its own session, but the codebase as a whole becomes inconsistent. One module handles errors one way, its neighbor another. One developer's agent deletes a pattern while another's copies the same pattern somewhere new.

The outcome is the same in both cases. As far as the next session is concerned, a decision that stayed in a chat, a meeting or someone's head was never made.

### Problem 2: Day One Is Easy, Day One Hundred Is Hard

Building a product with an agent in an empty repo is fast and fun, because there is no system to break yet. The trouble starts on day one hundred. The codebase has grown. Half-finished structures, code written for an old need, and modules that depend on each other have piled up. Every feature and every bugfix now lands on top of something that already exists.

The agent's weakness here is that it takes existing code as its example. It takes a well-designed architectural pattern, a half-finished experiment and a temporary patch as references with equal weight, and spreads the technical debt across the whole project. Nor does it analyze, unprompted, the effects outside the code it touches. The result is familiar. You are left with either an MR/PR that works on its own but breaks something elsewhere in the system, or temporary patches piled on top of each other.

> "It works" and "it broke nothing" are different claims. The agent proves the first one easily. The second one needs a method.

> **Alone or as a team?** This article describes one structure. A developer working alone can set it up today. When the project becomes a team effort, the same structure scales without changing. When you work alone, it gives you a memory across sessions and months, and independent verification where there is no second pair of eyes. You make a decision today, and tomorrow's session checks the change against that written decision. On a team, the same structure manages shared rules across people, conflicts in parallel work, the protection of shared infrastructure, and decision ownership. **Shared infrastructure** is the core infrastructure that several products use in common (the framework layer, common libraries, shared service components), and Part 5 covers it.

### What Did We Find in the Field?

Back to the review comment scan from the introduction. When we ranked the findings by severity and frequency, the problem at the top was treating a structure that was half-finished, or outside the scope of the task at hand, as an example and extending it. This is where the two problems above meet. With no written rule, the agent mistook the leftover for a pattern, and instead of changing the day-one-hundred code without breaking it, it multiplied the leftover.

## What Is LAD, and What Is It Not?

I named the approach we built to address these two problems Lossless Agentic Development, or LAD for short. The "lossless" in the name is a design goal, not a guarantee. The goal is that nothing gets lost silently while we benefit from the speed of agents. This article describes three mechanisms that prevent loss and make what has been lost visible. They are the knowledge base, the evidence rules (Part 4) and the human decision (human-in-the-loop, Part 3). The table below lists the four things that must not be lost and how each one is protected.

| What Is Protected | How Is It Protected? | Related Part |
| --- | --- | --- |
| **Context** | Rules and decisions are kept in a single place, separated by type. | Part 1 |
| **Behavior** | Impact analysis, questioning the existing structure, separating patch from design, and protecting decisions with tests. | Part 2 |
| **Decision** | The human makes the decision and writes it down. Gates sit where the risk is. | Part 3 |
| **Finding** | Narrative does not count as evidence. No finding is deferred without evidence or silently closed. | Part 4 |

Parts 1 and 2 answer the two problems. Part 1 keeps context from breaking between sessions, and Part 2 keeps existing code from breaking as it changes. Parts 3 and 4 describe the gates and the review that keep these rules from being skipped. Part 5 describes how the same structure works on a team, and Part 6 where to start in your own project.

You can jump to each part from here.

- [Part 1 · Context Is Not Lost](#part-1)
- [Part 2 · Behavior Is Not Lost](#part-2)
- [Part 3 · Decisions Are Not Lost](#part-3)
- [Part 4 · Findings Are Not Lost](#part-4)
- [Part 5 · From Individual Work to Team Scale](#part-5)
- [Part 6 · A Step-by-Step Plan for Applying It in Your Own Project](#part-6)
- [Mistakes to Avoid, the Literature, and What We Gained](#closing)

The diagram below shows the flow of a piece of work from start to finish and the points where the human decides.

![The agent produces, the human approves the task, chooses the design and decides on findings](assets/diagrams/end-to-end-flow-en.svg)

We call this flow the **work loop**. It is covered in detail in [Part 3](#flow).

> LAD is not a standard. It is an approach that has been applied to a real product, over months and with more than one developer, and given a name.

**Knowledge that cannot be found is effectively lost.** So "lossless" does not mean archiving every detail at random. It means structuring knowledge so that it can be found again and loaded into context. We keep hundreds of documents readable with the "summary first" rule, put each file's type, status, source and date at the top, and keep agent outputs as permanent records.

### What Does "Done" Mean?

Work that will be built on is not done once it has produced a result. It is done when the context, decisions and evidence behind that result are recorded in a form the next session can find and use. A one-off experiment falls outside this definition, because storing its context is waste. For humans this definition is an ideal, because part of the context lives in their heads. For agents it is a necessity, because once the session closes, nothing is left except what was written down.

<a id="part-1"></a>

## Part 1 · Context Is Not Lost: Writing Rules and Decisions Down in One Place

### Knowledge Base: The Agent Has No Memory, the Knowledge Base Does

We started from a simple premise. If the agent carries nothing between sessions, then everything that needs to carry over must be written down in a single place. That place must be one the agent can reach in every session, that is versioned, and that the team shares. We chose the repo as that place. Any other environment that meets the same three conditions would also work. Both agents and developers read the `.ai/` folder at the root of our repo. This folder holds hundreds of Markdown files and becomes a burden if it is not managed well. So we keep rules, observations of current usage, drafts and decisions separate.

| Folder | Scope | Style / Tone | Why Separate? |
| --- | --- | --- | --- |
| `process/` | Work loop, git and task conventions, review and finding processes, the migration runbook, the skill mapping table | Imperative | The agent applies these as rules. They are not up for debate. |
| `architecture/`, `components/` | Established structures and observations of current usage | Descriptive | "This is how it is used here" and "this is how it should be used" are not the same thing. |
| `specs/<topic>/` | Topics not yet decided (`business.md` and `technical.md`) | Candidate / Draft | Keeps the agent from applying a leaning as if it were a final decision. |
| `decisions/` | Architecture decision records (ADR) and their status (Accepted, Proposed, Deprecated, Superseded) | Decision + context | The single answer to "why is this the way it is?" |

In our first attempt we gathered all the documents in a single "documents" folder, and the agent applied every sentence it read with the same weight. A note we had made in a spec, "the leaning is in this direction", was read in the next session as a final decision and turned straight into code. A note we had made in a reference document in order to question the existing code, "this is how it was used in the existing code", got copied into new code. Our fix was to separate the document types and put each file's type, status, source and date at the top.

### The Binding Force of Knowledge: Every Document Carries Its Weight in Its Header

What matters to the agent is seeing at a glance how binding the text in front of it is. So every document carries its weight in its header. Four dimensions set that weight.

| Dimension | What Does It Say? | How Does the Agent Behave? |
| --- | --- | --- |
| **Type** | Rule, reference, discussion or decision | Applies the rule. Takes the reference as an example but questions it. Does not treat a discussion as a decision. |
| **Status** | Settled, reference (observation), Draft. For decision records, Accepted, Proposed, Deprecated, Superseded | Does not reopen an Accepted decision for discussion. At the Draft stage, does not start coding without asking. |
| **Source** | Team decision, a scan of past review comments, decision record number, citation of an external source | "It says so in the document" is not a defense. The document can be questioned too, and corrected if needed. |
| **Date** | The date of the decision and, where needed, a "from now on" note | Does not try to clean up the traces of an old decision as if they were bugs. Writes only new code to the current rule. |

The same sentence carries a different weight depending on the type of document it is in. To the agent, a "leaning" in a spec and a "decision" in a decision record do not mean the same thing, even when they are written in exactly the same words. Knowledge whose weight is not stated is either mistaken for a rule or ignored. Either way it is a loss.

### Separating the Business and Technical Streams

Every `specs/<topic>/` folder has two separate files. The business side asks "what and why", the technical side asks "how". When we kept the two in one file, technical detail drowned out the business questions and nobody asked "do we really want this".

| `business.md` (Business Requirement) | `technical.md` (Technical Design) |
| --- | --- |
| The goal under discussion | Summary (read this first) |
| Why now? (Regulation, standard, product need) | Module structure and architectural boundaries |
| Current state (exists, missing, half-finished) | Data model |
| Scope (what is included, and what is left out with the reason) | Protocol and flows |
| Decisions made (dated) | Ports and external dependencies |
| Candidate acceptance criteria | Alternatives and trade-offs |
| Open questions (awaiting a decision, needing verification, requiring a separate task) | Open technical discussions |

The "Current state" split in `business.md` (exists, missing, half-finished) turned out to be the most useful part against the day-one-hundred problem. Explicitly writing down that a structure is half-finished keeps the agent from taking it as finished and extending it. Splitting "Open questions" into three also makes it clear who will make the decision.

### The Knowledge Base and the Evidence Archive

We keep our written records in two separate places. They are the knowledge base and the evidence archive. The **knowledge base** (`.ai/`) holds rules, decisions, specs and references, that is, the curated knowledge. The agent reads it on every task, and new knowledge enters it only by human decision. The **evidence archive** (`docs/reviews/`) holds review and lens reports, research outputs, and feasibility and incident analyses. File names follow the convention `YYYY-MM-DD-<target>-<scope>-<lens>.md`. In our case both live in the repo, but any other place that is versioned and that the team can reach does the same job. The agent opens the archive only when it needs to look at the past.

We need this separation because the agent tends to apply everything it reads as if it were a rule. If a suggestion in a research report enters the knowledge base without anyone accepting it, the agent treats it as a decision in the next session.

### The Life Cycle of a Decision

A new topic is first opened for discussion under `specs/`. Once the decision is clear, an ADR is written. The ADR waits as Proposed at first, and when the team approves it, it counts as Accepted. When the implementation is complete, a summary of the resulting established structure goes into the reference folders. Two rules in this cycle bind the agent. It does not reopen an Accepted decision for discussion on its own initiative, and on a Draft topic it asks before starting implementation.

Being lossless also means keeping track of wrong decisions. An unrecorded wrong decision spreads through the codebase, and because nobody can explain its reasoning, nobody dares to touch it. A recorded wrong decision, by contrast, sits in one place together with the assumptions it rests on and its evidence level. When one of those assumptions stops holding, you can see which decision is affected.

So Accepted status is not a wall against objections. It is where objections get filed. Noticing that an assumption has broken does not depend on any one person paying attention. Whenever the agent sees, in any task, that an assumption behind a decision no longer holds, it records this as a finding on that decision's record. System-wide audits that run at regular intervals and do not depend on a diff (Part 4) also look for places where rule text and code have drifted apart. The agent cannot change the decision on its own. Whether to reopen it is up to a human. A decision that is changed is not deleted. The reason it was wrong stays on record together with the decision that replaces it, so that the same path is not tried a second time.

![A decision starts as discussion, binds once accepted, and leaves a trail when it changes](assets/diagrams/decision-lifecycle-en.svg)

[Duncan Davidson](https://www.oreilly.com/radar/coding-agents-love-decision-records/) stated the same principle independently in a post from his blog, republished on O'Reilly Radar in 2026. "Treat accepted ADRs as binding. Proposed ADRs are non-binding context. Superseded ADRs are historical context and do not govern current work." His suggestion for conflicts also matches ours. "stop and discuss… propose the change." Our rule had entered our repository in April 2026, and Davidson's post appeared on O'Reilly in October 2026. The two were written without either side knowing about the other. Davidson also points out that agents may apply written decisions more strictly than humans do.

When we drop a rule, we do not silently delete it. We record what the old rule was, why it changed, and that the new rule applies only from now on. So when the agent comes across an old behavior in the codebase, it recognizes it as the trace of an old decision, not as a bug to be fixed.

### How Does Knowledge Enter the Knowledge Base?

The knowledge base is fed by the work itself, and every channel into it has its own gate.

| Channel | Source | Gate |
| --- | --- | --- |
| **Recurring mistake** | Review comments (if you work alone, your bugfix and revert history) | Goes through the severity × frequency ranking. It is added to the checklist, and each item links to the actual comment it came from. |
| **Decision** | Brainstorming and spec discussions | Needs human approval. It goes into the decision record, and the related spec is closed. |
| **Research and audit** | Research agents, periodic audits, external sources | A citation (link, date, version) is required. It is verified first, then written to the evidence archive. A human decides whether it enters the knowledge base. |
| **Real event** | Incidents, vulnerabilities that were caught, findings that slipped through | The root cause is written down and turned into a rule or a test. |
| **Work silently left behind** | Everything waved through with "it will do for now" | It is tied to a task. Every deferral left without a task is a finding. |

Not every fix goes into the knowledge base. A bugfix's task and commit stay where they are. What goes into the knowledge base is what the fix taught us, that is, the root cause turned into a rule, a test or a checklist item.

Every new rule has a cost in the agent's context window. So before adding a new rule, the question we ask ourselves is not "does it look good" but "which mistake or decision did this rule come from".

### From Recurring Comments to Permanent Rules

The most valuable source of rules is your own history. If you are on a team, that source is your review comments. If you work alone, it is your bugfix and revert history. We analyzed the comments on closed MRs/PRs, grouped the recurring patterns into themes, gave each theme a severity score, and prioritized them with the formula `severity × frequency`. The resulting **checklist** is the written form of warnings that had been given many times. Next to each item in the list is a link to the actual comment it came from. There is no room for made-up rules. The agent goes through this list before opening an MR/PR.

![The most valuable source of rules is your own history](assets/diagrams/comments-to-rules-en.svg)

#### Skill Files Cannot Override Project Rules

We have many skills for design, debugging, TDD, running tests, performance, build diagnosis and review. The challenge was bringing in the right skill at the right moment. For this we use a one-page mapping table. The left column has the type of work, the right column the skill or agent to invoke. The process skill that sets the approach (brainstorming, systematic debugging, TDD) is invoked first, then the domain skill.

The most important rule is that skill files cannot override project rules. Skills carry general rules and may make suggestions based on a test framework you do not use in your project or on another platform's commands. In a conflict, the project's rule wins. A missing skill does not stop the work. The process runs by hand under the same rules, and a note goes into the "what I did not verify" section at the end of the review report, the place where what could not be checked is written down.

> **From experience.** We once added a skill to the mapping table from a local catalog copy that was a few months old. The skill had long since been removed at the source. We now verify the catalog against its source before updating the table. A script that runs before review now also checks the age of the catalog (Part 5).

<a id="summary-first"></a>

### Summary First, Detail If Needed

The agent's context window is limited, and every unnecessary line it reads draws attention away from the critical rules. So we start every long document with a `## Summary (read this first)` section and end the summary with the sentence "Stop here unless you need the detail."

We keep the same discipline in the root instruction file (CLAUDE.md, AGENTS.md or an equivalent). It holds only the few hard rules that every session must follow, plus an index table that says "for this kind of work, open this file". A new rule goes under the `.ai/` directory first, and the root file gets a one-line pointer at most. Thoughtworks calls this technique [progressive context disclosure](https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure), and its Technology Radar moved it to Adopt in November 2026. According to the Radar, coding tools load Agent Skills the same way. They pick the skills relevant to the task first and load the detailed instructions only after that.

### How Much Gets Read, and How Does It Stay Current?

What matters is not the total size of the knowledge base but how much is loaded into context for a single task. The core loaded in every session stays small. Of the remaining documents, only the ones relevant to the task are opened, and each is read from its summary section first. If a broad scan is needed, a subagent runs it and only the result comes back to the main context.

As the knowledge base grows, the risks of **duplication** and **staleness** appear. To counter duplication we apply the single-source-of-truth principle. We write rule texts independently of the platform (without distinguishing between MR and PR). Everything specific to a platform or a tool lives in one place, and other files refer to it. If the platform changes, only that file is updated. To counter staleness we have four habits.

- Binding files carry their source and date.
- A rule we drop is not deleted. Its change is recorded along with the "from now on" note.
- Lists such as the known failing tests (Part 2, item 10) and the skill catalog are refreshed as part of review.
- Periodic audits look for stale documents independently of any diff.

### The Knowledge Base Is a Transfer of Experience

The records in the knowledge base are read by whoever takes over the work later. That may be another developer or a fresh agent session. Both are seeing that area for the first time that day. For agents this is always the case, because every session starts from zero. Whoever starts on a bugfix or on half-finished work reads these records first. The records tell them why the code is the way it is, which decision was made that day and on what grounds, which paths were tried and abandoned, and what was deliberately left out.

Code shows only "what" was done. If the answer to "why" stays only in the head of the person who made the decision, or in that day's chat, it is lost when that person leaves the team or forgets, or when the session closes. The knowledge base makes this accumulated knowledge independent of people (knowledge transfer). Because every bugfix and every new feature takes the same path, the knowledge base grows along with the work. The reasoning written down today is the context for tomorrow's work.

This structure adds the most value in changes made by a developer who does not know the module well, or by an agent entering that area for the first time. Critical points are entrusted to written rules, not to people's memory. The place the agent reads in every session spells out which paths go through the security gate, which module is no longer in use, and which setting behaves differently from how it looks. The developer does not have to know in advance that the point is critical, because the agent carries the warning in with it.

Still, we distinguish between **making the risk visible** and getting it right. The knowledge base makes the risk visible and raises the quality floor, because known problems are flagged and some of them are also checked by tests. Catching unknown mistakes is the job of the review gate. For a developer or agent who does not know the area well, the two work together. Neither is enough on its own.

> **Apply it in your own project.** Have an agent scan the comments on closed MRs/PRs from the last few months, or your own bugfix history, and extract the recurring themes. Build your first checklist from those. Then create an `.ai/` folder and put at least the rules and the decisions in separate folders. Keep your root instruction file (CLAUDE.md, AGENTS.md or an equivalent) to one page at most.

<a id="part-2"></a>

## Part 2 · Behavior Is Not Lost: Changing Existing Code without Regressions

Adding a feature to an existing system or fixing a bug in it means operating on a living organism. The rules in this part have one purpose, which is to see in advance the side effects beyond the lines a change touches and to keep a patch from becoming permanent architecture without anyone noticing.

<a id="read-first"></a>

### 1. Do Not Touch What You Have Not Read

The agent must first read the code file it is about to change from start to finish. That sounds like a basic requirement, but it is the step agents skip most often, because they usually look at only one part of the file and fill in the rest with assumptions. The rule is clear. No code file gets edited unless it has been read in full.

<a id="impact-analysis"></a>

### 2. Impact Analysis: Looking beyond the Diff

When a function signature, a service contract or a data structure is about to change, we ask "what in the system does this change break?" Focusing only on the changed lines (the diff) hides second-order and third-order side effects. We analyze the affected area in five layers.

| Layer | Where to Look |
| --- | --- |
| Code | All callers ("find references" in the language server, otherwise grep), overrides and implementations, Dependency Injection registrations |
| Messaging | Every place that publishes or consumes the event, and backward compatibility with old messages when a field is added or removed |
| Contract | HTTP DTOs, service-to-service calls, real-time channel messages, and the web and mobile clients and other services that consume them |
| Data | Tables and columns, database migration files, raw SQL queries, reporting queries, cache keys, real-time streams that read this data, etc. |
| Config | Every environment file that holds the key, secret paths and deployment definitions |

The result goes into the report as a table, and each row holds the symbol name, the places it affects and whether each one was checked. Any point that could not be checked goes straight under the heading "what I did not verify". "Nothing else uses it" is a claim in its own right, and it has to be backed by search output. If a broad scan is needed, a subagent runs it and only the result comes back to the main session.

<a id="existing-code"></a>

### 3. Existing Code Is a Reference, Not Absolute Truth

Before building on an existing structure, the agent first takes a snapshot of it and reports "this structure exists in the system, and this is its current state." Then it questions that structure against the current requirement. Was it written for an old need, is it still active, or was it left half finished? It presents the options to the developer together with the results of the impact analysis. The options are to continue with the existing structure, refactor it or remove it. The human decides, and the agent is not allowed to continue silently. This one rule directly addresses the problem behind our most frequent review comment, "do not extend the leftover".

### 4. Patch or Design?

The checklist we built from recurring review comments says "follow the existing pattern", but if the pattern is broken, following it adds to the technical debt. We resolved this dilemma with a rule. No more patching until the technical debt is on record. When a patch goes on top of a flawed or incomplete structure, the agent spells out the existing debt and the effect the patch will have, and only then does the developer decide to "let it continue". Keeping the old arrangement does not close the finding. It only puts it on record as a decision with a follow-up task and a link. If necessary, the finding states outright that "this component cannot be carried by a patch, it has to be redesigned."

<a id="recurring"></a>

### 5. A Recurring Problem Needs a Permanent Solution

With every bugfix we first ask one question. Is this a one-off, or a recurring pattern? Does the same pattern exist elsewhere, and has the same class of bug been fixed before? We prove the answer by searching git history and past review reports. If it is a repeat, we do not patch just one place. The root cause is analyzed, every affected place is identified and a permanent solution is proposed. That solution can be a shared component, a guard test, an analyzer or a checklist item. The rule comes down to this. **If the same patch arrives for the third time, it has become a design finding.**

### 6. Existing Solutions Come First

Agents find it easier to write new code from scratch than to search the existing codebase for a solution. This tendency produces a second and a third component doing the same job. So the order we follow before proposing any new structure is fixed. Does something in the shared infrastructure or in an existing component already meet this need? If not, can an existing component be extended to solve it? Only if the answer to both questions is no is a new component written. Where the agent looked is written down too, because "no existing solution was found" is also a claim that needs evidence.

<a id="red-test-first"></a>

### 7. Red Test First If Behavior Changes, Regression Baseline If It Does Not

If system behavior is going to change, a test for the new expectation is written first, and the code changes only after that test fails (goes red) for the expected reason. In a refactor that does not change behavior, the existing tests form the regression baseline, and all of them are expected to pass (stay green) just as before when the work is done. If a public contract or the database schema changes, backward compatibility and the migration steps are planned separately.

Some areas trigger additional checks automatically. For a critical write operation we look at ordering and idempotency. For real-time (websocket) streams we check reconnection and data gaps. For an externally exposed endpoint we look at authorization, rate limiting and keeping sensitive data out of the logs. These are examples from our project. Every project extends the list according to the components it uses.

### 8. Bugfixes Start with the Root Cause

When a bug shows up, the first reflex is usually to suppress the symptom, and agents are very fast at that. For us every bugfix starts with the systematic debugging skill. The root cause is found first, and then the fix is made. A fix that covers the symptom and leaves the root cause untouched is the most common source of the recurring patches described in item five.

### 9. Protecting Decisions with Guard Tests

Written rules can be forgotten over time or missed by an agent. To keep a violation of an important rule from passing silently, we turn the rule into an automated test whenever possible. Architecture boundary tests check which module may reference which. Inventory tests require every new type added to the system to be marked explicitly with the category it falls into. If the type is not marked, the test goes red and the error message tells the developer exactly what to do. That way the decision is not left to the agent's interpretation but lands in front of the developer.

### 10. Not Every Red Test Is a Regression

A large test suite always has a few red tests, and the question "did my change cause this failure?" comes up every day. To manage this we keep a **known failures baseline**. For each test the list holds its name, the reason it fails, the date and a follow-up record. Only failures that are not on the list count as findings. We compare by test name, not by the total number of failures, because the same count can hide one failure being fixed while another takes its place. A suspicious test is always run in isolation (for example, in a .NET project, `dotnet test --filter "FullyQualifiedName~TestName"`). Keeping the list up to date is part of the review too.

> **Apply it in your own project.** Add the rules "Before changing a file, read it from start to finish" and "If a function signature is going to change, first find and list every caller" to your agent instructions. Make the question "Is this a patch or design? If it is a patch, where is the technical debt recorded?" standard in your reviews. When you fix the same bug for the third time, open a task and treat it as design work.

![Touching existing code: impact analysis first, then decision, tests last](assets/diagrams/change-path-en.svg)

The highlighted last step in the diagram is there so that the decision, once made, does not get lost again. The decision to continue, refactor or remove comes after the impact analysis, because the affected area determines what the decision costs.

<a id="part-3"></a>

## Part 3 · Decisions Are Not Lost: Gates and the Human in the Loop

In this article a **gate** is a point where the flow stops. At that point a human makes the decision, and the decision is recorded in writing.

### Why Should the Human Stay in the Loop?

Most of our development flow runs autonomously. The agent does the discovery, writes the code and the tests, fixes and answers the comments on its own MR/PR, runs the review lenses, scores the findings and writes the report. A **lens** is a review agent that looks at the change from the angle of a single topic. Our aim is not to slow the agent down, but there are points where we deliberately keep the human in the loop, and each one is a direct answer to a failure we went through in the past.

| When the Agent Was Left on Its Own | What Broke | The Rule We Added |
| --- | --- | --- |
| It wrote the task definition itself and reviewed against it | Every item was reported as "met". | The agent may open the task too, but a human approves its content. The review reference is the requirement the human approved. |
| It accepted the existing code as correct | It extended leftover code. | The agent reports on the existing structure, and the decision is the human's. |
| It decided on its own to defer a finding | Reasonable-looking justifications fell apart when evidence was requested. | A deferral has to rest on one of the defined justification types (Part 4). The follow-up task can be opened automatically, and the human decides its importance and timing. |
| It treated a statement as evidence | In an MR/PR that stated "the tests pass", CI was running no tests at all. | The evidence level (how the finding was verified, Part 4) is mandatory, and the tests are run independently. |
| It verified its own finding | False alarms were presented with the same confidence as real bugs. | A separate scoring agent that does not see the reasoning is used (Part 4). |
| It kept the document up to date on its own over a long process | Stale claims accumulated in the threat model. | At closing, negative claims are re-verified against the code. |

All these rows have one thing in common. The verifier and the verified were the same. This is a general problem that everyone working with agents runs into. When the agent checks the code it produced inside the context it built itself, it can miss errors, because the assumption that produced the error also steers the checking. That is why one of the most fundamental principles of our approach is this.

> **Whoever verifies the work must not see the reasoning behind it.** The human makes the decision. Verification is done either by a human or by another agent. That agent does not see the reasoning, the author's narrative or the conclusions of previous agents. It sees only the code, the rule and the evidence.

This principle is not our discovery but a finding the industry shares. Anthropic's [Claude Code documentation](https://code.claude.com/docs/en/best-practices) puts it as "A fresh reviewer does help, because it hasn't seen your reasoning". Similarly, in [BMAD's code-review skill](https://github.com/bmad-code-org/BMAD-METHOD/tree/v7.2.1/skills/method/bmad-code-review) only one lens reads the author's narrative (the commit messages and the description). It reads it as its last step, after tracing the code paths, and treats it as "the author's testimony, not evidence". The other lenses never see it. We extended the same blindness to the stage where findings are scored as well.

When you work alone, the "human" in the table is you, and the verifier being the same as the verified is the default. So you need to make decisions in writing and leave the check to another time or another context. You approve the design today, and at closing you check against that written design. One agent writes the finding, and another agent that does not see its reasoning scores it. In a team the same rules work between people. For a single person this independence is weaker than in a team, but it is better than approving what you wrote in the same session.

| Decision / Action | Responsible Actor |
| --- | --- |
| Requirement and task | The agent or a human writes it, and a human approves it. |
| Choice of approach (design) | The human chooses among the alternatives the agent presents. Their own experience and counter-argument feed into the choice. |
| Architectural decision (ADR), acceptance of a threat, deferral and its priority | The human makes it, and each one is recorded in writing. |
| MR/PR approval and closing threads | The human. Approval is never automatic. |
| Changes to shared infrastructure | The human, under three conditions (see Part 5). |
| Discovery, coding, tests, fixes and replies on its own MR/PR, review lenses and scoring | The agent. The results reach the human with their evidence. |

The diagram below shows where these decision points sit in the flow.

![Agents produce and verify, humans step in only at decision points](assets/diagrams/human-in-the-loop-en.svg)

<a id="flow"></a>

### The Work Loop: The Flow of Work from End to End

We standardized our development process in a single main document that we call the **work loop**. The process rests on four shared principles and three scenarios. The scenarios are starting new work, editing existing code and adding a feature to existing code. All three scenarios end with the same closing. Our four principles are these.

- Stay true to the intent and do not go beyond the scope
- Take existing code as a reference, but not as unquestioned truth
- Follow established conventions and do not invent new patterns
- Put everything in the right layer and the right module

The steps of the three scenarios are described in different sections of this article. The table below shows where.

| Scenario | Steps | Where It Is Described |
|---|---|---|
| Starting new work | The task record, understanding the requirement at the level of intent, design confirmation, writing the decision to the knowledge base | This section and [Design Confirmation](#design-confirmation) |
| Editing existing code | Not touching what you have not read, impact analysis, questioning existing code, a red test first when behavior changes | [Do Not Touch What You Have Not Read](#read-first), [Impact Analysis](#impact-analysis), [Existing Code Is a Reference](#existing-code), [Red Test First](#red-test-first) |
| Adding a feature to existing code | The new-work flow together with the rules for editing existing code, a red test first for new code | [Design Confirmation](#design-confirmation), [Existing Code Is a Reference](#existing-code), [Red Test First](#red-test-first) |

**A human approves the task.** Either a human or an agent can create the task, but a human always reviews and approves its content and acceptance criteria. The reason is that the task text determines what the review is checked against. A review against a task that the agent wrote and nobody approved verifies itself. This rule is about the task for the work itself. A follow-up task that comes out of a deferred finding can be opened automatically, but a human still decides how important it is and when it gets done.

To call a piece of work "done", closing checks four things, and the result is proven with command output.

- **Build and test.** The build completes with zero errors, and all tests pass.
- **File inventory.** Are the new files in the right directory?
- **Route inventory.** Are the new endpoints what we expect?
- **Change scope.** Was a module touched that should not have been, and is there an unexpected migration?

The commit message is tied to the task, so each change can be traced to the work it belongs to.

Closing is also the stage where what was learned gets passed on. If the work turned up a new pitfall, a changed decision or a document that proved to be stale, the knowledge base is updated as part of the same work, and the next task finds the knowledge there. Every's [Compound Engineering](https://every.to/guides/compound-engineering) approach calls this step "compound". The idea is the same. Each unit of work should make the next one easier.

**Deep review.** After the MR/PR is opened, several lenses that look from different angles examine the change in parallel. The angles are code structure, security, business rules and whether the tests really ran. An independent agent scores the findings, and every finding is reported with its evidence. We run deep review on every piece of work. The method is fixed, and the scope varies with the work. For a small change a few perspectives are merged, while for a change that touches security or a critical flow the scope grows. Part 4 has the details.

<a id="design-confirmation"></a>

### Design Confirmation (Brainstorming): The Gate before Code

This is the most important gate in our flow. Among ourselves we describe the problem it solves as "I asked for an apple, you found an apple, but actually a pear would have done too." The agent carries out the instruction it was given to the letter, but the instruction itself may be incomplete or framed wrongly. In software terms, this is the difference between building the thing right and building the right thing. For example, when a new report screen is requested and the user could meet the same need with a filter on the existing screen, that needs to be discussed before a new screen is coded from scratch. A review after the code is written checks whether the code matches the request. It does not question whether the request itself is right. Clean code written with the wrong intent is nearly impossible to catch in review.

The gate applies to a new feature, a behavior change, or a design decision with more than one reasonable approach. The flow goes like this.

1. The developer states the requirement.
2. The agent does internal discovery and scans the existing specs, ADRs and reference documents.
3. The agent does external discovery and examines similar structures, best practices and security standards.
4. The agent asks clarifying questions one at a time, and each answer shapes the next question. The developer does more than answer questions here. They also put their own counter-argument, the solution they have applied themselves and the points they consider critical on the table.
5. The agent presents two or three approaches with their trade-offs and recommends one.
6. The developer chooses the approach.
7. The agent writes the design section by section, and the developer approves or corrects each section.
8. The approved design, along with the rejected approaches and the reasons for rejecting them, is written to the knowledge base as a spec or plan and is not left in the chat history.

Discovery has two rules. First, discovery gives ideas, it does not dictate. A structure seen elsewhere is not adopted if it does not fit our requirements. Second, discovery scales with the size of the work. For a small change the internet is not searched, while for a large module external sources and security standards are always examined.

The approved spec is reviewed too, and before any code is written a review can target the design text itself. We treat the spec as a first hypothesis. So we keep it small, and what we learn while writing the code goes back into the spec.

We did not design this gate. We build on the brainstorming skill from the open source [superpowers](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md) skill set. The core of its rule is one sentence. "Nothing gets built until your human partner approves the design doc: the short one for a small change, the full one for a project." We changed where and how the output is written to fit our layout, defined which work the gate does not apply to, and removed any escape route for work that touches security.

#### The Human Here Is Not Only an Approver but a Source of Knowledge

The developer's role in this flow is not to be a passive approval authority. The agent's knowledge is limited to the data it was trained on and the knowledge base it can read at that moment. No file records what was tried before and why it failed, what the regulator actually asks, what the operations team can keep running, or where the same decision led in the previous project. That lives in the developer's experience. Design confirmation is where this **tacit knowledge** surfaces. The approach the agent proposed changes or drops out in the face of the developer's counter-argument and experience. That is where the weight of the human factor comes from, because as long as this knowledge stays in people's heads the agent cannot reach it.

That is why the gate's output is more than the chosen approach. The rejected alternatives and the reasons they were rejected, the constraints the developer brought, and the risks knowingly accepted also go into the decision record. The process does not replace experience. A design the agent produces with a less experienced developer sounds just as confident, and it may have skipped a critical point. The real job of the process is to put in writing what was considered and what was not, so that these gaps get caught in review. Experience then stops being tied to one person and becomes transferable and auditable.

#### Exemptions and the Escape Route

Running design confirmation for every change slows the team down and pushes developers to skip the gate. So we defined the exemptions from the start. The following work is exempt from this gate.

- Bugfixes with an obvious cause
- Mechanical or isolated edits
- Renames
- Documentation and config updates
- The implementation of an approved plan
- Work carried out by subagents (the main session has already passed the gate)

In addition, if the approach is obvious and the risk is low, the agent writes a one-line assumption and continues. Because the assumption is written down, a wrong one shows up in review.

#### No Escape Route for Work That Touches Security

If the work touches security, however, this escape route is closed. Authentication and sessions, data isolation between users, credential and secret management, external integrations, service-to-service calls, a new endpoint and critical business flows are all in this category. In such work the design names the trust boundaries it touches, and the principles below are questioned one by one.

| Security Principle | What It Means | Question Asked in the Design |
| --- | --- | --- |
| Zero Trust | Network location is no reason for trust. Every access is verified separately by identity, authorization and policy. | Is a call from the internal network trusted just because it comes from inside? |
| Complete Mediation | Every access to a protected resource goes through an authorization check. Checking the first access and trusting the rest is not enough. | Is authorization checked only at entry, or on every access to the resource? |
| Least Privilege | An identity, service or token carries only the privilege its job needs. | Does this key or service hold more privilege than the job requires? |
| Fail-Secure | On an error or outage, the system closes off access. An error does not grant extra privilege or leak internal information. | When a dependency goes down, is the security check skipped? |
| Secure by Default | The default configuration is secure. Insecure behavior is enabled only by an explicit action. | When a new component is added, is the default "no access"? |
| Defense in Depth | If one control layer is breached, another line of defense stands behind it. | Is the authorization check left to a single layer? |
| Attack Surface Reduction | Unnecessary endpoints, parameters, fields and dependencies are not exposed. | Is this endpoint, parameter or data field really necessary? |
| Separation of Duties | A single actor cannot both initiate and approve a critical operation. | Can the same person or service both create a request and approve it? |

This list is not exhaustive. It came out of our domain, and principles are added or removed according to the product's risk. The method itself is to ask these questions in design confirmation every time.

We also wrote down which rule wins when an exemption and security collide. Any of the exempt kinds of work above skips design confirmation, but if the change touches security it does not skip these questions. The answers go in the plan, the commit or the MR/PR description.

![Not every task needs design confirmation, but security work has no escape route](assets/diagrams/design-confirmation-tree-en.svg)

### Threat Modeling

At first we applied threat modeling only to large security work. When we saw vulnerabilities turn up in ordinary features that had never been opened as security work, we put the practice at the base of every deep review and split it in two by scale. We use the **lightweight variant** at MR/PR level and the **full variant** for a new module or protocol. The table below shows which method we use when.

| Methodology | When Is It Used? |
| --- | --- |
| STRIDE | The default method. Applied in every feature MR/PR and at every new trust boundary. |
| LINDDUN GO | Applies to every change that processes or carries personal data. |
| Attack Tree | Used for single, high-value targets ("what happens if this key leaks?"). |
| MITRE ATT&CK | Used for log and alert changes, detection gaps and post-incident findings. |
| PASTA | Used only for large architectural changes. It is too heavy for MR/PR scale. |
| DREAD | We do not use it as a scoring tool. The official severity comes from CVSS. |

We defined our system's trust boundaries once, and we use the same reference list in every review.

- The external-facing request surface
- The data boundary between users
- The identity provider
- Real-time channel subscriptions
- Outbound connections to external systems
- Service-to-service calls
- The data and message layer
- The secret store

If the change touches none of these boundaries, STRIDE can be skipped, and that decision goes in the report.

#### The Lightweight Variant: MR/PR Scale

In the lightweight variant we follow these steps.

1. Draw the boundary. Which trust boundary does this change cross?
2. List the assets. Label the data the change touches by sensitivity.
3. Check the principles for each boundary and give each threat an identifier such as `T-01`, `T-02`.
4. Fill in the boundary × STRIDE grid.
5. Do the privacy check only if personal data is involved.
6. Write up the findings.
7. Do the cross-check.

The first three steps run as the base of every deep review. In the STRIDE grid we answer the questions for each category one by one. The questions below are a starting point, and every system grows the list by adding questions of its own.

| STRIDE Category | Questions Asked |
| --- | --- |
| S · Spoofing | Does the identity come from the authenticated session or from the request body? Is the other party verified in service-to-service calls? Can a token be reused in a different context? |
| T · Tampering | Is message integrity protected? Can numeric precision and the order of operations be corrupted? Is a client-supplied value used on the server without being recalculated? |
| R · Repudiation | Is there a trail of who did what and when? Can the audit records be altered afterwards? Does this trail depend on a single point? |
| I · Information Disclosure | Do responses carry unnecessary data fields? Do error messages leak internal detail? Are secrets or personal data written to the logs? Can the cache leak data between users? |
| D · Denial of Service | Are there rate limits, quotas and backpressure? Is there a path that leads to unbounded memory or query consumption? Can one user exhaust a shared resource and starve the others? |
| E · Elevation of Privilege | Is the authorization check done only at entry, or in every layer? Is it checked separately at object and field level (BOLA, IDOR)? Do role changes take effect immediately? |

Two rules matter in particular in this process. First, there is no silent acceptance. Every threat that is knowingly accepted is also recorded in writing. Second, the cross-check is mandatory. For every high or critical finding we check whether there is a test that would go red while that problem exists. If there is none, a "no test" note is added next to the finding.

Threat identifiers carry through the rest of the review. For each `T-xx`, the application security lens writes where the control sits in the code, or that there is none.

For a new module or protocol we use the full variant. In that case we write a separate threat model document and a list of testable claims. That document also goes into the knowledge base, and later reviews run against it.

> **From experience.** Over a long review process, our threat model grew layer by layer. In each round, the note for a closed finding went into a new section, while the old line that had produced the finding stayed in the document. At closing we checked the model against the code from start to finish and found that most of the claims had gone stale. And most of the stale lines were really a few facts repeated in different sections. An outside review had caught only a small part of them. Since that day, every negative claim in the model ("none", "does not carry", "still open") is re-verified against the code, one by one, at closing.

We take the same approach to regulation. We do not state from memory which regulation applies. We derive it by looking at which country the work is done in, which activity it involves and which kind of data it handles. The output of this work is neither a legal opinion nor a compliance decision. It only informs us, and it stays a determination that says "it touches this obligation, the code meets it here or does not meet it." The human who reads that determination decides whether we are compliant.

<a id="gate-map"></a>

### The Gate Map: Where We Have Gates, and Where We Deliberately Do Not

Adding a gate is easy. The hard part is telling which gates are useful and which only slow things down. So we asked the same questions for each gate. Without this gate, which error could not be caught later? In which situation does the gate become unnecessary overhead? The answers are in the table below.

| Gate | Why It Exists | Exemptions and When It Applies |
| --- | --- | --- |
| Task approval | It fixes the reference for the review. An unapproved agent task verifies itself. | The agent may open the task, and it can also be opened automatically. A human approves it. |
| Design confirmation | Code written with the wrong intent cannot be caught later. | The work listed under "Exemptions and the Escape Route" is exempt. |
| Security questions | The cost of a security error may be irreversible. | No exemption. They are asked even for an obvious bugfix. |
| Draft spec | It keeps draft leanings from being taken for final decisions. | Asked only on draft topics. Accepted decisions are applied without asking. |
| Closing check | A "passed" statement is not evidence. | With a build error or a red test, the work is not done. A build warning does not stand in the way. |
| Local review | This is the cheapest place to catch leftover code and scope creep. | No exemption. It is done before every MR/PR. An AI finding is not acted on until it is confirmed. |
| Deep review | Lenses with different expertise catch what a single pair of eyes misses. | No exemption. Its scope grows or shrinks with the risk of the work. |
| Shared infrastructure | It keeps code shared with other products from being broken for the sake of a local need. | An approved deviation is possible only under three conditions. |
| Writing to the outside | It controls visible and irreversible actions. | No approval is asked for replies on the agent's own MR/PR. |
| Deferral | "We will do it later" is the easiest escape route, and this gate disciplines it. | Deferred by joint decision. The follow-up task can be opened automatically. |

Every gate produces a written result. That result can be the approved task text, the chosen design, the decision record, the deferral justification or the accepted threat. An approval step with no written record is not a gate. Whatever was approved stays in that record, and later work is checked against it.

**There are also places where we deliberately put no gate.** The agent fixing the comments on its own MR/PR does not ask a human for approval at each step. It fixes the verified finding, passes the closing checks, commits and pushes, and writes its reply on every thread. A gate here would turn every review round into a waiting bottleneck. What keeps the balance is that only the reviewer has the authority to close threads.

There is no fixed rule for choosing the model and subagents either. A stronger model is used for deep or risky work, a faster one for mechanical work. A missing skill does not stop the work, but it does not go unnoticed either.

![Every gate leaves a written record, and the human decides only at the highlighted boxes](assets/diagrams/gate-map-en.svg)

> **Apply it in your own project.** Start with only three gates. These are "a human approves the task", "design confirmation before code for a new feature" and "build and test output before saying done". Write the exemptions next to each gate. A gate without written exemptions either gets applied everywhere and slows the work down, or gets skipped silently.

#### Compatibility with Full Automation and Workflow Engines

The gates, evidence rules and decision records in this article do not depend on an operator running the process by hand through a chat window. The same structure works unchanged in a setup where the whole process runs automatically on a server, in a workflow engine, and reaches the human only at decision points. It does not matter whether the decision comes from the chat, a task comment, an MR/PR comment or an approval link. What matters is that at that point the human, not the engine, makes the decision, and that the decision is recorded.

Such a setup needs four things, and all four follow from the rules in this article.

- **Defined stopping points.** Gates are defined explicitly inside the flow, together with their trigger, the decisions they allow and their exemptions. When the flow reaches a gate it stops, saves its state, and resumes from where it left off when the decision arrives.
- **Decision package.** The human does not get a raw chat transcript. They get a structured output that holds the options, the affected area, the risk, the evidence level and the reversibility.
- **Decision record.** Whatever channel it arrives through, the decision is written to the knowledge base as a task, an ADR or an MR/PR note, together with what it is, who made it, when and on what evidence.
- **Closed by default.** If no answer comes, nothing moves forward. A timeout does not mean automatic approval. The flow waits.

The flow stops where a human decides. These points are task approval, choice of approach, deferral and its priority, writing to the outside and merge approval. In the "obvious and low risk" case the gate does not trigger. The agent proceeds on a written assumption, and the assumption goes into the decision record.

Automation brings one more gain. In a manually run process independent verification is a discipline, while in a workflow engine it becomes part of the structure. Withholding the reasoning from the scorer stops being a prompt rule and becomes a structural guarantee.

The risk is clear too. If gates multiply, the human approves without reading. That is why the gates should be few, the decision package short and backed by evidence, and the reversibility stated in the package.

<a id="part-4"></a>

## Part 4 · Findings Are Not Lost: Layered Code Review and Evidence Discipline

Hallucination takes specific forms when an agent works on code. The agent guesses at code it has not read, reports a test as passing without running it, or cites a source that does not exist. No process removes this entirely. The rules in this article reduce the causes of hallucination, because the agent reads instead of guessing. They catch what remains before it reaches the code, with evidence levels, independent scoring and verification at the source.

We do not treat review as a one-time approval step. A change passes through several layers from the moment it is written until it is merged, and beyond. Each layer is designed to catch something the previous one may miss. The deep review layer is a multi-lens review, made of lenses that each look at a single topic. Security review is one of those lenses.

| Layer | When Does It Run? | What Does It Catch? |
| --- | --- | --- |
| **1 · Closing Checks** | While the code is being written, before saying "done" | Code that does not compile, red tests, changes that spill out of scope |
| **2 · Local Review** | On every change, before the MR/PR is opened | Leftover code, scope drift, checklist violations, deviations from the requirement |
| **3 · Deep Review** | On every task, on the MR/PR (scope is set by risk) | Findings from agents that look at the change from different angles (structure, security, business rules, whether the tests are real) |
| **4 · Incoming Comment Triage** | When review comments arrive on the MR/PR | Separating real findings, findings that need a decision, invalid findings and mechanical ones |
| **5 · Re-Review Round** | After the fix commits | Findings that were not actually resolved, and fixes that introduced a new problem |
| **6 · Closure Audit** | When someone says "I closed the findings" | Findings reported as closed that are still open, and skipped items |
| **7 · Periodic System-Wide Audit** | At set intervals and before major phases | Accumulated drift that is invisible in individual changes, recurring patterns and stale documents |

### Review Loops

These layers do not run in a straight line. They run in iterative loops. Local review and deep review each loop within themselves. When local review finds something, the work goes back to the coding step, the change is fixed, and local review runs again. Deep review runs after the MR/PR is opened, on the developer's machine, in an isolated worktree. When a real finding is fixed, a new review round starts. In that round we do not only ask "was it fixed?" but also review the newly added code from scratch. A finding that needs a decision produces not a fix but a record of a decision made by a human. The loop continues until no new critical finding appears and every finding still open has a decision.

![Review is not a straight line: local and deep review each loop](assets/diagrams/review-loops-en.svg)

Periodic system-wide audits run outside these loops and are not tied to a diff.

### Local Review

We run local review before every MR/PR, every time, in the same fixed order.

1. Run the closing checks.
2. Read the diff line by line, start to finish, and clean up leftovers.
3. Go through the checklist.
4. Check the database migrations.
5. Compare the change with the requirement.

The author reads the diff personally and also runs the AI review every time. An AI finding is not acted on until it is confirmed, and it is not pasted into the MR/PR raw. We keep the context we give the AI narrow. The changed files and the relevant reference are enough.

### Deep Review: Target, Scope and Evidence Axes

Deep review rests on three independent axes. They are **target** (what is being reviewed), **scope** (which areas are examined) and **evidence level** (how it was verified). This section covers target and scope. Evidence level is described after the lenses.

| Target Group | Examples | Distinguishing Rule |
| --- | --- | --- |
| **Code** | An open MR/PR, interdependent MRs/PRs, a round after new commits, closure audit, bot comments | In the second round the newly added code is also reviewed from scratch. Bot comments are not applied blindly. |
| **Design** | Spec review, feasibility, threat-model-first, abuse analysis | Next to every abuse scenario there is an "is it possible in production today?" column. |
| **Reality** | Live system verification, data analysis, incident diagnosis | Based on measurement results, every hypothesis is marked "eliminated", "verified" or "root cause". |
| **Governance** | Module-wide or system-wide audits, consolidating multiple review reports | Repeated and new findings are counted separately, and the count is kept auditable. |

Scope is one of the options `code`, `security`, `reality` and `full`, or a combination of them. If we see a serious problem in an area that was not selected, we report it as well, and we examine every selected area in full.

> **From experience.** At first we had no "reality" scope. None of our earlier parallel reviews checked whether the tests were actually running. We noticed by chance that on one MR/PR, the CI pipeline was running no tests at all. Since then we run the tests independently, and we use a separate lens to question the difference between "there is a test" and "the test protects".

#### Scope Never Removes the Mandatory Checks

When we first moved to the scope model, we had spread the checks that used to be mandatory in every deep review across different scopes. But when a change involving financial calculations was reviewed with only the "security" scope, we saw that the numeric precision checks were skipped. To prevent this, we defined a mandatory baseline derived from the content of the diff. The human chooses the scope, and the baseline switches on automatically based on the content of the diff.

| If the Diff Contains | Checked Regardless of the Scope Chosen |
| --- | --- |
| **Any code change** | Language and framework idioms, dead code, unnecessary layers, over-abstraction |
| **A business logic change** | Null and empty values, time zone differences, numeric precision, partial operations, double processing on retry, out-of-order events, idempotent replay |
| **Personal or sensitive data, retention, logging** | Regulatory impact analysis |
| **Code that writes state, consumers, scheduled jobs** | Scalability, race conditions, idempotency, multi-instance safety |
| **Migration, configuration, deploy** | Environment differences and safe operation on a populated database |

#### Six Questions Every Deep Review Answers

1. Why was this change made, and what is the real need behind it?
2. How else could it have been done, and why was this approach chosen?
3. What does it mean for the business, that is, how does it affect the user, the business rule or compliance?
4. Is this a patch, or is it a design?
5. What was not done?
6. By which criterion was each deferred item deferred?

#### Four Review Principles

| Principle | Explanation |
| --- | --- |
| **P1 · Evidence Comes from the Code That Actually Executes and Its Output** | A line of code, command output, a test result and a live observation are evidence. Code comments, TODO notes, test names, commit messages, the MR/PR description, the developer's answer and documents are only claims. A test's name can promise a particular behavior while its body tests something else. |
| **P2 · First What Should Be, Then What Was Done** | Before the diff is read, the ideal state is written down briefly, based on the requirement, the spec, the ADRs and an up-to-date external source (link, date, version). An agent that reads the diff first tends to accept the existing code as the ideal. |
| **P3 · Repetition Calls for a Permanent Solution** | If the same patch comes up for the third time, it is now a design finding. |
| **P4 · Look for the Solution First in What We Already Have** | The "existing solutions first" order from Part 2 is also checked in review. Writing new code is the last option. |

### Lenses, Independent Scoring and Evidence Levels

Telling a single agent to "look at everything" gave shallow and scattered results. Instead, we split the review into lenses, each with a narrow and clear task description. A lens is a review agent that looks at the change for one topic only, and its task is limited to that topic. The security lens looks only at security, and the correctness lens looks only at calculations. Each lens runs in its own agent. The areas the diff triggers, not the scope, determine the number of lenses. On small diffs we can merge some lenses into a single agent, and we write that decision and the reason for it into the report.

| Lens | Task Description |
| --- | --- |
| **security / threat** | Runs first, produces the threat model and assigns the threat IDs (`T-xx`). |
| **security / appsec** | For each `T-xx` threat, records where the control lives in the code, or that it is missing. |
| **security / compliance** | Starting from the work, identifies the applicable regulation and researches it. |
| **security / security-review** | Does a blind review. Sees only the diff and the finding schema. Does not see the threat model, the output of the other lenses, the requirement or the MR/PR description. |
| **code / structure** | Layer boundaries, convention conformance, code quality and the "patch or design" analysis |
| **code / correctness** | Calculation correctness, order of operations, idempotency, partial operations and edge cases |
| **code / silent failure** | Swallowed exceptions, silent fallbacks and retries without logging |
| **business** | Takes the business rules in the requirement and the spec, and verifies that the code meets the behavior end to end. |
| **reality / test** | Runs the tests independently and verifies that CI actually ran. |

We open a business lens in every deep review, because the code may work correctly and still miss the approved requirement. We deliberately give the security-review lens incomplete information. This is what independent verification looks like in review.

<a id="independent-scoring"></a>

#### Independent Scoring

The agent that produces a finding does not verify it. We pass each lens's findings to an independent scorer that does not see that lens's reasoning. What the scorer sees and what it does not see is defined. It sees the following.

- The finding's claim
- The file:line evidence
- The diff
- The relevant rule

It does not see the following.

- The reasoning of the lens that wrote the finding
- The author's MR/PR description and commit messages
- The results of the other lenses

The scorer gives each finding one of the five scores below. There are no in-between values.

| Score | Meaning |
| --- | --- |
| **0** | Collapses even under light inspection, a false positive |
| **25** | May be real but could not be verified |
| **50** | Verified by reading the code |
| **75** | Verified and shown to be triggered |
| **100** | Certain. The evidence shows it directly |

Routing follows the steps of the rubric.

- A finding that scores 75 or above (verified and shown to be triggered) lands on the MR/PR as a line comment.
- A finding that scores 50 (verified only by reading the code) stays in the report.
- A finding that scores 25 (could not be verified) stays in the report with a "could not be verified" note, which also states what was tried and why it could not be verified.
- A finding that scores 0 (refuted) goes into the "false positive" section with the reason, and the refutation is shown with `file:line`.

Score and severity are different things. Severity expresses the harm the finding would cause, and the score expresses how firmly the finding has been proven. That is why we have one exception. When a finding of high or critical severity gets a low score (0 or 25), we do not apply the routing above right away. We first score the finding a second time, with a different model if possible, and route it by the second score.

A verified problem that existed before the diff ("inherited") still lands as a line comment if it scored 75 or above, but it is marked as inherited. We do not expect it to be fixed in this MR/PR. A human decides on its deferral and priority, and the finding is linked to a follow-up task.

Once the lens reports are merged into the main report, the main session goes back to the diff itself, not to the lens reports. It looks for anything that fell outside every lens's task description, or between two lenses.

We keep review reports somewhere permanent that the team can reach. At set intervals we scan them in bulk and derive rules from them. Both the scope model and the score threshold came from these scans.

<a id="evidence-level"></a>

#### Evidence Level

| Evidence Level | Verification Method |
| --- | --- |
| **Reading** | The code that actually executes was read and the conclusion was reached by reasoning. |
| **Static** | Confirmed with grep, compiler, analyzer or tool output. |
| **Measurement** | A test was run, a query plan was captured or a benchmark was run. |
| **Live** | Verified on a real service or database. |

Alongside the evidence level, we also use an uncertainty scale that shows how certain a finding is. From certain to speculative, its steps are `Confirmed`, `Likely`, `Possible` and `Speculative`. A claim that requires measurement is not marked "verified" until it has been measured.

![Deep review is defined on three independent axes](assets/diagrams/deep-review-axes-en.svg)

### Closing the Report, Classifying Findings and Periodic Audits

#### Closing the Report

We finish every deep review report with eight mandatory blocks.

1. Confirmed positive points
2. Areas that were scanned without finding anything, and where we looked
3. Items eliminated as false positives
4. A breakdown of what I verified and what I did not verify
5. Action list and deferral justifications
6. Process metrics (number of lenses, duration, tools that ran)
7. Request tracking (every item that was asked for and what happened to it)
8. Consistency check between the lens reports and the main report

When we write a report, we give numbers instead of adjectives, tie every claim to a `file:line` reference, and describe the same root cause only once.

#### How Are Findings Classified and Deferred?

When we process an incoming review, we first check whether the same comment is repeating and whether the review is looking at a stale commit. Then we classify every finding with one of four labels.

- **R**: real
- **D**: needs a decision. It produces a written decision record, not a code change
- **X**: invalid
- **M**: mechanical

We do not record severity without a justification, and where possible we tie it to a time gate. That gate can be before merge, before deploy, before go-live, or a separate task. No finding described as "this must not go to production as it is" is deferred. It is fixed.

A **deferral** decision can rest only on one of these eight justifications.

- A contract change is required
- Waiting on a product decision
- Inherited (it existed before this change)
- Risky to fix in a late round
- Another team's responsibility
- A separate piece of work in its own right
- Already recorded in the backlog
- Deliberately a separate MR/PR

Each type of justification has its own evidence. For example, we show the git history for "inherited" and a link for "another team's responsibility". We do not accept phrases such as "it will take time" or "the effort is high" as justifications. We link every deferral to a follow-up task. The task can also be opened automatically, but a human decides how important it is and when it will be done.

> **From experience.** In one closure audit, we asked for evidence behind the justifications of several deferred findings. The justifications were "another document's work", "inherited" and "a contract change is required". All of them fell apart once we asked for evidence. They sounded reasonable on the page, but nobody had checked the facts they rested on. Since then, we count the premise a justification rests on as a claim too.

![The agent that produces a finding does not verify it](assets/diagrams/finding-lifecycle-en.svg)

#### Periodic System-Wide Audits

Change-based review looks only at the diff. But some problems do not show up in a single change. Examples are the same pattern applied differently across modules, drift that accumulates slowly, documents that have gone stale, and rule text and code drifting apart. For these problems we run separate audits at set intervals and before major phases. These audits are not tied to a diff, and they examine a module or the whole system in depth.

In these audits we look at what was not done as well as at what exists. We usually run them as a multi-agent workflow. A workflow is a structure in which a script runs several agents, and Part 5 describes it. Each agent looks at a different area or angle, and every finding passes through a separate agent that tries to refute it. The output does not become rules directly. A human decides what becomes a checklist item, an ADR or a task.

#### We Test the Process Too

When we change a lens, a scoring rule or a gate in our review process, we run the new process as a blind test on a past MR/PR whose findings we already know. In other words, we do not show those findings to the agent. We give the agent only the archive of the target commit and the process documents, and we block access to the reports and comments from that MR/PR. We record whether the known findings were caught, and the cost.

### Three Qualities, One Goal

Three separate qualities sit behind our "lossless" approach. They are not the same thing, and two can be in place while the third is missing.

| Quality | The Question It Answers | Why Is It Not Enough on Its Own? |
| --- | --- | --- |
| **Evidence-Based** | Is this true? | A verified decision stays in the chat history and does not exist in the next session. The evidence was produced but lost. |
| **Traceable** | Where did it come from, and who decided, why and when? | The commit message and the MR/PR description explain every step, but the claim is not true. There is a trail but no evidence. |
| **Lossless** | Is it still here tomorrow, and can it be found? | The threat model grows without a single line being deleted, and stale claims are carried along as if they were evidence. Nothing was lost, but the quality of the evidence dropped. |

The four things that are not lost (context, behavior, decision, finding) say what we protect, and these three qualities say how we protect it. A finding must come with its evidence and its source, in a form that can be found.

#### Evidence Quality

We look at four dimensions of evidence.

1. **Level.** Reading, static, measurement or live. If a claim that requires measurement was not measured, we do not say "verified".
2. **Freshness.** We do not assume old evidence still holds today. When a review closes, we verify every negative claim ("none", "still open") again by looking at the code.
3. **Independence.** Verification is done by someone who does not see the producer's reasoning.
4. **Coverage honesty.** We do not consider a report complete until its "what I did not verify" section is written.

> **Apply it in your own project.** Starting today, add two simple fields to your review reports. Put the evidence level (reading, static, measurement, live) next to every finding, and a *"what I did not verify"* section at the end of the report. Both are cheap, and they make the difference between narrative and evidence visible right away. Then, once a month, run a module audit that is not tied to a diff.

<a id="part-5"></a>

## Part 5 · From Individual Work to Team Scale: Everyone's Agent Works by the Same Rules

The structure described so far also works for a single developer. This part describes how the same structure works with several people and agents. We first cover how we organize the agents, then workflows and research agents, and finally shared infrastructure and the settings distributed to the team.

### Why Don't We Use Fixed-Role Agents?

One common approach is to copy the org chart onto agents. In that setup an analyst agent writes the requirement, an architect agent designs, a developer agent codes, a test agent tests, a reviewer agent reviews, and the work is handed down the line. We deliberately chose not to take this path. The reasons for our decision came out of our own needs.

1. **We do more than one type of work.** A fixed production line is built for a single type of work, namely new feature development. Our daily practice, however, includes very different work such as bugfixes, incident diagnosis, regulation research, spec review and comment triage. An incident diagnosis has no need for an "architect agent" role. We route by type of work, not by role. For that we use the skill mapping table and the review target catalog.
2. **The diff tells us which expertise is needed.** If there is no calculation, we do not open the correctness lens, and if there is no personal data, we do not run the privacy pass. A fixed roster of agents either runs every role on every task and inflates the cost, or leaves a role out.
3. **Architectural decisions cannot be delegated to an agent.** Setting up an "architect agent" means having one agent approve a design that another agent produced. That is another form of self-verification. In our setup the agent prepares the options, the developer makes the choice, and lasting decisions are recorded as ADRs with human approval.
4. **Context gets lost in handoffs.** In a role line, each agent starts from the previous agent's summary, and small losses add up at every step. We keep the context in the developer's main session and in the knowledge base. We open subagents per task, but everything they produce stays in writing. What is approved goes into the knowledge base, and reports go into the evidence archive (Part 1).
5. **We need independence, not roles.** What we need in review is a pair of eyes that does not see the author's reasoning. In a fixed line, agents build on each other's output. In our setup, some agents deliberately do not see each other.
6. **A small team does not need a large org chart.** Every developer on our team is both the designer and the developer of their own work. Building the agent structure on a large company's role chart would mean imitating a division of labor that does not actually exist.

What is fixed in our structure is the rules, not the agent roles. These rules say which gate stands where, what counts as evidence, who makes the decision, and which agent must not see what.

This choice also matched findings we read later. [Cognition](https://cognition.com/blog/multi-agents-working) wrote in 2026 that multi-agent systems work best today when writes stay with a single agent and the other agents contribute analysis and suggestions rather than actions. In the [E2EDev](https://aclanthology.org/2026.acl-long.1618/) study presented at ACL 2026, the multi-agent frameworks tested on building web applications from scratch fell behind the single-agent approach in many settings. In experiments with open-source models, a persona added to the system prompt does not improve accuracy on factual questions either ([Zheng et al., 2024](https://arxiv.org/abs/2311.10054)).

![No fixed role line: context in main session, decision with developer, output in repo](assets/diagrams/agent-structure-en.svg)

### Workflows and Research Agents

We do not use agents the same way for every kind of work. The table below shows which structure we set up for which work.

| Type of Work | Structure Applied | Rationale |
| --- | --- | --- |
| Feature development, bugfix, refactor | Single main session | Continuity of context is preserved, and human gates are inside the flow. |
| Broad code scan, finding callers | Subagent | The main session's context does not fill up with file dumps. |
| Independent steps of an approved plan | Parallel subagents | The plan is approved, and the steps are independent. |
| Deep review | Lens subagents + scorer | The set of lenses changes with the diff, and the main session consolidates the findings. |
| Broad research, periodic system-wide audit | Workflow | The work is too broad to fit in a single context, and every claim is verified independently. |

In this article, **workflow** means something narrower than the everyday word. The work loop (Part 3) is a set of written rules that the agent reads and follows. A workflow is code that runs several agents, one after another or in parallel. In other words, it is a script written in advance. The code, not an agent, decides which agent runs when, which result goes through which verification, and what gets synthesized. In a typical workflow, researcher agents that look at different groups of sources run first. A comparison stage comes next. Then a skeptic agent tries to refute each claim. Synthesis, a gap critic and revision come at the end. Because every completed agent call is written to a journal, a workflow interrupted midway can resume where it left off.

> **From experience.** To compare our own practice with outside sources, we ran a research workflow made up of dozens of agents. The comparison produced dozens of findings. Then we gave each finding to a skeptic agent that opened the repo and the source for itself and checked the finding. None of the findings passed in its original form. Some were exaggerated, some had merged two measurements into one number, some had misattributed their source, and some had missed a check that already existed. The real value of the research came out in this verification stage.

We do not use a workflow in these three cases.

- Work that needs a human decision. A script can stop and wait at a gate, but it cannot make the decision in the human's place.
- Work that needs the same context from start to finish (such as feature work and bugfixes). Each agent in a workflow knows only the task it was given, and it does not see the earlier conversation or the decisions made.
- Small jobs. Running many agents costs more than the job itself.

We open **research agents** wherever the "first what should be" principle requires it, and for work that is research from start to finish. Feasibility, regulatory framework, comparison, abuse analysis and incident diagnosis are examples. Our rules for these agents are as follows. The official source comes first, and every source is cited with a link, an access date and a version. Each researcher gets a narrow, disjoint task, and none sees another's result. A research output is a claim. First it is verified, then it is written to the archive. Whether to carry it into the knowledge base is decided by a human.

![Raw agent output enters the context agents read only by human decision](assets/diagrams/knowledge-base-promotion-en.svg)

Without a human decision, nothing the agents produce enters the context that agents read on every task. A rejected suggestion stays in the archive and is not lost.

### Shared Infrastructure and Parallel Work

Infrastructure code shared by more than one product (the framework layer, common libraries, common service components) can affect every product through a small change made in a single project. This area is dangerous for an agent, because the agent tends to change what it needs in the nearest place and does not know that the place is shared. So we protect shared infrastructure with separate rules.

- **Read-only status.** Shared infrastructure sits in our repo as a copy taken from its source and is not changed directly. We solve project-specific needs in the project's own layer.
- **Existing solution first.** Before writing something new, the first place we look is the shared infrastructure. Most of the time, what we need is already there.
- **Provider-independent core.** Shared infrastructure contains no branching specific to a particular external provider or integration. Everything provider-specific stays in its own module.
- **Deliberate deviation on three conditions.** Now and then a problem cannot be fixed in the project's own layer or through config, and it takes a structural change to the infrastructure we share with other products. In that case we did not relax the "do not touch" rule. Instead, we defined an exception tied to a decision record. The developer has to approve the deviation explicitly first. After approval, we require all three of the following together.
  - A fixed marker in the changed code that flags the deviation
  - A row in the decision record's file table
  - A guard test that protects the deviation
- **Sync update review.** When shared infrastructure is updated from its source, we run a separate review. This review checks which of our open findings have been closed at the source and whether our deviations have been preserved. If a deviation has been lost, the guard test turns red.

<a id="agent-settings"></a>

#### Distributed Agent Settings

For the structure to work the same way across the team, sharing the documents is not enough. The setup that runs the agent has to be the same too. Which plugins are enabled, which permissions are granted and which skill is called for which work are all part of that setup. That is why we distribute these settings to the team, not only the documents. That way every developer's agent starts with the same gates and the same skill table.

The preflight script that runs before review catches drift in the setup. The script reports a missing required plugin, installs it with the developer's approval, and checks the age of the skill catalog. That way a skill that exists on one machine but not on another shows up before the review starts, not in the middle of it.

Thoughtworks covered this practice under Adopt in its November 2025 and April 2026 Radars, in April 2026 under the name "[curated shared instructions for software teams](https://www.thoughtworks.com/radar/techniques/curated-shared-instructions-for-software-teams)". That entry says that as teams mature, relying on each developer to write prompts from scratch is emerging as an anti-pattern, and it advocates treating team instructions as a collaborative engineering asset.

#### Parallel Work

Each agent session works in its own branch or worktree directory and does not commit to another session's branch. We run reviews in an isolated worktree. Before merging interdependent MRs/PRs, we put them through a cross-conflict analysis and ask "When A is merged, does the check in B break?" We keep MRs/PRs small and single-purpose. For everything left out of scope, we leave a link to a follow-up task.

> **Apply it in your own project.** Open a separate archive for the reports agents produce, put it somewhere versioned, and write "nothing in this folder is a rule" in your agent instructions. Require human approval before anything moves into the knowledge base. If you share infrastructure with other projects, declare it read-only and tie deviations to a decision record.

<a id="part-6"></a>

## Part 6 · A Step-by-Step Plan for Applying It in Your Own Project

We built this setup over months, not overnight, adding a piece after each problem we ran into. If you try to set all of it up in the first week, you will tire of the process before you have adopted it. The path is the same whether you work alone or on a team. On a team, the only difference is that some steps happen between people. This order is for getting started. Today we apply all of these steps together. For example, we run deep review on every task. The order we suggest starts with the pieces that solve the most problems at the lowest cost.

![The suggested order starts with the pieces that solve the most problems at the lowest cost](assets/diagrams/adoption-roadmap-en.svg)

- **First week**
  - Draw up your first checklist from your own history.
  - Create the knowledge base and a one-page root instruction file.
  - Define the three gates and their exemptions.
  - Put the "read it in full first" and "list the callers" rules in place.
- **First month**
  - Switch to the two-file spec layout.
  - Add the "patch or design?" question, the evidence level and the "what I did not verify" section to review.
  - Create your known failing tests list.
  - Write the skill mapping table.
  - Create the deferral rubric.
  - Turn your two or three most important rules into one test each.
- **When risky work arrives**
  - Put trust boundaries and lightweight threat modeling in place.
  - Start deep review defined by target, scope and evidence level.
  - Separate the agent that produces the finding from the agent that scores it.
- **As the scale grows**
  - Split the lenses into separate agents.
  - Separate the archive from the knowledge base and tie the move to human approval.
  - Run periodic audits and research as workflows.
  - Test process changes on a past MR/PR.

The details of each step are in the note that begins with "Apply it in your own project" at the end of the relevant part.

<a id="closing"></a>

## Mistakes to Avoid

- **Writing everything into the root instruction file.** As the file grows, the agent gives each rule less attention.
- **Having the agent write the task and then, without approving it, having it do the review too.** Verification turns into a closed loop that approves itself.
- **Mixing up reference and rule.** A note saying "this is how it was used here" turns into a "do it this way" order in the next session.
- **Telling a single agent to "look at everything".** It produces scattered and shallow results.
- **Leaving deferral decisions unrestricted.** Findings get closed quietly with reasonable-sounding sentences.
- **Putting raw agent output directly into the knowledge base.** The agent starts treating suggestions that were never accepted as decisions.
- **Leaving agent outputs in the chat history.** A spec, report or threat model that is not written down effectively does not exist for the next session.
- **Setting up gates without exemptions.** They either slow the work down or get skipped quietly.
- **Changing the process without measuring it.** While fixing one problem, you lose a different check without noticing.

### Questions to Ask Your Team and Yourself

1. Where does an agent session opened today learn about a decision we made yesterday?
2. Can our agent tell a reference note from a rule that must be followed?
3. When an MR/PR says "it works", what is our basis for claiming "it broke nothing"?
4. How many times have we made the same patch? Did we stop the third time and question the design?
5. Which decisions is our agent making on our behalf, and are we aware of it?
6. In review, how do we tell whether a finding is evidence or narrative?
7. When did we last check the justification of a deferred finding against evidence?
8. When did we last go beyond individual diffs and look at the whole system?

## Where We Overlap with Industry Practice and the Literature

We built most of this structure starting from our own failures. Once the article was finished, we searched the literature and saw that others had found many of the pieces too. This did not bother us. It is not surprising that teams working with the same models go through similar failures and arrive at similar solutions.

Some parts of our process we took directly and tied to a rule. These are the brainstorming skill from superpowers and Claude Code's fresh-context subagent. Others arrived at some parts independently of us. Among them are Thoughtworks's progressive context disclosure technique, Davidson's ADR rules, BMAD's blind review and [Bitloops](https://bitloops.com/docs/evidence-driven-development/)'s Evidence-Driven Development. In some areas, others were ahead of us. Examples are Thoughtworks's curated shared instructions technique, Compound Engineering's step of writing back what was learned, [Bugbot](https://cursor.com/blog/bugbot-learning) learning rules from review feedback, and [CodeRabbit](https://docs.coderabbit.ai/knowledge-base/learnings) learning review preferences, which it calls learnings.

The three approaches closest to ours are [AWS AI-DLC](https://github.com/awslabs/aidlc-workflows) (approval at every stage, independent reviewer agents, an ADR log), Every's Compound Engineering, and Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook). In their own RFCs ([#1643](https://github.com/awslabs/aidlc-workflows/issues/1643), [#2569](https://github.com/awslabs/aidlc-workflows/issues/2569)), AI-DLC's contributors point to the fatigue that comes from asking for human approval at every stage. Unlike AI-DLC, our gates apply according to the risk of the work rather than on every task. Anthropic's playbook likewise routes higher-risk changes to a separate approval and writes the correction for a repeated mistake into CLAUDE.md. Where the playbook runs every MR/PR through the same review passes, our review grows its scope with the diff.

## What We Gained, What We Learned, and What Comes Next

Applying this approach has given us the following gains.

- **A common starting point.** A new agent session and a person who has just joined the project start from the same place. Every document in the knowledge base states its own type and status.
- **Review discussions that changed in nature.** The comments we wrote most often turned into a checklist. As a result, the conversation in review shifted from those items to design and business logic.
- **Concrete problems the process caught.** A CI that did not run tests, stale claims piling up in a threat model, deferral justifications without evidence and a skill deleted at its source are a few of them. None is a big deal on its own, but all of them could have piled up quietly.
- **Protected shared infrastructure.** Every deliberate deviation in shared infrastructure is tied to a decision, a marker and a test. When the source is updated, we also know what was lost.
- **Speed we can control.** The points where a human enters the loop are few and known in advance. Between those points, the agent does the exploration, the code and the tests.
- **Safe change on top of what exists.** A developer who knows an area only slightly, or a new agent session, builds the context for a fix or an added feature by reading. They do not need to guess or to ask the original developer. A well-meaning fix does not break a decision that was made deliberately. Thanks to the knowledge base, you do not need to know the area beforehand to start the work. Catching the mistakes that still get made is the job of the gates.

### What We Learned

1. **A rule that is not written down reaches no one.** The excellent work, the rules and the decisions you produce with the agent in a single session cannot be passed on to the next session, to you three months from now, or to your teammates, unless they are written somewhere the agent can reach. Quality starts with written rules the agent can read.
2. **Shipping the first version and sustaining the system are separate skills.** The agent shines on a blank page. In a living system, habits are what steer it. Reading before touching, doing impact analysis, telling patch from design and protecting decisions with tests are among those habits.
3. **Whoever verifies the work must not see the reasoning behind it.** Agents are weak at telling evidence from narrative and at checking the work they produced in their own context. Most of our rules exist to make these two weaknesses visible.
4. **The steps that need human approval and the gates' exemptions should be written down explicitly.** When they are not, the agent makes these decisions itself, with reasonable-looking justifications. Gates without exemptions, in turn, either slow the process down or get skipped.
5. **Every new rule has a context cost.** So before adding a rule we ask ourselves a question. Did this rule come out of a mistake we lived through, or are we writing it only because it looks good?

### What Comes Next: LAD v0.1

This article describes LAD for the first time. As the next step, we aim to publish it as a versioned methodology. This is what we want that version to contain.

- A small core that another project can put in place within a week, plus optional add-ons.
- A separation between the lasting principles and the tactics written to counter the weaknesses of today's models.
- A conformance checklist that serves as the criterion for saying "we practice LAD".
- Tool independence, meaning that the practices are defined by the capability they require, not by a particular tool.
- Moving more of the written rules into automated checks.
- A document guard test and a contradiction scanner that detect document staleness automatically. If code and document contradict each other, the code is taken as the reference and the contradiction is written up as a finding. For known failing tests, a follow-up task per row and a criterion for leaving the list.

This article was also written with the method it describes. The agent produced the first drafts, and I read every section, corrected it, and made the decisions.

## Appendix: Copyable Templates

The templates below are only examples. They are not exact copies of the files we use in our own project. They are simplified starting points for you to adapt, so change their sections and rules to fit your needs.

### Root Instruction File Skeleton

```markdown
# <Project>

<Technology and architecture in one line>

## Binding rules (hard)
1. <Places that must never be touched (e.g. shared infrastructure) and why>
2. <Module boundaries>
3. <Chosen libraries, banned alternatives>

## Work-loop gates
4. Design confirmation before code. Exempt: obvious bugfix, mechanical or
   isolated edit, rename, docs/config, approved plan, work carried out by
   a subagent. On work that touches
   security, the exemption removes the design confirmation, not the
   security questions.
5. Existing code is a reference, not unquestioned truth:
   impact analysis, surface it, question it, decide explicitly.
6. Scope discipline: only what the requirement calls for.
7. The agent may also open the task; a human approves its content.
   The review baseline is the requirement the human approved.
8. Closing: build 0 errors + tests green + file and route inventory
   + change scope check.

## Documents
| Need | File |
|---|---|
| Work loop | .ai/process/work-loop.md |
| Review checklist | .ai/process/review-checklist.md |
| Decisions | .ai/decisions/_index.md |
```

### Document Header

```markdown
# <Title>

**Status:** Settled | Reference (observation) | Draft
**Source:** <team decision, review mining, ADR-NNN>
**Date:** <date of the decision; a "from now on" note if needed>

## Summary (read this first)

- <3-6 bullets; enough for most work>

Stop here unless you need the detail.

---

## 1. ...
```

### Spec: business.md

```markdown
# <Topic>

**Status:** Draft, decisions under discussion

## Goal under discussion
## Why now
## Current state
### Exists and usable
### Missing
### Half-built / awaiting decision
## Scope
### In scope
### Out of scope (with reasons)
## Decisions taken (dated)
## Acceptance criteria candidates
## Open questions
### Awaiting decision
### Needs verification
### Needs a separate task
```

### ADR

```markdown
# NNN - <Decision title>

## Status
Proposed | Accepted | Deprecated | Superseded by NNN, <date>

## Context
<Which problem, which constraint, what was measured>

## Decision
<What we are doing>

## Rationale
<Why this decision; which evidence it rests on>

## Alternatives
<What we did not choose, and why>

## Consequences
<What it makes easier, what it makes harder, what we put under test protection>
```

### Finding and Deferral Record

```text
[High] <short title>
Location:     src/.../File.cs:142
Evidence:     Measurement (test run: <command>)
Uncertainty:  Confirmed
Score:        75 (scorer) · severity from impact, score from certainty
Mechanism:    <what happens, under which condition it triggers>
Time gate:    before merge

Deferral (if needed):
  Type:       inherited | product decision | contract change | another team | ...
  Evidence:   <git log output / link>
  Follow-up:  <task link (can be opened automatically; a human sets its priority)>
```

### Impact Analysis Table

| Symbol / contract | Affected places | Checked? |
| --- | --- | --- |
| `UserService.UpdateEmail()` | 3 callers (grep output attached) | Yes, tests green |
| `UserEmailChanged` event | 2 consumers | Yes, field added, backward compatible |
| `GET /api/users/{id}` response | frontend, mobile | No, recorded under "what I did not verify" |
