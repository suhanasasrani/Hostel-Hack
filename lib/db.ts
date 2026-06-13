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
