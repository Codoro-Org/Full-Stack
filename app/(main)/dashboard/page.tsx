'use client';

import { useCourses } from '@/hooks/useContent';
import { CourseTrack } from '@/components/dashboard/CourseTrack';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { tr } from '@/lib/tr';

export default function DashboardPage() {
    const { data: courses, isLoading } = useCourses();

    // For MVP, we assume the first course is the active one. 
    // In future, user.activeCourseId would determine this.
    const activeCourse = courses && courses.length > 0 ? courses[0] : null;

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-96 w-full" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
            {/* Left Column: Learning Path */}
            <div className="flex flex-col">
                {activeCourse ? (
                    <CourseTrack courseId={activeCourse.id} />
                ) : (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold text-gray-400 mb-4">No courses found</h2>
                        <p className="text-gray-500">Please contact admin to seed content.</p>
                    </div>
                )}
            </div>

            {/* Right Column: Gamification Widgets */}
            <div className="hidden lg:block">
                <DashboardSidebar />
            </div>
        </div>
    );
}
