'use client'

import StudentSidebar from '@/components/StudentSidebar'
import { motion } from 'framer-motion'
import { Bell, User } from 'lucide-react'

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex bg-background min-h-screen">
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Navigation */}
        <nav className="sticky top-0 z-40 bg-white neo-border border-b flex items-center justify-between px-8 py-4">
          <div></div>
          <div className="flex items-center gap-6">
            <button className="neo-border p-2 bg-white hover:bg-gray-50 neo-shadow">
              <Bell size={20} />
            </button>
            <button className="neo-border p-2 bg-white hover:bg-gray-50 neo-shadow">
              <User size={20} />
            </button>
          </div>
        </nav>

        {/* Page Content */}
        <div className="p-8">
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
