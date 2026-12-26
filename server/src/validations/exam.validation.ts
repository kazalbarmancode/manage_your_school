import { z } from 'zod';
import { objectIdSchema, dateSchema, academicYearSchema } from './common.validation';

export const examCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    examId: z.string().trim().min(1).max(30),
    name: z.string().trim().min(2).max(100),
    academicYear: academicYearSchema,
    classIds: z.array(objectIdSchema).min(1),
    startDate: dateSchema,
    endDate: dateSchema,
    status: z.enum(['upcoming', 'ongoing', 'completed', 'cancelled']),
  })
  .refine((data) => new Date(data.endDate) >= new Date(data.startDate), {
    message: 'endDate must be later than or equal to startDate',
  });

export const examUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    academicYear: academicYearSchema.optional(),
    classIds: z.array(objectIdSchema).min(1).optional(),
    startDate: dateSchema.optional(),
    endDate: dateSchema.optional(),
    status: z.enum(['upcoming', 'ongoing', 'completed', 'cancelled']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const examStatusSchema = z.object({
  status: z.enum(['upcoming', 'ongoing', 'completed', 'cancelled']),
});

export type ExamCreateInput = z.infer<typeof examCreateSchema>;
export type ExamUpdateInput = z.infer<typeof examUpdateSchema>;
export type ExamStatusInput = z.infer<typeof examStatusSchema>;
