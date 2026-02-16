'use client';

import { useAuth } from '@/hooks/useAuth';
import { useGamification } from '@/hooks/useGamification';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { tr } from '@/lib/tr';
import { User, Trophy, Flame, Calendar, BookOpen, Settings } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { StreakDisplay } from '@/components/dashboard/StreakDisplay';

export default function ProfilePage() {
    const { xpData, streakData, isLoadingXP, isLoadingStreak } = useGamification();
    const { data: progressData } = useProgress();

    // Placeholder user data since we don't have a full user fetch hook yet beyond auth context
    // In a real app, useAuth would return the full user profile or we'd fetch it
    const { logout } = useAuth();

    // Mock user for MVP display
    const user = {
        displayName: "Öğrenci",
        email: "ogrenci@codoro.com",
        initials: "Ö"
    };

    const totalCompletedLessons = progressData?.reduce((sum, course) => sum + course.completedLessons, 0) || 0;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Profile Header */}
            <Card className="border-2 border-indigo-100 dark:border-indigo-900 bg-gradient-to-r from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900">
                <CardContent className="flex flex-col md:flex-row items-center gap-6 p-8">
                    <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                        <AvatarImage src="" />
                        <AvatarFallback className="text-3xl bg-indigo-600 text-white">
                            {user.initials}
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 text-center md:text-left space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {user.displayName}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">
                            {tr.profile.title}
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <Badge variant="secondary" className="px-3 py-1">
                                {tr.gamification.level} {xpData?.level || 1}
                            </Badge>
                            <Badge variant="outline" className="px-3 py-1">
                                {tr.dashboard.totalXP}: {xpData?.totalXP || 0}
                            </Badge>
                        </div>
                    </div>

                    <Button variant="outline" size="icon">
                        <Settings className="w-5 h-5" />
                    </Button>
                </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Streak Stats */}
                {isLoadingStreak ? (
                    <Skeleton className="h-48" />
                ) : streakData ? (
                    <StreakDisplay streakData={streakData} />
                ) : null}

                {/* Learning Stats */}
                <Card>
                    <CardHeader>
                        <CardTitle>{tr.profile.stats}</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
                            <span className="text-2xl font-bold">{xpData?.totalXP || 0}</span>
                            <span className="text-xs text-gray-500">Top XP</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <BookOpen className="w-8 h-8 text-indigo-500 mb-2" />
                            <span className="text-2xl font-bold">{totalCompletedLessons}</span>
                            <span className="text-xs text-gray-500">{tr.dashboard.completedLessons}</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <Flame className="w-8 h-8 text-orange-500 mb-2" />
                            <span className="text-2xl font-bold">{streakData?.currentStreak || 0}</span>
                            <span className="text-xs text-gray-500">{tr.dashboard.currentStreak}</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <Calendar className="w-8 h-8 text-green-500 mb-2" />
                            <span className="text-2xl font-bold">{new Date().toLocaleDateString('tr-TR')}</span>
                            <span className="text-xs text-gray-500">Katılım</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Achievements / Heatmap (Placeholder for now) */}
            <Card>
                <CardHeader>
                    <CardTitle>Aktivite</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-32 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg text-gray-400">
                        Aktivite grafiği yakında (Heatmap)
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
