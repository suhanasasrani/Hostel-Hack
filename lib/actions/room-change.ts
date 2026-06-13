'use server';

import { getDb, newId, now } from '@/lib/db';

export async function submitRoomChangeRequest(
  studentId: string,
  currentRoomId: string,
  requestedRoomId: string,
  reason: string
) {
  try {
    const database = getDb();
    const id = newId();
    const ts = now();

    database
      .prepare(
        `INSERT INTO room_change_requests
         (id, student_id, current_room_id, requested_room_id, reason, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)`
      )
      .run(id, studentId, currentRoomId, requestedRoomId, reason, ts, ts);

    const data = database.prepare('SELECT * FROM room_change_requests WHERE id = ?').get(id);
    return { success: true, data: data ? [data] : [] };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to submit request' };
  }
}

export async function getRoomChangeRequests(studentId: string) {
  try {
    const database = getDb();
    const data = database
      .prepare('SELECT * FROM room_change_requests WHERE student_id = ? ORDER BY created_at DESC')
      .all(studentId);
    return { success: true, data };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to fetch requests' };
  }
}

export async function getWardenRoomChangeRequests() {
  try {
    const database = getDb();
    const data = database
      .prepare('SELECT * FROM room_change_requests ORDER BY created_at DESC')
      .all();
    return { success: true, data };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to fetch requests' };
  }
}

export async function updateRoomChangeRequest(
  requestId: string,
  status: 'approved' | 'rejected' | 'completed',
  wardenId: string
) {
  try {
    const database = getDb();
    const ts = now();

    database
      .prepare(
        `UPDATE room_change_requests SET status = ?, reviewed_by = ?, updated_at = ? WHERE id = ?`
      )
      .run(status, wardenId, ts, requestId);

    const data = database.prepare('SELECT * FROM room_change_requests WHERE id = ?').get(requestId);
    return { success: true, data: data ? [data] : [] };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to update request' };
  }
}
