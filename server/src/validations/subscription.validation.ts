import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const subscriptionCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    plan: z.enum(['free', 'basic', 'premium', 'enterprise']),
    status: z.enum(['trial', 'active', 'expired', 'cancelled', 'suspended']),
    startDate: dateSchema,
    endDate: dateSchema,
    trialEndsAt: dateSchema.optional(),
    amount: z.number().nonnegative(),
    billingCycle: z.enum(['monthly', 'yearly']),
    autoRenew: z.boolean(),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: 'endDate must be later than startDate',
  });

export const subscriptionUpdateSchema = z
  .object({
    plan: z.enum(['free', 'basic', 'premium', 'enterprise']).optional(),
    status: z.enum(['trial', 'active', 'expired', 'cancelled', 'suspended']).optional(),
    startDate: dateSchema.optional(),
    endDate: dateSchema.optional(),
    trialEndsAt: dateSchema.optional(),
    amount: z.number().nonnegative().optional(),
    billingCycle: z.enum(['monthly', 'yearly']).optional(),
    autoRenew: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const subscriptionStatusSchema = z.object({
  status: z.enum(['trial', 'active', 'expired', 'cancelled', 'suspended']),
});

export type SubscriptionCreateInput = z.infer<typeof subscriptionCreateSchema>;
export type SubscriptionUpdateInput = z.infer<typeof subscriptionUpdateSchema>;
export type SubscriptionStatusInput = z.infer<typeof subscriptionStatusSchema>;
