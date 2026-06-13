"use client"

import { Bell, Menu, Search, ShieldAlert } from 'lucide-react'

interface WardenTopbarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  activeTab: string
}

const TAB_LABELS: Record<string, string> = {
  dashboard:     'Warden Dashboard',
  students:      'Student Directory',
  complaints:    'Complaint Management',
  leaves:        'Leave Requests',
  visitors:      'Visitor Management',
  gatepass:      'Gate Pass Monitoring',
  announcements: 'Announcements',
  incidents:     'Incident Reports',
  monitoring:    'Hostel Monitoring',
  ai:            'AI Assistant',
}

export default function WardenTopbar({ sidebarOpen, setSidebarOpen, activeTab }: WardenTopbarProps) {
  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <header className="flex items-center justify-between w-full md:pl-72 px-6 py-4 border-b-4 border-black bg-white sticky top-0 z-40 gap-4">

      {/* Left: hamburger + search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden p-2 border-4 border-[#86EFAC] bg-[#F0FDF4] text-[#059669] shadow-[2px_2px_0_#111111] hover:shadow-[4px_4px_0_#111111]  transition-all cursor-pointer"
        >
          <Menu size={22} />
        </button>

        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search students, complaints, rooms..."
            className="w-full pl-11 pr-4 py-2.5  border-4 border-black focus:outline-none focus:bg-[#F0FDF4] focus:shadow-[4px_4px_0_#111111] transition-all font-heading font-bold text-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={17} />
        </div>
      </div>

      {/* Right: SOS + bell + date + avatar */}
      <div className="flex items-center gap-3">
        {/* SOS Button */}
        <button
          onClick={() => alert(' SOS Emergency Center: No active SOS alerts at this time.')}
          className="hidden sm:flex items-center gap-2 px-4 py-2 border-4 border-black  bg-[#FECACA] hover:bg-[#FEE2E2] text-rose-800 font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-sm"
        >
          <ShieldAlert size={16} className="text-rose-600" />
          <span>SOS</span>
          <span className="bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.5  border-[1.5px] border-white">0</span>
        </button>

        {/* Notifications */}
        <button
          onClick={() => alert('Notifications: 3 pending leave approvals, 2 visitor requests')}
          className="p-2.5  border-4 border-[#FCD34D] bg-[#FFFBEB] hover:bg-[#FEF9C3] shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all relative cursor-pointer"
        >
          <Bell size={19} className="text-amber-500" />
          <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-black border-2 border-white px-1.5 py-0.5  animate-bounce">5</span>
        </button>

        {/* Date */}
        <div className="hidden md:block px-3 py-2 border-4 border-black bg-[#F0FDF4]  font-heading font-black text-xs text-black shadow-[4px_4px_0_#111111]">
           {dateStr}
        </div>

        {/* Avatar */}
        <div className="w-10 h-10  bg-[#D1FAE5] border-4 border-[#86EFAC] shadow-[4px_4px_0_#111111] flex items-center justify-center text-[#065F46] font-heading font-black text-sm hover:rotate-12 transition-transform cursor-pointer">
          WD
        </div>
      </div>
    </header>
  )
}
