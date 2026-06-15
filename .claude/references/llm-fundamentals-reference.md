# Reference: LLM fundamentals

The minimum of how an LLM works, enough to justify the practical decisions. Load when explaining limitations or estimating cost.

## Token-prediction machine

The LLM predicts the next word/token in a loop: it takes input, computes the most probable token, appends it, recomputes. Everything you do is give it good input so it computes good output.

## Tokens and cost

The sentence is broken into tokens (weighted IDs). Cost is computed per token. Estimate before sending when the input is large (a visual tokenizer helps inspect it). Fewer tokens = cheaper and faster.

## Transformer and attention

Tokens go in equal; the model computes their position and relationship via the attention mechanism; the most connected ones gain implicit prominence. In a large context, irrelevant parts dilute or get lost (context-rot). Hence working in an isolated, lean context.

## Context window

Everything that enters the window is context: prompt, tools, MCPs, skills, docs, files. They all follow the same attention-loop rule.

## Limitations (the model is non-deterministic)

- It hallucinates depending on the window size and the decisions it makes.
- Outdated knowledge (training lags behind) → it needs current context.
- Sensitive to the prompt: phrasing changes the output a lot (a real behavioral effect), but with no universal syntactic recipe — see `.claude/references/prompt-phrasing-sensitivity-reference.md`.
- Suffers from excess context (forgets, needs reinforcement).

## Actionable summary

- LLM = next-token prediction in a loop; good input → good output.
- Cost per token; smaller context is cheaper/faster/less hallucinated.
- Attention dilutes relevance in a large context → isolate and trim.
- The model is non-deterministic, outdated, and prompt-sensitive.
