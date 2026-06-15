# SessionStart(matcher=compact): reinjects the saved handoff into the new post-compaction session context.
# Official "re-inject context after compaction" pattern. The handoff content is written by the model/you
# (see context-handoff-rule); this hook only brings it back after compaction.
$ErrorActionPreference = 'SilentlyContinue'
$dir = $env:CLAUDE_PROJECT_DIR; if (-not $dir) { $dir = (Get-Location).Path }
$h = Join-Path $dir '.claude/handoff-last.md'
if (Test-Path $h) {
  Write-Host "## Handoff reinjected post-compaction (.claude/handoff-last.md):"
  Get-Content $h -Raw
}
exit 0
