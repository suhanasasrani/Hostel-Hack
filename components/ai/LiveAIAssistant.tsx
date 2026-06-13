"use client"

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, Sparkles, TrendingUp, AlertTriangle, Wrench, Home, User, Wifi, WifiOff, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'

type Message = { role: 'user' | 'bot'; text: string; time: string }

const QUICK_PROMPTS = [
  "Which block has the most complaints?",
  "Predict next month's occupancy trend",
  "Summarize today's hostel health status",
  "Which students are likely to default on fees?",
  "Identify rooms at risk of maintenance issues",
  "Who are the overdue gate pass students?",
]

const AI_INSIGHTS = [
  { title: 'Complaint Trend', value: '↑ 23% this week', detail: 'Block A: 40% of all complaints', color: '#FECACA', shadow: '#FCA5A5', icon: <TrendingUp size={18} className="text-rose-600" /> },
  { title: 'Risk Alert', value: '2 overdue exits', detail: 'Karan M. past expected return', color: '#FDE68A', shadow: '#FCD34D', icon: <AlertTriangle size={18} className="text-amber-600" /> },
  { title: 'Maintenance AI', value: '5 rooms flagged', detail: 'Water issues predicted in Block B', color: '#BAE6FD', shadow: '#7DD3FC', icon: <Wrench size={18} className="text-sky-600" /> },
  { title: 'Occupancy', value: '97% occupied', detail: '13 beds available across blocks', color: '#BBF7D0', shadow: '#86EFAC', icon: <Home size={18} className="text-emerald-600" /> },
]

export default function LiveAIAssistant() {
  const [messages, setMessages] = useState<Message[]>([{
    role: 'bot',
    text: "Hello, Warden! 👋 I'm HostelBot AI, powered by Google Gemini.\n\nI have real-time access to your hostel data — students, complaints, occupancy, gate logs, and more. Ask me anything!",
    time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    const userMsg: Message = { role: 'user', text: text.trim(), time: now }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg].map(m => ({ role: m.role, text: m.text })) }),
      })
      const data = await res.json()
      const replyTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      setMessages(prev => [...prev, { role: 'bot', text: data.reply, time: replyTime }])
      setIsOnline(true)
    } catch {
      setIsOnline(false)
      setMessages(prev => [...prev, { role: 'bot', text: "⚠️ Network error. Please try again.", time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }])
    } finally { setLoading(false) }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {AI_INSIGHTS.map((ins) => (
          <motion.div key={ins.title} whileHover={{ scale: 1.02 }}
            className="border-[3.5px] border-black p-4"
            style={{ backgroundColor: ins.color, boxShadow: `4px 4px 0 ${ins.shadow}` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase text-black/50">{ins.title}</span>
              {ins.icon}
            </div>
            <div className="text-lg font-heading font-black">{ins.value}</div>
            <div className="text-[11px] font-bold text-black/60 mt-1">{ins.detail}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 border-4 border-black bg-white overflow-hidden flex flex-col" style={{ height: 540 }}>
          {/* Header */}
          <div className="p-4 border-b-4 border-black bg-[#D1FAE5] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#065F46] border-2 border-black flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-black flex items-center gap-2">
                  HostelBot AI
                  <span className="text-[10px] font-black px-1.5 py-0.5 bg-[#BBF7D0] border border-[#86EFAC] text-emerald-700">GEMINI</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  {isOnline ? <Wifi size={11} /> : <WifiOff size={11} className="text-rose-500" />}
                  {isOnline ? 'Connected to Gemini 1.5 Flash' : 'Connection lost'}
                </div>
              </div>
            </div>
            <button onClick={() => setMessages([{ role: 'bot', text: "Chat cleared! I'm ready to help.", time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }])}
              className="p-2 border-2 border-black bg-white hover:bg-gray-50 transition-all" title="Clear chat">
              <RefreshCw size={14} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'bot' && (
                  <div className="w-8 h-8 bg-[#065F46] border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot size={14} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] p-4 border-[2.5px] border-black text-sm font-bold leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'bot' ? 'bg-[#F0FDF4] shadow-[4px_4px_0_#111111]' : 'bg-[#D1FAE5] shadow-[4px_4px_0_#059669]'
                }`}>
                  {msg.text}
                  <div className="text-[10px] font-bold text-black/40 mt-2 text-right">{msg.time}</div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 bg-[#059669] border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User size={14} className="text-white" />
                  </div>
                )}
              </motion.div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-[#065F46] border-2 border-black flex items-center justify-center">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="p-4 border-[2.5px] border-black bg-[#F0FDF4] shadow-[4px_4px_0_#111111]">
                  <div className="flex gap-1.5 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="w-2 h-2 bg-emerald-500 rounded-full block"
                        animate={{ y: [0, -5, 0] }} transition={{ duration: 0.45, repeat: Infinity, delay: i * 0.12 }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t-4 border-black bg-white flex gap-3">
            <input value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Ask HostelBot AI anything..."
              className="flex-1 px-4 py-2.5 border-[2.5px] border-black font-bold text-sm focus:outline-none focus:bg-[#F0FDF4]"
              disabled={loading} />
            <button onClick={() => sendMessage(input)} disabled={loading || !input.trim()}
              className="p-2.5 border-4 border-black bg-[#BBF7D0] hover:bg-[#D1FAE5] shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all disabled:opacity-50 cursor-pointer">
              <Send size={18} />
            </button>
          </div>
        </div>

        {/* Prompts */}
        <div className="neo-card p-5 bg-white space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b-[2px] border-black">
            <Sparkles size={18} className="text-violet-500" />
            <h4 className="font-heading font-black">Quick Prompts</h4>
          </div>
          <div className="space-y-2.5">
            {QUICK_PROMPTS.map((p) => (
              <motion.button key={p} whileHover={{ x: 3 }} onClick={() => sendMessage(p)}
                className="w-full text-left px-4 py-3 border-[2.5px] border-black bg-[#F5F3FF] hover:bg-[#EDE9FE] text-xs font-bold text-black shadow-[2px_2px_0_#111111] hover:shadow-[4px_4px_0_#111111] transition-all cursor-pointer">
                {p}
              </motion.button>
            ))}
          </div>
          <div className="pt-3 border-t-[2px] border-black space-y-2">
            <div className="text-xs font-black uppercase text-gray-500 mb-2">System Status</div>
            {[
              { label: 'AI Model', val: 'Gemini 1.5 Flash' },
              { label: 'Status', val: isOnline ? '🟢 Live' : '🔴 Offline' },
              { label: 'Data Points', val: '4,821' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between text-xs font-bold">
                <span className="text-gray-500">{item.label}</span>
                <span className="text-black">{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
