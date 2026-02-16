import { cookies } from 'next/headers';
import { UserRole } from '@prisma/client';

const SESSION_COOKIE_NAME = 'codoro_session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export interface Session {
    userId: string;
    role: UserRole;
    email: string;
}

/**
 * Create a user session
 * Sets an HTTP-only cookie with user data
 */
export async function createSession(userId: string, role: UserRole, email: string): Promise<void> {
    const sessionData: Session = { userId, role, email };

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(sessionData), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: SESSION_MAX_AGE,
        path: '/',
    });
}

/**
 * Get the current session
 * @returns Session data or null if not authenticated
 */
export async function getSession(): Promise<Session | null> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

    if (!sessionCookie) {
        return null;
    }

    try {
        const session = JSON.parse(sessionCookie.value) as Session;
        return session;
    } catch (error) {
        console.error('Failed to parse session cookie:', error);
        return null;
    }
}

/**
 * Destroy the current session
 * Removes the session cookie
 */
export async function destroySession(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Require authentication
 * Throws error if not authenticated
 */
export async function requireAuth(): Promise<Session> {
    const session = await getSession();

    if (!session) {
        throw new Error('Unauthorized: No active session');
    }

    return session;
}

/**
 * Require specific role
 * Throws error if user doesn't have required role
 */
export async function requireRole(role: UserRole): Promise<Session> {
    const session = await requireAuth();

    if (session.role !== role && session.role !== UserRole.ADMIN) {
        throw new Error(`Unauthorized: Required role ${role}`);
    }

    return session;
}
