'use server';

import { prisma } from '@/lib/prisma';
import { encrypt, decrypt } from '@/lib/encryption';
import { hashPassword, verifyPassword } from '@/lib/password';
import { createSession, destroySession } from '@/lib/session';
import { registerSchema, loginSchema } from '@/lib/validation';
import { logEvent } from '@/lib/analytics';
import { UserRole } from '@prisma/client';
import { redirect } from 'next/navigation';

export interface AuthResult {
    success: boolean;
    error?: string;
    user?: {
        id: string;
        email: string;
        role: UserRole;
        displayName: string;
    };
}

/**
 * Register a new user
 */
export async function registerUser(data: {
    email: string;
    password: string;
    displayName: string;
    age?: number;
}): Promise<AuthResult> {
    try {
        // Validate input
        const validated = registerSchema.parse(data);

        // Check if user already exists
        const encryptedEmail = encrypt(validated.email.toLowerCase());

        // Note: We can't directly search by encrypted email, so we need to check differently
        // For MVP, we'll decrypt all emails to check (not scalable, but works for small datasets)
        // In production, consider using a hash of the email as a searchable field
        const existingUsers = await prisma.user.findMany({
            select: { id: true, email: true },
        });

        const emailExists = existingUsers.some((user) => {
            try {
                const decryptedEmail = decrypt(user.email);
                return decryptedEmail.toLowerCase() === validated.email.toLowerCase();
            } catch {
                return false;
            }
        });

        if (emailExists) {
            return {
                success: false,
                error: 'User with this email already exists',
            };
        }

        // Hash password
        const passwordHash = await hashPassword(validated.password);

        // Create user and profile in transaction
        const user = await prisma.$transaction(async (tx) => {
            const newUser = await tx.user.create({
                data: {
                    email: encryptedEmail,
                    passwordHash,
                    role: UserRole.STUDENT,
                },
            });

            const profile = await tx.profile.create({
                data: {
                    userId: newUser.id,
                    displayName: validated.displayName,
                    age: validated.age,
                    language: 'tr',
                },
            });

            return { ...newUser, profile };
        });

        // Log analytics event
        await logEvent(user.id, 'user_registered', {
            role: user.role,
            hasAge: !!data.age,
        });

        // Create session
        await createSession(user.id, user.role, validated.email);

        return {
            success: true,
            user: {
                id: user.id,
                email: validated.email,
                role: user.role,
                displayName: user.profile.displayName,
            },
        };
    } catch (error) {
        console.error('Registration error:', error);

        if (error instanceof Error) {
            return {
                success: false,
                error: error.message,
            };
        }

        return {
            success: false,
            error: 'Registration failed',
        };
    }
}

/**
 * Login a user
 */
export async function loginUser(data: {
    email: string;
    password: string;
}): Promise<AuthResult> {
    try {
        // Validate input
        const validated = loginSchema.parse(data);

        // Find user by email (need to decrypt all emails to search)
        const allUsers = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                passwordHash: true,
                role: true,
                profile: {
                    select: {
                        displayName: true,
                    },
                },
            },
        });

        let foundUser = null;
        for (const user of allUsers) {
            try {
                const decryptedEmail = decrypt(user.email);
                if (decryptedEmail.toLowerCase() === validated.email.toLowerCase()) {
                    foundUser = user;
                    break;
                }
            } catch {
                continue;
            }
        }

        if (!foundUser) {
            return {
                success: false,
                error: 'Invalid email or password',
            };
        }

        // Verify password
        const isValidPassword = await verifyPassword(validated.password, foundUser.passwordHash);

        if (!isValidPassword) {
            return {
                success: false,
                error: 'Invalid email or password',
            };
        }

        // Log analytics event
        await logEvent(foundUser.id, 'user_login', {
            role: foundUser.role,
        });

        // Create session
        await createSession(foundUser.id, foundUser.role, validated.email);

        return {
            success: true,
            user: {
                id: foundUser.id,
                email: validated.email,
                role: foundUser.role,
                displayName: foundUser.profile?.displayName || 'User',
            },
        };
    } catch (error) {
        console.error('Login error:', error);

        if (error instanceof Error) {
            return {
                success: false,
                error: error.message,
            };
        }

        return {
            success: false,
            error: 'Login failed',
        };
    }
}

/**
 * Logout the current user
 */
export async function logoutUser(): Promise<void> {
    await destroySession();
    redirect('/login');
}
