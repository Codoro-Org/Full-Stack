/**
 * Code Builder Evaluator
 * 
 * Evaluates code challenges where students write code
 */

import { BaseEvaluator, EvaluationContext } from './base-evaluator';
import { EvaluationResult, ErrorType } from '../game-state';

/**
 * Code answer structure
 */
export interface CodeAnswer {
    code: string;
    output?: string; // Output from execution (if run)
    language?: string; // python, javascript, etc.
}

/**
 * Expected code result
 */
export interface CodeExpectation {
    expectedOutput?: string; // Expected output
    testCases?: Array<{
        input?: any;
        expectedOutput: any;
    }>;
    mustContain?: string[]; // Code must contain these keywords/patterns
    mustNotContain?: string[]; // Code must NOT contain these
}

/**
 * Evaluator for code builder game type
 */
export class CodeBuilderEvaluator extends BaseEvaluator {
    async evaluate(
        answer: CodeAnswer | string,
        correctAnswer: CodeExpectation,
        context?: EvaluationContext
    ): Promise<EvaluationResult> {
        // Normalize answer
        const codeAnswer = typeof answer === 'string'
            ? { code: answer }
            : answer;

        // Check for syntax errors first
        const syntaxCheck = this.checkSyntax(codeAnswer.code);
        if (syntaxCheck.hasError) {
            return {
                correct: false,
                feedback: syntaxCheck.message,
                errorType: ErrorType.SYNTAX,
                hints: this.generateSyntaxHints(syntaxCheck.error),
            };
        }

        // Check code requirements (must contain/not contain)
        const requirementCheck = this.checkRequirements(
            codeAnswer.code,
            correctAnswer
        );
        if (!requirementCheck.passed) {
            return {
                correct: false,
                feedback: requirementCheck.message,
                errorType: ErrorType.LOGIC,
                hints: requirementCheck.hints,
            };
        }

        // Check output if available
        if (codeAnswer.output !== undefined && correctAnswer.expectedOutput !== undefined) {
            const outputCorrect = this.compareOutput(
                codeAnswer.output,
                correctAnswer.expectedOutput
            );

            return {
                correct: outputCorrect,
                feedback: outputCorrect
                    ? 'Harika! Kodunuz doğru çalışıyor! 🎉'
                    : 'Kod çalışıyor ancak beklenen çıktıyı vermiyor. Mantık hatası olabilir.',
                errorType: outputCorrect ? undefined : ErrorType.LOGIC,
                hints: outputCorrect ? undefined : this.generateOutputHints(
                    codeAnswer.output,
                    correctAnswer.expectedOutput
                ),
            };
        }

        // If we only have test cases
        if (correctAnswer.testCases && correctAnswer.testCases.length > 0) {
            return {
                correct: false,
                feedback: 'Kodu çalıştırıp sonuçları kontrol edin.',
                hints: ['Kodunuzu "Çalıştır" butonuna basarak test edin.'],
            };
        }

        // Default: cannot fully evaluate without output
        // Consider it correct if requirements passed
        return {
            correct: true,
            feedback: 'Kod gereksinimleri karşılıyor. Çalıştırarak test edin! ✅',
            partialCredit: 0.8, // Give partial credit
        };
    }

    generateHints(answer: any, correctAnswer: any): string[] {
        const hints: string[] = [];
        const codeAnswer = typeof answer === 'string' ? { code: answer } : answer;

        // Generic coding hints
        if (codeAnswer.code.length < 10) {
            hints.push('Çözüm için daha fazla kod yazmanız gerekebilir.');
        }

        hints.push('Kodunuzu adım adım düşünün.');
        hints.push('Örnek senaryoları kağıt üzerinde test edin.');

        return hints;
    }

    /**
     * Check for syntax errors
     */
    private checkSyntax(code: string): { hasError: boolean; message: string; error?: string } {
        // Basic syntax checks (could be enhanced with actual parser)

        // Check for common Python syntax errors
        const lines = code.split('\n');

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // Check for unclosed strings
            if (this.hasUnclosedString(line)) {
                return {
                    hasError: true,
                    message: `Satır ${i + 1}: Kapatılmamış string bulundu.`,
                    error: 'unclosed_string',
                };
            }

            // Check for unmatched parentheses
            if (this.hasUnmatchedParentheses(line)) {
                return {
                    hasError: true,
                    message: `Satır ${i + 1}: Parantezler eşleşmiyor.`,
                    error: 'unmatched_parentheses',
                };
            }
        }

        return { hasError: false, message: '' };
    }

    /**
     * Check if line has unclosed string
     */
    private hasUnclosedString(line: string): boolean {
        const singleQuotes = (line.match(/'/g) || []).length;
        const doubleQuotes = (line.match(/"/g) || []).length;

        // Simple check: odd number of quotes
        return singleQuotes % 2 !== 0 || doubleQuotes % 2 !== 0;
    }

    /**
     * Check if line has unmatched parentheses
     */
    private hasUnmatchedParentheses(line: string): boolean {
        let count = 0;
        for (const char of line) {
            if (char === '(') count++;
            if (char === ')') count--;
            if (count < 0) return true; // Closing before opening
        }
        return count !== 0;
    }

    /**
     * Check code requirements
     */
    private checkRequirements(
        code: string,
        correctAnswer: CodeExpectation
    ): { passed: boolean; message: string; hints: string[] } {
        const hints: string[] = [];

        // Check must contain
        if (correctAnswer.mustContain) {
            for (const keyword of correctAnswer.mustContain) {
                if (!code.includes(keyword)) {
                    return {
                        passed: false,
                        message: `Kodunuzda "${keyword}" kullanmanız gerekiyor.`,
                        hints: [`"${keyword}" anahtar kelimesini kullanmayı deneyin.`],
                    };
                }
            }
        }

        // Check must not contain
        if (correctAnswer.mustNotContain) {
            for (const keyword of correctAnswer.mustNotContain) {
                if (code.includes(keyword)) {
                    return {
                        passed: false,
                        message: `Kodunuzda "${keyword}" kullanmamalısınız.`,
                        hints: [`"${keyword}" kullanmadan alternatif bir yol deneyin.`],
                    };
                }
            }
        }

        return { passed: true, message: '', hints: [] };
    }

    /**
     * Compare code output
     */
    private compareOutput(actual: string, expected: string): boolean {
        // Normalize whitespace and compare
        const normalizedActual = actual.trim().replace(/\s+/g, ' ');
        const normalizedExpected = expected.trim().replace(/\s+/g, ' ');

        return normalizedActual === normalizedExpected;
    }

    /**
     * Generate syntax-specific hints
     */
    private generateSyntaxHints(error?: string): string[] {
        const hints: string[] = [];

        if (error === 'unclosed_string') {
            hints.push('String\'leri açtığınızda kapatmayı unutmayın (örn: "metin").');
        } else if (error === 'unmatched_parentheses') {
            hints.push('Her açılan parantez için bir kapanış parantezi olmalı.');
        } else {
            hints.push('Kod yazımını kontrol edin.');
        }

        return hints;
    }

    /**
     * Generate output comparison hints
     */
    private generateOutputHints(actual: string, expected: string): string[] {
        const hints: string[] = [];

        hints.push(`Beklenen çıktı: "${expected}"`);
        hints.push(`Sizin çıktınız: "${actual}"`);
        hints.push('Mantık hatası olup olmadığını kontrol edin.');

        return hints;
    }
}
