# Reference: criteria for choosing an AI tool

A readiness checklist for evaluating a tool (Cursor, Claude Code, Copilot) or how ready a project is for an AI-first flow. Load when choosing a tool or auditing the environment.

## Criteria

- **Interaction modes:** plan / agent / ask (read-only). The ask mode matters for investigating without changing code.
- **Model config:** model selection and reasoning effort level; a strong model to plan + a cheap one to implement (see `.claude/rules/model-strategy-rule.md`).
- **Window and cost:** support for a large window (Max Mode) for one-off cases; token caching.
- **Primitives:** support for Rules, Skills, Subagents, Commands, Tools/MCPs, Hooks.
- **Plugins:** a store of curated packages (ready-made Skills/Subagents/Commands). Prefer installing a curated, vetted package over assembling piece by piece when it covers the need.
- **File discovery:** vector indexing of the codebase (e.g. Cursor) vs grep (e.g. Claude Code). With grep, naming and structuring files in a discoverable way matters more.
- **Portability:** AGENTS.md/CLAUDE.md and Skills read equally by several tools is a neutral-context argument.

## Temporal caveat

Tool, model, and price names change fast. Evaluate by the stable criteria above, not by the trendy model name.

## Actionable summary

- Check: modes (incl. read-only), model/effort config, caching/Max Mode, the 6 primitives, plugins, vector vs grep, portability.
- Decide by stable criteria, not by model name (it goes stale).
