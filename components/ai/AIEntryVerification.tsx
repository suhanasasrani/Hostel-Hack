"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, QrCode, Scan, Lock, Activity } from 'lucide-react'
import QRAuthGate from './QRAuthGate'
import FaceRecognitionGate from './FaceRecognitionGate'

const TABS = [
  { id: 'qr', label: 'QR Authentication', icon: QrCode, color: '#FDE68A', shadow: '#FCD34D' },
  { id: 'face', label: 'Face Recognition', icon: Scan, color: '#EDE9FE', shadow: '#C4B5FD' },
]

export default function AIEntryVerification() {
  const [activeTab, setActiveTab] = useState('qr')

  return (
    <div className="space-y-5">
      {/* Status Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border-[3.5px] border-black p-4 bg-[#BBF7D0] shadow-[4px_4px_0_#86EFAC] flex items-center gap-3">
          <ShieldCheck size={24} className="text-emerald-700" />
          <div>
            <div className="text-xs font-black uppercase text-emerald-700">AI Guard</div>
            <div className="font-heading font-black text-lg">Active 🟢</div>
          </div>
        </div>
        <div className="border-[3.5px] border-black p-4 bg-[#FDE68A] shadow-[4px_4px_0_#FCD34D] flex items-center gap-3">
          <QrCode size={24} className="text-amber-700" />
          <div>
            <div className="text-xs font-black uppercase text-amber-700">QR Scans Today</div>
            <div className="font-heading font-black text-lg">12 verified</div>
          </div>
        </div>
        <div className="border-[3.5px] border-black p-4 bg-[#BAE6FD] shadow-[4px_4px_0_#7DD3FC] flex items-center gap-3">
          <Activity size={24} className="text-sky-700" />
          <div>
            <div className="text-xs font-black uppercase text-sky-700">Face Scans Today</div>
            <div className="font-heading font-black text-lg">8 verified</div>
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-0 border-4 border-black">
        {TABS.map((tab, i) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 font-heading font-black text-sm transition-all cursor-pointer ${
                isActive ? 'bg-[#111111] text-white' : 'bg-white text-black hover:bg-gray-50'
              } ${i < TABS.length - 1 ? 'border-r-4 border-black' : ''}`}>
              <Icon size={16} />
              {tab.label}
              {isActive && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="text-[10px] font-black px-1.5 py-0.5 bg-white text-black rounded-none">
                  ACTIVE
                </motion.span>
              )}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.18 }}>
          {activeTab === 'qr' && <QRAuthGate />}
          {activeTab === 'face' && <FaceRecognitionGate />}
        </motion.div>
      </AnimatePresence>

      {/* Security Note */}
      <div className="flex items-center gap-3 p-4 border-[2.5px] border-black bg-[#111111] text-white">
        <Lock size={18} className="text-yellow-400 flex-shrink-0" />
        <div className="text-xs font-bold">
          <strong className="text-yellow-400">SECURITY PROTOCOL:</strong> QR passes expire automatically. Face recognition data never leaves the device. All entry events are logged for audit. Unauthorized access attempts trigger automatic warden alert.
        </div>
      </div>
    </div>
  )
}
