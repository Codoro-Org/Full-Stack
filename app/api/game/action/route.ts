/**
 * Game Action API Route
 * POST /api/game/action
 * 
 * Submit a player action/answer in a game session
 */

import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/app/actions/auth';
import { prisma } from '@/lib/prisma';
import { createGameEngine, PrismaGameRepository } from '@/lib/game-engine';
import { decrypt } from '@/lib/encryption';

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
        const { sessionId, answer, timeSpent = 0 } = body;

        if (!sessionId || answer === undefined) {
            return NextResponse.json(
                { error: 'sessionId and answer are required' },
                { status: 400 }
            );
        }

        // Create game engine with Prisma repository
        const repository = new PrismaGameRepository(prisma);
        const gameEngine = createGameEngine(repository);

        // Get game session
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

        // Get lesson details for correct answer and difficulty
        const lesson = await prisma.lesson.findUnique({
            where: { id: gameState.lessonId },
            include: {
                questions: {
                    orderBy: { order: 'asc' },
                },
                module: true,
            },
        });

        if (!lesson) {
            return NextResponse.json(
                { error: 'Lesson not found' },
                { status: 404 }
            );
        }

        // For simplicity, assume single question lessons or get correct answer
        // In real implementation, you'd pass questionId and get specific correct answer
        let correctAnswer: any;

        if (lesson.questions.length > 0) {
            // Decrypt correct answer from first question
            const question = lesson.questions[0];
            correctAnswer = decrypt(question.correctAnswer);

            // Parse if JSON
            try {
                correctAnswer = JSON.parse(correctAnswer);
            } catch {
                // Not JSON, use as-is
            }
        } else {
            return NextResponse.json(
                { error: 'No questions found for lesson' },
                { status: 400 }
            );
        }

        // Calculate lesson difficulty (simplified: based on xpReward)
        const lessonDifficulty = Math.ceil(lesson.xpReward / 10);

        // Submit action to game engine
        const feedback = await gameEngine.submitAction(
            {
                sessionId,
                answer,
                metadata: {
                    timeSpent,
                },
            },
            correctAnswer,
            lessonDifficulty
        );

        return NextResponse.json(feedback);
    } catch (error) {
        console.error('Game action error:', error);
        return NextResponse.json(
            { error: 'Failed to process action' },
            { status: 500 }
        );
    }
}
