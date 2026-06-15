# Reference: few-shot (zero / one / few-shot)

Knowledge about giving examples in the prompt. Load when deciding whether and how to use examples.

## What it is

- **Zero-shot:** prompt with no example of what is expected.
- **One-shot:** prompt with one example.
- **Few-shot:** prompt with N input→output pair examples.

## Why it works (the mechanism)

The LLM predicts the next token by probability. A concrete example anchors the distribution: showing "daisies are yellow; the sky is ___", the token "blue" gets a much higher probability than it would without the example. The example does not teach a new fact, it narrows the answer space to the demonstrated format and style.

**Consequence:** few-shot helps most on complex topics and on outputs with a specific format, where the description alone leaves room for the model to diverge.

## When to use

- The output has a precise format/style that is easier to show than to describe.
- The topic is complex or ambiguous and the description does not pin down the behavior.
- You have already corrected the same divergence more than once: turn it into an example.

When you do NOT need it: a simple, unambiguous task, where the example just burns context.

## How to build good examples

1. Use real input→output pairs, in the exact format of the desired output.
2. Cover the common case and at least one edge case, if the edge case matters.
3. Keep the examples short and consistent with each other (same format, same style).
4. In a structured prompt, put the examples in their own section, separated from the instruction.

```
Complete the sentence with the matching color, as in the example.
Example: daisies are yellow.
Input: the sky is ___
```

## Actionable summary

- An example narrows the probability toward the right format/style.
- Use it for precise-format output and complex topics; skip it on the trivial.
- Real input→output pairs, short, consistent; one edge case if it matters.
