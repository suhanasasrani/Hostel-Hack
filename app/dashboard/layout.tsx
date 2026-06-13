'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [authReady, setAuthReady] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)

  useEffect(() => {
    const role = localStorage.getItem('userRole')
    if (!role) {
      router.replace('/login')
      return
    }
    setUserRole(role)
    setAuthReady(true)
  }, [router])

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm font-bold text-gray-500">Loading…</p>
      </div>
    )
  }

  if (!userRole) return null

  return <div className="min-h-screen bg-background">{children}</div>
}
