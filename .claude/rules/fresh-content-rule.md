# Fresh content

Do not trust the model's internal knowledge for libs, APIs, versions, and dates: training lags by about a year. Inject current documentation into the context when the task depends on something recent.

**Why:** a model trained in 2024/2025 hallucinates a version/API that has changed. The correct knowledge has to come from the context, not the model's memory.

**How to apply:**
- Version-sensitive task: bring the current doc/changelog before asking for the code.
- Distrust an API signature the model "remembers"; validate it against the source.
- Combine with `.claude/rules/validate-by-command-rule.md`: the build/test catches a version mismatch.
