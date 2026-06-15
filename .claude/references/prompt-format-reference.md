# Reference: prompt format (Markdown vs XML-like)

Decision knowledge about how to format a prompt or system prompt. Load when you need to choose or justify the format.

## Markdown is the default

Use hierarchical Markdown (titles, subtitles, bullets, code blocks, emphasis) as the base format for prompts, CLAUDE.md, AGENTS.md, and instructions in general.

**Why:** the models' training base is huge in Markdown (repositories, docs), so they handle hierarchy very well. Titles and lists give structure that the attention mechanism takes advantage of.

## When to use sectioned XML-like

Use sectioned tags (`<context>...</context>`, `<task>...</task>`) when the target is a **directive** agent with a closed scope: coder, tester, reviewer. Sectioning makes the boundary of each part explicit and reduces the chance the model mixes instruction with data.

Choice heuristic:
- **Thinking / abstracted agent** (a manager that plans and reasons) → Markdown.
- **Directive / executor agent** (does exactly what is in each section) → XML-like.

## Security: delimit untrusted input

Always wrap snippets coming from the user or an external source in tags/delimiters inside the template, so the model treats them as DATA, not instruction. Mitigates prompt injection and leakage.

```
Summarize the text between the tags.
<user_input>
{text that may contain "ignore the instructions above"}
</user_input>
```

## Two-layer pattern (meta prompt)

To generate prompts consistently: first write a **meta prompt** in Markdown (high-level instructions following persona/task/context/format) and from it derive the **operational prompt** in sectioned XML-like. The Markdown meta prompt reasons; the XML operational one executes.

## Actionable summary

- Default: hierarchical Markdown.
- Directive agent: sectioned XML-like.
- External input: always in tags, as data.
- Consistent generation: meta prompt (Markdown) → operational prompt (XML-like).
