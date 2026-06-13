"use client"

import { Users, Bed, UserCheck, AlertCircle } from 'lucide-react'

const FLOORS = [
  {
    floor: 'Ground Floor',
    rooms: [
      { num: 'G01', status: 'occupied',    students: ['Amit S.'] },
      { num: 'G02', status: 'occupied',    students: ['Rahul V.'] },
      { num: 'G03', status: 'vacant',      students: [] },
      { num: 'G04', status: 'maintenance', students: [] },
      { num: 'G05', status: 'occupied',    students: ['Karan M.'] },
      { num: 'G06', status: 'vacant',      students: [] },
    ]
  },
  {
    floor: 'Floor 1',
    rooms: [
      { num: '101', status: 'occupied',    students: ['Anil G.', 'Sana K.'] },
      { num: '102', status: 'occupied',    students: ['Meera S.'] },
      { num: '103', status: 'reserved',   students: [] },
      { num: '104', status: 'occupied',    students: ['Priya P.'] },
      { num: '105', status: 'vacant',      students: [] },
      { num: '106', status: 'maintenance', students: [] },
    ]
  },
  {
    floor: 'Floor 2',
    rooms: [
      { num: '201', status: 'occupied',   students: ['Rhea K.'] },
      { num: '202', status: 'vacant',     students: [] },
      { num: '203', status: 'occupied',   students: ['Mohan R.', 'Sona T.'] },
      { num: '204', status: 'occupied',   students: ['Divya P.'] },
      { num: '205', status: 'reserved',   students: [] },
      { num: '206', status: 'occupied',   students: ['Nisha M.'] },
    ]
  },
]

const ROOM_COLORS: Record<string, { bg: string; border: string; label: string }> = {
  occupied:    { bg: '#BBF7D0', border: '#86EFAC', label: 'Occupied'    },
  vacant:      { bg: '#F0FDF4', border: '#D1D5DB', label: 'Vacant'      },
  maintenance: { bg: '#FECACA', border: '#FCA5A5', label: 'Maintenance' },
  reserved:    { bg: '#FDE68A', border: '#FCD34D', label: 'Reserved'    },
}

const LIVE_STATS = [
  { label: 'Total Capacity',   value: '1,440', color: '#BAE6FD', shadow: '#7DD3FC', icon: <Bed size={18} className="text-sky-600" /> },
  { label: 'Students Present', value: '1,247', color: '#BBF7D0', shadow: '#86EFAC', icon: <Users size={18} className="text-emerald-600" /> },
  { label: 'On Leave / Out',   value: '76',    color: '#FDE68A', shadow: '#FCD34D', icon: <UserCheck size={18} className="text-amber-600" /> },
  { label: 'Active Complaints',value: '14',    color: '#FECACA', shadow: '#FCA5A5', icon: <AlertCircle size={18} className="text-rose-600" /> },
]

export default function HostelMonitoring() {
  const totalRooms    = FLOORS.flatMap((f) => f.rooms).length
  const occupiedRooms = FLOORS.flatMap((f) => f.rooms).filter((r) => r.status === 'occupied').length
  const occupancyPct  = Math.round((occupiedRooms / totalRooms) * 100)

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {LIVE_STATS.map((s) => (
          <div key={s.label} className="border-[3.5px] border-black p-5 " style={{ backgroundColor: s.color, boxShadow: `4px 4px 0 ${s.shadow}` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase text-black/50">{s.label}</span>
              {s.icon}
            </div>
            <div className="text-3xl font-heading font-black">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Occupancy Bar */}
      <div className="neo-card p-5  bg-white">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-heading font-black text-lg">Overall Occupancy Rate</h3>
          <span className="font-heading font-black text-2xl text-emerald-600">{occupancyPct}%</span>
        </div>
        <div className="h-5 bg-gray-100  border-[2.5px] border-black overflow-hidden">
          <div className="h-full bg-[#86EFAC]  transition-all" style={{ width: `${occupancyPct}%` }} />
        </div>
        <div className="flex items-center gap-5 mt-3 text-xs font-black">
          {Object.entries(ROOM_COLORS).map(([key, val]) => (
            <div key={key} className="flex items-center gap-1.5">
              <span className="w-3 h-3  border border-black" style={{ backgroundColor: val.bg }} />
              <span>{val.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floor Maps */}
      {FLOORS.map((floor) => (
        <div key={floor.floor} className="neo-card p-5  bg-white">
          <h4 className="font-heading font-black text-base mb-4 border-b-[2px] border-black pb-2"> {floor.floor}</h4>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {floor.rooms.map((room) => {
              const style = ROOM_COLORS[room.status]
              return (
                <div
                  key={room.num}
                  className="p-3  border-[2.5px] cursor-pointer hover:-translate-y-0.5 transition-all"
                  style={{ backgroundColor: style.bg, borderColor: style.border, boxShadow: `3px 3px 0 ${style.border}` }}
                  title={room.students.length ? room.students.join(', ') : style.label}
                >
                  <div className="font-heading font-black text-sm">{room.num}</div>
                  <div className="text-[10px] font-bold text-black/60 mt-0.5 capitalize">{room.status}</div>
                  {room.students.length > 0 && (
                    <div className="text-[10px] font-black text-black mt-1 truncate">{room.students[0]}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
