'use client'

import { motion } from 'framer-motion'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  LogOut,
  MessageCircle,
  Eye,
  BarChart3,
  DollarSign,
  Calendar,
  AlertCircle,
  Home,
  Utensils,
  Megaphone,
  MessageSquare,
  Zap,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react'
import { clearSession } from '@/lib/logout'

const roleMenus = {
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/admin' },
    { icon: Users, label: 'Students', href: '/dashboard/admin' },
    { icon: FileText, label: 'Reports', href: '/dashboard/admin' },
    { icon: Settings, label: 'Settings', href: '/dashboard/admin' },
  ],
  student: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/student' },
    { icon: DollarSign, label: 'Fees', href: '/dashboard/student/fees' },
    { icon: MessageCircle, label: 'Complaints', href: '/dashboard/student/complaints' },
    { icon: Settings, label: 'Profile', href: '/dashboard/student/profile' },
  ],
  warden: [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/warden' },
    { icon: Users, label: 'Occupancy', href: '/dashboard/warden' },
    { icon: FileText, label: 'Complaints', href: '/dashboard/warden' },
    { icon: Settings, label: 'Settings', href: '/dashboard/warden' },
  ],
  parent: [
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
  ],
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [authReady, setAuthReady] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    const role = localStorage.getItem('userRole')
    const email = localStorage.getItem('userEmail')
    if (!role) {
      router.replace('/login')
      return
    }
    setUserRole(role)
    setUserEmail(email)
    setAuthReady(true)
  }, [router])

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm font-bold text-gray-500">Loading…</p>
      </div>
    )
  }

  if (!userRole) return null

  if (userRole === 'admin' || userRole === 'warden' || userRole === 'student') {
    return <div className="min-h-screen bg-background">{children}</div>
  }

  const menuItems = roleMenus[userRole as keyof typeof roleMenus] || []

  const navigate = (href: string) => {
    router.push(href)
    setShowMenu(false)
    setMobileNavOpen(false)
  }

  return (
    <div className="flex h-screen min-w-0 flex-col bg-background">
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 border-b bg-white neo-border"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-4">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="neo-border bg-white p-2 hover:bg-gray-50 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="cursor-pointer truncate text-xl font-heading font-black text-gray-900 md:text-2xl"
              onClick={() => router.push(`/dashboard/${userRole}`)}
            >
              HOSTELOS
            </motion.div>
          </div>

          <nav className="ml-4 hidden flex-1 items-center gap-1 lg:flex">
            {menuItems.slice(0, 6).map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <motion.button
                  key={item.label}
                  onClick={() => navigate(item.href)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-3 py-2 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gray-900 text-white neo-border'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline">{item.label}</span>
                </motion.button>
              )
            })}

            {menuItems.length > 6 && (
              <div className="relative">
                <motion.button
                  onClick={() => setShowMenu(!showMenu)}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-100"
                >
                  <span>More</span>
                  <ChevronDown size={14} />
                </motion.button>

                {showMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full right-0 z-50 mt-2 min-w-max bg-white neo-border"
                  >
                    {menuItems.slice(6).map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      return (
                        <motion.button
                          key={item.label}
                          onClick={() => navigate(item.href)}
                          whileHover={{ scale: 1.02 }}
                          className={`flex w-full items-center gap-3 border-t px-4 py-2 text-sm font-bold transition-all first:border-t-0 neo-border ${
                            isActive
                              ? 'bg-gray-100 text-gray-900'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <Icon size={16} />
                          <span>{item.label}</span>
                        </motion.button>
                      )
                    })}
                  </motion.div>
                )}
              </div>
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-4">
            <div className="hidden max-w-[140px] truncate text-sm font-bold text-gray-700 sm:block md:max-w-none">
              {userEmail}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="neo-button-primary flex items-center gap-2 px-3 py-2 text-sm font-bold md:px-4"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-72 max-w-[85vw] flex-col bg-white transition-transform duration-300 lg:hidden neo-border border-r ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b p-4 neo-border">
          <span className="text-lg font-heading font-black">Menu</span>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="neo-border p-1.5"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.href)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-bold transition-all neo-border ${
                  isActive
                    ? 'bg-yellow-300 text-black neo-shadow'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
        <div className="border-t p-4 neo-border">
          <button
            type="button"
            onClick={handleLogout}
            className="neo-button-outline flex w-full items-center justify-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto bg-background p-4 md:p-6 lg:p-8">
        {children}
      </main>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full neo-button-primary shadow-2xl md:bottom-8 md:right-8 md:h-16 md:w-16"
      >
        <MessageCircle size={22} />
      </motion.button>
    </div>
  )
}
