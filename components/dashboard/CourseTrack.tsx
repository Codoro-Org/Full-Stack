'use client';

import { useModules, useLessons } from '@/hooks/useContent';
import { useLessonProgress } from '@/hooks/useProgress';
import { cn } from '@/lib/utils';
import { tr } from '@/lib/tr';
import { Check, Star, Lock, Play } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { UserProgress } from '@/lib/types';

interface CourseTrackProps {
    courseId: string;
}

export function CourseTrack({ courseId }: CourseTrackProps) {
    const { data: modules, isLoading: modulesLoading } = useModules(courseId);

    // Fetch detailed lesson progress
    const { data: userProgress } = useLessonProgress();

    if (modulesLoading) {
        return <div className="space-y-4">{[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full" />)}</div>;
    }

    if (!modules || modules.length === 0) return <div>No modules found.</div>;

    const progressList = (userProgress as UserProgress[]) || [];

    return (
        <div className="space-y-12 py-8">
            {modules.map((module) => (
                <div key={module.id} className="relative">
                    {/* Module Header */}
                    <div className="mb-6 border-b pb-2">
                        <h2 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100">
                            {module.title}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            {module.description}
                        </p>
                    </div>

                    {/* Lessons Track (Stepping Stones) */}
                    <ModuleLessons moduleId={module.id} userProgress={progressList} />
                </div>
            ))}
        </div>
    );
}

function ModuleLessons({ moduleId, userProgress }: { moduleId: string, userProgress: UserProgress[] }) {
    const { data: lessons } = useLessons(moduleId);

    if (!lessons) return <div className="space-y-2"><Skeleton className="h-12 w-12 rounded-full" /></div>;

    return (
        <div className="flex flex-col items-center space-y-8 relative">
            {/* Connecting Line (visual only) */}
            <div className="absolute left-1/2 top-4 bottom-4 w-1 bg-gray-200 dark:bg-gray-800 -translate-x-1/2 -z-10" />

            {lessons.map((lesson, index) => {
                const statusEntry = userProgress.find(p => p.lessonId === lesson.id);
                // Logic for unlocking: 
                // 1. If status exists, use it.
                // 2. If it's the very first lesson of the module (and first module), it might be default unlocked if backend didn't create progress yet.
                // However, backend `startLesson` ensures creation. 
                // For visualization, we treat 'LOCKED' as default.

                const status = statusEntry ? statusEntry.status : 'LOCKED';

                // Hack: If no progress at all (new user), unlock the first lesson of the first module?
                // Ideally this is handled by seed or backend. visual fallback:
                // const isFirst = index === 0; // simplistic

                const isCompleted = status === 'COMPLETED';
                const isUnlocked = status === 'UNLOCKED' || status === 'COMPLETED';
                const isStatusUnlocked = status === 'UNLOCKED';

                // Visual determination of "Current" lesson (the one to play next)
                // It's the first UNLOCKED lesson user encounters? 
                // Or just isUnlocked but not Completed?
                const isCurrent = isStatusUnlocked;

                return (
                    <Link
                        key={lesson.id}
                        href={`/ders/${lesson.id}`}
                        className={cn(
                            "relative group",
                            !isUnlocked && "pointer-events-none"
                        )}
                    >
                        {/* Circle Button */}
                        <div className={cn(
                            "w-20 h-20 rounded-full flex items-center justify-center border-b-4 transition-all transform active:border-b-0 active:translate-y-1 z-10 relative",
                            isCompleted
                                ? "bg-yellow-400 border-yellow-600"
                                : isCurrent
                                    ? "bg-green-500 border-green-700"
                                    : "bg-gray-200 border-gray-300 dark:bg-gray-800 dark:border-gray-700"
                        )}>
                            {isCompleted ? (
                                <Check size={32} className="text-yellow-700" strokeWidth={4} />
                            ) : isCurrent ? (
                                <Play size={32} className="text-white fill-current" />
                            ) : (
                                <Lock size={24} className="text-gray-400 dark:text-gray-600" />
                            )}

                            {/* Floating Start/Continue Dialog for Current Lesson */}
                            {isCurrent && (
                                <div className="absolute -top-12 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 px-3 py-1 rounded-xl shadow-sm whitespace-nowrap animate-bounce">
                                    <span className="text-indigo-600 font-bold uppercase text-xs">
                                        {tr.lesson?.start || "START"}
                                    </span>
                                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-gray-800 border-b-2 border-r-2 border-gray-200 dark:border-gray-700 transform rotate-45"></div>
                                </div>
                            )}
                        </div>

                        {/* Lesson Title Tooltip/Label */}
                        <div className="absolute left-24 top-1/2 -translate-y-1/2 w-48 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs p-2 rounded hidden md:block z-20 pointer-events-none">
                            {lesson.title}
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
