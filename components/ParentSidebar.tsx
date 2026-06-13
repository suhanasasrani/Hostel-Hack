'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Eye,
  BarChart3,
  DollarSign,
  Calendar,
  AlertCircle,
  Home,
  Utensils,
  Megaphone,
  MessageSquare,
  LogOut,
  X,
} from 'lucide-react'
import { clearSession } from '@/lib/logout'

interface ParentSidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function ParentSidebar({ isOpen, setIsOpen }: ParentSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/parent' },
    { icon: Eye, label: 'Student Overview', href: '/dashboard/parent/student-overview' },
    { icon: BarChart3, label: 'Attendance', href: '/dashboard/parent/attendance' },
    { icon: DollarSign, label: 'Fees', href: '/dashboard/parent/fees' },
    { icon: Calendar, label: 'Leaves', href: '/dashboard/parent/leaves' },
    { icon: AlertCircle, label: 'Complaints', href: '/dashboard/parent/complaints' },
    { icon: Home, label: 'Visitors', href: '/dashboard/parent/visitors' },
    { icon: Utensils, label: 'Mess', href: '/dashboard/parent/mess' },
    { icon: Megaphone, label: 'Announcements', href: '/dashboard/parent/announcements' },
    { icon: MessageSquare, label: 'Communication', href: '/dashboard/parent/communication' },
  ]

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-[min(18rem,88vw)] flex-col border-r-4 border-black bg-white transition-transform duration-300 md:w-72 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-shrink-0 items-center justify-between border-b-4 border-black bg-[#F3E8FF] px-5 py-4">
          <span className="inline-block rotate-[-1deg] border-4 border-[#C4B5FD] bg-[#EDE9FE] px-3 py-1 font-heading text-xl font-black text-[#6D28D9] shadow-[4px_4px_0_#111111] md:text-2xl">
            PARENT
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="border-4 border-[#FCA5A5] bg-[#FEF2F2] p-1.5 text-rose-500 md:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-5">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <motion.div key={item.href} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className={`flex w-full items-center gap-3 border-4 border-black px-4 py-3 text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#EDE9FE] text-[#6D28D9] shadow-[4px_4px_0_#111111]'
                      : 'bg-white text-gray-800 hover:bg-[#FAF5FF] hover:shadow-[4px_4px_0_#111111]'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            )
          })}
        </nav>

        <div className="mt-2 flex flex-col gap-3 border-t-4 border-black bg-[#F3E8FF] px-4 py-5">
          <div className="flex items-center gap-3 border-4 border-black bg-white p-3 shadow-[4px_4px_0_#111111]">
            <div className="flex h-10 w-10 items-center justify-center border-2 border-[#C4B5FD] bg-[#EDE9FE] font-heading text-lg font-black text-[#6D28D9]">
              RS
            </div>
            <div>
              <p className="font-heading text-sm font-black">Parent Portal</p>
              <p className="text-xs font-bold text-emerald-600">Connected</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 border-4 border-black bg-white py-2.5 font-heading font-black shadow-[4px_4px_0_#111111] transition-all hover:bg-[#FEF2F2]"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}
    </>
  )
}
