import { useQuery } from '@tanstack/react-query';
import { gamificationAPI } from '@/lib/api/gamification';

export function useGamification() {
    const xpQuery = useQuery({
        queryKey: ['xp'],
        queryFn: () => gamificationAPI.getUserXP(),
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    const streakQuery = useQuery({
        queryKey: ['streak'],
        queryFn: () => gamificationAPI.getUserStreak(),
        staleTime: 1000 * 60 * 5,
    });

    return {
        xpData: xpQuery.data,
        streakData: streakQuery.data,
        isLoadingXP: xpQuery.isLoading,
        isLoadingStreak: streakQuery.isLoading,
        refetchXP: xpQuery.refetch,
        refetchStreak: streakQuery.refetch,
    };
}
