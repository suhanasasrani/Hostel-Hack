'use client'

import { QRCodeSVG } from 'qrcode.react'
import { X } from 'lucide-react'
import { motion } from 'framer-motion'

interface QRViewModalProps {
  qrData: string | null
  onClose: () => void
}

export default function QRViewModal({ qrData, onClose }: QRViewModalProps) {
  if (!qrData) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white neo-border p-8 rounded-lg max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-black">Visitor Pass QR</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 neo-border rounded"
          >
            <X size={24} />
          </button>
        </div>

        {/* QR Code */}
        <div className="bg-gray-50 p-8 neo-border flex items-center justify-center mb-4">
          <div className="bg-white p-4 neo-border">
            <QRCodeSVG value={qrData} size={280} level="H" includeMargin={true} />
          </div>
        </div>

        {/* Instructions */}
        <p className="text-center text-sm text-gray-600 mb-4">
          Use your phone camera or a QR scanner app to verify this visitor pass
        </p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="neo-button-primary w-full"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  )
}
