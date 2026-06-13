'use server';

import { getDataStore } from '@/lib/data';

export async function submitLeaveRequest(
  studentId: string,
  fromDate: string,
  toDate: string,
  reason: string,
  destination?: string,
  emergencyContact?: string,
  isEmergency?: boolean
) {
  return getDataStore().submitLeaveRequest(
    studentId,
    fromDate,
    toDate,
    reason,
    destination,
    emergencyContact,
    isEmergency
  );
}

export async function getStudentLeaveRequests(studentId: string) {
  return getDataStore().getStudentLeaveRequests(studentId);
}

export async function getWardenLeaveRequests() {
  return getDataStore().getWardenLeaveRequests();
}

export async function updateLeaveRequestStatus(
  leaveId: string,
  status: 'pending' | 'approved' | 'rejected' | 'cancelled',
  wardenId?: string
) {
  return getDataStore().updateLeaveRequestStatus(leaveId, status, wardenId);
}
