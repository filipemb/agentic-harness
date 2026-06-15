# Validation by command

Every change that produces a verifiable artifact needs objective proof: a command that runs and whose exit code (0 = passed, nonzero = failed) decides whether it is right. Do not accept "it looks good" nor the AI's subjective judgment as the acceptance criterion.

**Why:** the AI, like a person, errs when judging its own work. A passing test, a clean lint, a green build are deterministic, repeatable, and cheap proof. Without a command, validation becomes opinion and the defect slips through.

**How to apply:**
- Before implementing, define the acceptance command (test, lint, build, type-check, script). Paste the command and the result, not the impression.
- If no command exists to prove it, create the smallest possible one (a smoke test) before calling it done.
- For a non-executable artifact (rule, doc, prompt), the equivalent "command" is the `rules-linter` (size/anti-patterns) or the `ai-review-gate` (guideline).
