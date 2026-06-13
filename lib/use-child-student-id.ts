'use client'

import { useEffect, useState } from 'react'
import { CHILD_STUDENT_ID_KEY, DEMO_STUDENT_ID } from '@/lib/constants'

export function useChildStudentId() {
  const [childId, setChildId] = useState(DEMO_STUDENT_ID)

  useEffect(() => {
    const stored = localStorage.getItem(CHILD_STUDENT_ID_KEY)
    if (stored) setChildId(stored)
  }, [])

  return childId
}

export function getChildStudentIdFromStorage(): string {
  if (typeof window === 'undefined') return DEMO_STUDENT_ID
  return localStorage.getItem(CHILD_STUDENT_ID_KEY) || DEMO_STUDENT_ID
}
