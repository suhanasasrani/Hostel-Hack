"use client"

import { useState } from 'react'
import { Search, Filter, X, User, Phone, Mail, BookOpen, Home } from 'lucide-react'

type Student = {
  id: string; name: string; branch: string; year: number
  room: string; block: string; status: 'Present' | 'On Leave' | 'Outside'
  phone: string; email: string; parent: string; parentPhone: string
}

const STUDENTS: Student[] = [
  { id: 'STU001', name: 'Amit Sharma',    branch: 'CS',   year: 2, room: '301', block: 'A', status: 'Present',  phone: '9876543210', email: 'amit@hostel.edu',    parent: 'Rajesh Sharma',  parentPhone: '9876500001' },
  { id: 'STU002', name: 'Priya Patel',    branch: 'EE',   year: 3, room: '405', block: 'C', status: 'On Leave', phone: '9876543211', email: 'priya@hostel.edu',   parent: 'Suresh Patel',   parentPhone: '9876500002' },
  { id: 'STU003', name: 'Rahul Verma',    branch: 'ME',   year: 1, room: '312', block: 'A', status: 'Present',  phone: '9876543212', email: 'rahul@hostel.edu',   parent: 'Mohan Verma',    parentPhone: '9876500003' },
  { id: 'STU004', name: 'Sana Khan',      branch: 'CE',   year: 4, room: '402', block: 'C', status: 'Outside',  phone: '9876543213', email: 'sana@hostel.edu',    parent: 'Irfan Khan',     parentPhone: '9876500004' },
  { id: 'STU005', name: 'Karan Malhotra', branch: 'CS',   year: 2, room: '308', block: 'B', status: 'Present',  phone: '9876543214', email: 'karan@hostel.edu',   parent: 'Vijay Malhotra', parentPhone: '9876500005' },
  { id: 'STU006', name: 'Meera Sen',      branch: 'BT',   year: 3, room: '410', block: 'D', status: 'Present',  phone: '9876543215', email: 'meera@hostel.edu',   parent: 'Tapas Sen',      parentPhone: '9876500006' },
  { id: 'STU007', name: 'Anil Gupta',     branch: 'EE',   year: 1, room: '315', block: 'A', status: 'Present',  phone: '9876543216', email: 'anil@hostel.edu',    parent: 'Sunil Gupta',    parentPhone: '9876500007' },
  { id: 'STU008', name: 'Rhea Kapoor',    branch: 'ME',   year: 4, room: '411', block: 'D', status: 'On Leave', phone: '9876543217', email: 'rhea@hostel.edu',    parent: 'Anil Kapoor',    parentPhone: '9876500008' },
]

const STATUS_STYLE: Record<string, string> = {
  'Present':  'bg-[#BBF7D0] text-emerald-800',
  'On Leave': 'bg-[#FDE68A] text-amber-800',
  'Outside':  'bg-[#BAE6FD] text-sky-800',
}

export default function StudentDirectory() {
  const [search, setSearch]           = useState('')
  const [filterBranch, setFilterBranch] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [selected, setSelected]       = useState<Student | null>(null)

  const filtered = STUDENTS.filter((s) => {
    const q = search.toLowerCase()
    const matchSearch = s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.room.includes(q)
    const matchBranch = filterBranch === 'All' || s.branch === filterBranch
    const matchStatus = filterStatus === 'All' || s.status === filterStatus
    return matchSearch && matchBranch && matchStatus
  })

  return (
    <div className="space-y-6">
      {/* Header + Search */}
      <div className="neo-card p-5  bg-white flex flex-wrap items-center gap-4 justify-between">
        <div>
          <h3 className="text-2xl font-heading font-black">Student Directory</h3>
          <p className="text-sm font-bold text-gray-500 mt-1">{STUDENTS.length} students registered in your block</p>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID, room..."
              className="pl-10 pr-4 py-2 border-4 border-black  font-bold text-sm focus:outline-none focus:bg-[#F0FDF4]"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
          </div>
          <select value={filterBranch} onChange={(e) => setFilterBranch(e.target.value)} className="px-3 py-2 border-4 border-black  font-bold text-sm bg-[#F0FDF4] cursor-pointer focus:outline-none">
            <option>All</option><option>CS</option><option>EE</option><option>ME</option><option>CE</option><option>BT</option>
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border-4 border-black  font-bold text-sm bg-[#F0FDF4] cursor-pointer focus:outline-none">
            <option>All</option><option>Present</option><option>On Leave</option><option>Outside</option>
          </select>
        </div>
      </div>

      <div className={`grid ${selected ? 'grid-cols-1 xl:grid-cols-3' : 'grid-cols-1'} gap-6`}>
        {/* Table */}
        <div className={`neo-card  overflow-hidden ${selected ? 'xl:col-span-2' : ''}`}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-bold text-sm">
              <thead className="bg-[#F0FDF4] border-b-4 border-black">
                <tr>
                  {['Student', 'ID', 'Branch', 'Year', 'Room', 'Block', 'Status', 'Action'].map((h) => (
                    <th key={h} className="p-4 text-left font-black">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y-[2px] divide-black/10">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F0FDF4] transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9  bg-[#D1FAE5] border-2 border-[#86EFAC] flex items-center justify-center font-heading font-black text-[#065F46] text-sm flex-shrink-0">
                          {s.name.charAt(0)}
                        </div>
                        <span>{s.name}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-xs">{s.id}</td>
                    <td className="p-4"><span className="px-2 py-0.5 bg-[#EDE9FE] text-violet-700 border border-[#C4B5FD]  text-xs font-black">{s.branch}</span></td>
                    <td className="p-4">Year {s.year}</td>
                    <td className="p-4 font-mono">{s.room}</td>
                    <td className="p-4">Block {s.block}</td>
                    <td className="p-4"><span className={`px-2.5 py-1  border-2 border-black text-xs font-black ${STATUS_STYLE[s.status]}`}>{s.status}</span></td>
                    <td className="p-4">
                      <button onClick={() => setSelected(s === selected ? null : s)} className="px-3 py-1.5 border-2 border-black  bg-[#D1FAE5] hover:bg-[#BBF7D0] text-xs font-black shadow-[2px_2px_0_#111111] transition-all cursor-pointer">
                        {selected?.id === s.id ? 'Close' : 'View'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Profile Drawer */}
        {selected && (
          <div className="neo-card p-6  bg-white">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14  bg-[#D1FAE5] border-4 border-[#86EFAC] flex items-center justify-center font-heading font-black text-2xl text-[#065F46]">
                  {selected.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-black text-lg">{selected.name}</h4>
                  <p className="text-xs font-mono text-gray-500">{selected.id}</p>
                  <span className={`inline-block mt-1 px-2.5 py-0.5  border-2 border-black text-xs font-black ${STATUS_STYLE[selected.status]}`}>{selected.status}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="p-1.5 border-2 border-black  bg-[#FECACA] hover:bg-[#FEE2E2] transition-all cursor-pointer"><X size={16} /></button>
            </div>

            <div className="space-y-4">
              {[
                { heading: ' Academic', items: [`Branch: ${selected.branch}`, `Year: ${selected.year}`] },
                { heading: ' Room', items: [`Room: ${selected.room}`, `Block: ${selected.block}`] },
                { heading: ' Contact', items: [selected.phone, selected.email] },
                { heading: ' Parent', items: [selected.parent, selected.parentPhone] },
              ].map((sec) => (
                <div key={sec.heading} className="p-3  border-2 border-black bg-[#F0FDF4]">
                  <div className="text-xs font-black uppercase text-gray-500 mb-2">{sec.heading}</div>
                  {sec.items.map((item) => <div key={item} className="text-sm font-bold text-black">{item}</div>)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
