import { z } from 'zod';
import { objectIdSchema } from './common.validation';

export const classCreateSchema = z.object({
  schoolId: objectIdSchema,
  name: z.string().trim().min(1).max(50),
  numericName: z.number().int().positive(),
  sections: z.array(z.string().trim().min(1).max(20)).min(1),
  status: z.enum(['active', 'inactive']),
});

export const classUpdateSchema = z
  .object({
    name: z.string().trim().min(1).max(50).optional(),
    numericName: z.number().int().positive().optional(),
    sections: z.array(z.string().trim().min(1).max(20)).min(1).optional(),
    status: z.enum(['active', 'inactive']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const classStatusSchema = z.object({
  status: z.enum(['active', 'inactive']),
});

export type ClassCreateInput = z.infer<typeof classCreateSchema>;
export type ClassUpdateInput = z.infer<typeof classUpdateSchema>;
export type ClassStatusInput = z.infer<typeof classStatusSchema>;
