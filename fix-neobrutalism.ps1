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

$base = "c:\Users\DELL\Desktop\hostel_hack\room-color-redesign-2"

foreach ($rel in $targetFiles) {
  $filePath = Join-Path $base $rel
  if (-not (Test-Path $filePath)) { Write-Host "SKIP (not found): $rel"; continue }

  $content = Get-Content -Path $filePath -Raw

  # ── 1. Remove ALL rounded corner classes (neobrutalism = sharp squares) ──────
  # rounded-[Xpx] / rounded-[X.Xrem] etc.
  $content = $content -replace '\brounded-\[[\d.]+(?:px|rem|em|%)\]', ''
  # named rounded utilities
  $content = $content -replace '\brounded-(?:full|sm|md|lg|xl|2xl|3xl|4xl)\b', ''

  # ── 2. Normalize Tailwind shadow colors → hard black offset ──────────────────
  # Handles: shadow-[Xpx_Ypx_Zpx_#COLOR], hover:shadow-[...], focus:shadow-[...]
  # Skips anything already using #111...
  $content = $content -replace '((?:hover:|focus:|active:|group-hover:)?shadow-\[\d+px_\d+px_\d*(?:px)?_?)#(?!111)[A-Fa-f0-9]{3,8}(\])', '$1#111111$2'

  # Also normalize 4-value shadows: shadow-[Xpx_Ypx_Zpx_Wpx_#COLOR]
  $content = $content -replace '((?:hover:|focus:|active:)?shadow-\[\d+px_\d+px_\d+px_\d+px_?)#(?!111)[A-Fa-f0-9]{3,8}(\])', '$1#111111$2'

  # ── 3. Normalize inline style boxShadow strings ──────────────────────────────
  # Single-quoted: style={{ boxShadow: '2px 2px 0 #FCA5A5' }}
  $content = $content -replace "(boxShadow:\s*')([^']*?)#(?!111)[A-Fa-f0-9]{3,8}(')", '$1$2#111111$3'
  # Double-quoted: style={{ boxShadow: "2px 2px 0 #FCA5A5" }}
  $content = $content -replace '(boxShadow:\s*")([^"]*?)#(?!111)[A-Fa-f0-9]{3,8}(")', '$1$2#111111$3'
  # Template literal: style={{ boxShadow: `2px 2px 0 #FCA5A5` }}
  $content = $content -replace '(boxShadow:\s*`)([^`]*?)#(?!111)[A-Fa-f0-9]{3,8}(`)', '$1$2#111111$3'

  # ── 4. Normalize border widths → 4px everywhere ─────────────────────────────
  $content = $content -replace '\bborder-\[3px\]', 'border-4'
  $content = $content -replace '\bborder-\[2px\]', 'border-2'
  $content = $content -replace '\bborder-r-\[4px\]', 'border-r-4'
  $content = $content -replace '\bborder-r-\[3px\]', 'border-r-4'
  $content = $content -replace '\bborder-l-\[4px\]', 'border-l-4'
  $content = $content -replace '\bborder-l-\[3px\]', 'border-l-4'
  $content = $content -replace '\bborder-t-\[4px\]', 'border-t-4'
  $content = $content -replace '\bborder-t-\[3px\]', 'border-t-4'
  $content = $content -replace '\bborder-b-\[4px\]', 'border-b-4'
  $content = $content -replace '\bborder-b-\[3px\]', 'border-b-4'

  # ── 5. Make StatCard hover shadow consistent with neo-card style ─────────────
  # StatCard already uses 6px 6px 0px 0px #111111 which is fine — skip

  # ── 6. Normalize shadow pixel sizes: 3px → 4px in shadow utilities ──────────
  $content = $content -replace '((?:hover:|focus:|active:)?shadow-\[)3px_3px', '$14px_4px'

  Set-Content -Path $filePath -Value $content -NoNewline -Encoding UTF8
  Write-Host "✅ Fixed: $rel"
}

Write-Host ""
Write-Host "🎉 All done! Neobrutalism applied to admin + warden."
