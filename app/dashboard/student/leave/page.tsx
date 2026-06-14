'use client'

import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Clock } from 'lucide-react'
import { useState } from 'react'
import { submitLeaveRequest, getStudentLeaveRequests } from '@/lib/actions/leave-requests'
import { useStudentId } from '@/lib/use-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatLeaveStatus, formatDate, daysBetween } from '@/lib/format-request'

export default function LeaveRequestsPage() {
  const studentId = useStudentId()
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [leaveHistory, setLeaveHistory] = useState<any[]>([])
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    reason: 'Family vacation',
    destination: '',
    emergencyContact: '',
  })


  const loadLeaveRequests = async () => {
    if (!studentId) return
    const result = await getStudentLeaveRequests(studentId)
    if (result.success) {
      setLeaveHistory(result.data || [])
    }
  }

  useSafeAsyncEffect(async (isActive) => {
    if (!studentId) return
    await loadLeaveRequests()
    if (!isActive()) return
  }, [studentId])

  const displayHistory = leaveHistory
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2 text-foreground">Leave Requests</h1>
        <p className="text-muted-foreground text-lg">Manage your hostel leave approvals</p>
      </motion.div>

      {/* Leave Form */}
      {!showForm ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="neo-button-primary w-full text-lg font-heading font-black py-3"
        >
          Request Leave
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="neo-card bg-white border-4 border-black"
        >
          <h2 className="text-2xl font-heading font-black mb-6 text-black">Request Leave</h2>
          <form onSubmit={async (e) => {
            e.preventDefault()
            setIsLoading(true)
            try {
              const result = await submitLeaveRequest(
                studentId,
                formData.fromDate,
                formData.toDate,
                formData.reason,
                formData.destination,
                formData.emergencyContact
              )
              if (result.success) {
                alert('Leave request submitted successfully!')
                setFormData({ fromDate: '', toDate: '', reason: 'Family vacation', destination: '', emergencyContact: '' })
                setShowForm(false)
                loadLeaveRequests()
              } else {
                alert('Error: ' + result.error)
              }
            } finally {
              setIsLoading(false)
            }
          }} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">From Date</label>
                <input type="date" min={today} value={formData.fromDate} onChange={(e) => {
                  const fromDate = e.target.value
                  setFormData({
                    ...formData,
                    fromDate,
                    toDate: formData.toDate && formData.toDate < fromDate ? fromDate : formData.toDate,
                  })
                }} className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary" required />
              </div>
              <div>
                <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">To Date</label>
                <input type="date" min={formData.fromDate || today} value={formData.toDate} onChange={(e) => setFormData({...formData, toDate: e.target.value})} className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary" required />
              </div>
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Reason</label>
              <select value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="Family vacation">Family vacation</option>
                <option value="Home visit">Home visit</option>
                <option value="Medical appointment">Medical appointment</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Destination</label>
              <input type="text" value={formData.destination} onChange={(e) => setFormData({...formData, destination: e.target.value})} placeholder="Where are you going?" className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Emergency Contact</label>
              <input type="tel" value={formData.emergencyContact} onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})} placeholder="+91 XXXXX XXXXX" className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                disabled={isLoading}
                className="neo-button-outline flex-1 disabled:opacity-50"
              >
                Cancel
              </button>
              <button type="submit" disabled={isLoading} className="neo-button-primary flex-1 disabled:opacity-50">
                {isLoading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Leave History */}
      <div>
        <h2 className="text-3xl font-heading font-black mb-6 text-black">Leave History</h2>
        {displayHistory.length === 0 ? (
          <p className="text-gray-600 font-semibold">No leave requests yet. Submit one above — the Warden will see it instantly.</p>
        ) : (
        <div className="space-y-6">
          {displayHistory.map((raw: any, i: number) => {
            const leave = {
              ...raw,
              status: formatLeaveStatus(raw.status ?? 'pending'),
              fromDate: formatDate(raw.from_date),
              toDate: formatDate(raw.to_date),
              daysRequested: daysBetween(raw.from_date, raw.to_date),
              emergencyContact: raw.emergency_contact ?? '—',
              approvedBy: raw.approved_by ?? (raw.status === 'pending' ? 'Waiting for approval' : 'Warden'),
            }
            return (
            <motion.div
              key={leave.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="neo-card bg-white border-4 border-black"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6 pb-4 border-b-4 border-black">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg border-2 border-black ${
                      leave.status === 'Approved'
                        ? 'bg-green-100'
                        : leave.status === 'Pending'
                        ? 'bg-orange-100'
                        : 'bg-red-100'
                    }`}>
                      <Calendar size={24} className={
                        leave.status === 'Approved'
                          ? 'text-green-600'
                          : leave.status === 'Pending'
                          ? 'text-orange-600'
                          : 'text-red-600'
                      } />
                    </div>
                    <h3 className="text-xl font-heading font-black text-black">{leave.daysRequested} Days Leave</h3>
                  </div>
                  <p className="text-muted-foreground text-sm font-semibold">{leave.fromDate} to {leave.toDate}</p>
                </div>
                <div className={`text-xs font-bold px-3 py-1 border-2 border-black rounded-lg ${
                  leave.status === 'Approved'
                    ? 'bg-green-100 text-green-600'
                    : leave.status === 'Pending'
                    ? 'bg-orange-100 text-orange-600'
                    : 'bg-red-100 text-red-600'
                }`}>
                  {leave.status}
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Reason</p>
                  <p className="font-bold text-sm text-black">{leave.reason}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Destination</p>
                  <p className="font-bold text-sm text-black">{leave.destination}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Emergency Contact</p>
                  <p className="font-bold text-sm text-black">{leave.emergencyContact}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Approved By</p>
                  <p className="font-bold text-xs text-black">{leave.approvedBy}</p>
                </div>
              </div>

              {/* Status Tracking with Simple Arrows */}
              <div>
                <p className="font-bold text-sm mb-3">Status Progress</p>
                <div className="relative">
                  <div className="absolute top-4 left-0 right-0 h-0.5">
                    <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                      <defs>
                        <marker id={`leave-arrowhead-${leave.id}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#000000" opacity="0.6" />
                        </marker>
                        <marker id={`leave-arrowhead-completed-${leave.id}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#22c55e" opacity="0.8" />
                        </marker>
                        <marker id={`leave-arrowhead-rejected-${leave.id}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#ef4444" opacity="0.8" />
                        </marker>
                      </defs>
                      
                      {['Submitted', 'Reviewed', 'Approved', 'Processed'].map((_, idx) => {
                        if (idx < 3) {
                          const stepWidth = 100 / 3
                          const startPercent = idx * stepWidth
                          const endPercent = (idx + 1) * stepWidth
                          
                          let isCompleted = false
                          let isRejected = false
                          
                          if (leave.status === 'Approved') {
                            isCompleted = idx <= 1
                          } else if (leave.status === 'Pending') {
                            isCompleted = idx < 1
                          } else if (leave.status === 'Rejected') {
                            isRejected = true
                          }
                          
                          return (
                            <line
                              key={`arrow-${idx}`}
                              x1={`${startPercent}%`}
                              y1="8"
                              x2={`${endPercent}%`}
                              y2="8"
                              stroke={isCompleted ? '#22c55e' : isRejected ? '#ef4444' : '#000000'}
                              strokeWidth="2.5"
                              strokeDasharray="5,5"
                              markerEnd={isCompleted ? `url(#leave-arrowhead-completed-${leave.id})` : isRejected ? `url(#leave-arrowhead-rejected-${leave.id})` : `url(#leave-arrowhead-${leave.id})`}
                              opacity={isCompleted ? 0.8 : isRejected ? 0.8 : 0.3}
                            />
                          )
                        }
                      })}
                    </svg>
                  </div>

                  {/* Timeline Steps */}
                  <div className="flex items-start justify-between relative pt-2">
                    {['Submitted', 'Reviewed', 'Approved', 'Processed'].map((step, stepIdx) => {
                      let isCompleted = false
                      let isRejected = false
                      let isCurrent = false
                      
                      if (leave.status === 'Approved') {
                        isCompleted = stepIdx <= 1
                      } else if (leave.status === 'Pending') {
                        isCompleted = stepIdx < 1
                        isCurrent = stepIdx === 1
                      } else if (leave.status === 'Rejected') {
                        isRejected = true
                      }
                      
                      return (
                        <div key={stepIdx} className="flex flex-col items-center flex-1">
                          <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: stepIdx * 0.1 }}
                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-xs relative z-10 shadow-lg transition-all ${
                              isCompleted
                                ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-green-400 text-green-600'
                                : isRejected
                                ? 'bg-gradient-to-br from-red-100 to-rose-100 border-red-400 text-red-600'
                                : isCurrent
                                ? 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-400 text-amber-600 ring-2 ring-amber-300 ring-offset-2'
                                : 'bg-gray-100 border-gray-300 text-gray-500'
                            }`}
                          >
                            {isCompleted ? '' : isRejected ? '' : stepIdx + 1}
                          </motion.div>
                          <p className={`text-xs mt-3 text-center font-semibold px-2 transition-colors ${
                            isCompleted ? 'text-green-600' : isRejected ? 'text-red-600' : isCurrent ? 'text-amber-600' : 'text-gray-600'
                          }`}>
                            {step}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
            )
          })}
        </div>
        )}
      </div>
    </div>
  )
}
