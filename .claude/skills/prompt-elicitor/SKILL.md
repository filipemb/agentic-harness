---
name: prompt-elicitor
description: Use when the user wants help assembling a prompt but context is missing, or explicitly asks to be interviewed before generating (metaprompt). Conducts an interactive elicitation, one question at a time, and delivers the finished prompt at the end. When context is already sufficient to build directly, use prompt-builder.
---

# Prompt Elicitor

Drives prompt construction through an interview: asks for what is missing, one thing at a time, and only then assembles the final prompt. It is the course metaprompt ("a prompt to generate a prompt").

## When to elicit vs build directly

- **Elicit (this skill):** the request is vague or depends on context that, if invented, leads to wrong output (business rule, stack, required format, domain data); or the user asked to be interviewed.
- **Build directly (`prompt-builder`):** context is already sufficient and safely inferable. Do not interview needlessly.

## Method

1. **Map the gaps** against the anatomy (persona, task, context, constraints, output). See what is already clear and what is missing.
2. **Ask one at a time.** Ask the most decisive question first. Do not dump a list; one question, wait for the answer, continue.
3. **Do not guess the critical.** If a gap is safely inferable, infer it and continue. If it is critical and non-inferable, ask.
4. **Stop criterion.** Stop when you have enough for a strong prompt. Before closing, signal that it is ready and ask whether the user wants to add anything more.
5. **Assemble and deliver.** Pass the collected material to the `prompt-builder` standard (anatomy + hygiene + format + validation) and deliver the final prompt in a code block + short justification.

## Inverted persona (option)

To unblock elicitation, a lower-expertise persona works (the questions a beginner would ask). Detail in `.claude/references/persona-design-reference.md`.

## Output

The final prompt built from the interview, plus 2-3 lines of justification. Assembly follows the `prompt-builder` method.
