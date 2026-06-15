# Reference: the three tiers of context (what / how / why)

A framework for deciding what goes into the context/AGENTS.md and where each part lives. Load when structuring a project's harness or assembling the context of a task.

## THE WHAT

The task itself: specification, success criteria, the expected result. Lives in the task/ticket itself.

## THE HOW

The execution conventions: generate tests, generate docs, commit format, error handling, style. Lives in the AGENTS.md/CLAUDE.md and the guidelines (architecture, best practices).

## THE WHY

The purpose: mission, OKR, business domain. Lives in a high-level context doc, pulled when the decision depends on the why.

## How to use

- Every task needs THE WHAT; most need THE HOW; THE WHY enters when the decision is about direction/trade-off.
- Separate by tier so you do not dump everything every time: the permanent HOW stays in the harness; THE WHY loads on demand; THE WHAT lives in the task.

## Actionable summary

- THE WHAT = task/criteria (in the task).
- THE HOW = conventions (in the AGENTS.md/guidelines).
- THE WHY = mission/domain (on demand).
- Separating by tier avoids loading irrelevant context per task.
