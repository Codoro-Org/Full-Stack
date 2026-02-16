import { NextRequest, NextResponse } from 'next/server';
import { getChildProgress } from '@/app/actions/parent';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const childId = searchParams.get('childId');

        if (!childId) {
            return NextResponse.json(
                { error: 'childId query parameter is required' },
                { status: 400 }
            );
        }

        const progress = await getChildProgress(childId);
        return NextResponse.json(progress);
    } catch (error) {
        console.error('Get child progress API error:', error);

        if (error instanceof Error && error.message.includes('not linked')) {
            return NextResponse.json(
                { error: error.message },
                { status: 403 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to get child progress' },
            { status: 500 }
        );
    }
}
