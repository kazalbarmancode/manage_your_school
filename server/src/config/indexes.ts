import { getDB } from './db';

export async function createIndexes(): Promise<void> {
  const db = getDB();

  await db.collection('schools').createIndex({ slug: 1 }, { unique: true });
  await db.collection('students').createIndex({ schoolId: 1, studentId: 1 }, { unique: true });
  await db.collection('students').createIndex({ schoolId: 1, classId: 1 });
  await db.collection('teachers').createIndex({ schoolId: 1, teacherId: 1 }, { unique: true });
  await db.collection('parents').createIndex({ schoolId: 1, parentId: 1 }, { unique: true });
  await db.collection('attendance').createIndex({ schoolId: 1, studentId: 1, date: 1 }, { unique: true });
  await db.collection('exams').createIndex({ schoolId: 1, academicYear: 1, name: 1 }, { unique: true });
  await db.collection('results').createIndex({ schoolId: 1, examId: 1, studentId: 1 }, { unique: true });
  await db.collection('fees').createIndex({ schoolId: 1, studentId: 1, status: 1 });
  await db.collection('payments').createIndex({ schoolId: 1, paymentId: 1 }, { unique: true });
  await db.collection('notices').createIndex({ schoolId: 1, status: 1 });
  await db.collection('subjects').createIndex({ schoolId: 1, classId: 1, code: 1 }, { unique: true });
  await db.collection('timetables').createIndex({ schoolId: 1, classId: 1, section: 1, dayOfWeek: 1 }, { unique: true });
  await db.collection('academicYears').createIndex({ schoolId: 1, name: 1 }, { unique: true });
  await db.collection('subscriptions').createIndex({ schoolId: 1, status: 1 });
}
