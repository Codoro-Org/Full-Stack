/**
 * Game Engine Configuration
 * 
 * Centralized configuration for game behavior, XP calculation, and limits
 */

import { GameType } from './game-state';

/**
 * Maximum attempts allowed per game type
 */
export const MAX_ATTEMPTS: Record<GameType, number> = {
    [GameType.CONCEPT_PUZZLE]: 3,
    [GameType.CODE_BUILDER]: 5,
    [GameType.CHALLENGE_MODE]: 2,
    [GameType.DEBUG_MISSION]: 4,
};

/**
 * XP Multipliers for different scenarios
 */
export const XP_MULTIPLIERS = {
    FIRST_ATTEMPT_CORRECT: 1.2,
    RETRY_CORRECT: 1.0,
    FAILED_PARTIAL: 0.5,
    PERFECT_SCORE: 1.5,
    SPEED_BONUS: 1.1, // Completed faster than average
} as const;

/**
 * Time limits per game type (in seconds)
 * undefined = no time limit
 */
export const TIME_LIMITS: Record<GameType, number | undefined> = {
    [GameType.CONCEPT_PUZZLE]: undefined,
    [GameType.CODE_BUILDER]: undefined,
    [GameType.CHALLENGE_MODE]: 180, // 3 minutes
    [GameType.DEBUG_MISSION]: 300, // 5 minutes
};

/**
 * Hint configuration
 */
export const HINT_CONFIG = {
    // Show hint after this many failed attempts
    HINT_AFTER_ATTEMPTS: 2,
    // Maximum hints per session
    MAX_HINTS: 3,
    // XP penalty per hint used (multiplier)
    HINT_PENALTY: 0.9,
} as const;

/**
 * Difficulty-based base XP calculation
 * Base XP = difficulty level * BASE_XP_PER_LEVEL
 */
export const BASE_XP_PER_LEVEL = 10;

/**
 * Minimum score percentage to pass
 */
export const MIN_PASSING_SCORE = 70;

/**
 * Score thresholds for feedback
 */
export const SCORE_THRESHOLDS = {
    EXCELLENT: 95,
    GOOD: 80,
    PASS: 70,
    NEEDS_IMPROVEMENT: 50,
} as const;

/**
 * Get max attempts for a game type
 */
export function getMaxAttempts(gameType: GameType): number {
    return MAX_ATTEMPTS[gameType];
}

/**
 * Get time limit for a game type
 */
export function getTimeLimit(gameType: GameType): number | undefined {
    return TIME_LIMITS[gameType];
}

/**
 * Check if guided help should trigger
 */
export function shouldTriggerGuidedHelp(attempts: number, gameType: GameType): boolean {
    return attempts >= getMaxAttempts(gameType);
}

/**
 * Check if hint should be offered
 */
export function shouldOfferHint(attempts: number, hintsUsed: number): boolean {
    return (
        attempts >= HINT_CONFIG.HINT_AFTER_ATTEMPTS &&
        hintsUsed < HINT_CONFIG.MAX_HINTS
    );
}
