# Model strategy by phase

Use a strong model to plan and reason; a cheap, fast model to implement what is already planned. Raise the reasoning effort only when the task demands it.

**Why:** planning wrong costs dearly; implementing with a good plan is mechanical. Matching the phase to the model balances cost and quality.

**How to apply:**
- Planning/architecture: the most capable model, high effort.
- Plan-driven implementation: cheap model, low effort.
- Treat the model name as a replaceable example; the stable axis is strong-to-plan vs cheap-to-implement, not the name (which ages).

## Model per stage (composes with the isolate-vs-continue axis)

In a pipeline with subagents, refine by role:
- Adversarial fork (challenge, review, plan validation): the most capable model — judgment here changes the design.
- Mechanical judge over a preloaded artifact (checklist × diff): before any model, a deterministic check (script/lint) for every objective rule; the cheapest model only for what requires language understanding.
- Mid-reasoning judge (e.g. test coverage): the middle tier.
- Main thread: the session model, decided at launch or at the plan-approval gate.

Document the tier intent (strong/mid/cheap) next to every pin; the name ages, the intent doesn't. The right spend is inverted from instinct: a cheap main thread executing a closed plan, expensive forks distrusting it.

## Escalating the model does not fix context

An "open" plan has two causes with opposite treatments:
- **Requirement gap** (missing acceptance criteria, undefined contract): no model invents a spec that does not exist. With a human present: stop and ask the enumerated questions (multiple choice) before planning — never pick defaults and proceed. Unattended: abort (`needs-spec`) and return the enumerated questions to the request owner; no automatic relaunch.
- **Design load** with clear requirements: then escalate (`needs-stronger-model`) — relaunch only the planning phase on the strong model, reusing the saved state (cascade, not a from-scratch rerun).

## Exceptions and costs

- **Artifact criticality:** when an artifact is the only decision channel to a human in an unattended flow (e.g. a PR description carrying design caveats), the discipline is context, not model: an enumerated caveat payload in the fork's invocation + item-by-item verification on return. Only raise the tier if the cheap model still fails with the payload in place.
- **Mid-session switch:** prompt cache is per model — switching rewrites the whole prefix once (~context size × cache-write rate). At most one switch, at a phase boundary (plan approved → implementation); or prefer handoff + fresh window, which costs the same and also sheds rotten context.
