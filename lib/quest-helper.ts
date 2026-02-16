import { prisma } from '@/lib/prisma';
import { QuestType } from '@prisma/client';

export const questHelper = {
    // Assign 3 random quests to user for today if they don't have any
    async assignDailyQuests(userId: string) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check existing quests for today
        const existing = await prisma.userQuest.count({
            where: {
                userId,
                assignedAt: {
                    gte: today,
                },
            },
        });

        if (existing > 0) return;

        // Get 3 random active quests
        // Since Prisma doesn't support random() natively easily, we'll fetch all and pick random in JS
        // For MVP with small number of quests, this is fine.
        const allQuests = await prisma.quest.findMany({
            where: { isActive: true },
        });

        if (allQuests.length === 0) return;

        // Shuffle and pick 3
        const shuffled = allQuests.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 3);

        await prisma.$transaction(
            selected.map((quest) =>
                prisma.userQuest.create({
                    data: {
                        userId,
                        questId: quest.id,
                        assignedAt: new Date(), // Now
                    },
                })
            )
        );
    },

    // Update progress for a specific quest type
    async updateQuestProgress(userId: string, type: QuestType, amount: number = 1) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Find active uncompleted user quests of this type for today
        const userQuests = await prisma.userQuest.findMany({
            where: {
                userId,
                isCompleted: false,
                quest: {
                    type: type,
                },
                assignedAt: {
                    gte: today,
                },
            },
            include: {
                quest: true,
            },
        });

        for (const userQuest of userQuests) {
            let newProgress = userQuest.progress + amount;

            // For Streak, the "amount" passed effectively IS the value (e.g. current streak 3)
            // But usually we just increment progress for "complete 3 lessons".
            // If type is STREAK_TARGET, we might treat 'amount' as the current absolute value.
            if (type === QuestType.STREAK_TARGET) {
                // For streak, target is usually "Reach 3 day streak". Input amount is current streak.
                // Progress is current streak.
                newProgress = amount;
            }

            const isCompleted = newProgress >= userQuest.quest.target;

            if (isCompleted) {
                // Complete quest and award coins
                await prisma.$transaction([
                    prisma.userQuest.update({
                        where: { id: userQuest.id },
                        data: {
                            progress: newProgress,
                            isCompleted: true,
                        },
                    }),
                    prisma.userCurrency.upsert({
                        where: { userId },
                        update: { balance: { increment: userQuest.quest.reward } },
                        create: { userId, balance: userQuest.quest.reward },
                    }),
                ]);
            } else {
                // Just update progress
                await prisma.userQuest.update({
                    where: { id: userQuest.id },
                    data: {
                        progress: newProgress,
                    },
                });
            }
        }
    }
};
