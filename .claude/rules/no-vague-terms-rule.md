# No vague terms

Do not accept or emit an instruction with a vague term and no concrete target: "optimize", "improve", "refactor", "make it robust", "clean up", "adjust". Every directive needs target + example + direction.

**Why:** a vague term forces the model to guess the goal, and it guesses the generic average, not what you want. Inconsistent result and several rounds of correction. Specificity is what swaps "guesswork" for directed work.

**How to apply:**
- On receiving a vague request, ask for (or define) the target: optimize what, measured how, in which direction.
  - Bad: "optimize this function."
  - Good: "reduce the allocations in this loop; target: zero allocation per iteration; validate with benchmark X."
- Whenever possible, attach an objective acceptance criterion (command, test, metric) instead of subjective judgment.
- In generated prompts, swap the vague adjective for the measurable constraint before delivering.
