"use client"

import { useState } from 'react'
import { ShieldAlert, Plus, FileDown } from 'lucide-react'
import { jsPDF } from 'jspdf'

type Severity = 'Low' | 'Medium' | 'High' | 'Critical'
type Category = 'Discipline' | 'Security' | 'Medical' | 'Property Damage' | 'Emergency'
type IRStatus = 'Open' | 'Under Review' | 'Resolved'

type IncidentReport = {
  id: string; student: string; room: string; location: string
  category: Category; severity: Severity; status: IRStatus
  date: string; description: string
}

const INCIDENTS: IncidentReport[] = [
  { id: 'INC-001', student: 'Karan Malhotra', room: '308', location: 'Block B Corridor', category: 'Discipline',      severity: 'Medium',   status: 'Under Review', date: '2026-06-13', description: 'Student found with alcohol in room during routine inspection.' },
  { id: 'INC-002', student: 'Unknown',        room: '-',   location: 'Block D Gate',     category: 'Security',        severity: 'High',     status: 'Open',         date: '2026-06-12', description: 'Unauthorized individual attempted to enter Block D at 11:30 PM. Security alerted.' },
  { id: 'INC-003', student: 'Rahul Verma',    room: '312', location: 'Room 312',          category: 'Medical',         severity: 'Critical', status: 'Resolved',     date: '2026-06-11', description: 'Student fainted due to dehydration. Infirmary called, recovered after treatment.' },
  { id: 'INC-004', student: 'Anil Gupta',     room: '315', location: 'Common Room',       category: 'Property Damage', severity: 'Low',      status: 'Resolved',     date: '2026-06-10', description: 'Common room TV remote broken during a dispute between students.' },
]

const SEV_STYLE: Record<Severity, string> = {
  Low:      'bg-[#BBF7D0] text-emerald-800',
  Medium:   'bg-[#FDE68A] text-amber-800',
  High:     'bg-[#FECACA] text-rose-800',
  Critical: 'bg-[#E9D5FF] text-violet-800 border-violet-400',
}
const STATUS_STYLE: Record<IRStatus, string> = {
  'Open':         'bg-[#FECACA] text-rose-800',
  'Under Review': 'bg-[#FDE68A] text-amber-800',
  'Resolved':     'bg-[#BBF7D0] text-emerald-800',
}

function downloadIncidentPDF(inc: IncidentReport) {
  const doc = new jsPDF()
  const pageW = doc.internal.pageSize.getWidth()

  doc.setFillColor(254, 202, 202); doc.rect(0, 0, pageW, 42, 'F')
  doc.setFontSize(22); doc.setFont('helvetica', 'bold'); doc.setTextColor(153, 27, 27)
  doc.text('HOSTELOS', 20, 20)
  doc.setFontSize(10); doc.setTextColor(100, 100, 100); doc.text('Incident Report System', 20, 29)
  doc.setFontSize(10); doc.setTextColor(0, 0, 0)
  doc.text(`Report: #${inc.id}`, pageW - 20, 20, { align: 'right' })
  doc.text(`Date: ${inc.date}`, pageW - 20, 29, { align: 'right' })

  let y = 56
  doc.setFontSize(16); doc.setFont('helvetica', 'bold'); doc.text('INCIDENT REPORT', 20, y)
  y += 12; doc.setLineWidth(0.8); doc.line(20, y, pageW - 20, y); y += 12

  const row = (label: string, value: string) => {
    doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(100, 100, 100); doc.text(label, 20, y)
    doc.setFont('helvetica', 'bold'); doc.setTextColor(0, 0, 0); doc.text(value, pageW - 20, y, { align: 'right' })
    y += 11
  }

  row('Student', inc.student)
  row('Room', inc.room)
  row('Location', inc.location)
  row('Category', inc.category)
  row('Severity', inc.severity)
  row('Status', inc.status)
  row('Date', inc.date)

  y += 6
  doc.setFontSize(10); doc.setFont('helvetica', 'bold'); doc.text('Description:', 20, y); y += 8
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10)
  const lines = doc.splitTextToSize(inc.description, pageW - 40)
  doc.text(lines, 20, y)

  doc.save(`HostelOS_IncidentReport_${inc.id}.pdf`)
}

export default function IncidentReports() {
  const [incidents, setIncidents] = useState<IncidentReport[]>(INCIDENTS)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ student: '', room: '', location: '', category: 'Discipline' as Category, severity: 'Medium' as Severity, description: '' })

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    const newInc: IncidentReport = {
      id: `INC-${String(incidents.length + 1).padStart(3, '0')}`,
      ...form,
      status: 'Open',
      date: new Date().toISOString().split('T')[0],
    }
    setIncidents([newInc, ...incidents])
    setForm({ student: '', room: '', location: '', category: 'Discipline', severity: 'Medium', description: '' })
    setShowModal(false)
    alert(`Incident Report #${newInc.id} filed successfully.`)
  }

  const updateStatus = (id: string, status: IRStatus) =>
    setIncidents((prev) => prev.map((i) => i.id === id ? { ...i, status } : i))

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Open',         val: incidents.filter((i) => i.status === 'Open').length,         color: '#FECACA', shadow: '#FCA5A5' },
          { label: 'Under Review', val: incidents.filter((i) => i.status === 'Under Review').length,  color: '#FDE68A', shadow: '#FCD34D' },
          { label: 'Resolved',     val: incidents.filter((i) => i.status === 'Resolved').length,      color: '#BBF7D0', shadow: '#86EFAC' },
          { label: 'Critical',     val: incidents.filter((i) => i.severity === 'Critical').length,     color: '#E9D5FF', shadow: '#C4B5FD' },
        ].map((s) => (
          <div key={s.label} className="border-[3.5px] border-black p-5 " style={{ backgroundColor: s.color, boxShadow: `4px 4px 0 ${s.shadow}` }}>
            <div className="text-xs font-black uppercase text-black/50">{s.label}</div>
            <div className="text-4xl font-heading font-black mt-2">{s.val}</div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="neo-card p-5  bg-white flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-xl font-heading font-black">Incident Report Ledger</h3>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-2.5 border-4 border-black  bg-[#FECACA] hover:bg-[#FEE2E2] font-heading font-black shadow-[4px_4px_0_#111111] cursor-pointer transition-all">
          <Plus size={18} /> File Incident Report
        </button>
      </div>

      {/* Table */}
      <div className="neo-card  overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-bold text-sm">
            <thead className="bg-[#FEF2F2] border-b-4 border-black">
              <tr>{['ID', 'Student', 'Location', 'Category', 'Severity', 'Status', 'Date', 'Actions'].map((h) => <th key={h} className="p-4 text-left font-black">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y-[2px] divide-black/10">
              {incidents.map((inc) => (
                <tr key={inc.id} className="hover:bg-[#FEF2F2] transition-colors">
                  <td className="p-4 font-mono text-xs">{inc.id}</td>
                  <td className="p-4">{inc.student}</td>
                  <td className="p-4 text-xs text-gray-600">{inc.location}</td>
                  <td className="p-4"><span className="px-2 py-0.5 bg-[#F5F3FF] border border-[#C4B5FD]  text-xs font-black text-violet-700">{inc.category}</span></td>
                  <td className="p-4"><span className={`px-2.5 py-1  border-2 border-black text-xs font-black ${SEV_STYLE[inc.severity]}`}>{inc.severity}</span></td>
                  <td className="p-4"><span className={`px-2.5 py-1  border-2 border-black text-xs font-black ${STATUS_STYLE[inc.status]}`}>{inc.status}</span></td>
                  <td className="p-4 font-mono text-xs">{inc.date}</td>
                  <td className="p-4">
                    <div className="flex gap-2 flex-wrap">
                      {inc.status !== 'Resolved' && (
                        <button onClick={() => updateStatus(inc.id, inc.status === 'Open' ? 'Under Review' : 'Resolved')} className="px-2.5 py-1.5 border-2 border-black  bg-[#FDE68A] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer">
                          {inc.status === 'Open' ? 'Review' : 'Resolve'}
                        </button>
                      )}
                      <button onClick={() => downloadIncidentPDF(inc)} className="flex items-center gap-1 px-2.5 py-1.5 border-2 border-black  bg-[#BAE6FD] text-xs font-black shadow-[2px_2px_0_#111111] cursor-pointer">
                        <FileDown size={12} /> PDF
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-lg p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10">
            <h4 className="text-2xl font-heading font-black mb-5"> File Incident Report</h4>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Student Name</label>
                  <input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} required placeholder="Full name" className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Room</label>
                  <input value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} placeholder="e.g. 302" className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Location</label>
                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required placeholder="Where did it happen?" className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })} className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none cursor-pointer text-sm">
                    {['Discipline', 'Security', 'Medical', 'Property Damage', 'Emergency'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Severity</label>
                  <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as Severity })} className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none cursor-pointer text-sm">
                    {['Low', 'Medium', 'High', 'Critical'].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} placeholder="Describe what happened..." className="w-full px-3 py-2 border-[2.5px] border-black  font-bold focus:outline-none resize-none text-sm" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border-4 border-black  bg-white font-black cursor-pointer">Cancel</button>
                <button type="submit" className="px-5 py-2 border-4 border-black  bg-[#FECACA] hover:bg-[#FEE2E2] font-heading font-black shadow-[4px_4px_0_#111111] cursor-pointer">File Report</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
