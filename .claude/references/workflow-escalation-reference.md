# Reference: when a flow escalates from skill to Workflow

Load when deciding whether a harness flow runs as a skill (main-thread) or as a Workflow (fan-out orchestration).

## The in-loop rule

The decision stays with the human (in-loop): the plan, the verdict, the merge. Mechanical execution of ALREADY APPROVED work, or a READ-ONLY sweep, can go to a Workflow/fan-out, because it decides nothing.

## Stays a skill (main-thread) when

- 1 step or a few, no parallelism.
- you want to see and approve each step.
- it involves a product decision.

## Becomes a Workflow when

- fan-out: N independent items (tasks, modules, review dimensions).
- parallelism with isolation (worktree for mutating disjoint files).
- adversarial verification (several skeptics per finding).
- the work was already approved (plan) or is read-only.

## Worktree

Use `isolation: 'worktree'` only when agents MUTATE files in parallel (e.g. implementing disjoint tasks). Read-only does not need it.

## Map of the flows

- `spec-then-tasks` → `pipeline` Workflow + a worktree per task (after the plan is approved).
- `review` / heavy validate-before-done → Workflow: dimensions → adversarial verification → synthesis.
- `legacy-onboarding` (large codebase) → `parallel` Workflow of read-only readers → synthesis.
- prompt mediation, plan-before, harness-bootstrapper → stay skill/main-thread (in-loop).

## Do not confuse it with an orchestrator agent

A Workflow is DETERMINISTIC orchestration in JS (the course's "JSON-driven executor"), not an autonomous LLM orchestrator. That is why it is safe: it decides no product, it only coordinates approved or read-only work.

## Actionable summary

- Decision with the human; approved or read-only execution in the Workflow.
- Fan-out / parallel / adversarial / worktree → Workflow. One step / in-loop → skill.
- Templates in `.claude/workflows/`.
