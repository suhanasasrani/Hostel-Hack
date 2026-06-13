"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { User, Lock, ArrowLeft } from 'lucide-react'

export default function HostelAdminLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    localStorage.setItem('userRole', 'admin')
    localStorage.setItem('userEmail', email)
    router.push('/dashboard/admin')
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT: Branding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative overflow-hidden p-10 rounded-[16px] border-[5px] border-black bg-yellow-50"
          >
            <motion.div
              animate={{ rotate: [ -3, 2, -2, 0 ] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute -top-10 -left-10 w-40 h-40 bg-[#FFD93D] opacity-90 rounded-[18px] neo-border"
              style={{ boxShadow: '12px 12px 0 #000' }}
            />

            <motion.div
              className="absolute -bottom-8 -right-8 w-36 h-36 bg-[#FF5D8F] rounded-[18px]"
              animate={{ rotate: [4, -4, 4] }}
              transition={{ repeat: Infinity, duration: 9 }}
              style={{ boxShadow: '12px 12px 0 #000' }}
            />

            <div className="relative z-10">
              <h1 className="text-5xl md:text-6xl font-heading font-black text-black leading-tight">
                HostelOS Admin Portal
              </h1>
              <p className="mt-6 text-lg text-black/80 max-w-md">
                Manage Students, Rooms, Fees, Mess, Security and Analytics from one dashboard.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 max-w-sm">
                <span className="px-3 py-2 bg-[#4D96FF] text-white rounded-md font-bold text-sm shadow-md neo-border">Student Management</span>
                <span className="px-3 py-2 bg-[#FF5D8F] text-white rounded-md font-bold text-sm shadow-md neo-border">Room Allocation</span>
                <span className="px-3 py-2 bg-[#6BCB77] text-white rounded-md font-bold text-sm shadow-md neo-border">Fee Management</span>
                <span className="px-3 py-2 bg-[#FFD93D] text-black rounded-md font-bold text-sm shadow-md neo-border">Electricity Billing</span>
                <span className="px-3 py-2 bg-[#111111] text-white rounded-md font-bold text-sm shadow-md neo-border">Mess Management</span>
                <span className="px-3 py-2 bg-[#4D96FF] text-white rounded-md font-bold text-sm shadow-md neo-border">Analytics & Reports</span>
              </div>

              <div className="mt-10">
                <p className="text-sm font-bold">Decorative neo-brutalist shapes</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Login Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center"
          >
            <div className="w-full max-w-md">
              <motion.div
                whileHover={{ y: -6, rotate: -1 }}
                className="bg-white rounded-[14px] border-[5px] border-black p-8 shadow-2xl"
                style={{ boxShadow: '20px 20px 0 rgba(0,0,0,0.9)' }}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="w-20 h-20 bg-[#4D96FF] rounded-full flex items-center justify-center neo-border text-white" style={{ boxShadow: '8px 8px 0 #000' }}>
                    <User size={34} />
                  </div>
                </div>

                <h2 className="text-3xl font-heading font-black text-black text-center">Admin Login</h2>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Email Address</label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      required
                      placeholder="admin@hostelos.com"
                      className="w-full px-4 py-3 rounded-lg border-[4px] border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Password</label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type="password"
                      required
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 rounded-lg border-[4px] border-black focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2">
                      <input type="checkbox" checked={remember} onChange={() => setRemember(!remember)} className="w-4 h-4 border-black" />
                      <span className="text-sm font-medium">Remember Me</span>
                    </label>

                    <Link href="#" className="text-sm font-medium text-blue-600 hover:underline">Forgot Password?</Link>
                  </div>

                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-[#FFD93D] text-black font-bold py-3 rounded-lg border-[4px] border-black"
                    >
                      {isLoading ? 'Signing In...' : 'Login'}
                    </motion.button>

                    <motion.button
                      whileHover={{ y: -3 }}
                      onClick={() => router.push('/')}
                      type="button"
                      className="w-full bg-white text-black font-bold py-3 rounded-lg border-[4px] border-black flex items-center justify-center gap-2"
                    >
                      <ArrowLeft size={18} /> Back to Home
                    </motion.button>
                  </div>
                </form>

                <div className="mt-6 pt-4 border-t border-black/20">
                  <h3 className="font-bold text-sm">Secure Admin Access</h3>
                  <p className="text-sm text-gray-700 mt-1">Role-Based Authentication  Protected Hostel Data</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
