# Hygiene of rules and instruction files

Before writing or editing any rule, AGENTS.md, or instruction file: diagnose where the AI actually gets lost in the code/task, and only then document it. Keep the file short and specific. Above 100 lines it already starts off wrong; above 500 it is entirely wrong: extract the excess into a doc loaded on demand (see `.claude/rules/progressive-disclosure-rule.md`).

Content of a good rule: project context, architecture, clear conventions, minimal examples that only this project has. Anti-content: theory, huge copied documentation, vague terms (see `.claude/rules/no-vague-terms-rule.md`), and a hardcoded mutable count/inventory (totals of rules/skills, metrics that change with every artifact) — prefer qualitative + a pointer to the detail (e.g. a separate catalog doc); a fixed number becomes maintenance and goes stale.

**Why:** the model is an excellent senior who just joined and does not know the codebase. Blind documentation and huge files pollute the context, cost more, are slower, and increase hallucination. The gain comes from instrumenting exactly the point where it errs, not from describing everything.

**How to apply:**
- Run the AI on the real task first; observe where it does it the generic way instead of the project's way. That delta is what becomes a rule.
- One principle per file. If it exceeds 100 lines, slice it.
- Prefer a concrete example to a theoretical explanation.
- Instrumenting the harness is a never-ending process: adjust the rule when you observe a new error point, not all at once.
