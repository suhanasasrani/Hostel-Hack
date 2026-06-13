# HostelOS — one-click Supabase setup helper
# Run from PowerShell:  .\scripts\setup-supabase.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$sqlFile = Join-Path $root "supabase\reset-and-setup.sql"

if (-not (Test-Path $sqlFile)) {
    Write-Host "ERROR: Missing $sqlFile" -ForegroundColor Red
    exit 1
}

$sql = Get-Content $sqlFile -Raw

# Copy SQL to clipboard
Set-Clipboard -Value $sql
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  SQL copied to clipboard!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps (takes 30 seconds):" -ForegroundColor Cyan
Write-Host "  1. Supabase SQL Editor will open in your browser"
Write-Host "  2. Click in the editor and press Ctrl+V (paste)"
Write-Host "  3. Click the green RUN button"
Write-Host "  4. Come back here and press Enter to verify"
Write-Host ""

# Try to open SQL editor (project ref from .env.local if present)
$envFile = Join-Path $root ".env.local"
$projectRef = "vzldhbzfkosgroohiwy"
if (Test-Path $envFile) {
    $urlLine = Get-Content $envFile | Where-Object { $_ -match "NEXT_PUBLIC_SUPABASE_URL=(.+)" } | Select-Object -First 1
    if ($urlLine -match "https://([^.]+)\.supabase\.co") {
        $projectRef = $Matches[1]
    }
}

$sqlEditorUrl = "https://supabase.com/dashboard/project/$projectRef/sql/new"
Write-Host "Opening: $sqlEditorUrl" -ForegroundColor Yellow
Start-Process $sqlEditorUrl

Read-Host "Press Enter after you clicked RUN in Supabase"

Write-Host ""
Write-Host "Verifying connection..." -ForegroundColor Cyan
Set-Location $root
npm run db:check
