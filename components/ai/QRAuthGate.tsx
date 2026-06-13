"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QrCode, CheckCircle, XCircle, Clock, AlertTriangle, Shield, History, RefreshCw, Copy } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

interface VerifyResult {
  valid: boolean; expired?: boolean; studentId?: string; studentName?: string
  room?: string; block?: string; purpose?: string; minutesRemaining?: number
  issuedAt?: string; expiresAt?: string; error?: string
}

interface LogEntry {
  studentId: string; studentName: string; room: string; purpose: string
  timestamp: string; method: string; status: string
}

const DEMO_STUDENTS = [
  { id: 'STU001', name: 'Aryan Sharma', room: '301-A' },
  { id: 'STU002', name: 'Priya Patel', room: '405-B' },
  { id: 'STU003', name: 'Karan Malhotra', room: '308-C' },
  { id: 'STU004', name: 'Sana Khan', room: '402-D' },
  { id: 'STU005', name: 'Rahul Verma', room: '312-A' },
]

export default function QRAuthGate() {
  const [mode, setMode] = useState<'generate' | 'verify'>('generate')
  const [selectedStudent, setSelectedStudent] = useState(DEMO_STUDENTS[0])
  const [purpose, setPurpose] = useState('General Entry/Exit')
  const [validity, setValidity] = useState(30)
  const [qrToken, setQrToken] = useState('')
  const [qrMeta, setQrMeta] = useState<{ expiresAt?: string; issuedAt?: string } | null>(null)
  const [generating, setGenerating] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const [pasteToken, setPasteToken] = useState('')
  const [verifyResult, setVerifyResult] = useState<VerifyResult | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [entryLog, setEntryLog] = useState<LogEntry[]>([])

  // Countdown timer for QR validity
  useEffect(() => {
    if (!qrMeta?.expiresAt) return
    const interval = setInterval(() => {
      const secondsLeft = Math.max(0, Math.floor((new Date(qrMeta.expiresAt!).getTime() - Date.now()) / 1000))
      setCountdown(secondsLeft)
      if (secondsLeft === 0) { setQrToken(''); setQrMeta(null) }
    }, 1000)
    return () => clearInterval(interval)
  }, [qrMeta])

  const generateQR = async () => {
    setGenerating(true)
    try {
      const res = await fetch('/api/qr/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: selectedStudent.id, purpose, validityMinutes: validity }),
      })
      const data = await res.json()
      if (data.token) {
        setQrToken(data.token)
        setQrMeta({ expiresAt: data.expiresAt, issuedAt: data.issuedAt })
        setCountdown(validity * 60)
      }
    } catch {
      alert('Failed to generate QR. Check your connection.')
    } finally { setGenerating(false) }
  }

  const verifyToken = async () => {
    if (!pasteToken.trim()) return
    setVerifying(true)
    setVerifyResult(null)
    try {
      const res = await fetch('/api/qr/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: pasteToken.trim() }),
      })
      const data = await res.json()
      setVerifyResult(data)
      // Refresh log
      const logRes = await fetch('/api/qr/verify')
      const logData = await logRes.json()
      setEntryLog(logData.log || [])
    } catch {
      setVerifyResult({ valid: false, error: 'Verification service unavailable' })
    } finally { setVerifying(false) }
  }

  const minutesLeft = Math.floor(countdown / 60)
  const secondsLeft = countdown % 60

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-4 border-black bg-[#FDE68A] shadow-[6px_6px_0_#111111]">
        <div className="w-12 h-12 bg-[#111111] border-2 border-black flex items-center justify-center flex-shrink-0">
          <QrCode size={24} className="text-[#FDE68A]" />
        </div>
        <div>
          <h2 className="text-xl font-heading font-black">QR Authentication Gate</h2>
          <p className="text-sm font-bold text-amber-800">Secure JWT-signed QR passes · Tamper-proof · Time-limited</p>
        </div>
        <div className="ml-auto flex items-center gap-2 text-xs font-black text-emerald-800 bg-[#BBF7D0] border-2 border-[#86EFAC] px-3 py-1.5">
          <Shield size={14} />
          AI GUARD ACTIVE
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-0 border-4 border-black">
        {(['generate', 'verify'] as const).map(tab => (
          <button key={tab} onClick={() => setMode(tab)}
            className={`flex-1 py-3 font-heading font-black text-sm capitalize transition-all cursor-pointer ${
              mode === tab ? 'bg-[#111111] text-white' : 'bg-white text-black hover:bg-gray-50'
            } ${tab === 'generate' ? 'border-r-4 border-black' : ''}`}>
            {tab === 'generate' ? '🔑 Generate QR Pass' : '📷 Verify / Scan Token'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {mode === 'generate' ? (
          <motion.div key="gen" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Controls */}
            <div className="border-4 border-black p-6 bg-white space-y-4">
              <h3 className="font-heading font-black text-lg pb-3 border-b-[2px] border-black">Issue Entry Pass</h3>
              <div>
                <label className="text-xs font-black uppercase text-gray-500 mb-1.5 block">Select Student</label>
                <select value={selectedStudent.id}
                  onChange={e => setSelectedStudent(DEMO_STUDENTS.find(s => s.id === e.target.value)!)}
                  className="w-full px-4 py-2.5 border-[2.5px] border-black font-bold text-sm focus:outline-none bg-white">
                  {DEMO_STUDENTS.map(s => <option key={s.id} value={s.id}>{s.name} — {s.room}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-black uppercase text-gray-500 mb-1.5 block">Purpose</label>
                <select value={purpose} onChange={e => setPurpose(e.target.value)}
                  className="w-full px-4 py-2.5 border-[2.5px] border-black font-bold text-sm focus:outline-none bg-white">
                  {['General Entry/Exit', 'Medical Emergency', 'Leave Return', 'Visitor Escort', 'Shopping/Personal', 'College Errand'].map(p =>
                    <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-black uppercase text-gray-500 mb-1.5 block">Valid for: {validity} minutes</label>
                <input type="range" min={5} max={120} step={5} value={validity}
                  onChange={e => setValidity(Number(e.target.value))}
                  className="w-full accent-black" />
                <div className="flex justify-between text-xs font-bold text-gray-500 mt-1">
                  <span>5 min</span><span>120 min</span>
                </div>
              </div>
              <button onClick={generateQR} disabled={generating}
                className="w-full py-3 border-4 border-black bg-[#FDE68A] font-heading font-black text-sm shadow-[4px_4px_0_#111111] hover:shadow-[2px_2px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2">
                {generating ? <RefreshCw size={16} className="animate-spin" /> : <QrCode size={16} />}
                {generating ? 'Generating...' : 'Generate Secure QR Pass'}
              </button>
            </div>

            {/* QR Display */}
            <div className="border-4 border-black p-6 bg-white flex flex-col items-center justify-center text-center">
              {qrToken ? (
                <>
                  <div className="p-4 border-4 border-black bg-white shadow-[6px_6px_0_#111111] mb-4">
                    <QRCodeSVG value={qrToken} size={180} bgColor="#ffffff" fgColor="#111111" level="H" />
                  </div>
                  <div className="font-heading font-black text-lg">{selectedStudent.name}</div>
                  <div className="text-sm font-bold text-gray-500">{selectedStudent.room} · {purpose}</div>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <code className="text-xs font-mono font-black bg-gray-100 px-2 py-1 border border-black">
                      {qrToken.slice(0, 10)}...{qrToken.slice(-10)}
                    </code>
                    <button onClick={() => {
                      navigator.clipboard.writeText(qrToken)
                      alert('Token copied to clipboard!')
                    }} className="p-1 border border-black hover:bg-gray-100 transition-colors" title="Copy Token">
                      <Copy size={14} />
                    </button>
                  </div>
                  {countdown > 0 ? (
                    <div className={`mt-3 px-4 py-2 border-[3px] border-black font-heading font-black text-xl ${
                      countdown < 60 ? 'bg-[#FECACA] text-rose-700' : 'bg-[#BBF7D0] text-emerald-700'
                    }`}>
                      ⏱ {minutesLeft}:{String(secondsLeft).padStart(2, '0')} remaining
                    </div>
                  ) : (
                    <div className="mt-3 px-4 py-2 border-[3px] border-black bg-[#FECACA] font-heading font-black text-sm text-rose-700">
                      QR EXPIRED — Generate new pass
                    </div>
                  )}
                  <div className="mt-3 text-[11px] font-bold text-gray-400">
                    Show this QR at the gate for entry
                  </div>
                </>
              ) : (
                <div className="text-center space-y-3">
                  <div className="w-24 h-24 border-4 border-dashed border-gray-300 flex items-center justify-center mx-auto">
                    <QrCode size={40} className="text-gray-300" />
                  </div>
                  <p className="text-sm font-bold text-gray-400">Configure options and click Generate to create a secure QR pass</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div key="verify" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Verify Input */}
            <div className="border-4 border-black p-6 bg-white space-y-4">
              <h3 className="font-heading font-black text-lg pb-3 border-b-[2px] border-black">Verify QR Token</h3>
              <div>
                <label className="text-xs font-black uppercase text-gray-500 mb-1.5 block">Paste JWT Token</label>
                <textarea value={pasteToken} onChange={e => setPasteToken(e.target.value)}
                  rows={5} placeholder="Paste the QR token here to verify..."
                  className="w-full px-4 py-2.5 border-[2.5px] border-black font-mono text-xs focus:outline-none resize-none focus:bg-gray-50" />
              </div>
              <button onClick={verifyToken} disabled={verifying || !pasteToken.trim()}
                className="w-full py-3 border-4 border-black bg-[#BBF7D0] font-heading font-black text-sm shadow-[4px_4px_0_#111111] hover:shadow-[2px_2px_0_#111111] active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2">
                {verifying ? <RefreshCw size={16} className="animate-spin" /> : <Shield size={16} />}
                {verifying ? 'Verifying...' : 'Verify Token'}
              </button>

              {/* Result */}
              <AnimatePresence>
                {verifyResult && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 border-4 border-black ${
                      verifyResult.valid ? 'bg-[#BBF7D0] shadow-[4px_4px_0_#86EFAC]' :
                      verifyResult.expired ? 'bg-[#FDE68A] shadow-[4px_4px_0_#FCD34D]' :
                      'bg-[#FECACA] shadow-[4px_4px_0_#FCA5A5]'
                    }`}>
                    <div className="flex items-center gap-2 mb-3">
                      {verifyResult.valid ? <CheckCircle size={20} className="text-emerald-600" /> :
                       verifyResult.expired ? <Clock size={20} className="text-amber-600" /> :
                       <XCircle size={20} className="text-rose-600" />}
                      <span className="font-heading font-black">
                        {verifyResult.valid ? '✅ AUTHORIZED' : verifyResult.expired ? '⏰ EXPIRED' : '❌ UNAUTHORIZED'}
                      </span>
                    </div>
                    {verifyResult.studentName && (
                      <div className="space-y-1 text-sm font-bold">
                        <div>👤 {verifyResult.studentName}</div>
                        <div>🏠 Room: {verifyResult.room}</div>
                        <div>📋 Purpose: {verifyResult.purpose}</div>
                        {verifyResult.minutesRemaining !== undefined && (
                          <div>⏱ {verifyResult.minutesRemaining} minutes remaining</div>
                        )}
                      </div>
                    )}
                    {verifyResult.error && <p className="text-sm font-bold mt-1">{verifyResult.error}</p>}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Entry Log */}
            <div className="border-4 border-black bg-white overflow-hidden">
              <div className="p-4 border-b-4 border-black bg-[#F0FDF4] flex items-center gap-2">
                <History size={18} className="text-emerald-600" />
                <h3 className="font-heading font-black">Entry Audit Log</h3>
                <span className="ml-auto text-xs font-black text-emerald-700">{entryLog.length} entries</span>
              </div>
              {entryLog.length === 0 ? (
                <div className="p-8 text-center text-sm font-bold text-gray-400">
                  <Shield size={32} className="mx-auto mb-2 text-gray-200" />
                  No entries logged yet. Verify a token to populate the log.
                </div>
              ) : (
                <div className="divide-y-[2px] divide-black/10 max-h-80 overflow-y-auto">
                  {entryLog.map((e, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50">
                      <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-black truncate">{e.studentName}</div>
                        <div className="text-xs font-bold text-gray-500">{e.room} · {e.purpose}</div>
                      </div>
                      <div className="text-[10px] font-black text-gray-400 text-right flex-shrink-0">
                        {new Date(e.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        <div className="text-emerald-600">QR SCAN</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Banner */}
      <div className="flex items-start gap-3 p-4 border-[2.5px] border-black bg-[#EDE9FE]">
        <AlertTriangle size={16} className="text-violet-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs font-bold text-violet-800">
          QR passes are secured with HMAC-SHA256 JWT signatures. Each token is time-limited and tamper-evident.
          Expired or forged tokens are automatically rejected. All entries are logged for audit purposes.
        </p>
      </div>
    </div>
  )
}
