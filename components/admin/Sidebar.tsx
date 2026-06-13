"use client"

import { useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Layers,
  CreditCard,
  Zap,
  Coffee,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  X,
  Brain,
  ShieldCheck
} from 'lucide-react'

import { clearSession } from '@/lib/logout'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export default function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  const router = useRouter()

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Student Management', icon: Users },
    { id: 'rooms', label: 'Room Allocation', icon: Layers },
    { id: 'fees', label: 'Fee Management', icon: CreditCard },
    { id: 'electricity', label: 'Electricity Billing', icon: Zap },
    { id: 'mess', label: 'Mess Management', icon: Coffee },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'ai-analytics', label: 'AI Analytics', icon: Brain },
    { id: 'ai-security', label: 'AI Security Gate', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  return (
    <>
      {/* Sidebar container */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-[min(20rem,88vw)] flex-col border-r-4 border-black bg-white transition-transform duration-300 md:w-80 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Logo  full-width bordered block that mirrors topbar height */}
        <div className="flex flex-shrink-0 items-center justify-between border-b-4 border-black bg-[#F5F3FF] px-7 py-7">
          <div className="flex items-center gap-2 font-heading text-3xl font-black tracking-wider">
            <span className="inline-block rotate-[-1.5deg] border-4 border-[#C4B5FD] bg-[#EDE9FE] px-4 py-1.5 text-[#7C3AED] shadow-[4px_4px_0_#111111]">
              HOSTELOS
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden p-1.5 border-4 border-[#FCA5A5] bg-[#FEF2F2] text-rose-500 font-bold active:translate-y-1 active:shadow-none hover:shadow-[4px_4px_0_#111111] transition-all "
            style={{ boxShadow: '2px 2px 0 #111111' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 pb-6 pt-5">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 font-heading font-black text-left border-4 border-black transition-all hover:-translate-y-0.5 hover:rotate-[0.5deg] cursor-pointer ${
                  isActive
                    ? 'bg-[#EDE9FE] text-[#7C3AED] shadow-[4px_4px_0_#111111]'
                    : 'bg-white text-gray-700 hover:bg-slate-50 hover:shadow-[4px_4px_0_#111111]'
                }`}
              >
                <Icon size={22} className={isActive ? 'text-[#7C3AED]' : 'text-gray-400'} />
                <span className="text-base">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Footer Area with Profile & Logout */}
        <div className="mt-2 flex flex-col gap-4 border-t-4 border-black bg-[#F5F3FF] px-6 py-5">
          {/* Admin Profile Card */}
          <div className="border-4 border-black p-3  bg-white shadow-[4px_4px_0_#111111] flex items-center gap-3">
            <div className="w-11 h-11  bg-[#EDE9FE] border-2 border-[#C4B5FD] flex items-center justify-center text-[#7C3AED] font-heading font-black text-lg">
              HA
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-heading font-black text-sm truncate">Hostel Administrator</div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                <span className="w-2.5 h-2.5  bg-emerald-500 border border-emerald-700 inline-block animate-pulse"></span>
                <span className="text-emerald-600">Online</span>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 border-4 border-black  bg-slate-100 hover:bg-slate-200 text-slate-800 font-heading font-black transition-all hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/45 z-40 md:hidden"
        />
      )}
    </>
  )
}
