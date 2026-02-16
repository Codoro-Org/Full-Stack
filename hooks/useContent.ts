import { useQuery } from '@tanstack/react-query';
import { contentAPI } from '@/lib/api/content';

export function useCourses() {
    return useQuery({
        queryKey: ['courses'],
        queryFn: () => contentAPI.getCourses(),
        staleTime: 1000 * 60 * 10, // 10 minutes
    });
}

export function useModules(courseId: string | null) {
    return useQuery({
        queryKey: ['modules', courseId],
        queryFn: () => contentAPI.getModulesByCourse(courseId!),
        enabled: !!courseId,
        staleTime: 1000 * 60 * 10,
    });
}

export function useLessons(moduleId: string | null) {
    return useQuery({
        queryKey: ['lessons', moduleId],
        queryFn: () => contentAPI.getLessonsByModule(moduleId!),
        enabled: !!moduleId,
        staleTime: 1000 * 60 * 5,
    });
}

export function useLesson(lessonId: string | null) {
    return useQuery({
        queryKey: ['lesson', lessonId],
        queryFn: () => contentAPI.getLesson(lessonId!),
        enabled: !!lessonId,
        staleTime: 1000 * 60 * 2, // Refresh more frequently
    });
}
