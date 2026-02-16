import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { tr } from '@/lib/tr';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export type FeedbackStatus = 'idle' | 'correct' | 'wrong';

interface AnswerFeedbackProps {
    status: FeedbackStatus;
    onCheck: () => void;
    onNext: () => void;
    isLastQuestion: boolean;
    hasSelection: boolean;
}

export function AnswerFeedback({ status, onCheck, onNext, isLastQuestion, hasSelection }: AnswerFeedbackProps) {
    // Determine styles based on status
    const isIdle = status === 'idle';
    const isCorrect = status === 'correct';
    const isWrong = status === 'wrong';

    return (
        <div className={cn(
            "fixed bottom-0 left-0 right-0 p-4 pb-8 md:p-6 border-t-2 z-50 transition-colors duration-300",
            isIdle && "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800",
            isCorrect && "bg-[#d7ffb8] dark:bg-[#072b07] border-transparent",
            isWrong && "bg-[#ffdfe0] dark:bg-[#2e0606] border-transparent"
        )}>
            <div className="container mx-auto max-w-4xl flex items-center justify-between">

                {/* Message Area (Hidden when idle) */}
                <div className="flex items-center space-x-4">
                    {!isIdle && (
                        <div className="flex items-center space-x-4 animate-in slide-in-from-bottom-2 fade-in duration-300">
                            <div className={cn(
                                "flex items-center justify-center w-12 h-12 rounded-full",
                                isCorrect ? "bg-white text-[#58cc02]" : "bg-white text-[#ff4b4b]"
                            )}>
                                {isCorrect ? <CheckCircle size={32} fill="currentColor" className="text-white" /> : <XCircle size={32} fill="currentColor" className="text-white" />}
                            </div>

                            <div>
                                <h3 className={cn("text-xl font-extrabold", isCorrect ? "text-[#58cc02]" : "text-[#ff4b4b]")}>
                                    {isCorrect ? tr.lesson.excellent : tr.lesson.incorrect}
                                </h3>
                                {/* Optional additional feedback text can go here */}
                            </div>
                        </div>
                    )}
                    {/* Placeholder for layout stability if needed, or just let it be empty */}
                </div>

                {/* Action Button */}
                <div className="w-full md:w-auto md:min-w-[150px]">
                    {isIdle ? (
                        <Button
                            size="lg"
                            onClick={onCheck}
                            disabled={!hasSelection}
                            className={cn(
                                "w-full md:w-auto min-w-[150px] font-extrabold text-sm uppercase tracking-widest",
                                hasSelection
                                    ? "btn-duo-green" // Custom class from globals.css
                                    : "bg-gray-200 text-gray-400 border-b-4 border-gray-300 pointer-events-none rounded-xl"
                            )}
                        >
                            {tr.lesson?.check || "CONTROLLA"} {/* check translation key */}
                        </Button>
                    ) : (
                        <Button
                            size="lg"
                            onClick={onNext}
                            className={cn(
                                "w-full md:w-auto min-w-[150px] font-extrabold text-sm uppercase tracking-widest",
                                isCorrect
                                    ? "btn-duo-green"
                                    : "btn-duo-red"
                            )}
                        >
                            {isLastQuestion ? tr.lesson.finish : tr.lesson.next}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
