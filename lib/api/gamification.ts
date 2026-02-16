import type { XPData, StreakData } from '../types';

const API_BASE = '/api';

export const gamificationAPI = {
    async getUserXP(): Promise<XPData> {
        const response = await fetch(`${API_BASE}/xp`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch XP data');
        }

        return response.json();
    },

    async getUserStreak(): Promise<StreakData> {
        const response = await fetch(`${API_BASE}/streak`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch streak data');
        }

        return response.json();
    },
};
