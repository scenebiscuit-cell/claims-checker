# Draws the extension's icons (PNG files) from the same design as favicon.svg:
# a black square with two white bars and one highlighter bar.
# Chrome needs PNG icons, so this script makes them with Windows' built-in
# drawing library. No downloads, no dependencies.
#
# Run it from the project folder:
#   powershell -ExecutionPolicy Bypass -File .\tools\make-icons.ps1

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root 'extension\icons'
New-Item -ItemType Directory -Force $outDir | Out-Null

# The design on a 32 x 32 grid (same numbers as favicon.svg).
$bars = @(
  @{ X = 5; Y = 7;  W = 22; H = 4; Color = '#FFFFFF' },
  @{ X = 5; Y = 14; W = 22; H = 2; Color = '#FFFFFF' },
  @{ X = 5; Y = 19; W = 15; H = 6; Color = '#FFE14D' }
)

foreach ($size in 16, 32, 48, 128) {
  $scale = $size / 32
  $bitmap = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bitmap)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::None
  $g.Clear([System.Drawing.ColorTranslator]::FromHtml('#111111'))

  foreach ($bar in $bars) {
    # Round to whole pixels so small icons stay sharp. Keep every bar at least 1px tall.
    $x = [Math]::Round($bar.X * $scale)
    $y = [Math]::Round($bar.Y * $scale)
    $w = [Math]::Max(1, [Math]::Round($bar.W * $scale))
    $h = [Math]::Max(1, [Math]::Round($bar.H * $scale))
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($bar.Color))
    $g.FillRectangle($brush, $x, $y, $w, $h)
    $brush.Dispose()
  }

  $path = Join-Path $outDir "icon-$size.png"
  $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bitmap.Dispose()
  Write-Output "Made extension\icons\icon-$size.png"
}
