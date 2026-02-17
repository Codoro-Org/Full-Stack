'use server';

import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/session';
import { calculateLevel, getLevelProgress } from '@/lib/game-engine/progression/level';
import { logEvent } from '@/lib/analytics';
import { XPSource, QuestType } from '@prisma/client';
import { questHelper } from '@/lib/game-engine/progression/quest-helper';

export interface XPInfo {
    totalXP: number;
    currentLevel: number;
    nextLevel: number;
    xpInCurrentLevel: number;
    xpRequiredForNext: number;
    progressPercentage: number;
}

/**
 * Award XP to a user
 */
export async function awardXP(
    amount: number,
    source: XPSource,
    referenceId?: string
): Promise<{ totalXP: number; leveledUp: boolean; newLevel: number }> {
    const session = await requireAuth();

    // Get current total XP
    const currentXPLogs = await prisma.xPLog.findMany({
        where: { userId: session.userId },
        select: { amount: true },
    });

    const currentTotalXP = currentXPLogs.reduce((sum: number, log: { amount: number }) => sum + log.amount, 0);
    const currentLevel = calculateLevel(currentTotalXP);

    // Create XP log entry
    await prisma.xPLog.create({
        data: {
            userId: session.userId,
            amount,
            source,
            referenceId,
        },
    });

    const newTotalXP = currentTotalXP + amount;
    const newLevel = calculateLevel(newTotalXP);
    const leveledUp = newLevel > currentLevel;

    // Update quest progress for XP
    await questHelper.updateQuestProgress(session.userId, QuestType.XP_EARNED, amount);

    // Log analytics event
    await logEvent(session.userId, 'xp_awarded', {
        amount,
        source,
        referenceId,
        totalXP: newTotalXP,
        level: newLevel,
        leveledUp,
    });

    // Update Leaderboard
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 (Sun) - 6 (Sat)
    // Calculate Monday of current week (assuming week starts Monday)
    const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    monday.setHours(0, 0, 0, 0);

    await prisma.leaderboard.upsert({
        where: {
            userId_weekStart: {
                userId: session.userId,
                weekStart: monday,
            },
        },
        create: {
            userId: session.userId,
            weekStart: monday,
            xp: amount,
            league: 'BRONZE', // Default league
        },
        update: {
            xp: { increment: amount },
        },
    });

    return {
        totalXP: newTotalXP,
        leveledUp,
        newLevel,
    };
}

/**
 * Get user's total XP and level information
 */
export async function getUserXP(): Promise<XPInfo> {
    const session = await requireAuth();

    // Sum all XP logs
    const xpLogs = await prisma.xPLog.findMany({
        where: { userId: session.userId },
        select: { amount: true },
    });

    const totalXP = xpLogs.reduce((sum: number, log: { amount: number }) => sum + log.amount, 0);
    const progress = getLevelProgress(totalXP);

    return {
        totalXP,
        ...progress,
    };
}

/**
 * Update user's streak
 * Call this whenever user completes a lesson
 */
export async function updateStreak(): Promise<{
    currentStreak: number;
    longestStreak: number;
    streakUpdated: boolean;
    bonusXP?: number;
}> {
    const session = await requireAuth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get or create streak record
    let streak = await prisma.streak.findUnique({
        where: { userId: session.userId },
    });

    if (!streak) {
        // First time - create streak
        streak = await prisma.streak.create({
            data: {
                userId: session.userId,
                currentStreak: 1,
                longestStreak: 1,
                lastActiveDate: today,
            },
        });

        await logEvent(session.userId, 'streak_updated', {
            currentStreak: 1,
            longestStreak: 1,
            isNew: true,
        });

        return {
            currentStreak: 1,
            longestStreak: 1,
            streakUpdated: true,
        };
    }

    const lastActive = streak.lastActiveDate ? new Date(streak.lastActiveDate) : null;

    if (!lastActive) {
        // No last active date - reset streak
        await prisma.streak.update({
            where: { userId: session.userId },
            data: {
                currentStreak: 1,
                lastActiveDate: today,
            },
        });

        return {
            currentStreak: 1,
            longestStreak: streak.longestStreak,
            streakUpdated: true,
        };
    }

    lastActive.setHours(0, 0, 0, 0);
    const daysDifference = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

    if (daysDifference === 0) {
        // Same day - no update needed
        return {
            currentStreak: streak.currentStreak,
            longestStreak: streak.longestStreak,
            streakUpdated: false,
        };
    } else if (daysDifference === 1) {
        // Consecutive day - increment streak
        const newStreak = streak.currentStreak + 1;
        const newLongest = Math.max(newStreak, streak.longestStreak);

        await prisma.streak.update({
            where: { userId: session.userId },
            data: {
                currentStreak: newStreak,
                longestStreak: newLongest,
                lastActiveDate: today,
            },
        });

        // Award bonus XP for maintaining streak
        let bonusXP;
        if (newStreak % 7 === 0) {
            // Every 7 days, award bonus XP
            bonusXP = 50;
            await awardXP(bonusXP, XPSource.STREAK);
        }

        // Update quest progress for Streak
        await questHelper.updateQuestProgress(session.userId, QuestType.STREAK_TARGET, newStreak);

        await logEvent(session.userId, 'streak_updated', {
            currentStreak: newStreak,
            longestStreak: newLongest,
            bonusXP,
        });

        return {
            currentStreak: newStreak,
            longestStreak: newLongest,
            streakUpdated: true,
            bonusXP,
        };
    } else {
        // Streak broken - reset to 1
        await prisma.streak.update({
            where: { userId: session.userId },
            data: {
                currentStreak: 1,
                lastActiveDate: today,
            },
        });

        await logEvent(session.userId, 'streak_updated', {
            currentStreak: 1,
            longestStreak: streak.longestStreak,
            streakBroken: true,
        });

        return {
            currentStreak: 1,
            longestStreak: streak.longestStreak,
            streakUpdated: true,
        };
    }
}

/**
 * Get user's current streak
 */
export async function getUserStreak(): Promise<{
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: Date | null;
}> {
    const session = await requireAuth();

    const streak = await prisma.streak.findUnique({
        where: { userId: session.userId },
    });

    if (!streak) {
        return {
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: null,
        };
    }

    return {
        currentStreak: streak.currentStreak,
        longestStreak: streak.longestStreak,
        lastActiveDate: streak.lastActiveDate,
    };
}

/**
 * Get user's active quests for today
 */
export async function getUserQuests() {
    const session = await requireAuth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Ensure quests are assigned
    await questHelper.assignDailyQuests(session.userId);

    const userQuests = await prisma.userQuest.findMany({
        where: {
            userId: session.userId,
            assignedAt: {
                gte: today,
            },
        },
        include: {
            quest: true,
        },
    });

    return userQuests;
}

/**
 * Get leaderboard for the current week
 */
export async function getLeaderboard() {
    const session = await requireAuth();
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    monday.setHours(0, 0, 0, 0);

    // Get user's current league entry to know which league to fetch
    const userEntry = await prisma.leaderboard.findUnique({
        where: {
            userId_weekStart: {
                userId: session.userId,
                weekStart: monday,
            },
        },
    });

    const currentLeague = userEntry?.league || 'BRONZE';

    // Fetch top 50 in this league
    const leaderboard = await prisma.leaderboard.findMany({
        where: {
            weekStart: monday,
            league: currentLeague,
        },
        include: {
            user: {
                select: {
                    id: true,
                    email: true, // In real app, avoid sending email. Use displayName from profile.
                    profile: {
                        select: {
                            displayName: true,
                            avatar: true,
                        },
                    },
                },
            },
        },
        orderBy: {
            xp: 'desc',
        },
        take: 50,
    });

    return {
        league: currentLeague,
        entries: leaderboard,
        userRank: leaderboard.findIndex((e: { userId: string }) => e.userId === session.userId) + 1,
    };
}
