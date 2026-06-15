# Runs the project's validation command if there is a runner. exit 0/1 (see validate-by-command).
# Defensive: if no runner is detected, no-op (exit 0). Drop-in for real projects.
$ErrorActionPreference = 'SilentlyContinue'
$dir = $env:CLAUDE_PROJECT_DIR
if (-not $dir) { $dir = (Get-Location).Path }
if (Test-Path (Join-Path $dir 'gradlew.bat')) { & (Join-Path $dir 'gradlew.bat') test; exit $LASTEXITCODE }
if (Test-Path (Join-Path $dir 'package.json'))  { npm test;  exit $LASTEXITCODE }
if (Test-Path (Join-Path $dir 'pyproject.toml')) { pytest;   exit $LASTEXITCODE }
# No runner detected: nothing to validate.
exit 0
