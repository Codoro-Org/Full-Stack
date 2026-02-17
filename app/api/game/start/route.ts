/**
 * Game Start API Route
 * POST /api/game/start
 * 
 * Initialize a new game session
 */

import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/app/actions/auth';
import { prisma } from '@/lib/prisma';
import { createGameEngine, PrismaGameRepository, GameType } from '@/lib/game-engine';

export async function POST(request: NextRequest) {
    try {
        // Get authenticated user
        const user = await getUser();
        if (!user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        // Parse request body
        const body = await request.json();
        const { lessonId, gameType } = body;

        if (!lessonId || !gameType) {
            return NextResponse.json(
                { error: 'lessonId and gameType are required' },
                { status: 400 }
            );
        }

        // Validate game type
        const validGameTypes = Object.values(GameType);
        if (!validGameTypes.includes(gameType as GameType)) {
            return NextResponse.json(
                { error: 'Invalid game type' },
                { status: 400 }
            );
        }

        // Verify lesson exists
        const lesson = await prisma.lesson.findUnique({
            where: { id: lessonId },
        });

        if (!lesson) {
            return NextResponse.json(
                { error: 'Lesson not found' },
                { status: 404 }
            );
        }

        // Create game engine with Prisma repository
        const repository = new PrismaGameRepository(prisma);
        const gameEngine = createGameEngine(repository);

        // Start game
        const gameState = await gameEngine.startGame({
            userId: user.id,
            lessonId,
            gameType: gameType as GameType,
        });

        return NextResponse.json({
            sessionId: gameState.sessionId,
            gameState,
        });
    } catch (error) {
        console.error('Game start error:', error);
        return NextResponse.json(
            { error: 'Failed to start game' },
            { status: 500 }
        );
    }
}
