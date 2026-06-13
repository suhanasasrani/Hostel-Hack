'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Home, Users, Calendar, AlertCircle, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { getStudentProfile } from '@/lib/actions/admin'
import { useChildStudentId } from '@/lib/use-child-student-id'
import { useSafeAsyncEffect } from '@/lib/use-safe-async-effect'
import { generateStudentProfilePDF } from '@/lib/pdf-utils'

export default function StudentOverviewPage() {
  const childId = useChildStudentId()
  const [studentData, setStudentData] = useState({
    name: 'Amit Sharma',
    studentId: '2024300218',
    photo: '',
    email: 'amit.sharma@hostel.demo',
    phone: '+91 98765 43210',
    branch: 'Computer Science',
    year: '2nd Year',
    cgpa: 8.4,
    joinDate: '15 Aug 2024',
  })

  const [hostelInfo, setHostelInfo] = useState({
    hostel: 'HostelOS Residency — Block A',
    room: '101',
    floor: '1st Floor',
    bed: 'Bed 1',
    capacity: 2,
    occupants: 2,
    blockIn: '15 Aug 2024',
  })

  useSafeAsyncEffect(async (isActive) => {
    if (!childId) return
    const res = await getStudentProfile(childId)
    if (!isActive()) return
    if (res.success && res.data) {
      const p = res.data
      setStudentData({
        name: p.name,
        studentId: p.student_id,
        photo: '',
        email: p.email,
        phone: p.phone,
        branch: p.branch,
        year: `${p.year}${p.year === 1 ? 'st' : p.year === 2 ? 'nd' : p.year === 3 ? 'rd' : 'th'} Year`,
        cgpa: 8.4,
        joinDate: '15 Aug 2024',
      })
      setHostelInfo((h) => ({
        ...h,
        hostel: `HostelOS Residency — Block ${p.hostel_block}`,
        room: p.room_number,
      }))
    }
  }, [childId])

  const roommateData = {
    name: 'Vikram Joshi',
    studentId: '2024300195',
    photo: '',
    branch: 'Computer Science',
    year: '2nd Year',
    room: '101',
  }

  const emergencyContact = {
    name: 'Ramesh Sharma',
    relation: 'Father',
    phone: '+91 98765 33333',
    email: 'parent.sharma@hostel.demo',
    address: 'Andheri West, Mumbai, Maharashtra',
  }

  const parentInfo = {
    fatherName: 'Ramesh Sharma',
    fatherPhone: '+91 98765 33333',
    motherName: 'Sunita Sharma',
    motherPhone: '+91 98765 33334',
    address: 'Andheri West, Mumbai, Maharashtra',
    guardianName: 'Ramesh Sharma',
  }

  const timeline = [
    { date: '12 Jun 2026', event: 'Leave approved — family function (14–16 Jun)', type: 'leave' },
    { date: '10 Jun 2026', event: 'Visitor pass approved for Ramesh Sharma', type: 'event' },
    { date: '08 Jun 2026', event: 'Complaint filed: water leakage in bathroom', type: 'event' },
    { date: '01 Jun 2026', event: 'Semester 4 hostel fee paid — ₹48,000', type: 'academic' },
    { date: '15 Aug 2024', event: 'Joined HostelOS Block A, Room 101', type: 'event' },
    { date: '10 Oct 2024', event: 'Room changed to 301-A', type: 'hostel' },
  ]

  const roomDetails = [
    { label: 'Room Number', value: '301-A', icon: Home },
    { label: 'Floor', value: '3rd Floor', icon: MapPin },
    { label: 'Building', value: 'Building B', icon: Home },
    { label: 'Capacity', value: '2 Students', icon: Users },
    { label: 'Occupants', value: '2/2', icon: Users },
    { label: 'Amenities', value: 'AC, WiFi, Attached Bath', icon: Home },
  ]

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
        <h1 className="dashboard-heading font-heading font-black">Student Overview</h1>
        <p className="text-gray-600 text-lg mt-2">Complete student profile and hostel information</p>
      </motion.div>

      {/* Student Profile & Contact Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Student Card */}
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-blue-100 to-purple-100">
          <div className="text-center mb-6">
            <div className="text-8xl mb-4">{studentData.photo}</div>
            <h2 className="text-2xl font-heading font-black text-gray-900">{studentData.name}</h2>
            <p className="text-sm font-bold text-gray-700 mt-2">{studentData.studentId}</p>
            <p className="text-xs text-gray-600 mt-1">Joined {studentData.joinDate}</p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">BRANCH</p>
              <p className="font-bold text-gray-900 text-sm">{studentData.branch}</p>
            </div>

            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">YEAR</p>
              <p className="font-heading font-black text-gray-900 text-lg">{studentData.year}</p>
            </div>

            <div className="neo-border bg-green-50 p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">CGPA</p>
              <p className="font-heading font-black text-green-600 text-lg">{studentData.cgpa}</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() =>
              generateStudentProfilePDF({
                name: studentData.name,
                studentId: studentData.studentId,
                email: studentData.email,
                phone: studentData.phone,
                branch: studentData.branch,
                year: studentData.year,
                room: hostelInfo.room,
                hostel: hostelInfo.hostel,
                parentName: parentInfo.fatherName,
                parentPhone: parentInfo.fatherPhone,
              })
            }
            className="neo-button-primary w-full"
          >
            Download Profile
          </motion.button>
        </motion.div>

        {/* Contact Information */}
        <motion.div variants={itemVariants} className="lg:col-span-2 neo-card">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Contact Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="neo-border bg-blue-50 p-4 flex items-start gap-3">
              <Mail size={20} className="text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold text-gray-600 mb-1">Email</p>
                <p className="font-bold text-gray-900 break-all text-sm">{studentData.email}</p>
              </div>
            </div>

            <div className="neo-border bg-green-50 p-4 flex items-start gap-3">
              <Phone size={20} className="text-green-600 flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold text-gray-600 mb-1">Phone</p>
                <p className="font-bold text-gray-900">{studentData.phone}</p>
              </div>
            </div>
          </div>

          {/* Academic Performance */}
          <div className="neo-border bg-gradient-to-r from-purple-50 to-pink-50 p-4">
            <p className="text-xs font-bold text-gray-600 mb-2">ACADEMIC PERFORMANCE</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-heading font-black text-3xl text-purple-600">{studentData.cgpa}</p>
                <p className="text-sm text-gray-600">Current CGPA</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">Excellent</p>
                <p className="text-xs text-gray-600">Top 10% students</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Room Details & Roommate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Room Details */}
        <motion.div variants={itemVariants} className="neo-card">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Room Details</h3>
          <div className="space-y-3">
            {roomDetails.map((detail, idx) => {
              const Icon = detail.icon
              return (
                <motion.div
                  key={idx}
                  whileHover={{ x: 4 }}
                  className="neo-border p-3 flex items-center gap-3"
                >
                  <Icon size={20} className="text-blue-600 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-600">{detail.label}</p>
                    <p className="font-bold text-gray-900">{detail.value}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Roommate Information */}
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-green-50 to-emerald-50">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Roommate Information</h3>
          <div className="text-center mb-6">
            <div className="text-6xl mb-3">{roommateData.photo}</div>
            <h4 className="text-lg font-heading font-black text-gray-900">{roommateData.name}</h4>
            <p className="text-sm font-bold text-gray-700">{roommateData.studentId}</p>
          </div>

          <div className="space-y-3">
            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">BRANCH</p>
              <p className="font-bold text-gray-900 text-sm">{roommateData.branch}</p>
            </div>

            <div className="neo-border bg-white p-3">
              <p className="text-xs font-bold text-gray-600 mb-1">YEAR</p>
              <p className="font-heading font-black text-gray-900 text-lg">{roommateData.year}</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="neo-button-secondary w-full"
            >
              Send Message
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Parent Information & Emergency Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Parent Information */}
        <motion.div variants={itemVariants} className="neo-card">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Parent Information</h3>

          <div className="space-y-4">
            <div className="neo-border bg-blue-50 p-4">
              <p className="text-xs font-bold text-gray-600 mb-1">FATHER</p>
              <p className="font-bold text-gray-900">{parentInfo.fatherName}</p>
              <p className="text-sm text-gray-600 mt-1">{parentInfo.fatherPhone}</p>
            </div>

            <div className="neo-border bg-pink-50 p-4">
              <p className="text-xs font-bold text-gray-600 mb-1">MOTHER</p>
              <p className="font-bold text-gray-900">{parentInfo.motherName}</p>
              <p className="text-sm text-gray-600 mt-1">{parentInfo.motherPhone}</p>
            </div>

            <div className="neo-border bg-purple-50 p-4">
              <p className="text-xs font-bold text-gray-600 mb-1">ADDRESS</p>
              <p className="font-bold text-gray-900 text-sm">{parentInfo.address}</p>
            </div>
          </div>
        </motion.div>

        {/* Emergency Contact */}
        <motion.div variants={itemVariants} className="neo-card bg-gradient-to-br from-red-50 to-orange-50">
          <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-red-200">Emergency Contact</h3>

          <div className="space-y-4">
            <div className="neo-border bg-white p-4">
              <p className="text-xs font-bold text-gray-600 mb-1">NAME</p>
              <p className="font-bold text-gray-900">{emergencyContact.name}</p>
              <p className="text-xs text-gray-600 mt-2">{emergencyContact.relation}</p>
            </div>

            <div className="neo-border bg-white p-4 flex items-center gap-2">
              <Phone size={18} className="text-red-600 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-gray-600">PHONE</p>
                <p className="font-bold text-gray-900">{emergencyContact.phone}</p>
              </div>
            </div>

            <div className="neo-border bg-white p-4 flex items-center gap-2">
              <Mail size={18} className="text-red-600 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-gray-600">EMAIL</p>
                <p className="font-bold text-gray-900 break-all text-sm">{emergencyContact.email}</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="neo-button-outline text-red-600 border-red-300 w-full"
            >
              Call Emergency Contact
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Timeline */}
      <motion.div variants={itemVariants} className="neo-card">
        <h3 className="text-xl font-heading font-black mb-6 pb-3 border-b-4 border-gray-200">Student Timeline</h3>

        <div className="space-y-4">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`neo-border p-4 flex items-start gap-4 ${
                item.type === 'event'
                  ? 'bg-blue-50'
                  : item.type === 'academic'
                  ? 'bg-green-50'
                  : item.type === 'leave'
                  ? 'bg-purple-50'
                  : 'bg-orange-50'
              }`}
            >
              <div className="flex-shrink-0 mt-1">
                <div
                  className={`w-4 h-4 rounded-full neo-border ${
                    item.type === 'event'
                      ? 'bg-blue-400'
                      : item.type === 'academic'
                      ? 'bg-green-400'
                      : item.type === 'leave'
                      ? 'bg-purple-400'
                      : 'bg-orange-400'
                  }`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-gray-900">{item.event}</p>
                  <span className="text-xs font-bold bg-white px-2 py-1 neo-border text-gray-700">
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
