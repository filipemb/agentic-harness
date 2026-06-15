---
name: harness-bootstrapper
description: Use to prepare or rebuild an existing project's harness for AI: assesses what exists, diagnoses where the AI gets lost, and produces a short AGENTS.md plus on-demand docs plus constraints plus a validation command. Runs in the main thread, chaining the kit's pieces, with you in the loop.
---

# Harness Bootstrapper

Prepares a repository for an AI-first flow, chaining the kit's pieces in the main thread. Self-contained skill; delegates to existing skills and rules.

## Method

1. **Understand the project.** If it is legacy/unknown, run `legacy-codebase-onboarding` first.
2. **Assess what exists.** If a CLAUDE.md/AGENTS.md/rules already exist, audit with `rules-linter` (size, anti-patterns, links).
3. **Diagnose.** Identify where the AI does it the generic way in the real project (diagnose-first; see `.claude/rules/rules-hygiene-rule.md`).
4. **Write the core.** Generate the short AGENTS.md with `agents-md-author`; extract the detail into on-demand docs (progressive-disclosure).
5. **Instrument.** Fix constraints (lib/version/style) and the project's validation command (`.claude/rules/validate-by-command-rule.md`).
6. **Validate.** Run everything through `rules-linter`; confirm the base window is lean (`.claude/rules/context-budget-rule.md`).

## Output

The project's harness: short AGENTS.md plus detail docs plus constraints plus validation command, with the audit findings. It is a never-ending process: point out the next things to instrument.

## Deep dive (on-demand)
- Skills: agents-md-author, rules-linter, legacy-codebase-onboarding
- Rules: rules-hygiene, progressive-disclosure, constraints, validate-by-command, context-budget
