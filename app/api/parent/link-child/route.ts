import { NextRequest, NextResponse } from 'next/server';
import { linkChild } from '@/app/actions/parent';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { childEmail } = body;

        if (!childEmail) {
            return NextResponse.json(
                { error: 'childEmail is required' },
                { status: 400 }
            );
        }

        const result = await linkChild(childEmail);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Link child API error:', error);
        return NextResponse.json(
            { error: 'Failed to link child' },
            { status: 500 }
        );
    }
}
