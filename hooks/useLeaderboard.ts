import { useQuery } from '@tanstack/react-query';
import { getLeaderboard } from '@/app/actions/gamification';

export function useLeaderboard() {
    const { data: leaderboard, isLoading } = useQuery({
        queryKey: ['leaderboard'],
        queryFn: () => getLeaderboard(),
    });

    return {
        leaderboard,
        isLoading,
    };
}
