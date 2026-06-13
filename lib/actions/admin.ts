'use server';

import { getDataStore } from '@/lib/data';

export async function getStudentProfile(studentId: string) {
  return getDataStore().getStudentProfile(studentId);
}

export async function getStudentFees(studentId: string) {
  return getDataStore().getStudentFees(studentId);
}

export async function getAnnouncements() {
  return getDataStore().getAnnouncements();
}

export async function getAdminStats() {
  return getDataStore().getAdminStats();
}

export async function getAdminStudents() {
  return getDataStore().getAdminStudents();
}

export async function getAdminFees() {
  return getDataStore().getAdminFees();
}

export async function getAdminExportData() {
  return getDataStore().getAdminExportData();
}

export async function generateDueInvoices() {
  return getDataStore().generateDueInvoices();
}

export async function getParentDashboardSummary(childStudentId: string) {
  const store = getDataStore();
  const [profile, complaints, leaves, visitors, fees] = await Promise.all([
    store.getStudentProfile(childStudentId),
    store.getStudentComplaints(childStudentId),
    store.getStudentLeaveRequests(childStudentId),
    store.getStudentVisitors(childStudentId),
    store.getStudentFees(childStudentId),
  ]);

  const complaintList = complaints.success ? (complaints.data ?? []) : [];
  const leaveList = leaves.success ? (leaves.data ?? []) : [];
  const visitorList = visitors.success ? (visitors.data ?? []) : [];
  const feeList = fees.success ? (fees.data ?? []) : [];

  const activeComplaints = complaintList.filter((c) =>
    ['open', 'in-progress'].includes(String((c as { status?: string }).status))
  ).length;

  const pendingLeave = leaveList.find((l) => (l as { status?: string }).status === 'pending');

  const feeRow = feeList[0] as { total_amount?: number; paid_amount?: number; status?: string } | undefined;
  const feeStatus =
    feeRow?.status === 'paid' ? 'Paid' : feeRow?.status === 'overdue' ? 'Overdue' : 'Pending';

  return {
    success: true,
    data: {
      profile: profile.success ? profile.data : null,
      activeComplaints,
      pendingLeave: pendingLeave
        ? `Pending — ${(pendingLeave as { reason?: string }).reason}`
        : 'No Active Leave',
      feeStatus,
      visitorCount: visitorList.length,
      complaintCount: complaintList.length,
      leaveCount: leaveList.length,
    },
  };
}
