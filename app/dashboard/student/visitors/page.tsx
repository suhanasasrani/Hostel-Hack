'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import VisitorPassCard from '@/components/VisitorPassCard'
import QRViewModal from '@/components/QRViewModal'
import { submitVisitorRequest, getStudentVisitors } from '@/lib/actions/visitors'
import { useStudentId } from '@/lib/use-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { formatVisitorStatus, formatDate } from '@/lib/format-request'

function mapVisitorRow(raw: Record<string, unknown>) {
  return {
    id: raw.id,
    visitorName: String(raw.visitor_name ?? ''),
    gender: (raw.gender as 'male' | 'female') ?? 'female',
    relation: String(raw.relation ?? ''),
    phone: String(raw.phone ?? ''),
    visitDate: formatDate(String(raw.visit_date)),
    timeSlot: String(raw.time_slot ?? 'TBD'),
    purpose: String(raw.purpose ?? ''),
    status: formatVisitorStatus(String(raw.status)),
    passId: raw.pass_id ? String(raw.pass_id) : null,
  }
}

export default function VisitorRequestsPage() {
  const studentId = useStudentId()
  const [showForm, setShowForm] = useState(false)
  const [selectedQR, setSelectedQR] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [visitorRequests, setVisitorRequests] = useState<any[]>([])
  const [formData, setFormData] = useState({
    visitorName: '',
    gender: 'female',
    relation: 'Sister',
    phone: '',
    visitDate: '',
    timeSlot: '10:00 AM - 1:00 PM',
    purpose: '',
  })


  const loadVisitors = async () => {
    if (!studentId) return
    const result = await getStudentVisitors(studentId)
    if (result.success) {
      setVisitorRequests(result.data || [])
    }
  }

  useSafeAsyncEffect(async (isActive) => {
    if (!studentId) return
    await loadVisitors()
    if (!isActive()) return
  }, [studentId])

  const displayVisitors = visitorRequests.map((raw) => mapVisitorRow(raw as Record<string, unknown>))
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2">Visitor Requests</h1>
        <p className="text-gray-600 text-lg">Manage visitor approvals and passes</p>
      </motion.div>

      {/* Visitor Request Form */}
      {!showForm ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="neo-button-secondary w-full"
        >
          Request Visitor Approval
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="neo-card"
        >
          <h2 className="text-2xl font-heading font-black mb-6">Request Visitor Approval</h2>
          <form onSubmit={async (e) => {
            e.preventDefault()
            setIsLoading(true)
            try {
              const result = await submitVisitorRequest(
                studentId,
                formData.visitorName,
                formData.gender,
                formData.relation,
                formData.phone,
                formData.visitDate,
                formData.timeSlot,
                formData.purpose
              )
              if (result.success) {
                alert('Visitor request submitted successfully!')
                setFormData({ visitorName: '', gender: 'female', relation: 'Sister', phone: '', visitDate: '', timeSlot: '10:00 AM - 1:00 PM', purpose: '' })
                setShowForm(false)
                loadVisitors()
              } else {
                alert('Error: ' + result.error)
              }
            } finally {
              setIsLoading(false)
            }
          }} className="space-y-4">
            <div>
              <label className="block font-bold mb-2">Visitor Name</label>
              <input type="text" value={formData.visitorName} onChange={(e) => setFormData({...formData, visitorName: e.target.value})} placeholder="Full name" className="neo-input w-full" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-2">Gender</label>
                <select value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})} className="neo-input w-full">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block font-bold mb-2">Relation</label>
                <select value={formData.relation} onChange={(e) => setFormData({...formData, relation: e.target.value})} className="neo-input w-full">
                  <option>Sister</option>
                  <option>Brother</option>
                  <option>Mother</option>
                  <option>Father</option>
                  <option>Friend</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold mb-2">Phone Number</label>
              <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="+91 XXXXX XXXXX" className="neo-input w-full" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-2">Visit Date</label>
                <input type="date" min={today} value={formData.visitDate} onChange={(e) => setFormData({...formData, visitDate: e.target.value})} className="neo-input w-full" required />
              </div>
              <div>
                <label className="block font-bold mb-2">Time Slot</label>
                <select value={formData.timeSlot} onChange={(e) => setFormData({...formData, timeSlot: e.target.value})} className="neo-input w-full">
                  <option value="10:00 AM - 1:00 PM">10:00 AM - 1:00 PM</option>
                  <option value="1:00 PM - 4:00 PM">1:00 PM - 4:00 PM</option>
                  <option value="2:00 PM - 5:00 PM">2:00 PM - 5:00 PM</option>
                  <option value="4:00 PM - 7:00 PM">4:00 PM - 7:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold mb-2">Purpose of Visit</label>
              <textarea
                value={formData.purpose}
                onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                placeholder="Reason for visit..."
                className="neo-input w-full h-20 resize-none"
                required
              />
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

      {/* Visitor Pass Cards */}
      <div>
        <h2 className="text-2xl font-heading font-black mb-6">Visitor Requests</h2>
        {displayVisitors.length === 0 ? (
          <p className="text-gray-600 font-semibold">No visitor requests yet. Submit one above for Warden approval.</p>
        ) : (
        <div className="space-y-6">
          {displayVisitors.map((visitor: any) => (
            <VisitorPassCard
              key={visitor.id}
              visitor={visitor}
              onViewQR={setSelectedQR}
            />
          ))}
        </div>
        )}
      </div>

      {/* QR View Modal */}
      <QRViewModal qrData={selectedQR} onClose={() => setSelectedQR(null)} />
    </div>
  )
}

