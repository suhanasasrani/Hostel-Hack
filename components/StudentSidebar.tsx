'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Home,
  DollarSign,
  AlertCircle,
  Calendar,
  Users,
  UtensilsCrossed,
  QrCode,
  User,
  LogOut,
  X,
} from 'lucide-react'
import { clearSession } from '@/lib/logout'

interface StudentSidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function StudentSidebar({ isOpen, setIsOpen }: StudentSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/student' },
    { icon: Home, label: 'My Room', href: '/dashboard/student/room' },
    { icon: DollarSign, label: 'Fees & Bills', href: '/dashboard/student/fees' },
    { icon: AlertCircle, label: 'Complaints', href: '/dashboard/student/complaints' },
    { icon: Calendar, label: 'Leave Requests', href: '/dashboard/student/leave' },
    { icon: Users, label: 'Visitor Requests', href: '/dashboard/student/visitors' },
    { icon: UtensilsCrossed, label: 'Mess Portal', href: '/dashboard/student/mess' },
    { icon: QrCode, label: 'Digital Gate Pass', href: '/dashboard/student/gate-pass' },
    { icon: User, label: 'Profile', href: '/dashboard/student/profile' },
  ]

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-[min(18rem,88vw)] flex-col bg-white neo-border border-r transition-transform duration-300 md:w-64 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 neo-border border-b md:p-6">
          <h2 className="text-xl font-heading font-black md:text-2xl">HOSTELOS</h2>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="neo-border p-1.5 md:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 md:p-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <motion.div key={index} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className={`mb-2 flex items-center gap-3 px-3 py-2.5 text-sm font-bold transition-all neo-border md:px-4 md:py-3 ${
                    isActive
                      ? 'bg-yellow-300 text-black neo-shadow'
                      : 'bg-white text-black hover:bg-gray-50 neo-shadow'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              </motion.div>
            )
          })}
        </nav>

        <div className="p-3 neo-border border-t md:p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="neo-button-outline flex w-full items-center justify-center gap-2 text-sm md:text-base"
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
