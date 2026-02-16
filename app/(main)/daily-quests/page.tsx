'use client';

import { DailyQuests } from '@/components/gamification/DailyQuests';
import { Target, Trophy, Flame, Star } from 'lucide-react';
import { tr } from '@/lib/tr';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DailyQuestsPage() {
    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                    <Target className="w-8 h-8 text-indigo-500" />
                    Günlük Görevler
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Her gün yeni görevleri tamamlayarak ekstra ödüller kazanın ve gelişiminizi hızlandırın.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">Mevcut Seri</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <Flame className="w-6 h-6 text-orange-500" />
                            <span className="text-3xl font-black italic">--</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-100 dark:border-yellow-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold text-yellow-700 dark:text-yellow-300 uppercase tracking-wider">Toplam XP</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <Trophy className="w-6 h-6 text-yellow-500" />
                            <span className="text-3xl font-black italic">--</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">Lig Durumu</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <Star className="w-6 h-6 text-purple-500" />
                            <span className="text-2xl font-bold">Bronze</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="w-full">
                <DailyQuests />
            </div>

            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 border-none text-white shadow-xl">
                <CardContent className="p-8 text-center space-y-4">
                    <h2 className="text-2xl font-bold">Daha Fazla Ödül İster Misin?</h2>
                    <p className="opacity-90 max-w-md mx-auto">
                        Dersleri tamamlamaya devam et! Her ders bitiminde XP kazanırsın ve günlük görev ilerlemen otomatik güncellenir.
                    </p>
                    <div className="pt-4">
                        <button className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-black uppercase text-sm hover:scale-105 transition-transform shadow-lg">
                            Derslere Git
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
