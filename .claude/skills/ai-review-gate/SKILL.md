---
name: ai-review-gate
description: Use before finalizing a change or artifact to review it against the architecture guideline and give a blocking verdict (fails it with an explanation of what to fix and why) before human review. Runs on the main thread, with you in the loop.
---

# AI Review Gate

Quality gate that fails a change before the human. Runs on the main thread (visible and approvable), not as an autonomous subagent. Dual function: blocks defects and teaches the author.

Scope: code or behavior change against the architecture guideline. Auditing the structure of an instruction file (rule, CLAUDE.md, AGENTS.md) is the job of `rules-linter`, not here.

## Method

1. **Load criteria.** Use the project's architecture guideline; failing that, use `.claude/references/review-guideline-reference.md` as the base.
2. **Review.** Check the diff/artifact criterion by criterion (architecture, conventions, principles, anti-patterns, scope).
3. **Classify findings:**
   - **Blocking:** bug, broken contract, violates architecture, out of scope, security risk.
   - **Non-blocking:** style/preference. Points it out, does not fail.
4. **Verdict:**
   - **FAILED** if there is a blocking finding: list each one as `file:line → problem → fix → why`.
   - **PASSED** if only non-blocking findings remain (or nothing).
5. **Route.** A failure goes back to the author with what to fix and learn; only the passed change proceeds to the human.

## Output

The verdict (FAILED/PASSED) + the blocking findings with fix and justification + the non-blocking ones separately. Do not fail over preference.

## Depth (on-demand)
- Criteria and severity: `.claude/references/review-guideline-reference.md`
