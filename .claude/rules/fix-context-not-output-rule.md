# Fix the context, not the output

When the AI gets it wrong, fix the cause in the context (a missing file, schema, constraint, or a polluted window) instead of patching the output over and over. Wrong code is usually missing context, not missing work.

**Why:** patching the output treats the symptom and repeats the error on the next round. Fixing the context at the source resolves the whole class of problem. Mixing planning+implementing or unrelated tasks in the same window is a common cause.

**How to apply:**
- Got it wrong? Ask what was missing from the context before asking again.
- A window mixing subjects: open a new one and isolate (see `.claude/rules/context-budget-rule.md`).
- Turn the recurring fix into a rule/example (see `.claude/rules/rules-hygiene-rule.md`), not a manual patch.
