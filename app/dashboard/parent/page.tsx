'use client'

import { motion } from 'framer-motion'
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Bell,
  User,
  Calendar,
  Home,
  PhoneCall,
  Heart,
  ArrowRight,
} from 'lucide-react'
import { useState } from 'react'
import { getParentDashboardSummary } from '@/lib/actions/admin'
import { useChildStudentId } from '@/lib/use-child-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'

export default function ParentDashboard() {
  const [selectedMetric, setSelectedMetric] = useState('attendance')
  const childId = useChildStudentId()

  const [studentData, setStudentData] = useState({
    name: 'Amit Sharma',
    studentId: '2024300218',
    photo: '',
    room: '101',
    block: 'Block A',
    year: '2nd Year',
    branch: 'Computer Science',
  })

  const [statusData, setStatusData] = useState({
    currentStatus: 'Inside Hostel',
    lastEntry: '13 Jun 2026 - 2:15 PM',
    lastExit: '12 Jun 2026 - 11:30 PM',
    attendance: 94,
    feeStatus: 'Paid',
    activeComplaints: 1,
    leaveStatus: 'Pending — Family function (14–16 Jun)',
  })

  useSafeAsyncEffect(async (isActive) => {
    if (!childId) return
    const res = await getParentDashboardSummary(childId)
    if (!isActive()) return
    if (res.success && res.data?.profile) {
      const p = res.data.profile
      setStudentData({
        name: p.name,
        studentId: p.student_id,
        photo: '',
        room: p.room_number,
        block: `Block ${p.hostel_block}`,
        year: `${p.year}${p.year === 1 ? 'st' : p.year === 2 ? 'nd' : p.year === 3 ? 'rd' : 'th'} Year`,
        branch: p.branch,
      })
      setStatusData((s) => ({
        ...s,
        activeComplaints: res.data!.activeComplaints,
        leaveStatus: res.data!.pendingLeave,
        feeStatus: res.data!.feeStatus,
      }))
    }
  }, [childId])

  const todaySummary = [
    { label: 'Checked In', value: 'Yes', color: 'green' },
    { label: 'Mess Attendance', value: '3/4 meals', color: 'blue' },
    { label: 'Recent Activity', value: '2:30 PM - Dining Hall', color: 'purple' },
    { label: 'Status', value: 'Active', color: 'green' },
  ]

  const quickActions = [
    { icon: DollarSign, label: 'Pay Fees', href: '/dashboard/parent/fees' },
    { icon: PhoneCall, label: 'Contact Warden', href: '/dashboard/parent/communication' },
    { icon: AlertCircle, label: 'View Complaints', href: '/dashboard/parent/complaints' },
    { icon: Calendar, label: 'Leave Requests', href: '/dashboard/parent/leaves' },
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
        <h1 className="dashboard-heading font-heading font-black">Parent Portal</h1>
        <p className="text-gray-600 text-lg mt-2">Monitor your child&apos;s hostel life with transparency and care</p>
      </motion.div>

      {/* Top Status Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">CURRENT STATUS</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{statusData.currentStatus}</p>
          <p className="text-xs text-gray-600 mt-2">{statusData.lastEntry}</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">ATTENDANCE</p>
            <TrendingUp size={20} className="text-green-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{statusData.attendance}%</p>
          <p className="text-xs text-gray-600 mt-2">This month</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-emerald-100 to-emerald-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">FEE STATUS</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{statusData.feeStatus}</p>
          <p className="text-xs text-gray-600 mt-2">All payments current</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-purple-100 to-purple-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">COMPLAINTS</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{statusData.activeComplaints}</p>
          <p className="text-xs text-gray-600 mt-2">No active issues</p>
        </motion.div>
      </motion.div>

      {/* Student Card & Today's Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Student Card */}
        <motion.div
          variants={itemVariants}
          className="neo-card bg-gradient-to-br from-blue-50 to-purple-50"
        >
          <div className="text-center mb-6">
            <div className="text-6xl mb-3">{studentData.photo}</div>
            <h2 className="text-xl font-heading font-black text-gray-900">{studentData.name}</h2>
            <p className="text-sm font-bold text-gray-600">{studentData.studentId}</p>
          </div>

          <div className="space-y-3">
            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">ROOM</p>
              <p className="font-heading font-black text-gray-900 text-lg">{studentData.room}</p>
            </div>

            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">BLOCK</p>
              <p className="font-bold text-gray-900">{studentData.block}</p>
            </div>

            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">YEAR</p>
              <p className="font-bold text-gray-900">{studentData.year}</p>
            </div>

            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">BRANCH</p>
              <p className="font-bold text-gray-900 text-sm">{studentData.branch}</p>
            </div>
          </div>
        </motion.div>

        {/* Today's Summary */}
        <motion.div variants={itemVariants} className="lg:col-span-2 neo-card">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Today&apos;s Summary</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {todaySummary.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className={`neo-border p-4 ${
                  item.color === 'green'
                    ? 'bg-green-50'
                    : item.color === 'blue'
                    ? 'bg-blue-50'
                    : 'bg-purple-50'
                }`}
              >
                <p className="text-xs font-bold text-gray-600 mb-1">{item.label}</p>
                <p className="font-heading font-black text-gray-900 text-lg">{item.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Hostel Health Score */}
          <div className="neo-border bg-gradient-to-r from-amber-50 to-orange-50 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-bold text-gray-900">Hostel Health Score</p>
              <Heart size={20} className="text-red-500" />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-4xl font-heading font-black text-orange-600">8.6</p>
              <p className="text-sm text-gray-600">/10 - Excellent</p>
            </div>
            <div className="w-full bg-gray-200 h-3 neo-border overflow-hidden mt-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '86%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-orange-400"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon
            return (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="neo-border p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <Icon size={24} className="text-blue-600 mb-2" />
                <p className="font-bold text-gray-900">{action.label}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                  <span>Go to page</span>
                  <ArrowRight size={14} />
                </div>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      {/* Recent Activities & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <motion.div variants={itemVariants} className="neo-card">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Recent Activities</h3>
          <div className="space-y-3">
            {[
              { time: '2:30 PM', activity: 'Visited Dining Hall', icon: '' },
              { time: '1:15 PM', activity: 'Checked into Hostel', icon: '' },
              { time: 'Yesterday 11:30 PM', activity: 'Left Hostel', icon: '' },
              { time: 'Oct 21, 3:20 PM', activity: 'Checked into Hostel', icon: '' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="neo-border p-3 flex items-center gap-4"
              >
                <div className="text-2xl">{item.icon}</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{item.activity}</p>
                  <p className="text-xs text-gray-600">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Announcements */}
        <motion.div variants={itemVariants} className="neo-card">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Announcements</h3>
          <div className="space-y-3">
            {[
              { title: 'Maintenance Update', date: 'Today', priority: 'high', icon: '' },
              { title: 'New Mess Menu', date: 'Yesterday', priority: 'normal', icon: '' },
              { title: 'Internet Upgrade', date: 'Oct 21', priority: 'normal', icon: '' },
              { title: 'Weekend Sports', date: 'Oct 20', priority: 'low', icon: '' },
            ].map((ann, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`neo-border p-3 flex items-start gap-3 ${
                  ann.priority === 'high' ? 'bg-red-50' : ann.priority === 'normal' ? 'bg-blue-50' : 'bg-gray-50'
                }`}
              >
                <div className="text-2xl flex-shrink-0">{ann.icon}</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{ann.title}</p>
                  <p className="text-xs text-gray-600">{ann.date}</p>
                </div>
                <div
                  className={`text-xs font-bold px-2 py-1 neo-border ${
                    ann.priority === 'high'
                      ? 'bg-red-300 text-red-900'
                      : ann.priority === 'normal'
                      ? 'bg-blue-300 text-blue-900'
                      : 'bg-gray-300 text-gray-900'
                  }`}
                >
                  {ann.priority}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Emergency Support */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-red-50 to-orange-50 neo-border border-red-300">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-heading font-black text-red-700">24/7 Emergency Support</h3>
            <p className="text-sm text-gray-600 mt-1">Always available for your peace of mind</p>
          </div>
          <AlertCircle size={32} className="text-red-600" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="neo-border bg-white p-4">
            <p className="text-xs font-bold text-gray-600 mb-2">WARDEN</p>
            <p className="font-bold text-gray-900">+91 9876 543 210</p>
            <button className="neo-button-secondary w-full text-xs mt-3">Call Now</button>
          </div>

          <div className="neo-border bg-white p-4">
            <p className="text-xs font-bold text-gray-600 mb-2">HOSTEL ADMIN</p>
            <p className="font-bold text-gray-900">admin@hostel.edu</p>
            <button className="neo-button-secondary w-full text-xs mt-3">Email Now</button>
          </div>

          <div className="neo-border bg-white p-4">
            <p className="text-xs font-bold text-gray-600 mb-2">MEDICAL EMERGENCY</p>
            <p className="font-bold text-gray-900">100 / 112</p>
            <button className="neo-button-secondary w-full text-xs mt-3">Emergency</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
