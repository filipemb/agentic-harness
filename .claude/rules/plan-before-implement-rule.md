# Plan before implementing

For a non-trivial task, produce a reviewable plan (files to change, approach) and pause for adjustment before implementing. Use Claude Code's native plan mode. The plan is the human checkpoint.

**Why:** reviewing the plan is cheap; reviewing the wrong code is expensive. The plan lets you correct course before a single line is written and keeps the human in the loop.

**How to apply:**
- Enter plan mode; produce the plan; wait for approval; only then implement.
- Separate the planning window from the implementing window (see `.claude/rules/context-budget-rule.md`).
- Planning and implementing in distinct phases avoids mixing context.
- Anti-drift: if the change alters something documented in an artifact (rule, skill, AGENTS.md, linked doc), include in the plan the step to update that artifact — otherwise it silently goes stale.
