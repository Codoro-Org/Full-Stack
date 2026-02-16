import { NextRequest, NextResponse } from 'next/server';
import { completeLesson } from '@/app/actions/progress';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { lessonId, answers } = body;

        if (!lessonId || !answers) {
            return NextResponse.json(
                { error: 'lessonId and answers are required' },
                { status: 400 }
            );
        }

        const result = await completeLesson(lessonId, answers);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }

        return NextResponse.json({
            score: result.score,
            passed: result.passed,
            xpAwarded: result.xpAwarded,
            streakInfo: result.streakInfo,
        });
    } catch (error) {
        console.error('Complete lesson API error:', error);
        return NextResponse.json(
            { error: 'Failed to complete lesson' },
            { status: 500 }
        );
    }
}
