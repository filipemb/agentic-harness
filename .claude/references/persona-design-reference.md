# Reference: persona design

Knowledge about choosing a prompt's persona. Load when you need to decide which persona to use or justify the choice.

## Persona is a probability amplifier

Saying "you are a senior X in Y" gives the model no new knowledge: it has already seen practically everything in training. What the persona does is **shift the probability distribution** toward the region of the right knowledge. "Senior tech lead in distributed systems" raises the chance that the next token comes from the vocabulary and patterns of that domain.

**Implication:** a specific persona, coherent with the task, is worth more than a generic one. "Rigorous senior Kotlin backend reviewer, strict on nullability" is stronger than "you are a programmer".

## How to choose

1. Identify the domain and the level of rigor the task demands.
2. Name the role + the specialty + the stance (rigorous, conservative, creative).
3. Align the persona to the desired output: a reviewer persona produces critique; a writer persona produces text.

## Inverted persona (low qualification)

There are cases where the right persona is the one with the **least expertise**, not the expert:
- To generate questions that expose doubts or gaps: "explain it as if I were 5" / "ask the questions a beginner would ask".
- To produce content accessible to a non-technical audience.

Use when the goal is to elicit, simplify, or test clarity, not to demonstrate depth.

## Common mistakes

- Generic persona ("helpful assistant"): amplifies nothing.
- Persona incoherent with the task (a creative persona for a deterministic task): pushes the distribution the wrong way.
- Stacking conflicting personas in the same prompt.

## Actionable summary

- Persona = shift probability toward the right knowledge, not teach.
- Specific and coherent with the task and the output.
- Invert the persona (low qualification) when the goal is to elicit or simplify.
