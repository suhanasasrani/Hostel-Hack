'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Users, Shield, User, UserCog } from 'lucide-react'
import {
  DEMO_ACCOUNTS,
  findDemoAccount,
  getDemoHint,
  type DemoRole,
  STUDENT_ID_KEY,
  USER_ROLE_KEY,
  USER_EMAIL_KEY,
  USER_NAME_KEY,
  CHILD_STUDENT_ID_KEY,
} from '@/lib/constants'

export default function LoginPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<DemoRole | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const roles: { id: DemoRole; label: string; icon: typeof User; color: string }[] = [
    { id: 'student', label: 'Student', icon: User, color: 'bg-blue-400' },
    { id: 'parent', label: 'Parent', icon: Users, color: 'bg-green-400' },
    { id: 'warden', label: 'Warden', icon: Shield, color: 'bg-orange-400' },
    { id: 'admin', label: 'Admin', icon: UserCog, color: 'bg-red-400' },
  ]

  const handleRoleSelect = (role: DemoRole) => {
    setSelectedRole(role)
    setError('')
    const demo = DEMO_ACCOUNTS.find((a) => a.role === role)
    if (demo) setEmail(demo.email)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole) return

    setIsLoading(true)
    setError('')

    await new Promise((resolve) => setTimeout(resolve, 400))

    const account = findDemoAccount(email, password, selectedRole)
    if (!account) {
      setError('Invalid email or password for this role.')
      setIsLoading(false)
      return
    }

    localStorage.setItem(USER_ROLE_KEY, account.role)
    localStorage.setItem(USER_EMAIL_KEY, account.email)
    localStorage.setItem(USER_NAME_KEY, account.name)

    if (account.studentId) {
      localStorage.setItem(STUDENT_ID_KEY, account.studentId)
    } else {
      localStorage.removeItem(STUDENT_ID_KEY)
    }

    if (account.childStudentId) {
      localStorage.setItem(CHILD_STUDENT_ID_KEY, account.childStudentId)
    } else {
      localStorage.removeItem(CHILD_STUDENT_ID_KEY)
    }

    router.push(`/dashboard/${account.role}`)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link href="/" className="inline-block mb-12">
          <div className="text-3xl font-heading font-black">HOSTELOS</div>
        </Link>

        <div className="neo-card mb-8">
          <h1 className="text-2xl sm:text-3xl font-heading font-black mb-2">Welcome Back</h1>
          <p className="text-gray-600 mb-8">Select your role and sign in</p>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {roles.map((role) => {
              const Icon = role.icon
              const isSelected = selectedRole === role.id
              return (
                <motion.button
                  key={role.id}
                  type="button"
                  onClick={() => handleRoleSelect(role.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`neo-border p-4 font-heading font-bold transition-all ${
                    isSelected
                      ? `${role.color} text-white neo-shadow-lg`
                      : 'bg-white text-black hover:bg-gray-50 neo-shadow'
                  }`}
                >
                  <Icon className="mx-auto mb-2" size={24} />
                  <div className="text-sm">{role.label}</div>
                </motion.button>
              )
            })}
          </div>

          {selectedRole && (
            <div className="mb-6 p-3 bg-[#F0FDF4] border-2 border-black text-xs font-bold text-gray-700">
              Demo login: <span className="text-black">{getDemoHint(selectedRole)}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                placeholder="you@hostel.demo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="neo-input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Password</label>
              <input
                type="password"
                placeholder="HostelDemo123!"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="neo-input"
                required
              />
            </div>

            {error && (
              <p className="text-sm font-bold text-red-600 bg-red-50 border-2 border-red-300 p-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={!selectedRole || isLoading}
              className="neo-button-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>

        <div className="text-center">
          <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
