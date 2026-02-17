/**
 * Prisma Game Repository Implementation
 * 
 * Concrete implementation of GameRepository using Prisma
 */

import { PrismaClient, GameType as PrismaGameType, GameStatus as PrismaGameStatus } from '@prisma/client';
import { GameRepository } from './game-repository.interface';
import { GameState, GameAction, GameType, GameStatus } from '../game-state';

/**
 * Map domain GameType to Prisma GameType
 */
function mapGameTypeToPrisma(gameType: GameType): PrismaGameType {
    const mapping: Record<GameType, PrismaGameType> = {
        [GameType.CONCEPT_PUZZLE]: 'CONCEPT_PUZZLE',
        [GameType.CODE_BUILDER]: 'CODE_BUILDER',
        [GameType.CHALLENGE_MODE]: 'CHALLENGE_MODE',
        [GameType.DEBUG_MISSION]: 'DEBUG_MISSION',
    };
    return mapping[gameType];
}

/**
 * Map Prisma GameType to domain GameType
 */
function mapGameTypeFromPrisma(gameType: PrismaGameType): GameType {
    const mapping: Record<PrismaGameType, GameType> = {
        CONCEPT_PUZZLE: GameType.CONCEPT_PUZZLE,
        CODE_BUILDER: GameType.CODE_BUILDER,
        CHALLENGE_MODE: GameType.CHALLENGE_MODE,
        DEBUG_MISSION: GameType.DEBUG_MISSION,
    };
    return mapping[gameType];
}

/**
 * Map domain GameStatus to Prisma GameStatus
 */
function mapGameStatusToPrisma(status: GameStatus): PrismaGameStatus {
    const mapping: Record<GameStatus, PrismaGameStatus> = {
        [GameStatus.NOT_STARTED]: 'NOT_STARTED',
        [GameStatus.ACTIVE]: 'ACTIVE',
        [GameStatus.SUCCESS]: 'SUCCESS',
        [GameStatus.FAILED]: 'FAILED',
    };
    return mapping[status];
}

/**
 * Map Prisma GameStatus to domain GameStatus
 */
function mapGameStatusFromPrisma(status: PrismaGameStatus): GameStatus {
    const mapping: Record<PrismaGameStatus, GameStatus> = {
        NOT_STARTED: GameStatus.NOT_STARTED,
        ACTIVE: GameStatus.ACTIVE,
        SUCCESS: GameStatus.SUCCESS,
        FAILED: GameStatus.FAILED,
    };
    return mapping[status];
}

/**
 * Prisma implementation of GameRepository
 */
export class PrismaGameRepository implements GameRepository {
    constructor(private prisma: PrismaClient) { }

    async createSession(gameState: GameState): Promise<GameState> {
        const session = await this.prisma.gameSession.create({
            data: {
                id: gameState.sessionId,
                userId: gameState.userId,
                lessonId: gameState.lessonId,
                gameType: mapGameTypeToPrisma(gameState.gameType),
                status: mapGameStatusToPrisma(gameState.status),
                attempts: gameState.attempts,
                score: gameState.score,
                timeSpent: gameState.timeSpent,
                hintsUsed: gameState.hintsUsed,
                startedAt: gameState.startedAt,
                completedAt: gameState.completedAt,
            },
        });

        return this.mapPrismaSessionToGameState(session);
    }

    async updateSession(sessionId: string, updates: Partial<GameState>): Promise<GameState> {
        const data: any = {};

        if (updates.status !== undefined) {
            data.status = mapGameStatusToPrisma(updates.status);
        }
        if (updates.attempts !== undefined) data.attempts = updates.attempts;
        if (updates.score !== undefined) data.score = updates.score;
        if (updates.timeSpent !== undefined) data.timeSpent = updates.timeSpent;
        if (updates.hintsUsed !== undefined) data.hintsUsed = updates.hintsUsed;
        if (updates.completedAt !== undefined) data.completedAt = updates.completedAt;

        const session = await this.prisma.gameSession.update({
            where: { id: sessionId },
            data,
        });

        return this.mapPrismaSessionToGameState(session);
    }

    async recordAction(action: GameAction, evaluationResult: any, xp: number): Promise<void> {
        await this.prisma.gameAction.create({
            data: {
                sessionId: action.sessionId,
                attemptNumber: action.attemptNumber,
                answerData: JSON.stringify(action.answerData),
                correct: evaluationResult.correct,
                feedback: JSON.stringify(evaluationResult),
                xpAwarded: xp,
                timestamp: action.timestamp,
            },
        });
    }

    async finalizeSession(sessionId: string, finalState: Partial<GameState>): Promise<GameState> {
        return this.updateSession(sessionId, finalState);
    }

    async getSessionById(sessionId: string): Promise<GameState | null> {
        const session = await this.prisma.gameSession.findUnique({
            where: { id: sessionId },
        });

        if (!session) {
            return null;
        }

        return this.mapPrismaSessionToGameState(session);
    }

    async getSessionsByUserAndLesson(userId: string, lessonId: string): Promise<GameState[]> {
        const sessions = await this.prisma.gameSession.findMany({
            where: {
                userId,
                lessonId,
            },
            orderBy: {
                startedAt: 'desc',
            },
        });

        return sessions.map(session => this.mapPrismaSessionToGameState(session));
    }

    /**
     * Map Prisma session to domain GameState
     */
    private mapPrismaSessionToGameState(session: any): GameState {
        return {
            sessionId: session.id,
            userId: session.userId,
            lessonId: session.lessonId,
            gameType: mapGameTypeFromPrisma(session.gameType),
            status: mapGameStatusFromPrisma(session.status),
            attempts: session.attempts,
            score: session.score,
            timeSpent: session.timeSpent,
            hintsUsed: session.hintsUsed,
            startedAt: session.startedAt,
            completedAt: session.completedAt,
        };
    }
}
