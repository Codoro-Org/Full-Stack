// API Response Types
export interface User {
    id: string;
    email: string;
    role: 'STUDENT' | 'PARENT' | 'ADMIN';
    profile: Profile;
}

export interface Profile {
    id: string;
    displayName: string;
    age: number;
    avatar?: string | null;
    language: string;
}

export interface Course {
    id: string;
    title: string;
    description: string;
    language: string;
    isPublished: boolean;
    _count?: {
        modules: number;
    };
}

export interface Module {
    id: string;
    courseId: string;
    title: string;
    description: string;
    order: number;
    _count?: {
        lessons: number;
    };
}

export interface Lesson {
    id: string;
    moduleId: string;
    title: string;
    description: string;
    order: number;
    xpReward: number;
    requiredScore: number;
    questions?: Question[];
    userProgress?: UserProgress;
}

export interface Question {
    id: string;
    lessonId: string;
    type: 'MCQ' | 'CODE' | 'TRUE_FALSE' | 'DRAG_AND_DROP' | 'FILL_IN_THE_BLANK' | 'PAIR_MATCHING';
    content: any; // JSON content
    order: number;
}

export interface UserProgress {
    id: string;
    userId: string;
    lessonId: string;
    status: 'LOCKED' | 'UNLOCKED' | 'COMPLETED';
    score?: number | null;
    attempts: number;
    completedAt?: Date | null;
}

export interface XPData {
    totalXP: number;
    level: number;
    xpForCurrentLevel: number;
    xpForNextLevel: number;
    progressToNextLevel: number;
}

export interface StreakData {
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: Date | null;
}

export interface LessonCompletionResult {
    success: boolean;
    score: number;
    passed: boolean;
    xpAwarded: number;
    newStreak: number;
    nextLessonId?: string | null;
    message: string;
}

export interface Answer {
    questionId: string;
    answer: string;
}

export interface ProgressSummary {
    courseId: string;
    courseTitle: string;
    totalLessons: number;
    completedLessons: number;
    progress: number;
}

export interface ChildProgress {
    child: User;
    totalXP: number;
    level: number;
    currentStreak: number;
    completedLessons: number;
    recentActivity: UserProgress[];
}

// API Request Types
export interface RegisterData {
    email: string;
    password: string;
    displayName: string;
    age: number;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface CompleteLessonData {
    lessonId: string;
    answers: Answer[];
}

export interface LinkChildData {
    childEmail: string;
}
