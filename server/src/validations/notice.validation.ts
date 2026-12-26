import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const noticeCreateSchema = z.object({
  schoolId: objectIdSchema,
  title: z.string().trim().min(2).max(150),
  content: z.string().trim().min(1).max(5000),
  category: z.string().trim().min(2).max(50),
  targetRoles: z.array(
    z.enum(['school_admin', 'teacher', 'student', 'parent', 'accountant', 'staff'])
  ).min(1),
  status: z.enum(['draft', 'published', 'archived']),
  publishedAt: dateSchema.optional(),
  expiresAt: dateSchema.optional(),
  createdBy: objectIdSchema,
});

export const noticeUpdateSchema = z
  .object({
    title: z.string().trim().min(2).max(150).optional(),
    content: z.string().trim().min(1).max(5000).optional(),
    category: z.string().trim().min(2).max(50).optional(),
    targetRoles: z.array(
      z.enum(['school_admin', 'teacher', 'student', 'parent', 'accountant', 'staff'])
    ).min(1).optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
    publishedAt: dateSchema.optional(),
    expiresAt: dateSchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const noticeStatusSchema = z.object({
  status: z.enum(['draft', 'published', 'archived']),
});

export type NoticeCreateInput = z.infer<typeof noticeCreateSchema>;
export type NoticeUpdateInput = z.infer<typeof noticeUpdateSchema>;
export type NoticeStatusInput = z.infer<typeof noticeStatusSchema>;
