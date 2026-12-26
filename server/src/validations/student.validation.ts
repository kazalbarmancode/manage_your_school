import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const studentCreateSchema = z.object({
  schoolId: objectIdSchema,
  classId: objectIdSchema,
  studentId: z.string().trim().min(1).max(30),
  name: z.string().trim().min(2).max(100),
  email: z.string().email(),
  phone: z.string().trim().min(10).max(15).optional(),
  dateOfBirth: dateSchema,
  gender: z.enum(['male', 'female', 'other']),
  section: z.string().trim().min(1).max(20),
  rollNumber: z.string().trim().min(1).max(20),
  guardianName: z.string().trim().min(2).max(100),
  guardianPhone: z.string().trim().min(10).max(15),
  admissionDate: dateSchema,
  status: z.enum(['active', 'inactive', 'graduated', 'transferred']),
});

export const studentUpdateSchema = z
  .object({
    classId: objectIdSchema.optional(),
    name: z.string().trim().min(2).max(100).optional(),
    email: z.string().email().optional(),
    phone: z.string().trim().min(10).max(15).optional(),
    dateOfBirth: dateSchema.optional(),
    gender: z.enum(['male', 'female', 'other']).optional(),
    section: z.string().trim().min(1).max(20).optional(),
    rollNumber: z.string().trim().min(1).max(20).optional(),
    guardianName: z.string().trim().min(2).max(100).optional(),
    guardianPhone: z.string().trim().min(10).max(15).optional(),
    admissionDate: dateSchema.optional(),
    status: z.enum(['active', 'inactive', 'graduated', 'transferred']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const studentStatusSchema = z.object({
  status: z.enum(['active', 'inactive', 'graduated', 'transferred']),
});

export type StudentCreateInput = z.infer<typeof studentCreateSchema>;
export type StudentUpdateInput = z.infer<typeof studentUpdateSchema>;
export type StudentStatusInput = z.infer<typeof studentStatusSchema>;
