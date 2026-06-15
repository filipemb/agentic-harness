---
name: rules-linter
description: Use to audit a rule, CLAUDE.md or AGENTS.md (size, anti-patterns, diagnose-first, progressive disclosure, link convention), and to assess and convert a CLAUDE.md into AGENTS.md. Points out what to extract into on-demand docs and returns the corrected version.
---

# Rules Linter

Audits and fixes instruction files (rule, CLAUDE.md, AGENTS.md). Treats rules and AGENTS.md as equivalents. Self-sufficient skill; references at the end are depth.

## Audit method

1. **Size.** Count lines with `wc -l` (objective proof, not estimate). >100 already starts wrong; >500 fully wrong. Mark the excess for extraction into an on-demand doc.
2. **Anti-patterns.** Look for: generic theory, large copied documentation, vague term without a target, absence of a concrete project example, hardcoded mutable count/inventory (prefer qualitative + pointer).
3. **Diagnose-first.** Does the rule describe a real observed error point, or document blindly? If there is no sign of diagnosis, flag it.
4. **Progressive disclosure.** Does it have a short index + pointers to the detail, or dump everything? Does the detail load on demand?
5. **Link convention.** `@path` only for always-on in the entry file (AGENTS.md canonical / CLAUDE.md pointer `@AGENTS.md`); relative path for on-demand pointer; never `[[wikilink]]` in the harness; no `@` inside an already-imported file.
6. **Verdict.** List of findings in the format `file:excerpt → problem → fix`. Acceptance (validate-by-command): <100 lines, zero anti-patterns, links following the convention.

## CLAUDE.md → AGENTS.md conversion

1. Normalize the structure (context, architecture, conventions, minimal examples).
2. Preserve project-specific conventions and examples; discard theory and copied docs.
3. Slice whatever exceeds 100 lines into detail docs linked via progressive disclosure.
4. Apply the audit above to the result before delivering.

## Output

The findings + the corrected version (or the converted AGENTS.md). If you cut content, say what became an on-demand doc and where.

## Depth (on-demand)
- `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md` · `.claude/rules/no-vague-terms-rule.md`
