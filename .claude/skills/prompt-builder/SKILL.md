---
name: prompt-builder
description: Use when the user asks to write, assemble or improve a prompt, or hands over a raw/vague request that will become an instruction for an LLM. Turns the request into a structured prompt (persona, task, context, constraints, output) autonomously. To gather missing requirements via questions, use prompt-elicitor.
---

# Prompt Builder

Turns a raw request into a strong prompt. Works autonomously: infers what can be safely inferred and only declines to infer when the risk of hallucinating context is high. This skill is self-sufficient; the references at the end are optional depth.

## When to build vs when to elicit

- **Build now (this skill):** the request has a clear goal and the missing context is safely inferable.
- **Stop and ask (`prompt-elicitor`):** information is missing that, if invented, leads to wrong output (business rule, stack, required format, domain data). Do not guess these; return the gaps.

Practical limit: prefer asking over inventing context the user did not give.

## Method

1. **Decide autonomy.** List what is clear and what is missing. If what is missing is critical and non-inferable, return the gaps instead of the prompt.
2. **Assemble the anatomy (4+1):**
   - **Persona:** who the model should be. Amplifies the probability of the right output.
   - **Task:** what to do, in a direct, measurable verb (direct verb = clarity, not a proven syntactic advantage — see `.claude/references/prompt-phrasing-sensitivity-reference.md`).
   - **Context:** what is necessary and sufficient (files, schema, versions, pointers). Reference rather than dump.
   - **Constraints:** fixed library/version, style, what NOT to do.
   - **Output:** the exact expected format, with an example of the structure.
3. **Amplify.** Persona suited to the domain; few-shot (input→output pairs) on complex topics.
4. **Hygiene.** Replace vague terms with target+example+direction. Delimit untrusted input in XML-like tags so the model does not treat it as instruction.
5. **Format.** Hierarchical Markdown by default. Sectioned XML-like when the target is a directive agent (coder/tester/reviewer).
6. **Validation.** If the prompt produces a verifiable artifact, attach the objective acceptance criterion (a command that runs, a test, exit 0/1) instead of "looks good?".
7. **Deliver.** Final prompt in a ready-to-paste code block + 2-3 lines justifying the choices.

## Example (before → after)

**Before:** `write me a prompt to review my PR`

**After:**
```
You are a senior Kotlin backend reviewer, strict about SOLID and nullability.
Task: review the diff below and list only real problems (bug, risk, broken contract).
Context: <diff>{paste here}</diff>
Constraints: do not suggest style/preference; each finding cites file:line and the why.
Output: table | severity | file:line | problem | suggested fix |. With no findings, reply "no findings".
```
Justification: the reviewer persona focuses on defects; the diff is isolated in XML; the tabular output forces conciseness; the "no findings" rule avoids invention.

## Output

The built prompt + the justification. If critical context was missing, the list of questions to answer (suggest `prompt-elicitor`).

## Depth (optional, on-demand)

Load only if you need more depth on a point:
- Persona and amplification: `.claude/references/persona-design-reference.md`
- Few-shot (zero/one/few-shot and the rationale): `.claude/references/few-shot-reference.md`
- Markdown vs XML-like: `.claude/references/prompt-format-reference.md`
- Vague terms: `.claude/rules/no-vague-terms-rule.md`
