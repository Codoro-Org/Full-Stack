import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Trophy, Flame, BookOpen, ChevronRight } from 'lucide-react';
import type { ChildProgress } from '@/lib/types';
import { tr } from '@/lib/tr';

interface ChildProgressCardProps {
    childProgress: ChildProgress;
}

export function ChildProgressCard({ childProgress }: ChildProgressCardProps) {
    const { child, totalXP, level, currentStreak, completedLessons, recentActivity } = childProgress;
    const childId = child.id;

    return (
        <Link href={`/parents/${childId}`}>
            <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-indigo-100 text-indigo-700">
                            {child.profile?.displayName?.charAt(0) || "Ç"}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <CardTitle className="text-lg group-hover:text-indigo-600 transition-colors">
                            {child.profile?.displayName || child.email}
                        </CardTitle>
                        <p className="text-sm text-gray-500">{child.email}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <Badge variant="outline">
                            Lv {level}
                        </Badge>
                        <ChevronRight size={14} className="text-gray-400 group-hover:text-indigo-500 transition-colors" />
                    </div>
                </CardHeader>

                <CardContent className="space-y-4">
                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                            <div className="flex justify-center mb-1"><Trophy size={16} className="text-yellow-600" /></div>
                            <div className="font-bold">{totalXP}</div>
                            <div className="text-xs text-gray-500">XP</div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                            <div className="flex justify-center mb-1"><Flame size={16} className="text-orange-500" /></div>
                            <div className="font-bold">{currentStreak}</div>
                            <div className="text-xs text-gray-500">{tr.gamification.streak}</div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                            <div className="flex justify-center mb-1"><BookOpen size={16} className="text-indigo-500" /></div>
                            <div className="font-bold">{completedLessons}</div>
                            <div className="text-xs text-gray-500">Ders</div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Son Aktivite</h4>
                        {recentActivity && recentActivity.length > 0 ? (
                            <div className="space-y-2">
                                {recentActivity.slice(0, 3).map((activity: any) => (
                                    <div key={activity.id} className="flex items-center justify-between text-sm bg-gray-50 dark:bg-gray-800 p-2 rounded">
                                        <span>Ders tamamlandı</span>
                                        <span className="text-green-600 font-medium">+{activity.score} Puan</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-sm text-gray-500 italic">Henüz aktivite yok</div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
