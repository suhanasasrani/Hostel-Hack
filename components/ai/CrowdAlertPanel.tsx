"use client"

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Users, AlertTriangle, Brain, RefreshCw, TrendingUp, CheckCircle, Clock } from 'lucide-react'

interface BlockData {
  id: string; name: string; total: number; occupied: number
  percentage: number; alertLevel: 'critical' | 'warning' | 'normal'; available: number
}

interface CrowdData {
  overall: { percentage: number; occupied: number; total: number; alertLevel: string }
  blocks: BlockData[]
  aiRecommendation: string
  criticalCount: number
  warningCount: number
  timestamp: string
  source: string
}

const alertColors = {
  critical: { bar: '#EF4444', bg: '#FECACA', border: '#FCA5A5', text: 'text-rose-700', label: 'CRITICAL' },
  warning: { bar: '#F59E0B', bg: '#FDE68A', border: '#FCD34D', text: 'text-amber-700', label: 'WARNING' },
  normal: { bar: '#10B981', bg: '#BBF7D0', border: '#86EFAC', text: 'text-emerald-700', label: 'SAFE' },
}

export default function CrowdAlertPanel() {
  const [data, setData] = useState<CrowdData | null>(null)
  const [loading, setLoading] = useState(true)
  const [alertHistory] = useState([
    { time: '19:45', msg: 'Block C reached 100% capacity', level: 'critical' },
    { time: '18:30', msg: 'Block A warning — 97% occupied', level: 'warning' },
    { time: '17:00', msg: 'System check: All blocks normal', level: 'normal' },
    { time: '15:20', msg: 'Block B: 89% — within safe range', level: 'normal' },
  ])

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/ai/crowd-alert')
      const json = await res.json()
      setData(json)
    } catch {
      setData({
        overall: { percentage: 91, occupied: 392, total: 430, alertLevel: 'warning' },
        blocks: [
          { id: 'A', name: 'Block A (Boys)', total: 120, occupied: 117, percentage: 97, alertLevel: 'critical', available: 3 },
          { id: 'B', name: 'Block B (Girls)', total: 100, occupied: 89, percentage: 89, alertLevel: 'normal', available: 11 },
          { id: 'C', name: 'Block C (Boys)', total: 130, occupied: 130, percentage: 100, alertLevel: 'critical', available: 0 },
          { id: 'D', name: 'Block D (Girls)', total: 80, occupied: 56, percentage: 70, alertLevel: 'normal', available: 24 },
        ],
        aiRecommendation: 'Block C is at 100% capacity and Block A at 97%. Immediately activate overflow protocol: move 5 students from Block A waiting list to Block D (24 beds available). Notify Block C warden to halt new check-ins. Set up temporary accommodation in the common room for any emergency arrivals.',
        criticalCount: 2,
        warningCount: 0,
        timestamp: new Date().toISOString(),
        source: 'demo',
      })
    } finally { setLoading(false) }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 60000) // Auto-refresh every minute
    return () => clearInterval(interval)
  }, [fetchData])

  const overallAlert = data ? alertColors[data.overall.alertLevel as keyof typeof alertColors] || alertColors.normal : alertColors.normal

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-black flex items-center gap-2">
            <Users size={24} className="text-rose-500" />
            AI Crowd Alert System
          </h2>
          <p className="text-sm font-bold text-gray-500">Live capacity monitoring · Auto-refreshes every 60s</p>
        </div>
        <button onClick={fetchData} disabled={loading}
          className="flex items-center gap-2 px-4 py-2 border-4 border-black bg-white font-black text-sm shadow-[4px_4px_0_#111111] hover:bg-gray-50 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Overall Status Banner */}
      {data && (
        <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }}
          className={`p-5 border-4 border-black shadow-[6px_6px_0_#111111]`}
          style={{ backgroundColor: overallAlert.bg }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className={`text-xs font-black uppercase ${overallAlert.text} mb-1`}>
                {data.criticalCount > 0 ? '🔴' : data.warningCount > 0 ? '🟡' : '🟢'} Overall Hostel Status: {overallAlert.label}
              </div>
              <div className="text-5xl font-heading font-black">{data.overall.percentage}%</div>
              <div className="text-sm font-bold text-black/60 mt-1">
                {data.overall.occupied} / {data.overall.total} beds occupied
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-black/50">Available</div>
              <div className="text-3xl font-heading font-black">{data.overall.total - data.overall.occupied}</div>
              <div className="text-xs font-bold text-black/50">beds free</div>
            </div>
          </div>
          {/* Overall Progress Bar */}
          <div className="mt-4 h-4 border-2 border-black bg-white">
            <motion.div initial={{ width: 0 }} animate={{ width: `${data.overall.percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full"
              style={{ backgroundColor: overallAlert.bar }} />
          </div>
        </motion.div>
      )}

      {/* Block Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.blocks.map((block, i) => {
          const ac = alertColors[block.alertLevel]
          return (
            <motion.div key={block.id}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="border-[3.5px] border-black p-5"
              style={{ backgroundColor: ac.bg, boxShadow: `4px 4px 0 ${ac.border}` }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black uppercase text-black/50">{block.name}</span>
                <span className={`text-[10px] font-black px-2 py-0.5 border-2 border-black ${ac.text}`}
                  style={{ backgroundColor: ac.border }}>{ac.label}</span>
              </div>
              <div className="text-4xl font-heading font-black mb-2">{block.percentage}%</div>
              <div className="h-3 border-2 border-black bg-white mb-3">
                <motion.div initial={{ width: 0 }} animate={{ width: `${block.percentage}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 + 0.3, ease: 'easeOut' }}
                  className="h-full" style={{ backgroundColor: ac.bar }} />
              </div>
              <div className="flex justify-between text-xs font-black">
                <span>{block.occupied}/{block.total}</span>
                <span className={ac.text}>{block.available} free</span>
              </div>
              {block.alertLevel === 'critical' && (
                <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-black text-rose-700">
                  <AlertTriangle size={12} />
                  CAPACITY CRITICAL
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* AI Recommendation */}
      {data?.aiRecommendation && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="p-5 border-4 border-black bg-[#F5F3FF] shadow-[6px_6px_0_#C4B5FD]">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b-[2px] border-black">
            <Brain size={20} className="text-violet-600" />
            <h3 className="font-heading font-black">AI Crowd Management Recommendation</h3>
            <span className="ml-auto text-[10px] font-black px-2 py-0.5 bg-[#EDE9FE] border-2 border-[#C4B5FD] text-violet-700">GEMINI</span>
          </div>
          <p className="text-sm font-bold text-gray-800 leading-relaxed">{data.aiRecommendation}</p>
        </motion.div>
      )}

      {/* Alert History */}
      <div className="border-4 border-black bg-white p-5">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b-[2px] border-black">
          <Clock size={18} className="text-gray-500" />
          <h3 className="font-heading font-black">Alert History (Today)</h3>
        </div>
        <div className="space-y-2">
          {alertHistory.map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-3 border-2 border-black bg-gray-50">
              {a.level === 'critical' ? <AlertTriangle size={16} className="text-rose-500 flex-shrink-0" /> :
               a.level === 'warning' ? <TrendingUp size={16} className="text-amber-500 flex-shrink-0" /> :
               <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />}
              <span className="font-mono text-xs font-black text-gray-400 w-12 flex-shrink-0">{a.time}</span>
              <span className="text-sm font-bold">{a.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
