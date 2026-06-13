'use server';

import { getDb, newId, now } from '@/lib/db';

export async function submitFeedback(
  studentId: string,
  title: string,
  description: string,
  rating?: number,
  category?: string
) {
  try {
    const database = getDb();
    const id = newId();
    const ts = now();

    database
      .prepare(
        `INSERT INTO feedback (id, student_id, title, description, rating, category, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(id, studentId, title, description, rating ?? null, category ?? null, ts, ts);

    const data = database.prepare('SELECT * FROM feedback WHERE id = ?').get(id);
    return { success: true, data: data ? [data] : [] };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to submit feedback' };
  }
}

export async function getStudentFeedback(studentId: string) {
  try {
    const database = getDb();
    const data = database
      .prepare('SELECT * FROM feedback WHERE student_id = ? ORDER BY created_at DESC')
      .all(studentId);
    return { success: true, data };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to fetch feedback' };
  }
}

export async function getAllFeedback() {
  try {
    const database = getDb();
    const data = database
      .prepare('SELECT * FROM feedback ORDER BY created_at DESC')
      .all();
    return { success: true, data };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error: 'Failed to fetch feedback' };
  }
}
