import { useQuery } from '@tanstack/react-query';
import { getUserQuests } from '@/app/actions/gamification';

export function useQuests() {
    const { data: quests, isLoading } = useQuery({
        queryKey: ['quests'],
        queryFn: () => getUserQuests(),
    });

    return {
        quests,
        isLoading,
    };
}
