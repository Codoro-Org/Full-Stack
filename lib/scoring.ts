export interface Answer {
    questionId: string;
    answer: string;
}

export interface CorrectAnswer {
    questionId: string;
    correctAnswer: string;
}

/**
 * Calculate score based on correct answers
 * Returns percentage score (0-100)
 */
export function calculateScore(
    userAnswers: Answer[],
    correctAnswers: CorrectAnswer[]
): number {
    if (correctAnswers.length === 0) {
        return 0;
    }

    // Create a map of correct answers for quick lookup
    const correctAnswerMap = new Map(
        correctAnswers.map((ca) => [ca.questionId, ca.correctAnswer])
    );

    // Count correct user answers
    let correctCount = 0;
    for (const userAnswer of userAnswers) {
        const correct = correctAnswerMap.get(userAnswer.questionId);
        if (correct && normalizeAnswer(userAnswer.answer) === normalizeAnswer(correct)) {
            correctCount++;
        }
    }

    // Calculate percentage
    const score = (correctCount / correctAnswers.length) * 100;
    return Math.round(score);
}

/**
 * Normalize answer for comparison
 * Removes extra whitespace and converts to lowercase
 */
function normalizeAnswer(answer: string): string {
    return answer.trim().toLowerCase();
}

/**
 * Check if score meets required threshold
 */
export function meetsRequiredScore(score: number, requiredScore: number): boolean {
    return score >= requiredScore;
}
