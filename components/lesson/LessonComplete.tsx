import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, ArrowRight, Flame, Star } from 'lucide-react';
import Link from 'next/link';
import { tr } from '@/lib/tr';
import { motion } from 'framer-motion';

interface LessonCompleteProps {
    score: number;
    totalQuestions: number;
    xpEarned: number;
    streak: number;
    courseId: string;
}

export function LessonComplete({
    score,
    totalQuestions,
    xpEarned,
    streak,
    courseId
}: LessonCompleteProps) {
    const percentage = Math.round((score / totalQuestions) * 100);

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950">
            <Card className="w-full max-w-md text-center border-0 shadow-2xl">
                <CardHeader>
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="mx-auto bg-yellow-100 p-6 rounded-full mb-4"
                    >
                        <Trophy className="w-16 h-16 text-yellow-600" />
                    </motion.div>
                    <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        {tr.completion.lessonCompleted}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl">
                            <div className="text-indigo-600 dark:text-indigo-400 font-bold text-xl mb-1">
                                +{xpEarned} XP
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                {tr.completion.xpEarned}
                            </div>
                        </div>

                        <div className="bg-orange-50 dark:bg-orange-900/30 p-4 rounded-xl">
                            <div className="flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-xl mb-1">
                                <Flame size={20} className="mr-1" />
                                {streak}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                {tr.completion.streakUpdated}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            {tr.completion.score}: {percentage}%
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="bg-green-500 h-3 rounded-full"
                            />
                        </div>
                    </div>

                    <Link href={`/kurslar/${courseId}`}>
                        <Button size="lg" className="w-full text-lg font-bold">
                            {tr.completion.continue}
                            <ArrowRight className="ml-2" size={20} />
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
