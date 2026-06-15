# Reference: RAG vs MCP

How to give external context to an agent. Load when deciding between RAG and MCP or when configuring a knowledge integration.

## RAG (Retrieval Augmented Generation)

A vector store with semantic search. The LLM sends a short context (e.g. "technical leadership"), the store returns what is related, but summarized and optimized for the LLM to continue, not the whole body.

- **Use for:** internal knowledge/documentation, stable data, limited and direct context.
- Growing as companies integrate internal knowledge into agents.

## MCP (Model Context Protocol)

A protocol (like an API) with things specific to LLMs. Each tool/MCP has a title and description; the agent passes that to the LLM, which decides WHEN to call it based on the description. It is function calling.

- **Use for:** action, API, function calling.
- **Cost:** registering all the MCP's functions consumes context (e.g. Playwright ~30k tokens just in the registration). Enable it only when you need it, or isolate it in a dedicated agent.

### Vocabulary (when touching/configuring an MCP server)

- **Host** = the tool with the LLM (Claude Code, Claude Desktop, IDE). **Client** = the connection the host opens per server; it discovers capabilities and manages tool execution. **Server** = what exposes the functionality.
- A server exposes 3 primitives: **tools** (functions/actions, may call an API), **resources** (static files/data for context), **prompts** (reusable action templates).
- Transport: **STDIO** for a local server, **HTTP/SSE** for a remote server.
- In-loop: the host asks for confirmation before executing the tool (do not enable auto-exec carelessly).

### Validate an MCP server by command

Before plugging it into the host, test the server in isolation with the Inspector (matches `.claude/rules/validate-by-command-rule.md`):

```
npx @modelcontextprotocol/inspector <command-that-starts-the-server>
```

It lists tools/resources/prompts and lets you fire a call and see the raw return that would go into the LLM's context.

## When to use each (and when neither)

- Stable, textual knowledge → RAG.
- External action/integration → MCP, isolated if heavy.
- A file/document that fits in the window → pass it directly (e.g. a PDF), without local indexing. Models with a large window made local file-indexing MCP/RAG unnecessary.

### External integration: CLI vs MCP vs Skill

Before plugging in an MCP, check whether something lighter solves it (a registered MCP costs context):

- **CLI** — just hitting an API/command, without complex auth (e.g. `gh` to read PR comments). Lighter; no tool registration in the window.
- **MCP** — an external integration that needs **semantic search** or **secure auth/refresh**. The MCP has an OAuth flow and keeps the credential out of the repo.
- **Skill** — your own procedure/knowledge, no secret. **Never** put a credential inside a skill or in the repo: the request can leak in the agent. Secret → MCP (OAuth) or an environment variable, never versioned.

### Plug in an existing MCP (examples)

A project's MCP server goes in a `.mcp.json` at the root:

```json
{ "mcpServers": {
  "context7":   { "command": "npx", "args": ["-y", "@upstash/context7-mcp"] },
  "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] }
}}
```

- **Context7** — up-to-date docs for libs/APIs; it is the concrete MCP for `.claude/rules/fresh-content-rule.md`. Runs without a key (an optional key raises the rate limit); secret via env, never in the repo.
- **Playwright** — heavy (~30k tokens just to register). Enable only when you are going to use it / isolate it in an agent. Where the tools are **deferred** (loaded via ToolSearch on demand), the upfront cost disappears — see `.claude/references/agent-context-loading-reference.md`.

## Actionable summary

- RAG: stable knowledge, summarized return, limited context.
- MCP: action/API; heavy ones cost context, isolate in an agent.
- Fits in the window? Pass it directly, without indexing.
