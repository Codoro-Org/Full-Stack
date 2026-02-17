/**
 * Feedback Generator
 * 
 * Generates structured, localized feedback for player actions
 */

import {
    GameState,
    GameStatus,
    EvaluationResult,
    FeedbackResponse,
    NextAction,
} from './game-state';
import {
    getMaxAttempts,
    shouldTriggerGuidedHelp,
    shouldOfferHint,
    SCORE_THRESHOLDS,
} from './game-config';

/**
 * Generate feedback response for a player action
 */
export function generateFeedback(
    gameState: GameState,
    evaluationResult: EvaluationResult,
    xpAwarded: number
): FeedbackResponse {
    const attemptsRemaining = getMaxAttempts(gameState.gameType) - gameState.attempts;

    // Determine next action
    const nextAction = determineNextAction(gameState, evaluationResult);

    // Generate contextual feedback message
    const feedbackMessage = generateFeedbackMessage(
        gameState,
        evaluationResult,
        nextAction,
        xpAwarded
    );

    // Include hints if appropriate
    const hints = shouldIncludeHints(gameState, evaluationResult, nextAction)
        ? evaluationResult.hints
        : undefined;

    return {
        correct: evaluationResult.correct,
        feedbackMessage,
        xpAwarded,
        nextAction,
        currentScore: gameState.score,
        attemptsRemaining,
        hints,
        gameState,
    };
}

/**
 * Determine next action based on game state and evaluation
 */
function determineNextAction(
    gameState: GameState,
    evaluationResult: EvaluationResult
): NextAction {
    // If correct, move to next
    if (evaluationResult.correct) {
        return NextAction.NEXT;
    }

    // If max attempts reached, trigger guided help
    if (shouldTriggerGuidedHelp(gameState.attempts, gameState.gameType)) {
        return NextAction.GUIDED_HELP;
    }

    // Otherwise, allow retry
    return NextAction.RETRY;
}

/**
 * Generate contextual feedback message
 */
function generateFeedbackMessage(
    gameState: GameState,
    evaluationResult: EvaluationResult,
    nextAction: NextAction,
    xpAwarded: number
): string {
    const parts: string[] = [];

    // Add evaluation feedback
    parts.push(evaluationResult.feedback);

    // Add XP information
    if (evaluationResult.correct) {
        parts.push(`\n\n🌟 **${xpAwarded} XP** kazandınız!`);

        // Add performance comment
        if (gameState.attempts === 1) {
            parts.push('\n✨ İlk denemede doğru! Mükemmel! 🎯');
        } else if (gameState.attempts === 2) {
            parts.push('\n👏 İkinci denemede başardınız!');
        } else {
            parts.push('\n💪 Denemeleriniz sonuç verdi!');
        }
    } else {
        // Incorrect answer
        if (nextAction === NextAction.GUIDED_HELP) {
            parts.push('\n\n📚 Deneme hakkınız bitti. Rehberli yardım başlatılıyor...');
        } else {
            const remaining = getMaxAttempts(gameState.gameType) - gameState.attempts;
            parts.push(`\n\n🔄 ${remaining} deneme hakkınız kaldı.`);
        }
    }

    // Add error-specific guidance
    if (evaluationResult.errorType) {
        parts.push(`\n\n${getErrorTypeMessage(evaluationResult.errorType)}`);
    }

    return parts.join('');
}

/**
 * Check if hints should be included in response
 */
function shouldIncludeHints(
    gameState: GameState,
    evaluationResult: EvaluationResult,
    nextAction: NextAction
): boolean {
    // Don't show hints if correct
    if (evaluationResult.correct) {
        return false;
    }

    // Show hints if we're offering retry and hint is available
    if (nextAction === NextAction.RETRY) {
        return shouldOfferHint(gameState.attempts, gameState.hintsUsed);
    }

    // Show hints for guided help
    return nextAction === NextAction.GUIDED_HELP;
}

/**
 * Get message for error type
 */
function getErrorTypeMessage(errorType: string): string {
    const messages: Record<string, string> = {
        syntax: '⚠️ Sözdizimi hatası: Kod yazımını kontrol edin.',
        logic: '🤔 Mantık hatası: Kodunuzun mantığını gözden geçirin.',
        timeout: '⏰ Zaman aşımı: Daha hızlı bir çözüm deneyin.',
        runtime: '💥 Çalışma hatası: Kodunuz çalışırken hata verdi.',
    };

    return messages[errorType] || '❌ Bir hata oluştu.';
}

/**
 * Generate encouragement message based on score
 */
export function generateEncouragement(score: number): string {
    if (score >= SCORE_THRESHOLDS.EXCELLENT) {
        return 'Mükemmel performans! 🌟';
    } else if (score >= SCORE_THRESHOLDS.GOOD) {
        return 'Harika iş çıkardınız! 👏';
    } else if (score >= SCORE_THRESHOLDS.PASS) {
        return 'Tebrikler, başardınız! ✅';
    } else {
        return 'Devam edin, gelişiyorsunuz! 💪';
    }
}

/**
 * Generate completion summary
 */
export function generateCompletionSummary(
    gameState: GameState,
    totalXP: number
): string {
    const parts: string[] = [];

    parts.push('🎉 **Ders Tamamlandı!**\n');
    parts.push(`📊 Skor: ${gameState.score}%`);
    parts.push(`🌟 Kazanılan XP: ${totalXP}`);
    parts.push(`🎯 Deneme Sayısı: ${gameState.attempts}`);

    if (gameState.hintsUsed > 0) {
        parts.push(`💡 Kullanılan İpucu: ${gameState.hintsUsed}`);
    }

    const timeMinutes = Math.floor(gameState.timeSpent / 60);
    const timeSeconds = gameState.timeSpent % 60;
    parts.push(`⏱️ Süre: ${timeMinutes}d ${timeSeconds}s`);

    parts.push(`\n${generateEncouragement(gameState.score)}`);

    return parts.join('\n');
}
