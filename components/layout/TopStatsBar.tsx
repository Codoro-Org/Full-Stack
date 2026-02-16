'use client';

import { useQuery } from '@tanstack/react-query';
import { gamificationAPI } from '@/lib/api/gamification';
import { shopAPI } from '@/lib/api/shop';
import { useAuth } from '@/hooks/useAuth';
import { Trophy, Flame, Coins } from 'lucide-react';
import { Link } from 'lucide-react'; // Wait, standard Next Link
import NextLink from 'next/link';
import { cn } from '@/lib/utils';

export function TopStatsBar() {
    const { user } = useAuth();

    const { data: xpData } = useQuery({
        queryKey: ['xp'],
        queryFn: () => gamificationAPI.getUserXP(),
        enabled: !!user,
        staleTime: 60000,
    });

    const { data: streakData } = useQuery({
        queryKey: ['streak'],
        queryFn: () => gamificationAPI.getUserStreak(),
        enabled: !!user,
        staleTime: 60000,
    });

    const { data: balance } = useQuery({
        queryKey: ['userBalance'],
        queryFn: () => user ? shopAPI.getBalance(user.id) : 0,
        enabled: !!user,
        staleTime: 60000,
    });

    return (
        <div className="flex items-center justify-end space-x-4 md:space-x-6">
            {/* Streak */}
            <div className="flex items-center space-x-2 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 p-2 rounded-xl transition-colors cursor-pointer group">
                <Flame size={24} className={cn("transition-colors", (streakData?.currentStreak || 0) > 0 ? "text-orange-500 fill-orange-500" : "text-gray-300")} />
                <span className={cn("font-bold text-lg", (streakData?.currentStreak || 0) > 0 ? "text-orange-500" : "text-gray-400")}>
                    {streakData?.currentStreak || 0}
                </span>
            </div>

            {/* Coins */}
            <NextLink href="/dukkan">
                <div className="flex items-center space-x-2 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 p-2 rounded-xl transition-colors cursor-pointer group">
                    <Coins size={24} className="text-yellow-400 fill-yellow-400 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-lg text-yellow-500">{balance || 0}</span>
                </div>
            </NextLink>

            {/* XP / Level (Wait no, usually just Streak/Gems/Hearts in Duo) */}
            {/* But we can show it */}
        </div>
    );
}
