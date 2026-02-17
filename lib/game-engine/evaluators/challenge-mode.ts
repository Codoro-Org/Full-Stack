/**
 * Challenge Mode Evaluator
 * 
 * Evaluates timed challenge mode with performance-based scoring
 */

import { BaseEvaluator, EvaluationContext } from './base-evaluator';
import { EvaluationResult } from '../game-state';
import { getTimeLimit } from '../game-config';
import { GameType } from '../game-state';

/**
 * Challenge answer with timing
 */
export interface ChallengeAnswer {
    answer: any;
    completionTime: number; // seconds
}

/**
 * Evaluator for challenge mode game type
 */
export class ChallengeModeEvaluator extends BaseEvaluator {
    evaluate(
        answer: ChallengeAnswer | any,
        correctAnswer: any,
        context?: EvaluationContext
    ): EvaluationResult {
        // Normalize answer
        const challengeAnswer = this.normalizeChallengeAnswer(answer);

        // Check time limit
        const timeLimit = getTimeLimit(GameType.CHALLENGE_MODE);
        const timeExceeded = timeLimit !== undefined &&
            challengeAnswer.completionTime > timeLimit;

        if (timeExceeded) {
            return {
                correct: false,
                feedback: `⏰ Süre doldu! ${timeLimit} saniye içinde tamamlamalıydınız.`,
                errorType: undefined,
                partialCredit: 0,
            };
        }

        // Check correctness
        const normalizedPlayerAnswer = this.normalizeAnswer(challengeAnswer.answer);
        const normalizedCorrect = this.normalizeAnswer(correctAnswer);
        const isCorrect = this.deepEqual(normalizedPlayerAnswer, normalizedCorrect);

        // Calculate partial credit based on speed for correct answers
        let partialCredit = isCorrect ? 1.0 : 0;

        if (isCorrect && timeLimit) {
            // Speed bonus: faster completion = higher partial credit multiplier
            const speedRatio = challengeAnswer.completionTime / timeLimit;
            if (speedRatio < 0.5) {
                partialCredit = 1.2; // Super fast!
            } else if (speedRatio < 0.7) {
                partialCredit = 1.1; // Fast
            }
        }

        return {
            correct: isCorrect,
            feedback: isCorrect
                ? this.getTimedFeedback(challengeAnswer.completionTime, timeLimit)
                : 'Yanlış cevap! Challenge modunda tekrar şansınız sınırlı. Dikkatli düşünün! 🎯',
            partialCredit,
            hints: isCorrect ? undefined : this.generateHints(answer, correctAnswer),
        };
    }

    generateHints(answer: any, correctAnswer: any): string[] {
        return [
            'Hızlı düşünün ama aceleci olmayın!',
            'İlk içgüdünüz genellikle doğrudur.',
        ];
    }

    /**
     * Normalize challenge answer
     */
    private normalizeChallengeAnswer(answer: any): ChallengeAnswer {
        if (answer && typeof answer === 'object' && 'completionTime' in answer) {
            return answer as ChallengeAnswer;
        }

        // If just the answer value, assume no time tracking
        return {
            answer,
            completionTime: 0,
        };
    }

    /**
     * Get timed feedback based on completion speed
     */
    private getTimedFeedback(completionTime: number, timeLimit?: number): string {
        if (!timeLimit) {
            return 'Doğru cevap! 🎉';
        }

        const speedRatio = completionTime / timeLimit;

        if (speedRatio < 0.5) {
            return '⚡ Süper hızlı! Mükemmel performans! 🚀';
        } else if (speedRatio < 0.7) {
            return '🔥 Harika hız! Tebrikler! ⭐';
        } else {
            return '✅ Doğru cevap! Zamanında tamamladın! 👍';
        }
    }

    /**
     * Deep equality check
     */
    private deepEqual(a: any, b: any): boolean {
        if (a === b) return true;

        if (typeof a !== typeof b) return false;

        if (typeof a === 'object' && a !== null && b !== null) {
            const keysA = Object.keys(a);
            const keysB = Object.keys(b);

            if (keysA.length !== keysB.length) return false;

            return keysA.every(key => this.deepEqual(a[key], b[key]));
        }

        return false;
    }
}
