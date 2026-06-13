'use client'

import { useEffect, useState } from 'react'
import { DEMO_STUDENT_ID, STUDENT_ID_KEY } from '@/lib/constants'

function readStudentId() {
  if (typeof window === 'undefined') return DEMO_STUDENT_ID
  return localStorage.getItem(STUDENT_ID_KEY) || DEMO_STUDENT_ID
}

/** Returns null until client session is read — wait before fetching. */
export function useStudentId() {
  const [studentId, setStudentId] = useState<string | null>(null)

  useEffect(() => {
    setStudentId(readStudentId())
  }, [])

  return studentId
}

export function getStudentIdFromStorage(): string {
  return readStudentId()
}
