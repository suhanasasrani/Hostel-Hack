import { jsPDF } from 'jspdf'

/** jsPDF helvetica cannot render ₹ — use ASCII-safe INR formatting */
function formatINR(amount: number | string | null | undefined): string {
  const n = Number(amount ?? 0)
  if (Number.isNaN(n)) return 'Rs. 0'
  return `Rs. ${n.toLocaleString('en-IN')}`
}

export type FeeInvoiceInput = {
  id: string
  student: string
  room: string
  amount: number
  dueDate: string
  status: string
  breakdown?: { label: string; amount: number }[]
}

export function generateFeeInvoicePDF(fee: FeeInvoiceInput) {
  const doc = new jsPDF()
  const pageW = doc.internal.pageSize.getWidth()
  const leftM = 20
  const rightM = pageW - 20
  let y = 25

  doc.setFillColor(237, 233, 254)
  doc.rect(0, 0, pageW, 40, 'F')
  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(124, 58, 237)
  doc.text('HOSTELOS', leftM, y)
  doc.setFontSize(10)
  doc.setTextColor(100, 100, 100)
  doc.text('Smart Hostel Management System', leftM, y + 7)

  doc.setFontSize(12)
  doc.setTextColor(0, 0, 0)
  doc.text(`Invoice: #${fee.id.slice(0, 8)}`, rightM, y, { align: 'right' })
  doc.setFontSize(9)
  doc.setTextColor(100, 100, 100)
  doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, rightM, y + 6, { align: 'right' })

  y = 55
  const paid = fee.status.toLowerCase() === 'paid'
  if (paid) {
    doc.setFillColor(187, 247, 208)
    doc.roundedRect(rightM - 30, y - 5, 30, 10, 3, 3, 'F')
    doc.setFontSize(8)
    doc.setTextColor(6, 95, 70)
    doc.text('PAID', rightM - 15, y + 1, { align: 'center' })
  } else {
    doc.setFillColor(254, 202, 202)
    doc.roundedRect(rightM - 36, y - 5, 36, 10, 3, 3, 'F')
    doc.setFontSize(8)
    doc.setTextColor(153, 27, 27)
    doc.text('PENDING', rightM - 18, y + 1, { align: 'center' })
  }

  doc.setTextColor(0, 0, 0)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text('Fee Invoice / Receipt', leftM, y + 1)
  y += 20

  doc.setDrawColor(0, 0, 0)
  doc.setLineWidth(0.8)
  doc.line(leftM, y, rightM, y)
  y += 12

  const drawRow = (label: string, value: string) => {
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 100, 100)
    doc.text(label, leftM, y)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(0, 0, 0)
    doc.text(value, rightM, y, { align: 'right' })
    y += 10
  }

  drawRow('Billed To', fee.student)
  drawRow('Room', fee.room)
  drawRow('Due Date', fee.dueDate)
  drawRow('Status', fee.status)

  if (fee.breakdown?.length) {
    y += 4
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('Breakdown', leftM, y)
    y += 8
    for (const line of fee.breakdown) {
      drawRow(line.label, formatINR(line.amount))
    }
  }

  y += 4
  doc.setLineWidth(0.4)
  doc.setDrawColor(200, 200, 200)
  doc.line(leftM, y, rightM, y)
  y += 12

  doc.setFillColor(245, 243, 255)
  doc.roundedRect(leftM, y - 6, rightM - leftM, 18, 4, 4, 'F')
  doc.setDrawColor(196, 181, 253)
  doc.setLineWidth(0.6)
  doc.roundedRect(leftM, y - 6, rightM - leftM, 18, 4, 4, 'S')
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(0, 0, 0)
  doc.text('TOTAL AMOUNT', leftM + 8, y + 5)
  doc.text(formatINR(fee.amount), rightM - 8, y + 5, { align: 'right' })

  y += 30
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(150, 150, 150)
  doc.text('Computer-generated receipt from HostelOS. No signature required.', pageW / 2, y, { align: 'center' })

  doc.save(`HostelOS_Invoice_${fee.id.slice(0, 8)}.pdf`)
}

export type StudentProfilePDF = {
  name: string
  studentId: string
  email: string
  phone: string
  branch: string
  year: string
  room: string
  hostel: string
  parentName?: string
  parentPhone?: string
}

export function generateStudentProfilePDF(profile: StudentProfilePDF) {
  const doc = new jsPDF()
  const leftM = 20
  let y = 25

  doc.setFillColor(219, 234, 254)
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 35, 'F')
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('HOSTELOS — Student Profile', leftM, y)
  y = 50

  const row = (label: string, value: string) => {
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 100, 100)
    doc.text(label, leftM, y)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(0, 0, 0)
    doc.text(value, leftM + 55, y)
    y += 10
  }

  row('Name', profile.name)
  row('Roll No.', profile.studentId)
  row('Email', profile.email)
  row('Phone', profile.phone)
  row('Branch', profile.branch)
  row('Year', profile.year)
  row('Room', profile.room)
  row('Hostel', profile.hostel)
  if (profile.parentName) row('Parent', profile.parentName)
  if (profile.parentPhone) row('Parent Phone', profile.parentPhone)

  y += 8
  doc.setFontSize(8)
  doc.setTextColor(150, 150, 150)
  doc.text(`Generated ${new Date().toLocaleString('en-IN')}`, leftM, y)

  doc.save(`HostelOS_Profile_${profile.studentId}.pdf`)
}

export type ReportSection = { heading: string; lines: string[] }

export function generateAdminReportPDF(
  title: string,
  dateRange: string,
  sections: ReportSection[],
  filename: string
) {
  const doc = new jsPDF()
  const pageW = doc.internal.pageSize.getWidth()
  const leftM = 20
  const rightM = pageW - 20
  let y = 25

  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('HOSTELOS', leftM, y)
  doc.setFontSize(14)
  doc.text(title, leftM, y + 10)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(100, 100, 100)
  doc.text(`Reporting period: ${dateRange}`, leftM, y + 18)
  doc.text(`Generated: ${new Date().toLocaleString('en-IN')}`, rightM, y + 18, { align: 'right' })
  y += 32

  doc.setTextColor(0, 0, 0)
  for (const section of sections) {
    if (y > 260) {
      doc.addPage()
      y = 25
    }
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text(section.heading, leftM, y)
    y += 8
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    for (const line of section.lines) {
      if (y > 275) {
        doc.addPage()
        y = 25
      }
      doc.text(line, leftM + 2, y)
      y += 6
    }
    y += 6
  }

  doc.save(filename)
}

export function downloadJsonBackup(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export type GatePassPDFInput = {
  name: string
  studentId: string
  room: string
  hostelName: string
  validity: string
  status: string
}

export function generateGatePassPDF(pass: GatePassPDFInput, qrImageData?: string) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5' })
  const pageW = doc.internal.pageSize.getWidth()
  const margin = 12
  let y = margin

  doc.setFillColor(191, 219, 254)
  doc.rect(0, 0, pageW, 42, 'F')

  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(30, 64, 175)
  doc.text('HOSTEL ID CARD', margin, y + 7)

  doc.setFontSize(13)
  doc.setTextColor(0, 0, 0)
  const hostelLines = doc.splitTextToSize(pass.hostelName, pageW - margin * 2)
  doc.text(hostelLines, margin, y + 16)

  y = 52
  doc.setFontSize(9)
  doc.setTextColor(37, 99, 235)
  doc.text('Full Name', margin, y)
  doc.setFontSize(16)
  doc.setTextColor(0, 0, 0)
  doc.text(pass.name, margin, y + 7)

  y += 20
  doc.setFontSize(9)
  doc.setTextColor(37, 99, 235)
  doc.text('Student ID', margin, y)
  doc.setFontSize(11)
  doc.setTextColor(0, 0, 0)
  doc.text(pass.studentId, margin, y + 6)

  doc.setTextColor(37, 99, 235)
  doc.text('Room Number', margin + 55, y)
  doc.setTextColor(0, 0, 0)
  doc.text(pass.room, margin + 55, y + 6)

  y += 18
  doc.setTextColor(37, 99, 235)
  doc.text('Validity', margin, y)
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.text(pass.validity, margin, y + 6)

  doc.setFontSize(9)
  doc.setTextColor(37, 99, 235)
  doc.text('Gate Status', margin + 55, y)
  doc.setTextColor(22, 163, 74)
  doc.text(pass.status, margin + 55, y + 6)

  if (qrImageData) {
    doc.addImage(qrImageData, 'PNG', pageW - margin - 32, 48, 32, 32)
  }

  y = 95
  doc.setDrawColor(147, 197, 253)
  doc.setLineWidth(0.5)
  doc.line(margin, y, pageW - margin, y)
  y += 8

  doc.setFontSize(8)
  doc.setTextColor(100, 100, 100)
  doc.text('Show this pass at the hostel gate for secure entry.', pageW / 2, y, { align: 'center' })
  doc.text(`Generated ${new Date().toLocaleString('en-IN')}`, pageW / 2, y + 5, { align: 'center' })

  doc.save(`HostelOS_GatePass_${pass.studentId}.pdf`)
}
