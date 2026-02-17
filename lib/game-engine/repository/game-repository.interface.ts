/**
 * Game Repository Interface
 * 
 * Abstract repository interface for game session persistence
 * Decouples game engine from database implementation
 */

import { GameState, GameAction } from '../game-state';

/**
 * Repository interface for game sessions
 * Implementations can use any database (Prisma, direct SQL, etc.)
 */
export interface GameRepository {
    /**
     * Create a new game session
     */
    createSession(gameState: GameState): Promise<GameState>;

    /**
     * Update an existing game session
     */
    updateSession(sessionId: string, updates: Partial<GameState>): Promise<GameState>;

    /**
     * Record a player action in a session
     */
    recordAction(action: GameAction, evaluationResult: any, xp: number): Promise<void>;

    /**
     * Finalize a game session (mark as complete)
     */
    finalizeSession(sessionId: string, finalState: Partial<GameState>): Promise<GameState>;

    /**
     * Get a session by ID
     */
    getSessionById(sessionId: string): Promise<GameState | null>;

    /**
     * Get all sessions for a user+lesson
     */
    getSessionsByUserAndLesson(userId: string, lessonId: string): Promise<GameState[]>;
}
