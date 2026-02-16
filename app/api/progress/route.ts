import { NextResponse } from 'next/server';
import { getUserProgress } from '@/app/actions/progress';

export async function GET() {
    try {
        const progress = await getUserProgress();
        return NextResponse.json(progress);
    } catch (error) {
        console.error('Get progress API error:', error);
        return NextResponse.json(
            { error: 'Failed to get progress' },
            { status: 500 }
        );
    }
}
