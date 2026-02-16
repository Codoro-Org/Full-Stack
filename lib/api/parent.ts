import type { ChildProgress, LinkChildData } from '../types';

const API_BASE = '/api';

export const parentAPI = {
    async linkChild(data: LinkChildData): Promise<{ success: boolean; message: string }> {
        const response = await fetch(`${API_BASE}/parent/link-child`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'include',
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to link child');
        }

        return response.json();
    },

    async getChildProgress(childId: string): Promise<ChildProgress> {
        const response = await fetch(`${API_BASE}/parent/child-progress?childId=${childId}`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch child progress');
        }

        return response.json();
    },

    async getLinkedChildren(): Promise<ChildProgress[]> {
        const response = await fetch(`${API_BASE}/parent/children`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch linked children');
        }

        return response.json();
    },
};
