export type StudentInfo = { name: string; room: string | null };

export type ComplaintRow = {
  id: string;
  student_id: string;
  title: string;
  category: string;
  priority: string;
  description: string;
  status: string;
  assigned_to: string | null;
  created_at: string;
  resolved_at: string | null;
  updated_at: string;
  students?: StudentInfo;
};

export type LeaveRow = {
  id: string;
  student_id: string;
  from_date: string;
  to_date: string;
  reason: string;
  destination: string | null;
  emergency_contact: string | null;
  is_emergency: boolean | number;
  status: string;
  approved_by: string | null;
  created_at: string;
  updated_at: string;
  students?: StudentInfo;
};

export type VisitorRow = {
  id: string;
  student_id: string;
  visitor_name: string;
  gender: string | null;
  relation: string | null;
  phone: string | null;
  visit_date: string;
  time_slot: string | null;
  purpose: string | null;
  status: string;
  pass_id: string | null;
  created_at: string;
  updated_at: string;
  students?: StudentInfo;
};

export type GatePassRow = {
  id: string;
  visitor_id: string;
  qr_code: string | null;
  created_at: string;
  expires_at: string | null;
  status: string;
  updated_at: string;
};

export type StudentProfile = {
  id: string;
  student_id: string;
  name: string;
  email: string;
  phone: string;
  branch: string;
  year: number;
  hostel_block: string;
  room_number: string;
};

export type FeeRecordData = {
  id: string;
  student_id: string;
  student_name?: string;
  room?: string;
  hostel_fee: number;
  electricity_fee: number;
  mess_fee: number;
  maintenance_fee: number;
  security_fee: number;
  total_amount: number;
  paid_amount: number;
  due_date: string;
  status: string;
};

export type AnnouncementRow = {
  id: string;
  title: string;
  description: string;
  priority: string;
  created_at: string;
};

export type AdminStats = {
  totalStudents: number;
  occupiedRooms: number;
  vacantRooms: number;
  pendingComplaints: number;
  monthlyRevenue: number;
  outstandingFees: number;
};

export type AdminStudentRow = {
  id: string;
  student_id: string;
  name: string;
  room: string;
  branch: string;
  year: number;
  feeStatus: 'Paid' | 'Pending' | 'Defaulter';
};

export type ActionResult<T = unknown[]> = { success: boolean; data?: T; error?: string };

export interface DataStore {
  submitComplaint(
    studentId: string,
    title: string,
    category: string,
    priority: string,
    description: string
  ): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  getStudentComplaints(studentId: string): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  getWardenComplaints(): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  updateComplaintStatus(
    id: string,
    status: 'open' | 'in-progress' | 'resolved' | 'closed',
    assignedTo?: string
  ): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  submitLeaveRequest(
    studentId: string,
    fromDate: string,
    toDate: string,
    reason: string,
    destination?: string,
    emergencyContact?: string,
    isEmergency?: boolean
  ): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  getStudentLeaveRequests(studentId: string): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  getWardenLeaveRequests(): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  updateLeaveRequestStatus(
    id: string,
    status: 'pending' | 'approved' | 'rejected' | 'cancelled',
    wardenId?: string
  ): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  submitVisitorRequest(
    studentId: string,
    visitorName: string,
    gender: string,
    relation: string,
    phone: string,
    visitDate: string,
    timeSlot: string,
    purpose: string
  ): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  getStudentVisitors(studentId: string): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  getWardenVisitors(): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  updateVisitorStatus(
    id: string,
    status: 'pending' | 'approved' | 'rejected' | 'visited',
    passId?: string
  ): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  createGatePass(visitorId: string, qrCode: string): Promise<{ success: boolean; data?: unknown[]; error?: string }>;
  getStudentGatePasses(studentId: string): Promise<{ success: boolean; data?: unknown[]; error?: string }>;

  getStudentProfile(studentId: string): Promise<ActionResult<StudentProfile>>;
  getStudentFees(studentId: string): Promise<ActionResult<FeeRecordData[]>>;
  getAnnouncements(): Promise<ActionResult<AnnouncementRow[]>>;
  getAdminStats(): Promise<ActionResult<AdminStats>>;
  getAdminStudents(): Promise<ActionResult<AdminStudentRow[]>>;
  getAdminFees(): Promise<ActionResult<FeeRecordData[]>>;
  getAdminExportData(): Promise<ActionResult<Record<string, unknown>>>;
  generateDueInvoices(): Promise<ActionResult<FeeRecordData[]>>;
}

export function attachStudent<T extends { student_id: string }>(
  rows: T[],
  lookup: (id: string) => StudentInfo | undefined
): (T & { students: StudentInfo })[] {
  return rows.map((row) => ({
    ...row,
    students: lookup(row.student_id) ?? { name: 'Unknown', room: null },
  }));
}
