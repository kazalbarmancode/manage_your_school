import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type ClassStatus = 'active' | 'inactive';

export interface Class {
  schoolId: ObjectId;
  name: string;
  numericName: number;
  sections: string[];
  status: ClassStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type ClassDoc = WithId<Class>;

export function getClassesCollection() {
  return getDB().collection<Class>('classes');
}
