import { NextResponse } from 'next/server';
import { getModulesByCourse } from '@/app/actions/content';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const modules = await getModulesByCourse(id);
        return NextResponse.json(modules);
    } catch (error) {
        console.error('Get modules API error:', error);
        return NextResponse.json(
            { error: 'Failed to get modules' },
            { status: 500 }
        );
    }
}
