# Gameplay Engine Module - Usage Guide

## Overview

The Gameplay Engine provides a modular, extensible system for gamified learning with support for multiple game types, evaluation, XP rewards, and retry logic.

## Quick Start

### 1. Starting a Game

```typescript
// Client-side code (e.g., in a React component)
const startGame = async (lessonId: string) => {
  const response = await fetch('/api/game/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      lessonId,
      gameType: 'concept_puzzle', // or code_builder, challenge_mode, debug_mission
    }),
    credentials: 'include',
  });

  const { sessionId, gameState } = await response.json();
  return { sessionId, gameState };
};
```

### 2. Submitting an Answer

```typescript
const submitAnswer = async (sessionId: string, answer: any) => {
  const response = await fetch('/api/game/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId,
      answer,
      timeSpent: 30, // seconds
    }),
    credentials: 'include',
  });

  const feedback = await response.json();
  // feedback contains: { correct, feedbackMessage, xpAwarded, nextAction, hints, ... }
  return feedback;
};
```

### 3. Getting Game State

```typescript
const getGameState = async (sessionId: string) => {
  const response = await fetch(`/api/game/${sessionId}`, {
    credentials: 'include',
  });

  const { gameState } = await response.json();
  return gameState;
};
```

## Game Types

### Concept Puzzle
For MCQ, True/False, Pair Matching questions.

**Answer format**: String or array
```typescript
// Single answer
{ answer: "option_a" }

// Multiple answers
{ answer: ["option_a", "option_c"] }
```

### Code Builder
For code writing challenges.

**Answer format**: Object with code
```typescript
{
  answer: {
    code: "def hello():\n    print('Hello')",
    output: "Hello", // Optional: result after running code
  }
}
```

### Challenge Mode
Time-sensitive challenges with performance scoring.

**Answer format**: Object with completion time
```typescript
{
  answer: {
    answer: "correct_value",
    completionTime: 45, // seconds
  }
}
```

### Debug Mission
Find and fix bugs in code.

**Answer format**: Object with bug info and fix
```typescript
{
  answer: {
    bugLocation: "line 5",
    bugType: "syntax",
    fixedCode: "corrected code here",
    explanation: "Missing colon at end of if statement"
  }
}
```

## Server-Side Usage

### Direct Engine Usage

```typescript
import { createGameEngine, PrismaGameRepository, GameType } from '@/lib/game-engine';
import { prisma } from '@/lib/prisma';

// Create engine instance
const repository = new PrismaGameRepository(prisma);
const engine = createGameEngine(repository);

// Start game
const gameState = await engine.startGame({
  userId: 'user-123',
  lessonId: 'lesson-456',
  gameType: GameType.CODE_BUILDER,
});

// Submit action
const feedback = await engine.submitAction(
  {
    sessionId: gameState.sessionId,
    answer: { code: 'print("Hello")' },
    metadata: { timeSpent: 120 },
  },
  'print("Hello")', // correct answer
  5 // lesson difficulty (1-10)
);

console.log(feedback.feedbackMessage);
console.log(`XP Awarded: ${feedback.xpAwarded}`);
console.log(`Next Action: ${feedback.nextAction}`); // 'next', 'retry', or 'guided_help'
```

## Extending the System

### Adding a New Game Type

1. **Add to enum** (`lib/game-engine/game-state.ts`):
```typescript
export enum GameType {
  // existing...
  MY_NEW_GAME = 'my_new_game',
}
```

2. **Create evaluator** (`lib/game-engine/evaluators/my-new-game.ts`):
```typescript
import { BaseEvaluator } from './base-evaluator';
import { EvaluationResult } from '../game-state';

export class MyNewGameEvaluator extends BaseEvaluator {
  evaluate(answer: any, correctAnswer: any): EvaluationResult {
    const isCorrect = // your logic here
    
    return {
      correct: isCorrect,
      feedback: isCorrect ? 'Correct!' : 'Try again',
      hints: isCorrect ? undefined : ['Hint 1', 'Hint 2'],
    };
  }

  generateHints(answer: any, correctAnswer: any): string[] {
    return ['Helpful hint here'];
  }
}
```

3. **Register evaluator** (`lib/game-engine/evaluators/index.ts`):
```typescript
evaluatorRegistry.set(GameType.MY_NEW_GAME, () => new MyNewGameEvaluator());
```

4. **Update config** (`lib/game-engine/game-config.ts`):
```typescript
export const MAX_ATTEMPTS: Record<GameType, number> = {
  // existing...
  [GameType.MY_NEW_GAME]: 3,
};
```

5. **Update Prisma schema** and run migration:
```prisma
enum GameType {
  // existing...
  MY_NEW_GAME
}
```

```bash
npx prisma migrate dev --name add-my-new-game
```

### Custom XP Calculation

Modify `lib/game-engine/reward-calculator.ts`:

```typescript
export function calculateXP(
  gameState: GameState,
  lessonDifficulty: number,
  evaluationResult: EvaluationResult
): number {
  // Your custom logic
  const baseXP = lessonDifficulty * 15; // custom multiplier
  
  // Apply custom bonuses
  let finalXP = baseXP;
  if (gameState.attempts === 1) {
    finalXP *= 1.5; // bigger bonus
  }
  
  return Math.round(finalXP);
}
```

## Configuration

All game behavior can be configured in `lib/game-engine/game-config.ts`:

```typescript
// Max attempts per game type
export const MAX_ATTEMPTS: Record<GameType, number> = {
  [GameType.CONCEPT_PUZZLE]: 3,
  // ...
};

// XP multipliers
export const XP_MULTIPLIERS = {
  FIRST_ATTEMPT_CORRECT: 1.2,
  RETRY_CORRECT: 1.0,
  FAILED_PARTIAL: 0.5,
  // ...
};

// Time limits (seconds)
export const TIME_LIMITS: Record<GameType, number | undefined> = {
  [GameType.CHALLENGE_MODE]: 180,
  // ...
};
```

## API Reference

### POST /api/game/start

Start a new game session.

**Request:**
```json
{
  "lessonId": "lesson-uuid",
  "gameType": "concept_puzzle"
}
```

**Response:**
```json
{
  "sessionId": "session-uuid",
  "gameState": {
    "sessionId": "session-uuid",
    "userId": "user-uuid",
    "lessonId": "lesson-uuid",
"gameType": "concept_puzzle",
    "status": "active",
    "attempts": 0,
    "score": 0,
    "timeSpent": 0,
    "hintsUsed": 0,
    "startedAt": "2026-02-17T08:00:00.000Z"
  }
}
```

### POST /api/game/action

Submit an answer/action.

**Request:**
```json
{
  "sessionId": "session-uuid",
  "answer": "your answer",
  "timeSpent": 30
}
```

**Response:**
```json
{
  "correct": true,
  "feedbackMessage": "Harika! Doğru cevap! 🎉\n\n🌟 **12 XP** kazandınız!\n✨ İlk denemede doğru! Mükemmel! 🎯",
  "xpAwarded": 12,
  "nextAction": "next",
  "currentScore": 100,
  "attemptsRemaining": 2,
  "hints": null,
  "gameState": { ... }
}
```

### GET /api/game/:sessionId

Get current game state.

**Response:**
```json
{
  "gameState": { ... }
}
```

## Testing Workflow

1. **Start dev server**: `npm run dev`
2. **Navigate to lesson**: `/ders/[lessonId]`
3. **Test scenarios**:
   - Submit correct answer on first try → verify XP bonus
   - Submit wrong answer → verify retry option
   - Use retry → verify reduced XP
   - Exceed max attempts → verify guided help

4. **Check database**:
```bash
npx prisma studio
```

Look for:
- `game_sessions` table with your sessions
- `game_actions` table with attempt records
- `xp_logs` table with XP awards

## Troubleshooting

### "Game session not found"
- Ensure you're using the correct sessionId returned from `/api/game/start`
- Check database for session existence

### "No questions found for lesson"
- Verify the lesson has questions attached
- Check `questions` relation in Prisma

### XP not awarded
- Check `xp_logs` table
- Verify evaluationResult.correct is true
- Check lessonDifficulty is set correctly

### Type errors after migration
- Run `npx prisma generate` to regenerate Prisma client
- Restart TypeScript server in your IDE
