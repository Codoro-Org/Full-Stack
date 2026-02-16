import { useQuery } from '@tanstack/react-query';
import { progressAPI } from '@/lib/api/progress';

export function useProgress() {
    return useQuery({
        queryKey: ['progress'],
        queryFn: () => progressAPI.getUserProgress(),
        staleTime: 1000 * 60 * 5,
    });
}

export function useLessonProgress() {
    return useQuery({
        queryKey: ['lessonProgress'],
        queryFn: () => progressAPI.getLessonProgress(),
        staleTime: 1000 * 60 * 5,
    });
}
