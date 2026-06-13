"use client"

import { Bell, Mail, Menu, Search } from 'lucide-react'

interface TopbarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  currentHostel: string
  setCurrentHostel: (hostel: string) => void
}

export default function Topbar({
  sidebarOpen,
  setSidebarOpen,
  currentHostel,
  setCurrentHostel,
}: TopbarProps) {
  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const hostels = ['Block A (Boys)', 'Block B (Boys)', 'Block C (Girls)', 'Block D (Girls)']

  return (
    <header className="sticky top-0 z-40 flex w-full flex-col flex-wrap items-stretch justify-between gap-4 border-b-4 border-black bg-white p-4 sm:p-6 md:flex-row md:items-center md:pl-[21.5rem]">
      {/* Search Bar & Hamburger */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden p-2 border-4 border-[#C4B5FD] bg-[#EDE9FE] text-[#7C3AED] shadow-[2px_2px_0_#111111] hover:shadow-[4px_4px_0_#111111] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all cursor-pointer "
        >
          <Menu size={24} />
        </button>

        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search students, rooms, bills..."
            className="w-full pl-11 pr-4 py-2.5  border-4 border-black focus:outline-none focus:bg-[#FFF8E7] focus:shadow-[4px_4px_0_#111111] transition-all font-heading font-bold"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
        </div>
      </div>

      {/* Hostel Selector, Actions, Profile */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Hostel Selector */}
        <div className="relative">
          <select
            value={currentHostel}
            onChange={(e) => setCurrentHostel(e.target.value)}
            className="max-w-[11rem] appearance-none cursor-pointer border-4 border-[#C4B5FD] bg-[#EDE9FE] py-2.5 pl-4 pr-10 font-heading text-sm font-black text-[#7C3AED] shadow-[4px_4px_0_#111111] transition-all hover:shadow-[6px_6px_0_#111111] focus:outline-none active:translate-y-0.5 active:shadow-none sm:max-w-none"
          >
            {hostels.map((hostel) => (
              <option key={hostel} value={hostel} className="bg-white text-black font-bold">
                {hostel}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-black">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>

        {/* Buttons and Alerts */}
        <div className="flex items-center gap-3">
          {/* Notification Button */}
          <button
            onClick={() => alert('Notifications Panel: 5 Unread Alerts')}
            className="p-2.5  border-4 border-[#FCD34D] bg-[#FFFBEB] hover:bg-[#FEF9C3] shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all relative cursor-pointer"
          >
            <Bell size={20} className="text-yellow-500" />
            <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-xs font-black border-2 border-white px-1.5 py-0.5  animate-bounce">
              3
            </span>
          </button>

          {/* Messages Button */}
          <button
            onClick={() => alert('Messages Inbox: No new requests')}
            className="p-2.5  border-4 border-[#86EFAC] bg-[#F0FDF4] hover:bg-[#DCFCE7] shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all relative cursor-pointer"
          >
            <Mail size={20} className="text-emerald-500" />
            <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-black text-xs font-black border-2 border-white px-1.5 py-0.5 ">
              2
            </span>
          </button>
        </div>

        {/* Date Display */}
        <div className="hidden sm:block px-4 py-2 border-4 border-black bg-[#FFF8E7]  font-heading font-black text-sm text-black shadow-[4px_4px_0_#111111]">
           {dateStr}
        </div>

        {/* Admin Avatar */}
        <div className="w-11 h-11  bg-[#EDE9FE] border-4 border-[#C4B5FD] shadow-[4px_4px_0_#111111] flex items-center justify-center text-[#7C3AED] font-heading font-black hover:rotate-12 transition-transform cursor-pointer">
          HA
        </div>
      </div>
    </header>
  )
}
