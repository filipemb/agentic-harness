# Context budget

Keep the context window lean and isolated per task. Practical target: up to ~200k tokens; avoid 1M+ windows. One window for one specific thing; do not mix unrelated tasks or planning with implementing.

**Why:** the attention mechanism dilutes relevance as context grows (context-rot, needle in a haystack). A smaller window is cheaper, faster, and hallucinates less. A 1M window greatly increases the chance of hallucinating.

**How to apply:**
- One task = one dedicated window. New subject opened, open a new window.
- Place the most relevant signal where attention does not dilute (start/end), not buried in the middle.
- Load only what is needed (see `.claude/rules/progressive-disclosure-rule.md`); take out of the window what you do not use.
- A large window only for a one-off case (e.g. passing a large PDF you need in full).
- Check real usage with `/context` (native). The 200k is a recommendation, not a hard limit: auto-compaction only fires near the model's window ceiling (e.g. ~1M), and there is no hook to warn at the soft threshold.
