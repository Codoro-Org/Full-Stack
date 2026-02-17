/**
 * Calculate the level based on total XP
 * Formula: level = floor(sqrt(totalXP / 100))
 * This provides a gradual progression where each level requires more XP
 * 
 * Examples:
 * - 0 XP = Level 0
 * - 100 XP = Level 1
 * - 400 XP = Level 2
 * - 900 XP = Level 3
 * - 1600 XP = Level 4
 */
export function calculateLevel(totalXP: number): number {
    if (totalXP < 0) return 0;
    return Math.floor(Math.sqrt(totalXP / 100));
}

/**
 * Calculate XP required for a specific level
 * Formula: xpRequired = level^2 * 100
 */
export function xpRequiredForLevel(level: number): number {
    return level * level * 100;
}

/**
 * Get XP progress within current level
 * Returns percentage (0-100) of progress toward next level
 */
export function getLevelProgress(totalXP: number): {
    currentLevel: number;
    nextLevel: number;
    xpInCurrentLevel: number;
    xpRequiredForNext: number;
    progressPercentage: number;
} {
    const currentLevel = calculateLevel(totalXP);
    const nextLevel = currentLevel + 1;

    const xpForCurrentLevel = xpRequiredForLevel(currentLevel);
    const xpForNextLevel = xpRequiredForLevel(nextLevel);

    const xpInCurrentLevel = totalXP - xpForCurrentLevel;
    const xpRequiredForNext = xpForNextLevel - xpForCurrentLevel;

    const progressPercentage = (xpInCurrentLevel / xpRequiredForNext) * 100;

    return {
        currentLevel,
        nextLevel,
        xpInCurrentLevel,
        xpRequiredForNext,
        progressPercentage: Math.min(100, Math.max(0, progressPercentage)),
    };
}
