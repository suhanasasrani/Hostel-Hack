"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, FileDown, Download, Sparkles, CheckCircle, RefreshCw } from 'lucide-react'
import { getAdminExportData, getAdminStats, getAdminStudents, getAdminFees } from '@/lib/actions/admin'
import { generateAdminReportPDF } from '@/lib/pdf-utils'

type ReportType = 'student' | 'fee' | 'mess' | 'electricity' | 'occupancy'

export default function ReportsPanel() {
  const [selectedReport, setSelectedReport] = useState<ReportType>('student')
  const [dateRange, setDateRange]           = useState('June 2026')
  const [isGenerating, setIsGenerating]     = useState(false)
  const [isGenerated, setIsGenerated]       = useState(false)
  const [reportSections, setReportSections] = useState<{ heading: string; lines: string[] }[]>([])

  const handleGenerate = async () => {
    setIsGenerating(true)
    setIsGenerated(false)
    try {
      const [exportRes, statsRes, studentsRes, feesRes] = await Promise.all([
        getAdminExportData(),
        getAdminStats(),
        getAdminStudents(),
        getAdminFees(),
      ])
      const stats = statsRes.data
      const students = studentsRes.data ?? []
      const fees = feesRes.data ?? []
      const data = exportRes.data ?? {}

      let sections: { heading: string; lines: string[] }[] = []

      if (selectedReport === 'student') {
        sections = [
          { heading: 'Summary', lines: [`Total students: ${stats?.totalStudents ?? students.length}`, `Pending complaints: ${stats?.pendingComplaints ?? 0}`] },
          { heading: 'Student List', lines: students.map((s) => `${s.student_id} — ${s.name} — Room ${s.room} — ${s.branch} — Fees: ${s.feeStatus}`) },
        ]
      } else if (selectedReport === 'fee') {
        sections = [
          { heading: 'Collections', lines: [`Monthly revenue: Rs. ${(stats?.monthlyRevenue ?? 0).toLocaleString('en-IN')}`, `Outstanding: Rs. ${(stats?.outstandingFees ?? 0).toLocaleString('en-IN')}`] },
          { heading: 'Fee Records', lines: fees.map((f) => `${f.student_name} — Rs. ${Number(f.total_amount).toLocaleString('en-IN')} — ${f.status} — due ${f.due_date?.slice(0, 10)}`) },
        ]
      } else if (selectedReport === 'occupancy') {
        sections = [
          { heading: 'Room Status', lines: [`Occupied: ${stats?.occupiedRooms ?? 0}`, `Vacant: ${stats?.vacantRooms ?? 0}`] },
          { heading: 'By Student', lines: students.map((s) => `Room ${s.room}: ${s.name}`) },
        ]
      } else if (selectedReport === 'mess') {
        const complaints = (data.complaints as { title?: string; category?: string }[]) ?? []
        sections = [
          { heading: 'Mess-related complaints', lines: complaints.filter((c) => /food|mess/i.test(String(c.category))).map((c) => c.title ?? '') },
          { heading: 'Notes', lines: ['Mess audit based on complaint and feedback records in HostelOS.'] },
        ]
      } else {
        const complaints = (data.complaints as { title?: string }[]) ?? []
        sections = [
          { heading: 'Utility overview', lines: [`Total fee electricity component: Rs. ${fees.reduce((s, f) => s + Number(f.electricity_fee ?? 0), 0).toLocaleString('en-IN')}`] },
          { heading: 'Maintenance items', lines: complaints.filter((c) => /wifi|water|electric/i.test(c.title ?? '')).map((c) => c.title ?? '') },
        ]
      }

      setReportSections(sections)
      setIsGenerated(true)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadPdf = () => {
    generateAdminReportPDF(
      reportsInfo[selectedReport].title,
      dateRange,
      reportSections,
      reportsInfo[selectedReport].filename
    )
  }

  const reportsInfo = {
    student: {
      title:    'Student Admissions & Defaulters List',
      desc:     'Complete overview of registered students, contact information, parent details, and outstanding fee flags.',
      filename: 'hostelos_student_report_june2026.pdf',
    },
    fee: {
      title:    'Fee Balance & Collections Statement',
      desc:     'Summarized accounts of paid fees, pending balances, fine dues, and payment transaction logs.',
      filename: 'hostelos_fee_collections_june2026.pdf',
    },
    mess: {
      title:    'Mess Inventory & Daily Consumption Audits',
      desc:     'Stock lists, meal count logs, supplier delivery transactions, and kitchen utility expenses.',
      filename: 'hostelos_mess_audit_june2026.pdf',
    },
    electricity: {
      title:    'Utility Consumption & Energy Billings Report',
      desc:     'Breakdown of electricity units consumed by room, billing rates, and paid vs unpaid utility records.',
      filename: 'hostelos_electricity_billing_june2026.pdf',
    },
    occupancy: {
      title:    'Hostel Bed Occupancy & Room Status Records',
      desc:     'Floor-by-floor occupancy rates, vacant rooms list, bed layout tracking, and maintenance logs.',
      filename: 'hostelos_occupancy_report_june2026.pdf',
    },
  }

  return (
    <div className="space-y-6">
      <div className="neo-card p-6  bg-white">
        <h3 className="text-2xl font-heading font-black mb-1.5 text-black">Generate Operational Reports</h3>
        <p className="text-sm font-bold text-gray-500 mb-6">Create, preview, and download official HostelOS reporting documents</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-1 space-y-3">
            <div className="text-sm font-black uppercase text-gray-500 mb-1">1. Select Report Category</div>

            {(['student', 'fee', 'mess', 'electricity', 'occupancy'] as ReportType[]).map((type) => (
              <button
                key={type}
                onClick={() => {
                  setSelectedReport(type)
                  setIsGenerated(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3  text-left border-4 border-black transition-all hover:-translate-y-0.5 font-heading font-black cursor-pointer ${
                  selectedReport === type
                    ? 'bg-[#EDE9FE] text-[#7C3AED] shadow-[4px_4px_0_#111111]'
                    : 'bg-white hover:bg-[#F5F3FF] shadow-[2px_2px_0_#111111]'
                }`}
              >
                <FileText size={18} className={selectedReport === type ? 'text-[#7C3AED]' : 'text-gray-400'} />
                <span className="capitalize">{type} Reports</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 border-4 border-black p-6  bg-[#F5F3FF] flex flex-col justify-between">
            <div>
              <div className="text-xs font-black uppercase text-gray-500 mb-2">2. Document Parameters</div>
              <h4 className="text-xl font-heading font-black text-black mb-3">
                {reportsInfo[selectedReport].title}
              </h4>
              <p className="text-sm font-bold text-gray-600 mb-6">
                {reportsInfo[selectedReport].desc}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Reporting Cycle</label>
                  <select
                    value={dateRange}
                    onChange={(e) => {
                      setDateRange(e.target.value)
                      setIsGenerated(false)
                    }}
                    className="w-full px-3 py-2 border-[2.5px] border-black  bg-white font-bold cursor-pointer focus:outline-none"
                  >
                    <option>June 2026</option>
                    <option>May 2026</option>
                    <option>April 2026</option>
                    <option>Full Term 2026</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">File Format Preset</label>
                  <div className="px-3 py-2 border-[2.5px] border-black  bg-white font-mono text-xs font-black flex items-center justify-center h-[38px]">
                    .PDF (Adobe Acrobat)
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t-[2px] border-black/10">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 text-[#7C3AED] font-black"
                  >
                    <RefreshCw className="animate-spin" size={20} />
                    <span>Compiling database entries, compiling tables</span>
                  </motion.div>

                ) : isGenerated ? (
                  <motion.div
                    key="generated"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-emerald-600 font-black">
                      <CheckCircle size={20} />
                      <span>Report Generated Successfully!</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={downloadPdf}
                        className="flex items-center gap-1.5 px-4 py-2 border-4 border-black  bg-[#FECACA] hover:bg-[#FEE2E2] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-sm"
                      >
                        <FileDown size={16} />
                        <span>Export PDF</span>
                      </button>

                      <button
                        onClick={downloadPdf}
                        className="flex items-center gap-1.5 px-4 py-2 border-4 border-black  bg-[#BAE6FD] hover:bg-[#E0F2FE] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-sm"
                      >
                        <Download size={16} />
                        <span>Download Report</span>
                      </button>
                    </div>
                  </motion.div>

                ) : (
                  <motion.button
                    key="generate"
                    onClick={handleGenerate}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-3 border-4 border-black  bg-[#C4B5FD] hover:bg-[#DDD6FE] text-black font-heading font-black shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none cursor-pointer transition-all"
                  >
                    <Sparkles size={18} />
                    <span>Compile &amp; Generate Report</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
