import type { ProgressSummary, LessonCompletionResult, CompleteLessonData } from '../types';

const API_BASE = '/api';

export const progressAPI = {
    async startLesson(lessonId: string): Promise<{ success: boolean; message: string }> {
        const response = await fetch(`${API_BASE}/lesson/start`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lessonId }),
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to start lesson');
        }

        return response.json();
    },

    async completeLesson(data: CompleteLessonData): Promise<LessonCompletionResult> {
        const response = await fetch(`${API_BASE}/lesson/complete`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'include',
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to complete lesson');
        }

        return response.json();
    },

    async getUserProgress(): Promise<ProgressSummary[]> {
        const response = await fetch(`${API_BASE}/progress`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch progress');
        }

        return response.json();
    },

    async getLessonProgress(): Promise<any[]> {
        const response = await fetch(`${API_BASE}/progress/lessons`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch lesson progress');
        }

        return response.json();
    },
};
