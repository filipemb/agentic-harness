# Subagent vs skill (isolate vs continue)

Before delegating or parallelizing (fan-out), decide by the isolate-vs-continue axis, not by habit. Subagent/fan-out when the point is to ISOLATE: disposable verbose output, parallelism, an adversarial eye (fresh context is a feature, not a bug), tool restriction, or a cheap model. Main thread (skill or direct execution) when the point is to CONTINUE: phases that share context (plan, implement, test), the main model's judgment and authority, iteration with back-and-forth, human in the loop.

**Why:** a subagent runs in isolated context and returns only a summary, so it loses the intermediate reasoning and the continuity; to feed it you re-synthesize the context the main thread already had for free (the "re-briefing tax"). A skill keeps everything alive in the same context. And loading is not obeying: no context mechanism guarantees enforcement, only a hook that blocks. Forcing one subagent per step does not give rigor (rigor comes from the human gates), it only gives the illusion of rigor and costs context and judgment.

**How to apply:**
- Per stage or task, ask: isolate (subagent) or continue (thread)? Do not delegate by reflex.
- A sequential pipeline, with human gates, whose phases share context goes on the main thread; fork only on the adversarial stages (review, challenge, validate), the verbose ones, and the tool-restricted ones.
- Symptom of a misused subagent: you need to re-explain to the subagent something the main thread already knows. That is a sign it should run on the thread.
- Skills changed the axis: a GENERIC subagent that discovers skills on demand covers what previously required N specialized agents. Prefer that to proliferating custom agents (matches the kit's minimal agent footprint).
- Subcase of the Workflow primitive (deterministic fan-out in JS) vs skill: `.claude/references/workflow-escalation-reference.md`. This rule is the umbrella principle; that reference is the specific case of when fan-out becomes a Workflow.
- Detail, documented mechanics, and examples: Axis 2 of the `harness-primitive-auditor` in `.claude/skills/harness-primitive-auditor/references/decision-criteria.md`.
