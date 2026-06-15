# PR sizing

Size each change to the equivalent of one reviewable day of human work. Break development into task = unit = PR. One unit at a time.

**Why:** the bottleneck is human review. A large PR stalls the review and hides defects. A small unit with complete context is easier to validate and to get right.

**How to apply:**
- A large feature becomes several tasks, each a PR the size of a day.
- The context lives in the task/ticket itself.
- If the plan exceeds ~1 day, slice it before implementing (see `.claude/rules/plan-before-implement-rule.md`).
