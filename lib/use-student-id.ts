'use client'

import { useEffect, useState } from 'react'
import { DEMO_STUDENT_ID, STUDENT_ID_KEY } from '@/lib/constants'

export function useStudentId() {
  const [studentId, setStudentId] = useState(DEMO_STUDENT_ID)

  useEffect(() => {
    const stored = localStorage.getItem(STUDENT_ID_KEY)
    if (stored) setStudentId(stored)
  }, [])

  return studentId
}

export function getStudentIdFromStorage(): string {
  if (typeof window === 'undefined') return DEMO_STUDENT_ID
  return localStorage.getItem(STUDENT_ID_KEY) || DEMO_STUDENT_ID
}
