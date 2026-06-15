---
name: harness-primitive-auditor
description: Use to audit an existing Claude Code harness or pipeline (skills, agents, rules, hooks, references) and recommend the RIGHT primitive for each artifact, covering rule path-scoped vs unconditional, skill vs subagent, when a convention should become a hook, and when a subagent pipeline should collapse into a composite skill. Typical triggers include is this the right primitive, should this be a hook a rule or a skill, agents vs skills, reorganize my harness, evaluate my pipeline, does the pipeline need subagents. Decides by two mechanical axes, trigger-vs-enforcement and isolate-vs-continue. Do NOT use to CREATE a new artifact (use artifact-author) nor to audit the size or structure of a SINGLE isolated rule (use rules-linter).
license: CC-BY-4.0
metadata:
  author: Filipe
  version: 1.0.0
---

# Harness Primitive Auditor

Audits an existing harness and says, per artifact, whether it is on the right primitive. Decides by documented Claude Code mechanics, not by preference. Runs in the main thread, with you in the loop.

Born from real, recurring mistakes: a path-scoped rule whose trigger is intent (fires late), a verifiable convention left as a reminder instead of a hook, and a sequential pipeline packaged as N subagents (loses context and judgment). Look for these three before anything else.

## Method

1. **Inventory.** List the artifacts (skills, agents, rules, hooks, references) with the CURRENT primitive of each. For a pipeline, list each stage and its mechanism.
2. **Scope.** Classify the INTENT of each by the kit's scopes (rule / skill / agent / hook / command / mcp / settings / reference). See `references/decision-criteria.md` §scopes.
3. **Axis 1 — trigger vs enforcement** (table below). ALWAYS separate the two questions: does the context enter the window? (trigger) and does the model obey? (enforcement).
4. **Axis 2 — isolate vs continue** (table below). Decides subagent vs skill.
5. **The 3 flags** below. They are the costly mistakes; mark each occurrence.
6. **Verdict plus reorg.** Per artifact: `current → recommended plus why (1 line)`. Then a reorg plan ordered by impact.

## Axis 1 — trigger vs enforcement (loading ≠ obeying)

| Mechanism | Trigger | Enforcement |
|---|---|---|
| CLAUDE.md / rule without `paths:` | guaranteed (session start) | best-effort |
| path-scoped rule (`paths:`) | deterministic but LAZY (only when it reads a matching file) | best-effort |
| skill (`description`) | model-driven (semantic, no guarantee) | model-driven |
| hook (PreToolUse/UserPromptSubmit) | deterministic in the cycle | **only real enforcement** (exit 2 / deny) |

Rule: no CONTEXT mechanism guarantees enforcement; only a blocking hook. Ask "is this context (guide) or a gate (enforce)?".

## Axis 2 — isolate vs continue (subagent vs skill)

| Use a SUBAGENT when | Use a SKILL when |
|---|---|
| verbose disposable output to isolate | phases share a lot of context |
| parallelism / fan-out | needs the main thread's judgment |
| adversarial view (fresh context = feature) | iteration / back-and-forth |
| restrict tools / cheap model | human in the loop between steps |

Subagent = isolated context, returns only a summary (loses reasoning and continuity). Skill = same context, keeps authority. A skill can `context: fork` to isolate ONLY the stages that need a fresh view.

## The 3 flags (diagnose-first)

- **F1 — path-scoped rule with an intent trigger.** `paths:` matches code, but the need begins before any Read (e.g. "implement ticket X"). It fires late. → make it unconditional (no `paths:`) or inject it via a UserPromptSubmit hook.
- **F2 — a verifiable convention turned into a reminder.** A rule checkable by command (commit prefix, forbidden trailer, naming) AND with an observed violation → candidate for a PreToolUse hook (exit 2). With no history of violation, do NOT instrument (diagnose-first).
- **F3 — a sequential pipeline as N subagents.** Sequential stages, human-gated, sharing context, each in a subagent → collapse into a composite skill in the main thread; keep `fork`/subagent only on the adversarial stages (review, challenge, validate) and on the fan-out. The discipline comes from the human gates, not from the delegation.

## Output

Table `artifact | current primitive | recommended | why` plus a reorg plan ordered by impact. In a pipeline, mark each stage as keep-in-thread / fork-subagent / make-it-a-hook / make-it-a-rule.

## Deep dive (on-demand)
- Documented mechanics, determinism ranking, examples and scopes: `references/decision-criteria.md`
- Validate the result before delivering: `.claude/skills/rules-linter/SKILL.md` (structure) · `.claude/skills/ai-review-gate/SKILL.md` (behavior change)
- To CREATE or move an artifact after the verdict: `.claude/skills/artifact-author/SKILL.md`
