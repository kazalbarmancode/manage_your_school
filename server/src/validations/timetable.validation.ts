import { z } from 'zod';
import { objectIdSchema } from './common.validation';

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const parseTime = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export const timetablePeriodSchema = z
  .object({
    subjectId: objectIdSchema,
    teacherId: objectIdSchema,
    startTime: z.string().regex(timeRegex),
    endTime: z.string().regex(timeRegex),
    roomNumber: z.string().trim().min(1).max(30),
  })
  .refine((data) => parseTime(data.endTime) > parseTime(data.startTime), {
    message: 'endTime must be later than startTime',
  });

export const timetableCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    classId: objectIdSchema,
    section: z.string().trim().min(1).max(20),
    dayOfWeek: z.enum([
      'Saturday',
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
    ]),
    periods: z.array(timetablePeriodSchema).min(1),
  })
  .refine((data) => {
    const sorted = [...data.periods].sort(
      (a, b) => parseTime(a.startTime) - parseTime(b.startTime)
    );
    for (let i = 0; i < sorted.length - 1; i++) {
      if (parseTime(sorted[i].endTime) > parseTime(sorted[i + 1].startTime)) {
        return false;
      }
    }
    return true;
  }, {
    message: 'Periods must not overlap',
  });

export const timetableUpdateSchema = z
  .object({
    section: z.string().trim().min(1).max(20).optional(),
    dayOfWeek: z.enum([
      'Saturday',
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
    ]).optional(),
    periods: z.array(timetablePeriodSchema).min(1).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })
  .refine((data) => {
    if (!data.periods) return true;
    const sorted = [...data.periods].sort(
      (a, b) => parseTime(a.startTime) - parseTime(b.startTime)
    );
    for (let i = 0; i < sorted.length - 1; i++) {
      if (parseTime(sorted[i].endTime) > parseTime(sorted[i + 1].startTime)) {
        return false;
      }
    }
    return true;
  }, {
    message: 'Periods must not overlap',
  });

export type TimetablePeriodInput = z.infer<typeof timetablePeriodSchema>;
export type TimetableCreateInput = z.infer<typeof timetableCreateSchema>;
export type TimetableUpdateInput = z.infer<typeof timetableUpdateSchema>;
