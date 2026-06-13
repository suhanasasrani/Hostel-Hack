"use client"

import { motion } from 'framer-motion'
import { Users, CalendarOff, AlertCircle, UserCheck, Clock, ShieldAlert, CheckCircle, ClipboardList, LogIn, UserX, TrendingUp } from 'lucide-react'

const ACTIVITIES = [
  { time: '08:12', type: 'checkin',   text: 'Rahul Verma returned from weekend leave',    color: '#BBF7D0' },
  { time: '08:45', type: 'visitor',   text: 'Visitor approved  Priya Patel, Room 301',   color: '#BAE6FD' },
  { time: '09:10', type: 'complaint', text: 'New complaint: Water leakage  Room 208',    color: '#FECACA' },
  { time: '09:30', type: 'leave',     text: 'Leave request: Amit Sharma  2 days',        color: '#FDE68A' },
  { time: '10:05', type: 'sos',       text: 'SOS cleared  Room 405 (false alarm)',       color: '#E9D5FF' },
  { time: '10:45', type: 'checkin',   text: 'Sana Khan checked out via Gate A',           color: '#BBF7D0' },
]

const STAT_CARDS = [
  { title: 'Students Present', value: '1,247', color: '#BBF7D0', shadow: '#86EFAC', icon: <Users size={20} className="text-emerald-600" /> },
  { title: 'Students On Leave', value: '38',   color: '#FDE68A', shadow: '#FCD34D', icon: <CalendarOff size={20} className="text-amber-600" /> },
  { title: 'Pending Complaints', value: '14',  color: '#FECACA', shadow: '#FCA5A5', icon: <AlertCircle size={20} className="text-rose-600" /> },
  { title: 'Visitors Today', value: '22',      color: '#BAE6FD', shadow: '#7DD3FC', icon: <UserCheck size={20} className="text-sky-600" /> },
  { title: 'Pending Approvals', value: '9',    color: '#E9D5FF', shadow: '#C4B5FD', icon: <Clock size={20} className="text-violet-600" /> },
  { title: 'SOS Alerts', value: '0',           color: '#F1F5F9', shadow: '#CBD5E1', icon: <ShieldAlert size={20} className="text-slate-400" /> },
]

const QUICK_ACTIONS = [
  { label: 'Approve Leave',      color: '#FDE68A', border: '#FCD34D', shadow: '#FCD34D' },
  { label: 'Approve Visitor',    color: '#BAE6FD', border: '#7DD3FC', shadow: '#7DD3FC' },
  { label: 'Create Announcement',color: '#BBF7D0', border: '#86EFAC', shadow: '#86EFAC' },
  { label: 'View Complaints',    color: '#FECACA', border: '#FCA5A5', shadow: '#FCA5A5' },
  { label: 'Generate Report',    color: '#E9D5FF', border: '#C4B5FD', shadow: '#C4B5FD' },
]

export default function WardenDashboard({ setActiveTab }: { setActiveTab: (t: string) => void }) {
  return (
    <div className="space-y-6">

      {/*  Stat Cards  */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {STAT_CARDS.map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ y: -3 }}
            className="border-[3.5px] border-black p-5  text-black"
            style={{ backgroundColor: card.color, boxShadow: `4px 4px 0 ${card.shadow}` }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black uppercase tracking-wide text-black/50">{card.title}</span>
              {card.icon}
            </div>
            <div className="text-3xl font-heading font-black">{card.value}</div>
          </motion.div>
        ))}
      </div>

      {/*  Quick Actions  */}
      <div className="neo-card p-5  bg-white">
        <h3 className="font-heading font-black text-lg mb-4 border-b-[2px] border-black pb-2"> Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {QUICK_ACTIONS.map((a) => (
            <motion.button
              key={a.label}
              whileHover={{ scale: 1.04, rotate: 0.5 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const map: Record<string, string> = {
                  'Approve Leave': 'leaves', 'Approve Visitor': 'visitors',
                  'Create Announcement': 'announcements', 'View Complaints': 'complaints',
                  'Generate Report': 'incidents',
                }
                setActiveTab(map[a.label])
              }}
              className="flex items-center gap-2 px-5 py-2.5 border-4 border-black  font-heading font-black text-sm text-black cursor-pointer transition-all"
              style={{ backgroundColor: a.color, boxShadow: `3px 3px 0 ${a.shadow}` }}
            >
              {a.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/*  3-col lower grid  */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Today's Activity Feed */}
        <div className="lg:col-span-2 neo-card p-6  bg-white">
          <h3 className="font-heading font-black text-lg mb-4 border-b-[2px] border-black pb-2"> Today's Activity Feed</h3>
          <div className="space-y-3">
            {ACTIVITIES.map((act, i) => (
              <div key={i} className="flex items-start gap-3 p-3  border-2 border-black shadow-[4px_4px_0_#111111] transition-all" style={{ backgroundColor: act.color + '55' }}>
                <span className="font-mono text-xs font-black text-gray-500 flex-shrink-0 mt-0.5">{act.time}</span>
                <div className="w-2 h-2  bg-black flex-shrink-0 mt-1.5" />
                <span className="text-sm font-bold text-black">{act.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hostel Status */}
        <div className="space-y-4">
          <div className="neo-card p-5  bg-white">
            <h3 className="font-heading font-black text-lg mb-4 border-b-[2px] border-black pb-2"> Hostel Status</h3>
            <div className="space-y-3">
              {[
                { label: 'Occupancy',        value: '94%',   color: '#BBF7D0' },
                { label: 'Security Status',  value: 'GREEN', color: '#BBF7D0' },
                { label: 'Complaints',       value: '14 Open',color: '#FECACA' },
                { label: 'Health Score',     value: '91/100', color: '#FDE68A' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between p-2.5  border-2 border-black" style={{ backgroundColor: row.color }}>
                  <span className="text-xs font-black uppercase">{row.label}</span>
                  <span className="font-heading font-black text-sm">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="neo-card p-5  bg-white">
            <h3 className="font-heading font-black text-lg mb-3 border-b-[2px] border-black pb-2"> Pending Actions</h3>
            <div className="space-y-2">
              {[
                { label: '5 Leave Requests',    tab: 'leaves',    color: '#FDE68A' },
                { label: '4 Visitor Requests',  tab: 'visitors',  color: '#BAE6FD' },
                { label: '3 Incident Reports',  tab: 'incidents', color: '#FECACA' },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => setActiveTab(item.tab)}
                  className="w-full flex items-center justify-between p-2.5  border-2 border-black shadow-[4px_4px_0_#111111] transition-all cursor-pointer font-bold text-sm text-black"
                  style={{ backgroundColor: item.color }}
                >
                  <span>{item.label}</span>
                  <span></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
