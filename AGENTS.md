# IA First Harness

A Claude Code harness with prompt and context engineering best practices, encoded as artifacts (rules, references, skills, agent, hooks, workflows). Derived from the **IA First** course by Tech Leads Club. Self-hosted: the kit writes and validates its own pieces. Overview, principles, wiring workflows, and license in `README.md`.

Source of truth: this `AGENTS.md` (industry standard). `CLAUDE.md` is just `@AGENTS.md` — **edit only `AGENTS.md`**.

## Always-on rules

@.claude/rules/rules-hygiene-rule.md
@.claude/rules/progressive-disclosure-rule.md
@.claude/rules/no-vague-terms-rule.md
@.claude/rules/prompt-builder-mediation-rule.md
@.claude/rules/validate-by-command-rule.md
@.claude/rules/context-budget-rule.md
@.claude/rules/dev-focus-rule.md
@.claude/rules/fix-context-not-output-rule.md
@.claude/rules/plan-before-implement-rule.md
@.claude/rules/pr-sizing-rule.md

## Always-on reference (exception: force-loaded guardrail)

Durable learning becomes an artifact, not personal memory. Being a guardrail, this reference is always loaded (not on-demand):

@.claude/references/memory-vs-context-reference.md

## Situational rules (on-demand, not @import to avoid weighing down the window)

- `.claude/rules/constraints-rule.md` — pin lib/version/style when writing a prompt/spec.
- `.claude/rules/fresh-content-rule.md` — inject current docs into a version-sensitive task.
- `.claude/rules/context-handoff-rule.md` — file-based handoff when switching windows.
- `.claude/rules/model-strategy-rule.md` — strong model plans, cheap one implements; tier per subagent role; escalation does not fix a spec gap (`needs-spec` vs `needs-stronger-model`).
- `.claude/rules/subagent-vs-skill-rule.md` — isolate (subagent/fan-out) vs continue (skill/thread) when delegating or parallelizing.

## Skills

- `prompt-builder` — assembles/rewrites a prompt autonomously (`.claude/skills/prompt-builder/`). Per `prompt-builder-mediation-rule`, it mediates non-trivial requests and the chaining of subagent outputs.
- `prompt-elicitor` — interviews to assemble the prompt when context is missing (`.claude/skills/prompt-elicitor/`).
- `rules-linter` — audits and fixes rule/CLAUDE.md/AGENTS.md; converts CLAUDE.md into AGENTS.md (`.claude/skills/rules-linter/`).
- `ai-review-gate` — review gate against a guideline, blocking verdict on the main thread (`.claude/skills/ai-review-gate/`).
- `agents-md-author` — generates AGENTS.md/CLAUDE.md from the code, diagnose-first (`.claude/skills/agents-md-author/`).
- `context-pack-builder` — assembles the complete context pack of a request (`.claude/skills/context-pack-builder/`).
- `spec-then-tasks-pipeline` — idea → spec → modularized tasks sized to a PR (`.claude/skills/spec-then-tasks-pipeline/`).
- `legacy-codebase-onboarding` — understand legacy before touching it; basis for rules and phased refactoring (`.claude/skills/legacy-codebase-onboarding/`).
- `harness-bootstrapper` — prepares/rebuilds a project's harness, chaining the kit (`.claude/skills/harness-bootstrapper/`).
- `artifact-author` — creates a new artifact of the harness itself (rule/ref/skill/agent/hook/workflow) following the conventions and validating (`.claude/skills/artifact-author/`).
- `harness-primitive-auditor` — audits an existing harness and recommends the right primitive per artifact, by the trigger-vs-enforcement and isolate-vs-continue axes (`.claude/skills/harness-primitive-auditor/`).
- `skill-architect` — skill design lens (vendored, CC-BY-4.0 by Felipe Rodrigues); used by `artifact-author` when creating/restructuring a skill (`.claude/skills/skill-architect/`).

## References (on-demand)

- `.claude/references/prompt-format-reference.md` — Markdown vs XML-like, input safety, meta prompt.
- `.claude/references/persona-design-reference.md` — persona as amplifier; inverted persona.
- `.claude/references/prompt-phrasing-sensitivity-reference.md` — phrasing changes the output a lot (behavior), but there is no universal syntactic recipe; test variants.
- `.claude/references/few-shot-reference.md` — zero/one/few-shot and the probability rationale.
- `.claude/references/review-guideline-reference.md` — ai-review-gate criteria (architecture, severity).
- `.claude/references/rag-vs-mcp-reference.md` — RAG vs MCP, cost of heavy MCP, when to pass directly.
- `.claude/references/mcp-authoring-reference.md` — build your own MCP server: 3 primitives, transport, build+validate with Inspector.
- `.claude/references/agent-context-loading-reference.md` — how AGENTS.md and Skills load under the hood (precedence/injection/lazy-load; skills in 3 layers; ETH "less is more" evidence).
- `.claude/references/generation-params-reference.md` — temperature/top-p and the link to hallucination.
- `.claude/references/improve-response-strategy-reference.md` — the 3 levers: prompt, context/RAG, fine-tuning.
- `.claude/references/three-tier-context-reference.md` — the 3 tiers of context (what/how/why).
- `.claude/references/llm-fundamentals-reference.md` — token/prediction/attention/cost and limitations.
- `.claude/references/tool-selection-reference.md` — criteria for choosing an AI tool.
- `.claude/references/hooks-reference.md` — hook templates (Windows), where to activate.
- `.claude/references/workflow-escalation-reference.md` — when a flow becomes a Workflow (fan-out) vs a skill.

## Workflows (fan-out orchestration, deterministic executor)

Templates in `.claude/workflows/`, run by the Workflow tool. In-loop rule: decision stays with the human; the Workflow executes the approved work or read-only work.

- `spec-to-tasks` — implements ALREADY approved tasks in parallel, one per worktree, and validates each.
- `review` — reviews by dimensions → adversarial verification → verdict.
- `legacy-onboarding` — read-only readers map modules in parallel → synthesis.

## Agents

- `subagent-isolation-agent` — isolates a task that would pollute the context (heavy MCP, large log, read-only research) and returns only the distilled result (`.claude/agents/`).

## Hooks

- `prompt-mediation-reminder` (UserPromptSubmit) active: on every prompt, reminds of 3 disciplines that get drowned out on their own — prompt mediation (`prompt-builder-mediation-rule`), plan before (`plan-before-implement-rule`), and validate before "done" (`validate-by-command-rule`). The hook reminds, the model acts.
- `harness-lint` (PostToolUse) active: on every edit, warns if a rule/skill exceeds 100 lines or if there is a broken relative link.
- `precompact-handoff` (PreCompact) + `reinject-handoff` (SessionStart compact) active: handoff via document on auto-compaction (near the window ceiling, not at 200k). Soft context usage: use `/context` (not hookable).
- Scripts in `.claude/hooks/`; `validate.ps1` and `session-start.ps1` are drop-in for real projects (see `hooks-reference`).
