import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { DataStore } from './types';
import { DEMO_STUDENT_ID } from '@/lib/constants';

const DEMO_EMAIL = 'amit.sharma@hostel.demo';
const STUDENT_SELECT = 'student_id, hostel_block, users(name), rooms(room_number)';
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Cloud schema stores approver/assignee as UUID — ignore plain-text labels like "warden". */
function optionalUuid(value?: string | null): string | null {
  if (!value) return null;
  return UUID_RE.test(value) ? value : null;
}

let adminClient: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (adminClient) return adminClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/rest\/v1\/?$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  }

  adminClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return adminClient;
}

function normalizeRow<T extends { students?: unknown }>(row: T): T {
  const s = row.students as {
    users?: { name?: string };
    rooms?: { room_number?: string };
    student_id?: string;
    hostel_block?: string;
  } | null;

  if (!s || ('name' in s && 'room' in s)) return row;

  return {
    ...row,
    students: {
      name: s.users?.name ?? s.student_id ?? 'Unknown',
      room: s.rooms?.room_number ?? s.hostel_block ?? '—',
    },
  };
}

function normalizeRows<T extends { students?: unknown }>(rows: T[] | null): T[] {
  return (rows ?? []).map((row) => normalizeRow(row));
}

let demoStudentReady: Promise<void> | null = null;

async function ensureDemoStudent() {
  if (demoStudentReady) return demoStudentReady;

  demoStudentReady = (async () => {
  const sb = getSupabaseAdmin();

  const { data: existing } = await sb
    .from('students')
    .select('id')
    .eq('id', DEMO_STUDENT_ID)
    .maybeSingle();

  if (existing) return;

  let userId: string | undefined;

  const { data: authData, error: authError } = await sb.auth.admin.createUser({
    email: DEMO_EMAIL,
    password: 'HostelDemo123!',
    email_confirm: true,
    user_metadata: { name: 'Amit Sharma' },
  });

  userId = authData?.user?.id;

  if (authError && !userId) {
    const { data: list } = await sb.auth.admin.listUsers();
    userId = list?.users?.find((u) => u.email === DEMO_EMAIL)?.id;
  }

  if (!userId) {
    throw new Error('Could not create demo student auth user');
  }

  await sb.from('users').upsert({
    id: userId,
    email: DEMO_EMAIL,
    name: 'Amit Sharma',
    role: 'student',
    phone: '+91 98765 43210',
  });

  const { data: room } = await sb.from('rooms').select('id').limit(1).maybeSingle();

  const { error: studentError } = await sb.from('students').upsert({
    id: DEMO_STUDENT_ID,
    user_id: userId,
    student_id: '2024300218',
    room_id: room?.id ?? null,
    hostel_block: 'A',
    year: 2,
    branch: 'CS',
  });

  if (studentError) {
    throw new Error(studentError.message);
  }
  })();

  return demoStudentReady;
}

export const supabaseStore: DataStore = {
  async submitComplaint(studentId, title, category, priority, description) {
    try {
      await ensureDemoStudent();
      const sb = getSupabaseAdmin();
      const { data, error } = await sb
        .from('complaints')
        .insert({ student_id: studentId, title, category, priority, description, status: 'open' })
        .select();
      if (error) return { success: false, error: error.message };
      return { success: true, data: data ?? [] };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async getStudentComplaints(studentId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('complaints')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async getWardenComplaints() {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('complaints')
      .select(`*, students(${STUDENT_SELECT})`)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: normalizeRows(data) };
  },

  async updateComplaintStatus(id, status, assignedTo) {
    const sb = getSupabaseAdmin();
    const updates: Record<string, unknown> = {
      status,
      assigned_to: optionalUuid(assignedTo),
      updated_at: new Date().toISOString(),
    };
    if (status === 'resolved' || status === 'closed') {
      updates.resolved_at = new Date().toISOString();
    }
    const { data, error } = await sb.from('complaints').update(updates).eq('id', id).select();
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async submitLeaveRequest(studentId, fromDate, toDate, reason, destination, emergencyContact) {
    try {
      await ensureDemoStudent();
      const sb = getSupabaseAdmin();
      const { data, error } = await sb
        .from('leave_requests')
        .insert({
          student_id: studentId,
          from_date: fromDate,
          to_date: toDate,
          reason,
          destination,
          emergency_contact: emergencyContact,
          status: 'pending',
        })
        .select();
      if (error) return { success: false, error: error.message };
      return { success: true, data: data ?? [] };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async getStudentLeaveRequests(studentId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('leave_requests')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async getWardenLeaveRequests() {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('leave_requests')
      .select(`*, students(${STUDENT_SELECT})`)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    const rows = normalizeRows(data).map((row) => ({
      ...row,
      is_emergency: /emergency|hospital|medical/i.test(String((row as { reason?: string }).reason ?? '')),
    }));
    return { success: true, data: rows };
  },

  async updateLeaveRequestStatus(id, status, wardenId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('leave_requests')
      .update({
        status,
        approved_by: optionalUuid(wardenId),
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select();
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async submitVisitorRequest(studentId, visitorName, gender, relation, phone, visitDate, timeSlot, purpose) {
    try {
      await ensureDemoStudent();
      const sb = getSupabaseAdmin();
      const { data, error } = await sb
        .from('visitors')
        .insert({
          student_id: studentId,
          visitor_name: visitorName,
          gender,
          relation,
          phone,
          visit_date: visitDate,
          time_slot: timeSlot,
          purpose,
          status: 'pending',
        })
        .select();
      if (error) return { success: false, error: error.message };
      return { success: true, data: data ?? [] };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async getStudentVisitors(studentId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('visitors')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async getWardenVisitors() {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('visitors')
      .select(`*, students(${STUDENT_SELECT})`)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: normalizeRows(data) };
  },

  async updateVisitorStatus(id, status, passId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('visitors')
      .update({ status, pass_id: passId })
      .eq('id', id)
      .select();
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async createGatePass(visitorId, qrCode) {
    const sb = getSupabaseAdmin();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 1);
    const { data, error } = await sb
      .from('gate_passes')
      .insert({
        visitor_id: visitorId,
        qr_code: qrCode,
        expires_at: expiresAt.toISOString(),
        status: 'active',
      })
      .select();
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async getStudentGatePasses(studentId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('visitors')
      .select('*, gate_passes(*)')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: data ?? [] };
  },

  async getStudentProfile(studentId) {
    try {
      const sb = getSupabaseAdmin();
      const { data, error } = await sb
        .from('students')
        .select('id, student_id, branch, year, hostel_block, users(name, email, phone), rooms(room_number)')
        .eq('id', studentId)
        .maybeSingle();
      if (error || !data) return { success: false, error: error?.message ?? 'Student not found' };
      const u = data.users as { name?: string; email?: string; phone?: string } | null;
      const r = data.rooms as { room_number?: string } | null;
      return {
        success: true,
        data: {
          id: data.id,
          student_id: data.student_id,
          name: u?.name ?? 'Unknown',
          email: u?.email ?? '',
          phone: u?.phone ?? '',
          branch: data.branch ?? '',
          year: data.year ?? 1,
          hostel_block: data.hostel_block ?? '',
          room_number: r?.room_number ?? '—',
        },
      };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async getStudentFees(studentId) {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('fees')
      .select('*')
      .eq('student_id', studentId)
      .order('due_date', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: (data ?? []) as import('./types').FeeRecordData[] };
  },

  async getAnnouncements() {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('announcements')
      .select('id, title, description, priority, created_at')
      .order('created_at', { ascending: false });
    if (error) return { success: false, error: error.message };
    return { success: true, data: (data ?? []) as import('./types').AnnouncementRow[] };
  },

  async getAdminStats() {
    try {
      const sb = getSupabaseAdmin();
      const [students, complaints, fees, rooms] = await Promise.all([
        sb.from('students').select('*', { count: 'exact', head: true }),
        sb.from('complaints').select('*', { count: 'exact', head: true }).in('status', ['open', 'in-progress']),
        sb.from('fees').select('total_amount, paid_amount, status'),
        sb.from('rooms').select('id, capacity, occupied'),
      ]);
      const feeRows = fees.data ?? [];
      const monthlyRevenue = feeRows.reduce((s, f) => s + Number(f.paid_amount ?? 0), 0);
      const outstandingFees = feeRows.reduce(
        (s, f) => s + Math.max(0, Number(f.total_amount ?? 0) - Number(f.paid_amount ?? 0)),
        0
      );
      const roomList = rooms.data ?? [];
      const occupiedRooms = roomList.filter((r) => (r as { occupied?: number }).occupied).length || students.count || 0;
      const vacantRooms = Math.max(0, roomList.length - occupiedRooms);
      return {
        success: true,
        data: {
          totalStudents: students.count ?? 0,
          occupiedRooms: occupiedRooms || (students.count ?? 0),
          vacantRooms: vacantRooms || Math.max(0, 50 - (students.count ?? 0)),
          pendingComplaints: complaints.count ?? 0,
          monthlyRevenue,
          outstandingFees,
        },
      };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async getAdminStudents() {
    try {
      const sb = getSupabaseAdmin();
      const { data: students, error } = await sb
        .from('students')
        .select('id, student_id, branch, year, users(name), rooms(room_number)')
        .order('student_id');
      if (error) return { success: false, error: error.message };

      const { data: feeRows } = await sb.from('fees').select('student_id, status');
      const feeMap = new Map((feeRows ?? []).map((f) => [f.student_id, f.status]));

      const rows = (students ?? []).map((s) => {
        const u = s.users as { name?: string } | null;
        const r = s.rooms as { room_number?: string } | null;
        const feeStatus = feeMap.get(s.id);
        let status: 'Paid' | 'Pending' | 'Defaulter' = 'Pending';
        if (feeStatus === 'paid') status = 'Paid';
        else if (feeStatus === 'overdue') status = 'Defaulter';
        return {
          id: s.id,
          student_id: s.student_id,
          name: u?.name ?? 'Unknown',
          room: r?.room_number ?? '—',
          branch: s.branch ?? '—',
          year: s.year ?? 1,
          feeStatus: status,
        };
      });
      return { success: true, data: rows };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async getAdminFees() {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from('fees')
      .select('*, students(student_id, users(name), rooms(room_number))')
      .order('due_date', { ascending: false });
    if (error) return { success: false, error: error.message };

    const rows = (data ?? []).map((f) => {
      const s = f.students as {
        users?: { name?: string };
        rooms?: { room_number?: string };
      } | null;
      return {
        ...f,
        student_name: s?.users?.name ?? 'Unknown',
        room: s?.rooms?.room_number ? `Room ${s.rooms.room_number}` : '—',
      } as import('./types').FeeRecordData;
    });
    return { success: true, data: rows };
  },

  async getAdminExportData() {
    try {
      const sb = getSupabaseAdmin();
      const [students, complaints, leaves, visitors, fees, announcements] = await Promise.all([
        sb.from('students').select('*, users(name, email), rooms(room_number)'),
        sb.from('complaints').select('*'),
        sb.from('leave_requests').select('*'),
        sb.from('visitors').select('*'),
        sb.from('fees').select('*'),
        sb.from('announcements').select('*'),
      ]);
      return {
        success: true,
        data: {
          exported_at: new Date().toISOString(),
          students: students.data ?? [],
          complaints: complaints.data ?? [],
          leave_requests: leaves.data ?? [],
          visitors: visitors.data ?? [],
          fees: fees.data ?? [],
          announcements: announcements.data ?? [],
        },
      };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },

  async generateDueInvoices() {
    try {
      const sb = getSupabaseAdmin();
      const { data: students, error: stuErr } = await sb.from('students').select('id');
      if (stuErr) return { success: false, error: stuErr.message };

      const { data: existingFees } = await sb.from('fees').select('student_id, status');
      const pendingIds = new Set(
        (existingFees ?? [])
          .filter((f) => f.status === 'pending' || f.status === 'overdue')
          .map((f) => f.student_id)
      );

      const dueDate = new Date();
      dueDate.setMonth(dueDate.getMonth() + 1);
      const dueStr = dueDate.toISOString().slice(0, 10);

      const created: import('./types').FeeRecordData[] = [];

      for (const student of students ?? []) {
        if (pendingIds.has(student.id)) continue;
        const row = {
          student_id: student.id,
          hostel_fee: 32000,
          electricity_fee: 4000,
          mess_fee: 8000,
          maintenance_fee: 2000,
          security_fee: 2000,
          total_amount: 48000,
          paid_amount: 0,
          due_date: dueStr,
          status: 'pending',
        };
        const { data, error } = await sb.from('fees').insert(row).select().single();
        if (!error && data) {
          created.push(data as import('./types').FeeRecordData);
          pendingIds.add(student.id);
        }
      }

      const { data: allPending } = await sb
        .from('fees')
        .select('*, students(student_id, users(name), rooms(room_number))')
        .in('status', ['pending', 'overdue'])
        .order('due_date', { ascending: false });

      const rows = (allPending ?? []).map((f) => {
        const s = f.students as { users?: { name?: string }; rooms?: { room_number?: string } } | null;
        return {
          ...f,
          student_name: s?.users?.name ?? 'Unknown',
          room: s?.rooms?.room_number ? `Room ${s.rooms.room_number}` : '—',
        } as import('./types').FeeRecordData;
      });

      return { success: true, data: rows, error: created.length ? `Generated ${created.length} new invoice(s)` : undefined };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : 'Failed' };
    }
  },
};
