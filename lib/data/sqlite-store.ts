import type { DataStore } from './types';
import { attachStudent } from './types';
import { getDb, newId, now } from '@/lib/db';

function sqliteStore(): DataStore {
  return {
    async submitComplaint(studentId, title, category, priority, description) {
      try {
        const database = getDb();
        const id = newId();
        const ts = now();
        database
          .prepare(
            `INSERT INTO complaints (id, student_id, title, category, priority, description, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, 'open', ?, ?)`
          )
          .run(id, studentId, title, category, priority, description, ts, ts);
        const data = database.prepare('SELECT * FROM complaints WHERE id = ?').get(id);
        return { success: true, data: data ? [data] : [] };
      } catch {
        return { success: false, error: 'Failed to submit complaint' };
      }
    },

    async getStudentComplaints(studentId) {
      const database = getDb();
      const data = database
        .prepare('SELECT * FROM complaints WHERE student_id = ? ORDER BY created_at DESC')
        .all(studentId);
      return { success: true, data };
    },

    async getWardenComplaints() {
      const database = getDb();
      const rows = database
        .prepare('SELECT * FROM complaints ORDER BY created_at DESC')
        .all() as { student_id: string }[];
      const getStudent = database.prepare('SELECT name, room FROM students WHERE id = ?');
      const data = attachStudent(rows, (id) => getStudent.get(id) as { name: string; room: string | null } | undefined);
      return { success: true, data };
    },

    async updateComplaintStatus(id, status, assignedTo) {
      const database = getDb();
      const ts = now();
      const resolvedAt = status === 'resolved' || status === 'closed' ? ts : null;
      database
        .prepare(
          `UPDATE complaints SET status = ?, assigned_to = ?, resolved_at = ?, updated_at = ? WHERE id = ?`
        )
        .run(status, assignedTo ?? null, resolvedAt, ts, id);
      const data = database.prepare('SELECT * FROM complaints WHERE id = ?').get(id);
      return { success: true, data: data ? [data] : [] };
    },

    async submitLeaveRequest(studentId, fromDate, toDate, reason, destination, emergencyContact, isEmergency) {
      try {
        const database = getDb();
        const id = newId();
        const ts = now();
        database
          .prepare(
            `INSERT INTO leave_requests
             (id, student_id, from_date, to_date, reason, destination, emergency_contact, is_emergency, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`
          )
          .run(id, studentId, fromDate, toDate, reason, destination ?? null, emergencyContact ?? null, isEmergency ? 1 : 0, ts, ts);
        const data = database.prepare('SELECT * FROM leave_requests WHERE id = ?').get(id);
        return { success: true, data: data ? [data] : [] };
      } catch {
        return { success: false, error: 'Failed to submit leave request' };
      }
    },

    async getStudentLeaveRequests(studentId) {
      const database = getDb();
      const data = database
        .prepare('SELECT * FROM leave_requests WHERE student_id = ? ORDER BY created_at DESC')
        .all(studentId);
      return { success: true, data };
    },

    async getWardenLeaveRequests() {
      const database = getDb();
      const rows = database
        .prepare('SELECT * FROM leave_requests ORDER BY created_at DESC')
        .all() as { student_id: string; is_emergency: number }[];
      const getStudent = database.prepare('SELECT name, room FROM students WHERE id = ?');
      const data = attachStudent(rows, (id) => getStudent.get(id) as { name: string; room: string | null } | undefined).map(
        (row) => ({ ...row, is_emergency: Boolean(row.is_emergency) })
      );
      return { success: true, data };
    },

    async updateLeaveRequestStatus(id, status, wardenId) {
      const database = getDb();
      const ts = now();
      database
        .prepare(`UPDATE leave_requests SET status = ?, approved_by = ?, updated_at = ? WHERE id = ?`)
        .run(status, wardenId ?? null, ts, id);
      const data = database.prepare('SELECT * FROM leave_requests WHERE id = ?').get(id);
      return { success: true, data: data ? [data] : [] };
    },

    async submitVisitorRequest(studentId, visitorName, gender, relation, phone, visitDate, timeSlot, purpose) {
      try {
        const database = getDb();
        const id = newId();
        const ts = now();
        database
          .prepare(
            `INSERT INTO visitors
             (id, student_id, visitor_name, gender, relation, phone, visit_date, time_slot, purpose, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`
          )
          .run(id, studentId, visitorName, gender, relation, phone, visitDate, timeSlot, purpose, ts, ts);
        const data = database.prepare('SELECT * FROM visitors WHERE id = ?').get(id);
        return { success: true, data: data ? [data] : [] };
      } catch {
        return { success: false, error: 'Failed to submit visitor request' };
      }
    },

    async getStudentVisitors(studentId) {
      const database = getDb();
      const data = database
        .prepare('SELECT * FROM visitors WHERE student_id = ? ORDER BY created_at DESC')
        .all(studentId);
      return { success: true, data };
    },

    async getWardenVisitors() {
      const database = getDb();
      const rows = database
        .prepare('SELECT * FROM visitors ORDER BY created_at DESC')
        .all() as { student_id: string }[];
      const getStudent = database.prepare('SELECT name, room FROM students WHERE id = ?');
      const data = attachStudent(rows, (id) => getStudent.get(id) as { name: string; room: string | null } | undefined);
      return { success: true, data };
    },

    async updateVisitorStatus(id, status, passId) {
      const database = getDb();
      const ts = now();
      database
        .prepare(`UPDATE visitors SET status = ?, pass_id = ?, updated_at = ? WHERE id = ?`)
        .run(status, passId ?? null, ts, id);
      const data = database.prepare('SELECT * FROM visitors WHERE id = ?').get(id);
      return { success: true, data: data ? [data] : [] };
    },

    async createGatePass(visitorId, qrCode) {
      const database = getDb();
      const id = newId();
      const ts = now();
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 1);
      database
        .prepare(
          `INSERT INTO gate_passes (id, visitor_id, qr_code, created_at, expires_at, status, updated_at)
           VALUES (?, ?, ?, ?, ?, 'active', ?)`
        )
        .run(id, visitorId, qrCode, ts, expiresAt.toISOString(), ts);
      const data = database.prepare('SELECT * FROM gate_passes WHERE id = ?').get(id);
      return { success: true, data: data ? [data] : [] };
    },

    async getStudentGatePasses(studentId) {
      const database = getDb();
      const visitors = database
        .prepare('SELECT * FROM visitors WHERE student_id = ? ORDER BY created_at DESC')
        .all(studentId) as { id: string }[];
      const getPasses = database.prepare('SELECT * FROM gate_passes WHERE visitor_id = ?');
      const data = visitors.map((visitor) => ({
        ...visitor,
        gate_passes: getPasses.all(visitor.id),
      }));
      return { success: true, data };
    },

    async getStudentProfile(studentId) {
      const database = getDb();
      const row = database
        .prepare('SELECT id, name, email, room, block FROM students WHERE id = ?')
        .get(studentId) as { id: string; name: string; email: string; room: string; block: string } | undefined;
      if (!row) return { success: false, error: 'Student not found' };
      return {
        success: true,
        data: {
          id: row.id,
          student_id: row.id.slice(0, 8).toUpperCase(),
          name: row.name,
          email: row.email ?? '',
          phone: '+91 98765 43210',
          branch: 'CS',
          year: 2,
          hostel_block: row.block ?? 'A',
          room_number: row.room ?? '—',
        },
      };
    },

    async getStudentFees(studentId) {
      return {
        success: true,
        data: [
          {
            id: 'local-fee-1',
            student_id: studentId,
            hostel_fee: 32000,
            electricity_fee: 4000,
            mess_fee: 8000,
            maintenance_fee: 2000,
            security_fee: 2000,
            total_amount: 48000,
            paid_amount: 48000,
            due_date: '2026-07-15',
            status: 'paid',
          },
        ],
      };
    },

    async getAnnouncements() {
      return {
        success: true,
        data: [
          {
            id: '1',
            title: 'Mess timing change — exam week',
            description: 'Dinner 6:30–8:00 PM from 16–22 June.',
            priority: 'high',
            created_at: new Date().toISOString(),
          },
        ],
      };
    },

    async getAdminStats() {
      const database = getDb();
      const totalStudents = (database.prepare('SELECT COUNT(*) as c FROM students').get() as { c: number }).c;
      const pendingComplaints = (
        database.prepare("SELECT COUNT(*) as c FROM complaints WHERE status IN ('open','in-progress')").get() as {
          c: number;
        }
      ).c;
      return {
        success: true,
        data: {
          totalStudents,
          occupiedRooms: totalStudents,
          vacantRooms: Math.max(0, 20 - totalStudents),
          pendingComplaints,
          monthlyRevenue: 48000 * totalStudents,
          outstandingFees: 12000,
        },
      };
    },

    async getAdminStudents() {
      const database = getDb();
      const rows = database.prepare('SELECT id, name, room, block FROM students').all() as {
        id: string;
        name: string;
        room: string;
        block: string;
      }[];
      return {
        success: true,
        data: rows.map((r) => ({
          id: r.id,
          student_id: r.id.slice(0, 8).toUpperCase(),
          name: r.name,
          room: r.room ?? '—',
          branch: 'CS',
          year: 2,
          feeStatus: 'Paid' as const,
        })),
      };
    },

    async getAdminFees() {
      const database = getDb();
      const students = database.prepare('SELECT id, name, room FROM students').all() as {
        id: string;
        name: string;
        room: string;
      }[];
      return {
        success: true,
        data: students.map((s) => ({
          id: `fee-${s.id.slice(0, 8)}`,
          student_id: s.id,
          student_name: s.name,
          room: `Room ${s.room}`,
          hostel_fee: 32000,
          electricity_fee: 4000,
          mess_fee: 8000,
          maintenance_fee: 2000,
          security_fee: 2000,
          total_amount: 48000,
          paid_amount: 48000,
          due_date: '2026-07-15',
          status: 'paid',
        })),
      };
    },

    async getAdminExportData() {
      const database = getDb();
      return {
        success: true,
        data: {
          exported_at: new Date().toISOString(),
          students: database.prepare('SELECT * FROM students').all(),
          complaints: database.prepare('SELECT * FROM complaints').all(),
          leave_requests: database.prepare('SELECT * FROM leave_requests').all(),
          visitors: database.prepare('SELECT * FROM visitors').all(),
        },
      };
    },

    async generateDueInvoices() {
      const database = getDb();
      const students = database.prepare('SELECT id, name, room FROM students').all() as {
        id: string;
        name: string;
        room: string;
      }[];
      const dueDate = new Date();
      dueDate.setMonth(dueDate.getMonth() + 1);
      const dueStr = dueDate.toISOString().slice(0, 10);
      const pending = students.map((s, i) => ({
        id: `fee-gen-${s.id.slice(0, 8)}-${Date.now()}-${i}`,
        student_id: s.id,
        student_name: s.name,
        room: `Room ${s.room}`,
        hostel_fee: 32000,
        electricity_fee: 4000,
        mess_fee: 8000,
        maintenance_fee: 2000,
        security_fee: 2000,
        total_amount: 48000,
        paid_amount: 0,
        due_date: dueStr,
        status: 'pending',
      }));
      return { success: true, data: pending };
    },
  };
}

export { sqliteStore };
