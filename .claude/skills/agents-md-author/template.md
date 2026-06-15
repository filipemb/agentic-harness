# Template: anatomy of an AGENTS.md/CLAUDE.md

Point-by-point skeleton for producing the project instruction file. Fill in only the NON-obvious; cut any section that does not apply. Short (the agent navigates the structure on its own). Validated against a real example (tech-leads-club/fakeflix).

## Before writing: deep analysis of the project

Do not generate the file by guesswork. First understand the project to map each section to what it REALLY has (stack, how it boots, where the AI hallucinates). Use `.claude/skills/legacy-codebase-onboarding/SKILL.md` (understand before documenting) + the method's diagnose-first. Only the delta "AI does generic vs the project's way" becomes content.

## Minimal baseline (starting point)

The leanest valid AGENTS.md covers 4 sections (tech-leads.club blog model): only commands and executable rules, no philosophy.
```
# AGENTS.md
## Build & Test   → Build / Test all / Test single / Lint (exact commands)
## Code Style     → short, specific rules ("use ruff", not "format well")
## Architecture   → where what lives; what to avoid (e.g. circular deps)
## Testing        → e.g. avoid mocks; test the real implementation
```
Start here on a simple project or one with little docs. Step up to the full anatomy below when there is non-obvious setup, custom architecture and specific docs.

## Skeleton (sections)

The AGENTS.md spec does NOT require fields — it is just Markdown, any heading works. The anatomy below is a GUIDE, not a mandatory schema: use only the sections that apply, cut the rest.

### 1. Specific setup (non-obvious)
Stack/infra the agent cannot guess: how to boot (exact commands), ports, services (DB/cache), auto-loaded env, and real GOTCHAS.
> Ex (fakeflix): "Start monolith: `npx nx start monolith` (port 3000)"; "Known issue: webpack bundle breaks TypeORM metadata"; "CI uses Node 20, `.nvmrc` asks for 22".

### 2. Architecture Principles (high level)
High-level structure, WITHOUT detailing the file tree. Organization convention. Points to a skill/theory doc, does not embed it.
> Ex (fakeflix): "Apps = bootstrap; Packages = logic; Modules = domain"; "flat-by-aggregate: `package/<module>/<aggregate>/`"; theory → `modular-architecture` skill.

#### "What to read" decision tree (progressive loading)
CRITICAL: load only the doc relevant to the task. Condition→doc map (+ optional Quick Reference by Task Type table):
> Ex (fakeflix):
> - controller/service/repository → `docs/coding-patterns.md`
> - external API/third-party/observability → `docs/integration-patterns.md`
> - create/assess module, architecture → `modular-architecture` skill

### 3. General Rules (small, direct, always)
> Ex (fakeflix):
> - Fresh docs: "Always use Context7 (MCP) for code generation, setup, library/API docs."
> - Implementation plans: "always build + lint + e2e — `nx build/lint:check`, `yarn test:e2e`."
> - Implementation & testing: "always e2e covering happy paths + edge cases."
> - Anti-hallucination guardrail: "Never create migrations manually — use `nx db:generate`."

### 4. Integrations Config (if any)
Integration IDs/URLs (e.g. Confluence Cloud ID). SECRETS not here — credential via MCP(OAuth)/env, see `.claude/references/rag-vs-mcp-reference.md` (CLI vs MCP vs Skill + security).

### 5. Specific docs (on-demand, referenced not embedded)
Only what is SPECIFIC to the project, in separate docs that the AGENTS.md points to.
> Ex (fakeflix): `docs/coding-patterns.md` (lean controller, transaction management, entity naming), `docs/integration-patterns.md` (client encapsulation, circuit breakers).

## How to build (loop, not all at once)
- Incremental diagnose-first: work, see where the AI hallucinates, add "just enough". Do NOT ask the AI to generate the whole file (it produces junk; size impacts cost + performance).
- Only the non-obvious: new models are good; instruct what is specific to the project.
- Evidence (ETH Zurich, AGENT BENCH): an LLM-generated AGENTS.md WORSENS performance (-3%, +20% cost); hand-written helps marginally. Confirms: write it by hand, minimal. Mechanics and sources in `.claude/references/agent-context-loading-reference.md`.

## Canonical AGENTS.md + CLAUDE.md pointer (edit only the AGENTS.md)
AGENTS.md is the industry standard (agents.md / Linux Foundation), read by Codex, Cursor, Copilot, Gemini, etc. Claude Code does NOT read AGENTS.md natively — it reads CLAUDE.md. Therefore:
- Source of truth = **AGENTS.md**. Edit ONLY it.
- CLAUDE.md points to the AGENTS.md. Official Anthropic method:
  - **Import (preferred, cross-platform):** top of CLAUDE.md = `@AGENTS.md` (you can append Claude-specific instruction below).
  - **Symlink (Unix, no Claude-specific content):** `ln -s AGENTS.md CLAUDE.md`.
- **Windows:** symlink requires Admin/Developer Mode — use the `@AGENTS.md` import (official recommendation).

## Multi-level per folder: with caution, not as default
- AGENTS.md per folder/module: the MECHANISM is sound — the agent loads the subdir's AGENTS.md on demand (lazy-load, without polluting context; see `.claude/references/agent-context-loading-reference.md`). The problem is MAINTENANCE: it goes stale easily. Use with caution (e.g. legacy divergence), not as default.
