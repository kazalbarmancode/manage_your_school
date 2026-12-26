import { z } from 'zod';
import { objectIdSchema } from './common.validation';

export const parentCreateSchema = z.object({
  schoolId: objectIdSchema,
  parentId: z.string().trim().min(1).max(30),
  name: z.string().trim().min(2).max(100),
  email: z.string().email(),
  phone: z.string().trim().min(10).max(15),
  occupation: z.string().trim().max(100).optional(),
  address: z.string().trim().max(250).optional(),
  studentIds: z.array(objectIdSchema).min(1),
  status: z.enum(['active', 'inactive']),
});

export const parentUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    email: z.string().email().optional(),
    phone: z.string().trim().min(10).max(15).optional(),
    occupation: z.string().trim().max(100).optional(),
    address: z.string().trim().max(250).optional(),
    studentIds: z.array(objectIdSchema).min(1).optional(),
    status: z.enum(['active', 'inactive']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const parentStatusSchema = z.object({
  status: z.enum(['active', 'inactive']),
});

export type ParentCreateInput = z.infer<typeof parentCreateSchema>;
export type ParentUpdateInput = z.infer<typeof parentUpdateSchema>;
export type ParentStatusInput = z.infer<typeof parentStatusSchema>;
