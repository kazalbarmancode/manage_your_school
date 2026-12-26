import { z } from 'zod';

export const schoolCreateSchema = z.object({
  name: z.string().trim().min(2).max(150),
  slug: z.string().trim().toLowerCase().min(2).max(100).regex(/^[a-z0-9-]+$/),
  email: z.string().email(),
  phone: z.string().trim().min(10).max(15).optional(),
  address: z.string().trim().max(250).optional(),
  logo: z.string().url().optional(),
  status: z.enum(['active', 'inactive', 'suspended']),
  subscriptionPlan: z.enum(['free', 'basic', 'premium']),
});

export const schoolUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(150).optional(),
    slug: z.string().trim().toLowerCase().min(2).max(100).regex(/^[a-z0-9-]+$/).optional(),
    email: z.string().email().optional(),
    phone: z.string().trim().min(10).max(15).optional(),
    address: z.string().trim().max(250).optional(),
    logo: z.string().url().optional(),
    status: z.enum(['active', 'inactive', 'suspended']).optional(),
    subscriptionPlan: z.enum(['free', 'basic', 'premium']).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const schoolStatusSchema = z.object({
  status: z.enum(['active', 'inactive', 'suspended']),
});

export type SchoolCreateInput = z.infer<typeof schoolCreateSchema>;
export type SchoolUpdateInput = z.infer<typeof schoolUpdateSchema>;
export type SchoolStatusInput = z.infer<typeof schoolStatusSchema>;
