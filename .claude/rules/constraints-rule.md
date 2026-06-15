# Explicit constraints

Pin down the constraints that take the AI out of the generic decision: library and version, test framework, style, project standards, and what NOT to do.

**Why:** without a constraint, the AI picks the generic average it saw in training, not the way your project does it. A constraint is what anchors the output in your context.

**How to apply:**
- State the exact lib+version instead of "use an HTTP lib".
- Spell out the expected test style, error handling, and commit standard.
- Include explicit prohibitions (do not introduce a new dependency, do not touch outside the scope).
