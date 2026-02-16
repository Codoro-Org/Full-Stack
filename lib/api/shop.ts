import { ShopItem, UserInventory } from '@prisma/client';

// Helper for calling server actions
async function handleServerAction<T>(action: Promise<{ success: boolean; data?: T; error?: string }>) {
    const result = await action;
    if (!result.success) {
        throw new Error(result.error);
    }
    return result.data as T;
}

// We can import server actions directly in client components in Next.js,
// but wrapping them in an API-like structure keeps our pattern consistent if we switch to REST later.
// For now, let's just use server actions directly in the hooks or components, 
// OR define a client-side wrapper if we want to add extra logging/error handling.
// Given the existing pattern in `lib/api/`, let's create a client wrapper.

import { getShopItems, getUserBalance, getUserInventory, purchaseItem } from '@/app/actions/shop';

export const shopAPI = {
    getItems: async () => {
        const res = await getShopItems();
        if (!res.success) throw new Error(res.error);
        return res.data!;
    },

    getBalance: async (userId: string) => { // Server action handles logic, but we might pass userId from context
        // Note: Server actions usually get userId from session. 
        // For this MVP, we are passing userId to the server action or assuming session.
        // The server action `getUserBalance` takes `userId`.
        const res = await getUserBalance(userId);
        if (!res.success) throw new Error(res.error);
        return res.data!;
    },

    getInventory: async (userId: string) => {
        const res = await getUserInventory(userId);
        if (!res.success) throw new Error(res.error);
        return res.data!;
    },

    purchase: async (userId: string, itemId: string) => {
        const res = await purchaseItem(userId, itemId);
        if (!res.success) throw new Error(res.error);
        return res;
    }
};
