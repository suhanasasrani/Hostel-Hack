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
} from 'lucide-react'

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
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    const role = localStorage.getItem('userRole')
    const email = localStorage.getItem('userEmail')
    if (!role) {
      router.push('/login')
      return
    }
    setUserRole(role)
    setUserEmail(email)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
    router.push('/login')
  }

  if (!userRole) return null

  // Admin and warden have their own built-in Sidebar + Topbar  pass through directly
  if (userRole === 'admin' || userRole === 'warden') {
    return <div className="min-h-screen bg-background">{children}</div>
  }

  const menuItems = roleMenus[userRole as keyof typeof roleMenus] || []

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Top Navigation Bar */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="neo-border border-b bg-white sticky top-0 z-50"
      >
        <div className="px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2 cursor-pointer" onClick={() => router.push(`/dashboard/${userRole}`)}>
            <div className="text-2xl font-heading font-black text-gray-900">HOSTELOS</div>
          </motion.div>

          {/* Center Navigation - Horizontal Menu */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 ml-12">
            {menuItems.slice(0, 6).map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <motion.button
                  key={item.label}
                  onClick={() => router.push(item.href)}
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
            
            {/* More Menu Dropdown */}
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
                    className="absolute top-full right-0 mt-2 bg-white neo-border z-50 min-w-max"
                  >
                    {menuItems.slice(6).map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      return (
                        <motion.button
                          key={item.label}
                          onClick={() => {
                            router.push(item.href)
                            setShowMenu(false)
                          }}
                          whileHover={{ scale: 1.02 }}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-bold neo-border border-t first:border-t-0 transition-all ${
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

          {/* Right Side - User & Logout */}
          <div className="flex items-center gap-4">
            <div className="text-sm font-bold text-gray-700 hidden sm:block">
              {userEmail}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="neo-button-primary flex items-center gap-2 px-4 py-2 text-sm font-bold"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-background p-6 md:p-8">
        {children}
      </main>

      {/* Floating HostelBot Assistant */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 neo-button-primary rounded-full w-16 h-16 flex items-center justify-center z-40 shadow-2xl"
      >
        <MessageCircle size={24} />
      </motion.button>
    </div>
  )
}
