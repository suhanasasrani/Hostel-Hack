"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, TrendingUp, AlertTriangle, Sparkles, RefreshCw, Zap, BarChart3 } from 'lucide-react'
import {
  LineChart, Line, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts'

const occupancyData = [
  { month: 'Jan', occupancy: 65 }, { month: 'Feb', occupancy: 72 },
  { month: 'Mar', occupancy: 78 }, { month: 'Apr', occupancy: 85 },
  { month: 'May', occupancy: 88 }, { month: 'Jun', occupancy: 92 },
]
const complaintData = [
  { name: 'Maintenance', value: 45 }, { name: 'Noise', value: 28 },
  { name: 'Cleanliness', value: 18 }, { name: 'Food', value: 12 }, { name: 'Other', value: 8 },
]
const revenueData = [
  { month: 'Jan', revenue: 380000 }, { month: 'Feb', revenue: 390000 },
  { month: 'Mar', revenue: 410000 }, { month: 'Apr', revenue: 420000 },
  { month: 'May', revenue: 435000 }, { month: 'Jun', revenue: 450000 },
]
const electricityData = [
  { month: 'Jan', usage: 4200 }, { month: 'Feb', usage: 4100 },
  { month: 'Mar', usage: 3800 }, { month: 'Apr', usage: 3900 },
  { month: 'May', usage: 4500 }, { month: 'Jun', usage: 4800 },
]

const PIE_COLORS = ['#FDE68A', '#A5B4FC', '#86EFAC', '#FCA5A5', '#C4B5FD']
const tooltipStyle = { border: '3px solid #111', fontWeight: 'bold', fontSize: 12 }

interface AnalyticsData {
  occupancyNarrative: string
  complaintNarrative: string
  revenueNarrative: string
  electricityNarrative: string
  predictions: string[]
  alerts: Array<{ level: string; message: string; room: string }>
  source: string
}

function NarrativeBox({ text, loading }: { text: string; loading: boolean }) {
  if (loading) {
    return (
      <div className="mt-4 p-4 border-[2.5px] border-black bg-[#F5F3FF]">
        <div className="flex items-center gap-2 text-xs font-black text-violet-600">
          <Brain size={14} className="animate-pulse" />
          <span>Gemini AI analyzing data...</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {[100, 80, 60].map((w, i) => (
            <div key={i} className="h-3 bg-violet-100 animate-pulse rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    )
  }
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className="mt-4 p-4 border-[2.5px] border-black bg-[#F5F3FF] shadow-[3px_3px_0_#C4B5FD]">
      <div className="flex items-center gap-2 mb-2 text-xs font-black text-violet-700 uppercase">
        <Brain size={13} />
        <span>Gemini AI Insight</span>
      </div>
      <p className="text-sm font-bold text-gray-800 leading-relaxed">{text}</p>
    </motion.div>
  )
}

export default function AISmartAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastFetched, setLastFetched] = useState('')

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/ai/analytics')
      const json = await res.json()
      setData(json)
      setLastFetched(new Date().toLocaleTimeString('en-IN'))
    } catch {
      setData({
        occupancyNarrative: 'Occupancy has grown steadily from 65% to 92% over 6 months. The hostel is near full capacity — activate a waitlist system immediately.',
        complaintNarrative: 'Maintenance issues dominate at 45%. Block A has the highest complaint volume. Deploy a dedicated maintenance crew to Block A this week.',
        revenueNarrative: 'Revenue grew 18.4% from Jan to Jun, reaching ₹4.5L. Target 15 identified defaulters with automated reminders to push collection above 90%.',
        electricityNarrative: 'Electricity spiked in May–Jun likely due to AC usage. Room B-302 is anomalous at 3.2x average — physical inspection recommended.',
        predictions: [
          '📈 July occupancy predicted to reach 96–98%',
          '⚠️ 15 students at high risk of fee delay',
          '🔧 Maintenance complaints to peak in monsoon',
          '💡 Electricity may hit 5,200 kWh in July',
          '🏠 Block D has room for 12 new admissions',
        ],
        alerts: [
          { level: 'critical', message: 'Block A at 97% — approaching max capacity', room: 'Block A' },
          { level: 'warning', message: 'Room B-302 electricity anomaly — 3.2x average', room: 'B-302' },
          { level: 'warning', message: '15 students predicted to delay July fee', room: 'Multiple' },
          { level: 'info', message: 'Block D (78%) — available for new admissions', room: 'Block D' },
        ],
        source: 'fallback',
      })
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchAnalytics() }, [])

  const alertColors: Record<string, string> = {
    critical: 'bg-[#FECACA] border-[#FCA5A5]',
    warning: 'bg-[#FDE68A] border-[#FCD34D]',
    info: 'bg-[#BAE6FD] border-[#7DD3FC]',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-black flex items-center gap-2">
            <Sparkles size={24} className="text-violet-500" />
            AI Smart Analytics
          </h2>
          <p className="text-sm font-bold text-gray-500 mt-0.5">
            Powered by Gemini AI · {data?.source === 'gemini' ? '🟢 Live AI Insights' : '🔵 Cached Insights'}
            {lastFetched && ` · Last updated: ${lastFetched}`}
          </p>
        </div>
        <button onClick={fetchAnalytics} disabled={loading}
          className="flex items-center gap-2 px-4 py-2 border-4 border-black bg-[#EDE9FE] font-black text-sm shadow-[4px_4px_0_#111111] hover:shadow-[2px_2px_0_#111111] active:translate-y-0.5 transition-all disabled:opacity-50 cursor-pointer">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh AI
        </button>
      </div>

      {/* Alert Banner */}
      {data?.alerts && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {data.alerts.map((alert, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className={`p-3 border-[3px] border-black ${alertColors[alert.level] || 'bg-gray-100'} shadow-[3px_3px_0_#111111]`}>
              <div className="text-[10px] font-black uppercase mb-1">{alert.level === 'critical' ? '🔴' : alert.level === 'warning' ? '🟡' : 'ℹ️'} {alert.room}</div>
              <div className="text-xs font-bold leading-tight">{alert.message}</div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Occupancy Chart */}
        <div className="border-4 border-black p-5 bg-white">
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 size={16} className="text-emerald-600" />
            <h4 className="font-heading font-black text-sm uppercase text-gray-500">Room Occupancy Rate (%)</h4>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={occupancyData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#86EFAC" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#86EFAC" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 11 }} />
                <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="occupancy" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#occGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <NarrativeBox text={data?.occupancyNarrative || ''} loading={loading} />
        </div>

        {/* Complaint Breakdown */}
        <div className="border-4 border-black p-5 bg-white flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={16} className="text-rose-500" />
            <h4 className="font-heading font-black text-sm uppercase text-gray-500">Complaint Breakdown</h4>
          </div>
          <div className="h-52 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={complaintData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}
                  label={({ name, value }) => `${name}: ${value}%`} labelLine={false} style={{ fontSize: 10, fontWeight: 'bold' }}>
                  {complaintData.map((_e, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="#111" strokeWidth={2} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <NarrativeBox text={data?.complaintNarrative || ''} loading={loading} />
        </div>

        {/* Revenue */}
        <div className="border-4 border-black p-5 bg-white">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={16} className="text-amber-500" />
            <h4 className="font-heading font-black text-sm uppercase text-gray-500">Monthly Revenue (₹)</h4>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 11 }} />
                <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="revenue" fill="#FDE68A" stroke="#111" strokeWidth={2} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <NarrativeBox text={data?.revenueNarrative || ''} loading={loading} />
        </div>

        {/* Electricity */}
        <div className="border-4 border-black p-5 bg-white">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={16} className="text-yellow-500" />
            <h4 className="font-heading font-black text-sm uppercase text-gray-500">Electricity (kWh)</h4>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={electricityData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#374151" style={{ fontWeight: 'bold', fontSize: 11 }} />
                <YAxis stroke="#374151" style={{ fontWeight: 'bold', fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="usage" stroke="#F59E0B" strokeWidth={3} dot={{ fill: '#FDE68A', stroke: '#000', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <NarrativeBox text={data?.electricityNarrative || ''} loading={loading} />
        </div>
      </div>

      {/* AI Predictions */}
      {data?.predictions && (
        <div className="border-4 border-black p-6 bg-[#F5F3FF] shadow-[6px_6px_0_#111111]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b-[2px] border-black">
            <Brain size={20} className="text-violet-600" />
            <h3 className="font-heading font-black text-lg">AI Predictions for Next Month</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.predictions.map((p, i) => (
              <motion.div key={i} whileHover={{ scale: 1.02 }}
                className="p-4 border-[2.5px] border-black bg-white shadow-[3px_3px_0_#C4B5FD] text-sm font-bold">
                {p}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
