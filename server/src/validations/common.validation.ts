import { z } from 'zod';

export const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const searchSchema = z.object({
  search: z.string().trim().max(100).optional(),
});

export const dateSchema = z.string().refine((val) => !isNaN(new Date(val).getTime()), {
  message: 'Invalid date string',
});

export const academicYearSchema = z.string().regex(/^\d{4}$/);
