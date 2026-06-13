'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Calendar, Clock, CheckCircle2, LogOut, LogIn } from 'lucide-react'
import { useRef, useState } from 'react'

export default function AttendancePage() {
  const [selectedWeek, setSelectedWeek] = useState('current')
  const analyticsRef = useRef<HTMLDivElement>(null)
  const [showAnalytics, setShowAnalytics] = useState(false)

  const attendanceStats = {
    totalPresent: 24,
    totalAbsent: 1,
    leave: 4,
    percentage: 96,
    currentMonth: 'October 2024',
  }

  const hostelStatus = [
    { label: 'Currently Inside', value: 'Yes', icon: '', color: 'green' },
    { label: 'Last Entry', value: '22 Oct 2:15 PM', icon: '', color: 'blue' },
    { label: 'Last Exit', value: '21 Oct 11:30 PM', icon: '', color: 'orange' },
    { label: 'Avg Duration', value: '14.2 hrs/day', icon: '', color: 'purple' },
  ]

  const entryExitLogs = [
    { date: '22 Oct', time: '2:15 PM', type: 'entry', status: 'Success' },
    { date: '22 Oct', time: '12:30 AM', type: 'exit', status: 'Success' },
    { date: '21 Oct', time: '1:45 PM', type: 'entry', status: 'Success' },
    { date: '21 Oct', time: '11:30 PM', type: 'exit', status: 'Success' },
    { date: '20 Oct', time: '3:20 PM', type: 'entry', status: 'Success' },
    { date: '20 Oct', time: '11:15 PM', type: 'exit', status: 'Success' },
    { date: '19 Oct', time: 'Leave Approved', type: 'leave', status: 'Leave' },
    { date: '18 Oct', time: '2:45 PM', type: 'entry', status: 'Success' },
  ]

  const weeklyAttendance = [
    { day: 'Mon', present: true, time: '2:15 PM' },
    { day: 'Tue', present: true, time: '1:30 PM' },
    { day: 'Wed', present: true, time: '3:45 PM' },
    { day: 'Thu', present: false, time: 'Leave' },
    { day: 'Fri', present: true, time: '2:00 PM' },
    { day: 'Sat', present: true, time: '4:15 PM' },
    { day: 'Sun', present: true, time: '2:30 PM' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="dashboard-heading font-heading font-black">Attendance & Hostel Activity</h1>
        <p className="text-gray-600 text-lg mt-2">Monitor entry/exit logs and hostel presence</p>
      </motion.div>

      {/* Main Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">ATTENDANCE %</p>
            <TrendingUp size={20} className="text-green-600" />
          </div>
          <p className="text-4xl font-heading font-black text-gray-900">{attendanceStats.percentage}%</p>
          <p className="text-xs text-gray-600 mt-2">{attendanceStats.currentMonth}</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PRESENT</p>
            <CheckCircle2 size={20} className="text-blue-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{attendanceStats.totalPresent}</p>
          <p className="text-xs text-gray-600 mt-2">days in hostel</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-purple-100 to-purple-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">LEAVES</p>
            <Calendar size={20} className="text-purple-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{attendanceStats.leave}</p>
          <p className="text-xs text-gray-600 mt-2">approved leaves</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-orange-100 to-orange-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">ABSENT</p>
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{attendanceStats.totalAbsent}</p>
          <p className="text-xs text-gray-600 mt-2">unauthorized absence</p>
        </motion.div>
      </motion.div>

      {/* Current Hostel Status */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Current Hostel Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {hostelStatus.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className={`neo-border p-4 ${
                stat.color === 'green'
                  ? 'bg-green-50'
                  : stat.color === 'blue'
                  ? 'bg-blue-50'
                  : stat.color === 'orange'
                  ? 'bg-orange-50'
                  : 'bg-purple-50'
              }`}
            >
              <p className="text-xs font-bold text-gray-600 mb-2">{stat.label}</p>
              <p className="font-heading font-black text-gray-900 text-lg">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Attendance Overview */}
      <motion.div ref={analyticsRef} variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Weekly Attendance Overview</h3>
        <div className="grid grid-cols-7 gap-2">
          {weeklyAttendance.map((day, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className={`neo-border p-4 text-center ${
                day.present ? 'bg-green-100' : 'bg-orange-100'
              }`}
            >
              <p className="font-bold text-gray-900 text-sm">{day.day}</p>
              <div className="text-2xl my-2">{day.present ? '' : ''}</div>
              <p className="text-xs text-gray-600">{day.time}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Entry/Exit Logs */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Recent Entry/Exit Logs</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="neo-border border-b-4">
                <th className="text-left p-4 font-bold">Date & Time</th>
                <th className="text-left p-4 font-bold">Type</th>
                <th className="text-left p-4 font-bold">Status</th>
                <th className="text-left p-4 font-bold">Gate</th>
              </tr>
            </thead>
            <tbody>
              {entryExitLogs.map((log, idx) => (
                <tr key={idx} className="neo-border border-b-2 hover:bg-gray-50">
                  <td className="p-4">
                    <div>
                      <p className="font-bold text-gray-900">{log.date}</p>
                      <p className="text-sm text-gray-600">{log.time}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {log.type === 'entry' && <LogIn size={18} className="text-green-600" />}
                      {log.type === 'exit' && <LogOut size={18} className="text-blue-600" />}
                      {log.type === 'leave' && <Calendar size={18} className="text-purple-600" />}
                      <span className="font-bold text-sm">{log.type.charAt(0).toUpperCase() + log.type.slice(1)}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`neo-border px-3 py-1 text-xs font-bold ${
                      log.status === 'Success'
                        ? 'bg-green-300 text-green-900'
                        : 'bg-purple-300 text-purple-900'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-bold text-gray-700">Main Gate</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Attendance Trends Info */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-start gap-4">
          <div className="text-4xl"></div>
          <div>
            <h3 className="text-lg font-heading font-black text-gray-900 mb-2">Attendance Trends</h3>
            <p className="text-sm text-gray-600 mb-3">Your child has maintained excellent hostel attendance this month with an average of 14.2 hours per day. No unauthorized absences recorded.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setShowAnalytics(true)
                setTimeout(() => analyticsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
              }}
              className="neo-button-secondary text-sm"
            >
              View Detailed Analytics
            </motion.button>
          </div>
        </div>
      </motion.div>

      {showAnalytics && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="neo-card bg-white border-4 border-black p-6"
        >
          <h3 className="text-xl font-heading font-black mb-4">Detailed Attendance Analytics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {[
              { label: 'Monthly Attendance', value: `${attendanceStats.percentage}%` },
              { label: 'Days Present', value: String(attendanceStats.totalPresent) },
              { label: 'Days Absent', value: String(attendanceStats.totalAbsent) },
              { label: 'Approved Leaves', value: String(attendanceStats.leave) },
            ].map((item) => (
              <div key={item.label} className="neo-border p-4 bg-blue-50">
                <p className="text-xs font-bold text-gray-600">{item.label}</p>
                <p className="text-2xl font-heading font-black mt-1">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600">
            Average daily hostel presence: <strong>14.2 hours</strong>. Last entry today at 2:15 PM. No unauthorized absences this month.
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}
