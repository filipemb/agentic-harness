---
name: spec-then-tasks-pipeline
description: Use to turn an idea or a large feature into a specification and then into modularized tasks, each implementable one at a time in a fresh window, sized to a PR. Covers decomposition and spec-first.
---

# Spec → Tasks Pipeline

From idea to modular execution, without blowing up context or PR size. Self-contained skill.

## Method

1. **Spec first.** From the idea, write the specification (the what, success criteria) and, if useful, a design doc plus summarized ADRs. Capture the context before coding.
2. **Decompose.** Break the feature into units implementable one at a time. Wrong code comes from missing context, not from too little work.
3. **Size.** Each task = one unit = one PR the size of a day (see `.claude/rules/pr-sizing-rule.md`).
4. **Package each task.** A file executable in a fresh window, referencing only the main docs (README, architecture, guideline, CLAUDE.md) and the task's own context (see context-pack-builder).
5. **Order.** Mark what is sequential (dependent) vs what can go in parallel (disjoint files).

## Output

The spec plus the task list, each with scope, context and acceptance criteria, in execution order.

## Deep dive (on-demand)
- `.claude/rules/plan-before-implement-rule.md` · `.claude/rules/pr-sizing-rule.md` · `.claude/references/three-tier-context-reference.md`
