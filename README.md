# Codoro Backend MVP

A gamified learning platform for software education, built with Next.js, PostgreSQL, and Prisma.

## Features

- 🔐 Secure authentication with encrypted emails and hashed passwords
- 📚 Turkish programming course content
- 📈 Progress tracking with lesson unlocking
- 🎮 Gamification (XP, levels, streaks)
- 👨‍👩‍👧 Parent-child account management
- 🔒 Field-level encryption for sensitive data
- 📊 Analytics event tracking

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Custom session-based auth
- **Encryption**: AES-256-GCM for sensitive fields, bcrypt for passwords
- **Validation**: Zod schemas
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and update:
   - `DATABASE_URL` with your PostgreSQL connection string
   - `ENCRYPTION_KEY` with a 32-byte hex key (generated with `openssl rand -hex 32`)
   - `SESSION_SECRET` with a random secret (generated with `openssl rand -base64 32`)

### 3. Database Setup (SQLite)

For local development, we use **SQLite** to avoid complex PostgreSQL setup.

1.  **Initialize Database**:
    ```bash
    npx prisma migrate dev --name init
    ```

2.  **Seed Data**:
    ```bash
    npx prisma db seed
    ```

    This creates the `dev.db` file with:
    - Admin: `admin@codoro.com` / `Admin123!`
    - Student: `ogrenci@test.com` / `Test1234!`
    - Parent: `ebeveyn@test.com` / `Test1234!`

6. Start the development server:
   ```bash
   npm run dev
   ```

The server will be running at http://localhost:3000

## Test Accounts

After seeding, you can use these accounts:

- **Student**: ogrenci@test.com / Test1234!
- **Parent**: ebeveyn@test.com / Test1234!
- **Admin**: admin@codoro.com / Admin123!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### User & Profile
- `GET /api/me` - Get current user
- `PATCH /api/profile` - Update profile

### Content
- `GET /api/courses` - List all courses
- `GET /api/modules/:id` - Get modules for a course
- `GET /api/lessons/:id` - Get lesson with questions

### Progress
- `POST /api/lesson/start` - Start a lesson
- `POST /api/lesson/complete` - Complete lesson with answers
- `GET /api/progress` - Get user progress

### Gamification
- `GET /api/xp` - Get user XP and level
- `GET /api/streak` - Get user streak

### Parent Controls
- `POST /api/parent/link-child` - Link child account
- `GET /api/parent/child-progress?childId=...` - View child progress

## Project Structure

```
├── app/
│   ├── actions/          # Server actions
│   │   ├── auth.ts
│   │   ├── content.ts
│   │   ├── progress.ts
│   │   ├── gamification.ts
│   │   └── parent.ts
│   └── api/              # REST API routes
├── lib/
│   ├── prisma.ts         # Prisma client
│   ├── encryption.ts     # AES-256-GCM encryption
│   ├── password.ts       # bcrypt hashing
│   ├── session.ts        # Session management
│   ├── validation.ts     # Zod schemas
│   ├── level.ts          # Level calculation
│   ├── scoring.ts        # Score calculation
│   ├── unlock.ts         # Lesson unlock logic
│   └── analytics.ts      # Event logging
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
└── package.json
```

## Security

- **Passwords**: Hashed with bcrypt (12 salt rounds)
- **Emails**: Encrypted with AES-256-GCM
- **Correct Answers**: Encrypted with AES-256-GCM
- **Sessions**: HTTP-only cookies
- **API**: All endpoints require authentication (except login/register)

## Development

```bash
# Run development server
npm run dev

# Prisma commands
npx prisma studio          # Open Prisma Studio
npx prisma migrate dev     # Create new migration
npx prisma db seed         # Seed database
npx prisma generate        # Generate Prisma Client

# Build for production
npm run build
npm start
```

## License

MIT
