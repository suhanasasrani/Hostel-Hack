'use client'

import { motion } from 'framer-motion'
import { AlertCircle, Calendar, Users, Home, TrendingUp, UtensilsCrossed } from 'lucide-react'
import StudentQRCard from '@/components/ai/StudentQRCard'
import { useUserName, getUserFirstName } from '@/lib/use-user-name'

export default function StudentDashboard() {
  const userName = useUserName()
  const firstName = getUserFirstName(userName)
  const stats = [
    { icon: Home, title: 'Room', value: '301-A', color: 'bg-slate-100', iconColor: 'text-blue-400' },
    { icon: TrendingUp, title: 'Fee Status', value: 'Paid', color: 'bg-slate-100', iconColor: 'text-green-400' },
    { icon: AlertCircle, title: 'Complaints', value: '2', color: 'bg-slate-100', iconColor: 'text-red-400' },
    { icon: Calendar, title: 'Leave', value: '1', color: 'bg-slate-100', iconColor: 'text-orange-400' },
    { icon: Users, title: 'Visitors', value: '3', color: 'bg-slate-100', iconColor: 'text-purple-400' },
  ]

  const activities = [
    { type: 'Complaint', action: 'Complaint Submitted', date: 'Today at 10:30 AM', status: 'In Progress' },
    { type: 'Fee', action: 'Fee Paid (15,000)', date: 'Yesterday at 2:15 PM', status: 'Success' },
    { type: 'Leave', action: 'Leave Approved', date: '2 days ago', status: 'Approved' },
    { type: 'Visitor', action: 'Visitor Approved', date: '3 days ago', status: 'Approved' },
  ]

  const updates = [
    { text: 'Hostel maintenance Saturday 10 AM', color: 'bg-pink-200' },
    { text: 'WiFi password: HostelWiFi2026', color: 'bg-pink-200' },
    { text: 'Hostel fest registration open', color: 'bg-pink-200' },
    { text: 'Water shut down Wed 8-10 AM', color: 'bg-pink-200' },
  ]

  const messMenu = [
    { meal: 'Breakfast', items: 'Poha, Bread, Butter, Tea', color: 'bg-slate-100', accentColor: 'border-t-4 border-black' },
    { meal: 'Lunch', items: 'Dal Makhani, Basmati Rice, Roti, Salad', color: 'bg-slate-100', accentColor: 'border-t-4 border-black' },
    { meal: 'Snacks', items: 'Samosa, Tea, Biscuits', color: 'bg-slate-100', accentColor: 'border-t-4 border-black' },
    { meal: 'Dinner', items: 'Paneer Tikka, Naan, Dal, Raita', color: 'bg-slate-100', accentColor: 'border-t-4 border-black' },
  ]

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="neo-card bg-gradient-to-r from-blue-100 to-slate-100 border-4 border-black"
      >
        <div>
          <h1 className="dashboard-heading font-heading font-black">Welcome back, {firstName}</h1>
          <p className="text-xs sm:text-sm font-bold text-gray-700 mt-1 break-words">Room 301-A · Floor 3 · Status: Active</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {stats.map((card, i) => {
          const Icon = card.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`neo-card ${card.color} border-4 border-black p-3`}
            >
              <Icon size={20} className={`${card.iconColor} mb-2`} />
              <p className="text-xs font-bold text-gray-700 mb-1">{card.title}</p>
              <p className="text-xl font-heading font-black text-black">{card.value}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Main Content - Activity + Mess Menu */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 neo-card bg-white border-4 border-black"
        >
          <h2 className="text-2xl font-heading font-black mb-4 pb-3 border-b-4 border-black">Recent Activity</h2>
          <div className="space-y-2">
            {activities.map((activity, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 border-2 border-black">
                <div className="w-8 h-8 bg-yellow-300 neo-border flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-black">{activity.type[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{activity.action}</p>
                  <p className="text-xs text-gray-600">{activity.date}</p>
                </div>
                <span className={`text-xs font-black px-2 py-1 neo-border flex-shrink-0 ${
                  activity.status === 'Success' || activity.status === 'Approved'
                    ? 'bg-green-300'
                    : 'bg-orange-300'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sticky Notes Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="bg-orange-200 border-4 border-black p-3 mb-1">
            <h3 className="text-lg font-heading font-black">Notifications</h3>
          </div>
          {updates.map((update, i) => (
            <motion.div
              key={i}
              initial={{ rotate: -2 + i % 2 * 4 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className={`neo-card ${update.color} border-4 border-black p-4 min-h-24 flex items-center justify-center`}
            >
              <p className="font-bold text-center text-sm leading-snug">{update.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* QR Gate Pass + Mess Menu */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1">
          <StudentQRCard />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="lg:col-span-3 neo-card bg-white border-4 border-black"
        >
          <h2 className="text-2xl font-heading font-black mb-4 pb-3 border-b-4 border-black flex items-center gap-2">
            <UtensilsCrossed size={24} />
            Today&apos;s Menu
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {messMenu.map((menu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`neo-card ${menu.color} ${menu.accentColor} border-4 border-black p-4`}
              >
                <p className="font-black text-lg mb-3 text-center text-black">{menu.meal}</p>
                <p className="text-xs font-bold text-gray-700 leading-snug">{menu.items}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
