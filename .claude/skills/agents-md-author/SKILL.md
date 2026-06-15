---
name: agents-md-author
description: Use to generate an AGENTS.md (and the CLAUDE.md pointer) from a project's code, following the point-by-point anatomy (non-obvious setup, docs decision tree, General Rules, integrations, on-demand docs), with diagnose-first. Also to align a project to the canonical AGENTS.md + CLAUDE.md standard via @import/symlink (edit only the AGENTS.md). To audit or convert an existing file, use rules-linter.
---

# AGENTS.md Author

Generates the project instruction file that makes the AI work the project's way, not the generic way. Self-sufficient skill; rules at the end.

## Method

1. **Diagnose first (deep analysis).** Understand the project and run the AI on a real task; observe where it does the generic thing instead of the project's way. That delta is what becomes the AGENTS.md. Do not document blindly. For the understanding, lean on `.claude/skills/legacy-codebase-onboarding/SKILL.md`.
2. **Follow the skeleton.** Fill in `template.md` (companion) point by point, with examples: non-obvious setup, architecture principles + a "what to read" decision tree, General Rules, integrations, specific docs. Only the NON-obvious.
3. **Write short.** Under 100 lines. The file describes the structure and points to detail docs loaded on demand.
4. **Wiring the canonical AGENTS.md.** AGENTS.md is the industry standard; it is the source of truth and you edit ONLY it. CLAUDE.md becomes a pointer (`@AGENTS.md` at the top; on Windows use import, not symlink — it requires Admin). Detail and caveats in `template.md`.
5. **Constraints and validation.** Fix lib/version/style (constraints) and the project's acceptance command (validate-by-command).
6. **Audit.** Run the result through `rules-linter` (size, anti-patterns, links).

## Output

The short AGENTS.md + the list of detail docs it references + the CLAUDE.md pointer. If the project already has one, delegate the audit/conversion to `rules-linter` and return the findings + the corrected version.

## Depth (on-demand)
- Point-by-point skeleton: `template.md`
- `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md` · `.claude/rules/constraints-rule.md`
