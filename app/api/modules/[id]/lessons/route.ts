import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/session';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        await requireAuth();
        const moduleId = params.id;

        const lessons = await prisma.lesson.findMany({
            where: { moduleId },
            orderBy: { order: 'asc' },
        });

        return NextResponse.json(lessons);
    } catch (error) {
        console.error('Fetch lessons error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
