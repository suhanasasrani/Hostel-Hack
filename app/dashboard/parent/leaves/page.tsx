'use client'

import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, AlertCircle, Clock, Home, Plane } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { getStudentLeaveRequests } from '@/lib/actions/leave-requests'
import { useChildStudentId } from '@/lib/use-child-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatLeaveStatus, formatDate, daysBetween } from '@/lib/format-request'

type LeaveItem = {
  id: string
  fromDate: string
  toDate: string
  reason: string
  days: number
  status: string
  travelDetails: string
  appliedDate: string
}

export default function LeavesPage() {
  const childId = useChildStudentId()
  const [leaves, setLeaves] = useState<LeaveItem[]>([])
  const [loading, setLoading] = useState(true)

  useSafeAsyncEffect(async (isActive) => {
    if (!childId) return
    const res = await getStudentLeaveRequests(childId)
    if (!isActive()) return
    if (res.success && res.data) {
      setLeaves(
        res.data.map((raw) => {
          const r = raw as Record<string, unknown>
          return {
            id: String(r.id),
            fromDate: formatDate(String(r.from_date)),
            toDate: formatDate(String(r.to_date)),
            reason: String(r.reason ?? ''),
            days: daysBetween(String(r.from_date), String(r.to_date)),
            status: formatLeaveStatus(String(r.status)),
            travelDetails: String(r.destination ?? '—'),
            appliedDate: formatDate(String(r.created_at)),
          }
        })
      )
    }
    setLoading(false)
  }, [childId])

  const leaveStats = useMemo(() => ({
    pending: leaves.filter((l) => l.status === 'Pending').length,
    approved: leaves.filter((l) => l.status === 'Approved').length,
    rejected: leaves.filter((l) => l.status === 'Rejected').length,
    totalDays: leaves.filter((l) => l.status === 'Approved').reduce((s, l) => s + l.days, 0),
  }), [leaves])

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
      <motion.div variants={itemVariants} className="flex items-start justify-between">
        <div>
          <h1 className="dashboard-heading font-heading font-black">Leave Requests</h1>
          <p className="text-gray-600 text-lg mt-2">Your child&apos;s leave requests from HostelOS</p>
        </div>
      </motion.div>

      {loading && <p className="text-sm font-bold text-gray-500">Loading leaves…</p>}

      {/* Leave Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">APPROVED LEAVES</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{leaveStats.approved}</p>
          <p className="text-xs text-gray-600 mt-2">approved this year</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-orange-100 to-orange-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PENDING REQUESTS</p>
            <Clock size={20} className="text-orange-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{leaveStats.pending}</p>
          <p className="text-xs text-gray-600 mt-2">awaiting approval</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-purple-100 to-purple-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">TOTAL DAYS</p>
            <Plane size={20} className="text-purple-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{leaveStats.totalDays}</p>
          <p className="text-xs text-gray-600 mt-2">days away approved</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-red-100 to-red-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">REJECTED</p>
            <AlertCircle size={20} className="text-red-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{leaveStats.rejected}</p>
          <p className="text-xs text-gray-600 mt-2">rejected requests</p>
        </motion.div>
      </motion.div>

      {/* Leave Calendar Info */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-heading font-black mb-2">Leave Calendar</h3>
            <p className="text-sm text-gray-600">Next approved leave: 25 Oct - 28 Oct 2024 (Birthday celebration)</p>
          </div>
          <Calendar size={32} className="text-blue-600" />
        </div>
      </motion.div>

      {/* Leave History */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Leave History</h3>

        <div className="space-y-4">
          {leaves.map((leave, idx) => (
            <motion.div
              key={leave.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`neo-border p-4 ${
                leave.status === 'Approved'
                  ? 'bg-green-50'
                  : leave.status === 'Pending'
                  ? 'bg-orange-50'
                  : 'bg-red-50'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={18} className="text-gray-600" />
                    <p className="font-heading font-black text-gray-900">
                      {leave.fromDate} to {leave.toDate}
                    </p>
                    <span className="text-xs font-bold bg-white px-2 py-1 neo-border">
                      {leave.days} days
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 font-bold">{leave.reason}</p>
                </div>
                <span className={`neo-border px-3 py-1 text-xs font-bold ${
                  leave.status === 'Approved'
                    ? 'bg-green-400 text-green-900'
                    : leave.status === 'Pending'
                    ? 'bg-orange-400 text-orange-900'
                    : 'bg-red-400 text-red-900'
                }`}>
                  {leave.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <Home size={16} className="text-gray-600 flex-shrink-0 mt-1" />
                  <div className="text-sm">
                    <p className="text-xs font-bold text-gray-600">TRAVEL DETAILS</p>
                    <p className="text-gray-900">{leave.travelDetails}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-600">APPROVED BY</p>
                  <p className="text-sm text-gray-900">Hostel warden</p>
                  <p className="text-xs text-gray-600 mt-1">Applied: {leave.appliedDate}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Leave Policy Info */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-amber-50 to-orange-50">
        <h3 className="text-lg font-heading font-black mb-4 flex items-center gap-2">
          <AlertCircle size={24} className="text-amber-600" />
          Leave Policy Guidelines
        </h3>
        <div className="space-y-2 text-sm">
          <p className="text-gray-700"> Maximum 30 days leave per academic year</p>
          <p className="text-gray-700"> Minimum 5 days notice required for regular leave</p>
          <p className="text-gray-700"> Emergency leave approved by warden within 24 hours</p>
          <p className="text-gray-700"> Medical leave requires medical certificate</p>
          <p className="text-gray-700"> Leave during exams not allowed without special approval</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
