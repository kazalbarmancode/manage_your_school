import { z } from 'zod';
import { objectIdSchema } from './common.validation';

const currentYear = new Date().getFullYear();

export const schoolSettingsCreateSchema = z.object({
  schoolId: objectIdSchema,
  schoolName: z.string().trim().min(2).max(150),
  schoolEmail: z.string().email(),
  schoolPhone: z.string().trim().min(10).max(15),
  address: z.string().trim().min(2).max(250),
  logo: z.string().url().optional(),
  website: z.string().url().optional(),
  principalName: z.string().trim().min(2).max(100),
  establishedYear: z.number().int().min(1800).max(currentYear),
  currency: z.string().trim().length(3),
  timezone: z.string().trim().min(3).max(50),
});

export const schoolSettingsUpdateSchema = z
  .object({
    schoolName: z.string().trim().min(2).max(150).optional(),
    schoolEmail: z.string().email().optional(),
    schoolPhone: z.string().trim().min(10).max(15).optional(),
    address: z.string().trim().min(2).max(250).optional(),
    logo: z.string().url().optional(),
    website: z.string().url().optional(),
    principalName: z.string().trim().min(2).max(100).optional(),
    establishedYear: z.number().int().min(1800).max(currentYear).optional(),
    currency: z.string().trim().length(3).optional(),
    timezone: z.string().trim().min(3).max(50).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type SchoolSettingsCreateInput = z.infer<typeof schoolSettingsCreateSchema>;
export type SchoolSettingsUpdateInput = z.infer<typeof schoolSettingsUpdateSchema>;
