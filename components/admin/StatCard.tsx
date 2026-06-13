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
      className="p-5  border-4 border-black bg-white cursor-default flex flex-col gap-3"
      style={{
        boxShadow: `6px 6px 0px 0px #111111`,
      }}
    >
      {/* Top Row: title + icon */}
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-black text-gray-500 uppercase tracking-wide leading-tight">
          {title}
        </p>
        <div
          className="w-9 h-9  border-2 border-black flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: bgColor || color + '22' }}
        >
          <span style={{ color }}>{icon}</span>
        </div>
      </div>

      {/* Value  always on its own row, no overlap risk */}
      <p className="text-2xl font-heading font-black text-black leading-none break-all">
        {value}
      </p>
    </motion.div>
  )
}
