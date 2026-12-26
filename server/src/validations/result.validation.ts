import { z } from 'zod';
import { objectIdSchema, academicYearSchema } from './common.validation';

export const subjectResultSchema = z
  .object({
    subjectId: objectIdSchema,
    subjectName: z.string().trim().min(1).max(100),
    totalMarks: z.number().positive(),
    obtainedMarks: z.number().nonnegative(),
    grade: z.string().trim().min(1).max(5),
    gradePoint: z.number().min(0).max(5),
  })
  .refine((data) => data.obtainedMarks <= data.totalMarks, {
    message: 'obtainedMarks must be less than or equal to totalMarks',
  });

export const resultCreateSchema = z
  .object({
    schoolId: objectIdSchema,
    examId: objectIdSchema,
    studentId: objectIdSchema,
    classId: objectIdSchema,
    academicYear: academicYearSchema,
    subjects: z.array(subjectResultSchema).min(1),
    totalMarks: z.number().positive(),
    obtainedMarks: z.number().nonnegative(),
    gpa: z.number().min(0).max(5),
    overallGrade: z.string().trim().min(1).max(5),
    position: z.number().int().positive().optional(),
  })
  .refine((data) => data.obtainedMarks <= data.totalMarks, {
    message: 'obtainedMarks must be less than or equal to totalMarks',
  });

export const resultUpdateSchema = z
  .object({
    subjects: z.array(subjectResultSchema).min(1).optional(),
    totalMarks: z.number().positive().optional(),
    obtainedMarks: z.number().nonnegative().optional(),
    gpa: z.number().min(0).max(5).optional(),
    overallGrade: z.string().trim().min(1).max(5).optional(),
    position: z.number().int().positive().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export type SubjectResultInput = z.infer<typeof subjectResultSchema>;
export type ResultCreateInput = z.infer<typeof resultCreateSchema>;
export type ResultUpdateInput = z.infer<typeof resultUpdateSchema>;
