$ErrorActionPreference = "Stop"
$litDir = Join-Path $PSScriptRoot "..\assets\literature"
$outFile = Join-Path $PSScriptRoot "..\src\literature.json"

$files = Get-ChildItem -Path $litDir -File | Where-Object { $_.Name -notlike "Copy of*" } | Sort-Object Name

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0

$results = @()
$i = 0
foreach ($f in $files) {
  $i++
  Write-Host "[$i/$($files.Count)] $($f.Name)"
  try {
    $doc = $word.Documents.Open($f.FullName, $false, $true)
    $text = $doc.Content.Text
    $doc.Close($false)
  } catch {
    Write-Host "  FAILED: $_"
    continue
  }
  $text = $text -replace "`r", "`n"
  $text = $text -replace "`n{3,}", "`n`n"
  $text = $text.Trim()
  if ($text.Length -lt 5) { continue }

  $title = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
  $title = $title -replace "_", " "

  $results += [PSCustomObject]@{
    id = "lit-$i"
    title = $title
    filename = $f.Name
    date = $f.LastWriteTime.ToString("yyyy-MM-dd")
    content = $text
  }
}

$word.Quit() | Out-Null
[System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null

$results | ConvertTo-Json -Depth 5 | Out-File -Encoding utf8 $outFile
Write-Host "Saved $($results.Count) entries to $outFile"
