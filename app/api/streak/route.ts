import { NextResponse } from 'next/server';
import { getUserStreak } from '@/app/actions/gamification';

export async function GET() {
    try {
        const streak = await getUserStreak();
        return NextResponse.json(streak);
    } catch (error) {
        console.error('Get streak API error:', error);
        return NextResponse.json(
            { error: 'Failed to get streak' },
            { status: 500 }
        );
    }
}
