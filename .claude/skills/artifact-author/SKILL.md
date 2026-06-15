---
name: artifact-author
description: Use to create a new HARNESS artifact (rule, reference, skill, agent, hook or workflow) following the kit's conventions. Decides the scope, writes the body, checks for trigger collision and hands off to the validators. To prepare a whole project's harness use harness-bootstrapper; to generate a project's AGENTS.md use agents-md-author.
---

# Artifact Author

Creates a new harness piece following the conventions, in the main thread (you see and approve each decision). Composes the existing pieces; does not repeat them.

## Method

1. **Scope.** Decide between rule / reference / skill / agent / command / mcp / hook / settings / memory / workflow. If an artifact already covers it, FOLD into it instead of creating (anti-duplication).
2. **Anti-collision.** Compare the intent against the existing skills' `description`; if it overlaps the trigger, adjust the boundary or fold.
3. **Body, by scope:**
   - **rule:** instruction plus **Why** plus **How to apply**. Thin (target <40 lines).
   - **reference:** dense, with an **Actionable summary** at the end. Loads on-demand.
   - **skill/agent:** surgical `description` plus Method plus Output plus Deep dive; agent includes a limits section (can/cannot/scope).
   - **workflow:** follow the API (`meta` literal plus `pipeline`/`parallel`), NOT the prompt-builder (it is code).
   For the instruction text (rule/ref/skill/agent), apply the `prompt-builder` anatomy (persona/task/context/constraints/output).
4. **Hygiene.** `rules-hygiene` (short, diagnose-first, minimal example), `progressive-disclosure` (on-demand pointer, no `[[wikilink]]`, `@import` only in CLAUDE.md).
5. **Validate (do not declare done without it).** `harness-lint` runs on save (hook); run `rules-linter` (structure) and, if it is a behavior change, `ai-review-gate` (judgment). **If it is a substantial skill (creation/restructuring, not a trivial edit):** also run `skill-architect` as an extra design lens, and revalidate the set (not just the file), incrementally. Frontmatter/naming constraints from the spec: `skills-ref validate ./skill` (see `.claude/references/agent-context-loading-reference.md`).
6. **Register.** Index it in `CLAUDE.md` (and `@import` if it is an always-on rule).

## Output

The new artifact at the right path plus the entry in the `CLAUDE.md` index plus the validators' result. If the right scope was to fold, the diff in the existing artifact instead of a new file.

## Deep dive (on-demand)
- Anatomy/text: `.claude/skills/prompt-builder/SKILL.md`
- Conventions: `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md`
- Validation: `.claude/skills/rules-linter/SKILL.md` · `.claude/skills/ai-review-gate/SKILL.md`
- Scopes: `.claude/references/workflow-escalation-reference.md`
