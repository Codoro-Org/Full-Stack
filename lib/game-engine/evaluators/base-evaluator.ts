/**
 * Base Evaluator Interface
 * 
 * Abstract interface for all game evaluators
 * Ensures consistent evaluation contract across game types
 */

import { EvaluationResult } from '../game-state';

/**
 * Context provided to evaluators
 */
export interface EvaluationContext {
    attemptNumber: number;
    previousAttempts?: any[]; // Previous wrong answers for context
    timeSpent: number;
    hintsUsed: number;
}

/**
 * Base evaluator interface
 * All game type evaluators must implement this
 */
export abstract class BaseEvaluator {
    /**
     * Evaluate a player's answer
     * 
     * @param answer - Player's submitted answer
     * @param correctAnswer - Expected correct answer
     * @param context - Additional evaluation context
     * @returns Evaluation result with feedback
     */
    abstract evaluate(
        answer: any,
        correctAnswer: any,
        context?: EvaluationContext
    ): Promise<EvaluationResult> | EvaluationResult;

    /**
     * Generate hints based on wrong answer
     * 
     * @param answer - Player's wrong answer
     * @param correctAnswer - Expected correct answer
     * @returns Array of hint messages
     */
    abstract generateHints(answer: any, correctAnswer: any): string[];

    /**
     * Normalize answer for comparison (optional override)
     * Default implementation returns answer as-is
     */
    protected normalizeAnswer(answer: any): any {
        if (typeof answer === 'string') {
            return answer.trim().toLowerCase();
        }
        return answer;
    }
}

/**
 * Evaluator factory registry
 */
export type EvaluatorFactory = () => BaseEvaluator;
