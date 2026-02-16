'use client';

import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useAuth } from '@/hooks/useAuth';
import { tr } from '@/lib/tr';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Crown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function LeaderboardPage() {
    const { leaderboard, isLoading } = useLeaderboard();
    const { user: currentUser } = useAuth();

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <Skeleton className="h-12 w-48 mb-6" />
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Skeleton key={i} className="h-16 w-full rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (!leaderboard) return null;

    const { league, entries, userRank } = leaderboard;

    const getRankIcon = (rank: number) => {
        if (rank === 1) return <Crown className="w-6 h-6 text-yellow-500" />;
        if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
        if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
        return <span className="text-lg font-bold text-gray-500 w-6 text-center">{rank}</span>;
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2 mb-2">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                    {tr.leaderboard?.title || 'Liderlik Tablosu'}
                </h1>
                <Badge variant="secondary" className="text-lg px-4 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                    {league} Ligi
                </Badge>
                {userRank > 0 && (
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Sıralaman: <span className="font-bold text-indigo-600">{userRank}.</span>
                    </p>
                )}
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        {entries.map((entry: any, index: number) => {
                            const rank = index + 1;
                            const isCurrentUser = entry.userId === currentUser?.id;

                            return (
                                <div
                                    key={entry.userId}
                                    className={`flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${isCurrentUser ? 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-l-indigo-500' : ''
                                        }`}
                                >
                                    <div className="flex-shrink-0 w-12 flex justify-center">
                                        {getRankIcon(rank)}
                                    </div>

                                    <Avatar className="h-10 w-10 border-2 border-white dark:border-gray-700 shadow-sm mr-4">
                                        <AvatarImage src={entry.user.profile?.avatarUrl} />
                                        <AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold">
                                            {entry.user.profile?.displayName?.[0] || 'U'}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="flex-grow min-w-0">
                                        <p className={`font-semibold truncate ${isCurrentUser ? 'text-indigo-700 dark:text-indigo-300' : 'text-gray-900 dark:text-white'
                                            }`}>
                                            {entry.user.profile?.displayName || 'Kullanıcı'}
                                            {isCurrentUser && <span className="ml-2 text-xs bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-full">Sen</span>}
                                        </p>
                                    </div>

                                    <div className="flex-shrink-0 text-right">
                                        <span className="font-bold text-gray-900 dark:text-white text-lg">
                                            {entry.xp}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">XP</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
