import { NextRequest, NextResponse } from 'next/server';
import { startLesson } from '@/app/actions/progress';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { lessonId } = body;

        if (!lessonId) {
            return NextResponse.json(
                { error: 'lessonId is required' },
                { status: 400 }
            );
        }

        const result = await startLesson(lessonId);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Start lesson API error:', error);
        return NextResponse.json(
            { error: 'Failed to start lesson' },
            { status: 500 }
        );
    }
}
