'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Code2, CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function DemoPage() {
    const [answer, setAnswer] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    const checkAnswer = () => {
        const correct = answer.trim() === 'print("Merhaba")';
        setIsCorrect(correct);
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
            {/* Nav */}
            <header className="h-16 border-b bg-white dark:bg-gray-900 px-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                    <ArrowLeft size={20} />
                    <span>Ana Sayfaya Dön</span>
                </Link>
                <div className="flex-1 max-w-md mx-8">
                    <Progress value={66} className="h-2" />
                </div>
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    ?
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-4 text-center">
                        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-200">
                            <Code2 size={32} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Kodlama Denemesi
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            Ekrana "Merhaba" yazdırmak için gerekli Python kodunu yazın.
                        </p>
                    </div>

                    <Card className="border-2 border-indigo-100 dark:border-indigo-900 overflow-hidden shadow-xl">
                        <div className="bg-gray-900 p-4 border-b border-gray-800 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <span className="text-xs text-gray-500 font-mono ml-4">main.py</span>
                        </div>
                        <CardContent className="p-0">
                            <textarea
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                disabled={submitted}
                                className="w-full h-48 bg-gray-900 text-indigo-300 font-mono p-6 resize-none focus:outline-none text-lg leading-relaxed"
                                placeholder="# Kodunuzu buraya yazın..."
                                spellCheck={false}
                            />
                        </CardContent>
                    </Card>

                    {submitted && (
                        <div className={`p-4 rounded-xl flex items-center gap-4 animate-in zoom-in-95 duration-300 ${isCorrect ? 'bg-green-50 border-2 border-green-200 text-green-700' : 'bg-red-50 border-2 border-red-200 text-red-700'}`}>
                            {isCorrect ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
                            <div>
                                <p className="font-bold text-lg">{isCorrect ? 'Harika! Doğru cevap.' : 'Maalesef yanlış.'}</p>
                                <p className="text-sm opacity-90">{isCorrect ? 'Python\'da print fonksiyonunu kullanmayı öğrendin.' : 'Küçük bir hata yapmış olabilirsin. Tekrar dene!'}</p>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-4">
                        {!submitted ? (
                            <Button
                                onClick={checkAnswer}
                                size="lg"
                                className="px-12 py-6 text-lg font-bold shadow-lg shadow-indigo-100 dark:shadow-none"
                                disabled={!answer.trim()}
                            >
                                Kontrol Et
                            </Button>
                        ) : (
                            <>
                                <Button
                                    variant="outline"
                                    onClick={() => { setSubmitted(false); setAnswer(''); }}
                                    size="lg"
                                    className="px-12 py-6 text-lg font-bold"
                                >
                                    Tekrar Dene
                                </Button>
                                <Link href="/kayit">
                                    <Button
                                        size="lg"
                                        className="btn-duo-green px-12 py-6 text-lg font-bold shadow-lg shadow-green-100 dark:shadow-none"
                                    >
                                        Hemen Kaydol
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="h-20 bg-white dark:bg-gray-900 border-t flex items-center justify-center text-gray-400 text-sm">
                Codoro Demo Deneyimi - © 2026
            </footer>
        </div>
    );
}
