import type { Course, Module, Lesson } from '../types';

const API_BASE = '/api';

export const contentAPI = {
    async getCourses(): Promise<Course[]> {
        const response = await fetch(`${API_BASE}/courses`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch courses');
        }

        return response.json();
    },

    async getModulesByCourse(courseId: string): Promise<Module[]> {
        const response = await fetch(`${API_BASE}/modules/${courseId}`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch modules');
        }

        return response.json();
    },

    async getLessonsByModule(moduleId: string): Promise<Lesson[]> {
        const response = await fetch(`${API_BASE}/modules/${moduleId}/lessons`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch lessons');
        }

        return response.json();
    },

    async getLesson(lessonId: string): Promise<Lesson> {
        const response = await fetch(`${API_BASE}/lessons/${lessonId}`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch lesson');
        }

        return response.json();
    },
};
