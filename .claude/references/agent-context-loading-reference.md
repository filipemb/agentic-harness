# Reference: how AGENTS.md and Skills load (under the hood)

Loading mechanics that underpin the kit's conventions (canonical AGENTS.md, description as trigger, on-demand companion). Load when deciding HOW to structure AGENTS.md/skills or when explaining why the conventions exist. Basis: dissection of OpenCode (open source) + ETH Zurich paper.

## AGENTS.md: discovery, precedence, injection

- **Two-pronged discovery:** user global (`~/.config/<tool>/AGENTS.md`, and `~/.claude/CLAUDE.md` for compat) + project (walks up the directory tree via `findUp`, collecting every AGENTS.md up to the worktree root).
- **Precedence:** `AGENTS.md` > `CLAUDE.md` > `CONTEXT.md`; on conflict, the **closest (most specific) wins**. The user's chat prompt overrides the files.
- **Injection:** read and pasted into the **system prompt**, prefixed `Instructions from: <path>`. Always-on: it pays tokens on EVERY message. That is why "short" is not aesthetics, it is cost.
- **Nested lazy-load:** when the agent reads a file in a subdir, that subdir's AGENTS.md is injected **on demand** (with dedup). The mechanism is sound (it does not pollute the context); the real cost is maintenance/going stale.

## Skills: progressive disclosure in 3 layers

The skill is exposed as a tool. The 3 layers (official names from the spec: **Discovery / Activation / Execution**):
- **L1 (index/trigger):** each skill's `name`+`description` go into the **description of the tool itself** — it costs only the metadata (~100-1000 tokens per installed skill/MCP). With many, this adds up and is wasted spend: enable only what you will use (heuristic: ~20 skills as a practical ceiling; where tools are deferred/ToolSearch the upfront cost disappears and the ceiling loosens). The `description` is what the model reads to decide whether to load. That is why it has to be surgical.
- **L2 (body):** calling `skill({name})` returns the SKILL.md body. That is why the body is lean.
- **L3 (files):** companion files (reference, examples) are **listed, not loaded**; the model reads them on demand. Scripts are executed, not loaded.

## Skill discovery + cross-tool

- Directories: `.claude/skills`, `.agents/skills` (+ config/remote); **project overrides global**. A Claude Code skill works cross-tool (OpenCode, etc).
- Remote registries (`index.json`) → marketplaces and sharing across teams.

## Skill limits: kit (official) vs spec (less restrictive)

Minimal-first: the **kit** limit applies (stricter). The spec's (agentskills.io) is the **absolute ceiling**, not the target — **the most restrictive wins**.

- **SKILL.md body:** kit ≤70 lines (target; the hook warns >100). Spec: <500 lines / <5000 tokens (less restrictive).
- **`description`:** kit ≤512 chars (only what + when + keywords). Spec: ≤1024 (less restrictive).
- **`compatibility`:** kit ≤256 chars (use rarely). Spec: ≤500 (less restrictive).
- **`name`** (spec format, the kit does not loosen it): ≤64, lowercase/digits/hyphen, no leading/trailing/double hyphen, **matches the folder name**.
- Optional: `license`, `metadata` (k-v), `allowed-tools` (experimental).
- **Block growing past the kit limit?** Move the detail into a **reference (companion file)** — lean body + on-demand file (refs one level, no nested chain).
- Validate by command: `skills-ref validate ./my-skill` (frontmatter + naming).
- **Tool explosion** (many MCPs/skills) → the host may have an intermediary **tool-search** (full-text/regex over the tools) that loads only the relevant ones instead of registering all of them in the context (this is Claude Code's ToolSearch/deferred-tools).

## Evidence: less is more (ETH Zurich, AGENT BENCH, Feb/2026)

- An LLM-generated context file **makes things worse** (-3% success, +20% cost); a **human-written** one helps marginally (+4%, +20% cost). Useful mostly in a repo with **little doc**.
- Cause: more exploration + 14-22% more reasoning tokens; the generated file is redundant with the existing doc.
- Authors' recommendation: **omit the LLM-generated context file; include only the minimum** (e.g. specific tooling). This validates diagnose-first and the "do not ask the AI to generate it" stance (see `.claude/rules/rules-hygiene-rule.md`, `.claude/skills/agents-md-author/`).

## Actionable summary

- AGENTS.md short because it pays tokens on every msg; the closest wins; a subdir is lazy-load (sound, but goes stale).
- Skill: description = trigger (L1, surgical), lean body (L2), companion listed-not-loaded (L3).
- Write by hand, minimal: LLM-generated makes it worse (ETH Zurich, arXiv 2602.11988).
- Basis: OpenCode code (`instruction.ts`/`prompt.ts`/`skill.ts`/`tool/skill.ts`).
