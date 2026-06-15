---
name: legacy-codebase-onboarding
description: Use to make the AI understand a legacy project before touching it: maps how the system actually is, including technical debt, without refactoring anything. The understanding becomes the basis for rules and for a phased refactoring plan.
---

# Legacy Codebase Onboarding

Understand first, refactor later. Do not refactor on day 1. Self-contained skill.

## Method

1. **Map the real thing.** The AI walks the codebase and describes how it actually is (modules, boundaries, flows, technical debt), without judging or rewriting.
2. **Touch no code.** This phase is understanding, not change. Keep the codebase as it is.
3. **Record where the AI gets lost.** Note the points where the model does it the generic way, as input for rules (see agents-md-author).
4. **Derive.** From the understanding, generate the initial AGENTS.md and a PHASED refactoring plan by parts/modules, prioritized by debt, to execute later.

## Output

The system map plus the loss points plus the initial AGENTS.md plus the phased refactoring plan (to execute later, not now).

## Deep dive (on-demand)
- agents-md-author (skill) · `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md`
