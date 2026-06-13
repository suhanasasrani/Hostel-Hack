/** Demo student — Amit Sharma (login: amit.sharma@hostel.demo) */
export const DEMO_STUDENT_ID = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'

export const STUDENT_ID_KEY = 'studentId'
export const USER_ROLE_KEY = 'userRole'
export const USER_EMAIL_KEY = 'userEmail'
export const USER_NAME_KEY = 'userName'
export const CHILD_STUDENT_ID_KEY = 'childStudentId'

export type DemoRole = 'student' | 'parent' | 'warden' | 'admin'

export type DemoAccount = {
  email: string
  password: string
  name: string
  role: DemoRole
  studentId?: string
  childStudentId?: string
}

/** Demo logins — password for all: HostelDemo123! */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'student',
    email: 'amit.sharma@hostel.demo',
    password: 'HostelDemo123!',
    name: 'Amit Sharma',
    studentId: DEMO_STUDENT_ID,
  },
  {
    role: 'warden',
    email: 'warden@hostel.demo',
    password: 'HostelDemo123!',
    name: 'Rajesh Singh',
  },
  {
    role: 'admin',
    email: 'admin@hostel.demo',
    password: 'HostelDemo123!',
    name: 'Dr. Meera Nair',
  },
  {
    role: 'parent',
    email: 'parent.sharma@hostel.demo',
    password: 'HostelDemo123!',
    name: 'Ramesh Sharma',
    childStudentId: DEMO_STUDENT_ID,
  },
]

export function findDemoAccount(email: string, password: string, role: DemoRole) {
  return DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password && a.role === role
  )
}

export function getDemoHint(role: DemoRole) {
  const account = DEMO_ACCOUNTS.find((a) => a.role === role)
  if (!account) return ''
  return `${account.email} / HostelDemo123!`
}
