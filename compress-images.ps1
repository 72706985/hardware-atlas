# 一键批量压缩 images/ 目录下的图片（零依赖，使用 Windows 自带 .NET System.Drawing）
# 用法：在 MCU 目录打开 PowerShell，运行：  .\compress-images.ps1
param(
  [string]$Root = "$PSScriptRoot\images",
  [int]$MaxWidth = 960,
  [long]$Quality = 82
)

Add-Type -AssemblyName System.Drawing
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $Quality)

$files = Get-ChildItem -Path $Root -Recurse -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|bmp)$' }
if (-not $files) {
  Write-Host "images/ 目录下暂无可压缩图片（支持 jpg/jpeg/png/bmp）。" -ForegroundColor Yellow
  exit 0
}

foreach ($f in $files) {
  $beforeKB = [math]::Round($f.Length / 1KB, 1)
  $img = [System.Drawing.Image]::FromFile($f.FullName)
  try {
    $w = $img.Width; $h = $img.Height
    if ($w -gt $MaxWidth) {
      $h = [int][math]::Round($h * ($MaxWidth / $w))
      $w = $MaxWidth
    }
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::White)
    $g.DrawImage($img, 0, 0, $w, $h)
    $g.Dispose()
  } finally {
    $img.Dispose()
  }

  $outPath = [System.IO.Path]::ChangeExtension($f.FullName, '.jpg')
  $tmpPath = "$outPath.tmp"
  $bmp.Save($tmpPath, $jpegCodec, $encParams)
  $bmp.Dispose()

  if ($f.FullName -ne $outPath) { Remove-Item $f.FullName -Force }
  Move-Item $tmpPath $outPath -Force
  $afterKB = [math]::Round((Get-Item $outPath).Length / 1KB, 1)
  Write-Host ("{0} : {1} KB -> {2} KB ({3}x{4})" -f $f.Name, $beforeKB, $afterKB, $w, $h) -ForegroundColor Green
}
Write-Host "全部图片压缩完成！" -ForegroundColor Cyan
