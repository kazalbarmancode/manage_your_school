import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type AcademicYearStatus = 'upcoming' | 'active' | 'completed' | 'archived';

export interface AcademicYear {
  schoolId: ObjectId;
  name: string;
  startDate: Date;
  endDate: Date;
  status: AcademicYearStatus;
  isCurrent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type AcademicYearDoc = WithId<AcademicYear>;

export function getAcademicYearsCollection() {
  return getDB().collection<AcademicYear>('academicYears');
}
