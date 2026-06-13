"use client"

import { useRouter } from 'next/navigation'
import {
  LayoutDashboard, Users, AlertCircle, CalendarOff, UserCheck,
  DoorOpen, Megaphone, ShieldAlert, Monitor, Bot, LogOut, X, ShieldCheck, Brain
} from 'lucide-react'

import { clearSession } from '@/lib/logout'

interface WardenSidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const menuItems = [
  { id: 'dashboard',   label: 'Dashboard',          icon: LayoutDashboard },
  { id: 'students',    label: 'Student Directory',   icon: Users           },
  { id: 'complaints',  label: 'Complaints',          icon: AlertCircle     },
  { id: 'leaves',      label: 'Leave Requests',      icon: CalendarOff     },
  { id: 'visitors',    label: 'Visitor Management',  icon: UserCheck       },
  { id: 'gatepass',    label: 'Gate Pass',           icon: DoorOpen        },
  { id: 'announcements', label: 'Announcements',     icon: Megaphone       },
  { id: 'incidents',   label: 'Incident Reports',    icon: ShieldAlert     },
  { id: 'monitoring',  label: 'Hostel Monitoring',   icon: Monitor         },
  { id: 'ai-analytics',label: 'AI Analytics',        icon: Brain           },
  { id: 'ai',          label: 'AI Assistant',        icon: Bot             },
  { id: 'entry-gate',  label: 'AI Entry Gate',       icon: ShieldCheck     },
]

export default function WardenSidebar({ activeTab, setActiveTab, isOpen, setIsOpen }: WardenSidebarProps) {
  const router = useRouter()

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  return (
    <>
      <aside className={`fixed top-0 left-0 z-50 flex h-screen w-[min(18rem,88vw)] flex-col border-r-4 border-black bg-white transition-transform duration-300 md:w-72 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b-4 border-black bg-[#F0FDF4] flex-shrink-0">
          <div className="text-2xl font-heading font-black tracking-wider">
            <span className="bg-[#BBF7D0] text-[#065F46] px-3 py-1 border-4 border-[#86EFAC]  rotate-[-1.5deg] inline-block shadow-[4px_4px_0_#111111]">
              WARDEN
            </span>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden p-1.5 border-4 border-[#FCA5A5] bg-[#FEF2F2] text-rose-500  transition-all" style={{ boxShadow: '2px 2px 0 #111111' }}>
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-5">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setIsOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3  font-heading font-black text-left border-4 border-black transition-all hover:-translate-y-0.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#D1FAE5] text-[#065F46] shadow-[4px_4px_0_#111111]'
                    : 'bg-white text-gray-700 hover:bg-[#F0FDF4] hover:shadow-[4px_4px_0_#111111]'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-[#059669]' : 'text-gray-400'} />
                <span className="text-sm">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="mt-2 flex flex-col gap-4 border-t-4 border-black bg-[#F0FDF4] px-4 py-5">
          <div className="border-4 border-black p-3  bg-white shadow-[4px_4px_0_#111111] flex items-center gap-3">
            <div className="w-10 h-10  bg-[#D1FAE5] border-2 border-[#86EFAC] flex items-center justify-center text-[#065F46] font-heading font-black text-lg">W</div>
            <div>
              <div className="text-sm font-heading font-black text-black">Warden</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2  bg-emerald-400 inline-block animate-pulse" />
                <span className="text-xs font-bold text-gray-500">On Duty</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border-4 border-black  bg-white hover:bg-[#FEF2F2] text-black font-heading font-black shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}
