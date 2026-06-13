'use client'

import { motion } from 'framer-motion'
import { Home, Wifi, Bath, BookOpen, Box } from 'lucide-react'

export default function MyRoomPage() {
  const roomInfo = {
    number: '101',
    building: 'Block A',
    floor: 1,
    bed: 'Bed 1',
    type: 'Double Occupancy',
    occupancy: '2/2 Occupied',
  }

  const roommate = {
    name: 'Vikram Joshi',
    branch: 'Computer Science',
    year: '2nd Year',
    roll: '2024300195',
  }

  const facilities = [
    { icon: Wifi, name: 'WiFi', available: true },
    { icon: Bath, name: 'Attached Washroom', available: true },
    { icon: BookOpen, name: 'Study Table', available: true },
    { icon: Box, name: 'Cupboard', available: true },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2">My Room</h1>
        <p className="text-muted-foreground text-lg">Your allocated hostel room at HostelOS</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="neo-card bg-white border-4 border-black p-8"
      >
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="text-6xl font-heading font-black text-black mb-2">Room {roomInfo.number}</div>
            <p className="text-muted-foreground text-lg font-semibold">
              {roomInfo.building} · Floor {roomInfo.floor}
            </p>
          </div>
          <div className="p-4 bg-secondary/10 rounded-lg">
            <Home size={56} className="text-secondary" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Bed', value: roomInfo.bed },
            { label: 'Type', value: roomInfo.type },
            { label: 'Occupancy', value: roomInfo.occupancy },
            { label: 'Block', value: roomInfo.building },
          ].map((item, i) => (
            <div key={i} className="bg-muted border-2 border-black p-4">
              <p className="text-muted-foreground text-xs font-bold uppercase tracking-wide">{item.label}</p>
              <p className="text-black text-base font-black mt-2">{item.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div>
        <h2 className="text-3xl font-heading font-black mb-6 text-black">Room Facilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilities.map((facility, i) => {
            const Icon = facility.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="neo-card bg-white border-4 border-black p-6 flex flex-col items-center text-center"
              >
                <div className={`p-3 rounded-lg mb-4 ${facility.available ? 'bg-green-100' : 'bg-muted'}`}>
                  <Icon size={32} className={facility.available ? 'text-green-600' : 'text-muted-foreground'} />
                </div>
                <p className="font-bold text-black text-sm">{facility.name}</p>
                <p className={`text-xs font-semibold mt-2 ${facility.available ? 'text-green-600' : 'text-muted-foreground'}`}>
                  Available
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-heading font-black mb-6 text-black">Roommate</h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="neo-card bg-white border-4 border-black p-6 max-w-lg"
        >
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 bg-[#D1FAE5] border-4 border-black flex items-center justify-center font-heading font-black text-xl flex-shrink-0">
              VJ
            </div>
            <div>
              <h3 className="text-xl font-heading font-black text-black">{roommate.name}</h3>
              <p className="text-muted-foreground text-sm font-medium mt-1">{roommate.branch}</p>
              <p className="text-muted-foreground text-xs font-medium">{roommate.year}</p>
              <p className="text-xs font-bold text-gray-500 mt-2">Roll: {roommate.roll}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="neo-card bg-[#F0FDF4] border-4 border-black p-5"
      >
        <p className="text-sm font-bold text-gray-700">
          Need to change your room? Visit the warden office or submit a request through the complaints portal with category &quot;Room allocation&quot;.
        </p>
      </motion.div>
    </div>
  )
}
