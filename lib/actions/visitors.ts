'use server';

import { getDataStore } from '@/lib/data';

export async function submitVisitorRequest(
  studentId: string,
  visitorName: string,
  gender: string,
  relation: string,
  phone: string,
  visitDate: string,
  timeSlot: string,
  purpose: string
) {
  return getDataStore().submitVisitorRequest(
    studentId,
    visitorName,
    gender,
    relation,
    phone,
    visitDate,
    timeSlot,
    purpose
  );
}

export async function getStudentVisitors(studentId: string) {
  return getDataStore().getStudentVisitors(studentId);
}

export async function getWardenVisitors() {
  return getDataStore().getWardenVisitors();
}

export async function updateVisitorStatus(
  visitorId: string,
  status: 'pending' | 'approved' | 'rejected' | 'visited',
  passId?: string
) {
  return getDataStore().updateVisitorStatus(visitorId, status, passId);
}

export async function createGatePass(visitorId: string, qrCode: string) {
  return getDataStore().createGatePass(visitorId, qrCode);
}

export async function getStudentGatePasses(studentId: string) {
  return getDataStore().getStudentGatePasses(studentId);
}
