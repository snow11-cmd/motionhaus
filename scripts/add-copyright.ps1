#!/usr/bin/env pwsh
# Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
# Adds the ownership header to authored source files once.

$root = Split-Path -Parent $PSScriptRoot
$copyright = [char]0x00A9
$header = @"
/**
 * Copyright $copyright 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */
"@

$files = @()
$files += Get-ChildItem -Path (Join-Path $root "src") -Recurse -File -Include *.ts, *.tsx, *.css
$files += Get-Item (Join-Path $root "next.config.ts")
$files += Get-Item (Join-Path $root "eslint.config.mjs")

$utf8 = New-Object System.Text.UTF8Encoding($false)
$updated = 0

foreach ($file in $files) {
  $content = [System.IO.File]::ReadAllText($file.FullName)
  if ($content.Contains("Abdo Osmani (AbdoLabs)")) { continue }

  if ($content -match '^("use client";\r?\n)') {
    $content = $matches[1] + $header + "`n`n" + $content.Substring($matches[1].Length)
  }
  else {
    $content = $header + "`n`n" + $content
  }

  [System.IO.File]::WriteAllText($file.FullName, $content, $utf8)
  $updated++
}

Write-Output "Added ownership header to $updated files."
