/**
 * Reward Calculator
 * 
 * Calculates XP rewards based on performance, difficulty, and attempts
 */

import {
    XP_MULTIPLIERS,
    BASE_XP_PER_LEVEL,
    HINT_CONFIG,
} from './game-config';
import { GameState, EvaluationResult } from './game-state';

/**
 * Calculate XP for a completed game
 */
export function calculateXP(
    gameState: GameState,
    lessonDifficulty: number,
    evaluationResult: EvaluationResult
): number {
    // Base XP from difficulty
    const baseXP = lessonDifficulty * BASE_XP_PER_LEVEL;

    // Get multiplier based on attempt number
    const attemptMultiplier = getAttemptMultiplier(gameState.attempts);

    // Get multiplier for partial credit
    const partialCreditMultiplier = evaluationResult.partialCredit || 1.0;

    // Penalty for hints used
    const hintMultiplier = Math.pow(
        HINT_CONFIG.HINT_PENALTY,
        gameState.hintsUsed
    );

    // Calculate final XP
    let finalXP = baseXP * attemptMultiplier * partialCreditMultiplier * hintMultiplier;

    // Round to nearest integer
    finalXP = Math.round(finalXP);

    // Ensure minimum XP of 1 (even for failures)
    return Math.max(1, finalXP);
}

/**
 * Calculate XP with streak bonus
 */
export function calculateXPWithStreak(
    baseXP: number,
    currentStreak: number
): number {
    // Streak bonus: 5% per day, max 50%
    const streakBonus = Math.min(currentStreak * 0.05, 0.5);
    const finalXP = Math.round(baseXP * (1 + streakBonus));

    return finalXP;
}

/**
 * Calculate bonus XP for perfect performance
 */
export function calculatePerfectBonus(gameState: GameState, baseXP: number): number {
    // Perfect = first attempt, no hints
    const isPerfect = gameState.attempts === 1 && gameState.hintsUsed === 0;

    if (!isPerfect) {
        return 0;
    }

    return Math.round(baseXP * (XP_MULTIPLIERS.PERFECT_SCORE - 1));
}

/**
 * Calculate speed bonus for timed challenges
 */
export function calculateSpeedBonus(
    timeSpent: number,
    timeLimit: number,
    baseXP: number
): number {
    if (!timeLimit || timeSpent >= timeLimit) {
        return 0;
    }

    // Completed in less than 50% of time = speed bonus
    const speedRatio = timeSpent / timeLimit;
    if (speedRatio < 0.5) {
        return Math.round(baseXP * (XP_MULTIPLIERS.SPEED_BONUS - 1));
    }

    return 0;
}

/**
 * Get XP multiplier based on attempt number
 */
function getAttemptMultiplier(attempts: number): number {
    if (attempts === 1) {
        return XP_MULTIPLIERS.FIRST_ATTEMPT_CORRECT;
    } else if (attempts <= 3) {
        return XP_MULTIPLIERS.RETRY_CORRECT;
    } else {
        // More attempts = less XP
        return XP_MULTIPLIERS.FAILED_PARTIAL;
    }
}

/**
 * Calculate total XP for a session
 * Includes base XP, bonuses, and all multipliers
 */
export interface XPCalculationResult {
    baseXP: number;
    attemptMultiplier: number;
    hintPenalty: number;
    perfectBonus: number;
    speedBonus: number;
    streakBonus: number;
    totalXP: number;
}

export function calculateDetailedXP(
    gameState: GameState,
    lessonDifficulty: number,
    evaluationResult: EvaluationResult,
    currentStreak: number = 0,
    timeLimit?: number
): XPCalculationResult {
    const baseXP = lessonDifficulty * BASE_XP_PER_LEVEL;
    const attemptMultiplier = getAttemptMultiplier(gameState.attempts);
    const hintPenalty = gameState.hintsUsed * (1 - HINT_CONFIG.HINT_PENALTY);

    // Calculate base with multipliers
    let calculatedXP = calculateXP(gameState, lessonDifficulty, evaluationResult);

    // Calculate bonuses
    const perfectBonus = calculatePerfectBonus(gameState, baseXP);
    const speedBonus = timeLimit
        ? calculateSpeedBonus(gameState.timeSpent, timeLimit, baseXP)
        : 0;

    // Add bonuses
    calculatedXP += perfectBonus + speedBonus;

    // Apply streak bonus
    const totalXP = calculateXPWithStreak(calculatedXP, currentStreak);
    const streakBonus = totalXP - calculatedXP;

    return {
        baseXP,
        attemptMultiplier,
        hintPenalty,
        perfectBonus,
        speedBonus,
        streakBonus,
        totalXP,
    };
}
