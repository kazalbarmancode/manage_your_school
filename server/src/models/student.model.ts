import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type Gender = 'male' | 'female' | 'other';
export type StudentStatus = 'active' | 'inactive' | 'graduated' | 'transferred';

export interface Student {
  schoolId: ObjectId;
  classId: ObjectId;
  studentId: string;
  name: string;
  email: string;
  phone?: string;
  dateOfBirth: Date;
  gender: Gender;
  section: string;
  rollNumber: string;
  guardianName: string;
  guardianPhone: string;
  admissionDate: Date;
  status: StudentStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type StudentDoc = WithId<Student>;

export function getStudentsCollection() {
  return getDB().collection<Student>('students');
}
