# Reference: generation parameters (temperature, top-p)

How to tune output randomness and its relation to hallucination. Load when setting parameters or diagnosing unstable output.

## Temperature

Controls randomness. High = more creative, dispersed vocabulary. Low = conservative, concentrates on the most probable options (more deterministic).

## Top-p (nucleus sampling)

Cumulative probability cutoff. The model considers the smallest set of tokens whose summed probability reaches p, and picks among them. Low top-p = only the most probable tokens; high = admits low-probability tokens.

## The link with hallucination

Hallucination is, in essence, chaining together low-probability tokens. High temperature and high top-p raise that chance. Hence:

- **Code / determinism / extraction:** low temperature, low top-p.
- **Copy / creativity / brainstorm:** higher temperature, higher top-p.

## Watch out for defaults

"Thinking mode" may be on without you noticing and change the result. Mind the tool's defaults (e.g. AI Studio with thinking mode and safety settings on).

## Actionable summary

- Temperature = randomness; top-p = cumulative probability cutoff.
- Deterministic task → both low; creative task → both high.
- Hallucination grows with high parameters (improbable tokens chained).
- Check hidden defaults (thinking mode, safety).
