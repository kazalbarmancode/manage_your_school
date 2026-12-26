import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const academicYearCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    name: z.string().trim().min(4).max(20),
    startDate: dateSchema,
    endDate: dateSchema,
    status: z.enum(['upcoming', 'active', 'completed', 'archived']),
    isCurrent: z.boolean(),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: 'endDate must be later than startDate',
  });

export const academicYearUpdateSchema = z
  .object({
    name: z.string().trim().min(4).max(20).optional(),
    startDate: dateSchema.optional(),
    endDate: dateSchema.optional(),
    status: z.enum(['upcoming', 'active', 'completed', 'archived']).optional(),
    isCurrent: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const academicYearStatusSchema = z.object({
  status: z.enum(['upcoming', 'active', 'completed', 'archived']),
});

export type AcademicYearCreateInput = z.infer<typeof academicYearCreateSchema>;
export type AcademicYearUpdateInput = z.infer<typeof academicYearUpdateSchema>;
export type AcademicYearStatusInput = z.infer<typeof academicYearStatusSchema>;
