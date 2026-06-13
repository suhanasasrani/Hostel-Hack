'use client'

import { motion } from 'framer-motion'
import { DollarSign, Download, CreditCard, AlertCircle, CheckCircle2, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { getStudentFees } from '@/lib/actions/admin'
import { getStudentProfile } from '@/lib/actions/admin'
import { useChildStudentId } from '@/lib/use-child-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { generateFeeInvoicePDF } from '@/lib/pdf-utils'
import { formatDate } from '@/lib/format-request'

export default function FeesPage() {
  const childId = useChildStudentId()
  const [feeRow, setFeeRow] = useState<{
    total_amount: number
    paid_amount: number
    due_date: string
    status: string
    hostel_fee: number
    mess_fee: number
    electricity_fee: number
    maintenance_fee: number
    security_fee: number
    id: string
  } | null>(null)
  const [studentName, setStudentName] = useState('Amit Sharma')
  const [room, setRoom] = useState('101')
  const [loading, setLoading] = useState(true)

  useSafeAsyncEffect(async (isActive) => {
    if (!childId) return
    const [fees, profile] = await Promise.all([getStudentFees(childId), getStudentProfile(childId)])
    if (!isActive()) return
    if (fees.success && fees.data?.[0]) {
      setFeeRow(fees.data[0] as typeof feeRow)
    }
    if (profile.success && profile.data) {
      setStudentName(profile.data.name)
      setRoom(profile.data.room_number)
    }
    setLoading(false)
  }, [childId])

  const feesSummary = useMemo(() => {
    const total = feeRow?.total_amount ?? 48000
    const paid = feeRow?.paid_amount ?? 0
    const pending = Math.max(0, total - paid)
    return {
      totalFees: total,
      paid,
      pending,
      percentagePaid: total ? Math.round((paid / total) * 100) : 0,
      dueDate: feeRow?.due_date ? formatDate(feeRow.due_date) : '—',
    }
  }, [feeRow])

  const feeBreakdown = useMemo(() => {
    if (!feeRow) return []
    const hf = Number(feeRow.hostel_fee)
    const mf = Number(feeRow.mess_fee)
    const ef = Number(feeRow.electricity_fee)
    const ms = Number(feeRow.maintenance_fee) + Number(feeRow.security_fee)
    const paid = feeRow.status === 'paid'
    return [
      { category: 'Hostel Fees', amount: hf, paid: paid ? hf : 0, status: paid ? 'Paid' : 'Pending' },
      { category: 'Mess Charges', amount: mf, paid: paid ? mf : 0, status: paid ? 'Paid' : 'Pending' },
      { category: 'Electricity', amount: ef, paid: paid ? ef : 0, status: paid ? 'Paid' : 'Pending' },
      { category: 'Maintenance & Security', amount: ms, paid: paid ? ms : 0, status: paid ? 'Paid' : 'Pending' },
    ]
  }, [feeRow])

  const downloadReceipt = () => {
    if (!feeRow) return
    generateFeeInvoicePDF({
      id: feeRow.id,
      student: studentName,
      room: `Room ${room}`,
      amount: Number(feeRow.total_amount),
      dueDate: formatDate(feeRow.due_date),
      status: feeRow.status === 'paid' ? 'Paid' : 'Pending',
      breakdown: feeBreakdown.map((f) => ({ label: f.category, amount: Number(f.amount) })),
    })
  }

  const paymentHistory = useMemo(() => {
    if (!feeRow || feeRow.paid_amount <= 0) return []
    return [
      {
        date: formatDate(feeRow.due_date),
        amount: feeRow.paid_amount,
        method: 'Online Transfer',
        status: 'Success',
        transactionId: `TXN-${feeRow.id.slice(0, 8)}`,
      },
    ]
  }, [feeRow])

  const invoices = useMemo(() => {
    if (!feeRow) return []
    return [
      {
        month: 'Semester 4',
        amount: feeRow.total_amount,
        status: feeRow.status === 'paid' ? 'Paid' : 'Generated',
        date: formatDate(feeRow.due_date),
      },
    ]
  }, [feeRow])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="dashboard-heading font-heading font-black">Fees & Payments</h1>
        <p className="text-gray-600 text-lg mt-2">Manage and track hostel fee payments</p>
      </motion.div>

      {/* Fee Summary Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-blue-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">TOTAL FEES</p>
            <DollarSign size={20} className="text-blue-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{(feesSummary.totalFees / 1000).toFixed(0)}K</p>
          <p className="text-xs text-gray-600 mt-2">Annual hostel fees</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-100 to-green-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PAID</p>
            <CheckCircle2 size={20} className="text-green-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{(feesSummary.paid / 1000).toFixed(0)}K</p>
          <p className="text-xs text-gray-600 mt-2">{feesSummary.percentagePaid}% completed</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-red-100 to-red-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PENDING</p>
            <AlertCircle size={20} className="text-red-600" />
          </div>
          <p className="text-2xl font-heading font-black text-gray-900">{(feesSummary.pending / 1000).toFixed(0)}K</p>
          <p className="text-xs text-gray-600 mt-2">Due by {feesSummary.dueDate}</p>
        </motion.div>

        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-purple-100 to-purple-200">
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-bold text-gray-700">PAYMENT STATUS</p>
            <CreditCard size={20} className="text-purple-600" />
          </div>
          <p className="text-2xl font-heading font-black text-purple-600">{feesSummary.percentagePaid}%</p>
          <p className="text-xs text-gray-600 mt-2">On track for payment</p>
        </motion.div>
      </motion.div>

      {/* Payment Progress */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-4">Payment Progress</h3>
        <div className="mb-4">
          <div className="flex justify-between mb-2">
            <p className="font-bold text-gray-900">Overall Payment Status</p>
            <p className="font-bold text-green-600">{feesSummary.percentagePaid}%</p>
          </div>
          <div className="w-full bg-gray-200 h-6 neo-border overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${feesSummary.percentagePaid}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-green-400 to-green-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="neo-button-primary flex items-center justify-center gap-2"
          >
            <CreditCard size={20} />
            Pay Pending Fees
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={downloadReceipt}
            className="neo-button-secondary flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Download Receipt
          </motion.button>
        </div>
      </motion.div>

      {/* Fee Breakdown */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Fee Breakdown</h3>
        <div className="space-y-3">
          {feeBreakdown.map((fee, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 4 }}
              className="neo-border p-4 flex items-center justify-between"
            >
              <div className="flex-1">
                <p className="font-bold text-gray-900">{fee.category}</p>
                <div className="flex items-center gap-4 mt-2">
                  <p className="text-sm text-gray-600">
                    <span className="font-bold">{(fee.paid / 1000).toFixed(0)}K</span> / {(fee.amount / 1000).toFixed(0)}K
                  </p>
                  <div className="w-32 bg-gray-200 h-2 neo-border overflow-hidden">
                    <div
                      className="h-full bg-green-400"
                      style={{ width: `${(fee.paid / fee.amount) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              <span className={`neo-border px-3 py-1 text-xs font-bold ${
                fee.status === 'Paid' ? 'bg-green-300 text-green-900' : 'bg-orange-300 text-orange-900'
              }`}>
                {fee.status}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Payment History */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Payment History</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="neo-border border-b-4">
                <th className="text-left p-4 font-bold">Date</th>
                <th className="text-left p-4 font-bold">Amount</th>
                <th className="text-left p-4 font-bold">Method</th>
                <th className="text-left p-4 font-bold">Status</th>
                <th className="text-left p-4 font-bold">Transaction ID</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment, idx) => (
                <tr key={idx} className="neo-border border-b-2 hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{payment.date}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{(payment.amount / 1000).toFixed(0)}K</p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-gray-700">{payment.method}</p>
                  </td>
                  <td className="p-4">
                    <span className="neo-border px-3 py-1 text-xs font-bold bg-green-300 text-green-900">
                      {payment.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-bold text-gray-600">{payment.transactionId}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Invoice History */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Invoice History</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {invoices.map((invoice, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="neo-border p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-gray-900">{invoice.month}</p>
                <p className="text-sm text-gray-600">{invoice.amount.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{invoice.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`neo-border px-2 py-1 text-xs font-bold ${
                  invoice.status === 'Paid' ? 'bg-green-300 text-green-900' : 'bg-blue-300 text-blue-900'
                }`}>
                  {invoice.status}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={downloadReceipt}
                  className="p-2 hover:bg-gray-100 neo-border"
                >
                  <Download size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Payment Methods */}
      <motion.div variants={itemVariants} className="neo-card bg-gradient-to-r from-blue-50 to-purple-50">
        <h3 className="text-lg font-heading font-black mb-4 flex items-center gap-2">
          <Zap size={24} className="text-blue-600" />
          Available Payment Methods
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Credit Card', 'Debit Card', 'Bank Transfer', 'UPI', 'Wallet', 'NEFT'].map((method, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="neo-border p-4 text-center hover:bg-white transition-colors"
            >
              <p className="font-bold text-gray-900">{method}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
