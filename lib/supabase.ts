import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

if (!supabaseUrl?.includes('.supabase.co')) {
  console.error(
    'Invalid NEXT_PUBLIC_SUPABASE_URL. Use https://YOUR-PROJECT-REF.supabase.co (from Supabase Dashboard → Settings → API)'
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Types for database tables
export interface RoomChangeRequest {
  id: string;
  student_id: string;
  current_room_id: string | null;
  requested_room_id: string | null;
  reason: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  reviewed_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Complaint {
  id: string;
  student_id: string;
  title: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  assigned_to: string | null;
  created_at: string;
  resolved_at: string | null;
  updated_at: string;
}

export interface LeaveRequest {
  id: string;
  student_id: string;
  from_date: string;
  to_date: string;
  reason: string;
  destination: string | null;
  emergency_contact: string | null;
  is_emergency?: boolean;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  approved_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Visitor {
  id: string;
  student_id: string;
  visitor_name: string;
  gender: string | null;
  relation: string | null;
  phone: string | null;
  visit_date: string;
  time_slot: string | null;
  purpose: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'visited';
  pass_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface GatePass {
  id: string;
  visitor_id: string;
  qr_code: string | null;
  created_at: string;
  expires_at: string | null;
  status: 'active' | 'expired' | 'used' | 'cancelled';
  updated_at: string;
}

export interface Feedback {
  id: string;
  student_id: string;
  title: string;
  description: string;
  rating: number | null;
  category: string | null;
  created_at: string;
  updated_at: string;
}
