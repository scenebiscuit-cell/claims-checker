# Copies the shared rules file and code from the website into the extension.
# Chrome can only load files from inside the extension's own folder, so the
# extension keeps copies. Run this after changing any of these files, then run
# node --test: a test fails if a copy is out of date.
#
#   cd C:\Projects\claims-checker
#   powershell -ExecutionPolicy Bypass -File .\tools\sync-extension.ps1

$root = Split-Path -Parent $PSScriptRoot
$files = @(
  'shared\rules.json',
  'shared\parser.js',
  'shared\engine.js',
  'shared\marks.js',
  'js\app.js',
  'css\style.css'
)
foreach ($file in $files) {
  $target = Join-Path $root "extension\$file"
  New-Item -ItemType Directory -Force (Split-Path -Parent $target) | Out-Null
  Copy-Item (Join-Path $root $file) $target -Force
  Write-Output "Copied $file"
}
