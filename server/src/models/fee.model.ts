import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type FeeType = 'monthly' | 'admission' | 'exam' | 'transport' | 'other';
export type FeeStatus = 'pending' | 'partial' | 'paid' | 'overdue';

export interface Fee {
  schoolId: ObjectId;
  studentId: ObjectId;
  classId: ObjectId;
  feeType: FeeType;
  title: string;
  amount: number;
  paidAmount: number;
  dueDate: Date;
  status: FeeStatus;
  academicYear: string;
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type FeeDoc = WithId<Fee>;

export function getFeesCollection() {
  return getDB().collection<Fee>('fees');
}
