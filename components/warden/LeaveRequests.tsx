"use client"

import { useState, useEffect, useCallback } from 'react'
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { getWardenLeaveRequests, updateLeaveRequestStatus } from '@/lib/actions/leave-requests'

type Leave = {
  id: string
  student: string
  room: string
  from: string
  to: string
  reason: string
  status: 'Pending' | 'Approved' | 'Rejected'
  emergency: boolean
}

const STATUS_STYLE: Record<string, string> = {
  Pending:  'bg-[#FDE68A] text-amber-800',
  Approved: 'bg-[#BBF7D0] text-emerald-800',
  Rejected: 'bg-[#FECACA] text-rose-800',
}

function toUiStatus(db: string): Leave['status'] {
  if (db === 'approved') return 'Approved'
  if (db === 'rejected') return 'Rejected'
  return 'Pending'
}

function toDbStatus(ui: Leave['status']): 'pending' | 'approved' | 'rejected' | 'cancelled' {
  if (ui === 'Approved') return 'approved'
  if (ui === 'Rejected') return 'rejected'
  return 'pending'
}

function mapRow(raw: Record<string, unknown>): Leave {
  const student = raw.students as { name?: string; room?: string } | null
  return {
    id: String(raw.id),
    student: student?.name ?? 'Unknown',
    room: student?.room ?? '—',
    from: String(raw.from_date ?? '').slice(0, 10),
    to: String(raw.to_date ?? '').slice(0, 10),
    reason: String(raw.reason ?? ''),
    status: toUiStatus(String(raw.status ?? 'pending')),
    emergency: Boolean(raw.is_emergency),
  }
}

export default function LeaveRequests() {
  const [leaves, setLeaves] = useState<Leave[]>([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    const result = await getWardenLeaveRequests()
    if (result.success && result.data) {
      setLeaves(result.data.map((r) => mapRow(r as Record<string, unknown>)))
    }
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const update = async (id: string, status: Leave['status']) => {
    setUpdatingId(id)
    try {
      const result = await updateLeaveRequestStatus(id, toDbStatus(status), 'warden')
      if (result.success) {
        setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
      } else {
        alert('Failed to update: ' + (result.error ?? 'Unknown error'))
      }
    } catch {
      alert('Failed to update leave request. Please try again.')
    } finally {
      setUpdatingId(null)
    }
  }

  const counts = {
    pending:   leaves.filter((l) => l.status === 'Pending').length,
    approved:  leaves.filter((l) => l.status === 'Approved').length,
    rejected:  leaves.filter((l) => l.status === 'Rejected').length,
    emergency: leaves.filter((l) => l.emergency && l.status === 'Pending').length,
  }

  const emergencyPending = leaves.filter((l) => l.status === 'Pending' && l.emergency)

  const filtered = filter === 'All' ? leaves
    : filter === 'Emergency' ? leaves.filter((l) => l.emergency)
    : leaves.filter((l) => l.status === filter)

  return (
    <div className="space-y-6">
      {emergencyPending.length > 0 && (
        <div className="p-4 border-4 border-black bg-[#FECACA] shadow-[4px_4px_0_#111111] flex items-center gap-3">
          <AlertTriangle size={22} className="text-rose-700 flex-shrink-0 animate-pulse" />
          <div>
            <span className="font-heading font-black text-rose-800">EMERGENCY LEAVE PENDING — </span>
            <span className="font-bold text-rose-700">
              {emergencyPending.map((l) => `${l.student} (Room ${l.room})`).join(', ')}
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pending Requests', val: counts.pending,   color: '#FDE68A', shadow: '#FCD34D' },
          { label: 'Approved',         val: counts.approved,  color: '#BBF7D0', shadow: '#86EFAC' },
          { label: 'Rejected',         val: counts.rejected,  color: '#FECACA', shadow: '#FCA5A5' },
          { label: 'Emergency',        val: counts.emergency, color: '#E9D5FF', shadow: '#C4B5FD' },
        ].map((s) => (
          <div key={s.label} className="border-[3.5px] border-black p-5" style={{ backgroundColor: s.color, boxShadow: `4px 4px 0 ${s.shadow}` }}>
            <div className="text-xs font-black uppercase text-black/50">{s.label}</div>
            <div className="text-4xl font-heading font-black mt-2">{s.val}</div>
          </div>
        ))}
      </div>

      {loading && <p className="text-sm font-bold text-gray-500">Loading leave requests from Supabase…</p>}

      {!loading && leaves.length === 0 && (
        <div className="neo-card p-8 text-center">
          <p className="font-heading font-black text-lg">No leave requests yet</p>
          <p className="text-sm text-gray-600 mt-2">When students submit leave forms, they appear here.</p>
        </div>
      )}

      <div className="neo-card overflow-hidden">
        <div className="p-5 border-b-4 border-black flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading font-black text-lg">Leave Request Ledger</h3>
          <div className="flex gap-2 flex-wrap">
            {['All', 'Pending', 'Approved', 'Rejected', 'Emergency'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 border-2 border-black text-xs font-black cursor-pointer ${filter === f ? 'bg-[#D1FAE5] shadow-[2px_2px_0_#111111]' : 'bg-white hover:bg-[#F0FDF4]'}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-bold text-sm">
            <thead className="bg-[#F0FDF4] border-b-4 border-black">
              <tr>{['Student', 'Room', 'From', 'To', 'Reason', 'Type', 'Status', 'Actions'].map((h) => <th key={h} className="p-4 text-left font-black">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y-[2px] divide-black/10">
              {filtered.map((l) => (
                <tr key={l.id} className={`transition-colors ${l.emergency ? 'bg-rose-50' : 'hover:bg-[#F0FDF4]'}`}>
                  <td className="p-4">{l.student}</td>
                  <td className="p-4 font-mono">{l.room}</td>
                  <td className="p-4 font-mono text-xs">{l.from}</td>
                  <td className="p-4 font-mono text-xs">{l.to}</td>
                  <td className="p-4 text-xs text-gray-700">{l.reason}</td>
                  <td className="p-4">
                    {l.emergency ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FECACA] border-2 border-rose-400 text-xs font-black text-rose-800">
                        <AlertTriangle size={12} className="text-rose-600 flex-shrink-0" />
                        Emergency
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0FDF4] border-2 border-[#86EFAC] text-xs font-black text-emerald-700">
                        Regular
                      </span>
                    )}
                  </td>
                  <td className="p-4"><span className={`px-2.5 py-1 border-2 border-black text-xs font-black ${STATUS_STYLE[l.status]}`}>{l.status}</span></td>
                  <td className="p-4">
                    {l.status === 'Pending' && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={updatingId === l.id}
                          onClick={() => update(l.id, 'Approved')}
                          className="flex items-center gap-1 px-3 py-1.5 border-2 border-black bg-[#BBF7D0] hover:bg-[#D1FAE5] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer disabled:opacity-50"
                        >
                          <CheckCircle size={13} /> Approve
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === l.id}
                          onClick={() => update(l.id, 'Rejected')}
                          className="flex items-center gap-1 px-3 py-1.5 border-2 border-black bg-[#FECACA] hover:bg-[#FEE2E2] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer disabled:opacity-50"
                        >
                          <XCircle size={13} /> Reject
                        </button>
                      </div>
                    )}
                    {l.status !== 'Pending' && (
                      <button
                        type="button"
                        disabled={updatingId === l.id}
                        onClick={() => update(l.id, 'Pending')}
                        className="px-3 py-1.5 border-2 border-black bg-[#F5F3FF] text-xs font-black cursor-pointer disabled:opacity-50"
                      >
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
