/**
 * Game State Type Definitions
 * 
 * Core types for the Gameplay Engine Module
 * Framework-agnostic and database-agnostic
 */

// ============================================
// ENUMS
// ============================================

/**
 * Supported game types in the learning platform
 */
export enum GameType {
    CONCEPT_PUZZLE = 'concept_puzzle',
    CODE_BUILDER = 'code_builder',
    CHALLENGE_MODE = 'challenge_mode',
    DEBUG_MISSION = 'debug_mission',
}

/**
 * Game session status states
 */
export enum GameStatus {
    NOT_STARTED = 'not_started',
    ACTIVE = 'active',
    SUCCESS = 'success',
    FAILED = 'failed',
}

/**
 * Error types for evaluation feedback
 */
export enum ErrorType {
    SYNTAX = 'syntax',
    LOGIC = 'logic',
    TIMEOUT = 'timeout',
    RUNTIME = 'runtime',
}

/**
 * Next action recommendations after evaluation
 */
export enum NextAction {
    NEXT = 'next',
    RETRY = 'retry',
    GUIDED_HELP = 'guided_help',
}

// ============================================
// CORE INTERFACES
// ============================================

/**
 * Complete game state model
 * Represents a single game session
 */
export interface GameState {
    sessionId: string;
    userId: string;
    lessonId: string;
    gameType: GameType;

    status: GameStatus;
    attempts: number;
    score: number;
    timeSpent: number; // in seconds
    hintsUsed: number;

    startedAt: Date;
    completedAt?: Date;
}

/**
 * Player action/submission within a game session
 */
export interface GameAction {
    sessionId: string;
    attemptNumber: number;
    answerData: any; // Flexible to support different answer formats
    timeSpent: number; // Time spent on this specific attempt
    timestamp: Date;
}

/**
 * Metadata for action submission
 */
export interface ActionMetadata {
    timeSpent: number;
    hintsViewed?: string[]; // IDs of hints viewed
    [key: string]: any; // Allow extension
}

/**
 * Result of evaluating a player action
 */
export interface EvaluationResult {
    correct: boolean;
    feedback: string;
    errorType?: ErrorType;
    partialCredit?: number; // 0-1 for partial correctness
    hints?: string[]; // Hints for next attempt
}

/**
 * Structured feedback response to player
 */
export interface FeedbackResponse {
    correct: boolean;
    feedbackMessage: string;
    xpAwarded: number;
    nextAction: NextAction;
    currentScore: number;
    attemptsRemaining: number;
    hints?: string[];
    gameState: GameState;
}

/**
 * Payload for starting a new game
 */
export interface StartGamePayload {
    userId: string;
    lessonId: string;
    gameType: GameType;
}

/**
 * Payload for submitting an action
 */
export interface SubmitActionPayload {
    sessionId: string;
    answer: any;
    metadata: ActionMetadata;
}

/**
 * Difficulty configuration for XP calculation
 */
export interface DifficultyConfig {
    level: number; // 1-10
    baseXP: number;
    timeLimit?: number; // seconds
    maxAttempts: number;
}
