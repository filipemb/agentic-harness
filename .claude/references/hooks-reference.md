# Reference: harness hooks (ready-made templates)

Templates for activating hooks. `.claude/settings.json` = project (committed); `~/.claude/settings.json` = global. Hooks reload automatically (file watcher), no restart. On Windows, point to `.ps1` with `powershell.exe -ExecutionPolicy Bypass -File`. Load when activating a hook.

## harness-lint (PostToolUse) — active in this harness workspace

On every edit, warns if a rule or skill body exceeds 100 lines (rules-hygiene) or if a relative `.claude/...md` link is broken (progressive-disclosure). Deterministic, no false positives. Does not block. Automates the mechanical part of `rules-linter`.

```json
{
  "hooks": {
    "PostToolUse": [
      { "matcher": "Edit|Write",
        "hooks": [ { "type": "command",
          "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/harness-lint.ps1\"" } ] }
    ]
  }
}
```

## prompt-mediation-reminder (UserPromptSubmit) — active in this workspace

Reminds, on every prompt, to apply the `prompt-builder-mediation-rule`. "Hook reminds, model acts" pattern: the hook does not run the prompt-builder (an LLM skill), it only injects the reminder into the context so the rule is not drowned out in a long session.

```json
{ "hooks": { "UserPromptSubmit": [
  { "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/prompt-mediation-reminder.ps1\"" } ] } ] } }
```

## post-edit-validation (PostToolUse) — for a project with test/lint

Runs the project's validation command after an edit (see validate-by-command). Fits where a suite exists; useless in a docs-only workspace.

```json
{ "hooks": { "PostToolUse": [ { "matcher": "Edit|Write",
  "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/validate.ps1\"" } ] } ] } }
```
`validate.ps1` runs the project's real command (e.g. `./gradlew test`, `npm test`) and exits with code 0/1.

## session-start-context (SessionStart) — where context does not come via CLAUDE.md

Loads base context when opening the session. Redundant where CLAUDE.md already imports the rules.

```json
{ "hooks": { "SessionStart": [
  { "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/session-start.ps1\"" } ] } ] } }
```

## Handover on compaction (PreCompact + SessionStart compact) — ACTIVE

Official "re-inject context after compaction" pattern. The real handoff is written by the model/you (`context-handoff-rule`); the hooks only warn and bring the document back. `precompact-handoff` (PreCompact) warns and prepares the placeholder before compacting; `reinject-handoff` (SessionStart matcher `compact`) re-injects `.claude/handoff-last.md` into the new post-compaction session. They fire near the window ceiling (e.g. ~1M), not at 200k.

```json
{ "hooks": {
  "PreCompact": [ { "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/precompact-handoff.ps1\"" } ] } ],
  "SessionStart": [ { "matcher": "compact", "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/reinject-handoff.ps1\"" } ] } ]
} }
```

> Context-usage warning (e.g. 200k): NOT hookable. There is no native threshold event and a hook does not measure tokens. Use `/context` (native) or the status line. `context-write-detector` also does not become a hook (it requires semantic judgment; it lives in `fix-context-not-output-rule`).

## Where to activate

- Applies to one project only → its `.claude/settings.json`.
- Applies to every project of yours → `~/.claude/settings.json` (global).
- post-edit-validation needs the project's test command, so it is per-project, not global.

## Actionable summary

- Hook = deterministic per-event automation; reloads on its own; `.json` belongs to the project.
- harness-lint and prompt-mediation-reminder do something in this workspace; validate/session-start/precompact are for your real projects.
- Windows: `.ps1` via `powershell.exe -ExecutionPolicy Bypass -File`, exit 0/1.
