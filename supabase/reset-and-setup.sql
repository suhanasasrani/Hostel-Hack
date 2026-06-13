-- =============================================================================
-- HostelOS — FULL RESET + SETUP (PostgreSQL / Supabase)
-- =============================================================================

-- Fix v0 broken RLS (infinite recursion on users)
DO $$ BEGIN
  ALTER TABLE IF EXISTS public.users DISABLE ROW LEVEL SECURITY;
EXCEPTION WHEN undefined_table THEN NULL;
END $$;

DROP TABLE IF EXISTS gate_passes CASCADE;
DROP TABLE IF EXISTS visitors CASCADE;
DROP TABLE IF EXISTS complaints CASCADE;
DROP TABLE IF EXISTS leave_requests CASCADE;
DROP TABLE IF EXISTS room_change_requests CASCADE;
DROP TABLE IF EXISTS feedback CASCADE;
DROP TABLE IF EXISTS students CASCADE;

-- 2. Students (parent of all request tables)
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  room TEXT,
  block TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Complaints (student → warden)
CREATE TABLE complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in-progress', 'resolved', 'closed')),
  assigned_to TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Leave requests (student → warden)
CREATE TABLE leave_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  from_date DATE NOT NULL,
  to_date DATE NOT NULL,
  reason TEXT NOT NULL,
  destination TEXT,
  emergency_contact TEXT,
  is_emergency BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  approved_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Visitor requests (student → warden)
CREATE TABLE visitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  visitor_name TEXT NOT NULL,
  gender TEXT,
  relation TEXT,
  phone TEXT,
  visit_date DATE NOT NULL,
  time_slot TEXT,
  purpose TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'visited')),
  pass_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Gate passes (created when warden approves a visitor)
CREATE TABLE gate_passes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id UUID NOT NULL REFERENCES visitors(id) ON DELETE CASCADE,
  qr_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'used', 'cancelled')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Room change requests
CREATE TABLE room_change_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  current_room_id TEXT,
  requested_room_id TEXT,
  reason TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  reviewed_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Feedback
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Demo student — matches login as "Student" in the app
INSERT INTO students (id, name, email, room, block, phone)
VALUES (
  'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  'Amit Sharma',
  'amit.sharma@college.edu',
  '301',
  'Block A',
  '+91 98765 43210'
);

-- 10. Row Level Security — open for hackathon demo (anon key can read/write)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE gate_passes ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_change_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "students_all" ON students;
DROP POLICY IF EXISTS "complaints_all" ON complaints;
DROP POLICY IF EXISTS "leave_requests_all" ON leave_requests;
DROP POLICY IF EXISTS "visitors_all" ON visitors;
DROP POLICY IF EXISTS "gate_passes_all" ON gate_passes;
DROP POLICY IF EXISTS "room_change_all" ON room_change_requests;
DROP POLICY IF EXISTS "feedback_all" ON feedback;

CREATE POLICY "students_all" ON students FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "complaints_all" ON complaints FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "leave_requests_all" ON leave_requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "visitors_all" ON visitors FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "gate_passes_all" ON gate_passes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "room_change_all" ON room_change_requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "feedback_all" ON feedback FOR ALL USING (true) WITH CHECK (true);

-- Done! You should see 7 tables in Table Editor and 1 row in students.
