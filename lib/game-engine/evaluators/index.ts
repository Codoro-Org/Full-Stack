/**
 * Evaluator Registry
 * 
 * Central registry for all game type evaluators
 */

import { GameType } from '../game-state';
import { BaseEvaluator } from './base-evaluator';
import { ConceptPuzzleEvaluator } from './concept-puzzle';
import { CodeBuilderEvaluator } from './code-builder';
import { ChallengeModeEvaluator } from './challenge-mode';
import { DebugMissionEvaluator } from './debug-mission';

/**
 * Evaluator registry mapping game types to evaluators
 */
const evaluatorRegistry = new Map<GameType, () => BaseEvaluator>();

// Register all evaluators
evaluatorRegistry.set(GameType.CONCEPT_PUZZLE, () => new ConceptPuzzleEvaluator());
evaluatorRegistry.set(GameType.CODE_BUILDER, () => new CodeBuilderEvaluator());
evaluatorRegistry.set(GameType.CHALLENGE_MODE, () => new ChallengeModeEvaluator());
evaluatorRegistry.set(GameType.DEBUG_MISSION, () => new DebugMissionEvaluator());

/**
 * Get evaluator for a specific game type
 */
export function getEvaluator(gameType: GameType): BaseEvaluator {
    const factory = evaluatorRegistry.get(gameType);

    if (!factory) {
        throw new Error(`No evaluator registered for game type: ${gameType}`);
    }

    return factory();
}

/**
 * Register a custom evaluator for a game type
 * Allows extending the system with new evaluators
 */
export function registerEvaluator(
    gameType: GameType,
    evaluatorFactory: () => BaseEvaluator
): void {
    evaluatorRegistry.set(gameType, evaluatorFactory);
}

/**
 * Check if an evaluator is registered for a game type
 */
export function hasEvaluator(gameType: GameType): boolean {
    return evaluatorRegistry.has(gameType);
}

// Export all evaluators for direct use if needed
export {
    BaseEvaluator,
    ConceptPuzzleEvaluator,
    CodeBuilderEvaluator,
    ChallengeModeEvaluator,
    DebugMissionEvaluator,
};
