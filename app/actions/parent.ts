'use server';

import { prisma } from '@/lib/prisma';
import { requireRole, getSession } from '@/lib/session';
import { decrypt } from '@/lib/encryption';
import { UserRole } from '@prisma/client';

export interface LinkChildResult {
    success: boolean;
    error?: string;
}

/**
 * Link a child account to a parent account
 */
export async function linkChild(childEmail: string): Promise<LinkChildResult> {
    try {
        const session = await requireRole(UserRole.PARENT);

        // Find child by email
        const allUsers = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                role: true,
            },
        });

        let childUser = null;
        for (const user of allUsers) {
            try {
                const decryptedEmail = decrypt(user.email);
                if (decryptedEmail.toLowerCase() === childEmail.toLowerCase()) {
                    childUser = user;
                    break;
                }
            } catch {
                continue;
            }
        }

        if (!childUser) {
            return {
                success: false,
                error: 'Child account not found',
            };
        }

        if (childUser.role !== UserRole.STUDENT) {
            return {
                success: false,
                error: 'Can only link student accounts',
            };
        }

        if (childUser.id === session.userId) {
            return {
                success: false,
                error: 'Cannot link to yourself',
            };
        }

        // Check if link already exists
        const existingLink = await prisma.parentChildRelation.findUnique({
            where: {
                parentId_childId: {
                    parentId: session.userId,
                    childId: childUser.id,
                },
            },
        });

        if (existingLink) {
            return {
                success: false,
                error: 'Child already linked to your account',
            };
        }

        // Create the link
        await prisma.parentChildRelation.create({
            data: {
                parentId: session.userId,
                childId: childUser.id,
            },
        });

        return { success: true };
    } catch (error) {
        console.error('Link child error:', error);
        return {
            success: false,
            error: 'Failed to link child account',
        };
    }
}

/**
 * Get progress for a specific child
 */
export async function getChildProgress(childId: string) {
    const session = await requireRole(UserRole.PARENT);

    // Verify parent-child relationship
    const relation = await prisma.parentChildRelation.findUnique({
        where: {
            parentId_childId: {
                parentId: session.userId,
                childId,
            },
        },
    });

    if (!relation) {
        throw new Error('Child not linked to your account');
    }

    // Get child's profile
    const child = await prisma.user.findUnique({
        where: { id: childId },
        include: {
            profile: true,
            streak: true,
        },
    });

    if (!child) {
        throw new Error('Child not found');
    }

    // Get child's XP
    const xpLogs = await prisma.xPLog.findMany({
        where: { userId: childId },
        select: { amount: true },
    });

    const totalXP = xpLogs.reduce((sum: number, log: { amount: number }) => sum + log.amount, 0);

    // Get child's progress
    const progress = await prisma.userProgress.findMany({
        where: { userId: childId },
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

    const completedLessons = progress.filter((p: any) => p.status === 'COMPLETED').length;

    return {
        child: {
            id: child.id,
            displayName: child.profile?.displayName || 'Unknown',
            age: child.profile?.age,
        },
        stats: {
            totalXP,
            completedLessons,
            currentStreak: child.streak?.currentStreak || 0,
            longestStreak: child.streak?.longestStreak || 0,
        },
        progress,
    };
}

/**
 * Get all linked children with their progress for current parent
 */
export async function getLinkedChildren() {
    const session = await requireRole(UserRole.PARENT);

    const relations = await prisma.parentChildRelation.findMany({
        where: { parentId: session.userId },
        include: {
            child: {
                include: {
                    profile: true,
                    streak: true,
                    progress: {
                        where: { status: 'COMPLETED' },
                        orderBy: { updatedAt: 'desc' },
                        take: 5,
                    }
                },
            },
        },
    });

    // For each child, fetch full stats
    const childrenWithProgress = await Promise.all(relations.map(async (r: any) => {
        const childId = r.child.id;

        // Get child's XP
        const xpLogs = await prisma.xPLog.findMany({
            where: { userId: childId },
            select: { amount: true },
        });

        const totalXP = xpLogs.reduce((sum: number, log: { amount: number }) => sum + log.amount, 0);

        // Calculate level (assuming 1 level per 100 XP for simple calc if no helper)
        const level = Math.floor(totalXP / 100) + 1;

        // Count completed lessons
        const completedLessonsCount = await prisma.userProgress.count({
            where: {
                userId: childId,
                status: 'COMPLETED',
            },
        });

        return {
            child: {
                id: r.child.id,
                email: decrypt(r.child.email),
                role: r.child.role,
                profile: {
                    id: r.child.profile?.id,
                    displayName: r.child.profile?.displayName || 'Unknown',
                    age: r.child.profile?.age,
                    avatar: r.child.profile?.avatar,
                    language: r.child.profile?.language || 'tr',
                }
            },
            totalXP,
            level,
            currentStreak: r.child.streak?.currentStreak || 0,
            completedLessons: completedLessonsCount,
            recentActivity: r.child.progress,
            linkedAt: r.createdAt,
        };
    }));

    return childrenWithProgress;
}

