import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type DayOfWeek =
  | 'Saturday'
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday';

export interface TimetablePeriod {
  subjectId: ObjectId;
  teacherId: ObjectId;
  startTime: string;
  endTime: string;
  roomNumber: string;
}

export interface Timetable {
  schoolId: ObjectId;
  classId: ObjectId;
  section: string;
  dayOfWeek: DayOfWeek;
  periods: TimetablePeriod[];
  createdAt: Date;
  updatedAt: Date;
}

export type TimetableDoc = WithId<Timetable>;

export function getTimetablesCollection() {
  return getDB().collection<Timetable>('timetables');
}
