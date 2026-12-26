import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type ParentStatus = 'active' | 'inactive';

export interface Parent {
  schoolId: ObjectId;
  parentId: string;
  name: string;
  email: string;
  phone: string;
  occupation?: string;
  address?: string;
  studentIds: ObjectId[];
  status: ParentStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type ParentDoc = WithId<Parent>;

export function getParentsCollection() {
  return getDB().collection<Parent>('parents');
}
