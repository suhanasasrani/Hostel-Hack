import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { DEMO_STUDENT_ID } from '@/lib/constants';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'hostel.db');

let db: Database.Database | null = null;

function now() {
  return new Date().toISOString();
}

function newId() {
  return crypto.randomUUID();
}

export function getDb(): Database.Database {
  if (db) return db;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  initSchema(db);
  return db;
}

function initSchema(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      room TEXT,
      block TEXT,
      phone TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS complaints (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      priority TEXT NOT NULL DEFAULT 'medium',
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open',
      assigned_to TEXT,
      created_at TEXT NOT NULL,
      resolved_at TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS leave_requests (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
      from_date TEXT NOT NULL,
      to_date TEXT NOT NULL,
      reason TEXT NOT NULL,
      destination TEXT,
      emergency_contact TEXT,
      is_emergency INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'pending',
      approved_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS visitors (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
      visitor_name TEXT NOT NULL,
      gender TEXT,
      relation TEXT,
      phone TEXT,
      visit_date TEXT NOT NULL,
      time_slot TEXT,
      purpose TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      pass_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gate_passes (
      id TEXT PRIMARY KEY,
      visitor_id TEXT NOT NULL REFERENCES visitors(id) ON DELETE CASCADE,
      qr_code TEXT,
      created_at TEXT NOT NULL,
      expires_at TEXT,
      status TEXT NOT NULL DEFAULT 'active',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS room_change_requests (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
      current_room_id TEXT,
      requested_room_id TEXT,
      reason TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      reviewed_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS feedback (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      rating INTEGER,
      category TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const ts = now();
  database
    .prepare(
      `INSERT OR IGNORE INTO students (id, name, email, room, block, phone, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      DEMO_STUDENT_ID,
      'Amit Sharma',
      'amit.sharma@college.edu',
      '301',
      'Block A',
      '+91 98765 43210',
      ts,
      ts
    );

  seedDemoData(database, ts);
}

function seedDemoData(database: Database.Database, ts: string) {
  const extraStudents = [
    ['b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Priya Patel', 'priya.patel@college.edu', '405', 'Block B', '+91 91234 56789'],
    ['c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Rahul Verma', 'rahul.verma@college.edu', '312', 'Block C', '+91 99887 76655'],
    ['d4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Sana Khan', 'sana.khan@college.edu', '402', 'Block D', '+91 98765 11111'],
  ] as const;

  const insertStudent = database.prepare(
    `INSERT OR IGNORE INTO students (id, name, email, room, block, phone, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const [id, name, email, room, block, phone] of extraStudents) {
    insertStudent.run(id, name, email, room, block, phone, ts, ts);
  }

  const insertComplaint = database.prepare(
    `INSERT OR IGNORE INTO complaints
     (id, student_id, title, category, priority, description, status, assigned_to, created_at, resolved_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?)`
  );
  const complaints = [
    ['f1000001-0000-4000-8000-000000000001', DEMO_STUDENT_ID, 'Water leakage in bathroom', 'Maintenance', 'high', 'Water dripping from ceiling near bathroom. Floor stays wet and slippery.', 'in-progress', ts, null],
    ['f1000001-0000-4000-8000-000000000006', DEMO_STUDENT_ID, 'Ceiling fan making noise', 'Maintenance', 'low', 'Fan wobbles and makes grinding sound at speed 3.', 'open', ts, null],
    ['f1000001-0000-4000-8000-000000000008', DEMO_STUDENT_ID, 'Mess menu not updated', 'Food', 'low', 'Weekly menu board still shows last week.', 'resolved', ts, ts],
    ['f1000001-0000-4000-8000-000000000002', 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'WiFi not working in room', 'Technical', 'medium', 'No internet since yesterday evening.', 'open', ts, null],
    ['f1000001-0000-4000-8000-000000000005', 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Loud music past midnight', 'Noise', 'medium', 'Room 406 plays loud music after 12 AM.', 'in-progress', ts, null],
  ] as const;
  for (const row of complaints) {
    insertComplaint.run(...row);
  }

  const insertLeave = database.prepare(
    `INSERT OR IGNORE INTO leave_requests
     (id, student_id, from_date, to_date, reason, destination, emergency_contact, is_emergency, status, approved_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, NULL, ?, ?)`
  );
  const leaves = [
    ['f2000001-0000-4000-8000-000000000001', DEMO_STUDENT_ID, '2026-06-14', '2026-06-16', 'Family function', 'Mumbai', '+91 98765 43210', 'pending', ts, ts],
    ['f2000001-0000-4000-8000-000000000006', DEMO_STUDENT_ID, '2026-06-10', '2026-06-11', 'College tech fest volunteer', 'Campus', '+91 98765 43210', 'approved', ts, ts],
    ['f2000001-0000-4000-8000-000000000002', 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', '2026-06-13', '2026-06-15', 'Medical appointment', 'Pune', '+91 91234 56789', 'approved', ts, ts],
    ['f2000001-0000-4000-8000-000000000003', 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', '2026-06-14', '2026-06-14', 'Father hospitalized — emergency', 'Delhi', '+91 99887 76655', 'pending', ts, ts],
    ['f2000001-0000-4000-8000-000000000005', 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', '2026-06-12', '2026-06-12', 'Exam at home university', 'Ahmedabad', '+91 98765 22222', 'rejected', ts, ts],
  ] as const;
  for (const row of leaves) {
    insertLeave.run(...row);
  }

  const insertVisitor = database.prepare(
    `INSERT OR IGNORE INTO visitors
     (id, student_id, visitor_name, gender, relation, phone, visit_date, time_slot, purpose, status, pass_id, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const visitors = [
    ['f3000001-0000-4000-8000-000000000001', DEMO_STUDENT_ID, 'Ramesh Sharma', 'male', 'Father', '+91 98765 33333', '2026-06-14', '10:00 AM - 1:00 PM', 'Personal visit', 'approved', 'VP-2026-001', ts, ts],
    ['f3000001-0000-4000-8000-000000000006', DEMO_STUDENT_ID, 'Sunita Sharma', 'female', 'Mother', '+91 98765 33334', '2026-06-20', '11:00 AM - 2:00 PM', 'Bring home food', 'pending', null, ts, ts],
    ['f3000001-0000-4000-8000-000000000002', 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Kavita Patel', 'female', 'Mother', '+91 98765 44444', '2026-06-14', '2:00 PM - 5:00 PM', 'Health check-up', 'pending', null, ts, ts],
    ['f3000001-0000-4000-8000-000000000004', 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Nida Khan', 'female', 'Sister', '+91 98765 66666', '2026-06-14', '10:00 AM - 1:00 PM', 'Deliver essentials', 'approved', 'VP-2026-002', ts, ts],
  ] as const;
  for (const row of visitors) {
    insertVisitor.run(...row);
  }
}

export type StudentRow = {
  id: string;
  name: string;
  email: string | null;
  room: string | null;
  block: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
};

export function attachStudent<T extends { student_id: string }>(
  rows: T[]
): (T & { students: { name: string; room: string | null } })[] {
  const database = getDb();
  const getStudent = database.prepare(
    'SELECT name, room FROM students WHERE id = ?'
  );

  return rows.map((row) => {
    const student = getStudent.get(row.student_id) as
      | { name: string; room: string | null }
      | undefined;
    return {
      ...row,
      students: {
        name: student?.name ?? 'Unknown',
        room: student?.room ?? null,
      },
    };
  });
}

export { newId, now, DB_PATH };
