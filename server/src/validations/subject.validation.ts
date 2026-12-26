import { z } from 'zod';
import { objectIdSchema } from './common.validation';

export const subjectCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    classId: objectIdSchema,
    name: z.string().trim().min(2).max(100),
    code: z.string().trim().min(1).max(20),
    fullMarks: z.number().positive(),
    passMarks: z.number().positive(),
    isOptional: z.boolean(),
    status: z.enum(['active', 'inactive']),
  })
  .refine((data) => data.passMarks <= data.fullMarks, {
    message: 'passMarks must be less than or equal to fullMarks',
  });

export const subjectUpdateSchema = z
  .object({
    classId: objectIdSchema.optional(),
    name: z.string().trim().min(2).max(100).optional(),
    code: z.string().trim().min(1).max(20).optional(),
    fullMarks: z.number().positive().optional(),
    passMarks: z.number().positive().optional(),
    isOptional: z.boolean().optional(),
    status: z.enum(['active', 'inactive']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const subjectStatusSchema = z.object({
  status: z.enum(['active', 'inactive']),
});

export type SubjectCreateInput = z.infer<typeof subjectCreateSchema>;
export type SubjectUpdateInput = z.infer<typeof subjectUpdateSchema>;
export type SubjectStatusInput = z.infer<typeof subjectStatusSchema>;
