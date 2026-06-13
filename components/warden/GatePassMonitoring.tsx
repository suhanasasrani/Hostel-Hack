"use client"

import { useState } from 'react'
import { DoorOpen, DoorClosed, UserCheck, Clock, AlertTriangle, Search, ArrowRightLeft, QrCode } from 'lucide-react'

const GATE_LOGS = [
  { id: 1, time: '10:45', student: 'Sana Khan',      initials: 'SK', room: '402', type: 'Exit',  gate: 'Gate A', purpose: 'Shopping',           status: 'Out',      expected: '14:00' },
  { id: 2, time: '09:30', student: 'Rahul Verma',    initials: 'RV', room: '312', type: 'Entry', gate: 'Gate A', purpose: 'Return from Leave',   status: 'Returned', expected: ''     },
  { id: 3, time: '08:55', student: 'Anil Gupta',     initials: 'AG', room: '315', type: 'Exit',  gate: 'Gate B', purpose: 'College errand',      status: 'Out',      expected: '11:00' },
  { id: 4, time: '08:20', student: 'Priya Patel',    initials: 'PP', room: '405', type: 'Entry', gate: 'Gate A', purpose: 'Medical return',      status: 'Returned', expected: ''     },
  { id: 5, time: '07:50', student: 'Karan Malhotra', initials: 'KM', room: '308', type: 'Exit',  gate: 'Gate B', purpose: 'Morning walk',        status: 'Overdue',  expected: '09:00' },
]

const VISITORS_INSIDE = [
  { name: 'Ramesh Sharma', student: 'Amit Sharma', room: '301', in: '10:00', out: '12:00', initials: 'RS' },
  { name: 'Nida Khan',     student: 'Sana Khan',   room: '402', in: '09:45', out: '11:30', initials: 'NK' },
]

const STATUS_CONFIG: Record<string, { bg: string; shadow: string; text: string; dot: string }> = {
  Out:      { bg: '#FDE68A', shadow: '#FCD34D', text: 'text-amber-800',   dot: 'bg-amber-400'   },
  Returned: { bg: '#BBF7D0', shadow: '#86EFAC', text: 'text-emerald-800', dot: 'bg-emerald-400' },
  Overdue:  { bg: '#FECACA', shadow: '#FCA5A5', text: 'text-rose-800',    dot: 'bg-rose-500'    },
}

const AVATAR_COLORS = [
  { bg: '#D1FAE5', border: '#86EFAC', text: 'text-emerald-700' },
  { bg: '#BAE6FD', border: '#7DD3FC', text: 'text-sky-700'     },
  { bg: '#E9D5FF', border: '#C4B5FD', text: 'text-violet-700'  },
  { bg: '#FDE68A', border: '#FCD34D', text: 'text-amber-700'   },
  { bg: '#FECACA', border: '#FCA5A5', text: 'text-rose-700'    },
]

export default function GatePassMonitoring() {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState<'All' | 'Exit' | 'Entry'>('All')

  const filtered = GATE_LOGS.filter((g) => {
    const matchSearch = g.student.toLowerCase().includes(search.toLowerCase()) || g.room.includes(search)
    const matchType   = filterType === 'All' || g.type === filterType
    return matchSearch && matchType
  })

  const out      = GATE_LOGS.filter((g) => g.status === 'Out').length
  const returned = GATE_LOGS.filter((g) => g.status === 'Returned').length
  const overdue  = GATE_LOGS.filter((g) => g.status === 'Overdue').length

  return (
    <div className="space-y-5">

      {/*  Top Stat Cards  */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Currently Outside', val: out,                    color: '#FDE68A', shadow: '#FCD34D', Icon: DoorOpen,   sub: 'students out right now' },
          { label: 'Returned Today',    val: returned,               color: '#BBF7D0', shadow: '#86EFAC', Icon: DoorClosed, sub: 'safe return confirmed'  },
          { label: 'Overdue Returns',   val: overdue,                color: '#FECACA', shadow: '#FCA5A5', Icon: AlertTriangle, sub: 'past expected return' },
          { label: 'Visitors Inside',   val: VISITORS_INSIDE.length, color: '#BAE6FD', shadow: '#7DD3FC', Icon: UserCheck,  sub: 'currently in hostel'   },
        ].map((s) => (
          <div
            key={s.label}
            className="border-[3.5px] border-black p-5  flex flex-col gap-1"
            style={{ backgroundColor: s.color, boxShadow: `4px 4px 0 ${s.shadow}` }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wide text-black/50">{s.label}</span>
              <s.Icon size={18} className="text-black/40 flex-shrink-0" />
            </div>
            <div className="text-4xl font-heading font-black text-black">{s.val}</div>
            <div className="text-xs font-bold text-black/50">{s.sub}</div>
          </div>
        ))}
      </div>

      {/*  Overdue Alert Banner  */}
      {overdue > 0 && (
        <div className="flex items-center gap-3 p-4  border-4 border-black bg-[#FECACA] shadow-[4px_4px_0_#111111]">
          <AlertTriangle size={20} className="text-rose-700 animate-pulse flex-shrink-0" />
          <div>
            <span className="font-heading font-black text-rose-800 text-sm">OVERDUE ALERT &nbsp;</span>
            <span className="font-bold text-sm text-rose-700">Karan Malhotra (Room 308) exited at 07:50 via Gate B  expected return 09:00, still outside.</span>
          </div>
        </div>
      )}

      {/*  Main 2-Column Layout  */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* LEFT: Activity Feed  2 cols wide */}
        <div className="lg:col-span-2 neo-card  overflow-hidden bg-white">

          {/* Card Header */}
          <div className="p-5 border-b-4 border-black bg-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ArrowRightLeft size={18} className="text-emerald-600" />
              <h3 className="font-heading font-black text-base">Gate Activity Log</h3>
              <span className="text-xs font-black px-2 py-0.5 bg-[#D1FAE5] border-2 border-[#86EFAC]  text-emerald-700">{GATE_LOGS.length} entries</span>
            </div>
            <div className="flex items-center gap-2">
              {(['All', 'Exit', 'Entry'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilterType(f)}
                  className={`px-3 py-1.5  border-2 border-black text-xs font-black cursor-pointer transition-all ${filterType === f ? 'bg-[#D1FAE5] shadow-[2px_2px_0_#111111]' : 'bg-white hover:bg-[#F0FDF4]'}`}
                >
                  {f}
                </button>
              ))}
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="pl-7 pr-3 py-1.5 border-2 border-black  text-xs font-bold focus:outline-none focus:bg-[#F0FDF4] w-28"
                />
              </div>
            </div>
          </div>

          {/* Activity Cards */}
          <div className="divide-y-[2.5px] divide-black/10">
            {filtered.map((g, idx) => {
              const av     = AVATAR_COLORS[idx % AVATAR_COLORS.length]
              const sc     = STATUS_CONFIG[g.status]
              return (
                <div
                  key={g.id}
                  className={`flex items-center gap-4 px-5 py-4 transition-colors ${g.status === 'Overdue' ? 'bg-rose-50' : 'hover:bg-[#F8FDF9]'}`}
                >
                  {/* Time */}
                  <div className="w-12 flex-shrink-0 text-center">
                    <div className="font-mono text-sm font-black text-gray-700">{g.time}</div>
                    <div className="text-[10px] font-bold text-gray-400 mt-0.5">AM</div>
                  </div>

                  {/* Divider line */}
                  <div className="w-px h-10 bg-black/15 flex-shrink-0" />

                  {/* Avatar */}
                  <div
                    className="w-10 h-10  border-2 flex items-center justify-center font-heading font-black text-sm flex-shrink-0"
                    style={{ backgroundColor: av.bg, borderColor: av.border }}
                  >
                    <span className={av.text}>{g.initials}</span>
                  </div>

                  {/* Student Info */}
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-black text-sm text-black truncate">{g.student}</div>
                    <div className="text-xs font-bold text-gray-500 mt-0.5">Room {g.room} &nbsp;&nbsp; {g.gate} &nbsp;&nbsp; {g.purpose}</div>
                  </div>

                  {/* Type badge */}
                  <span className={`flex-shrink-0 px-2.5 py-1  border-2 border-black text-xs font-black ${g.type === 'Exit' ? 'bg-[#FDE68A] text-amber-800' : 'bg-[#BBF7D0] text-emerald-800'}`}>
                    {g.type === 'Exit' ? ' Out' : ' In'}
                  </span>

                  {/* Status */}
                  <div
                    className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5  border-2 border-black text-xs font-black"
                    style={{ backgroundColor: sc.bg, boxShadow: `2px 2px 0 ${sc.shadow}` }}
                  >
                    <span className={`w-2 h-2  ${sc.dot} flex-shrink-0`} />
                    <span className={sc.text}>{g.status}</span>
                  </div>

                  {/* Expected */}
                  {g.expected !== '' && (
                    <div className="flex-shrink-0 text-right hidden sm:block">
                      <div className="text-[10px] font-black uppercase text-gray-400">Back by</div>
                      <div className={`font-mono font-black text-xs mt-0.5 ${g.status === 'Overdue' ? 'text-rose-600' : 'text-gray-700'}`}>{g.expected}</div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-4">

          {/* QR Scan Activity */}
          <div
            className="border-[3.5px] border-black p-5 "
            style={{ backgroundColor: '#FDE68A', boxShadow: '4px 4px 0 #111111' }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-black uppercase text-amber-800 tracking-wide">QR Scan Activity</div>
              <QrCode size={18} className="text-amber-700" />
            </div>
            <div className="text-4xl font-heading font-black text-black">12 scans</div>
            <div className="text-xs font-bold text-amber-700 mt-1">Last scan: Gate A  10:45 AM</div>
            <div className="mt-3 pt-3 border-t-[2px] border-amber-400 grid grid-cols-2 gap-2">
              <div className="text-center">
                <div className="font-heading font-black text-lg">8</div>
                <div className="text-[10px] font-black uppercase text-amber-700">Exits</div>
              </div>
              <div className="text-center">
                <div className="font-heading font-black text-lg">4</div>
                <div className="text-[10px] font-black uppercase text-amber-700">Entries</div>
              </div>
            </div>
          </div>

          {/* Visitors Inside */}
          <div className="neo-card p-5  bg-white">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b-[2px] border-black">
              <UserCheck size={16} className="text-sky-500" />
              <h3 className="font-heading font-black text-sm">Visitors Inside</h3>
              <span className="ml-auto text-xs font-black px-2 py-0.5 bg-[#BAE6FD] border-2 border-[#7DD3FC]  text-sky-700">{VISITORS_INSIDE.length}</span>
            </div>
            <div className="space-y-3">
              {VISITORS_INSIDE.map((v, i) => {
                const av = AVATAR_COLORS[i]
                return (
                  <div key={i} className="flex items-start gap-3 p-3 border-2 border-black  bg-[#F0FDF4]">
                    <div className="w-9 h-9  border-2 flex items-center justify-center font-heading font-black text-xs flex-shrink-0" style={{ backgroundColor: av.bg, borderColor: av.border }}>
                      <span className={av.text}>{v.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-heading font-black text-sm truncate">{v.name}</div>
                      <div className="text-[11px] font-bold text-gray-500 mt-0.5">Visiting: {v.student}</div>
                      <div className="text-[11px] font-bold text-gray-500">Room {v.room}</div>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[10px] font-black text-gray-400">In {v.in}</span>
                        <span className="text-[10px] font-black text-rose-500">Out by {v.out}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Today's Summary */}
          <div className="neo-card p-5  bg-white">
            <div className="font-heading font-black text-sm mb-3 pb-2 border-b-[2px] border-black">Today's Summary</div>
            <div className="space-y-2.5">
              {[
                { label: 'Total Gate Events', val: '14', color: '#BAE6FD', shadow: '#7DD3FC' },
                { label: 'Gate A Traffic',    val: '10', color: '#BBF7D0', shadow: '#86EFAC' },
                { label: 'Gate B Traffic',    val: '4',  color: '#E9D5FF', shadow: '#C4B5FD' },
                { label: 'Night Exits (10PM+)',val: '1', color: '#FECACA', shadow: '#FCA5A5' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between px-3 py-2.5  border-2 border-black"
                  style={{ backgroundColor: row.color, boxShadow: `2px 2px 0 ${row.shadow}` }}
                >
                  <span className="text-xs font-black">{row.label}</span>
                  <span className="text-xl font-heading font-black">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
