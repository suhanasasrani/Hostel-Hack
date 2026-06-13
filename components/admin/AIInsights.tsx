"use client"

import { motion } from 'framer-motion'
import { Sparkles, Activity, AlertCircle, TrendingUp, Info } from 'lucide-react'

export default function AIInsights() {
  const insights = [
    { text: 'Room B-302 has unusually high electricity consumption.', bg: '#FFFBEB', border: '#FDE68A', textColor: 'text-amber-700',   icon: <AlertCircle size={18} className="text-amber-400"  /> },
    { text: '15 students may delay fee payments.',                    bg: '#FFF1F2', border: '#FCA5A5', textColor: 'text-rose-700',    icon: <Info        size={18} className="text-rose-400"   /> },
    { text: 'Mess attendance increased by 12% this week.',           bg: '#F0FDF4', border: '#86EFAC', textColor: 'text-emerald-700', icon: <TrendingUp  size={18} className="text-emerald-400"/> },
    { text: 'Block A generated most complaints.',                     bg: '#F5F3FF', border: '#C4B5FD', textColor: 'text-violet-700',  icon: <Activity    size={18} className="text-violet-400" /> },
  ]

  return (
    <div className="neo-card p-6  bg-white border-[4px] border-black">
      <div className="flex items-center gap-2 mb-4 border-b-[2.5px] border-black pb-2 text-black">
        <Sparkles size={20} className="text-[#FF9F1C] fill-[#FF9F1C]" />
        <h3 className="font-heading font-black text-lg">AI Hostel Insights</h3>
      </div>
      <div className="flex flex-col gap-4">
        {insights.map((ins, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02, rotate: i % 2 === 0 ? 0.4 : -0.4 }}
            className="flex cursor-default items-start gap-3 border-[2.5px] p-4 font-bold"
            style={{
              backgroundColor: ins.bg,
              borderColor: ins.border,
              boxShadow: `3px 3px 0px 0px ${ins.border}`,
            }}
          >
            <div
              className="p-1.5  flex-shrink-0 border-2 bg-white"
              style={{ borderColor: ins.border }}
            >
              {ins.icon}
            </div>
            <p className={`text-sm font-black leading-tight pt-0.5 ${ins.textColor}`}>
              {ins.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
