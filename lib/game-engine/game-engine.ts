/**
 * Core Game Engine
 * 
 * Main orchestrator for the gameplay loop
 * Framework-agnostic and database-agnostic
 */

import { randomUUID } from 'crypto';
import {
    GameState,
    GameStatus,
    GameType,
    GameAction,
    StartGamePayload,
    SubmitActionPayload,
    FeedbackResponse,
    EvaluationResult,
} from './game-state';
import { getEvaluator } from './evaluators';
import { calculateXP, calculateDetailedXP } from './reward-calculator';
import { generateFeedback } from './feedback-generator';
import { getMaxAttempts, getTimeLimit, shouldTriggerGuidedHelp } from './game-config';
import { GameRepository } from './repository/game-repository.interface';

/**
 * Main GameEngine class
 * Orchestrates the complete game loop
 */
export class GameEngine {
    constructor(private repository: GameRepository) { }

    /**
     * START GAME
     * Initialize a new game session
     */
    async startGame(payload: StartGamePayload): Promise<GameState> {
        const gameState: GameState = {
            sessionId: randomUUID(),
            userId: payload.userId,
            lessonId: payload.lessonId,
            gameType: payload.gameType,
            status: GameStatus.ACTIVE,
            attempts: 0,
            score: 0,
            timeSpent: 0,
            hintsUsed: 0,
            startedAt: new Date(),
        };

        // Persist session
        const createdSession = await this.repository.createSession(gameState);

        return createdSession;
    }

    /**
     * SUBMIT ACTION
     * Process a player's answer submission
     */
    async submitAction(
        payload: SubmitActionPayload,
        correctAnswer: any,
        lessonDifficulty: number
    ): Promise<FeedbackResponse> {
        // Get current game state
        const gameState = await this.repository.getSessionById(payload.sessionId);

        if (!gameState) {
            throw new Error('Game session not found');
        }

        if (gameState.status !== GameStatus.ACTIVE) {
            throw new Error('Game session is not active');
        }

        // Increment attempts
        gameState.attempts += 1;
        gameState.timeSpent += payload.metadata.timeSpent;
        gameState.hintsUsed += payload.metadata.hintsViewed?.length || 0;

        // Create action record
        const action: GameAction = {
            sessionId: payload.sessionId,
            attemptNumber: gameState.attempts,
            answerData: payload.answer,
            timeSpent: payload.metadata.timeSpent,
            timestamp: new Date(),
        };

        // Get evaluator for game type
        const evaluator = getEvaluator(gameState.gameType);

        // Evaluate the answer
        const evaluationResult: EvaluationResult = await evaluator.evaluate(
            payload.answer,
            correctAnswer,
            {
                attemptNumber: gameState.attempts,
                timeSpent: payload.metadata.timeSpent,
                hintsUsed: gameState.hintsUsed,
            }
        );

        // Calculate XP
        const xpAwarded = evaluationResult.correct
            ? calculateXP(gameState, lessonDifficulty, evaluationResult)
            : 0;

        // Update score (simplified: percentage based on correctness)
        if (evaluationResult.correct) {
            gameState.score = 100; // Full score for correct answer
        } else if (evaluationResult.partialCredit) {
            gameState.score = Math.round(evaluationResult.partialCredit * 100);
        }

        // Record action in database
        await this.repository.recordAction(action, evaluationResult, xpAwarded);

        // Update session status if complete
        if (evaluationResult.correct) {
            gameState.status = GameStatus.SUCCESS;
            gameState.completedAt = new Date();
        } else if (shouldTriggerGuidedHelp(gameState.attempts, gameState.gameType)) {
            gameState.status = GameStatus.FAILED;
            gameState.completedAt = new Date();
        }

        // Update session in database
        await this.repository.updateSession(payload.sessionId, {
            attempts: gameState.attempts,
            score: gameState.score,
            timeSpent: gameState.timeSpent,
            hintsUsed: gameState.hintsUsed,
            status: gameState.status,
            completedAt: gameState.completedAt,
        });

        // Generate feedback
        const feedback = generateFeedback(gameState, evaluationResult, xpAwarded);

        return feedback;
    }

    /**
     * GET GAME STATE
     * Retrieve current game state
     */
    async getGameState(sessionId: string): Promise<GameState | null> {
        return await this.repository.getSessionById(sessionId);
    }

    /**
     * END GAME
     * Finalize a game session (manual end)
     */
    async endGame(sessionId: string): Promise<GameState> {
        const gameState = await this.repository.getSessionById(sessionId);

        if (!gameState) {
            throw new Error('Game session not found');
        }

        // Determine final status if still active
        let finalStatus = gameState.status;
        if (finalStatus === GameStatus.ACTIVE) {
            finalStatus = gameState.score >= 70
                ? GameStatus.SUCCESS
                : GameStatus.FAILED;
        }

        // Finalize session
        const finalizedSession = await this.repository.finalizeSession(sessionId, {
            status: finalStatus,
            completedAt: new Date(),
        });

        return finalizedSession;
    }

    /**
     * RETRY LOGIC
     * Check if retry is allowed
     */
    canRetry(gameState: GameState): boolean {
        if (gameState.status !== GameStatus.ACTIVE) {
            return false;
        }

        const maxAttempts = getMaxAttempts(gameState.gameType);
        return gameState.attempts < maxAttempts;
    }

    /**
     * Get max attempts for session
     */
    getMaxAttempts(gameState: GameState): number {
        return getMaxAttempts(gameState.gameType);
    }

    /**
     * Get remaining attempts
     */
    getRemainingAttempts(gameState: GameState): number {
        const maxAttempts = this.getMaxAttempts(gameState);
        return Math.max(0, maxAttempts - gameState.attempts);
    }
}

/**
 * Create a game engine instance with repository
 */
export function createGameEngine(repository: GameRepository): GameEngine {
    return new GameEngine(repository);
}
