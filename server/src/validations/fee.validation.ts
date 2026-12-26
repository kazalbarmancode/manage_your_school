import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const feeCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    studentId: objectIdSchema,
    classId: objectIdSchema,
    feeType: z.enum(['monthly', 'admission', 'exam', 'transport', 'other']),
    title: z.string().trim().min(2).max(100),
    amount: z.number().positive(),
    paidAmount: z.number().nonnegative().default(0),
    dueDate: dateSchema,
    status: z.enum(['pending', 'partial', 'paid', 'overdue']),
    academicYear: z.string().regex(/^\d{4}$/),
    remarks: z.string().trim().max(250).optional(),
  })
  .refine((data) => data.paidAmount <= data.amount, {
    message: 'paidAmount must be less than or equal to amount',
  });

export const feeUpdateSchema = z
  .object({
    feeType: z.enum(['monthly', 'admission', 'exam', 'transport', 'other']).optional(),
    title: z.string().trim().min(2).max(100).optional(),
    amount: z.number().positive().optional(),
    paidAmount: z.number().nonnegative().optional(),
    dueDate: dateSchema.optional(),
    status: z.enum(['pending', 'partial', 'paid', 'overdue']).optional(),
    academicYear: z.string().regex(/^\d{4}$/).optional(),
    remarks: z.string().trim().max(250).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const feeStatusSchema = z.object({
  status: z.enum(['pending', 'partial', 'paid', 'overdue']),
});

export type FeeCreateInput = z.infer<typeof feeCreateSchema>;
export type FeeUpdateInput = z.infer<typeof feeUpdateSchema>;
export type FeeStatusInput = z.infer<typeof feeStatusSchema>;
