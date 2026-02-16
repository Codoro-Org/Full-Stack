import { NextResponse } from 'next/server';
import { getUserXP } from '@/app/actions/gamification';

export async function GET() {
    try {
        const xpInfo = await getUserXP();
        return NextResponse.json(xpInfo);
    } catch (error) {
        console.error('Get XP API error:', error);
        return NextResponse.json(
            { error: 'Failed to get XP' },
            { status: 500 }
        );
    }
}
