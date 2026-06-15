# harness-lint (PostToolUse): validates harness artifacts after an edit. Does not block.
# Checks, deterministically and without false positives:
#   1. instruction file size (rule/skill > 100 lines, see rules-hygiene)
#   2. broken relative link (.claude/...md pointer that does not exist, see progressive-disclosure)
$ErrorActionPreference = 'SilentlyContinue'
$claude = Join-Path $PSScriptRoot '..'
$root = (Resolve-Path (Join-Path $claude '..')).Path
$warn = @()

# 1. Tamanho (rules + corpos de skill)
Get-ChildItem -Path (Join-Path $claude 'rules') -Filter '*.md' | ForEach-Object {
  $n = (Get-Content $_.FullName | Measure-Object -Line).Lines
  if ($n -gt 100) { $warn += "size rules/$($_.Name): $n lines (>100)" }
}
Get-ChildItem -Path (Join-Path $claude 'skills') -Filter 'SKILL.md' -Recurse | ForEach-Object {
  $n = (Get-Content $_.FullName | Measure-Object -Line).Lines
  if ($n -gt 100) { $warn += "size skills/$($_.Directory.Name): $n lines (>100)" }
}

# 2. Broken relative links (.claude/...md cited that do not exist)
Get-ChildItem -Path $root -Recurse -Filter '*.md' | ForEach-Object {
  $txt = Get-Content $_.FullName -Raw
  [regex]::Matches($txt, '\.claude/[A-Za-z0-9/_\-]+\.md') | ForEach-Object {
    if ($_.Value -like '*handoff-last.md') { return }  # runtime file (compaction), not an artifact
    $p = Join-Path $root $_.Value
    if (-not (Test-Path $p)) { $warn += "broken link: $($_.Value)" }
  }
}

if ($warn.Count -gt 0) {
  Write-Host "[harness-lint] warnings (rules-hygiene / progressive-disclosure):"
  ($warn | Select-Object -Unique) | ForEach-Object { Write-Host "  $_" }
}
exit 0
