import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type ExamStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';

export interface Exam {
  schoolId: ObjectId;
  examId: string;
  name: string;
  academicYear: string;
  classIds: ObjectId[];
  startDate: Date;
  endDate: Date;
  status: ExamStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type ExamDoc = WithId<Exam>;

export function getExamsCollection() {
  return getDB().collection<Exam>('exams');
}
