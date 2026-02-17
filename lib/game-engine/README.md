# Gameplay Engine Module

A modular, extensible gameplay engine for adaptive, gamified learning platforms.

## Features

✅ **Multiple Game Types**: Concept Puzzle, Code Builder, Challenge Mode, Debug Mission  
✅ **Consistent Game Loop**: START → INSTRUCTION → ACTION → EVALUATION → FEEDBACK → REWARD → NEXT/RETRY  
⚡ **Pluggable Evaluators**: Easy to add new game types  
🎯 **Smart XP Calculation**: Difficulty-based with bonuses for performance  
🔄 **Retry Logic**: Configurable max attempts with guided help  
💾 **Database Agnostic**: Repository pattern for any database  
🔌 **Framework Agnostic**: Works with any Node.js framework  

## Quick Start

```typescript
import { createGameEngine, PrismaGameRepository, GameType } from '@/lib/game-engine';
import { prisma } from '@/lib/prisma';

const repository = new PrismaGameRepository(prisma);
const engine = createGameEngine(repository);

// Start game
const gameState = await engine.startGame({
  userId: 'user-123',
  lessonId: 'lesson-456',
  gameType: GameType.CONCEPT_PUZZLE,
});

// Submit answer
const feedback = await engine.submitAction(
  {
    sessionId: gameState.sessionId,
    answer: 'option_a',
    metadata: { timeSpent: 30 },
  },
  'option_a', // correct answer
  5 // difficulty
);
```

## Structure

```
lib/game-engine/
├── game-state.ts              # Core type definitions
├── game-config.ts             # Configuration (max attempts, XP multipliers, etc.)
├── game-engine.ts             # Main GameEngine orchestrator
├── reward-calculator.ts       # XP calculation logic
├── feedback-generator.ts      # Feedback generation
├── evaluators/
│   ├── base-evaluator.ts      # Abstract evaluator interface
│   ├── concept-puzzle.ts      # MCQ/True-False evaluator
│   ├── code-builder.ts        # Code challenge evaluator
│   ├── challenge-mode.ts      # Timed challenge evaluator
│   ├── debug-mission.ts       # Debugging evaluator
│   └── index.ts               # Evaluator registry
├── repository/
│   ├── game-repository.interface.ts  # Abstract repository
│   └── prisma-game-repository.ts     # Prisma implementation
└── index.ts                   # Main exports
```

## Documentation

- **[USAGE.md](./USAGE.md)**: Complete usage guide with examples
- **[Implementation Plan](/home/ahmad-alshomaree/.gemini/antigravity/brain/4801b1fb-0d49-4d2a-a134-7fd393ad7332/implementation_plan.md)**: Architecture and design decisions

## API Endpoints

### `POST /api/game/start`
Initialize a new game session

### `POST /api/game/action`
Submit a player action/answer

### `GET /api/game/:sessionId`
Get current game state

See [USAGE.md](./USAGE.md) for detailed API documentation.

## Extending

Add new game types easily:

1. Create evaluator extending `BaseEvaluator`
2. Register in evaluator registry
3. Update configuration
4. Add to Prisma schema

See [USAGE.md](./USAGE.md#extending-the-system) for step-by-step guide.

## Testing

```bash
# Run Prisma migrations
npx prisma migrate dev

# Start dev server
npm run dev

# Open Prisma Studio to view data
npx prisma studio
```

Manual testing workflow in [USAGE.md](./USAGE.md#testing-workflow).

## License

Part of the Codoro platform.
