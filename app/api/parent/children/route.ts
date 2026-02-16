import { NextResponse } from 'next/server';
import { getLinkedChildren } from '@/app/actions/parent';

export async function GET() {
    try {
        const children = await getLinkedChildren();
        return NextResponse.json(children);
    } catch (error) {
        console.error('API Error (parent/children):', error);
        return NextResponse.json(
            { error: 'Failed to fetch linked children' },
            { status: 500 }
        );
    }
}
