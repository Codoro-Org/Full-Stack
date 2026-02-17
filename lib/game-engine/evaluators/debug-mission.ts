/**
 * Debug Mission Evaluator
 * 
 * Evaluates debugging challenges where students find and fix bugs
 */

import { BaseEvaluator, EvaluationContext } from './base-evaluator';
import { EvaluationResult, ErrorType } from '../game-state';

/**
 * Debug mission answer structure
 */
export interface DebugAnswer {
    bugLocation?: string; // Line number or description
    bugType?: string; // Type of bug identified
    fixedCode: string; // The corrected code
    explanation?: string; // Student's explanation of the bug
}

/**
 * Expected debug solution
 */
export interface DebugExpectation {
    bugLocation: string; // Where the bug is
    bugType: string; // Type of bug
    correctCode: string; // The correct code
    testOutput?: string; // Expected output after fix
}

/**
 * Evaluator for debug mission game type
 */
export class DebugMissionEvaluator extends BaseEvaluator {
    async evaluate(
        answer: DebugAnswer | string,
        correctAnswer: DebugExpectation,
        context?: EvaluationContext
    ): Promise<EvaluationResult> {
        // Normalize answer
        const debugAnswer = typeof answer === 'string'
            ? { fixedCode: answer }
            : answer;

        let score = 0;
        const feedback: string[] = [];
        const hints: string[] = [];

        // Step 1: Check if bug location identified (20%)
        if (debugAnswer.bugLocation) {
            const locationCorrect = this.checkBugLocation(
                debugAnswer.bugLocation,
                correctAnswer.bugLocation
            );

            if (locationCorrect) {
                score += 0.2;
                feedback.push('✅ Hatanın yerini doğru buldunuz!');
            } else {
                feedback.push('❌ Hata konumu tam doğru değil.');
                hints.push(`İpucu: Hatayı ${correctAnswer.bugLocation} civarında arayın.`);
            }
        }

        // Step 2: Check if bug type identified (20%)
        if (debugAnswer.bugType) {
            const typeCorrect = this.normalizeAnswer(debugAnswer.bugType) ===
                this.normalizeAnswer(correctAnswer.bugType);

            if (typeCorrect) {
                score += 0.2;
                feedback.push('✅ Hata türünü doğru belirlediniz!');
            } else {
                feedback.push('❌ Hata türü tam doğru değil.');
                hints.push(`İpucu: Bu bir ${correctAnswer.bugType} hatası.`);
            }
        }

        // Step 3: Check if code is fixed (60%)
        const codeCorrect = this.checkCodeFix(
            debugAnswer.fixedCode,
            correctAnswer.correctCode
        );

        if (codeCorrect) {
            score += 0.6;
            feedback.push('✅ Kod düzeltmesi doğru!');
        } else {
            feedback.push('❌ Kod düzeltmesi tam doğru değil.');
            hints.push('Kodunuzu çalıştırıp test edin.');
            hints.push('Değişikliğinizin hatayı gerçekten çözdüğünden emin olun.');
        }

        // Overall evaluation
        const passed = score >= 0.6; // Need at least 60% (mainly need correct fix)

        return {
            correct: passed,
            feedback: feedback.join('\n'),
            errorType: passed ? undefined : ErrorType.LOGIC,
            partialCredit: score,
            hints: passed ? undefined : hints,
        };
    }

    generateHints(answer: any, correctAnswer: DebugExpectation): string[] {
        return [
            'Kodu satır satır okuyun.',
            'Hatanın türünü belirlemeye çalışın (sözdizimi mi, mantık mı?).',
            'Kodun ne yapması gerektiğini düşünün.',
            `İpucu: ${correctAnswer.bugLocation} bölümüne dikkat edin.`,
        ];
    }

    /**
     * Check if bug location is correctly identified
     */
    private checkBugLocation(answer: string, correct: string): boolean {
        const normalizedAnswer = this.normalizeAnswer(answer);
        const normalizedCorrect = this.normalizeAnswer(correct);

        // Allow partial match (e.g., "line 5" or "satır 5")
        return normalizedAnswer.includes(normalizedCorrect) ||
            normalizedCorrect.includes(normalizedAnswer);
    }

    /**
     * Check if code fix is correct
     */
    private checkCodeFix(fixedCode: string, correctCode: string): boolean {
        // Normalize whitespace and compare
        const normalizedFixed = this.normalizeCode(fixedCode);
        const normalizedCorrect = this.normalizeCode(correctCode);

        return normalizedFixed === normalizedCorrect;
    }

    /**
     * Normalize code for comparison
     */
    private normalizeCode(code: string): string {
        return code
            .trim()
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/\s*([{}\[\]();,])\s*/g, '$1') // Remove spaces around special chars
            .toLowerCase();
    }
}
