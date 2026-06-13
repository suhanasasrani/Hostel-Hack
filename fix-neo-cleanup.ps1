$base = "c:\Users\DELL\Desktop\hostel_hack\room-color-redesign-2"

$targetFiles = @(
  "components\admin\Sidebar.tsx",
  "components\admin\Topbar.tsx",
  "components\admin\StatCard.tsx",
  "components\admin\AnalyticsPanel.tsx",
  "components\admin\FeeManagement.tsx",
  "components\admin\MessManagement.tsx",
  "components\admin\RoomAllocation.tsx",
  "components\admin\StudentTable.tsx",
  "components\admin\ElectricityBilling.tsx",
  "components\admin\ReportsPanel.tsx",
  "components\admin\SettingsPanel.tsx",
  "components\admin\AIInsights.tsx",
  "components\admin\NotificationCenter.tsx",
  "components\admin\QuickActions.tsx",
  "components\warden\WardenSidebar.tsx",
  "components\warden\WardenTopbar.tsx",
  "components\warden\WardenDashboard.tsx",
  "components\warden\ComplaintManagement.tsx",
  "components\warden\LeaveRequests.tsx",
  "components\warden\VisitorManagement.tsx",
  "components\warden\GatePassMonitoring.tsx",
  "components\warden\Announcements.tsx",
  "components\warden\IncidentReports.tsx",
  "components\warden\HostelMonitoring.tsx",
  "components\warden\AIAssistant.tsx",
  "components\warden\StudentDirectory.tsx",
  "app\dashboard\admin\page.tsx",
  "app\dashboard\warden\page.tsx"
)

foreach ($rel in $targetFiles) {
  $filePath = Join-Path $base $rel
  if (-not (Test-Path $filePath)) { continue }

  $content = Get-Content -Path $filePath -Raw

  # Fix leftover malformed $1... patterns from previous regex pass
  # e.g. "$14px_4px_0_#111111]" or "$14px_4px_0_#111]" -> "shadow-[4px_4px_0_#111111]"
  $content = $content -replace '\$\d[\w_]+_0_#[A-Fa-f0-9]+\]', 'shadow-[4px_4px_0_#111111]'

  # Fix short-form #111 shadow colors → full #111111
  $content = $content -replace '(shadow-\[\d+px_\d+px_0_)#111\b(?!1)', '$1#111111'
  $content = $content -replace '(hover:shadow-\[\d+px_\d+px_0_)#111\b(?!1)', '$1#111111'
  $content = $content -replace '(focus:shadow-\[\d+px_\d+px_0_)#111\b(?!1)', '$1#111111'

  # Normalize all shadow sizes to standard 4px/6px neo offsets
  # 3px_3px → 4px_4px
  $content = $content -replace '((?:hover:|focus:|active:)?shadow-\[)3px_3px', '${1}4px_4px'
  # 5px_5px → 6px_6px (optional: keeps proportional)
  $content = $content -replace '((?:hover:|focus:|active:)?shadow-\[)5px_5px', '${1}6px_6px'

  # Fix any remaining colored border shadows in inline style (missed by prior pass)
  $content = $content -replace "(boxShadow:\s*')([^']*?)#(?!111)[A-Fa-f0-9]{3,8}(')", '$1$2#111111$3'
  $content = $content -replace '(boxShadow:\s*")([^"]*?)#(?!111)[A-Fa-f0-9]{3,8}(")', '$1$2#111111$3'

  Set-Content -Path $filePath -Value $content -NoNewline -Encoding UTF8
  Write-Host "Cleaned: $rel"
}

Write-Host ""
Write-Host "Cleanup pass complete."
