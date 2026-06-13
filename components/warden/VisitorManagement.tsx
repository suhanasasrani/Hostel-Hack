"use client"

import { useState, useEffect, useCallback } from 'react'
import { CheckCircle, XCircle, FileDown } from 'lucide-react'
import { jsPDF } from 'jspdf'
import { getWardenVisitors, updateVisitorStatus, createGatePass } from '@/lib/actions/visitors'

type Visitor = {
  id: string
  visitorName: string
  student: string
  room: string
  relationship: string
  visitDate: string
  purpose: string
  status: 'Pending' | 'Approved' | 'Rejected'
}

const STATUS_STYLE: Record<string, string> = {
  Pending:  'bg-[#FDE68A] text-amber-800',
  Approved: 'bg-[#BBF7D0] text-emerald-800',
  Rejected: 'bg-[#FECACA] text-rose-800',
}

function toUiStatus(db: string): Visitor['status'] {
  if (db === 'approved' || db === 'visited') return 'Approved'
  if (db === 'rejected') return 'Rejected'
  return 'Pending'
}

function toDbStatus(ui: Visitor['status']): 'pending' | 'approved' | 'rejected' | 'visited' {
  if (ui === 'Approved') return 'approved'
  if (ui === 'Rejected') return 'rejected'
  return 'pending'
}

function mapRow(raw: Record<string, unknown>): Visitor {
  const student = raw.students as { name?: string; room?: string } | null
  return {
    id: String(raw.id),
    visitorName: String(raw.visitor_name ?? ''),
    student: student?.name ?? 'Unknown',
    room: student?.room ?? '—',
    relationship: String(raw.relation ?? '—'),
    visitDate: String(raw.visit_date ?? '').slice(0, 10),
    purpose: String(raw.purpose ?? ''),
    status: toUiStatus(String(raw.status ?? 'pending')),
  }
}

function generateVisitorPass(visitor: Visitor) {
  const doc = new jsPDF()
  const pageW = doc.internal.pageSize.getWidth()

  doc.setFillColor(209, 250, 229)
  doc.rect(0, 0, pageW, 42, 'F')
  doc.setFontSize(22); doc.setFont('helvetica', 'bold'); doc.setTextColor(6, 95, 70)
  doc.text('HOSTELOS', 20, 20)
  doc.setFontSize(10); doc.setTextColor(100, 100, 100)
  doc.text('Official Visitor Gate Pass', 20, 28)
  doc.setFontSize(11); doc.setTextColor(0, 0, 0)
  doc.text(`Pass ID: #${visitor.id.slice(0, 8)}`, pageW - 20, 20, { align: 'right' })
  doc.text(`Date: ${visitor.visitDate}`, pageW - 20, 28, { align: 'right' })

  let y = 58
  doc.setFontSize(16); doc.setFont('helvetica', 'bold'); doc.setTextColor(0, 0, 0)
  doc.text('VISITOR GATE PASS', 20, y)

  y += 14
  doc.setLineWidth(0.8); doc.setDrawColor(0); doc.line(20, y, pageW - 20, y)
  y += 12

  const row = (label: string, value: string) => {
    doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(100, 100, 100); doc.text(label, 20, y)
    doc.setFont('helvetica', 'bold'); doc.setTextColor(0, 0, 0); doc.text(value, pageW - 20, y, { align: 'right' })
    y += 11
  }

  row('Visitor Name', visitor.visitorName)
  row('Visiting Student', visitor.student)
  row('Relationship', visitor.relationship)
  row('Room Number', `Room ${visitor.room}`)
  row('Purpose', visitor.purpose)
  row('Visit Date', visitor.visitDate)
  row('Approval Status', visitor.status)

  y += 8
  doc.setFillColor(240, 253, 244); doc.roundedRect(20, y, pageW - 40, 16, 4, 4, 'F')
  doc.setDrawColor(134, 239, 172); doc.setLineWidth(0.6); doc.roundedRect(20, y, pageW - 40, 16, 4, 4, 'S')
  doc.setFontSize(9); doc.setTextColor(6, 95, 70); doc.setFont('helvetica', 'bold')
  doc.text('This pass must be shown at the gate. Valid for the date mentioned above only.', pageW / 2, y + 9, { align: 'center' })

  doc.save(`HostelOS_VisitorPass_${visitor.id.slice(0, 8)}.pdf`)
}

export default function VisitorManagement() {
  const [visitors, setVisitors] = useState<Visitor[]>([])
  const [filter, setFilter]     = useState('All')
  const [loading, setLoading]   = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const result = await getWardenVisitors()
    if (result.success && result.data) {
      setVisitors(result.data.map((r) => mapRow(r as Record<string, unknown>)))
    }
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const update = async (id: string, status: Visitor['status']) => {
    const passId = status === 'Approved' ? `VP-${id.slice(0, 8).toUpperCase()}` : undefined
    const result = await updateVisitorStatus(id, toDbStatus(status), passId)
    if (result.success) {
      if (status === 'Approved') {
        await createGatePass(id, passId ?? `VP-${id.slice(0, 8)}`)
      }
      setVisitors((prev) => prev.map((v) => v.id === id ? { ...v, status } : v))
    } else {
      alert('Failed to update: ' + result.error)
    }
  }

  const counts = {
    today:    visitors.length,
    pending:  visitors.filter((v) => v.status === 'Pending').length,
    approved: visitors.filter((v) => v.status === 'Approved').length,
    rejected: visitors.filter((v) => v.status === 'Rejected').length,
  }

  const filtered = filter === 'All' ? visitors : visitors.filter((v) => v.status === filter)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Visitors Today',    val: counts.today,    color: '#BAE6FD', shadow: '#7DD3FC' },
          { label: 'Pending Requests',  val: counts.pending,  color: '#FDE68A', shadow: '#FCD34D' },
          { label: 'Approved Visitors', val: counts.approved, color: '#BBF7D0', shadow: '#86EFAC' },
          { label: 'Rejected Visitors', val: counts.rejected, color: '#FECACA', shadow: '#FCA5A5' },
        ].map((s) => (
          <div key={s.label} className="border-[3.5px] border-black p-5" style={{ backgroundColor: s.color, boxShadow: `4px 4px 0 ${s.shadow}` }}>
            <div className="text-xs font-black uppercase text-black/50">{s.label}</div>
            <div className="text-4xl font-heading font-black mt-2">{s.val}</div>
          </div>
        ))}
      </div>

      {loading && <p className="text-sm font-bold text-gray-500">Loading visitor requests from Supabase…</p>}

      {!loading && visitors.length === 0 && (
        <div className="neo-card p-8 text-center">
          <p className="font-heading font-black text-lg">No visitor requests yet</p>
          <p className="text-sm text-gray-600 mt-2">Student visitor forms will show up here for approval.</p>
        </div>
      )}

      <div className="neo-card overflow-hidden">
        <div className="p-5 border-b-4 border-black flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading font-black text-lg">Visitor Requests</h3>
          <div className="flex flex-wrap gap-2">
            {['All', 'Pending', 'Approved', 'Rejected'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 border-2 border-black text-xs font-black cursor-pointer ${filter === f ? 'bg-[#D1FAE5] shadow-[2px_2px_0_#111111]' : 'bg-white hover:bg-[#F0FDF4]'}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-bold text-sm">
            <thead className="bg-[#F0FDF4] border-b-4 border-black">
              <tr>{['Visitor', 'Student', 'Room', 'Relation', 'Visit Date', 'Purpose', 'Status', 'Actions'].map((h) => <th key={h} className="p-4 text-left font-black">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y-[2px] divide-black/10">
              {filtered.map((v) => (
                <tr key={v.id} className="hover:bg-[#F0FDF4] transition-colors">
                  <td className="p-4 font-black">{v.visitorName}</td>
                  <td className="p-4">{v.student}</td>
                  <td className="p-4 font-mono">{v.room}</td>
                  <td className="p-4">{v.relationship}</td>
                  <td className="p-4 font-mono text-xs">{v.visitDate}</td>
                  <td className="p-4 text-xs text-gray-700">{v.purpose}</td>
                  <td className="p-4"><span className={`px-2.5 py-1 border-2 border-black text-xs font-black ${STATUS_STYLE[v.status]}`}>{v.status}</span></td>
                  <td className="p-4">
                    <div className="flex gap-2 flex-wrap">
                      {v.status === 'Pending' && (
                        <>
                          <button onClick={() => update(v.id, 'Approved')} className="flex items-center gap-1 px-2.5 py-1.5 border-2 border-black bg-[#BBF7D0] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer"><CheckCircle size={12} /> OK</button>
                          <button onClick={() => update(v.id, 'Rejected')} className="flex items-center gap-1 px-2.5 py-1.5 border-2 border-black bg-[#FECACA] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer"><XCircle size={12} /> No</button>
                        </>
                      )}
                      {v.status === 'Approved' && (
                        <button onClick={() => generateVisitorPass(v)} className="flex items-center gap-1 px-2.5 py-1.5 border-2 border-black bg-[#BAE6FD] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer"><FileDown size={12} /> Pass PDF</button>
                      )}
                    </div>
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
