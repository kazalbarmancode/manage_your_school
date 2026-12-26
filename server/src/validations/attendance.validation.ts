import { z } from 'zod';
import { objectIdSchema, dateSchema } from './common.validation';

export const attendanceCreateSchema = z.object({
  schoolId: objectIdSchema,
  studentId: objectIdSchema,
  classId: objectIdSchema,
  date: dateSchema,
  status: z.enum(['present', 'absent', 'late', 'leave']),
  remarks: z.string().trim().max(250).optional(),
  markedBy: objectIdSchema,
});

export const attendanceUpdateSchema = z
  .object({
    status: z.enum(['present', 'absent', 'late', 'leave']).optional(),
    remarks: z.string().trim().max(250).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const attendanceStatusSchema = z.object({
  status: z.enum(['present', 'absent', 'late', 'leave']),
});

export type AttendanceCreateInput = z.infer<typeof attendanceCreateSchema>;
export type AttendanceUpdateInput = z.infer<typeof attendanceUpdateSchema>;
export type AttendanceStatusInput = z.infer<typeof attendanceStatusSchema>;
