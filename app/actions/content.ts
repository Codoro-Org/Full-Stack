'use server';

import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/session';
import { decrypt } from '@/lib/encryption';

/**
 * Get all published courses
 */
export async function getCourses() {
    const courses = await prisma.course.findMany({
        where: { isPublished: true },
        select: {
            id: true,
            title: true,
            description: true,
            language: true,
            _count: {
                select: { modules: true },
            },
        },
        orderBy: { createdAt: 'asc' },
    });

    return courses;
}

/**
 * Get modules for a specific course
 */
export async function getModulesByCourse(courseId: string) {
    await requireAuth(); // Ensure user is authenticated

    const modules = await prisma.module.findMany({
        where: { courseId },
        select: {
            id: true,
            title: true,
            description: true,
            order: true,
            _count: {
                select: { lessons: true },
            },
        },
        orderBy: { order: 'asc' },
    });

    return modules;
}

/**
 * Get lessons for a specific module
 */
export async function getLessonsByModule(moduleId: string) {
    const session = await requireAuth();

    const lessons = await prisma.lesson.findMany({
        where: { moduleId },
        select: {
            id: true,
            title: true,
            description: true,
            order: true,
            xpReward: true,
            _count: {
                select: { questions: true },
            },
            progress: {
                where: { userId: session.userId },
                select: {
                    status: true,
                    score: true,
                    completedAt: true,
                },
            },
        },
        orderBy: { order: 'asc' },
    });

    return lessons.map((lesson) => ({
        ...lesson,
        userProgress: lesson.progress[0] || null,
        progress: undefined,
    }));
}

/**
 * Get a specific lesson with questions
 * Does NOT include correct answers (they are decrypted only on completion)
 */
export async function getLesson(lessonId: string) {
    const session = await requireAuth();

    const lesson = await prisma.lesson.findUnique({
        where: { id: lessonId },
        include: {
            questions: {
                select: {
                    id: true,
                    type: true,
                    content: true,
                    order: true,
                    // Do NOT include correctAnswer here - only on completion
                },
                orderBy: { order: 'asc' },
            },
            progress: {
                where: { userId: session.userId },
                select: {
                    status: true,
                    score: true,
                    attempts: true,
                    completedAt: true,
                },
            },
            module: {
                select: {
                    id: true,
                    title: true,
                    courseId: true,
                },
            },
        },
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    // Parse question content
    const questions = lesson.questions.map((q) => ({
        ...q,
        content: JSON.parse(q.content),
    }));

    return {
        ...lesson,
        questions,
        userProgress: lesson.progress[0] || null,
        progress: undefined,
    };
}
