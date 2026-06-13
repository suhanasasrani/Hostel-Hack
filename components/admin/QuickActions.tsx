"use client"

import { motion } from 'framer-motion'
import { UserPlus, Key, Receipt, AlertCircle, FileSpreadsheet, PlusCircle } from 'lucide-react'

interface QuickActionsProps {
  onActionClick: (action: string) => void
}

export default function QuickActions({ onActionClick }: QuickActionsProps) {
  const actions = [
    { label: 'Add Student',   actionId: 'add_student',    color: '#EDE9FE', border: '#C4B5FD', icon: <UserPlus size={18} className="text-violet-500" />  },
    { label: 'Allocate Room', actionId: 'allocate_room',  color: '#DCFCE7', border: '#86EFAC', icon: <Key     size={18} className="text-emerald-500" /> },
    { label: 'Generate Fee',  actionId: 'generate_fee',   color: '#FFFBEB', border: '#FDE68A', icon: <Receipt size={18} className="text-amber-500"   /> },
    { label: 'Create Notice', actionId: 'create_notice',  color: '#FFF1F2', border: '#FCA5A5', icon: <AlertCircle size={18} className="text-rose-400" /> },
    { label: 'Export Report', actionId: 'export_report',  color: '#F5F3FF', border: '#DDD6FE', icon: <FileSpreadsheet size={18} className="text-violet-400" /> },
  ]

  return (
    <div className="neo-card p-6  bg-white border-[4px] border-black">
      <div className="flex items-center gap-2 mb-4 border-b-[2.5px] border-black pb-2 text-black">
        <PlusCircle size={20} className="text-[#86EFAC]" />
        <h3 className="font-heading font-black text-lg">Quick Actions Panel</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 xl:grid-cols-1 gap-3">
        {actions.map((act) => (
          <motion.button
            key={act.actionId}
            onClick={() => onActionClick(act.actionId)}
            whileHover={{ scale: 1.04, rotate: 0.5 }}
            whileTap={{ scale: 0.97 }}
            className="w-full flex items-center gap-3 px-4 py-3  border-4 font-heading font-black cursor-pointer transition-all text-black"
            style={{
              backgroundColor: act.color,
              borderColor: act.border,
              boxShadow: `3px 3px 0px 0px ${act.border}`,
            }}
          >
            <div
              className="p-1.5  flex-shrink-0 border-2 bg-white"
              style={{ borderColor: act.border }}
            >
              {act.icon}
            </div>
            <span className="text-sm">{act.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
