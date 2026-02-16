'use client';

import { DailyQuests } from '@/components/gamification/DailyQuests';
import { StreakDisplay } from '@/components/dashboard/StreakDisplay';
import { XPProgress } from '@/components/dashboard/XPProgress';
import { useGamification } from '@/hooks/useGamification';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardSidebar() {
    const { xpData, streakData, isLoadingXP, isLoadingStreak } = useGamification();

    return (
        <div className="space-y-6 sticky top-24">
            {/* Streak & XP Summary (Compact) */}
            <div className="grid grid-cols-2 gap-4">
                {isLoadingStreak ? <Skeleton className="h-24 w-full" /> : streakData && (
                    <div className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1">
                        <span className="text-2xl">🔥</span>
                        <span className="font-bold text-xl">{streakData.currentStreak}</span>
                        <span className="text-xs text-gray-500 uppercase font-bold">Streak</span>
                    </div>
                )}
                {isLoadingXP ? <Skeleton className="h-24 w-full" /> : xpData && (
                    <div className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1">
                        <span className="text-2xl">⚡</span>
                        <span className="font-bold text-xl">{xpData.totalXP}</span>
                        <span className="text-xs text-gray-500 uppercase font-bold">Total XP</span>
                    </div>
                )}
            </div>

            {/* Daily Quests */}
            <DailyQuests />

            {/* League Preview (Placeholder) */}
            <div className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-4">
                <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">League</h3>
                <div className="flex items-center space-x-3 text-gray-500">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">🛡️</div>
                    <span className="text-sm">Bronze League</span>
                </div>
                <div className="mt-3 text-xs text-center text-indigo-500 font-bold uppercase cursor-pointer hover:underline">
                    View Leaderboard
                </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-400 px-2 justify-center">
                <a href="#" className="hover:text-gray-600">About</a>
                <a href="#" className="hover:text-gray-600">Privacy</a>
                <a href="#" className="hover:text-gray-600">Terms</a>
            </div>
        </div>
    );
}
