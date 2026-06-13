'use client'

import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import html2canvas from 'html2canvas'
import { Download, CheckCircle2, Eye } from 'lucide-react'
import { useRef, useState } from 'react'
import { getStudentGatePasses } from '@/lib/actions/visitors'
import { useStudentId } from '@/lib/use-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'

export default function DigitalGatePassPage() {
  const studentId = useStudentId()
  const [showQRModal, setShowQRModal] = useState(false)
  const [gatePassesData, setGatePassesData] = useState<any[]>([])
  const passRef = useRef<HTMLDivElement>(null)

  const loadGatePasses = async () => {
    if (!studentId) return
    const result = await getStudentGatePasses(studentId)
    if (result.success) {
      setGatePassesData(result.data || [])
    }
  }

  useSafeAsyncEffect(async (isActive) => {
    if (!studentId) return
    await loadGatePasses()
    if (!isActive()) return
  }, [studentId])

  const studentData = {
    name: 'Amit Sharma',
    id: '2024300218',
    room: '101',
    hostelName: 'HostelOS Residency — Block A',
    photo: '',
  }

  const passStatus = {
    validity: 'Valid until: 31 Dec 2026',
    lastEntry: '13 Jun 2026 - 2:15 PM',
    lastExit: '12 Jun 2026 - 11:30 PM',
    status: 'Active',
  }

  const qrData = `${studentData.id}-${studentData.name}-${studentData.room}`

  const handleDownloadPass = async () => {
    if (!passRef.current) return

    try {
      const canvas = await html2canvas(passRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true,
      })

      const link = document.createElement('a')
      const png = canvas.toDataURL('image/png')
      link.href = png
      link.download = `gate-pass-${studentData.id}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Error downloading pass:', error)
      alert('Error downloading pass. Please try again.')
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2">Digital Gate Pass</h1>
        <p className="text-gray-600 text-lg">Your hostel identification and entry pass</p>
      </motion.div>

      {/* Digital ID Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        ref={passRef}
        className="bg-white"
      >
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 neo-border-4 p-8 text-gray-900 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/30 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/30 rounded-full -ml-16 -mb-16"></div>

          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b-4 border-blue-300">
              <div>
                <p className="text-sm font-bold text-blue-800">HOSTEL ID CARD</p>
                <p className="text-2xl font-heading font-black mt-1 text-gray-900">{studentData.hostelName}</p>
              </div>
              <CheckCircle2 size={32} className="text-green-500" />
            </div>

            {/* Student Info */}
            <div className="flex items-start gap-8 mb-8">
              {/* Photo Section */}
              <div className="text-6xl bg-white neo-border p-4">{studentData.photo}</div>

              {/* Details */}
              <div className="flex-1">
                <div className="mb-4">
                  <p className="text-sm font-bold text-blue-700 mb-1">Full Name</p>
                  <p className="text-3xl font-heading font-black text-gray-900">{studentData.name}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-bold text-blue-700 mb-1">Student ID</p>
                    <p className="font-bold text-lg text-gray-900">{studentData.id}</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-700 mb-1">Room Number</p>
                    <p className="font-bold text-lg text-gray-900">{studentData.room}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="flex items-end justify-between pt-6 border-t-4 border-blue-300">
              <div>
                <p className="text-sm font-bold text-blue-700 mb-2">Validity</p>
                <p className="font-bold text-gray-900">{passStatus.validity}</p>
              </div>

              <div className="bg-white p-3 neo-border">
                <QRCodeSVG value={qrData} size={120} level="H" includeMargin={false} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Status Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="neo-card bg-green-50"
        >
          <p className="text-gray-600 text-sm font-bold mb-2">Gate Status</p>
          <p className="text-3xl font-heading font-black text-green-600">{passStatus.status}</p>
          <p className="text-xs text-gray-600 mt-2">Ready for entry</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="neo-card bg-blue-50"
        >
          <p className="text-gray-600 text-sm font-bold mb-2">Last Entry</p>
          <p className="text-lg font-heading font-black text-gray-900">{passStatus.lastEntry}</p>
          <div className="h-2 bg-blue-400 neo-border mt-3"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="neo-card bg-orange-50"
        >
          <p className="text-gray-600 text-sm font-bold mb-2">Last Exit</p>
          <p className="text-lg font-heading font-black text-gray-900">{passStatus.lastExit}</p>
          <div className="h-2 bg-orange-400 neo-border mt-3"></div>
        </motion.div>
      </div>

      {/* Entry History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="neo-card"
      >
        <h2 className="text-2xl font-heading font-black mb-6">Recent Entry/Exit Log</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="neo-border border-b-4">
                <th className="text-left p-3 font-bold">Date & Time</th>
                <th className="text-left p-3 font-bold">Type</th>
                <th className="text-left p-3 font-bold">Gate</th>
                <th className="text-left p-3 font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { dateTime: '22 Oct 2024, 2:15 PM', type: 'Entry', gate: 'Main Gate', status: 'Success' },
                { dateTime: '22 Oct 2024, 11:30 PM', type: 'Exit', gate: 'Main Gate', status: 'Success' },
                { dateTime: '21 Oct 2024, 1:45 PM', type: 'Entry', gate: 'Side Gate', status: 'Success' },
                { dateTime: '21 Oct 2024, 10:00 PM', type: 'Exit', gate: 'Main Gate', status: 'Success' },
                { dateTime: '20 Oct 2024, 3:20 PM', type: 'Entry', gate: 'Main Gate', status: 'Success' },
              ].map((log, i) => (
                <tr key={i} className="neo-border border-b-2 hover:bg-gray-50">
                  <td className="p-3 text-sm">{log.dateTime}</td>
                  <td className="p-3 font-bold">
                    <span className={`neo-border px-2 py-1 text-xs font-bold ${
                      log.type === 'Entry' ? 'bg-green-400' : 'bg-blue-200'
                    }`}>
                      {log.type}
                    </span>
                  </td>
                  <td className="p-3 text-sm">{log.gate}</td>
                  <td className="p-3 text-sm text-green-600 font-bold">{log.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownloadPass}
          className="neo-button-primary flex items-center justify-center gap-2"
        >
          <Download size={20} />
          Download Pass
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowQRModal(true)}
          className="neo-button-secondary flex items-center justify-center gap-2"
        >
          <Eye size={20} />
          Show QR Code
        </motion.button>
      </div>

      {/* Info Box */}
      <div className="neo-card bg-blue-50 neo-border">
        <p className="font-bold mb-2 text-gray-900">How to use your Digital Gate Pass:</p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>1. Show the QR code or this pass at the hostel gate</li>
          <li>2. Your entry/exit will be automatically recorded</li>
          <li>3. Keep your pass updated with current validity</li>
          <li>4. Report any issues to the hostel office immediately</li>
        </ul>
      </div>

      {/* QR Modal */}
      {showQRModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowQRModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white neo-border p-8 rounded-lg max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-heading font-black">Gate Pass QR</h2>
              <button
                onClick={() => setShowQRModal(false)}
                className="p-2 hover:bg-gray-100 neo-border rounded"
              >
                
              </button>
            </div>

            <div className="bg-gray-50 p-8 neo-border flex items-center justify-center mb-4">
              <div className="bg-white p-4 neo-border">
                <QRCodeSVG value={qrData} size={280} level="H" includeMargin={true} />
              </div>
            </div>

            <p className="text-center text-sm text-gray-600 mb-4">
              Use your phone camera or a QR scanner app to verify this gate pass
            </p>

            <button
              onClick={() => setShowQRModal(false)}
              className="neo-button-primary w-full"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
