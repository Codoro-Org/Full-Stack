import { NextResponse } from 'next/server';
import { getFlatUserProgress } from '@/app/actions/progress';

export async function GET() {
    try {
        const progress = await getFlatUserProgress();
        return NextResponse.json(progress);
    } catch (error) {
        console.error('Get lesson progress API error:', error);
        return NextResponse.json(
            { error: 'Failed to get lesson progress' },
            { status: 500 }
        );
    }
}
