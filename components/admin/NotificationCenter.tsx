"use client"

import { BellRing, Check, ShieldAlert, CreditCard, UserPlus, FileCheck } from 'lucide-react'

export default function NotificationCenter() {
  const activities = [
    {
      id: 1,
      type: 'registration',
      title: 'Student Registered',
      desc: 'Varun Dhawan added to Block A, Room 104.',
      time: '12 mins ago',
      color: '#BFDBFE',
      icon: <UserPlus size={16} />
    },
    {
      id: 2,
      type: 'payment',
      title: 'Fee Received',
      desc: 'Amit Sharma paid room rent 12,000.',
      time: '34 mins ago',
      color: '#BBF7D0',
      icon: <CreditCard size={16} />
    },
    {
      id: 3,
      type: 'complaint',
      title: 'Complaint Resolved',
      desc: 'Water leakage issue in Room 302 marked resolved.',
      time: '1 hour ago',
      color: '#FEF08A',
      icon: <Check size={16} />
    },
    {
      id: 4,
      type: 'visitor',
      title: 'Visitor Approved',
      desc: 'Guest entry approved for Room 205 (John Doe).',
      time: '2 hours ago',
      color: '#FED7AA',
      icon: <FileCheck size={16} />
    },
    {
      id: 5,
      type: 'leave',
      title: 'Leave Approved',
      desc: 'Weekend pass approved for Rahul Verma (Room 312).',
      time: '5 hours ago',
      color: '#FBCFE8',
      icon: <FileCheck size={16} />
    },
  ]

  return (
    <div className="neo-card p-6  bg-white border-[4px] border-black">
      <div className="flex items-center gap-2 mb-4 border-b-[2.5px] border-black pb-2 text-black">
        <BellRing size={20} className="text-[#F9A8D4]" />
        <h3 className="font-heading font-black text-lg">Notification Center</h3>
      </div>
      <div className="space-y-3.5">
        {activities.map((act) => (
          <div
            key={act.id}
            className="p-3 border-[2.5px] border-black  bg-white hover:bg-gray-50 shadow-[4px_4px_0_#111111] hover:-translate-y-0.5 transition-all flex items-start gap-3 text-black font-bold cursor-default"
          >
            <div
              className="w-8 h-8  border-2 border-black flex items-center justify-center flex-shrink-0 text-black shadow-[1px_1px_0_#111111]"
              style={{ backgroundColor: act.color }}
            >
              {act.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-sm font-heading font-black">{act.title}</span>
                <span className="text-[10px] text-gray-500 font-mono flex-shrink-0">{act.time}</span>
              </div>
              <p className="text-xs text-gray-600 font-bold leading-normal truncate">{act.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
