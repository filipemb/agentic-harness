# PreCompact: warns and creates a handoff placeholder before compaction (see context-handoff-rule).
# Honest: does not capture the conversation state; just prepares the file for the model/you to fill in.
$ErrorActionPreference = 'SilentlyContinue'
$dir = $env:CLAUDE_PROJECT_DIR; if (-not $dir) { $dir = (Get-Location).Path }
$out = Join-Path $dir '.claude/handoff-last.md'
if (-not (Test-Path $out)) {
  "# Handoff (pre-compact)`n`n- Goal:`n- Decisions made:`n- Files touched:`n- Next step:`n- Key docs:" | Set-Content -Path $out -Encoding utf8
}
Write-Host "[handoff] about to compact. Consider writing the handoff in .claude/handoff-last.md before continuing."
exit 0
