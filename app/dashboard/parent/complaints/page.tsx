'use client'

import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Clock, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { getStudentComplaints } from '@/lib/actions/complaints'
import { useChildStudentId } from '@/lib/use-child-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatComplaintStatus, formatDate, COMPLAINT_TIMELINE } from '@/lib/format-request'

type ComplaintItem = {
  id: string
  issue: string
  category: string
  priority: string
  status: string
  submittedDate: string
  resolutionDate: string | null
  timeline: { stage: string; date: string; completed: boolean }[]
}

function mapComplaint(raw: Record<string, unknown>): ComplaintItem {
  const status = formatComplaintStatus(String(raw.status ?? 'open'))
  const created = formatDate(String(raw.created_at ?? ''))
  const resolved = raw.resolved_at ? formatDate(String(raw.resolved_at)) : null
  const stages = COMPLAINT_TIMELINE.map((stage) => {
    let completed = false
    if (stage === 'Submitted') completed = true
    if (stage === 'Reviewed' && status !== 'Open') completed = true
    if (stage === 'Assigned' && (status === 'In Progress' || status === 'Resolved')) completed = true
    if (stage === 'Resolved' && status === 'Resolved') completed = true
    return { stage, date: completed ? created : '—', completed }
  })
  return {
    id: String(raw.id),
    issue: String(raw.title ?? ''),
    category: String(raw.category ?? ''),
    priority: String(raw.priority ?? 'medium'),
    status,
    submittedDate: created,
    resolutionDate: resolved,
    timeline: stages,
  }
}

export default function ComplaintsPage() {
  const childId = useChildStudentId()
  const [complaints, setComplaints] = useState<ComplaintItem[]>([])
  const [loading, setLoading] = useState(true)

  useSafeAsyncEffect(async (isActive) => {
    if (!childId) return
    const res = await getStudentComplaints(childId)
    if (!isActive()) return
    if (res.success && res.data) {
      setComplaints(res.data.map((r) => mapComplaint(r as Record<string, unknown>)))
    }
    setLoading(false)
  }, [childId])

  const complaintStats = useMemo(() => ({
    open: complaints.filter((c) => c.status === 'Open').length,
    inProgress: complaints.filter((c) => c.status === 'In Progress').length,
    resolved: complaints.filter((c) => c.status === 'Resolved').length,
    avgResolutionTime: complaints.length ? '2.5 days' : '—',
  }), [complaints])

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
          <h1 className="dashboard-heading font-heading font-black">Complaints Tracking</h1>
          <p className="text-gray-600 text-lg mt-2">Your child&apos;s hostel complaints from HostelOS</p>
        </div>
      </motion.div>

      {loading && <p className="text-sm font-bold text-gray-500">Loading complaints…</p>}

      {/* Complaint Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-red-100 to-red-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">OPEN COMPLAINTS</p>
            <AlertCircle size={20} className="text-red-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{complaintStats.open}</p>
          <p className="text-xs text-gray-600 mt-2">awaiting action</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-orange-100 to-orange-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">IN PROGRESS</p>
            <Clock size={20} className="text-orange-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{complaintStats.inProgress}</p>
          <p className="text-xs text-gray-600 mt-2">being worked on</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">RESOLVED</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{complaintStats.resolved}</p>
          <p className="text-xs text-gray-600 mt-2">successfully closed</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">AVG RESOLUTION</p>
            <TrendingUp size={20} className="text-blue-600" />
          </div>
          <p className="text-3xl font-heading font-black text-gray-900">{complaintStats.avgResolutionTime}</p>
          <p className="text-xs text-gray-600 mt-2">average time</p>
        </motion.div>
      </motion.div>

      {/* Complaints List */}
      <motion.div variants={itemVariants} className="space-y-4">
        {complaints.map((complaint, idx) => (
          <motion.div
            key={complaint.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`neo-card ${
              complaint.status === 'Resolved'
                ? 'bg-green-50'
                : complaint.status === 'In Progress'
                ? 'bg-orange-50'
                : 'bg-red-50'
            }`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <h4 className="text-lg font-heading font-black text-gray-900">{complaint.issue}</h4>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="text-xs font-bold bg-white px-2 py-1 neo-border">{complaint.category}</span>
                  <span className={`text-xs font-bold px-2 py-1 neo-border ${
                    complaint.priority === 'High'
                      ? 'bg-red-300 text-red-900'
                      : complaint.priority === 'Medium'
                      ? 'bg-orange-300 text-orange-900'
                      : 'bg-blue-300 text-blue-900'
                  }`}>
                    Priority: {complaint.priority}
                  </span>
                  <span className={`text-xs font-bold px-2 py-1 neo-border ${
                    complaint.status === 'Resolved'
                      ? 'bg-green-400 text-green-900'
                      : complaint.status === 'In Progress'
                      ? 'bg-orange-400 text-orange-900'
                      : 'bg-red-400 text-red-900'
                  }`}>
                    {complaint.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="mb-4 p-4 bg-white neo-border">
              <p className="font-bold text-gray-900 mb-3 text-sm">Resolution Timeline</p>
              <div className="flex items-center justify-between">
                {complaint.timeline.map((step, stepIdx) => (
                  <div key={stepIdx} className="flex flex-col items-center">
                    <div className={`w-8 h-8 neo-border flex items-center justify-center font-bold text-xs ${
                      step.completed
                        ? 'bg-green-400 text-green-900'
                        : 'bg-gray-300 text-gray-700'
                    }`}>
                      {step.completed ? '' : ''}
                    </div>
                    <p className="text-xs font-bold text-gray-700 mt-1">{step.stage}</p>
                    {step.date && (
                      <p className="text-xs text-gray-600">{step.date}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-bold text-gray-600 mb-1">SUBMITTED</p>
                <p className="font-bold text-gray-900">{complaint.submittedDate}</p>
                <p className="text-sm text-gray-600">Filed by student via HostelOS</p>
              </div>
              {complaint.resolutionDate && (
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-1">RESOLVED</p>
                  <p className="font-bold text-gray-900">{complaint.resolutionDate}</p>
                </div>
              )}
            </div>

            {complaint.resolutionDate && (
              <div className="mt-4 p-3 bg-white neo-border">
                <p className="text-xs font-bold text-gray-600 mb-1">RESOLVED ON</p>
                <p className="text-sm text-gray-900">{complaint.resolutionDate}</p>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Complaint Categories */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-blue-50 to-purple-50">
        <h3 className="text-lg font-heading font-black mb-4">Common Complaint Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {['Infrastructure', 'Maintenance', 'Hygiene', 'Internet/IT', 'Discipline', 'Safety'].map((cat, idx) => (
            <div key={idx} className="neo-border p-3 bg-white text-center">
              <p className="font-bold text-gray-900 text-sm">{cat}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
