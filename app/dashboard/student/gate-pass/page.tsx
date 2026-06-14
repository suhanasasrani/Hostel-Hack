'use client'

import { motion } from 'framer-motion'
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react'
import { Download, CheckCircle2, Eye } from 'lucide-react'
import { useRef, useState } from 'react'
import { useUserName } from '@/lib/use-user-name'
import { generateGatePassPDF } from '@/lib/pdf-utils'

export default function DigitalGatePassPage() {
  const userName = useUserName()
  const [showQRModal, setShowQRModal] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const passRef = useRef<HTMLDivElement>(null)
  const qrCanvasRef = useRef<HTMLCanvasElement>(null)

  const studentData = {
    name: userName ?? 'Amit Sharma',
    id: '2024300218',
    room: '301-A',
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
    setDownloading(true)
    try {
      const canvas = qrCanvasRef.current
      const qrImage = canvas?.toDataURL('image/png')
      generateGatePassPDF(
        {
          name: studentData.name,
          studentId: studentData.id,
          room: studentData.room,
          hostelName: studentData.hostelName,
          validity: passStatus.validity,
          status: passStatus.status,
        },
        qrImage
      )
    } catch (error) {
      console.error('Error downloading pass:', error)
      alert('Error downloading pass. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Hidden canvas used to embed QR in PDF */}
      <div className="sr-only" aria-hidden>
        <QRCodeCanvas ref={qrCanvasRef} value={qrData} size={200} level="H" />
      </div>

      {/* Page Title */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2">Digital Gate Pass</h1>
        <p className="text-gray-600 text-base md:text-lg">Your hostel identification and entry pass</p>
      </motion.div>

      {/* Digital ID Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        ref={passRef}
        className="bg-white"
      >
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 neo-border p-4 sm:p-6 md:p-8 text-gray-900 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-white/30 rounded-full -mr-16 -mt-16 sm:-mr-20 sm:-mt-20"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/30 rounded-full -ml-12 -mb-12 sm:-ml-16 sm:-mb-16"></div>

          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 pb-4 border-b-4 border-blue-300">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-blue-800">HOSTEL ID CARD</p>
                <p className="text-lg sm:text-2xl font-heading font-black mt-1 text-gray-900 break-words">{studentData.hostelName}</p>
              </div>
              <CheckCircle2 size={28} className="text-green-500 flex-shrink-0 self-start sm:self-center" />
            </div>

            {/* Student Info */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8 mb-6 sm:mb-8">
              <div className="text-4xl sm:text-6xl bg-white neo-border p-3 sm:p-4 flex-shrink-0">{studentData.photo || '👤'}</div>

              <div className="flex-1 min-w-0 w-full">
                <div className="mb-4">
                  <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1">Full Name</p>
                  <p className="text-xl sm:text-3xl font-heading font-black text-gray-900 break-words">{studentData.name}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1">Student ID</p>
                    <p className="font-bold text-base sm:text-lg text-gray-900">{studentData.id}</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-blue-700 mb-1">Room Number</p>
                    <p className="font-bold text-base sm:text-lg text-gray-900">{studentData.room}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pt-4 sm:pt-6 border-t-4 border-blue-300">
              <div>
                <p className="text-xs sm:text-sm font-bold text-blue-700 mb-2">Validity</p>
                <p className="font-bold text-sm sm:text-base text-gray-900">{passStatus.validity}</p>
              </div>

              <div className="bg-white p-3 neo-border self-center sm:self-auto">
                <QRCodeSVG value={qrData} size={100} level="H" includeMargin={false} className="sm:hidden" />
                <QRCodeSVG value={qrData} size={120} level="H" includeMargin={false} className="hidden sm:block" />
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
          <p className="text-2xl sm:text-3xl font-heading font-black text-green-600">{passStatus.status}</p>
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
        <h2 className="text-xl sm:text-2xl font-heading font-black mb-4 sm:mb-6">Recent Entry/Exit Log</h2>
        <div className="table-scroll -mx-2 px-2 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[520px]">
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
          disabled={downloading}
          className="neo-button-primary flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Download size={20} />
          {downloading ? 'Generating PDF...' : 'Download Pass (PDF)'}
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
            className="bg-white neo-border p-4 sm:p-8 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-heading font-black">Gate Pass QR</h2>
              <button
                onClick={() => setShowQRModal(false)}
                className="p-2 hover:bg-gray-100 neo-border rounded"
              >
                ✕
              </button>
            </div>

            <div className="bg-gray-50 p-4 sm:p-8 neo-border flex items-center justify-center mb-4">
              <div className="bg-white p-4 neo-border">
                <QRCodeSVG value={qrData} size={200} level="H" includeMargin={true} className="sm:hidden" />
                <QRCodeSVG value={qrData} size={280} level="H" includeMargin={true} className="hidden sm:block" />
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
