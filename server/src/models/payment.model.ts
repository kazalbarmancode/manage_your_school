import { ObjectId, WithId } from 'mongodb';
import { getDB } from '../config/db';

export type PaymentMethod = 'cash' | 'bkash' | 'nagad' | 'bank' | 'card' | 'other';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  schoolId: ObjectId;
  studentId: ObjectId;
  feeId: ObjectId;
  paymentId: string;
  amount: number;
  method: PaymentMethod;
  transactionId?: string;
  status: PaymentStatus;
  paidAt?: Date;
  receivedBy: ObjectId;
  remarks: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PaymentDoc = WithId<Payment>;

export function getPaymentsCollection() {
  return getDB().collection<Payment>('payments');
}
