import { NextResponse } from 'next/server';
import { getCourses } from '@/app/actions/content';

export async function GET() {
    try {
        const courses = await getCourses();
        return NextResponse.json(courses);
    } catch (error) {
        console.error('Get courses API error:', error);
        return NextResponse.json(
            { error: 'Failed to get courses' },
            { status: 500 }
        );
    }
}
