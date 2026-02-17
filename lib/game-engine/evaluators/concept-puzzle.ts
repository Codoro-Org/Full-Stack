/**
 * Concept Puzzle Evaluator
 * 
 * Evaluates concept-based questions like MCQ, True/False, Pair Matching
 */

import { BaseEvaluator, EvaluationContext } from './base-evaluator';
import { EvaluationResult } from '../game-state';

/**
 * Evaluator for concept puzzle game type
 */
export class ConceptPuzzleEvaluator extends BaseEvaluator {
    evaluate(
        answer: any,
        correctAnswer: any,
        context?: EvaluationContext
    ): EvaluationResult {
        const normalizedAnswer = this.normalizeAnswer(answer);
        const normalizedCorrect = this.normalizeAnswer(correctAnswer);

        // Support multiple correct answers (array)
        const isCorrect = this.compareAnswers(normalizedAnswer, normalizedCorrect);

        return {
            correct: isCorrect,
            feedback: isCorrect
                ? this.getPositiveFeedback()
                : this.getNegativeFeedback(normalizedAnswer, normalizedCorrect),
            hints: isCorrect ? undefined : this.generateHints(answer, correctAnswer),
        };
    }

    generateHints(answer: any, correctAnswer: any): string[] {
        const hints: string[] = [];

        // Generic hint for concept puzzles
        hints.push('Soruyu dikkatlice tekrar okuyun.');
        hints.push('Anahtar kelimelere dikkat edin.');

        return hints;
    }

    /**
     * Compare answers, supporting single values or arrays
     */
    private compareAnswers(answer: any, correctAnswer: any): boolean {
        // If correct answer is an array, check if user answer is in the array
        if (Array.isArray(correctAnswer)) {
            return correctAnswer.some((correct) =>
                this.deepEqual(answer, correct)
            );
        }

        // Support array answers (e.g., multiple selections)
        if (Array.isArray(answer)) {
            if (!Array.isArray(correctAnswer)) {
                return false;
            }
            // Both are arrays - compare as sets
            return this.arraysEqual(answer, correctAnswer);
        }

        // Simple equality
        return this.deepEqual(answer, correctAnswer);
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

    /**
     * Compare two arrays (order-independent)
     */
    private arraysEqual(arr1: any[], arr2: any[]): boolean {
        if (arr1.length !== arr2.length) return false;

        const sorted1 = [...arr1].sort();
        const sorted2 = [...arr2].sort();

        return sorted1.every((val, idx) => this.deepEqual(val, sorted2[idx]));
    }

    /**
     * Get positive feedback message
     */
    private getPositiveFeedback(): string {
        const messages = [
            'Harika! Doğru cevap! 🎉',
            'Mükemmel! Konuyu çok iyi anlamışsın! ⭐',
            'Süper! Devam et! 🚀',
            'Aferin! Doğru cevap! ✨',
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }

    /**
     * Get negative feedback message
     */
    private getNegativeFeedback(answer: any, correctAnswer: any): string {
        return 'Cevabınız doğru değil. Tekrar deneyin! 💪';
    }

    /**
     * Normalize answer for comparison
     */
    protected normalizeAnswer(answer: any): any {
        if (typeof answer === 'string') {
            return answer.trim().toLowerCase();
        }
        if (Array.isArray(answer)) {
            return answer.map(a => this.normalizeAnswer(a));
        }
        return answer;
    }
}
