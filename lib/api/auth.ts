import type { User, RegisterData, LoginData } from '../types';

const API_BASE = '/api';

export const authAPI = {
    async register(data: RegisterData): Promise<{ success: boolean; user?: User; error?: string }> {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'include',
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Registration failed');
        }

        return response.json();
    },

    async login(data: LoginData): Promise<{ success: boolean; user?: User; error?: string }> {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'include',
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Login failed');
        }

        return response.json();
    },

    async logout(): Promise<{ success: boolean }> {
        const response = await fetch(`${API_BASE}/auth/logout`, {
            method: 'POST',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Logout failed');
        }

        return response.json();
    },

    async getCurrentUser(): Promise<User> {
        const response = await fetch(`${API_BASE}/me`, {
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user data');
        }

        return response.json();
    },
};
