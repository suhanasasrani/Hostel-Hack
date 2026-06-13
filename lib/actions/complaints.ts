'use server';

import { getDataStore } from '@/lib/data';

export async function submitComplaint(
  studentId: string,
  title: string,
  category: string,
  priority: string,
  description: string
) {
  return getDataStore().submitComplaint(studentId, title, category, priority, description);
}

export async function getStudentComplaints(studentId: string) {
  return getDataStore().getStudentComplaints(studentId);
}

export async function getWardenComplaints() {
  return getDataStore().getWardenComplaints();
}

export async function updateComplaintStatus(
  complaintId: string,
  status: 'open' | 'in-progress' | 'resolved' | 'closed',
  assignedTo?: string
) {
  return getDataStore().updateComplaintStatus(complaintId, status, assignedTo);
}
