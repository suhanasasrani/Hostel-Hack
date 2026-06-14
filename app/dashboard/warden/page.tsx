'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WardenSidebar from '@/components/warden/WardenSidebar'
import WardenTopbar  from '@/components/warden/WardenTopbar'

import WardenDashboard     from '@/components/warden/WardenDashboard'
import StudentDirectory    from '@/components/warden/StudentDirectory'
import ComplaintManagement from '@/components/warden/ComplaintManagement'
import LeaveRequests       from '@/components/warden/LeaveRequests'
import VisitorManagement   from '@/components/warden/VisitorManagement'
import GatePassMonitoring  from '@/components/warden/GatePassMonitoring'
import Announcements       from '@/components/warden/Announcements'
import IncidentReports     from '@/components/warden/IncidentReports'
import HostelMonitoring    from '@/components/warden/HostelMonitoring'
import LiveAIAssistant     from '@/components/ai/LiveAIAssistant'
import AIEntryVerification from '@/components/ai/AIEntryVerification'
import CrowdAlertPanel     from '@/components/ai/CrowdAlertPanel'

const TAB_TITLES: Record<string, string> = {
  dashboard:     ' Warden Dashboard',
  students:      ' Student Directory',
  complaints:    ' Complaint Management',
  leaves:        ' Leave Requests',
  visitors:      ' Visitor Management',
  gatepass:      ' Gate Pass Monitoring',
  announcements: ' Announcements',
  incidents:     ' Incident Reports',
  monitoring:    ' Hostel Monitoring',
  'ai-analytics':' AI Crowd Analytics',
  ai:            ' AI Assistant (Gemini)',
  'entry-gate':  ' AI Entry Gate',
}

function renderSection(tab: string, setActiveTab: (t: string) => void) {
  switch (tab) {
    case 'dashboard':     return <WardenDashboard setActiveTab={setActiveTab} />
    case 'students':      return <StudentDirectory />
    case 'complaints':    return <ComplaintManagement />
    case 'leaves':        return <LeaveRequests />
    case 'visitors':      return <VisitorManagement />
    case 'gatepass':      return <GatePassMonitoring />
    case 'announcements': return <Announcements />
    case 'incidents':     return <IncidentReports />
    case 'monitoring':    return <HostelMonitoring />
    case 'ai-analytics':  return <CrowdAlertPanel />
    case 'ai':            return <LiveAIAssistant />
    case 'entry-gate':    return <AIEntryVerification />
    default:              return <div className="text-center text-xl font-bold p-8">Section under development</div>
  }
}

export default function WardenPortal() {
  const [activeTab, setActiveTab]     = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#F0FDF4] font-sans text-black">
      {/* Sidebar  fixed on left */}
      <WardenSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Right column  full height, no outer scroll */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col md:ml-72">

        {/* Topbar  sticky at top */}
        <WardenTopbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
        />

        {/* Page title strip */}
        <div className="px-4 pt-4 pb-3 sm:px-6 border-b-4 border-black bg-white flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-heading font-black text-black break-words">{TAB_TITLES[activeTab]}</h2>
          <p className="text-xs font-bold text-gray-500 mt-0.5">HostelOS Warden Portal · Real-time hostel operations</p>
        </div>

        {/* Scrollable content  only this area scrolls */}
        <main className="min-w-0 flex-1 overflow-y-auto bg-[#F0FDF4] p-4 pb-8 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {renderSection(activeTab, setActiveTab)}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
