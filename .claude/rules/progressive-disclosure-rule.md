# Progressive disclosure and on-demand loading

Structure all project context as a short index that points to detail docs, loaded only when the subject comes up. The always-on file (CLAUDE.md, rule) describes the structure and says "full detail in X"; the model pulls X when it touches that subject. Never start the window already loading large files that will not be used in that task.

Segment the guidelines by type and save them in the repository: architecture, code best practices, README with the basics, IDE/Claude conventions. Reference instead of injecting: describe the file and let the LLM decide to read it, instead of forcing it with `@`.

**Why:** everything that enters the window is context and costs attention. The less loaded per task, the lower the risk of blowing up/compacting the context and the higher the chance the AI follows a good flow with the right information. Loading everything always is expensive, slow, and hallucinates more.

**How to apply:**
- Short always-on index; detail in separate files (Architecture, Integration, Refactory Guidelines, etc.).
- In the prompt/rule, point to the detail's path and describe when to read it, instead of pasting the content.
- In a skill: lean body with the method; depth in references/companion files loaded on demand. (Under-the-hood mechanics — L1 description/trigger, L2 body, L3 listed-not-loaded files — in `.claude/references/agent-context-loading-reference.md`.)
- Link convention (Claude Code CLI): `@path` in the entry file (AGENTS.md is canonical; CLAUDE.md only does `@AGENTS.md`) for what is always-on; a simple relative path (`.claude/...`) for an on-demand pointer; never `[[wikilink]]` in the harness (that belongs only to the memory system). Do not use `@` inside an already-imported file, to avoid double loading.
- Error signal: the window already starts at 30% from opening files alone. Slice it.
