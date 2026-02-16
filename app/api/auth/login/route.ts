import { NextRequest, NextResponse } from 'next/server';
import { loginUser } from '@/app/actions/auth';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const result = await loginUser(body);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 401 }
            );
        }

        return NextResponse.json(result.user);
    } catch (error) {
        console.error('Login API error:', error);
        return NextResponse.json(
            { error: 'Login failed' },
            { status: 500 }
        );
    }
}
