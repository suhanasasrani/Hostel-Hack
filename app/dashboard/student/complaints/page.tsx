'use client'

import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Clock, Upload } from 'lucide-react'
import { useState } from 'react'
import { submitComplaint, getStudentComplaints } from '@/lib/actions/complaints'
import { useStudentId } from '@/lib/use-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatComplaintStatus, formatDate, COMPLAINT_TIMELINE } from '@/lib/format-request'

export default function ComplaintsPage() {
  const studentId = useStudentId()
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [complaints, setComplaints] = useState<any[]>([])
  const [formData, setFormData] = useState({
    title: '',
    category: 'Maintenance',
    description: '',
    priority: 'medium',
  })


  const loadComplaints = async () => {
    if (!studentId) return
    const result = await getStudentComplaints(studentId)
    if (result.success) {
      setComplaints(result.data || [])
    }
  }

  useSafeAsyncEffect(async (isActive) => {
    if (!studentId) return
    await loadComplaints()
    if (!isActive()) return
  }, [studentId])

  const displayComplaints = complaints

  const aiSuggestions = {
    suggestedResolution: 'Check water pipes in bathroom. Replace washer if needed.',
    categoryDetected: 'Maintenance Issue',
    urgencyLevel: 'High - Needs immediate attention',
  }

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2 text-foreground">Complaints</h1>
        <p className="text-muted-foreground text-lg">Track and manage your complaints</p>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 * 0.1 }}
          className="neo-card bg-gradient-to-br from-red-50 to-rose-50 border-4 border-black shadow-[6px_6px_0_#000]"
        >
          <p className="text-red-600 font-bold text-sm mb-2">Open</p>
          <p className="text-4xl font-heading font-black text-red-700">3</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 * 0.1 }}
          className="neo-card bg-gradient-to-br from-orange-50 to-amber-50 border-4 border-black shadow-[6px_6px_0_#000]"
        >
          <p className="text-orange-600 font-bold text-sm mb-2">In Progress</p>
          <p className="text-4xl font-heading font-black text-orange-700">2</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 * 0.1 }}
          className="neo-card bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-black shadow-[6px_6px_0_#000]"
        >
          <p className="text-green-600 font-bold text-sm mb-2">Resolved</p>
          <p className="text-4xl font-heading font-black text-green-700">5</p>
        </motion.div>
      </div>

      {/* Complaint Form */}
      {!showForm ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="neo-button-primary w-full text-lg font-heading font-black py-3"
        >
          Submit New Complaint
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="neo-card bg-white border-4 border-black"
        >
          <h2 className="text-2xl font-heading font-black mb-6 text-black">Submit Complaint</h2>
          <form onSubmit={async (e) => {
            e.preventDefault()
            setIsLoading(true)
            try {
              const result = await submitComplaint(
                studentId,
                formData.title,
                formData.category,
                formData.priority,
                formData.description
              )
              if (result.success) {
                alert('Complaint submitted successfully!')
                setFormData({ title: '', category: 'Maintenance', description: '', priority: 'medium' })
                setShowForm(false)
                loadComplaints()
              } else {
                alert('Error: ' + result.error)
              }
            } finally {
              setIsLoading(false)
            }
          }} className="space-y-4">
            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="Brief title of your complaint..."
                className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Category</label>
              <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="Maintenance">Maintenance</option>
                <option value="Technical">Technical</option>
                <option value="General">General</option>
                <option value="Security">Security</option>
              </select>
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Describe your issue..."
                className="w-full p-3 border-2 border-black font-bold text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Priority</label>
              <select value={formData.priority} onChange={(e) => setFormData({...formData, priority: e.target.value})} className="w-full p-3 border-2 border-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-secondary">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="block font-bold mb-2 text-black uppercase text-sm tracking-wide">Upload Image (Optional)</label>
              <div className="p-6 border-dashed border-2 border-black flex flex-col items-center justify-center bg-muted rounded-lg hover:bg-gray-100 transition-colors">
                <Upload size={32} className="text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground font-semibold">Click to upload or drag and drop</p>
              </div>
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
                {isLoading ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Complaints List */}
      <div>
        <h2 className="text-3xl font-heading font-black mb-6 text-black">Your Complaints</h2>
        {displayComplaints.length === 0 ? (
          <p className="text-gray-600 font-semibold">No complaints yet. Submit one above — it will appear here and in the Warden portal.</p>
        ) : (
        <div className="space-y-6">
          {displayComplaints.map((raw: any, i: number) => {
            const complaint = {
              ...raw,
              status: formatComplaintStatus(raw.status ?? 'open'),
              dateSubmitted: formatDate(raw.created_at),
              assignedTo: raw.assigned_to ?? 'Pending Assignment',
              expectedResolution: raw.status === 'resolved' ? 'Completed' : '3–5 business days',
              timeline: COMPLAINT_TIMELINE,
            }
            return (
            <motion.div
              key={complaint.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="neo-card bg-white border-4 border-black"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6 pb-4 border-b-4 border-black">
                <div>
                  <h3 className="text-xl font-heading font-black text-black">{complaint.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 font-semibold">Submitted: {complaint.dateSubmitted}</p>
                </div>
                <div className={`text-xs font-bold px-3 py-1 border-2 border-black rounded-lg ${
                  complaint.status === 'Resolved'
                    ? 'bg-green-100 text-green-600'
                    : complaint.status === 'In Progress'
                    ? 'bg-orange-100 text-orange-600'
                    : 'bg-red-100 text-red-600'
                }`}>
                  {complaint.status}
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Category</p>
                  <p className="font-bold text-sm text-black">{complaint.category}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Priority</p>
                  <p className="font-bold text-sm text-black">{complaint.priority}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Assigned To</p>
                  <p className="font-bold text-xs text-black">{complaint.assignedTo}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-black rounded-lg">
                  <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-wide">Expected Resolution</p>
                  <p className="font-bold text-sm text-black">{complaint.expectedResolution}</p>
                </div>
              </div>

              {/* Timeline with Simple Arrows */}
              <div className="mb-6">
                <p className="font-bold text-sm mb-4">Progress Timeline</p>
                <div className="relative">
                  <div className="absolute top-4 left-0 right-0 h-0.5">
                    <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                      <defs>
                        <marker id={`arrowhead-${complaint.id}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#000000" opacity="0.6" />
                        </marker>
                        <marker id={`arrowhead-completed-${complaint.id}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                          <polygon points="0 0, 10 3, 0 6" fill="#22c55e" opacity="0.8" />
                        </marker>
                      </defs>
                      
                      {complaint.timeline.map((_, idx) => {
                        if (idx < complaint.timeline.length - 1) {
                          const totalWidth = 100 / (complaint.timeline.length - 1)
                          const startPercent = idx * totalWidth
                          const endPercent = (idx + 1) * totalWidth
                          const isCompleted = complaint.status === 'Resolved' || (complaint.status === 'In Progress' && idx < 2)
                          
                          return (
                            <line
                              key={`arrow-${idx}`}
                              x1={`${startPercent}%`}
                              y1="8"
                              x2={`${endPercent}%`}
                              y2="8"
                              stroke={isCompleted ? '#22c55e' : '#000000'}
                              strokeWidth="2.5"
                              strokeDasharray="5,5"
                              markerEnd={isCompleted ? `url(#arrowhead-completed-${complaint.id})` : `url(#arrowhead-${complaint.id})`}
                              opacity={isCompleted ? 0.8 : 0.3}
                            />
                          )
                        }
                      })}
                    </svg>
                  </div>

                  {/* Timeline Steps */}
                  <div className="flex items-start justify-between relative pt-2">
                    {complaint.timeline.map((step, stepIdx) => {
                      const isCompleted = complaint.status === 'Resolved' || (complaint.status === 'In Progress' && stepIdx < 2)
                      const isCurrent = complaint.status === 'In Progress' && stepIdx === 2
                      return (
                        <div key={stepIdx} className="flex flex-col items-center flex-1">
                          <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: stepIdx * 0.1 }}
                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-xs relative z-10 shadow-lg transition-all ${
                              isCompleted
                                ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-green-400 text-green-600'
                                : isCurrent
                                ? 'bg-gradient-to-br from-orange-100 to-amber-100 border-orange-400 text-orange-600 ring-2 ring-orange-300 ring-offset-2'
                                : 'bg-gray-100 border-gray-300 text-gray-500'
                            }`}
                          >
                            {isCompleted ? '' : stepIdx + 1}
                          </motion.div>
                          <p className={`text-xs mt-3 text-center font-semibold px-2 max-w-16 transition-colors ${
                            isCompleted ? 'text-green-600' : isCurrent ? 'text-orange-600' : 'text-gray-600'
                          }`}>
                            {step}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* AI Suggestions */}
              {complaint.id === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-black p-4 rounded-lg"
                >
                  <p className="font-bold text-sm mb-3 text-black"> AI Analysis & Suggestions</p>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-bold text-black">Category:</span> <span className="text-muted-foreground">{aiSuggestions.categoryDetected}</span></p>
                    <p><span className="font-bold text-black">Urgency:</span> <span className="text-muted-foreground">{aiSuggestions.urgencyLevel}</span></p>
                    <p><span className="font-bold text-black">Suggestion:</span> <span className="text-muted-foreground">{aiSuggestions.suggestedResolution}</span></p>
                  </div>
                </motion.div>
              )}
            </motion.div>
            )
          })}
        </div>
        )}
      </div>
    </div>
  )
}
