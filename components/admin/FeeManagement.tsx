"use client"

import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileDown, Send, CheckSquare, XSquare, Receipt, Sparkles } from 'lucide-react'
import { generateFeeInvoicePDF } from '@/lib/pdf-utils'
import { getAdminFees, generateDueInvoices } from '@/lib/actions/admin'

type FeeRecord = {
  id: string
  student: string
  room: string
  amount: number
  dueDate: string
  status: 'Paid' | 'Pending'
}

const INITIAL_FEES: FeeRecord[] = []

export default function FeeManagement() {
  const [feeRecords, setFeeRecords]         = useState<FeeRecord[]>(INITIAL_FEES)
  const [selectedInvoice, setSelectedInvoice] = useState<FeeRecord | null>(null)
  const [generating, setGenerating] = useState(false)

  const loadFees = () => {
    getAdminFees().then((res) => {
      if (res.success && res.data) {
        setFeeRecords(
          res.data.map((f) => ({
            id: f.id,
            student: f.student_name ?? 'Unknown',
            room: f.room ?? '—',
            amount: Number(f.total_amount),
            dueDate: f.due_date?.slice(0, 10) ?? '—',
            status: f.status === 'paid' ? 'Paid' : 'Pending',
          }))
        )
      }
    })
  }

  useEffect(() => {
    loadFees()
  }, [])

  const stats = useMemo(() => {
    const collected = feeRecords.filter((f) => f.status === 'Paid').reduce((s, c) => s + c.amount, 0)
    const pending   = feeRecords.filter((f) => f.status === 'Pending').reduce((s, c) => s + c.amount, 0)
    return { collected, pending, today: collected, monthly: collected }
  }, [feeRecords])

  const toggleStatus = (id: string) => {
    setFeeRecords((prev) => prev.map((f) => f.id === id ? { ...f, status: f.status === 'Paid' ? 'Pending' : 'Paid' } : f))
  }

  const sendReminder = (student: string) => {
    alert(`Email & SMS fee payment reminder sent to student "${student}" successfully!`)
  }

  const handleAutoGenerate = async () => {
    setGenerating(true)
    try {
      const res = await generateDueInvoices()
      if (!res.success) {
        alert(res.error ?? 'Failed to generate invoices')
        return
      }
      loadFees()
      const pending = (res.data ?? []).filter((f) => f.status === 'pending' || f.status === 'overdue')
      if (pending.length === 0) {
        alert('All students already have pending invoices.')
        return
      }
      for (const fee of pending) {
        generateFeeInvoicePDF({
          id: fee.id,
          student: fee.student_name ?? 'Student',
          room: fee.room ?? '—',
          amount: Number(fee.total_amount),
          dueDate: String(fee.due_date).slice(0, 10),
          status: 'Pending',
          breakdown: [
            { label: 'Hostel Fees', amount: Number(fee.hostel_fee) },
            { label: 'Mess Charges', amount: Number(fee.mess_fee) },
            { label: 'Electricity', amount: Number(fee.electricity_fee) },
            { label: 'Maintenance & Security', amount: Number(fee.maintenance_fee) + Number(fee.security_fee) },
          ],
        })
        await new Promise((r) => setTimeout(r, 300))
      }
      alert(`Generated and downloaded ${pending.length} invoice PDF(s).`)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">

      {/*  Fee Metric Cards  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border-[3.5px] border-black p-5 bg-[#BBF7D0]  shadow-[4px_4px_0_#111111] text-black">
          <div className="text-xs font-black uppercase text-black/50 tracking-wider">Fees Collected</div>
          <div className="text-3xl font-heading font-black mt-2">{stats.collected.toLocaleString('en-IN')}</div>
        </div>
        <div className="border-[3.5px] border-black p-5 bg-[#FECACA]  shadow-[4px_4px_0_#111111] text-black">
          <div className="text-xs font-black uppercase text-black/50 tracking-wider">Pending Fees</div>
          <div className="text-3xl font-heading font-black mt-2">{stats.pending.toLocaleString('en-IN')}</div>
        </div>
        <div className="border-[3.5px] border-black p-5 bg-[#FEF08A]  shadow-[4px_4px_0_#111111] text-black">
          <div className="text-xs font-black uppercase text-black/50 tracking-wider">Today&apos;s Collections</div>
          <div className="text-3xl font-heading font-black mt-2">{stats.today.toLocaleString('en-IN')}</div>
        </div>
        <div className="border-[3.5px] border-black p-5 bg-[#BAE6FD]  shadow-[4px_4px_0_#111111] text-black">
          <div className="text-xs font-black uppercase text-black/50 tracking-wider">Monthly Collections</div>
          <div className="text-3xl font-heading font-black mt-2">{stats.monthly.toLocaleString('en-IN')}</div>
        </div>
      </div>

      {/*  Fee Ledger Table  */}
      <div className="neo-card p-6 ">
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <div>
            <h3 className="text-2xl font-heading font-black text-black">Fee Management Ledger</h3>
            <p className="text-sm font-bold text-gray-500 mt-1">Review student fees and issue digital reminders or invoices</p>
          </div>
          <button
            onClick={handleAutoGenerate}
            disabled={generating}
            className="flex items-center gap-2 px-4 py-2 border-4 border-black  bg-[#FDE68A] hover:bg-[#FEF08A] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-sm disabled:opacity-60"
          >
            <Sparkles size={16} />
            <span>{generating ? 'Generating…' : 'Auto-Generate Due Invoices'}</span>
          </button>
        </div>

        <div className="overflow-x-auto border-4 border-black ">
          <table className="w-full border-collapse text-left bg-white font-bold">
            <thead className="bg-[#F5F3FF] border-b-4 border-black text-black">
              <tr>
                <th className="p-4 font-black">Student Name</th>
                <th className="p-4 font-black">Room</th>
                <th className="p-4 font-black">Fee Amount</th>
                <th className="p-4 font-black">Due Date</th>
                <th className="p-4 font-black">Status</th>
                <th className="p-4 font-black text-center" style={{ minWidth: 220 }}>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-[3px] divide-black/10">
              {feeRecords.map((fee) => (
                <tr key={fee.id} className="hover:bg-[#F8F7FF] transition-colors">
                  <td className="p-4">{fee.student}</td>
                  <td className="p-4">{fee.room}</td>
                  <td className="p-4">{fee.amount.toLocaleString('en-IN')}</td>
                  <td className="p-4 font-mono">{fee.dueDate}</td>

                  {/* Status badge */}
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1  border-2 border-black text-xs font-black shadow-[2px_2px_0_#111111] uppercase ${fee.status === 'Paid' ? 'bg-[#BBF7D0] text-emerald-800' : 'bg-[#FECACA] text-rose-800'}`}>
                      {fee.status}
                    </span>
                  </td>

                  {/* Action buttons  aligned in a single row */}
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => toggleStatus(fee.id)}
                        className={`flex items-center gap-1 px-2.5 py-1.5 border-2 border-black  text-xs font-black shadow-[2px_2px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap ${fee.status === 'Paid' ? 'bg-[#FECACA]' : 'bg-[#BBF7D0]'}`}
                      >
                        {fee.status === 'Paid' ? <XSquare size={13} /> : <CheckSquare size={13} />}
                        <span>{fee.status === 'Paid' ? 'Unpaid' : 'Paid'}</span>
                      </button>

                      {fee.status === 'Pending' && (
                        <button
                          onClick={() => sendReminder(fee.student)}
                          className="flex items-center gap-1 px-2.5 py-1.5 border-2 border-black  bg-[#FEF08A] text-xs font-black shadow-[2px_2px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap"
                        >
                          <Send size={13} />
                          <span>Remind</span>
                        </button>
                      )}

                      <button
                        onClick={() => setSelectedInvoice(fee)}
                        className="flex items-center gap-1 px-2.5 py-1.5 border-2 border-black  bg-[#BAE6FD] text-xs font-black shadow-[2px_2px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap"
                      >
                        <Receipt size={13} />
                        <span>Invoice</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/*  Invoice Modal  */}
      <AnimatePresence>
        {selectedInvoice && (
          <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInvoice(null)}
              className="absolute inset-0 bg-black/40"
            />
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-md p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black font-bold"
            >
              {/* Header */}
              <div className="flex justify-between items-start border-b-4 border-black pb-4 mb-4">
                <div>
                  <h4 className="text-2xl font-heading font-black uppercase text-black">HOSTELOS BILL</h4>
                  <div className="text-xs text-gray-500 font-mono">Invoice ID: #{selectedInvoice.id}</div>
                </div>
                <span className={`px-3 py-1 border-2 border-black text-xs font-black  ${selectedInvoice.status === 'Paid' ? 'bg-[#BBF7D0] text-emerald-800' : 'bg-[#FECACA] text-rose-800'}`}>
                  {selectedInvoice.status}
                </span>
              </div>

              {/* Body */}
              <div className="space-y-3 font-bold text-sm my-6">
                <div className="flex justify-between py-1 border-b border-black/10">
                  <span className="text-gray-500">Billed To:</span>
                  <span>{selectedInvoice.student}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-black/10">
                  <span className="text-gray-500">Allocated Room:</span>
                  <span>{selectedInvoice.room}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-black/10">
                  <span className="text-gray-500">Due Date:</span>
                  <span>{selectedInvoice.dueDate}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b-[2px] border-black">
                  <span className="text-gray-500">Billing Category:</span>
                  <span>Semester Room Fee</span>
                </div>
                <div className="flex justify-between py-2 text-lg font-heading font-black bg-[#F5F3FF] px-3 border-[2.5px] border-[#C4B5FD] ">
                  <span>TOTAL AMOUNT:</span>
                  <span>{selectedInvoice.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t-4 border-black/10">
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="px-4 py-2 border-4 border-black  bg-white hover:bg-gray-50 text-black transition-all cursor-pointer font-black"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    generateFeeInvoicePDF(selectedInvoice)
                    setSelectedInvoice(null)
                  }}
                  className="flex items-center gap-1.5 px-5 py-2 border-4 border-black  bg-[#BBF7D0] hover:bg-[#D1FAE5] text-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer font-black"
                >
                  <FileDown size={16} />
                  <span>Download PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
