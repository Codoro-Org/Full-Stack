'use client';

import { useQuests } from '@/hooks/useQuests';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Circle, Target } from 'lucide-react';

export function DailyQuests() {
    const { quests, isLoading } = useQuests();

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Target className="w-5 h-5 text-indigo-500" />
                        Günlük Görevler
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-16 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-lg" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!quests || quests.length === 0) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="w-5 h-5 text-indigo-500" />
                    Günlük Görevler
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {quests.map((userQuest) => {
                        const { quest, progress, isCompleted } = userQuest;
                        const percent = Math.min(100, (progress / quest.target) * 100);

                        return (
                            <div key={userQuest.id} className="border rounded-lg p-3 space-y-2">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2">
                                        {isCompleted ? (
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-gray-300" />
                                        )}
                                        <div>
                                            <p className={`font-medium text-sm ${isCompleted ? 'text-gray-500 line-through' : ''}`}>
                                                {quest.title}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {quest.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">
                                        +{quest.reward} 🪙
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>{progress} / {quest.target}</span>
                                        <span>{Math.round(percent)}%</span>
                                    </div>
                                    <Progress value={percent} className="h-2" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
