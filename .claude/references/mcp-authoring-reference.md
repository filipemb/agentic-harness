# Reference: MCP server authoring

How to BUILD and expose your own MCP server (your service/tooling for a host like Claude Code). Load when writing an MCP server. To DECIDE between RAG and MCP or to consume a ready-made one, see `.claude/references/rag-vs-mcp-reference.md` (Host/Client/Server vocabulary, transports, MCP Inspector, cost of a heavy MCP).

## Choose the right primitive

The server exposes 3 primitives. Choose by intent:

- **tool** — action/function the model executes (computation, API call that returns data to the context). Use when the LLM needs to ACT.
- **resource** — static file/data you expose to the context. Use when the LLM only needs to READ.
- **prompt** — reusable action template (e.g. "generate report of X", "refactor"). Use to standardize a recurring request.

The tool's `description` is what makes the LLM decide WHEN to call it — write it carefully (detail in `.claude/references/rag-vs-mcp-reference.md`).

## Choose your server's transport

- **STDIO** — server runs locally, as a process on the host's machine. Default for personal/local tooling.
- **HTTP/SSE** — remote server, outside the host's environment. Use when several hosts/users consume it, or the service already runs as a service.

## Build flow

1. Scaffold with FastMCP (Python): define tools/resources/prompts as decorated functions.
2. Run the server.
3. **Validate it in isolation with the MCP Inspector BEFORE plugging it into the host** (command and detail in `.claude/references/rag-vs-mcp-reference.md`; principle in `.claude/rules/validate-by-command-rule.md`). List the primitives and fire one call to see the raw return that would go into the context.
4. Only then register it in the host (Claude Code/Desktop). In-loop: the host asks for confirmation before executing the tool — do not enable auto-exec needlessly.

A heavy server (a large registry of APIs consumes context): do not leave it on the main thread, isolate it in a dedicated agent (`.claude/agents/subagent-isolation-agent.md`).

## Actionable summary

- 3 primitives by intent: tool = act, resource = read, prompt = recurring template.
- Transport: STDIO local, HTTP/SSE remote.
- Build: FastMCP → run → validate with the Inspector in isolation → register in the host.
- A good description = the right triggering; a heavy server goes to the agent, not the main thread.
