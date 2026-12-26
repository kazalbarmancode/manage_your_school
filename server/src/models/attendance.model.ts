import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'leave';

export interface Attendance {
  schoolId: ObjectId;
  studentId: ObjectId;
  classId: ObjectId;
  date: Date;
  status: AttendanceStatus;
  remarks?: string;
  markedBy: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export type AttendanceDoc = WithId<Attendance>;

export function getAttendanceCollection() {
  return getDB().collection<Attendance>('attendance');
}
