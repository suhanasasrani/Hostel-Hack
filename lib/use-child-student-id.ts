'use client'

import { useEffect, useState } from 'react'
import { CHILD_STUDENT_ID_KEY, DEMO_STUDENT_ID } from '@/lib/constants'

function readChildStudentId() {
  if (typeof window === 'undefined') return DEMO_STUDENT_ID
  return localStorage.getItem(CHILD_STUDENT_ID_KEY) || DEMO_STUDENT_ID
}

/** Returns null until client session is read — wait before fetching. */
export function useChildStudentId() {
  const [childId, setChildId] = useState<string | null>(null)

  useEffect(() => {
    setChildId(readChildStudentId())
  }, [])

  return childId
}

export function getChildStudentIdFromStorage(): string {
  return readChildStudentId()
}
