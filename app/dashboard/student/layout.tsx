'use client'

import { useState } from 'react'
import StudentSidebar from '@/components/StudentSidebar'
import { motion } from 'framer-motion'
import { Bell, Menu, User } from 'lucide-react'

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen min-w-0 bg-background">
      <StudentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="min-w-0 flex-1 overflow-auto md:ml-64">
        <nav className="sticky top-0 z-30 flex items-center justify-between border-b bg-white px-4 py-3 neo-border md:px-8 md:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="neo-border bg-white p-2 hover:bg-gray-50 neo-shadow md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div className="truncate font-heading text-base font-black md:text-lg">HostelOS Student Portal</div>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <button type="button" className="neo-border bg-white p-2 hover:bg-gray-50 neo-shadow">
              <Bell size={20} />
            </button>
            <button type="button" className="neo-border bg-white p-2 hover:bg-gray-50 neo-shadow">
              <User size={20} />
            </button>
          </div>
        </nav>

        <div className="p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
