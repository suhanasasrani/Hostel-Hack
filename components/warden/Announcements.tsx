"use client"

import { useState } from 'react'
import { Megaphone, Trash2, Edit, Plus, Eye } from 'lucide-react'

type Category = 'General' | 'Mess' | 'Maintenance' | 'Emergency' | 'Events'
type Ann = { id: string; title: string; body: string; category: Category; date: string; reach: number }

const INIT_ANNS: Ann[] = [
  { id: 'ANN-001', title: 'Water Supply Shutdown  2 Hours', body: 'Water supply will be shut down for maintenance on June 15 from 10 AM to 12 PM. Please store water in advance.', category: 'Maintenance', date: '2026-06-13', reach: 1247 },
  { id: 'ANN-002', title: 'Special Dinner: Independence Day Feast', body: 'On June 15, a special Independence Day dinner will be arranged in the mess hall. All students are invited.', category: 'Mess', date: '2026-06-12', reach: 1247 },
  { id: 'ANN-003', title: 'Gate Curfew Time Updated', body: 'Effective immediately, the hostel gate will close at 10:00 PM. Students returning after 10 PM must register at the security post.', category: 'General', date: '2026-06-11', reach: 1247 },
  { id: 'ANN-004', title: ' Fire Drill Tomorrow Morning', body: 'A mandatory fire drill will be conducted on June 14 at 7:00 AM. All students must assemble at the ground floor within 5 minutes.', category: 'Emergency', date: '2026-06-13', reach: 1247 },
]

const CAT_STYLE: Record<Category, { bg: string; shadow: string; text: string }> = {
  General:     { bg: '#BAE6FD', shadow: '#7DD3FC', text: 'text-sky-800'     },
  Mess:        { bg: '#FDE68A', shadow: '#FCD34D', text: 'text-amber-800'   },
  Maintenance: { bg: '#E9D5FF', shadow: '#C4B5FD', text: 'text-violet-800'  },
  Emergency:   { bg: '#FECACA', shadow: '#FCA5A5', text: 'text-rose-800'    },
  Events:      { bg: '#BBF7D0', shadow: '#86EFAC', text: 'text-emerald-800' },
}
const CATEGORIES: Category[] = ['General', 'Mess', 'Maintenance', 'Emergency', 'Events']

export default function Announcements() {
  const [anns, setAnns]           = useState<Ann[]>(INIT_ANNS)
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle]         = useState('')
  const [body, setBody]           = useState('')
  const [category, setCategory]   = useState<Category>('General')
  const [filter, setFilter]       = useState<'All' | Category>('All')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !body) return
    const newAnn: Ann = {
      id: `ANN-${String(anns.length + 1).padStart(3, '0')}`,
      title, body, category,
      date: new Date().toISOString().split('T')[0],
      reach: 1247,
    }
    setAnns([newAnn, ...anns])
    setTitle(''); setBody(''); setCategory('General')
    setShowModal(false)
    alert(` Announcement published to all ${newAnn.reach} students!`)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this announcement?')) setAnns((prev) => prev.filter((a) => a.id !== id))
  }

  const filtered = filter === 'All' ? anns : anns.filter((a) => a.category === filter)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="neo-card p-5  bg-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-heading font-black">Announcements</h3>
          <p className="text-sm font-bold text-gray-500 mt-1">Broadcast notices to all hostel residents</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <Plus size={18} /> New Announcement
        </button>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-3">
        {(['All', ...CATEGORIES] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f as typeof filter)} className={`px-4 py-2 border-4 border-black  font-heading font-black text-sm cursor-pointer transition-all ${filter === f ? 'bg-[#D1FAE5] shadow-[4px_4px_0_#111111]' : 'bg-white hover:bg-[#F0FDF4]'}`}>{f}</button>
        ))}
      </div>

      {/* Announcement Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((ann) => {
          const style = CAT_STYLE[ann.category]
          return (
            <div key={ann.id} className="border-4 border-black  overflow-hidden" style={{ boxShadow: `4px 4px 0 ${style.shadow}` }}>
              <div className="p-4 border-b-[2px] border-black flex items-start justify-between gap-3" style={{ backgroundColor: style.bg }}>
                <div>
                  <span className={`text-xs font-black uppercase ${style.text}`}>{ann.category}</span>
                  <h4 className="font-heading font-black text-base mt-0.5">{ann.title}</h4>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => alert(`Edit: ${ann.title}`)} className="p-1.5 border-2 border-black  bg-white hover:bg-gray-50 cursor-pointer"><Edit size={14} /></button>
                  <button onClick={() => handleDelete(ann.id)} className="p-1.5 border-2 border-black  bg-white hover:bg-[#FEE2E2] cursor-pointer"><Trash2 size={14} className="text-rose-500" /></button>
                </div>
              </div>
              <div className="p-4 bg-white">
                <p className="text-sm font-bold text-gray-700 leading-relaxed">{ann.body}</p>
                <div className="flex items-center justify-between mt-3 text-xs font-bold text-gray-500">
                  <span> {ann.date}</span>
                  <span className="flex items-center gap-1.5">
                    <Eye size={12} /> Reached {ann.reach.toLocaleString()} students
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-lg p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10">
            <h4 className="text-2xl font-heading font-black mb-5"> Create Announcement</h4>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase mb-1.5">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none cursor-pointer">
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-black uppercase mb-1.5">Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Announcement headline..." className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none focus:bg-[#F0FDF4]" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase mb-1.5">Body</label>
                <textarea value={body} onChange={(e) => setBody(e.target.value)} required rows={4} placeholder="Write the full announcement here..." className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none focus:bg-[#F0FDF4] resize-none" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border-4 border-black  bg-white font-black cursor-pointer">Cancel</button>
                <button type="submit" className="px-5 py-2 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] font-heading font-black shadow-[4px_4px_0_#111111] cursor-pointer">Publish</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
