'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { parentAPI } from '@/lib/api/parent';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Trophy, Flame, BookOpen, Clock, Calendar } from 'lucide-react';
import { tr } from '@/lib/tr';
import { Skeleton } from '@/components/ui/skeleton';

export default function ChildDetailPage() {
    const params = useParams();
    const router = useRouter();
    const childId = params.childId as string;

    const { data: progress, isLoading, error } = useQuery({
        queryKey: ['childProgress', childId],
        queryFn: () => parentAPI.getChildProgress(childId),
    });

    if (isLoading) {
        return (
            <div className="space-y-8 animate-pulse">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-64 w-full" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-32 w-full" />
                </div>
            </div>
        );
    }

    if (error || !progress) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Hata</h2>
                <p className="text-gray-600 mb-8">Çocuk verileri yüklenirken bir sorun oluştu.</p>
                <Button onClick={() => router.push('/parents')}>Geri Dön</Button>
            </div>
        );
    }

    const { child, stats, progress: lessonsProgress } = progress;

    return (
        <div className="space-y-8 pb-20">
            <Button
                variant="ghost"
                className="gap-2 -ml-2 text-gray-500 hover:text-gray-900"
                onClick={() => router.push('/parents')}
            >
                <ArrowLeft size={18} />
                Tüm Çocuklar
            </Button>

            {/* Profile Header */}
            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 border-none text-white shadow-xl">
                <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8">
                    <Avatar className="w-24 h-24 border-4 border-white/20">
                        <AvatarFallback className="bg-white/10 text-3xl font-bold">
                            {child.displayName.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                    <div className="text-center md:text-left space-y-2">
                        <h1 className="text-4xl font-black">{child.displayName}</h1>
                        <p className="opacity-80 text-lg">{child.age} Yaşında • Öğrenci</p>
                        <div className="flex gap-4 pt-2">
                            <div className="bg-white/20 px-4 py-1 rounded-full text-sm font-bold backdrop-blur-sm">
                                Seviye {Math.floor(stats.totalXP / 100) + 1}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-yellow-100 dark:border-yellow-900/30">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
                            <Trophy className="text-yellow-600 w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Toplam XP</p>
                            <p className="text-2xl font-black text-gray-900 dark:text-white">{stats.totalXP}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-2 border-orange-100 dark:border-orange-900/30">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl">
                            <Flame className="text-orange-600 w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Seri (Gün)</p>
                            <p className="text-2xl font-black text-gray-900 dark:text-white">{stats.currentStreak}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-2 border-indigo-100 dark:border-indigo-900/30">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
                            <BookOpen className="text-indigo-600 w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Tamamlanan Ders</p>
                            <p className="text-2xl font-black text-gray-900 dark:text-white">{stats.completedLessons}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Detailed Progress Table/List */}
            <Card>
                <CardHeader>
                    <CardTitle>Ders İlerleme Detayı</CardTitle>
                    <CardDescription>Tamamlanan ve devam eden tüm derslerin dökümü.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {lessonsProgress && lessonsProgress.length > 0 ? (
                            lessonsProgress.map((p: any) => (
                                <div key={p.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-lg ${p.status === 'COMPLETED' ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                                            {p.status === 'COMPLETED' ? <Trophy size={20} /> : <Clock size={20} />}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white">{p.lesson.title}</p>
                                            <p className="text-xs text-gray-500">{p.lesson.module.course.title}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-indigo-600">%{p.score || 0}</p>
                                        <p className="text-[10px] text-gray-400">
                                            {p.completedAt ? new Date(p.completedAt).toLocaleDateString('tr-TR') : 'Tamamlanmadı'}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 text-gray-500 bg-gray-50 dark:bg-gray-800/50 rounded-xl border-dashed border-2">
                                <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                                <p>Henüz ders aktivitesi bulunmuyor.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
