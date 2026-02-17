'use server';

import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/session';
import { decrypt } from '@/lib/encryption';
import { calculateScore, meetsRequiredScore } from '@/lib/game-engine/progression/scoring';
import { unlockNextLesson } from '@/lib/game-engine/progression/unlock';
import { awardXP, updateStreak } from './gamification';
import { logEvent } from '@/lib/analytics';
import { ProgressStatus, XPSource, QuestType } from '@prisma/client';
import { questHelper } from '@/lib/game-engine/progression/quest-helper';

export interface LessonStartResult {
    success: boolean;
    error?: string;
}

export interface LessonCompleteResult {
    success: boolean;
    error?: string;
    score?: number;
    passed?: boolean;
    xpAwarded?: number;
    streakInfo?: {
        currentStreak: number;
        bonusXP?: number;
    };
}

/**
 * Start a lesson
 * Marks lesson as UNLOCKED if not already
 */
export async function startLesson(lessonId: string): Promise<LessonStartResult> {
    try {
        const session = await requireAuth();

        // Check if lesson exists
        const lesson = await prisma.lesson.findUnique({
            where: { id: lessonId },
            select: { id: true, title: true },
        });

        if (!lesson) {
            return {
                success: false,
                error: 'Lesson not found',
            };
        }

        // Get or create user progress
        const progress = await prisma.userProgress.upsert({
            where: {
                userId_lessonId: {
                    userId: session.userId,
                    lessonId,
                },
            },
            create: {
                userId: session.userId,
                lessonId,
                status: ProgressStatus.UNLOCKED,
            },
            update: {
                // If already exists, just make sure it's at least UNLOCKED
                status: ProgressStatus.UNLOCKED,
            },
        });

        // Check if lesson is locked and shouldn't be accessible
        if (progress.status === ProgressStatus.LOCKED && progress.attempts === 0) {
            return {
                success: false,
                error: 'This lesson is locked. Complete previous lessons first.',
            };
        }

        // Log analytics
        await logEvent(session.userId, 'lesson_started', {
            lessonId,
            lessonTitle: lesson.title,
        });

        return { success: true };
    } catch (error) {
        console.error('Start lesson error:', error);
        return {
            success: false,
            error: 'Failed to start lesson',
        };
    }
}

/**
 * Complete a lesson
 * Validates answers, calculates score, awards XP, updates streak, unlocks next lesson
 */
export async function completeLesson(
    lessonId: string,
    answers: Array<{ questionId: string; answer: string }>
): Promise<LessonCompleteResult> {
    try {
        const session = await requireAuth();

        // Get lesson with questions
        const lesson = await prisma.lesson.findUnique({
            where: { id: lessonId },
            include: {
                questions: {
                    select: {
                        id: true,
                        correctAnswer: true,
                    },
                },
            },
        });

        if (!lesson) {
            return {
                success: false,
                error: 'Lesson not found',
            };
        }

        // Decrypt correct answers
        const correctAnswers = lesson.questions.map((q) => ({
            questionId: q.id,
            correctAnswer: decrypt(q.correctAnswer),
        }));

        // Calculate score
        const score = calculateScore(answers, correctAnswers);
        const passed = meetsRequiredScore(score, lesson.requiredScore);

        // Update user progress
        const updatedProgress = await prisma.userProgress.upsert({
            where: {
                userId_lessonId: {
                    userId: session.userId,
                    lessonId,
                },
            },
            create: {
                userId: session.userId,
                lessonId,
                status: passed ? ProgressStatus.COMPLETED : ProgressStatus.UNLOCKED,
                score,
                attempts: 1,
                completedAt: passed ? new Date() : null,
            },
            update: {
                status: passed ? ProgressStatus.COMPLETED : ProgressStatus.UNLOCKED,
                score,
                attempts: { increment: 1 },
                completedAt: passed ? new Date() : null,
            },
        });

        let xpAwarded = 0;
        let streakInfo;

        if (passed) {
            // Award XP
            const xpResult = await awardXP(lesson.xpReward, XPSource.LESSON, lessonId);
            xpAwarded = lesson.xpReward;

            // Update streak
            const streak = await updateStreak();
            streakInfo = {
                currentStreak: streak.currentStreak,
                bonusXP: streak.bonusXP,
            };

            // Assign daily quests if needed
            await questHelper.assignDailyQuests(session.userId);

            // Update quest progress
            await questHelper.updateQuestProgress(session.userId, QuestType.LESSON_COMPLETE, 1);

            // Unlock next lesson
            await unlockNextLesson(session.userId, lessonId);

            // Log analytics
            await logEvent(session.userId, 'lesson_completed', {
                lessonId,
                score,
                attempts: updatedProgress.attempts,
                xpAwarded,
                currentStreak: streak.currentStreak,
            });
        }

        return {
            success: true,
            score,
            passed,
            xpAwarded,
            streakInfo,
        };
    } catch (error) {
        console.error('Complete lesson error:', error);
        return {
            success: false,
            error: 'Failed to complete lesson',
        };
    }
}

/**
 * Get user's overall progress
 */
export async function getUserProgress() {
    const session = await requireAuth();

    const progress = await prisma.userProgress.findMany({
        where: { userId: session.userId },
        include: {
            lesson: {
                include: {
                    module: {
                        include: {
                            course: true,
                        },
                    },
                },
            },
        },
        orderBy: [
            { lesson: { module: { course: { createdAt: 'asc' } } } },
            { lesson: { module: { order: 'asc' } } },
            { lesson: { order: 'asc' } },
        ],
    });

    // Group by course
    const progressByCourse = progress.reduce((acc, p) => {
        const courseId = p.lesson.module.course.id;
        if (!acc[courseId]) {
            acc[courseId] = {
                course: p.lesson.module.course,
                modules: {},
            };
        }

        const moduleId = p.lesson.module.id;
        if (!acc[courseId].modules[moduleId]) {
            acc[courseId].modules[moduleId] = {
                module: p.lesson.module,
                lessons: [],
            };
        }

        acc[courseId].modules[moduleId].lessons.push({
            lesson: p.lesson,
            status: p.status,
            score: p.score,
            attempts: p.attempts,
            completedAt: p.completedAt,
        });

        return acc;
    }, {} as any);

    return Object.values(progressByCourse);
}

/**
 * Get flat user progress list
 */
export async function getFlatUserProgress() {
    const session = await requireAuth();

    return prisma.userProgress.findMany({
        where: { userId: session.userId },
        select: {
            id: true,
            userId: true,
            lessonId: true,
            status: true,
            score: true,
            attempts: true,
            completedAt: true,
        }
    });
}
