import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export interface SchoolSettings {
  schoolId: ObjectId;
  schoolName: string;
  schoolEmail: string;
  schoolPhone: string;
  address: string;
  logo?: string;
  website?: string;
  principalName: string;
  establishedYear: number;
  currency: string;
  timezone: string;
  updatedAt: Date;
  createdAt: Date;
}

export type SchoolSettingsDoc = WithId<SchoolSettings>;

export function getSchoolSettingsCollection() {
  return getDB().collection<SchoolSettings>('schoolSettings');
}
