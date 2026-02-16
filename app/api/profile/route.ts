import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import { updateProfileSchema } from '@/lib/validation';

export async function PATCH(request: NextRequest) {
    try {
        const session = await requireAuth();
        const body = await request.json();

        const validated = updateProfileSchema.parse(body);

        const updatedProfile = await prisma.profile.update({
            where: { userId: session.userId },
            data: validated,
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
