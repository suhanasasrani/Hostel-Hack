import {
  USER_ROLE_KEY,
  USER_EMAIL_KEY,
  USER_NAME_KEY,
  STUDENT_ID_KEY,
  CHILD_STUDENT_ID_KEY,
} from '@/lib/constants'

export function clearSession() {
  localStorage.removeItem(USER_ROLE_KEY)
  localStorage.removeItem(USER_EMAIL_KEY)
  localStorage.removeItem(USER_NAME_KEY)
  localStorage.removeItem(STUDENT_ID_KEY)
  localStorage.removeItem(CHILD_STUDENT_ID_KEY)
}
