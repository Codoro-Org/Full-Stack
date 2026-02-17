import { prisma } from '@/lib/prisma';
import { ProgressStatus } from '@prisma/client';

/**
 * Unlock the next lesson in sequence after completing current lesson
 * @param userId - User ID
 * @param completedLessonId - ID of the just-completed lesson
 */
export async function unlockNextLesson(
    userId: string,
    completedLessonId: string
): Promise<void> {
    // Get the completed lesson with module info
    const completedLesson = await prisma.lesson.findUnique({
        where: { id: completedLessonId },
        select: {
            moduleId: true,
            order: true,
        },
    });

    if (!completedLesson) {
        throw new Error('Completed lesson not found');
    }

    // Find the next lesson in the same module
    const nextLesson = await prisma.lesson.findFirst({
        where: {
            moduleId: completedLesson.moduleId,
            order: completedLesson.order + 1,
        },
        select: {
            id: true,
        },
    });

    if (!nextLesson) {
        // No next lesson in this module, try to unlock first lesson of next module
        const currentModule = await prisma.module.findUnique({
            where: { id: completedLesson.moduleId },
            select: {
                courseId: true,
                order: true,
            },
        });

        if (!currentModule) return;

        const nextModule = await prisma.module.findFirst({
            where: {
                courseId: currentModule.courseId,
                order: currentModule.order + 1,
            },
            select: {
                id: true,
            },
        });

        if (!nextModule) {
            // Course completed, no more lessons
            return;
        }

        // Find first lesson in next module
        const firstLessonInNextModule = await prisma.lesson.findFirst({
            where: {
                moduleId: nextModule.id,
                order: 1,
            },
            select: {
                id: true,
            },
        });

        if (!firstLessonInNextModule) return;

        // Unlock first lesson of next module
        await prisma.userProgress.upsert({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId: firstLessonInNextModule.id,
                },
            },
            create: {
                userId,
                lessonId: firstLessonInNextModule.id,
                status: ProgressStatus.UNLOCKED,
            },
            update: {
                status: ProgressStatus.UNLOCKED,
            },
        });

        return;
    }

    // Unlock the next lesson in current module
    await prisma.userProgress.upsert({
        where: {
            userId_lessonId: {
                userId,
                lessonId: nextLesson.id,
            },
        },
        create: {
            userId,
            lessonId: nextLesson.id,
            status: ProgressStatus.UNLOCKED,
        },
        update: {
            status: ProgressStatus.UNLOCKED,
        },
    });
}

/**
 * Initialize user progress for the first lesson of a course
 * Call this when user enrolls in a course
 */
export async function initializeCourseProgress(
    userId: string,
    courseId: string
): Promise<void> {
    // Find first module in course
    const firstModule = await prisma.module.findFirst({
        where: {
            courseId,
            order: 1,
        },
        select: {
            id: true,
        },
    });

    if (!firstModule) {
        throw new Error('Course has no modules');
    }

    // Find first lesson in first module
    const firstLesson = await prisma.lesson.findFirst({
        where: {
            moduleId: firstModule.id,
            order: 1,
        },
        select: {
            id: true,
        },
    });

    if (!firstLesson) {
        throw new Error('First module has no lessons');
    }

    // Create unlocked progress for first lesson
    await prisma.userProgress.upsert({
        where: {
            userId_lessonId: {
                userId,
                lessonId: firstLesson.id,
            },
        },
        create: {
            userId,
            lessonId: firstLesson.id,
            status: ProgressStatus.UNLOCKED,
        },
        update: {
            status: ProgressStatus.UNLOCKED,
        },
    });
}
