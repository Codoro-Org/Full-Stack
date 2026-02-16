import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Course } from '@/lib/types';
import { tr } from '@/lib/tr';
import { BookOpen, Star, ChevronRight } from 'lucide-react';

interface CourseCardProps {
    course: Course & { progress?: number, completedLessons?: number, totalLessons?: number };
}

export function CourseCard({ course }: CourseCardProps) {
    // Determine colors based on course id hash or random for variety, or static for now
    // Let's use a nice Indigo theme for all for consistency, or alternate.

    const progress = course.progress || 0;
    const isStarted = progress > 0;

    return (
        <div className="group relative">
            {/* 3D Shadow Element */}
            <div className="absolute inset-0 bg-gray-900/10 dark:bg-black/50 rounded-2xl translate-y-2 translate-x-0 group-hover:translate-y-3 transition-transform rounded-b-3xl"></div>

            <Card className="relative border-2 border-gray-200 dark:border-gray-700 overflow-hidden transition-transform group-hover:-translate-y-1 duration-200 rounded-2xl">
                {/* Header Color Band */}
                <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 p-6 flex items-start justify-between relative overflow-hidden">
                    <div className="text-white z-10">
                        <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                            {tr.courses.title}
                        </span>
                    </div>
                    {/* Decorative Icon */}
                    <BookOpen className="text-white/20 w-32 h-32 absolute -right-6 -bottom-6 -rotate-12" />
                </div>

                <CardContent className="pt-6 pb-2">
                    <h3 className="text-xl font-extrabold text-gray-800 dark:text-gray-100 mb-2 line-clamp-1">
                        {course.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
                        {course.description}
                    </p>

                    {/* Progress Section */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-gray-400 uppercase">
                            <span>{tr.gamification.progress}</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500 transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="pt-4 pb-6">
                    <Link href={`/kurslar/${course.id}`} className="w-full">
                        <Button
                            className="w-full font-extrabold uppercase tracking-widest btn-duo-green"
                            size="lg"
                        >
                            {isStarted ? tr.courses.continue : tr.courses.start}
                            <ChevronRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
