"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { QrCode, RefreshCw, Clock, ShieldCheck, Copy } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'

const STUDENT_ID = 'STU001'
const DEFAULT_VALIDITY = 30

export default function StudentQRCard() {
  const [qrToken, setQrToken] = useState('')
  const [expiresAt, setExpiresAt] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(0)
  const [generating, setGenerating] = useState(false)
  const [studentName, setStudentName] = useState('Aryan Sharma')

  const generate = async () => {
    setGenerating(true)
    try {
      const res = await fetch('/api/qr/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: STUDENT_ID, purpose: 'General Entry/Exit', validityMinutes: DEFAULT_VALIDITY }),
      })
      const data = await res.json()
      if (data.token) {
        setQrToken(data.token)
        setExpiresAt(data.expiresAt)
        setStudentName(data.studentName)
        setCountdown(DEFAULT_VALIDITY * 60)
      }
    } catch {
      // fallback mock
      setQrToken('MOCK_QR_TOKEN_DEMO_STUDENT_ARYAN')
      setCountdown(DEFAULT_VALIDITY * 60)
    } finally { setGenerating(false) }
  }

  useSafeAsyncEffect(async (isActive) => {
    setGenerating(true)
    try {
      const res = await fetch('/api/qr/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: STUDENT_ID, purpose: 'General Entry/Exit', validityMinutes: DEFAULT_VALIDITY }),
      })
      if (!isActive()) return
      const data = await res.json()
      if (data.token) {
        setQrToken(data.token)
        setExpiresAt(data.expiresAt)
        setStudentName(data.studentName)
        setCountdown(DEFAULT_VALIDITY * 60)
      }
    } catch {
      if (!isActive()) return
      setQrToken('MOCK_QR_TOKEN_DEMO_STUDENT_ARYAN')
      setCountdown(DEFAULT_VALIDITY * 60)
    } finally {
      if (isActive()) setGenerating(false)
    }
  }, [])

  useEffect(() => {
    if (countdown <= 0) return
    const t = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) { setQrToken(''); return 0 }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [countdown, expiresAt])

  const minutes = Math.floor(countdown / 60)
  const seconds = countdown % 60
  const isExpired = countdown === 0
  const isWarning = countdown < 300 && countdown > 0 // < 5 min

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="neo-card bg-white border-4 border-black p-5 flex flex-col items-center text-center">
      <div className="flex items-center gap-2 mb-4 w-full pb-3 border-b-[2px] border-black">
        <QrCode size={18} className="text-amber-600" />
        <h3 className="font-heading font-black">My Gate Pass QR</h3>
        {!isExpired && (
          <div className="ml-auto flex items-center gap-1 text-[10px] font-black text-emerald-700">
            <ShieldCheck size={12} />
            VALID
          </div>
        )}
      </div>

      {qrToken && !isExpired ? (
        <div className="p-3 border-4 border-black bg-white shadow-[4px_4px_0_#111111] mb-3">
          <QRCodeSVG value={qrToken} size={130} bgColor="#ffffff" fgColor="#111111" level="H" />
        </div>
      ) : (
        <div className="w-[138px] h-[138px] border-4 border-dashed border-gray-300 flex items-center justify-center mb-3">
          <QrCode size={40} className="text-gray-300" />
        </div>
      )}

      <div className="font-heading font-black text-sm">{studentName}</div>
      <div className="text-xs font-bold text-gray-500 mb-2">Room 301-A · General Entry/Exit</div>

      {qrToken && !isExpired && (
        <div className="mb-3 flex items-center justify-center gap-2">
          <code className="text-[10px] font-mono font-black bg-gray-100 px-2 py-1 border border-black">
            {qrToken.slice(0, 10)}...{qrToken.slice(-10)}
          </code>
          <button onClick={() => {
            navigator.clipboard.writeText(qrToken)
            alert('Token copied to clipboard!')
          }} className="p-1 border border-black hover:bg-gray-100 transition-colors" title="Copy Token">
            <Copy size={12} />
          </button>
        </div>
      )}

      {!isExpired ? (
        <div className={`px-4 py-2 border-[2.5px] border-black font-heading font-black text-sm mb-3 ${
          isWarning ? 'bg-[#FECACA] text-rose-700' : 'bg-[#BBF7D0] text-emerald-700'
        }`}>
          <Clock size={12} className="inline mr-1" />
          {minutes}:{String(seconds).padStart(2, '0')} left
        </div>
      ) : (
        <div className="px-4 py-2 border-[2.5px] border-black bg-[#FECACA] font-heading font-black text-xs text-rose-700 mb-3">
          EXPIRED
        </div>
      )}

      <button onClick={generate} disabled={generating}
        className="w-full py-2.5 border-4 border-black bg-[#FDE68A] font-heading font-black text-xs shadow-[3px_3px_0_#111111] hover:shadow-[1px_1px_0_#111111] active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2">
        <RefreshCw size={13} className={generating ? 'animate-spin' : ''} />
        {isExpired ? 'Generate New Pass' : 'Refresh QR'}
      </button>

      <p className="text-[10px] font-bold text-gray-400 mt-2">Show at hostel gate for secure entry</p>
    </motion.div>
  )
}
