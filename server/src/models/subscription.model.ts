import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type SubscriptionPlan = 'free' | 'basic' | 'premium' | 'enterprise';
export type SubscriptionStatus = 'trial' | 'active' | 'expired' | 'cancelled' | 'suspended';

export interface Subscription {
  schoolId: ObjectId;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startDate: Date;
  endDate: Date;
  trialEndsAt?: Date;
  amount: number;
  billingCycle: 'monthly' | 'yearly';
  autoRenew: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type SubscriptionDoc = WithId<Subscription>;

export function getSubscriptionsCollection() {
  return getDB().collection<Subscription>('subscriptions');
}
