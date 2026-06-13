'use client'

import { QRCodeSVG } from 'qrcode.react'
import html2canvas from 'html2canvas'
import { Download, Eye } from 'lucide-react'
import { useRef } from 'react'
import { motion } from 'framer-motion'

interface VisitorPassCardProps {
  visitor: {
    id: number
    visitorName: string
    gender: 'male' | 'female'
    relation: string
    phone: string
    visitDate: string
    purpose: string
    status: string
    passId: string | null
    timeSlot: string
  }
  onViewQR: (qrData: string) => void
}

export default function VisitorPassCard({ visitor, onViewQR }: VisitorPassCardProps) {
  const passRef = useRef<HTMLDivElement>(null)

  // Determine pass color based on gender
  const isGirl = visitor.gender === 'female'
  const passColorStart = isGirl ? 'from-pink-300' : 'from-blue-300'
  const passColorEnd = isGirl ? 'to-pink-400' : 'to-blue-400'
  const passColorAccent = isGirl ? 'border-pink-200' : 'border-blue-200'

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
      link.download = `visitor-pass-${visitor.passId || 'pending'}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Error downloading pass:', error)
      alert('Error downloading pass. Please try again.')
    }
  }

  const qrData = `${visitor.passId}-${visitor.visitorName}-${visitor.visitDate}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="neo-card overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6 pb-4 border-b-4 border-gray-200">
        <div>
          <h3 className="text-xl font-heading font-black">{visitor.visitorName}</h3>
          <p className="text-gray-600 text-sm mt-1">
            {visitor.relation}  {visitor.visitDate}
          </p>
        </div>
        <div
          className={`text-xs font-bold px-3 py-1 neo-border ${
            visitor.status === 'Approved' ? 'bg-green-400' : 'bg-orange-400'
          }`}
        >
          {visitor.status}
        </div>
      </div>

      {/* Visitor Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="neo-border p-3 bg-gray-50">
          <p className="text-xs text-gray-600 mb-1 font-bold">PHONE</p>
          <p className="font-bold text-sm">{visitor.phone}</p>
        </div>
        <div className="neo-border p-3 bg-gray-50">
          <p className="text-xs text-gray-600 mb-1 font-bold">PURPOSE</p>
          <p className="font-bold text-sm">{visitor.purpose}</p>
        </div>
        <div className="neo-border p-3 bg-gray-50">
          <p className="text-xs text-gray-600 mb-1 font-bold">TIME SLOT</p>
          <p className="font-bold text-sm">{visitor.timeSlot}</p>
        </div>
        <div className="neo-border p-3 bg-gray-50">
          <p className="text-xs text-gray-600 mb-1 font-bold">PASS ID</p>
          <p className="font-bold text-sm">{visitor.passId || 'Pending'}</p>
        </div>
      </div>

      {/* Realistic Visitor Pass */}
      {visitor.status === 'Approved' && (
        <div ref={passRef} className="mb-6 p-0 bg-white">
          <div className={`flex neo-border bg-white shadow-lg overflow-hidden border-4 ${passColorAccent}`}>
            {/* Pass Left Side - Info */}
            <div className={`flex-1 bg-gradient-to-br ${passColorStart} ${passColorEnd} p-6 text-gray-900 flex flex-col justify-between`}>
              <div>
                <p className="text-xs font-bold opacity-75 tracking-wider">VISITOR PASS</p>
                <h3 className="text-2xl font-heading font-black mt-2 leading-tight">
                  {visitor.visitorName}
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="space-y-1">
                  <p className="text-xs opacity-75 font-bold">PASS ID</p>
                  <p className="font-bold text-lg tracking-wider">{visitor.passId}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs opacity-75 font-bold">RELATION</p>
                  <p className="font-bold">{visitor.relation}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs opacity-75 font-bold">VISIT DATE</p>
                  <p className="font-bold">{visitor.visitDate}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs opacity-75 font-bold">TIME</p>
                  <p className="font-bold text-sm">{visitor.timeSlot}</p>
                </div>
              </div>
            </div>

            {/* Pass Right Side - QR Code */}
            <div className="bg-white p-6 flex flex-col items-center justify-center border-l-4 border-gray-200">
              <div className="bg-white p-3 neo-border">
                <QRCodeSVG value={qrData} size={140} level="H" includeMargin={false} />
              </div>
              <p className="text-xs text-gray-600 mt-3 text-center font-bold">Scan to verify</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        {visitor.status === 'Approved' && (
          <>
            <button
              onClick={handleDownloadPass}
              className="neo-button-primary flex-1 flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Download Pass
            </button>
            <button
              onClick={() => onViewQR(qrData)}
              className="neo-button-outline flex-1 flex items-center justify-center gap-2"
            >
              <Eye size={18} />
              View QR
            </button>
          </>
        )}
        {visitor.status === 'Pending' && (
          <button className="neo-button-outline w-full">Awaiting Approval</button>
        )}
      </div>
    </motion.div>
  )
}
