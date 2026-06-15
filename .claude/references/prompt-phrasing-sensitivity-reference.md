# Reference: phrasing sensitivity (what is real and what is folklore)

How phrasing affects the output and what NOT to trust. Load when writing/adjusting a prompt, especially if tempted to follow a phrasing "recipe".

## The effect is real and it is behavior

Semantically rephrasing the SAME instruction changes the response a lot — an effect at the **behavior/generation** layer, not tokenization or retrieval. Replicated evidence:
- ProSA (EMNLP 2024, `PromptSensiScore`): isolates behavior by measuring the discrepancy between semantic variants of the same instance.
- Sclar et al. (ICLR 2024): a meaning-preserving format changes accuracy by up to ~76 pts on LLaMA-2-13B; it does not disappear with more scale/few-shot/instruction-tuning.
- Su et al. (Meta FAIR): swapping 1 delimiter character moves MMLU 18-29% across 3 model families.
- Mechanism (arXiv 2410.14516): rephrasing changes the internal representation of the instruction (a dimension tied to whether the instruction is followed or not).

## There is NO universal syntactic recipe

"Imperative + short sentence + verb up front + active voice = better" is **refuted as a universal law** (Leidinger et al., "The language of prompting", EMNLP 2023 — parallel prompts varying 1 dimension at a time):
- Verb mood: none wins consistently (only the declarative tends to be the weakest).
- Active vs passive: no consistent preference; sometimes passive wins.
- Length: short does not reliably beat long (the signal flips across datasets).
- The best prompt **transfers poorly** between datasets and between models.

"Direct verb/imperative" holds as a heuristic for human CLARITY (see `.claude/rules/no-vague-terms-rule.md`), not as a proven syntactic gain.

## What to do

Treat phrasing as a variable to **test** on your model/task (see `.claude/rules/validate-by-command-rule.md`), not as a recipe. The gain exists, but it is not predictable from syntax.

## Caveats (do not overstate the effect)

- Part of the swing is an **evaluation artifact**: rigid scoring inflates it; with log-likelihood / LLM-as-judge the deviation collapses ("Flaw or Artifact?", arXiv 2509.01790). Big numbers are a ceiling, not a floor.
- Tokenization and behavior do not always separate cleanly (whitespace can dominate in some cases).
- Tone/politeness: a real but small effect, model/domain-dependent, with a **contested** direction (sometimes rude > very polite). Do not trust the direction.
- PT / morphologically rich languages: a gap. Nobody has measured imperative/verb-up-front/active in PT (only CAPITU, which measures instruction-following, not phrasing). An open research question.

## Actionable summary

- Phrasing changes the output a lot (behavior), but there is no universal syntactic recipe — test variants on your model/task.
- "Short/active imperative" = a clarity heuristic, not a law.
- Watch out: rigid scoring inflates the effect; tone is small/contested; PT is unmeasured.
