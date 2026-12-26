import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export interface SubjectResult {
  subjectId: ObjectId;
  subjectName: string;
  totalMarks: number;
  obtainedMarks: number;
  grade: string;
  gradePoint: number;
}

export interface Result {
  schoolId: ObjectId;
  examId: ObjectId;
  studentId: ObjectId;
  classId: ObjectId;
  academicYear: string;
  subjects: SubjectResult[];
  totalMarks: number;
  obtainedMarks: number;
  gpa: number;
  overallGrade: string;
  position?: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ResultDoc = WithId<Result>;

export function getResultsCollection() {
  return getDB().collection<Result>('results');
}
