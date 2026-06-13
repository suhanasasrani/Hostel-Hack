'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { DollarSign, TrendingUp, AlertCircle, Download, X, CreditCard } from 'lucide-react'
import { useState } from 'react'
import { generateFeeInvoicePDF } from '@/lib/pdf-utils'

export default function FeesAndBillsPage() {
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)

  const feeStatus = {
    hostelFee: 120000,
    paid: 120000,
    electricity: 2500,
    latePenalty: 0,
    totalDue: 2500,
  }

  const paymentHistory = [
    { date: 'Oct 15, 2024', amount: '15,000', status: 'Success', txnId: 'TXN123456', receiptId: 'RCP001' },
    { date: 'Sep 20, 2024', amount: '15,000', status: 'Success', txnId: 'TXN123457', receiptId: 'RCP002' },
    { date: 'Aug 18, 2024', amount: '15,000', status: 'Success', txnId: 'TXN123458', receiptId: 'RCP003' },
    { date: 'Jul 22, 2024', amount: '15,000', status: 'Success', txnId: 'TXN123459', receiptId: 'RCP004' },
    { date: 'Jun 25, 2024', amount: '15,000', status: 'Success', txnId: 'TXN123460', receiptId: 'RCP005' },
  ]

  const feeBreakdown = [
    { category: 'Room Rent', amount: 100000, percentage: 80 },
    { category: 'Utilities', amount: 15000, percentage: 12 },
    { category: 'Maintenance', amount: 5000, percentage: 4 },
    { category: 'Security', amount: 5000, percentage: 4 },
  ]

  const downloadReceipt = (receiptId: string, txnId: string) => {
    generateFeeInvoicePDF({
      id: receiptId,
      student: 'Amit Sharma',
      room: 'Room 101',
      amount: 15000,
      dueDate: new Date().toLocaleDateString('en-IN'),
      status: 'Paid',
      breakdown: [{ label: `Txn ${txnId}`, amount: 15000 }],
    })
  }

  const handlePaymentSubmit = () => {
    console.log('[v0] Processing payment')
    setShowPaymentModal(false)
    alert('Payment processed successfully! (Demo)')
  }

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="dashboard-heading font-heading font-black mb-2 text-foreground">Fees & Bills</h1>
        <p className="text-muted-foreground text-lg">View and manage your billing information</p>
      </motion.div>

      {/* Fee Status Cards - Pastel Colors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="neo-card bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-black shadow-[6px_6px_0_#000] hover:shadow-[10px_10px_0_#000] transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg border-2 border-black">
              <DollarSign size={28} className="text-green-600" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-green-200 border border-black">Paid</span>
          </div>
          <p className="text-muted-foreground text-sm font-bold mb-2">Hostel Fee Status</p>
          <p className="text-4xl font-heading font-black text-black">{(feeStatus.paid / 1000).toFixed(0)}k</p>
          <p className="text-muted-foreground text-xs mt-3 font-semibold">Annual Amount Paid</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="neo-card bg-gradient-to-br from-blue-50 to-cyan-50 border-4 border-black shadow-[6px_6px_0_#000] hover:shadow-[10px_10px_0_#000] transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg border-2 border-black">
              <TrendingUp size={28} className="text-blue-600" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-blue-200 border border-black">Current</span>
          </div>
          <p className="text-muted-foreground text-sm font-bold mb-2">Electricity Charges</p>
          <p className="text-4xl font-heading font-black text-black">{feeStatus.electricity}</p>
          <p className="text-muted-foreground text-xs mt-3 font-semibold">This Month</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="neo-card bg-gradient-to-br from-orange-50 to-amber-50 border-4 border-black shadow-[6px_6px_0_#000] hover:shadow-[10px_10px_0_#000] transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg border-2 border-black">
              <AlertCircle size={28} className="text-orange-600" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-orange-200 border border-black">Action</span>
          </div>
          <p className="text-muted-foreground text-sm font-bold mb-2">Total Due</p>
          <p className="text-4xl font-heading font-black text-black">{feeStatus.totalDue}</p>
          <p className="text-muted-foreground text-xs mt-3 font-semibold">Due by Nov 15</p>
        </motion.div>
      </div>

      {/* Fee Breakdown - Unique Design */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="neo-card bg-white border-4 border-black"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-heading font-black mb-2 text-black">Fee Breakdown</h2>
          <p className="text-muted-foreground text-sm">Annual hostel fee distribution</p>
        </div>

        <div className="space-y-6">
          {feeBreakdown.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white"
            >
              <div className="flex justify-between items-baseline mb-3">
                <p className="font-heading font-bold text-black text-base">{item.category}</p>
                <p className="font-heading font-black text-black text-lg">{item.amount.toLocaleString()}</p>
              </div>
              <div className="relative w-full h-10 bg-gray-100 border-2 border-black rounded-lg overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.percentage}%` }}
                  transition={{ duration: 1.2, delay: i * 0.1 }}
                  className={`h-full border-r-2 border-black flex items-center justify-center ${
                    i === 0 ? 'bg-gradient-to-r from-emerald-200 to-emerald-100' :
                    i === 1 ? 'bg-gradient-to-r from-blue-200 to-blue-100' :
                    i === 2 ? 'bg-gradient-to-r from-purple-200 to-purple-100' :
                    'bg-gradient-to-r from-pink-200 to-pink-100'
                  }`}
                >
                  {item.percentage >= 15 && <span className="text-xs font-black text-black">{item.percentage}%</span>}
                </motion.div>
              </div>
              {item.percentage < 15 && <p className="text-xs font-bold text-black mt-1">{item.percentage}%</p>}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Payment History - Enhanced with Download */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="neo-card bg-white border-4 border-black"
      >
        <div className="mb-6">
          <h2 className="text-3xl font-heading font-black text-black">Payment History</h2>
        </div>

        <div className="space-y-3">
          {paymentHistory.map((payment, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-black rounded-lg hover:shadow-[4px_4px_0_#000] transition-all"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-green-400 border-2 border-black rounded-full"></div>
                  <p className="font-heading font-bold text-black">{payment.date}</p>
                </div>
                <p className="text-xs text-muted-foreground">ID: {payment.txnId}</p>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="text-right">
                  <p className="font-heading font-black text-black text-lg">{payment.amount}</p>
                  <span className="text-xs font-bold px-2 py-1 bg-green-200 border border-black rounded inline-block">
                    {payment.status}
                  </span>
                </div>

                <button
                  onClick={() => downloadReceipt(payment.receiptId, payment.txnId)}
                  className="p-2 bg-blue-100 hover:bg-blue-200 border-2 border-black rounded-lg transition-colors flex items-center gap-2 font-bold text-sm text-black"
                  title="Download Receipt"
                >
                  <Download size={18} />
                  <span className="hidden sm:inline">Receipt</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Payment Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowPaymentModal(true)}
        className="w-full neo-button-primary text-lg font-heading font-black py-4 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white flex items-center justify-center gap-3"
      >
        <CreditCard size={24} />
        Make Payment Now
      </motion.button>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowPaymentModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="neo-card bg-white max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b-4 border-black">
                <h3 className="text-2xl font-heading font-black text-black">Payment Gateway</h3>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={24} className="text-black" />
                </button>
              </div>

              {/* Amount Section */}
              <div className="mb-6 p-4 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-black rounded-lg">
                <p className="text-muted-foreground text-sm font-bold mb-2">AMOUNT DUE</p>
                <p className="text-4xl font-heading font-black text-black">{feeStatus.totalDue}</p>
              </div>

              {/* Payment Method Selection */}
              <div className="mb-6 space-y-3">
                <p className="font-heading font-bold text-black text-sm">SELECT PAYMENT METHOD</p>
                {['UPI', 'Credit Card', 'Debit Card', 'Net Banking'].map((method) => (
                  <button
                    key={method}
                    onClick={() => setSelectedPayment(method)}
                    className={`w-full p-3 border-2 font-bold text-sm transition-all text-left ${
                      selectedPayment === method
                        ? 'bg-blue-100 border-black'
                        : 'bg-white border-black hover:bg-gray-50'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {/* Terms */}
              <div className="mb-6 p-3 bg-yellow-50 border-2 border-black rounded-lg">
                <p className="text-xs text-muted-foreground">
                  By proceeding, you agree to our payment terms and conditions. Your payment is secure and encrypted.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 neo-button-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePaymentSubmit}
                  disabled={!selectedPayment}
                  className={`flex-1 neo-button-primary ${!selectedPayment ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Proceed to Pay
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
