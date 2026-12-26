import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const paymentCreateSchema = z.object({
  schoolId: objectIdSchema,
  studentId: objectIdSchema,
  feeId: objectIdSchema,
  paymentId: z.string().trim().min(1).max(50),
  amount: z.number().positive(),
  method: z.enum(['cash', 'bkash', 'nagad', 'bank', 'card', 'other']),
  transactionId: z.string().trim().max(100).optional(),
  status: z.enum(['pending', 'completed', 'failed', 'refunded']),
  paidAt: dateSchema.optional(),
  receivedBy: objectIdSchema.optional(),
  remarks: z.string().trim().max(250).optional(),
});

export const paymentUpdateSchema = z
  .object({
    method: z.enum(['cash', 'bkash', 'nagad', 'bank', 'card', 'other']).optional(),
    transactionId: z.string().trim().max(100).optional(),
    status: z.enum(['pending', 'completed', 'failed', 'refunded']).optional(),
    paidAt: dateSchema.optional(),
    receivedBy: objectIdSchema.optional(),
    remarks: z.string().trim().max(250).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const paymentStatusSchema = z.object({
  status: z.enum(['pending', 'completed', 'failed', 'refunded']),
});

export type PaymentCreateInput = z.infer<typeof paymentCreateSchema>;
export type PaymentUpdateInput = z.infer<typeof paymentUpdateSchema>;
export type PaymentStatusInput = z.infer<typeof paymentStatusSchema>;
