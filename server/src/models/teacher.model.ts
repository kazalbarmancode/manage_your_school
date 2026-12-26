import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type TeacherStatus = 'active' | 'inactive' | 'on_leave' | 'resigned';

export interface Teacher {
  schoolId: ObjectId;
  teacherId: string;
  name: string;
  email: string;
  phone: string;
  gender: 'male' | 'female' | 'other';
  dateOfBirth: Date;
  designation: string;
  qualification: string;
  joiningDate: Date;
  assignedClassIds: ObjectId[];
  status: TeacherStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type TeacherDoc = WithId<Teacher>;

export function getTeachersCollection() {
  return getDB().collection<Teacher>('teachers');
}
