import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type SubjectStatus = 'active' | 'inactive';

export interface Subject {
  schoolId: ObjectId;
  classId: ObjectId;
  name: string;
  code: string;
  fullMarks: number;
  passMarks: number;
  isOptional: boolean;
  status: SubjectStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type SubjectDoc = WithId<Subject>;

export function getSubjectsCollection() {
  return getDB().collection<Subject>('subjects');
}
