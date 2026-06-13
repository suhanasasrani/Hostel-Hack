"use client"

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, Sparkles, TrendingUp, AlertTriangle, Wrench, Home, User } from 'lucide-react'

type Message = { role: 'user' | 'bot'; text: string; time: string }

const PROMPTS = [
  "Show all pending complaints.",
  "Which students are currently outside?",
  "Which floor has the most complaints?",
  "Show rooms needing maintenance.",
  "Which students have pending leave?",
  "Who are the visitors today?",
]

const BOT_RESPONSES: Record<string, string> = {
  "Show all pending complaints.":          " **Pending Complaints (14 total):**\n CMP-001: Room 312  Water leakage (High)\n CMP-004: Room 308  Food quality (High)\n CMP-005: Room 410  Security concern (High)\n ...and 11 more. Tap 'Complaints' to view all.",
  "Which students are currently outside?": " **Students Currently Outside (3):**\n Sana Khan  Room 402 (Expected: 14:00)\n Anil Gupta  Room 315 (Expected: 11:00)\n Karan Malhotra  Room 308 ( OVERDUE since 09:00)",
  "Which floor has the most complaints?":  " **Complaints by Floor:**\n Floor 3 (Block A)  6 complaints \n Floor 4 (Block C/D)  5 complaints\n Ground Floor  2 complaints\n Floor 1  1 complaint\n\nFloor 3 needs immediate attention.",
  "Show rooms needing maintenance.":       " **Rooms Under Maintenance:**\n Room G04  Plumbing\n Room 106  Electrical repair\n Room 312  Ceiling water leak\n\n3 rooms currently flagged. Estimated resolution: 2 days.",
  "Which students have pending leave?":    " **Pending Leave Requests (3):**\n Amit Sharma  Room 301 (Jun 14-16, Family)\n  Rahul Verma  Room 312 (Jun 14, Emergency: Father hospitalized)\n Sana Khan  Room 402 (Jun 20-25, Semester break)",
  "Who are the visitors today?":           " **Visitors Today (5 total):**\n Ramesh Sharma  Amit Sharma, Room 301  Approved\n Kavita Patel  Priya Patel, Room 405  Pending\n Arjun Verma  Rahul Verma, Room 312  Pending\n Nida Khan  Sana Khan, Room 402  Approved\n John Doe  Karan Malhotra, Room 308  Rejected",
}

const AI_INSIGHTS = [
  { title: 'Complaint Trend',       value: ' 23% this week', detail: 'Block A has 40% of all complaints', color: '#FECACA', shadow: '#FCA5A5', icon: <TrendingUp size={18} className="text-rose-600" /> },
  { title: 'Risk Alert',            value: '2 overdue exits', detail: 'Karan M. has exceeded exit time', color: '#FDE68A', shadow: '#FCD34D', icon: <AlertTriangle size={18} className="text-amber-600" /> },
  { title: 'Maintenance Prediction',value: '5 rooms flagged', detail: 'Water issues predicted in Block B', color: '#BAE6FD', shadow: '#7DD3FC', icon: <Wrench size={18} className="text-sky-600" /> },
  { title: 'Occupancy Insight',     value: '94% occupied',    detail: '18 beds available for new students', color: '#BBF7D0', shadow: '#86EFAC', icon: <Home size={18} className="text-emerald-600" /> },
]

function formatBotText(text: string) {
  const lines = text.split('\n')
  return (
    <div className="space-y-1">
      {lines.map((line, i) => (
        <div key={i} className={`text-sm font-bold ${line.startsWith('') ? 'pl-2 text-gray-700' : 'text-black'}`}>
          {line.replace(/\*\*/g, '')}
        </div>
      ))}
    </div>
  )
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hello, Warden!  I'm HostelBot AI, your intelligent hostel assistant. Ask me anything about students, complaints, visitors, or hostel operations!", time: '10:00' }
  ])
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const endRef                  = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { role: 'user', text: text.trim(), time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const response = BOT_RESPONSES[text.trim()] || `I understand you're asking about "${text.trim()}". Based on current hostel data, I'm analysing the information. For detailed records, please navigate to the relevant section from the sidebar. You can also try one of the suggested prompts for instant answers! `
      setMessages((prev) => [...prev, { role: 'bot', text: response, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }])
      setLoading(false)
    }, 900)
  }

  return (
    <div className="space-y-6">
      {/* AI Insight Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {AI_INSIGHTS.map((ins) => (
          <div key={ins.title} className="border-[3.5px] border-black p-4 " style={{ backgroundColor: ins.color, boxShadow: `4px 4px 0 ${ins.shadow}` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase text-black/50">{ins.title}</span>
              {ins.icon}
            </div>
            <div className="text-xl font-heading font-black">{ins.value}</div>
            <div className="text-[11px] font-bold text-black/60 mt-1">{ins.detail}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Window */}
        <div className="lg:col-span-2 neo-card  overflow-hidden flex flex-col" style={{ height: 520 }}>
          {/* Chat Header */}
          <div className="p-4 border-b-4 border-black bg-[#D1FAE5] flex items-center gap-3">
            <div className="w-10 h-10  bg-[#065F46] border-2 border-black flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <div className="font-heading font-black">HostelBot AI</div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <span className="w-2 h-2  bg-emerald-400 animate-pulse" />
                Online & Ready
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'bot' && (
                  <div className="w-8 h-8  bg-[#065F46] flex items-center justify-center flex-shrink-0 mt-0.5"><Bot size={14} className="text-white" /></div>
                )}
                <div className={`max-w-[78%] p-4  border-[2.5px] border-black ${msg.role === 'user' ? 'bg-[#D1FAE5] rounded-tr-[4px] shadow-[4px_4px_0_#111111]' : 'bg-[#F5F3FF] rounded-tl-[4px] shadow-[4px_4px_0_#111111]'}`}>
                  {msg.role === 'bot' ? formatBotText(msg.text) : <span className="text-sm font-bold">{msg.text}</span>}
                  <div className="text-[10px] font-bold text-black/40 mt-2 text-right">{msg.time}</div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8  bg-[#059669] border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5"><User size={14} className="text-white" /></div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8  bg-[#065F46] flex items-center justify-center"><Bot size={14} className="text-white" /></div>
                <div className="p-4  border-[2.5px] border-black bg-[#F5F3FF] shadow-[4px_4px_0_#111111]">
                  <div className="flex gap-1.5 items-center">
                    {[0, 1, 2].map((i) => <span key={i} className="w-2 h-2  bg-[#7C3AED] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t-4 border-black bg-white flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Ask HostelBot anything..."
              className="flex-1 px-4 py-2.5 border-[2.5px] border-black  font-bold text-sm focus:outline-none focus:bg-[#F0FDF4]"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading}
              className="p-2.5 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none cursor-pointer transition-all disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>

        {/* Suggested Prompts */}
        <div className="neo-card p-5  bg-white space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b-[2px] border-black">
            <Sparkles size={18} className="text-violet-500" />
            <h4 className="font-heading font-black">Suggested Prompts</h4>
          </div>
          <div className="space-y-2.5">
            {PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                className="w-full text-left px-4 py-3 border-[2.5px] border-black  bg-[#F5F3FF] hover:bg-[#EDE9FE] text-sm font-bold text-black shadow-[2px_2px_0_#111111] hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
              >
                "{p}"
              </button>
            ))}
          </div>

          <div className="pt-3 border-t-[2px] border-black">
            <div className="text-xs font-black uppercase text-gray-500 mb-2">System Status</div>
            <div className="space-y-2">
              {[
                { label: 'AI Model', val: 'Active' },
                { label: 'Last Sync', val: '2 min ago' },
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
    </div>
  )
}
