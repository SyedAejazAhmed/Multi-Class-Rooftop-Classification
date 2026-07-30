# Copies compressed dataset files from repository dataset folder into frontend/public/compressed
param(
  [string]$RepoRoot = "..\..",
  [string]$SourceRelative = "dataset\Compressed Files",
  [string]$DestRelative = "public\compressed"
)

$source = Join-Path -Path $RepoRoot -ChildPath $SourceRelative
$dest = Join-Path -Path (Get-Location) -ChildPath $DestRelative

if (-not (Test-Path $source)) {
  Write-Host "Source folder not found: $source"
  exit 1
}

if (-not (Test-Path $dest)) {
  New-Item -ItemType Directory -Path $dest -Force | Out-Null
}

Get-ChildItem -Path $source -File -Include *.zip | ForEach-Object {
  $target = Join-Path -Path $dest -ChildPath $_.Name
  Copy-Item -Path $_.FullName -Destination $target -Force
  Write-Host "Copied $_.Name to $dest"
}

Write-Host "Done. Compressed files copied to $dest"
