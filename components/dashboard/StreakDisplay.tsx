'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame } from 'lucide-react';
import { tr } from '@/lib/tr';
import type { StreakData } from '@/lib/types';
import { motion } from 'framer-motion';

interface StreakDisplayProps {
    streakData: StreakData;
}

export function StreakDisplay({ streakData }: StreakDisplayProps) {
    const { currentStreak, longestStreak } = streakData;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <Flame className="text-orange-500" size={24} />
                    <span>{tr.gamification.streak}</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-around">
                    {/* Current Streak */}
                    <div className="text-center">
                        <motion.div
                            className="text-4xl font-bold text-orange-600 dark:text-orange-400"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 0.5, repeat: currentStreak > 0 ? Infinity : 0, repeatDelay: 2 }}
                        >
                            {currentStreak}
                        </motion.div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {tr.dashboard.currentStreak}
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500">
                            {currentStreak} {tr.dashboard.days}
                        </div>
                    </div>

                    {/* Separator */}
                    <div className="h-16 w-px bg-gray-200 dark:bg-gray-700" />

                    {/* Longest Streak */}
                    <div className="text-center">
                        <div className="text-4xl font-bold text-gray-600 dark:text-gray-400">
                            {longestStreak}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {tr.profile.longestStreak}
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500">
                            {longestStreak} {tr.dashboard.days}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
