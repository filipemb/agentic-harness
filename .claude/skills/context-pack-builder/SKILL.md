---
name: context-pack-builder
description: Use to assemble the context pack for a request before asking for the implementation: gathers related files, full stack trace, schema, lib versions and relevant API responses, ensuring complete, non-truncated context.
---

# Context Pack Builder

Assembles the right context for the AI to decide well, instead of leaving it to guess. Self-sufficient skill.

## Method

1. **Identify the target.** What is going to be done and where in the code.
2. **Gather the necessary and sufficient.** Related files (not just the main one), the FULL stack trace (not clipped), the database schema, lib versions, the relevant API contract/response.
3. **Pointer vs dump.** Describe the file and point to the path when it fits; inject whole only what needs to be whole (see `.claude/rules/progressive-disclosure-rule.md`).
4. **Check completeness.** Whole stack trace? schema present? version pinned? Truncated context produces wrong decisions.
5. **Respect the budget.** Only the necessary, in a dedicated window (see `.claude/rules/context-budget-rule.md`).

## Output

The context pack ready to paste into the implementation prompt, with each piece labeled and the external input isolated.

## Depth (on-demand)
- `.claude/rules/context-budget-rule.md` · `.claude/references/three-tier-context-reference.md`
