"use client"

import { useState, useEffect, useCallback } from 'react'
import { ArrowUpCircle } from 'lucide-react'
import { getWardenComplaints, updateComplaintStatus } from '@/lib/actions/complaints'

type ComplaintRow = {
  id: string
  student: string
  room: string
  category: string
  priority: 'High' | 'Medium' | 'Low' | 'Urgent'
  status: 'Open' | 'In Progress' | 'Resolved'
  assignedTo: string
  date: string
  description: string
}

const PRIORITY_STYLE: Record<string, string> = {
  High:   'bg-[#FECACA] text-rose-800 border-rose-300',
  Medium: 'bg-[#FDE68A] text-amber-800 border-amber-300',
  Low:    'bg-[#BBF7D0] text-emerald-800 border-emerald-300',
  Urgent: 'bg-[#E9D5FF] text-violet-800 border-violet-300',
}
const STATUS_STYLE: Record<string, string> = {
  'Open':        'bg-[#FECACA] text-rose-800',
  'In Progress': 'bg-[#FDE68A] text-amber-800',
  'Resolved':    'bg-[#BBF7D0] text-emerald-800',
}

function toUiStatus(db: string): ComplaintRow['status'] {
  if (db === 'in-progress') return 'In Progress'
  if (db === 'resolved' || db === 'closed') return 'Resolved'
  return 'Open'
}

function toDbStatus(ui: ComplaintRow['status']): 'open' | 'in-progress' | 'resolved' | 'closed' {
  if (ui === 'In Progress') return 'in-progress'
  if (ui === 'Resolved') return 'resolved'
  return 'open'
}

function toUiPriority(p: string): ComplaintRow['priority'] {
  const map: Record<string, ComplaintRow['priority']> = {
    high: 'High', medium: 'Medium', low: 'Low', urgent: 'Urgent',
  }
  return map[p?.toLowerCase()] ?? 'Medium'
}

function mapRow(raw: Record<string, unknown>): ComplaintRow {
  const student = raw.students as { name?: string; room?: string } | null
  return {
    id: String(raw.id),
    student: student?.name ?? 'Unknown',
    room: student?.room ?? '—',
    category: String(raw.category ?? ''),
    priority: toUiPriority(String(raw.priority ?? 'medium')),
    status: toUiStatus(String(raw.status ?? 'open')),
    assignedTo: String(raw.assigned_to ?? 'Unassigned'),
    date: String(raw.created_at ?? '').slice(0, 10),
    description: String(raw.description ?? ''),
  }
}

export default function ComplaintManagement() {
  const [complaints, setComplaints] = useState<ComplaintRow[]>([])
  const [selected, setSelected]     = useState<ComplaintRow | null>(null)
  const [filter, setFilter]         = useState('All')
  const [loading, setLoading]       = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const result = await getWardenComplaints()
    if (result.success && result.data) {
      setComplaints(result.data.map((r) => mapRow(r as Record<string, unknown>)))
    }
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const stats = {
    open:       complaints.filter((c) => c.status === 'Open').length,
    inProgress: complaints.filter((c) => c.status === 'In Progress').length,
    resolved:   complaints.filter((c) => c.status === 'Resolved').length,
    high:       complaints.filter((c) => c.priority === 'High' || c.priority === 'Urgent').length,
  }

  const updateStatus = async (id: string, status: ComplaintRow['status']) => {
    const result = await updateComplaintStatus(id, toDbStatus(status), 'Warden')
    if (result.success) {
      setComplaints((prev) => prev.map((c) => c.id === id ? { ...c, status, assignedTo: 'Warden' } : c))
      if (selected?.id === id) setSelected((prev) => prev ? { ...prev, status, assignedTo: 'Warden' } : null)
    } else {
      alert('Failed to update: ' + result.error)
    }
  }

  const filtered = filter === 'All'
    ? complaints
    : complaints.filter((c) => c.status === filter || c.priority === filter)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Open',        val: stats.open,       color: '#FECACA', shadow: '#FCA5A5' },
          { label: 'In Progress', val: stats.inProgress, color: '#FDE68A', shadow: '#FCD34D' },
          { label: 'Resolved',    val: stats.resolved,   color: '#BBF7D0', shadow: '#86EFAC' },
          { label: 'High Priority',val: stats.high,      color: '#E9D5FF', shadow: '#C4B5FD' },
        ].map((s) => (
          <div key={s.label} className="border-[3.5px] border-black p-5 text-black" style={{ backgroundColor: s.color, boxShadow: `4px 4px 0 ${s.shadow}` }}>
            <div className="text-xs font-black uppercase text-black/50 tracking-wide">{s.label}</div>
            <div className="text-4xl font-heading font-black mt-2">{s.val}</div>
          </div>
        ))}
      </div>

      {loading && (
        <p className="text-sm font-bold text-gray-500">Loading complaints from Supabase…</p>
      )}

      {!loading && complaints.length === 0 && (
        <div className="neo-card p-8 text-center">
          <p className="font-heading font-black text-lg">No complaints yet</p>
          <p className="text-sm text-gray-600 mt-2">Student submissions will appear here in real time.</p>
        </div>
      )}

      <div className={`grid ${selected ? 'grid-cols-1 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
        <div className={`neo-card overflow-hidden ${selected ? 'xl:col-span-2' : ''}`}>
          <div className="p-5 border-b-4 border-black flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-heading font-black text-lg">Complaint Ledger</h3>
            <div className="flex flex-wrap gap-2">
              {['All', 'Open', 'In Progress', 'Resolved', 'High'].map((f) => (
                <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 border-2 border-black text-xs font-black cursor-pointer transition-all ${filter === f ? 'bg-[#D1FAE5] shadow-[2px_2px_0_#111111]' : 'bg-white hover:bg-[#F0FDF4]'}`}>{f}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-bold text-sm">
              <thead className="bg-[#F0FDF4] border-b-4 border-black">
                <tr>{['Student', 'Room', 'Category', 'Priority', 'Status', 'Date', 'Action'].map((h) => <th key={h} className="p-4 text-left font-black">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y-[2px] divide-black/10">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-[#F0FDF4] transition-colors">
                    <td className="p-4">{c.student}</td>
                    <td className="p-4 font-mono">{c.room}</td>
                    <td className="p-4">{c.category}</td>
                    <td className="p-4"><span className={`px-2.5 py-1 border-2 text-xs font-black ${PRIORITY_STYLE[c.priority]}`}>{c.priority}</span></td>
                    <td className="p-4"><span className={`px-2.5 py-1 border-2 border-black text-xs font-black ${STATUS_STYLE[c.status]}`}>{c.status}</span></td>
                    <td className="p-4 font-mono text-xs">{c.date}</td>
                    <td className="p-4">
                      <button onClick={() => setSelected(selected?.id === c.id ? null : c)} className="px-3 py-1.5 border-2 border-black bg-[#D1FAE5] hover:bg-[#BBF7D0] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <div className="neo-card p-6 bg-white space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-xs text-gray-400">{selected.id.slice(0, 8)}</div>
                <h4 className="font-heading font-black text-lg">{selected.student} — Room {selected.room}</h4>
                <span className={`inline-block mt-1 px-2.5 py-1 border-2 border-black text-xs font-black ${PRIORITY_STYLE[selected.priority]}`}>{selected.priority} Priority</span>
              </div>
              <button onClick={() => setSelected(null)} className="p-1.5 border-2 border-black bg-[#FECACA] cursor-pointer font-black text-xs">✕</button>
            </div>

            <div className="p-4 bg-[#F0FDF4] border-2 border-black">
              <div className="text-xs font-black uppercase text-gray-500 mb-2">Description</div>
              <p className="text-sm font-bold text-black leading-relaxed">{selected.description}</p>
            </div>

            <div className="p-3 border-2 border-black flex items-center justify-between">
              <span className="text-xs font-black uppercase text-gray-500">Current Status</span>
              <span className={`px-2.5 py-1 border-2 border-black text-xs font-black ${STATUS_STYLE[selected.status]}`}>{selected.status}</span>
            </div>

            <div>
              <div className="text-xs font-black uppercase text-gray-500 mb-2">Update Status</div>
              <div className="flex gap-2 flex-wrap">
                {(['Open', 'In Progress', 'Resolved'] as ComplaintRow['status'][]).map((s) => (
                  <button key={s} onClick={() => updateStatus(selected.id, s)} className={`px-3 py-2 border-2 border-black text-xs font-black cursor-pointer transition-all shadow-[2px_2px_0_#111111] active:translate-y-0.5 active:shadow-none ${STATUS_STYLE[s]}`}>{s}</button>
                ))}
              </div>
            </div>

            <button onClick={() => alert(`Escalated complaint to Admin panel.`)} className="w-full flex items-center justify-center gap-2 py-2.5 border-4 border-black bg-[#FECACA] hover:bg-[#FEE2E2] font-heading font-black text-sm shadow-[4px_4px_0_#111111] cursor-pointer transition-all">
              <ArrowUpCircle size={16} /> Escalate to Admin
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
