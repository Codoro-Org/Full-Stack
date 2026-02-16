import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { shopAPI } from '@/lib/api/shop';
import { useAuth } from './useAuth'; // Assuming we have this

export function useShop() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const itemsQuery = useQuery({
        queryKey: ['shopItems'],
        queryFn: () => shopAPI.getItems(),
    });

    const balanceQuery = useQuery({
        queryKey: ['userBalance', user?.id],
        queryFn: () => shopAPI.getBalance(user!.id),
        enabled: !!user,
    });

    const inventoryQuery = useQuery({
        queryKey: ['userInventory', user?.id],
        queryFn: () => shopAPI.getInventory(user!.id),
        enabled: !!user,
    });

    const purchaseMutation = useMutation({
        mutationFn: ({ itemId }: { itemId: string }) => shopAPI.purchase(user!.id, itemId),
        onSuccess: () => {
            // Invalidate relevant queries to refresh data
            queryClient.invalidateQueries({ queryKey: ['userBalance'] });
            queryClient.invalidateQueries({ queryKey: ['userInventory'] });
            queryClient.invalidateQueries({ queryKey: ['shopItems'] }); // In case stock changes (not implemented yet)
        },
    });

    return {
        items: itemsQuery.data,
        isLoadingItems: itemsQuery.isLoading,
        balance: balanceQuery.data,
        isLoadingBalance: balanceQuery.isLoading,
        inventory: inventoryQuery.data,
        isLoadingInventory: inventoryQuery.isLoading,
        purchase: purchaseMutation.mutate,
        isPurchasing: purchaseMutation.isPending,
    };
}
