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
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
    router.push('/login')
  }

  return (
    <>
      {/* Sidebar container */}
      <aside
        className={`fixed top-0 left-0 h-screen w-80 bg-white border-r-4 border-black flex flex-col z-50 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Logo  full-width bordered block that mirrors topbar height */}
        <div className="flex items-center justify-between px-6 py-5 border-b-4 border-black bg-[#F5F3FF] flex-shrink-0">
          <div className="text-3xl font-heading font-black tracking-wider flex items-center gap-2">
            <span className="bg-[#EDE9FE] text-[#7C3AED] px-3 py-1 border-4 border-[#C4B5FD]  rotate-[-1.5deg] inline-block shadow-[4px_4px_0_#111111]">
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
        <nav className="flex-1 space-y-4 overflow-y-auto px-6 py-5 pr-5">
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
                className={`w-full flex items-center gap-3.5 px-4 py-3.5  font-heading font-black text-left border-4 border-black transition-all hover:-translate-y-0.5 hover:rotate-[0.5deg] cursor-pointer ${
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
        <div className="px-6 py-4 border-t-4 border-black flex flex-col gap-3 bg-[#F5F3FF]">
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
