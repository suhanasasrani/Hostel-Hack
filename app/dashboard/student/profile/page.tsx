'use client'

import { motion } from 'framer-motion'
import {
  Edit2, Lock, Settings, Trash2, AlertCircle, CheckCircle2,
  User, Phone, Mail, Home, Calendar, BookOpen, ShieldAlert,
  BadgeCheck, Building2, Save, X
} from 'lucide-react'
import { useState } from 'react'

/* Field row — bg passed in as site-native pastel */
const FieldRow = ({
  label, value, icon: Icon, bg = 'bg-white', editing, inputType = 'text'
}: {
  label: string; value: string; icon: React.ElementType
  bg?: string; editing?: boolean; inputType?: string
}) => (
  <div className={`flex items-start gap-4 p-4 border-4 border-black ${bg}`}>
    <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center flex-shrink-0 mt-0.5">
      <Icon size={16} className="text-gray-600" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{label}</p>
      {editing ? (
        <input type={inputType} defaultValue={value} className="neo-input w-full text-sm font-bold" />
      ) : (
        <p className="font-bold text-gray-900 text-sm break-words">{value}</p>
      )}
    </div>
  </div>
)

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  const student = {
    name: 'Amit Sharma',
    initials: 'AS',
    studentId: '2024300218',
    branch: 'Computer Science',
    year: '2nd Year',
    email: 'amit.sharma@hostel.demo',
    phone: '+91 98765 43210',
    room: '101',
    hostel: 'HostelOS Residency — Block A',
    parentName: 'Ramesh Sharma',
    parentPhone: '+91 98765 33333',
    parentEmail: 'parent.sharma@hostel.demo',
    emergencyName: 'Ramesh Sharma',
    emergencyPhone: '+91 98765 33333',
    emergencyRelation: 'Father',
    joinDate: '15 Aug 2024',
    hostelFees: '48,000',
    feeStatus: 'Paid' as 'Paid' | 'Unpaid',
  }

  return (
    <div className="space-y-8">

      {/* ── Header ── same gradient hero as dashboard */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="neo-card bg-gradient-to-r from-blue-100 to-slate-100 border-4 border-black flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h1 className="dashboard-heading font-heading font-black text-black">My Profile</h1>
          <p className="text-sm font-bold text-gray-600 mt-1">
            {student.studentId} &nbsp;·&nbsp; {student.branch} &nbsp;·&nbsp; {student.year}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isEditing && (
            <motion.button
              initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => setIsEditing(false)}
              className="neo-button-outline flex items-center gap-2 text-sm"
            >
              <X size={15} /> Cancel
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-2 text-sm font-bold px-5 py-3 border-4 border-black shadow-[4px_4px_0_#111] hover:shadow-[6px_6px_0_#111] transition-all ${
              isEditing ? 'bg-black text-white' : 'bg-yellow-300 text-black'
            }`}
          >
            {isEditing ? <><Save size={15} /> Save Changes</> : <><Edit2 size={15} /> Edit Profile</>}
          </motion.button>
        </div>
      </motion.div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ─── LEFT: Identity Card ─── */}
        <motion.div
          initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 flex flex-col gap-4"
        >
          {/* Avatar identity card */}
          <div className="neo-card p-0 overflow-hidden border-4 border-black shadow-[6px_6px_0_#111]">
            {/* Pastel top band — site uses pink-200/orange-200 for sticky notes, blue gradient for hero */}
            <div className="bg-gradient-to-r from-blue-100 to-slate-100 h-20 border-b-4 border-black relative">
              <div className="absolute -bottom-9 left-1/2 -translate-x-1/2">
                <div className="w-[72px] h-[72px] bg-yellow-300 border-4 border-black shadow-[4px_4px_0_#111] flex items-center justify-center">
                  <span className="text-2xl font-heading font-black text-black">{student.initials}</span>
                </div>
              </div>
            </div>
            <div className="pt-12 pb-5 px-6 text-center bg-white">
              <h2 className="text-2xl font-heading font-black text-black">{student.name}</h2>
              <div className="inline-block mt-2 px-3 py-0.5 bg-slate-100 border-2 border-black text-[11px] font-black text-gray-500 tracking-widest">
                {student.studentId}
              </div>
              <p className="mt-2 text-xs font-bold text-gray-400 leading-snug">{student.branch}</p>
            </div>

            {/* Stats strip — same bg-slate-100 as dashboard stat cards */}
            <div className="grid grid-cols-3 border-t-4 border-black">
              {[
                { label: 'Year', value: student.year,       bg: 'bg-blue-50'   },
                { label: 'Room', value: student.room,       bg: 'bg-purple-50' },
                { label: 'Fees', value: student.feeStatus,  bg: 'bg-green-50'  },
              ].map((s, i) => (
                <div key={i} className={`${s.bg} p-3 text-center ${i < 2 ? 'border-r-4 border-black' : ''}`}>
                  <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">{s.label}</p>
                  <p className="font-heading font-black text-sm text-black mt-0.5 leading-tight">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hostel — from-purple-50 to-pink-50 (same as complaints category) */}
          <div className="neo-card bg-gradient-to-br from-purple-50 to-pink-50 border-4 border-black p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center flex-shrink-0">
              <Building2 size={16} className="text-purple-400" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Hostel</p>
              <p className="font-bold text-gray-900 text-sm leading-snug">{student.hostel}</p>
            </div>
          </div>

          {/* Join date — from-yellow-50 to-orange-50 */}
          <div className="neo-card bg-gradient-to-br from-yellow-50 to-orange-50 border-4 border-black p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center flex-shrink-0">
              <Calendar size={16} className="text-orange-400" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Member Since</p>
              <p className="font-heading font-black text-black">{student.joinDate}</p>
            </div>
          </div>

          {/* Fee status — from-green-50 to-emerald-50 */}
          <div className="neo-card bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-black p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center flex-shrink-0">
              {student.feeStatus === 'Paid'
                ? <CheckCircle2 size={16} className="text-green-500" />
                : <AlertCircle  size={16} className="text-red-400" />}
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Fee Status</p>
              <p className={`font-heading font-black ${student.feeStatus === 'Paid' ? 'text-green-700' : 'text-red-600'}`}>
                {student.feeStatus}
              </p>
            </div>
            <div className="text-right border-l-2 border-green-200 pl-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Amount</p>
              <p className="font-heading font-black text-black text-sm">Rs. {student.hostelFees}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              className="neo-button-primary w-full flex items-center justify-center gap-2 text-sm"
            >
              <Lock size={15} /> Change Password
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              className="neo-button-outline w-full flex items-center justify-center gap-2 text-sm"
            >
              <Settings size={15} /> Account Settings
            </motion.button>
          </div>
        </motion.div>

        {/* ─── RIGHT: Info sections ─── */}
        <motion.div
          initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05 }}
          className="lg:col-span-2 flex flex-col gap-5"
        >

          {/* Personal & Academic — blue/cyan header like complaints */}
          <div className="neo-card p-0 overflow-hidden border-4 border-black shadow-[6px_6px_0_#111]">
            <div className="flex items-center gap-3 px-5 py-4 border-b-4 border-black bg-gradient-to-r from-blue-50 to-cyan-50">
              <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center">
                <User size={15} className="text-blue-400" />
              </div>
              <h3 className="font-heading font-black text-gray-800 text-sm uppercase tracking-wide">Personal &amp; Academic</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="sm:border-r-4 border-black border-b-4 border-black">
                <FieldRow label="Full Name" value={student.name} icon={User} bg="bg-white" editing={isEditing} />
              </div>
              <div className="border-b-4 border-black">
                <FieldRow label="Student ID" value={student.studentId} icon={BadgeCheck} bg="bg-slate-50" />
              </div>
              <div className="sm:border-r-4 border-black border-b-4 border-black">
                <FieldRow label="Email Address" value={student.email} icon={Mail} bg="bg-blue-50" editing={isEditing} inputType="email" />
              </div>
              <div className="border-b-4 border-black">
                <FieldRow label="Phone Number" value={student.phone} icon={Phone} bg="bg-cyan-50" editing={isEditing} inputType="tel" />
              </div>
              <div className="sm:col-span-2">
                <FieldRow label="Branch / Programme" value={student.branch} icon={BookOpen} bg="bg-slate-50" />
              </div>
            </div>
          </div>

          {/* Hostel Assignment — purple/pink header */}
          <div className="neo-card p-0 overflow-hidden border-4 border-black shadow-[6px_6px_0_#111]">
            <div className="flex items-center gap-3 px-5 py-4 border-b-4 border-black bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center">
                <Home size={15} className="text-purple-400" />
              </div>
              <h3 className="font-heading font-black text-gray-800 text-sm uppercase tracking-wide">Hostel Assignment</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3">
              <div className="sm:border-r-4 border-black border-b-4 sm:border-b-0 border-black">
                <FieldRow label="Hostel Name" value={student.hostel} icon={Building2} bg="bg-purple-50" />
              </div>
              <div className="sm:border-r-4 border-black border-b-4 sm:border-b-0 border-black">
                <FieldRow label="Room Number" value={student.room} icon={Home} bg="bg-pink-50" />
              </div>
              <div>
                <FieldRow label="Academic Year" value={student.year} icon={BookOpen} bg="bg-white" />
              </div>
            </div>
          </div>

          {/* Parent + Emergency */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Parent — yellow/orange header */}
            <div className="neo-card p-0 overflow-hidden border-4 border-black shadow-[6px_6px_0_#111]">
              <div className="flex items-center gap-3 px-5 py-4 border-b-4 border-black bg-gradient-to-r from-yellow-50 to-orange-50">
                <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center">
                  <User size={15} className="text-orange-400" />
                </div>
                <h3 className="font-heading font-black text-gray-800 text-sm uppercase tracking-wide">Parent Details</h3>
              </div>
              <div className="border-b-4 border-black">
                <FieldRow label="Parent Name" value={student.parentName} icon={User} bg="bg-yellow-50" editing={isEditing} />
              </div>
              <div className="border-b-4 border-black">
                <FieldRow label="Phone" value={student.parentPhone} icon={Phone} bg="bg-orange-50" editing={isEditing} inputType="tel" />
              </div>
              <FieldRow label="Email" value={student.parentEmail} icon={Mail} bg="bg-white" editing={isEditing} inputType="email" />
            </div>

            {/* Emergency — red/rose header */}
            <div className="neo-card p-0 overflow-hidden border-4 border-black shadow-[6px_6px_0_#111]">
              <div className="flex items-center gap-3 px-5 py-4 border-b-4 border-black bg-gradient-to-r from-red-50 to-rose-50">
                <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center">
                  <ShieldAlert size={15} className="text-red-400" />
                </div>
                <h3 className="font-heading font-black text-gray-800 text-sm uppercase tracking-wide">Emergency Contact</h3>
              </div>
              <div className="border-b-4 border-black">
                <FieldRow label="Contact Name" value={student.emergencyName} icon={User} bg="bg-red-50" editing={isEditing} />
              </div>
              <div className="border-b-4 border-black">
                <FieldRow label="Relation" value={student.emergencyRelation} icon={BadgeCheck} bg="bg-rose-50" />
              </div>
              <FieldRow label="Phone Number" value={student.emergencyPhone} icon={Phone} bg="bg-white" editing={isEditing} inputType="tel" />
            </div>
          </div>

          {/* Danger Zone — pink-200 sticky note style */}
          <div className="neo-card p-0 overflow-hidden border-4 border-black shadow-[6px_6px_0_#111]">
            <div className="flex items-center gap-3 px-5 py-4 border-b-4 border-black bg-orange-200">
              <div className="w-8 h-8 bg-white border-2 border-black flex items-center justify-center">
                <AlertCircle size={15} className="text-red-500" />
              </div>
              <h3 className="font-heading font-black text-gray-800 text-sm uppercase tracking-wide">Danger Zone</h3>
            </div>
            <div className="p-6 flex items-center justify-between gap-6 flex-wrap bg-orange-50">
              <div>
                <p className="font-black text-gray-800 text-sm">Delete Account</p>
                <p className="text-xs text-gray-500 mt-0.5">Once deleted, there is no going back. Please be certain.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2.5 border-4 border-black bg-white text-gray-700 font-black text-sm shadow-[4px_4px_0_#111] hover:shadow-[6px_6px_0_#111] hover:bg-red-50 hover:text-red-600 transition-all flex-shrink-0"
              >
                <Trash2 size={15} /> Delete Account
              </motion.button>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
