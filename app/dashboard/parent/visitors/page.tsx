'use client'

import { motion } from 'framer-motion'
import { Users, Calendar, CheckCircle2, Clock, User, Phone } from 'lucide-react'
import { useMemo, useState } from 'react'
import { getStudentVisitors } from '@/lib/actions/visitors'
import { useChildStudentId } from '@/lib/use-child-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatVisitorStatus, formatDate } from '@/lib/format-request'

type VisitorItem = {
  id: string
  name: string
  relation: string
  date: string
  time: string
  status: string
  purpose: string
}

export default function VisitorsPage() {
  const childId = useChildStudentId()
  const [visitors, setVisitors] = useState<VisitorItem[]>([])
  const [loading, setLoading] = useState(true)

  useSafeAsyncEffect(async (isActive) => {
    if (!childId) return
    const res = await getStudentVisitors(childId)
    if (!isActive()) return
    if (res.success && res.data) {
      setVisitors(
        res.data.map((raw) => {
          const r = raw as Record<string, unknown>
          const st = formatVisitorStatus(String(r.status))
          return {
            id: String(r.id),
            name: String(r.visitor_name ?? ''),
            relation: String(r.relation ?? ''),
            date: formatDate(String(r.visit_date)),
            time: String(r.time_slot ?? 'TBD'),
            status: st === 'Visited' ? 'Completed' : st,
            purpose: String(r.purpose ?? ''),
          }
        })
      )
    }
    setLoading(false)
  }, [childId])

  const visitorStats = useMemo(() => ({
    parentVisits: visitors.filter((v) => /father|mother|parent/i.test(v.relation)).length,
    familyVisits: visitors.length,
    approved: visitors.filter((v) => v.status === 'Approved' || v.status === 'Completed').length,
    pending: visitors.filter((v) => v.status === 'Pending').length,
  }), [visitors])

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
          <h1 className="dashboard-heading font-heading font-black">Visitor History</h1>
          <p className="text-gray-600 text-lg mt-2">Visitor passes for your child</p>
        </div>
      </motion.div>

      {loading && <p className="text-sm font-bold text-gray-500">Loading visitors…</p>}

      {/* Visitor Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PARENT VISITS</p>
            <User size={20} className="text-blue-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{visitorStats.parentVisits}</p>
          <p className="text-xs text-gray-600 mt-2">this year</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">FAMILY VISITS</p>
            <Users size={20} className="text-green-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{visitorStats.familyVisits}</p>
          <p className="text-xs text-gray-600 mt-2">approved visits</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-purple-100 to-purple-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">TOTAL APPROVED</p>
            <CheckCircle2 size={20} className="text-purple-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{visitorStats.approved}</p>
          <p className="text-xs text-gray-600 mt-2">visitors approved</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-orange-100 to-orange-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PENDING</p>
            <Clock size={20} className="text-orange-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{visitorStats.pending}</p>
          <p className="text-xs text-gray-600 mt-2">awaiting approval</p>
        </motion.div>
      </motion.div>

      {/* Upcoming Approved Visits */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-50 to-emerald-50">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Upcoming Approved Visits</h3>
        <div className="space-y-3">
          {visitors
            .filter(v => v.status === 'Approved')
            .map((visit, idx) => (
              <motion.div
                key={visit.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="neo-border p-4 bg-white flex items-center justify-between"
              >
                <div>
                  <p className="font-heading font-black text-gray-900">{visit.name}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs bg-green-300 px-2 py-1 neo-border font-bold">
                      {visit.relation}
                    </span>
                    <span className="text-sm text-gray-600">{visit.date}  {visit.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{visit.purpose}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="neo-button-secondary text-sm"
                >
                  Notify
                </motion.button>
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* Visitor History */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Visitor History</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="neo-border border-b-4">
                <th className="text-left p-4 font-bold">Visitor</th>
                <th className="text-left p-4 font-bold">Relation</th>
                <th className="text-left p-4 font-bold">Date & Time</th>
                <th className="text-left p-4 font-bold">Purpose</th>
                <th className="text-left p-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {visitors.map((visit, idx) => (
                <tr key={idx} className="neo-border border-b-2 hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{visit.name}</p>
                  </td>
                  <td className="p-4">
                    <span className="text-xs font-bold bg-blue-100 px-2 py-1 neo-border">
                      {visit.relation}
                    </span>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{visit.date}</p>
                      <p className="text-xs text-gray-600">{visit.time}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-gray-700">{visit.purpose}</p>
                  </td>
                  <td className="p-4">
                    <span className={`neo-border px-3 py-1 text-xs font-bold ${
                      visit.status === 'Completed'
                        ? 'bg-green-300 text-green-900'
                        : visit.status === 'Approved'
                        ? 'bg-blue-300 text-blue-900'
                        : 'bg-orange-300 text-orange-900'
                    }`}>
                      {visit.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Visitor Guidelines */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-amber-50 to-orange-50">
        <h3 className="text-lg font-heading font-black mb-4">Visitor Guidelines</h3>
        <div className="space-y-2 text-sm">
          <p className="text-gray-700"> Visitor requests must be submitted 48 hours in advance</p>
          <p className="text-gray-700"> Maximum 2 hours per visit on weekdays</p>
          <p className="text-gray-700"> Weekend visits up to 4 hours allowed</p>
          <p className="text-gray-700"> Visitors allowed only in designated common areas</p>
          <p className="text-gray-700"> Valid ID required for all visitors</p>
          <p className="text-gray-700"> No overnight stays permitted</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
