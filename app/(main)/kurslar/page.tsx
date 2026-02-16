'use client';

import { useCourses } from '@/hooks/useContent';
import { CourseCard } from '@/components/course/CourseCard';
import { Skeleton } from '@/components/ui/skeleton';
import { tr } from '@/lib/tr';

export default function CoursesPage() {
    const { data: courses, isLoading } = useCourses();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {tr.courses.title}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Yeni bir yetenek kazanmak için bir kurs seçin.
                </p>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-64 w-full rounded-xl" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses?.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            )}
        </div>
    );
}
