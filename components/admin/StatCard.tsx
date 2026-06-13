"use client"

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  color: string
  icon: ReactNode
  bgColor?: string
}

export default function StatCard({ title, value, color, icon, bgColor }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02, rotate: 0.4 }}
      whileTap={{ scale: 0.97 }}
      className="flex min-w-0 cursor-default flex-col gap-3 overflow-hidden border-4 border-black bg-white p-5"
      style={{
        boxShadow: `6px 6px 0px 0px #111111`,
      }}
    >
      <p className="text-xs font-black uppercase leading-tight tracking-wide text-gray-500">
        {title}
      </p>

      <div className="flex items-end justify-between gap-3">
        <p className="min-w-0 flex-1 break-words font-heading text-2xl font-black leading-none text-black">
          {value}
        </p>
        <div
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center border-2 border-black"
          style={{ backgroundColor: bgColor || color + '22' }}
        >
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
    </motion.div>
  )
}
