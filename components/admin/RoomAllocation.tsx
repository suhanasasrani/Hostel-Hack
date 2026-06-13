"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { KeyRound, Replace, History, Bed, ShieldAlert, CheckCircle2, AlertOctagon } from 'lucide-react'

type Room = {
  number: string
  floor: number
  capacity: number
  occupied: number
  status: 'Available' | 'Full' | 'Maintenance'
  students: string[]
}

const INITIAL_ROOMS: Room[] = [
  // Floor 1
  { number: '101', floor: 1, capacity: 2, occupied: 1, status: 'Available', students: ['Aarav Patel'] },
  { number: '102', floor: 1, capacity: 2, occupied: 2, status: 'Full', students: ['Kabir Shah', 'Vivaan Sen'] },
  { number: '103', floor: 1, capacity: 2, occupied: 0, status: 'Available', students: [] },
  { number: '104', floor: 1, capacity: 2, occupied: 1, status: 'Available', students: ['Dev Das'] },
  { number: '105', floor: 1, capacity: 4, occupied: 4, status: 'Full', students: ['Aniket Jha', 'Samir Roy', 'Jay Pal', 'Yash Raj'] },
  { number: '106', floor: 1, capacity: 2, occupied: 0, status: 'Maintenance', students: [] },

  // Floor 2
  { number: '201', floor: 2, capacity: 2, occupied: 2, status: 'Full', students: ['Aryan Roy', 'Dhruv Rao'] },
  { number: '202', floor: 2, capacity: 2, occupied: 1, status: 'Available', students: ['Rohan Das'] },
  { number: '203', floor: 2, capacity: 2, occupied: 0, status: 'Available', students: [] },
  { number: '204', floor: 2, capacity: 2, occupied: 0, status: 'Maintenance', students: [] },
  { number: '205', floor: 2, capacity: 4, occupied: 3, status: 'Available', students: ['Aditya Lal', 'Pranav Roy', 'Madhav Rao'] },
  { number: '206', floor: 2, capacity: 2, occupied: 2, status: 'Full', students: ['Shlok Negi', 'Mihir Das'] },

  // Floor 3
  { number: '301', floor: 3, capacity: 2, occupied: 1, status: 'Available', students: ['Amit Sharma'] },
  { number: '302', floor: 3, capacity: 2, occupied: 1, status: 'Available', students: ['Raj Kumar'] },
  { number: '303', floor: 3, capacity: 2, occupied: 0, status: 'Available', students: [] },
  { number: '304', floor: 3, capacity: 2, occupied: 2, status: 'Full', students: ['Arjun Patel', 'Lakshya Sen'] },
  { number: '305', floor: 3, capacity: 4, occupied: 4, status: 'Full', students: ['Ishaan Lal', 'Kunal Dey', 'Manish Pal', 'Rohit Sen'] },
  { number: '306', floor: 3, capacity: 2, occupied: 0, status: 'Available', students: [] },

  // Floor 4
  { number: '401', floor: 4, capacity: 2, occupied: 1, status: 'Available', students: ['Priya Singh'] },
  { number: '402', floor: 4, capacity: 2, occupied: 1, status: 'Available', students: ['Sana Khan'] },
  { number: '403', floor: 4, capacity: 2, occupied: 2, status: 'Full', students: ['Meera Sen', 'Rhea Kapoor'] },
  { number: '404', floor: 4, capacity: 2, occupied: 0, status: 'Maintenance', students: [] },
  { number: '405', floor: 4, capacity: 2, occupied: 1, status: 'Available', students: ['Priya Patel'] },
  { number: '406', floor: 4, capacity: 4, occupied: 4, status: 'Full', students: ['Aditi Das', 'Anaya Roy', 'Sneha Rao', 'Tanya Shah'] },
]

export default function RoomAllocation() {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS)
  const [activeModal, setActiveModal] = useState<'allocate' | 'transfer' | 'history' | null>(null)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  // Modals Submit Handlers
  const handleAllocate = (roomNum: string, studentName: string) => {
    setRooms(prev =>
      prev.map(r => {
        if (r.number === roomNum) {
          const newOccupied = r.occupied + 1
          return {
            ...r,
            occupied: newOccupied,
            status: newOccupied === r.capacity ? 'Full' : 'Available',
            students: [...r.students, studentName],
          }
        }
        return r
      })
    )
    setActiveModal(null)
    alert(`Success: Allocated student "${studentName}" to Room ${roomNum}!`)
  }

  const handleTransfer = (fromRoom: string, toRoom: string, studentName: string) => {
    // Remove from source room, add to target room
    setRooms(prev =>
      prev.map(r => {
        if (r.number === fromRoom) {
          const newOccupied = Math.max(0, r.occupied - 1)
          return {
            ...r,
            occupied: newOccupied,
            status: newOccupied === r.capacity ? 'Full' : 'Available',
            students: r.students.filter(s => s !== studentName),
          }
        }
        if (r.number === toRoom) {
          const newOccupied = r.occupied + 1
          return {
            ...r,
            occupied: newOccupied,
            status: newOccupied === r.capacity ? 'Full' : 'Available',
            students: [...r.students, studentName],
          }
        }
        return r
      })
    )
    setActiveModal(null)
    alert(`Success: Transferred student "${studentName}" from Room ${fromRoom} to Room ${toRoom}!`)
  }

  return (
    <div className="space-y-6">
      {/* Top Action Panel */}
      <div className="neo-card p-5  flex flex-wrap gap-4 items-center justify-between">
        <div>
          <h3 className="text-2xl font-heading font-black">Room Allocation Portal</h3>
          <p className="text-sm font-bold text-gray-500 mt-1">Manage and allocate student rooms floor-by-floor</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setActiveModal('allocate')}
            className="flex items-center gap-2 px-4 py-2.5 border-4 border-black  bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <KeyRound size={18} />
            <span>Allocate Room</span>
          </button>
          
          <button
            onClick={() => setActiveModal('transfer')}
            className="flex items-center gap-2 px-4 py-2.5 border-4 border-black  bg-amber-100 hover:bg-amber-200 text-amber-800 font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <Replace size={18} />
            <span>Transfer Student</span>
          </button>
          
          <button
            onClick={() => setActiveModal('history')}
            className="flex items-center gap-2 px-4 py-2.5 border-4 border-black  bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
          >
            <History size={18} />
            <span>Room History</span>
          </button>
        </div>
      </div>

      {/* Floor-by-Floor Rooms Grid */}
      <div className="space-y-6">
        {[1, 2, 3, 4].map((floor) => {
          const floorRooms = rooms.filter((r) => r.floor === floor)
          return (
            <div key={floor} className="neo-card p-6  bg-white">
              <div className="flex items-center justify-between mb-4 border-b-4 border-black/10 pb-2">
                <h4 className="text-xl font-heading font-black text-black">Floor {floor}</h4>
                <div className="text-sm font-bold text-gray-500">
                  {floorRooms.filter(r => r.status === 'Available').length} Available rooms
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {floorRooms.map((room) => {
                  // Status colors  refined, muted palette
                  let statusBg   = 'bg-emerald-50'
                  let statusBorder = 'border-emerald-400'
                  let statusText = 'Available'
                  let statusTextColor = 'text-emerald-700'
                  let iconColor  = 'text-emerald-600'
                  let icon = <CheckCircle2 size={15} />

                  if (room.status === 'Full') {
                    statusBg   = 'bg-rose-50'
                    statusBorder = 'border-rose-400'
                    statusText = 'Full'
                    statusTextColor = 'text-rose-700'
                    iconColor  = 'text-rose-600'
                    icon = <Bed size={15} />
                  } else if (room.status === 'Maintenance') {
                    statusBg   = 'bg-amber-50'
                    statusBorder = 'border-amber-400'
                    statusText = 'Maintenance'
                    statusTextColor = 'text-amber-700'
                    iconColor  = 'text-amber-600'
                    icon = <AlertOctagon size={15} />
                  }

                  return (
                    <motion.div
                      key={room.number}
                      onClick={() => setSelectedRoom(room)}
                      whileHover={{ scale: 1.03, y: -4, rotate: 0.4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`border-4 border-black p-5  cursor-pointer shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] transition-all ${statusBg}`}
                    >
                      {/* Room Number Header */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-base font-heading font-black text-black leading-none">
                          Room {room.number}
                        </span>
                        <div className={`p-1.5 border-2 ${statusBorder}  ${statusBg} ${iconColor}`}>
                          {icon}
                        </div>
                      </div>

                      {/* Room Stats  each on its own line */}
                      <div className="space-y-2 text-sm font-bold">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Capacity</span>
                          <span className="text-black">{room.capacity} beds</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Occupied</span>
                          <span className="text-black">{room.occupied}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Vacant</span>
                          <span className="font-black text-black">{Math.max(0, room.capacity - room.occupied)}</span>
                        </div>
                      </div>

                      {/* Status badge */}
                      <div className="mt-4 pt-3 border-t border-black/10">
                        <span className={`inline-block px-2.5 py-1  border-2 ${statusBorder} text-[11px] font-black uppercase ${statusTextColor}`}>
                          {statusText}
                        </span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Modals & Dialogs */}
      <AnimatePresence>
        {/* Selected Room Detail Drawer/Modal */}
        {selectedRoom && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoom(null)}
              className="absolute inset-0 bg-black/50"
            />
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-md p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black"
            >
              <h4 className="text-2xl font-heading font-black mb-4"> Room {selectedRoom.number} Details</h4>
              <div className="space-y-3 font-bold text-base mb-6">
                <div className="flex justify-between border-b-[2px] border-black/10 py-1.5">
                  <span className="text-gray-500">Floor:</span>
                  <span>{selectedRoom.floor}</span>
                </div>
                <div className="flex justify-between border-b-[2px] border-black/10 py-1.5">
                  <span className="text-gray-500">Capacity:</span>
                  <span>{selectedRoom.capacity} Beds</span>
                </div>
                <div className="flex justify-between border-b-[2px] border-black/10 py-1.5">
                  <span className="text-gray-500">Occupancy status:</span>
                  <span className="capitalize">{selectedRoom.status}</span>
                </div>
                <div className="flex flex-col border-b-[2px] border-black/10 py-1.5">
                  <span className="text-gray-500 mb-1.5">Current Occupants ({selectedRoom.occupied}):</span>
                  {selectedRoom.students.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedRoom.students.map((student, i) => (
                        <span key={i} className="px-2.5 py-1 border-2 border-black  bg-[#FFF8E7] text-sm">
                          {student}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-400 italic text-sm">No occupants allocated</span>
                  )}
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="px-5 py-2.5 border-4 border-black  bg-[#FFD93D] text-black font-heading font-black shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Allocate Room Modal */}
        {activeModal === 'allocate' && (
          <AllocateModal
            rooms={rooms.filter(r => r.status !== 'Full' && r.status !== 'Maintenance')}
            onClose={() => setActiveModal(null)}
            onSubmit={handleAllocate}
          />
        )}

        {/* Transfer Student Modal */}
        {activeModal === 'transfer' && (
          <TransferModal
            rooms={rooms}
            onClose={() => setActiveModal(null)}
            onSubmit={handleTransfer}
          />
        )}

        {/* Room History Modal */}
        {activeModal === 'history' && (
          <RoomHistoryModal
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// Sub-modals Code
function AllocateModal({ rooms, onClose, onSubmit }: any) {
  const [studentName, setStudentName] = useState('')
  const [selectedRoomNum, setSelectedRoomNum] = useState(rooms[0]?.number || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentName) {
      alert('Please fill out student name!')
      return
    }
    onSubmit(selectedRoomNum, studentName)
  }

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-md p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold"
      >
        <h4 className="text-2xl font-heading font-black mb-4"> Allocate Bed Space</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Student Name</label>
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full px-4 py-2 border-4 border-black  focus:outline-none focus:bg-[#FFF8E7]"
              placeholder="e.g. Varun Dhawan"
            />
          </div>
          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Select Available Room</label>
            <select
              value={selectedRoomNum}
              onChange={(e) => setSelectedRoomNum(e.target.value)}
              className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
            >
              {rooms.map((r: any) => (
                <option key={r.number} value={r.number}>
                  Room {r.number} ({r.capacity - r.occupied} spaces vacant)
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t-4 border-black/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-4 border-black  bg-white hover:bg-gray-100 transition-all cursor-pointer font-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 border-4 border-black  bg-[#6BCB77] text-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer font-black"
            >
              Allocate
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

function TransferModal({ rooms, onClose, onSubmit }: any) {
  const [studentName, setStudentName] = useState('')
  const [fromRoom, setFromRoom] = useState('')
  const [toRoom, setToRoom] = useState('')

  // Dynamically pull candidate source rooms that have occupants
  const occupiedRooms = rooms.filter((r: any) => r.occupied > 0)
  // Target rooms with vacant spots
  const availableRooms = rooms.filter((r: any) => r.status === 'Available')

  // Find candidate students when fromRoom is chosen
  const occupants = rooms.find((r: any) => r.number === fromRoom)?.students || []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentName || !fromRoom || !toRoom) {
      alert('Please fill out all fields!')
      return
    }
    if (fromRoom === toRoom) {
      alert('Source and target rooms must be different!')
      return
    }
    onSubmit(fromRoom, toRoom, studentName)
  }

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-md p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold"
      >
        <h4 className="text-2xl font-heading font-black mb-4"> Transfer Student</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Select Source Room</label>
            <select
              value={fromRoom}
              onChange={(e) => {
                setFromRoom(e.target.value)
                setStudentName('')
              }}
              className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
            >
              <option value="">Select Room</option>
              {occupiedRooms.map((r: any) => (
                <option key={r.number} value={r.number}>
                  Room {r.number} ({r.occupied} occupants)
                </option>
              ))}
            </select>
          </div>

          {fromRoom && (
            <div>
              <label className="block text-sm font-black mb-1.5 uppercase">Select Student</label>
              <select
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
              >
                <option value="">Select Student</option>
                {occupants.map((s: string) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Select Destination Room</label>
            <select
              value={toRoom}
              onChange={(e) => setToRoom(e.target.value)}
              className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
            >
              <option value="">Select Room</option>
              {availableRooms.map((r: any) => (
                <option key={r.number} value={r.number}>
                  Room {r.number} ({r.capacity - r.occupied} spaces vacant)
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t-4 border-black/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-4 border-black  bg-white hover:bg-gray-100 transition-all cursor-pointer font-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 border-4 border-black  bg-[#FFD93D] text-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer font-black"
            >
              Transfer
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

function RoomHistoryModal({ onClose }: any) {
  const mockHistory = [
    { date: 'June 10, 2026', room: '301', action: 'Allocated Amit Sharma', admin: 'Hostel Admin' },
    { date: 'June 08, 2026', room: '405', action: 'Transferred Priya Patel in from Room 102', admin: 'Hostel Admin' },
    { date: 'June 05, 2026', room: '106', action: 'Changed status to Maintenance', admin: 'Hostel Warden' },
    { date: 'May 28, 2026', room: '202', action: 'Deallocated Arjun Roy', admin: 'Hostel Admin' },
  ]

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold"
      >
        <h4 className="text-2xl font-heading font-black mb-4"> Allocation History Log</h4>
        
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {mockHistory.map((h, i) => (
            <div key={i} className="p-3 border-[2.5px] border-black  bg-[#FFF8E7] text-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-gray-500">{h.date}</span>
                <span className="text-xs bg-[#4D96FF] px-2 py-0.5 border border-black  font-black">
                  Room {h.room}
                </span>
              </div>
              <p className="text-black font-black text-base my-1.5">{h.action}</p>
              <div className="text-xs text-gray-500">Performed by: {h.admin}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-6 pt-4 border-t-4 border-black/10">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border-4 border-black  bg-[#4D96FF] text-black font-heading font-black shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  )
}
