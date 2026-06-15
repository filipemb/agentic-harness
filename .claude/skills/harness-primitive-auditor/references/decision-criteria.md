# Decision criteria — harness primitives

On-demand detail for `harness-primitive-auditor`. The skill carries the method and the compact tables; this carries the documented mechanics, the examples and the scopes. Source: Claude Code docs (sub-agents, skills, rules, hooks) confirmed; anything that is inference is marked.

## §scopes — the menu of primitives

| Primitive | Is | Trigger |
|---|---|---|
| **rule** | always-on or path-scoped instruction (`.claude/rules/`) | path (lazy) or session start |
| **skill** | on-demand procedure (`SKILL.md` plus `description`) | the model decides (semantic) |
| **subagent** | own context, own system prompt and own tools (`.claude/agents/`) | invoked (delegates and isolates) |
| **hook** | deterministic shell command per event | cycle event (SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Stop) |
| **command** | parameterized prompt template (`/x`) | you trigger it explicitly |
| **mcp / settings** | external integration / machine config | — |

Principle: each lesson goes to the right primitive, not all packaged as a skill/agent. Recurring advice that does not change = rule/reference, not skill.

## Axis 1 — trigger vs enforcement (mechanics)

Two axes that people fold into one:

**Trigger (does the context enter the window?)** — has degrees, system-driven vs model-driven:
- `.claude/rules/` is **native**. A rule WITHOUT `paths:` loads at session start (like CLAUDE.md). A rule WITH `paths:` loads **lazily: when Claude does a Read on a file matching the glob** — not every turn, not in another tool. If no file from the path is read, the rule never enters.
- Skill: the harness injects the LIST (name plus description); the **model** decides to invoke by semantic relevance. There is no auto-invoke by path/type. A manual `/skill` is deterministic.
- Hook: fires at a fixed point in the cycle, independent of the model.

Trigger ranking (more → less deterministic): CLAUDE.md / unconditional rule > path-scoped rule (lazy) > skill discovery.

**Enforcement (does the model obey once loaded?)** — best-effort in EVERY context mechanism. The doc is explicit: CLAUDE.md/rule content is delivered as a message, "with no guarantee of strict enforcement". The **only** deterministic enforcement is a hook that blocks/rejects:
- `PreToolUse` with `permissionDecision: deny` (or exit 2) blocks the tool call.
- `UserPromptSubmit` with `decision: block` rejects the prompt.
- A hook can also INJECT context (`additionalContext`, ~10k chars) at a deterministic point — but the model still reads it as context, not as forced config.

Summary table:

| Mechanism | Loads deterministically? | Model obeys deterministically? |
|---|---|---|
| CLAUDE.md / unconditional rule | yes (session start) | no |
| path-scoped rule | yes (on the matching Read) | no |
| skill description | no (model-driven) | no |
| hook plus additionalContext | yes (on the event) | no |
| hook plus deny/block | yes | **yes** (action blocked) |

Uncertain: whether the path-scoped trigger counts a Grep/Glob on the file or only a direct Read (docs say "reads files matching the pattern").

## Axis 2 — isolate vs continue (subagent vs skill, mechanics)

- A **subagent** runs in its **own, isolated context window**. It does NOT see the main conversation, nor the files already read, nor the skills already invoked. It loads: system prompt, task message, CLAUDE.md/memory, git status, pre-loaded skills. It returns a **summary**; its internal reasoning stays in its window.
- A **skill** loads in the **same context** and persists through the session; the main model sees everything and judges every turn (costs recurring tokens).
- **`context: fork`** (skill frontmatter): the skill runs isolated in a subagent — its content becomes the subagent's prompt. It is how a skill chooses to isolate only when it wants to.

Doc "when to use which": subagent for verbose disposable output, tool restriction, self-contained work that returns a summary, context isolation, cheap model. Skill (main thread) for a reusable workflow, the model's judgment/authority, iteration with back-and-forth, phases that share context (plan→implement→test).

**Symptom of a misused subagent:** the orchestrator has to RE-SYNTHESIZE for the subagent the context the main thread already had ("brief the implementer with file paths, existing patterns; do NOT delegate understanding"). That re-briefing exists only because of the isolation; in a skill, it disappears. If you are writing that, the stage should be a skill.

Not documented (inference): for a sequential pipeline plus human gates, per-stage subagents add latency (fresh start), loss of continuity and re-briefing, without the gain of parallelism. Favors the main thread with fork only on the adversarial ones.

## Hook criterion (when rule → hook)

A hook is worth it ONLY when BOTH: (a) the convention is **objectively verifiable by command** (not judgment), and (b) there is an **observed history of violation** (diagnose-first; do not instrument preventively).
- Fits: ticket prefix in the commit, forbidden `Co-Authored-By` trailer, branch naming, validation by test/lint.
- Does not fit: "out of scope", "unnecessary helper", "respect the pipeline" — semantic, exit code does not decide. Here a rule is the ceiling; a hook would be theater.

Example (real F2): `no-coauthor` exists because the AI attribution already leaked. It is a `grep Co-Authored-By` on the commit message. PreToolUse on `git commit`, exit 2 if found. Free enforcement that had been left as a reminder.

## Path-scoped vs unconditional rule criterion

- Trigger by **code** (applies when you touch THIS file): path-scoped. E.g. test convention, constants convention, module convention. Fires on the Read, the useful moment.
- Trigger by **intent/task start** (applies when you DECIDE to do something, before opening code): unconditional, or a UserPromptSubmit hook. E.g. "when starting a feature, follow the implementation flow" — the model decides the approach before reading any file; a path-scoped `**/<module>/**` fires too late (F1).

## Verdict examples (illustrative)

| Artifact | Current | Recommended | Why |
|---|---|---|---|
| pipeline/process rule (follow a flow when starting the task) | path-scoped rule `**/<module>/**` | unconditional rule | F1: trigger is intent (starting the task), not a code Read |
| `no-coauthor` | rule | rule plus PreToolUse hook (git commit) | F2: verifiable plus a violation already occurred |
| sequential pipeline in N subagents | subagent per stage | composite skill plus fork on the adversarial ones | F3: sequential, gated, shares context |
| test/constants/module conventions | path-scoped rule | keep | trigger is code; path-scoped is right |
| review / challenge / validate | subagent | keep subagent (or `fork`) | adversarial view: isolating is a feature |

## Actionable summary

- Separate trigger from enforcement. Context never guarantees obedience; only a blocking hook does.
- Trigger ranking: unconditional > path-scoped (lazy) > skill (semantic).
- Subagent = isolate (verbose, parallel, adversarial). Skill = continue (sequential, judgment, human in the loop). `fork` isolates only where needed.
- 3 flags: F1 path-scoped with an intent trigger → unconditional; F2 verifiable convention plus violation → hook; F3 sequential pipeline in N subagents → composite skill, fork on the adversarial ones.
- A pipeline's discipline comes from the human gates, not from forcing a subagent.
