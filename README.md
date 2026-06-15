# IA First Harness

A **Claude Code** harness that encodes **prompt and context engineering** best practices as versioned artifacts (rules, references, skills, agent, hooks, workflows). Self-hosted: the kit itself is used to write and validate its pieces.

Derived from the teachings of the **IA First** course by **[Tech Leads Club](https://www.techleads.club)** (TLC). The course content is not redistributed here — this repository contains **original** artifacts that apply the principles. Designed to be **portable**: the principles serve to harden any harness (Claude Code, Cursor, etc.); the concrete implementation uses Claude Code conventions.

> Project source of truth: **`AGENTS.md`** (industry standard). `CLAUDE.md` is just a pointer (`@AGENTS.md`), because Claude Code does not read `AGENTS.md` natively. **Edit only `AGENTS.md`.**

---

## Principles (the "why" behind everything)

The entire harness derives from these principles. Each artifact exists to instrument one of them.

- **In-loop:** the decision is the human's. No autonomous LLM-orchestrator; fan-out only executes what is approved or read-only work.
- **Lean / minimal-first:** what enters the window costs attention and money and increases hallucination. Short rules, lean skills, cut pure concept. The most restrictive limit wins.
- **Progressive disclosure:** short always-on index + detail loaded on-demand. Never dump everything.
- **Anti-duplication:** if an artifact already covers it, **fold** into it; do not create a sibling that repeats the trigger.
- **Diagnose-first:** document where the AI actually errs, observing it on the real task — not blindly, not preemptively.
- **Validate-by-command:** objective proof (test/lint/build/linter), not "looks good" nor the AI's subjective judgment.
- **Fix context, not output:** when the AI errs, fix the cause in the context (a missing file/schema/constraint, or a polluted window), do not patch the output.
- **Plan before implement:** a non-trivial task produces a reviewable plan + a pause before executing.
- **Durable learning becomes an artifact:** a project decision/convention/feedback becomes a rule/reference/skill, never personal memory.

### The two axes for choosing the primitive

Each artifact is the primitive it is by two mechanical axes:

1. **Trigger vs enforcement.** Is the knowledge *consulted when relevant* (reference), *permanent behavior* (rule), an *actionable process* (skill), or does it need *deterministic, per-event guarantee* (hook)? Loading is not obeying: only a hook enforces.
2. **Isolate vs continue.** Does the task want to **isolate** (disposable verbose output, parallelism, adversarial view, restricted tools → subagent/workflow) or **continue** (phases that share context, judgment, human in the loop → skill/main thread)?

---

## Folder structure

```
.
├── AGENTS.md              # Source of truth: harness index + always-on rules (@import)
├── CLAUDE.md              # Pointer: @AGENTS.md (Claude Code reads this; edit AGENTS.md)
├── README.md              # This file
├── LICENSE                # CC-BY-4.0
└── .claude/
    ├── rules/             # Permanent behavior (always-on or situational)
    ├── references/        # Decision/mechanics knowledge, loaded on-demand
    ├── skills/            # Actionable processes (each one in a folder with SKILL.md)
    ├── agents/            # Subagents (isolated context, return the distilled result)
    ├── hooks/             # Deterministic per-event scripts (PowerShell, Windows)
    └── workflows/         # Deterministic fan-out (JS), run by the Workflow tool
```

Loading convention: `@import` in `AGENTS.md` for the always-on; relative path (`.claude/...`) for the on-demand pointer; never `[[wikilink]]` (that belongs to the memory system only).

---

## Rules — permanent behavior

Why a rule: an always-valid principle (enforcement), not a procedure nor an event. The **always-on** ones are `@import`ed in `AGENTS.md`; the **situational** ones load on-demand to avoid weighing down the window.

### Always-on

| Rule | What it does | Principle |
|---|---|---|
| `rules-hygiene-rule` | Diagnose-first; short file (>100 lines already errs); no theory/vague term/hardcoded mutable count | Lean + diagnose-first |
| `progressive-disclosure-rule` | Short index + pointers; detail on-demand; link convention | Progressive disclosure |
| `no-vague-terms-rule` | Refuses a vague directive ("optimize") without target + example + measurable direction | Specificity |
| `prompt-builder-mediation-rule` | Mediates a non-trivial request and subagent chaining via the prompt-builder method | Input quality |
| `validate-by-command-rule` | Every verifiable change needs a command with an exit code; no "looks good" | Validate-by-command |
| `context-budget-rule` | Lean window isolated per task; attention dilutes with size (context-rot) | Context budget |
| `dev-focus-rule` | AI amplifies good practices, not vibe coding; quality non-negotiable | Quality |
| `fix-context-not-output-rule` | Erred? Fix the cause in the context, do not patch the output | Fix context not output |
| `plan-before-implement-rule` | Reviewable plan + pause before implementing; anti-drift of artifact in the plan | Plan before implement |
| `pr-sizing-rule` | Task = unit = PR the size of one reviewable day | Small PR |

### Situational (on-demand)

| Rule | What it does | Principle |
|---|---|---|
| `constraints-rule` | Pin lib/version/style/prohibitions when writing a prompt/spec | Explicit constraints |
| `fresh-content-rule` | Inject current docs into a version-sensitive task (training lags) | Fresh content |
| `context-handoff-rule` | File-based handoff when switching windows, instead of `/compact` | Clean continuity |
| `model-strategy-rule` | Strong model plans, cheap one implements | Cost per phase |
| `subagent-vs-skill-rule` | Decide isolate (subagent/fan-out) vs continue (skill/thread) before delegating | Isolate vs continue |

---

## References — on-demand knowledge

Why a reference: a comparison/mechanics of **stable decision**, consulted when the subject comes up — not always-on behavior nor a process. Exception: `memory-vs-context-reference` is **force-loaded** (guardrail).

| Reference | What it covers |
|---|---|
| `memory-vs-context-reference` | Memory vs rule vs context + **decree: durable learning becomes an artifact, not memory** (force-loaded) |
| `prompt-format-reference` | Markdown vs XML-like, input safety, meta prompt |
| `persona-design-reference` | Persona as amplifier; inverted persona |
| `prompt-phrasing-sensitivity-reference` | Phrasing changes the output a lot (behavior), but there is no universal syntactic recipe — test variants |
| `few-shot-reference` | Zero/one/few-shot and the probability rationale |
| `review-guideline-reference` | ai-review-gate criteria (architecture, severity) |
| `rag-vs-mcp-reference` | RAG vs MCP; CLI vs MCP vs Skill + safety; MCP vocabulary + Inspector; plug in an existing MCP |
| `mcp-authoring-reference` | Build your own MCP server (3 primitives, transport, validate with Inspector) |
| `agent-context-loading-reference` | How AGENTS.md and Skills load under the hood; skills in 3 layers; kit vs spec limits |
| `generation-params-reference` | Temperature/top-p and the link to hallucination |
| `improve-response-strategy-reference` | The 3 levers: prompt, context/RAG, fine-tuning |
| `three-tier-context-reference` | The 3 tiers of context (what / how / why) |
| `llm-fundamentals-reference` | Token/prediction/attention/cost and limitations |
| `tool-selection-reference` | Criteria for choosing an AI tool |
| `hooks-reference` | Hook templates (Windows), where to activate |
| `workflow-escalation-reference` | When a flow becomes a Workflow (fan-out) vs a skill |

---

## Skills — actionable processes

Why a skill: an actionable procedure that **continues** on the main thread (shares context, judgment, human in the loop). Each skill is a folder with `SKILL.md` (description = trigger) + on-demand companion.

| Skill | What it does |
|---|---|
| `prompt-builder` | Assembles/rewrites a prompt autonomously (persona/task/context/constraints/output anatomy) |
| `prompt-elicitor` | Interviews (one question at a time) to assemble the prompt when context is missing |
| `rules-linter` | Audits/fixes rule/AGENTS.md (size, anti-patterns, progressive disclosure, links) |
| `ai-review-gate` | Reviews a change against a guideline and gives a blocking verdict before human review |
| `agents-md-author` | Generates AGENTS.md/CLAUDE.md from the code (point-by-point `template.md` companion) |
| `context-pack-builder` | Assembles the complete context pack of a request before implementing |
| `spec-then-tasks-pipeline` | Idea → spec → modularized tasks sized to a PR |
| `legacy-codebase-onboarding` | Understand legacy before touching it; basis for rules and phased refactoring |
| `harness-bootstrapper` | Prepares/rebuilds a project's harness, chaining the kit |
| `artifact-author` | Creates a new harness artifact following the conventions and validating |
| `harness-primitive-auditor` | Recommends the right primitive per artifact by the two axes |
| `skill-architect` | Skill design lens — **vendored, CC-BY-4.0 by Felipe Rodrigues** |

---

## Agent — isolated context

Why an agent: minimal footprint (a single one, by design). A subagent is only justified for **isolated/read-only/parallel** work that returns a result — where being out of the loop does not matter because there is nothing to approve in between.

| Agent | What it does |
|---|---|
| `subagent-isolation-agent` | Isolates a task that would pollute the context (heavy MCP, large log, read-only research) and returns only the distilled result |

---

## Hooks — deterministic per-event enforcement

Why a hook: loading a rule does not guarantee enforcement; only a lifecycle hook that **blocks/warns per event** guarantees it. (PowerShell scripts, Windows.)

| Hook | Event | What it does |
|---|---|---|
| `prompt-mediation-reminder` | UserPromptSubmit | Resurfaces 3 disciplines (mediation, plan-before, validate-before-done) on every prompt |
| `harness-lint` | PostToolUse (Edit/Write) | On every edit, warns if a rule/skill exceeds 100 lines or if there is a broken relative link |
| `precompact-handoff` | PreCompact | Generates a document-based handoff near the window ceiling |
| `reinject-handoff` | SessionStart (compact) | Reinjects the handoff into the post-compaction session |
| `validate.ps1`, `session-start.ps1` | — | Generic drop-ins for real projects (see `hooks-reference`) |

Activation: hooks are registered in `.claude/settings.json` (versioned in this repo; see `hooks-reference` for the ready-made blocks and adaptation to another OS).

---

## Workflows — deterministic fan-out

Why a workflow: orchestration with a deterministic executor (JS), to isolate/parallelize. The decision stays with the human; the workflow executes the approved work or read-only work.

| Workflow | What it does |
|---|---|
| `spec-to-tasks` | Implements ALREADY approved tasks in parallel, one per worktree, and validates each |
| `review` | Reviews by dimensions → adversarial verification → verdict |
| `legacy-onboarding` | Read-only readers map modules in parallel → synthesis |

---

## How the artifacts wire together

- **Mediated authoring:** `prompt-builder-mediation-rule` mandates passing a non-trivial request through `prompt-builder` (or `prompt-elicitor` if context is missing). The `prompt-mediation-reminder` hook re-reminds this on every prompt.
- **Create a harness piece:** `artifact-author` decides the scope (backed by `harness-primitive-auditor`), writes following `rules-hygiene` + `progressive-disclosure`, and validates with `rules-linter` (structure) + `ai-review-gate` (judgment); if it is a skill, also `skill-architect`. The `harness-lint` hook validates size/links on save.
- **Plan → implementation:** `plan-before-implement-rule` requires a reviewable plan; `context-pack-builder` assembles the context; `spec-then-tasks-pipeline` breaks it into PRs; `validate-by-command-rule` closes with objective proof.
- **Onboarding/legacy:** `legacy-codebase-onboarding` understands before touching and becomes the basis for `agents-md-author` to generate the AGENTS.md; `harness-bootstrapper` chains the whole kit in a new project.
- **When to isolate:** `subagent-vs-skill-rule` decides; `subagent-isolation-agent` executes the isolation; `workflow-escalation-reference` says when the fan-out becomes a Workflow.

---

## Diagrams — application of the artifacts

Five flows. Look at the drawing and see where each artifact comes in.

### 1. Context loading (trigger axis)

```
Claude Code reads  CLAUDE.md ──(@AGENTS.md)──►  AGENTS.md
                                                │
   ┌── ALWAYS-ON (enters at start) ─────────────┴───────────────────┐
   │   @import → 10 always-on rules                                 │
   │   @import → memory-vs-context-reference  (guardrail)           │
   └────────────────────────────────────────────────────────────────┘
                                                │
   ON-DEMAND (the model pulls when the subject comes up)
     ├─► references        e.g. rag-vs-mcp, agent-context-loading, llm-fundamentals
     ├─► situational rules  e.g. constraints, fresh-content, subagent-vs-skill
     └─► skills            (description = trigger)  e.g. prompt-builder, rules-linter

   PER EVENT (deterministic, independent of the model) — hooks
     UserPromptSubmit        ─► prompt-mediation-reminder
     PostToolUse (Edit/Write)─► harness-lint
     PreCompact / SessionStart ─► precompact-handoff / reinject-handoff
```

### 2. Request cycle (mediation → plan → implementation → validation)

```
user request
   │   [hook] prompt-mediation-reminder  (re-reminds on every prompt)
   ▼
non-trivial?  ──yes──►  prompt-builder ──(context missing?)──►  prompt-elicitor
   │  (restatement: what I understood + what I will do)            │
   ▼ ◄──────────────────────────────────────────────────────────────┘
plan-before-implement   (reviewable plan + human PAUSE)
   │   support: context-pack-builder · constraints · fresh-content · model-strategy
   ▼
implementation   (pr-sizing: 1 task = 1 PR · spec-then-tasks-pipeline if large)
   │   guard: no-vague-terms · dev-focus
   ▼
validate-by-command (test/lint/build) ──► ai-review-gate (blocking verdict)
   │   erred? → fix-context-not-output (fix the CAUSE in the context, not the output)
   ▼
done (only with proof)
```

### 3. Authoring a harness artifact

```
"I need a new artifact"
   ▼
artifact-author
   ├─► harness-primitive-auditor   (which primitive? trigger / isolate axes)
   ├─► anti-duplication            (already exists? FOLD, do not create)
   └─► writes  ◄─ rules-hygiene · progressive-disclosure · (anatomy) prompt-builder
   ▼
VALIDATE: rules-linter (structure) + ai-review-gate (judgment)
        + skill-architect  (only if it is a substantial skill)
   │   [hook] harness-lint on save: warns >100 lines / broken link
   ▼
index it in AGENTS.md
```

### 4. Isolate vs continue (delegate / parallelize)

```
going to delegate or parallelize?
   ▼  subagent-vs-skill-rule   (isolate vs continue axis)
   │
   ├─ ISOLATE (verbose output, parallel, adversarial, read-only, restricted tools)
   │    ├─► subagent-isolation-agent   (1 isolated task → returns only the distilled result)
   │    └─► Workflow (deterministic fan-out):
   │          spec-to-tasks · review · legacy-onboarding
   │          (in-loop rule: executes only the approved or read-only)
   │
   └─ CONTINUE (phases that share context, judgment, human in the loop)
        └─► skill / main thread
```

### 5. Onboarding — putting the harness on a project

```
new or legacy project WITHOUT a harness
   ▼
legacy-codebase-onboarding   (understand BEFORE touching; maps debts, does not refactor)
   ▼
agents-md-author   (generates AGENTS.md: diagnose-first + point-by-point template)
   │   wiring: canonical AGENTS.md  +  CLAUDE.md = @AGENTS.md
   ▼
harness-bootstrapper   (chains the whole kit in the project)
```

---

## Portability — merging into another harness

The **principles** (above) are tool-agnostic: they serve Claude Code, Cursor, Codex, etc. What is specific to Claude Code:

- `@import` in the entry file (Cursor/others: adapt to their loading mechanism).
- Hooks as **PowerShell/Windows** scripts (port to the target's shell/OS).
- The `.claude/` folder and the `AGENTS.md`/`SKILL.md` formats (these two are industry standard — they work cross-tool).

To merge: bring the **rules** (principles), the **references** (decision knowledge), and the **skills** (`SKILL.md` is portable by design); rewrite the **hooks** in the target environment; and keep the attribution (CC-BY).

---

## Attribution and license

- **License:** CC-BY-4.0 (see `LICENSE`). Reuse/adapt with attribution.
- **Origin:** principles from the **IA First / Tech Leads Club** course — the course content is not redistributed.
- **`skill-architect`:** vendored from **Felipe Rodrigues** (github.com/felipfr), CC-BY-4.0; attribution preserved in `SKILL.md`.
