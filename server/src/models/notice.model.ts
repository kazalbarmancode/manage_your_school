import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type NoticeStatus = 'draft' | 'published' | 'archived';

export interface Notice {
  schoolId: ObjectId;
  title: string;
  content: string;
  category: string;
  targetRoles: string[];
  status: NoticeStatus;
  publishedAt?: Date;
  expiresAt?: Date;
  createdBy: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export type NoticeDoc = WithId<Notice>;

export function getNoticesCollection() {
  return getDB().collection<Notice>('notices');
}
