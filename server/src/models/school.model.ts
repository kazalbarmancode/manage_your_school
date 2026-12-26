import { WithId } from 'mongodb';
import { getDB } from '../config/db';

export type SchoolStatus = 'active' | 'inactive' | 'suspended';
export type SubscriptionPlan = 'free' | 'basic' | 'premium';

export interface School {
  name: string;
  slug: string;
  email: string;
  phone?: string;
  address?: string;
  logo?: string;
  status: SchoolStatus;
  subscriptionPlan: SubscriptionPlan;
  createdAt: Date;
  updatedAt: Date;
}

export type SchoolDoc = WithId<School>;

export function getSchoolsCollection() {
  return getDB().collection<School>('schools');
}
