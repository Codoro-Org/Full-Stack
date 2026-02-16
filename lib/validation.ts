import { z } from 'zod';

/**
 * User registration validation schema
 */
export const registerSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    displayName: z.string().min(2, 'Display name must be at least 2 characters').max(50),
    age: z.number().int().min(7).max(120).optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;

/**
 * Login validation schema
 */
export const loginSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(1, 'Password is required'),
});

export type LoginInput = z.infer<typeof loginSchema>;

/**
 * Profile update validation schema
 */
export const updateProfileSchema = z.object({
    displayName: z.string().min(2).max(50).optional(),
    age: z.number().int().min(7).max(120).optional(),
    avatar: z.string().url().optional().nullable(),
    language: z.string().length(2).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

/**
 * Lesson completion validation schema
 */
export const lessonCompleteSchema = z.object({
    lessonId: z.string().uuid(),
    answers: z.array(
        z.object({
            questionId: z.string().uuid(),
            answer: z.string(),
        })
    ),
});

export type LessonCompleteInput = z.infer<typeof lessonCompleteSchema>;

/**
 * Parent-child link validation schema
 */
export const linkChildSchema = z.object({
    childEmail: z.string().email('Invalid email format'),
});

export type LinkChildInput = z.infer<typeof linkChildSchema>;
