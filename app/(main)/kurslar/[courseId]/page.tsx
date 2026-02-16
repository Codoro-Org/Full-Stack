'use client';

import { useParams } from 'next/navigation';
import { useModules, useLessons } from '@/hooks/useContent';
import { LessonItem } from '@/components/course/LessonItem';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { tr } from '@/lib/tr';
import type { Module, Lesson } from '@/lib/types';

export default function CourseDetailPage() {
    const params = useParams();
    const courseId = params.courseId as string;
    const { data: modules, isLoading: isLoadingModules } = useModules(courseId);

    return (
        <div className="max-w-2xl mx-auto space-y-12 pb-20">
            {/* Modules List */}
            {isLoadingModules ? (
                <div className="space-y-8">
                    {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-48 w-full rounded-xl" />
                    ))}
                </div>
            ) : (
                modules?.map((module, index) => (
                    <ModuleSection key={module.id} module={module} index={index} />
                ))
            )}
        </div>
    );
}

function ModuleSection({ module, index }: { module: Module; index: number }) {
    const { data: lessons, isLoading } = useLessons(module.id);

    // Background color changes slightly for every module to distinct them visually
    const bgColors = [
        'bg-indigo-600',
        'bg-purple-600',
        'bg-pink-600',
        'bg-blue-600'
    ];
    const headerColor = bgColors[index % bgColors.length];

    return (
        <div className="space-y-6">
            {/* Module Header */}
            <Card className="border-2 border-b-4 border-gray-200 dark:border-gray-700">
                <CardHeader className={`${headerColor} text-white rounded-t-lg py-4`}>
                    <CardTitle className="text-lg md:text-xl">{tr.courses.modules} {index + 1}: {module.title}</CardTitle>
                    <CardDescription className="text-indigo-100">{module.description}</CardDescription>
                </CardHeader>
            </Card>

            {/* Lessons Path */}
            <div className="relative flex flex-col items-center space-y-4">
                {isLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-16 w-16 rounded-full" />
                        <Skeleton className="h-16 w-16 rounded-full" />
                    </div>
                ) : (
                    lessons?.map((lesson, i) => (
                        <div key={lesson.id} className="relative w-full flex justify-center">
                            {/* Stagger lessons left/right for a "path" look */}
                            <div
                                className=""
                                style={{
                                    transform: `translateX(${Math.sin(i) * 30}px)`
                                }}
                            >
                                <LessonItem lesson={lesson} index={i} />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
