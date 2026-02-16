'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getShopItems() {
    try {
        const items = await prisma.shopItem.findMany({
            where: { isActive: true },
            orderBy: { cost: 'asc' },
        });
        return { success: true, data: items };
    } catch (error) {
        console.error('Error fetching shop items:', error);
        return { success: false, error: 'Failed to fetch shop items' };
    }
}

export async function getUserBalance(userId: string) {
    try {
        const currency = await prisma.userCurrency.findUnique({
            where: { userId },
        });
        return { success: true, data: currency?.balance || 0 };
    } catch (error) {
        console.error('Error fetching user balance:', error);
        return { success: false, error: 'Failed to fetch balance' };
    }
}

export async function getUserInventory(userId: string) {
    try {
        const inventory = await prisma.userInventory.findMany({
            where: { userId },
            include: { item: true },
        });
        return { success: true, data: inventory };
    } catch (error) {
        console.error('Error fetching user inventory:', error);
        return { success: false, error: 'Failed to fetch inventory' };
    }
}

export async function purchaseItem(userId: string, itemId: string) {
    try {
        // 1. Get item details
        const item = await prisma.shopItem.findUnique({
            where: { id: itemId },
        });

        if (!item) {
            return { success: false, error: 'Item not found' };
        }

        // 2. Check if user already owns it (unless it's a consumable like streak freeze - logic for consumables can be added later)
        // For MVP, allow multiple purchases or restrict based on type? Let's restrict unique items like Avatar/Theme.
        const existingItem = await prisma.userInventory.findUnique({
            where: {
                userId_itemId: {
                    userId,
                    itemId,
                },
            },
        });

        if (existingItem && item.type !== 'POWERUP') {
            return { success: false, error: 'You already own this item' };
        }

        // 3. Get user balance
        const userCurrency = await prisma.userCurrency.findUnique({
            where: { userId },
        });

        const currentBalance = userCurrency?.balance || 0;

        // 4. Check funds
        if (currentBalance < item.cost) {
            return { success: false, error: 'Insufficient funds' };
        }

        // 5. Transaction: Deduct balance & Add to inventory
        // Use transaction to ensure atomicity
        await prisma.$transaction([
            prisma.userCurrency.upsert({
                where: { userId },
                update: { balance: { decrement: item.cost } },
                create: { userId, balance: -item.cost }, // Should technically not happen if check passed
            }),
            prisma.userInventory.create({
                data: {
                    userId,
                    itemId,
                },
            }),
        ]);

        revalidatePath('/dukkan');
        revalidatePath('/dashboard');

        return { success: true, message: 'Item purchased successfully', data: { newBalance: currentBalance - item.cost } };

    } catch (error) {
        console.error('Purchase error:', error);
        return { success: false, error: 'Purchase failed' };
    }
}
