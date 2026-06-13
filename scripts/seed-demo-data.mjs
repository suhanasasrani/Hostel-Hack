/**
 * Seed realistic demo data into Supabase — npm run db:seed
 * Safe to re-run (uses fixed IDs, upserts students, skips if already seeded).
 */
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function loadEnv() {
  const envPath = resolve(root, '.env.local');
  if (!existsSync(envPath)) return {};
  const env = {};
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) env[m[1].trim()] = m[2].trim();
  }
  return env;
}

const env = { ...loadEnv(), ...process.env };
const url = env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/rest\/v1\/?$/, '');
const key = env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error('Missing Supabase URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const DEMO_STUDENT_ID = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

const STUDENTS = [
  { id: DEMO_STUDENT_ID, email: 'amit.sharma@hostel.demo', name: 'Amit Sharma', roll: '2024300218', room: '101', block: 'A', branch: 'CS', year: 2 },
  { id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', email: 'priya.patel@hostel.demo', name: 'Priya Patel', roll: '2024300219', room: '405', block: 'B', branch: 'IT', year: 2 },
  { id: 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', email: 'rahul.verma@hostel.demo', name: 'Rahul Verma', roll: '2024300220', room: '312', block: 'C', branch: 'ECE', year: 3 },
  { id: 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', email: 'sana.khan@hostel.demo', name: 'Sana Khan', roll: '2024300221', room: '402', block: 'D', branch: 'CS', year: 2 },
  { id: 'e5eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', email: 'karan.malhotra@hostel.demo', name: 'Karan Malhotra', roll: '2024300222', room: '308', block: 'C', branch: 'ME', year: 3 },
];

const COMPLAINTS = [
  { id: 'f1000001-0000-4000-8000-000000000001', student_id: DEMO_STUDENT_ID, title: 'Water leakage in bathroom', category: 'Maintenance', priority: 'high', description: 'Water dripping from ceiling near bathroom. Floor stays wet and it is slippery.', status: 'in-progress', assigned_to: null },
  { id: 'f1000001-0000-4000-8000-000000000002', student_id: 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', title: 'WiFi not working in room', category: 'Technical', priority: 'medium', description: 'No internet since yesterday evening. Tried restarting router in corridor.', status: 'open', assigned_to: null },
  { id: 'f1000001-0000-4000-8000-000000000003', student_id: 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', title: 'Common washroom not cleaned', category: 'Cleanliness', priority: 'low', description: 'Washroom on our floor has not been cleaned for 3 days.', status: 'resolved', assigned_to: null },
  { id: 'f1000001-0000-4000-8000-000000000004', student_id: 'e5eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', title: 'Food quality in mess', category: 'Food', priority: 'high', description: 'Rice served today had insects. Please inspect mess kitchen.', status: 'open', assigned_to: null },
  { id: 'f1000001-0000-4000-8000-000000000005', student_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', title: 'Loud music past midnight', category: 'Noise', priority: 'medium', description: 'Room 406 plays loud music after 12 AM on weekdays.', status: 'in-progress', assigned_to: null },
];

const LEAVES = [
  { id: 'f2000001-0000-4000-8000-000000000001', student_id: DEMO_STUDENT_ID, from_date: '2026-06-14', to_date: '2026-06-16', reason: 'Family function', destination: 'Mumbai', emergency_contact: '+91 98765 43210', status: 'pending', approved_by: null },
  { id: 'f2000001-0000-4000-8000-000000000002', student_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', from_date: '2026-06-13', to_date: '2026-06-15', reason: 'Medical appointment', destination: 'Pune', emergency_contact: '+91 91234 56789', status: 'approved', approved_by: null },
  { id: 'f2000001-0000-4000-8000-000000000003', student_id: 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', from_date: '2026-06-14', to_date: '2026-06-14', reason: 'Father hospitalized — emergency', destination: 'Delhi', emergency_contact: '+91 99887 76655', status: 'pending', approved_by: null },
  { id: 'f2000001-0000-4000-8000-000000000004', student_id: 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', from_date: '2026-06-20', to_date: '2026-06-25', reason: 'Semester break travel', destination: 'Goa', emergency_contact: '+91 98765 11111', status: 'pending', approved_by: null },
  { id: 'f2000001-0000-4000-8000-000000000005', student_id: 'e5eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', from_date: '2026-06-12', to_date: '2026-06-12', reason: 'Exam at home university', destination: 'Ahmedabad', emergency_contact: '+91 98765 22222', status: 'rejected', approved_by: null },
];

const VISITORS = [
  { id: 'f3000001-0000-4000-8000-000000000001', student_id: DEMO_STUDENT_ID, visitor_name: 'Ramesh Sharma', gender: 'male', relation: 'Father', phone: '+91 98765 33333', visit_date: '2026-06-14', time_slot: '10:00 AM - 1:00 PM', purpose: 'Personal visit', status: 'approved', pass_id: 'VP-2026-001' },
  { id: 'f3000001-0000-4000-8000-000000000002', student_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', visitor_name: 'Kavita Patel', gender: 'female', relation: 'Mother', phone: '+91 98765 44444', visit_date: '2026-06-14', time_slot: '2:00 PM - 5:00 PM', purpose: 'Health check-up', status: 'pending', pass_id: null },
  { id: 'f3000001-0000-4000-8000-000000000003', student_id: 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', visitor_name: 'Arjun Verma', gender: 'male', relation: 'Brother', phone: '+91 98765 55555', visit_date: '2026-06-15', time_slot: '1:00 PM - 4:00 PM', purpose: 'Weekend visit', status: 'pending', pass_id: null },
  { id: 'f3000001-0000-4000-8000-000000000004', student_id: 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', visitor_name: 'Nida Khan', gender: 'female', relation: 'Sister', phone: '+91 98765 66666', visit_date: '2026-06-14', time_slot: '10:00 AM - 1:00 PM', purpose: 'Deliver essentials', status: 'approved', pass_id: 'VP-2026-002' },
  { id: 'f3000001-0000-4000-8000-000000000005', student_id: 'e5eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', visitor_name: 'John Doe', gender: 'male', relation: 'Friend', phone: '+91 98765 77777', visit_date: '2026-06-12', time_slot: '4:00 PM - 7:00 PM', purpose: 'Social visit', status: 'rejected', pass_id: null },
  { id: 'f3000001-0000-4000-8000-000000000006', student_id: DEMO_STUDENT_ID, visitor_name: 'Sunita Sharma', gender: 'female', relation: 'Mother', phone: '+91 98765 33334', visit_date: '2026-06-20', time_slot: '11:00 AM - 2:00 PM', purpose: 'Bring home food', status: 'pending', pass_id: null },
  { id: 'f3000001-0000-4000-8000-000000000007', student_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', visitor_name: 'Deepak Patel', gender: 'male', relation: 'Father', phone: '+91 91234 56780', visit_date: '2026-06-18', time_slot: '10:00 AM - 1:00 PM', purpose: 'Fee payment', status: 'approved', pass_id: 'VP-2026-003' },
];

const EXTRA_COMPLAINTS = [
  { id: 'f1000001-0000-4000-8000-000000000006', student_id: DEMO_STUDENT_ID, title: 'Ceiling fan making noise', category: 'Maintenance', priority: 'low', description: 'Fan wobbles and makes grinding sound at speed 3.', status: 'open', assigned_to: null },
  { id: 'f1000001-0000-4000-8000-000000000007', student_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', title: 'Power socket sparking', category: 'Electrical', priority: 'high', description: 'Socket near study table sparks when plugging charger.', status: 'open', assigned_to: null },
  { id: 'f1000001-0000-4000-8000-000000000008', student_id: DEMO_STUDENT_ID, title: 'Mess menu not updated', category: 'Food', priority: 'low', description: 'Weekly menu board still shows last week.', status: 'resolved', assigned_to: null },
];

const EXTRA_LEAVES = [
  { id: 'f2000001-0000-4000-8000-000000000006', student_id: DEMO_STUDENT_ID, from_date: '2026-06-10', to_date: '2026-06-11', reason: 'College tech fest volunteer', destination: 'Campus', emergency_contact: '+91 98765 43210', status: 'approved', approved_by: null },
  { id: 'f2000001-0000-4000-8000-000000000007', student_id: 'd4eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', from_date: '2026-06-17', to_date: '2026-06-17', reason: 'Passport appointment', destination: 'Mumbai', emergency_contact: '+91 98765 11111', status: 'approved', approved_by: null },
];

const STAFF = [
  { email: 'warden@hostel.demo', name: 'Rajesh Singh', role: 'warden', phone: '+91 98765 10001' },
  { email: 'admin@hostel.demo', name: 'Dr. Meera Nair', role: 'admin', phone: '+91 98765 10002' },
  { email: 'parent.sharma@hostel.demo', name: 'Ramesh Sharma', role: 'parent', phone: '+91 98765 33333' },
];

const PARENT_ROW = {
  id: 'f4000001-0000-4000-8000-000000000001',
  student_id: DEMO_STUDENT_ID,
  parent_name: 'Ramesh Sharma',
  phone: '+91 98765 33333',
  email: 'parent.sharma@hostel.demo',
};

const ANNOUNCEMENTS = [
  { id: 'f5000001-0000-4000-8000-000000000001', title: 'Mess timing change — exam week', description: 'Dinner will be served 6:30–8:00 PM from 16–22 June. Breakfast unchanged.', priority: 'high' },
  { id: 'f5000001-0000-4000-8000-000000000002', title: 'Block A water shutdown', description: 'Plumbing work on 15 June, 10 AM–2 PM. Store water in advance.', priority: 'medium' },
  { id: 'f5000001-0000-4000-8000-000000000003', title: 'Visitor pass mandatory', description: 'All weekend visitors must register 24 hours before arrival via the portal.', priority: 'medium' },
];

const FEES = [
  { id: 'f6000001-0000-4000-8000-000000000001', student_id: DEMO_STUDENT_ID, hostel_fee: 32000, electricity_fee: 4000, mess_fee: 8000, maintenance_fee: 2000, security_fee: 2000, total_amount: 48000, paid_amount: 48000, due_date: '2026-07-15', status: 'paid' },
  { id: 'f6000001-0000-4000-8000-000000000002', student_id: 'b2eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', hostel_fee: 32000, electricity_fee: 4000, mess_fee: 8000, maintenance_fee: 2000, security_fee: 2000, total_amount: 48000, paid_amount: 0, due_date: '2026-07-15', status: 'pending' },
  { id: 'f6000001-0000-4000-8000-000000000003', student_id: 'c3eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', hostel_fee: 32000, electricity_fee: 4000, mess_fee: 8000, maintenance_fee: 2000, security_fee: 2000, total_amount: 48000, paid_amount: 12000, due_date: '2026-06-01', status: 'overdue' },
];

async function ensureAuthUser({ email, name, role, phone }) {
  let userId;
  const { data: authData, error: authErr } = await sb.auth.admin.createUser({
    email,
    password: 'HostelDemo123!',
    email_confirm: true,
    user_metadata: { name, role },
  });
  userId = authData?.user?.id;

  if (!userId) {
    const { data: list } = await sb.auth.admin.listUsers({ perPage: 200 });
    userId = list?.users?.find((u) => u.email === email)?.id;
    if (!userId && authErr) console.warn(`  auth note for ${email}: ${authErr.message}`);
  }
  if (!userId) throw new Error(`Could not create auth user for ${email}`);

  const { error } = await sb.from('users').upsert({ id: userId, email, name, role, phone });
  if (error) throw new Error(`users ${email}: ${error.message}`);
  return userId;
}

async function ensureStaff({ email, name, role, phone }) {
  const userId = await ensureAuthUser({ email, name, role, phone });
  console.log(`  + ${role}: ${name} (${email})`);
  return userId;
}

async function getRoomId(roomNumber) {
  const { data } = await sb.from('rooms').select('id').eq('room_number', roomNumber).maybeSingle();
  if (data?.id) return data.id;
  const { data: any } = await sb.from('rooms').select('id').limit(1).maybeSingle();
  return any?.id ?? null;
}

async function ensureStudent({ id, email, name, roll, room, block, branch, year }) {
  const { data: existing } = await sb.from('students').select('id').eq('id', id).maybeSingle();
  const userId = await ensureAuthUser({ email, name, role: 'student', phone: '+91 98765 43210' });
  if (existing) {
    console.log(`  ~ student exists: ${name}`);
    return;
  }

  const room_id = await getRoomId(room);
  const { error } = await sb.from('students').upsert({
    id,
    user_id: userId,
    student_id: roll,
    room_id,
    hostel_block: block,
    year,
    branch,
  });
  if (error) throw new Error(`Student ${name}: ${error.message}`);
  console.log(`  + student: ${name} (Room ${room})`);
}

console.log('Seeding HostelOS demo data into Supabase...\n');

const { count } = await sb.from('complaints').select('*', { count: 'exact', head: true });
if ((count ?? 0) >= 5) {
  console.log(`Already has ${count} complaints — refreshing seed records...\n`);
}

console.log('Students:');
for (const s of STUDENTS) {
  await ensureStudent(s);
}

console.log('\nComplaints:');
for (const c of [...COMPLAINTS, ...EXTRA_COMPLAINTS]) {
  const row = {
    ...c,
    resolved_at: c.status === 'resolved' ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };
  const { error } = await sb.from('complaints').upsert(row);
  console.log(error ? `  ✗ ${c.title}: ${error.message}` : `  + ${c.title} (${c.status})`);
}

console.log('\nLeave requests:');
for (const l of [...LEAVES, ...EXTRA_LEAVES]) {
  const { error } = await sb.from('leave_requests').upsert({ ...l, updated_at: new Date().toISOString() });
  console.log(error ? `  ✗ ${l.reason}: ${error.message}` : `  + ${l.reason} (${l.status})`);
}

console.log('\nVisitor requests:');
for (const v of VISITORS) {
  const { error } = await sb.from('visitors').upsert({ ...v, updated_at: new Date().toISOString() });
  console.log(error ? `  ✗ ${v.visitor_name}: ${error.message}` : `  + ${v.visitor_name} (${v.status})`);
}

console.log('\nStaff accounts (warden, admin, parent):');
let parentUserId;
let wardenUserId;
for (const s of STAFF) {
  const uid = await ensureStaff(s);
  if (s.role === 'parent') parentUserId = uid;
  if (s.role === 'warden') wardenUserId = uid;
}

if (parentUserId) {
  console.log('\nParent link (Ramesh → Amit):');
  const { error } = await sb.from('parents').upsert({
    ...PARENT_ROW,
    user_id: parentUserId,
    updated_at: new Date().toISOString(),
  });
  console.log(error ? `  ✗ ${error.message}` : '  + parent linked to Amit Sharma');
}

console.log('\nAnnouncements:');
for (const a of ANNOUNCEMENTS) {
  const { error } = await sb.from('announcements').upsert({
    ...a,
    created_by: wardenUserId,
    updated_at: new Date().toISOString(),
  });
  console.log(error ? `  ✗ ${a.title}: ${error.message}` : `  + ${a.title}`);
}

console.log('\nFees:');
for (const f of FEES) {
  const { error } = await sb.from('fees').upsert({ ...f, updated_at: new Date().toISOString() });
  console.log(error ? `  ✗ ${f.status} fee: ${error.message}` : `  + ₹${f.total_amount} (${f.status})`);
}

const stats = await Promise.all([
  sb.from('students').select('*', { count: 'exact', head: true }),
  sb.from('complaints').select('*', { count: 'exact', head: true }),
  sb.from('leave_requests').select('*', { count: 'exact', head: true }),
  sb.from('visitors').select('*', { count: 'exact', head: true }),
  sb.from('users').select('*', { count: 'exact', head: true }),
  sb.from('announcements').select('*', { count: 'exact', head: true }),
  sb.from('fees').select('*', { count: 'exact', head: true }),
]);

console.log('\n========================================');
console.log('Done! Cloud database now has:');
console.log(`  ${stats[0].count} students`);
console.log(`  ${stats[1].count} complaints`);
console.log(`  ${stats[2].count} leave requests`);
console.log(`  ${stats[3].count} visitor requests`);
console.log(`  ${stats[4].count} users (incl. staff)`);
console.log(`  ${stats[5].count} announcements`);
console.log(`  ${stats[6].count} fee records`);
console.log('========================================');
console.log('\nDemo logins (password: HostelDemo123!):');
console.log('  Student  → amit.sharma@hostel.demo');
console.log('  Warden   → warden@hostel.demo');
console.log('  Admin    → admin@hostel.demo');
console.log('  Parent   → parent.sharma@hostel.demo');
console.log('\nThis data persists when you deploy to Vercel.');
