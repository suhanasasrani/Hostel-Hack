'use client'

import { useEffect, useState } from 'react'
import { USER_NAME_KEY } from '@/lib/constants'

const DEFAULT_NAME = 'Amit Sharma'

function readUserName() {
  if (typeof window === 'undefined') return DEFAULT_NAME
  return localStorage.getItem(USER_NAME_KEY) || DEFAULT_NAME
}

/** Returns null until client session is read — wait before rendering personalized name. */
export function useUserName() {
  const [userName, setUserName] = useState<string | null>(null)

  useEffect(() => {
    setUserName(readUserName())
  }, [])

  return userName
}

export function getUserFirstName(fullName?: string | null): string {
  const name = fullName || DEFAULT_NAME
  return name.split(' ')[0]
}

export function getUserNameFromStorage(): string {
  return readUserName()
}
