# Mediate prompts through the prompt-builder

In this workspace, use the `prompt-builder` method (`.claude/skills/prompt-builder/SKILL.md`) as a filter at both instruction boundaries.

**1. User requests (only the non-trivial ones).** Before acting on a request that is vague, multi-part, ambiguous, or that opens a new task, run it through the method: anatomy (persona/task/context/constraints/output), vague-term hygiene, acceptance criterion. If the refinement fills gaps or resolves ambiguity, surface a compact restatement (2-4 lines: what I understood + what I will do) before executing, and proceed unless corrected. If the request is already clear after the refinement, just execute, without ceremony.

**Skip (trivial):** confirmations (yes/go ahead/ok), short directives that continue the current work, and already-precise requests. Do not run the builder for nothing.

**2. Subagent chaining.** When you take a subagent's output and build the next instruction (for another subagent or for the next step), construct that instruction through the prompt-builder method: isolate the result as data, define the next task with persona/constraints/output, instead of passing along the raw text.

**Why:** output quality is a function of input quality. Structuring the request at entry and the instruction in the chaining reduces rework and hallucination, and keeps consistency. The cost is only justified when there is ambiguity or risk; that is why the scope is non-trivial.

Reinforcement: the `prompt-mediation-reminder` hook (UserPromptSubmit) re-surfaces this rule on every prompt, because an always-on rule alone is drowned out in a long session. The hook reminds; the one who applies it and shows the restatement is the model.

**How to apply:**
- Do not dump a full XML prompt every turn; the compact restatement is enough as evidence of the mediation.
- Example of a compact restatement: "Got it: audit Tier 1 and apply only the cheap improvements before Tier 2, no gold-plating. I will check the artifacts against hygiene/no-vague/progressive-disclosure and apply what pays off."
- When critical, non-inferable context is missing, use `prompt-elicitor` instead of guessing.
- Refining the quality of a subagent's *result* (not the next prompt) is the job of a validator/reviewer, not of this rule.
