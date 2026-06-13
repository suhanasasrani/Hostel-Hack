'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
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
} from 'lucide-react'

export default function StudentSidebar() {
  const pathname = usePathname()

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

  return (
    <aside className="w-64 bg-white neo-border border-r h-screen flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-6 neo-border border-b">
        <h2 className="text-2xl font-heading font-black">HOSTELOS</h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <motion.div key={index} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 mb-2 neo-border font-bold transition-all ${
                  isActive
                    ? 'bg-yellow-300 text-black neo-shadow'
                    : 'bg-white text-black hover:bg-gray-50 neo-shadow'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 neo-border border-t">
        <button className="neo-button-outline w-full flex items-center justify-center gap-2">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  )
}
