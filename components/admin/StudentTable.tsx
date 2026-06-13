"use client"

import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Search, Filter, Users, UserPlus, AlertTriangle, CheckCircle } from 'lucide-react'
import { getAdminStudents } from '@/lib/actions/admin'

type Student = {
  id: string
  name: string
  room: number
  dept: string
  year: number
  feeStatus: 'Paid' | 'Defaulter'
  gender: 'Male' | 'Female'
}

const INITIAL_STUDENTS: Student[] = []

export default function StudentTable() {
  const [rows, setRows] = useState<Student[]>(INITIAL_STUDENTS)
  const [query, setQuery] = useState('')
  const [deptFilter, setDeptFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  useEffect(() => {
    getAdminStudents().then((res) => {
      if (res.success && res.data) {
        setRows(
          res.data.map((s) => ({
            id: s.student_id,
            name: s.name,
            room: Number.parseInt(s.room, 10) || 0,
            dept: s.branch,
            year: s.year,
            feeStatus: s.feeStatus === 'Paid' ? 'Paid' : 'Defaulter',
            gender: 'Male' as const,
          }))
        )
      }
    })
  }, [])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<Student | null>(null)

  // Quick Stats
  const stats = useMemo(() => {
    const total = rows.length
    const boys = rows.filter((r) => r.gender === 'Male').length
    const girls = rows.filter((r) => r.gender === 'Female').length
    const defaulters = rows.filter((r) => r.feeStatus === 'Defaulter').length
    const newAdmissions = rows.filter((r) => r.year === 1).length
    return { total, boys, girls, defaulters, newAdmissions }
  }, [rows])

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const matchesQuery =
        r.id.toLowerCase().includes(query.toLowerCase()) ||
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.room.toString().includes(query)
      const matchesDept = deptFilter === 'All' || r.dept === deptFilter
      const matchesStatus = statusFilter === 'All' || r.feeStatus === statusFilter
      return matchesQuery && matchesDept && matchesStatus
    })
  }, [rows, query, deptFilter, statusFilter])

  function openAdd() {
    setEditing(null)
    setIsModalOpen(true)
  }

  function openEdit(s: Student) {
    setEditing(s)
    setIsModalOpen(true)
  }

  function saveStudent(payload: Student) {
    setRows((prev) => {
      const exists = prev.find((p) => p.id === payload.id)
      if (exists) {
        return prev.map((p) => (p.id === payload.id ? payload : p))
      }
      return [payload, ...prev]
    })
    setIsModalOpen(false)
  }

  function deleteStudent(id: string) {
    if (confirm('Are you sure you want to delete this student record?')) {
      setRows((prev) => prev.filter((p) => p.id !== id))
    }
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border-4 border-black p-4  bg-[#BFDBFE] shadow-[4px_4px_0_#111111] flex items-center gap-3">
          <div className="p-2 border-2 border-black bg-white ">
            <Users size={20} />
          </div>
          <div>
            <div className="text-xs font-black text-black/60 uppercase">Total Boys</div>
            <div className="text-2xl font-heading font-black">{1420 + stats.boys}</div>
          </div>
        </div>

        <div className="border-4 border-black p-4  bg-[#FBCFE8] shadow-[4px_4px_0_#111111] flex items-center gap-3">
          <div className="p-2 border-2 border-black bg-white ">
            <Users size={20} />
          </div>
          <div>
            <div className="text-xs font-black text-black/60 uppercase">Total Girls</div>
            <div className="text-2xl font-heading font-black">{1030 + stats.girls}</div>
          </div>
        </div>

        <div className="border-4 border-black p-4  bg-[#FEF08A] shadow-[4px_4px_0_#111111] flex items-center gap-3">
          <div className="p-2 border-2 border-black bg-white ">
            <UserPlus size={20} />
          </div>
          <div>
            <div className="text-xs font-black text-black/60 uppercase">New Admissions</div>
            <div className="text-2xl font-heading font-black">{120 + stats.newAdmissions}</div>
          </div>
        </div>

        <div className="border-4 border-black p-4  bg-[#FED7AA] shadow-[4px_4px_0_#111111] flex items-center gap-3">
          <div className="p-2 border-2 border-black bg-white ">
            <AlertTriangle size={20} />
          </div>
          <div>
            <div className="text-xs font-black text-black/60 uppercase">Defaulters</div>
            <div className="text-2xl font-heading font-black text-rose-500">{15 + stats.defaulters}</div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="neo-card p-6 ">
        {/* Table Controls */}
        <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between mb-6">
          <h3 className="text-2xl font-heading font-black">Student Records</h3>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[200px]">
              <input
                type="text"
                placeholder="Search by ID, name or room..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-4 border-black  focus:outline-none font-bold"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
            </div>

            {/* Department Filter */}
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-700" />
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-3 py-2 border-4 border-black  bg-white font-bold cursor-pointer focus:outline-none"
              >
                <option value="All">All Departments</option>
                <option value="CS">Computer Science (CS)</option>
                <option value="EE">Electrical Eng. (EE)</option>
                <option value="ME">Mechanical Eng. (ME)</option>
                <option value="CE">Civil Eng. (CE)</option>
              </select>
            </div>

            {/* Fee Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border-4 border-black  bg-white font-bold cursor-pointer focus:outline-none"
            >
              <option value="All">All Fee Statuses</option>
              <option value="Paid">Paid Only</option>
              <option value="Defaulter">Defaulters Only</option>
            </select>

            {/* Add Student Button */}
            <button
              onClick={openAdd}
              className="flex items-center gap-2 px-4 py-2 border-4 border-black  bg-[#86EFAC] hover:bg-[#bbf7d0] text-black font-heading font-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Plus size={18} />
              <span>Add Student</span>
            </button>
          </div>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto border-4 border-black ">
          <table className="w-full border-collapse text-left bg-white font-bold">
            <thead className="bg-[#F5F3FF] border-b-4 border-black text-black">
              <tr>
                <th className="p-4 font-black">Student ID</th>
                <th className="p-4 font-black">Name</th>
                <th className="p-4 font-black">Room Number</th>
                <th className="p-4 font-black">Department</th>
                <th className="p-4 font-black">Year</th>
                <th className="p-4 font-black">Fee Status</th>
                <th className="p-4 font-black text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-[3px] divide-black/10">
              {filtered.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-mono">{student.id}</td>
                  <td className="p-4">{student.name}</td>
                  <td className="p-4">Room {student.room}</td>
                  <td className="p-4">{student.dept}</td>
                  <td className="p-4">Year {student.year}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1  border-[2.5px] border-black text-xs font-black shadow-[2px_2px_0_#111111] ${
                        student.feeStatus === 'Paid'
                          ? 'bg-[#86EFAC]/30 text-green-700'
                          : 'bg-[#FCA5A5]/30 text-rose-600'
                      }`}
                    >
                      {student.feeStatus === 'Paid' ? (
                        <CheckCircle size={12} />
                      ) : (
                        <AlertTriangle size={12} />
                      )}
                      {student.feeStatus}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center items-center gap-2">
                      <button
                        onClick={() => openEdit(student)}
                        className="p-1.5 border-2 border-black  bg-[#FDE68A] hover:bg-[#FEF08A] text-black shadow-[2px_2px_0_#111111] shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                        title="Edit Student"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => deleteStudent(student.id)}
                        className="p-1.5 border-2 border-black  bg-[#FCA5A5] hover:bg-[#FECACA] text-black shadow-[2px_2px_0_#111111] shadow-[4px_4px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                        title="Delete Student"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500 font-heading font-black text-lg bg-gray-50">
                    No students match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <StudentModal
            initial={editing}
            onClose={() => setIsModalOpen(false)}
            onSave={saveStudent}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function StudentModal({ initial, onClose, onSave }: any) {
  const [form, setForm] = useState<Student>(
    initial || {
      id: `STU00${Math.floor(109 + Math.random() * 900)}`,
      name: '',
      room: 301,
      dept: 'CS',
      year: 1,
      feeStatus: 'Paid',
      gender: 'Male',
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.id) {
      alert('Please fill out all fields!')
      return
    }
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />

      {/* Dialog box */}
      <motion.div
        initial={{ scale: 0.9, y: 20, rotate: -1 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.9, y: 20, rotate: 1 }}
        className="relative w-full max-w-lg p-6 bg-white  border-[4px] border-black shadow-[8px_8px_0_#111111] z-10 text-black overflow-y-auto max-h-[90vh]"
      >
        <h4 className="text-3xl font-heading font-black mb-6">
          {initial ? ' Edit Student Info' : ' Register New Student'}
        </h4>

        <form onSubmit={handleSubmit} className="space-y-4 font-bold">
          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Student ID</label>
            <input
              value={form.id}
              disabled={!!initial}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              className="w-full px-4 py-2 border-4 border-black  focus:outline-none focus:bg-[#FFF8E7] disabled:bg-gray-100 disabled:cursor-not-allowed font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2 border-4 border-black  focus:outline-none focus:bg-[#FFF8E7]"
              placeholder="e.g. Rahul Gupta"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-black mb-1.5 uppercase">Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as any })}
                className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-black mb-1.5 uppercase">Room Number</label>
              <input
                type="number"
                value={form.room || ''}
                onChange={(e) => setForm({ ...form, room: Number(e.target.value) })}
                className="w-full px-4 py-2 border-4 border-black  focus:outline-none focus:bg-[#FFF8E7]"
                min={101}
                max={500}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-black mb-1.5 uppercase">Department</label>
              <select
                value={form.dept}
                onChange={(e) => setForm({ ...form, dept: e.target.value })}
                className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
              >
                <option value="CS">CS (Comp Sci)</option>
                <option value="EE">EE (Electrical)</option>
                <option value="ME">ME (Mechanical)</option>
                <option value="CE">CE (Civil)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-black mb-1.5 uppercase">Academic Year</label>
              <select
                value={form.year}
                onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                className="w-full px-4 py-2 border-4 border-black  focus:outline-none bg-white cursor-pointer"
              >
                <option value={1}>1st Year</option>
                <option value={2}>2nd Year</option>
                <option value={3}>3rd Year</option>
                <option value={4}>4th Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-black mb-1.5 uppercase">Fee Status</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="feeStatus"
                  checked={form.feeStatus === 'Paid'}
                  onChange={() => setForm({ ...form, feeStatus: 'Paid' })}
                  className="w-4 h-4 border-2 border-black text-[#6BCB77]"
                />
                <span>Paid</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="feeStatus"
                  checked={form.feeStatus === 'Defaulter'}
                  onChange={() => setForm({ ...form, feeStatus: 'Defaulter' })}
                  className="w-4 h-4 border-2 border-black text-[#FF5D8F]"
                />
                <span className="text-red-500 font-black">Defaulter</span>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t-4 border-black/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border-4 border-black  bg-white hover:bg-gray-100 text-black transition-all cursor-pointer font-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 border-4 border-black  bg-[#86EFAC] hover:bg-[#bbf7d0] text-black shadow-[4px_4px_0_#111111] hover:shadow-[6px_6px_0_#111111] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer font-black"
            >
              {initial ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
