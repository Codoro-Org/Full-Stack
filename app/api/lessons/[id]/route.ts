import { NextResponse } from 'next/server';
import { getLesson } from '@/app/actions/content';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const lesson = await getLesson(id);
        return NextResponse.json(lesson);
    } catch (error) {
        console.error('Get lesson API error:', error);
        return NextResponse.json(
            { error: 'Failed to get lesson' },
            { status: 500 }
        );
    }
}
