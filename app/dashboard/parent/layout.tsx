'use client'

import { useState } from 'react'
import ParentSidebar from '@/components/ParentSidebar'
import { motion } from 'framer-motion'
import { Bell, Menu, User } from 'lucide-react'

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen min-w-0 bg-background">
      <ParentSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="min-w-0 flex-1 overflow-auto md:ml-72">
        <nav className="sticky top-0 z-30 flex items-center justify-between border-b-4 border-black bg-white px-4 py-3 md:px-8 md:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="border-4 border-black bg-white p-2 shadow-[2px_2px_0_#111111] hover:bg-gray-50 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div className="truncate font-heading text-base font-black text-[#6D28D9] md:text-lg">
              HostelOS Parent Portal
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <button type="button" className="border-4 border-black bg-white p-2 shadow-[2px_2px_0_#111111] hover:bg-gray-50">
              <Bell size={20} />
            </button>
            <button type="button" className="border-4 border-black bg-white p-2 shadow-[2px_2px_0_#111111] hover:bg-gray-50">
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
