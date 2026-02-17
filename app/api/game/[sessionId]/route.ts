/**
 * Game State API Route
 * GET /api/game/[sessionId]
 * 
 * Get current game state for a session
 */

import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/app/actions/auth';
import { prisma } from '@/lib/prisma';
import { createGameEngine, PrismaGameRepository } from '@/lib/game-engine';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ sessionId: string }> }
) {
    try {
        // Get authenticated user
        const user = await getUser();
        if (!user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { sessionId } = await params;

        // Create game engine with Prisma repository
        const repository = new PrismaGameRepository(prisma);
        const gameEngine = createGameEngine(repository);

        // Get game state
        const gameState = await gameEngine.getGameState(sessionId);

        if (!gameState) {
            return NextResponse.json(
                { error: 'Game session not found' },
                { status: 404 }
            );
        }

        // Verify user owns this session
        if (gameState.userId !== user.id) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 403 }
            );
        }

        return NextResponse.json({ gameState });
    } catch (error) {
        console.error('Game state error:', error);
        return NextResponse.json(
            { error: 'Failed to get game state' },
            { status: 500 }
        );
    }
}
