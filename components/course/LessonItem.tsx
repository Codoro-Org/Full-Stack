import { Button } from '@/components/ui/button';
import { Check, Lock, Star, Play } from 'lucide-react';
import Link from 'next/link';
import type { Lesson } from '@/lib/types';
import { tr } from '@/lib/tr';
import { cn } from '@/lib/utils'; // Assuming you have a cn utility (standard in shadcn)

interface LessonItemProps {
    lesson: Lesson;
    index: number;
}

export function LessonItem({ lesson, index }: LessonItemProps) {
    const status = lesson.userProgress?.status || 'LOCKED';
    const isLocked = status === 'LOCKED';
    const isCompleted = status === 'COMPLETED';
    const isUnlocked = status === 'UNLOCKED';

    return (
        <div className="relative flex items-center justify-center py-4">
            {/* Connector Line (visual only, handled by parent/layout usually, but we can add dots here) */}

            <div className="flex flex-col items-center z-10">
                <Link
                    href={isLocked ? '#' : `/ders/${lesson.id}`}
                    className={cn(
                        "relative flex items-center justify-center w-16 h-16 rounded-full border-b-4 transition-all transform active:scale-95 active:border-b-0",
                        isLocked
                            ? "bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700"
                            : isCompleted
                                ? "bg-yellow-400 border-yellow-600 text-white hover:bg-yellow-300" // Completed = Gold
                                : "bg-indigo-500 border-indigo-700 text-white hover:bg-indigo-400" // Current/Unlocked
                    )}
                >
                    {isCompleted ? (
                        <Check size={32} strokeWidth={3} />
                    ) : isLocked ? (
                        <Lock size={24} />
                    ) : (
                        <Star size={32} fill="currentColor" />
                    )}

                    {/* Floating Start tooltip/badge for current lesson */}
                    {isUnlocked && (
                        <div className="absolute -top-10 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-3 py-1 rounded-xl shadow-lg border border-indigo-100 dark:border-indigo-900 animate-bounce">
                            {tr.courses.start}
                        </div>
                    )}
                </Link>

                <span className={cn(
                    "mt-2 text-sm font-medium text-center max-w-[120px]",
                    isLocked ? "text-gray-400" : "text-gray-700 dark:text-gray-300"
                )}>
                    {lesson.title}
                </span>
            </div>
        </div>
    );
}
