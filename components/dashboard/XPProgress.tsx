import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';
import type { XPData } from '@/lib/types';
import { tr } from '@/lib/tr';

interface XPProgressProps {
    xpData: XPData;
}

export function XPProgress({ xpData }: XPProgressProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <Trophy className="text-yellow-600" size={24} />
                    <span>{tr.gamification.level} {xpData.level}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600 dark:text-gray-400">
                            {xpData.xpForCurrentLevel} / {xpData.xpForNextLevel} XP
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                            {Math.round(xpData.progressToNextLevel)}%
                        </span>
                    </div>
                    <Progress value={xpData.progressToNextLevel} className="h-3" />
                </div>
                <div className="text-center">
                    <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                        {xpData.totalXP}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                        {tr.dashboard.totalXP}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
