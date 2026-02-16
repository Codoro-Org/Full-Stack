import { NextRequest, NextResponse } from 'next/server';
import { registerUser } from '@/app/actions/auth';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const result = await registerUser(body);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            );
        }

        return NextResponse.json(result.user, { status: 201 });
    } catch (error) {
        console.error('Register API error:', error);
        return NextResponse.json(
            { error: 'Registration failed' },
            { status: 500 }
        );
    }
}
