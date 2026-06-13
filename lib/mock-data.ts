export const adminMetrics = {
  totalStudents: 486,
  occupiedRooms: 243,
  pendingComplaints: 12,
  monthlyRevenue: 450000,
}

export const occupancyData = [
  { month: 'Jan', occupancy: 65 },
  { month: 'Feb', occupancy: 72 },
  { month: 'Mar', occupancy: 78 },
  { month: 'Apr', occupancy: 85 },
  { month: 'May', occupancy: 88 },
  { month: 'Jun', occupancy: 92 },
]

export const complaintData = [
  { name: 'Maintenance', value: 45 },
  { name: 'Noise', value: 28 },
  { name: 'Cleanliness', value: 18 },
  { name: 'Food', value: 12 },
  { name: 'Other', value: 8 },
]

export const revenueData = [
  { month: 'Jan', revenue: 380000 },
  { month: 'Feb', revenue: 390000 },
  { month: 'Mar', revenue: 410000 },
  { month: 'Apr', revenue: 420000 },
  { month: 'May', revenue: 435000 },
  { month: 'Jun', revenue: 450000 },
]

export const electricityData = [
  { month: 'Jan', usage: 4200 },
  { month: 'Feb', usage: 4100 },
  { month: 'Mar', usage: 3800 },
  { month: 'Apr', usage: 3900 },
  { month: 'May', usage: 4500 },
  { month: 'Jun', usage: 4800 },
]

export const activityFeed = [
  {
    id: 1,
    type: 'complaint',
    title: 'Water leakage reported',
    room: 'Room 302',
    time: '2 hours ago',
  },
  {
    id: 2,
    type: 'visitor',
    title: 'Visitor approved',
    details: 'John Doe - Room 215',
    time: '1 hour ago',
  },
  {
    id: 3,
    type: 'payment',
    title: 'Fee payment received',
    student: 'Raj Kumar',
    amount: '8,500',
    time: '45 minutes ago',
  },
  {
    id: 4,
    type: 'checkin',
    title: 'New student checked in',
    student: 'Priya Singh',
    room: 'Room 401',
    time: '30 minutes ago',
  },
]

export const roomGrid = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  number: `Room ${Math.floor(i / 12) + 3}${(i % 12) + 1}`,
  floor: Math.floor(i / 12) + 3,
  occupied: Math.random() > 0.3,
  students: Math.random() > 0.5 ? 2 : 1,
  status: Math.random() > 0.8 ? 'maintenance' : 'active',
}))

export const studentDashboardData = {
  room: 'Room 302',
  roommate: 'Arjun Patel',
  floor: 3,
  fees: {
    total: 8500,
    paid: 8500,
    dueDate: '2026-07-15',
  },
  visitorsLeft: 2,
  leaveRequests: [
    { id: 1, startDate: '2026-06-20', endDate: '2026-06-25', status: 'approved' },
    { id: 2, startDate: '2026-07-01', endDate: '2026-07-10', status: 'pending' },
  ],
  complaints: [
    { id: 1, title: 'Light bulb not working', status: 'resolved', date: '2026-05-10' },
    { id: 2, title: 'Water pressure issue', status: 'in-progress', date: '2026-06-01' },
  ],
}

export const wardenDashboardData = {
  totalRooms: 48,
  occupiedRooms: 40,
  maintenanceComplaints: 8,
  visitorsPending: 3,
  complaints: [
    { id: 1, room: '302', complaint: 'Light bulb not working', date: '2026-06-01', status: 'open' },
    { id: 2, room: '405', complaint: 'Noise complaint', date: '2026-06-02', status: 'in-progress' },
    { id: 3, room: '215', complaint: 'Water leakage', date: '2026-06-03', status: 'resolved' },
  ],
}

export const parentDashboardData = {
  studentName: 'Raj Kumar',
  studentId: 'STU001234',
  feeStatus: {
    totalFees: 85000,
    paid: 8500,
    pending: 76500,
    nextDue: '2026-07-15',
  },
  attendance: [
    { date: '2026-06-01', status: 'present' },
    { date: '2026-06-02', status: 'present' },
    { date: '2026-06-03', status: 'leave' },
  ],
  announcements: [
    { id: 1, title: 'Exam schedule released', date: '2026-06-01' },
    { id: 2, title: 'Maintenance scheduled', date: '2026-06-02' },
  ],
}

export const compatibilityQuizData = {
  questions: [
    { id: 1, question: 'Sleep schedule preference', options: ['Early bird', 'Night owl', 'Flexible'] },
    { id: 2, question: 'Noise tolerance', options: ['Quiet', 'Moderate', 'Any level'] },
    { id: 3, question: 'Cleanliness standard', options: ['Very clean', 'Average', 'Relaxed'] },
    { id: 4, question: 'Guest policy', options: ['Strict', 'Moderate', 'Open'] },
    { id: 5, question: 'Study habits', options: ['Frequent studier', 'Occasional', 'Minimal'] },
  ],
}

export const hostelHealthScore = {
  score: 87,
  insights: [
    'Excellent occupancy rate (92%)',
    'Quick complaint resolution (2.3 days avg)',
    'Student satisfaction: 4.5/5 stars',
  ],
}
