import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const teacherCreateSchema = z.object({
  schoolId: objectIdSchema,
  teacherId: z.string().trim().min(1).max(30),
  name: z.string().trim().min(2).max(100),
  email: z.string().email(),
  phone: z.string().trim().min(10).max(15),
  gender: z.enum(['male', 'female', 'other']),
  dateOfBirth: dateSchema,
  designation: z.string().trim().min(2).max(100),
  qualification: z.string().trim().min(2).max(150),
  joiningDate: dateSchema,
  assignedClassIds: z.array(objectIdSchema).min(1),
  status: z.enum(['active', 'inactive', 'on_leave', 'resigned']),
});

export const teacherUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    email: z.string().email().optional(),
    phone: z.string().trim().min(10).max(15).optional(),
    gender: z.enum(['male', 'female', 'other']).optional(),
    dateOfBirth: dateSchema.optional(),
    designation: z.string().trim().min(2).max(100).optional(),
    qualification: z.string().trim().min(2).max(150).optional(),
    joiningDate: dateSchema.optional(),
    assignedClassIds: z.array(objectIdSchema).min(1).optional(),
    status: z.enum(['active', 'inactive', 'on_leave', 'resigned']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const teacherStatusSchema = z.object({
  status: z.enum(['active', 'inactive', 'on_leave', 'resigned']),
});

export type TeacherCreateInput = z.infer<typeof teacherCreateSchema>;
export type TeacherUpdateInput = z.infer<typeof teacherUpdateSchema>;
export type TeacherStatusInput = z.infer<typeof teacherStatusSchema>;
