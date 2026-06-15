# Reference: code review guideline (gate)

The criteria the `ai-review-gate` uses to reject or approve a change before human review. A guideline written by someone who understands the architecture is what turns the AI into a quality and teaching gate. Load when running the gate or when writing a project's guideline.

## What a good guideline contains

- **Architecture and boundaries:** what each module may and may not know; allowed dependencies; where the logic should live.
- **Project conventions:** names, test structure, commit format, error handling, logging.
- **Principles:** SOLID, KISS, YAGNI, fail-fast, no dead code, no out-of-scope code.
- **Forbidden anti-patterns:** the project-specific recurring mistakes (this is where the value lives, not in generic theory).
- **Minimal examples:** one right and one wrong, from the project itself.

## How the gate uses it

1. Loads the project's guideline (or this base) + the diff/artifact.
2. Reviews criterion by criterion.
3. Classifies each finding by severity.
4. Rejects with an explanation of what to fix **and why** (a dual function: it blocks the defect and teaches the author).
5. Only what survived the gate goes on to the human.

## Severity

- **Blocking:** bug, broken contract, violates architecture, out of scope, security risk.
- **Non-blocking:** style, preference. Flag it, but do not reject.

## Actionable summary

- Guideline = architecture + convention criteria written by a senior, with the project's anti-patterns.
- The gate rejects blocking issues with an explanation; ignores preference.
- Dual goal: quality and teaching. Each rejection says what and why.
