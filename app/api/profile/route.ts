import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { prisma } from '@/lib/prisma';

export async function PATCH(request: Request) {
    try {
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { displayName, age } = body;

        if (!displayName) {
            return NextResponse.json(
                { error: 'Display name is required' },
                { status: 400 }
            );
        }

        const updatedProfile = await prisma.profile.update({
            where: { userId: session.userId },
            data: {
                displayName,
                age: age ? parseInt(age.toString()) : undefined,
            },
        });

        return NextResponse.json(updatedProfile);
    } catch (error) {
        console.error('Update profile API error:', error);
        return NextResponse.json(
            { error: 'Failed to update profile' },
            { status: 500 }
        );
    }
}
