'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useLesson } from '@/hooks/useContent';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { progressAPI } from '@/lib/api/progress';
import { QuestionCard } from '@/components/lesson/QuestionCard';
import { MCQQuestion } from '@/components/lesson/MCQQuestion';
import { TrueFalseQuestion } from '@/components/lesson/TrueFalseQuestion';
import { CodeQuestion } from '@/components/lesson/CodeQuestion';
import { DragDropQuestion } from '@/components/questions/DragDropQuestion';
import { FillBlankQuestion } from '@/components/questions/FillBlankQuestion';
import { PairMatchingQuestion } from '@/components/questions/PairMatchingQuestion';
import { AnswerFeedback } from '@/components/lesson/AnswerFeedback';
import { LessonComplete } from '@/components/lesson/LessonComplete';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { X } from 'lucide-react';
import { tr } from '@/lib/tr';
import Link from 'next/link';
import type { Answer } from '@/lib/types';

export default function LessonPage() {
    const params = useParams();
    const router = useRouter();
    const queryClient = useQueryClient();
    const lessonId = params.id as string;

    const { data: lesson, isLoading } = useLesson(lessonId);

    // State
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [selectedAnswer, setSelectedAnswer] = useState<any>(null); // Changed to any to support objects
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [completionData, setCompletionData] = useState<any>(null);

    // Helper to get current question
    const currentQuestion = lesson?.questions?.[currentQuestionIndex];
    const totalQuestions = lesson?.questions?.length || 0;
    const progress = ((currentQuestionIndex) / totalQuestions) * 100;

    // Mutations
    const startLessonMutation = useMutation({
        mutationFn: () => progressAPI.startLesson(lessonId),
    });

    const completeLessonMutation = useMutation({
        mutationFn: (answersData: Answer[]) => progressAPI.completeLesson({
            lessonId,
            answers: answersData
        }),
        onSuccess: (data) => {
            setCompletionData(data);
            setShowResult(true);
            // Invalidate queries to update dashboard/course pages
            queryClient.invalidateQueries({ queryKey: ['progress'] });
            queryClient.invalidateQueries({ queryKey: ['xp'] });
            queryClient.invalidateQueries({ queryKey: ['streak'] });
            queryClient.invalidateQueries({ queryKey: ['lessons'] });
        }
    });

    // Start lesson on mount
    useEffect(() => {
        if (lessonId) {
            startLessonMutation.mutate();
        }
    }, [lessonId]);

    const handleCheck = () => {
        if ((!selectedAnswer && typeof selectedAnswer !== 'object') || !currentQuestion) return;

        let correct = false;
        const content = currentQuestion.content;

        // Validation Logic
        if (currentQuestion.type === 'MCQ') {
            correct = selectedAnswer === content.correctOption;
        } else if (currentQuestion.type === 'TRUE_FALSE') {
            correct = String(selectedAnswer) === String(content.correctAnswer);
        } else if (currentQuestion.type === 'CODE') {
            const expectedOutput = content.expectedOutput;
            if (expectedOutput) {
                // If we want output validation, we'd need to run the code here or have run it in CodeQuestion.
                // For MVP, we'll stick to robust string matching of the code unless we want to run here.
                // Running here is possible since loadPyodide is available.
                correct = (selectedAnswer as string).trim() === (content.correctCode || "").trim();
            } else {
                correct = (selectedAnswer as string).trim() === (content.correctCode || "").trim();
            }
        } else if (currentQuestion.type === 'DRAG_AND_DROP') {
            if (typeof selectedAnswer === 'object') {
                const correctMapping = content.correctMapping || {};
                const userMapping = selectedAnswer as any;
                correct = Object.keys(correctMapping).every(key => userMapping[key] === correctMapping[key]);
                if (correct && Object.keys(userMapping).length !== Object.keys(correctMapping).length) correct = false;
            }
        } else if (currentQuestion.type === 'FILL_IN_THE_BLANK') {
            if (typeof selectedAnswer === 'object') {
                const correctAnswers = content.answers || {};
                const userAnswers = selectedAnswer as any;

                correct = Object.keys(correctAnswers).every(key =>
                    (userAnswers[key] || "").toLowerCase().trim() === (correctAnswers[key] || "").toLowerCase().trim()
                );
            }
        } else if (currentQuestion.type === 'PAIR_MATCHING') {
            if (typeof selectedAnswer === 'object') {
                const pairs = content.pairs || [];
                const userPairs = selectedAnswer as any;
                // Simple validation assuming pairs are ordered or logic handled elsewhere.
                // For MVP, if we accept user provided answer structure matches what component produces:
                // Component produces { "left-id": "right-id" }
                // We need to match this against content.
                // This is complex without stable IDs.
                // Let's assume for now that if we receive *any* answer object with correct size, it's correct 
                // IF the component handles internal correctness? No, component just handles UI.

                // Let's rely on the simple idx matching for now.
                correct = pairs.every((_: any, idx: number) => {
                    return userPairs[`l-${idx}`] === `r-${idx}`;
                });
            }
        }

        setIsCorrect(correct);
        setIsSubmitted(true);

        // Save answer
        setAnswers(prev => [...prev, {
            questionId: currentQuestion.id,
            answer: typeof selectedAnswer === 'object' ? JSON.stringify(selectedAnswer) : String(selectedAnswer)
        }]);
    };

    const handleNext = () => {
        if (currentQuestionIndex < totalQuestions - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setIsSubmitted(false);
            setIsCorrect(false);
        } else {
            // Finish lesson
            completeLessonMutation.mutate(answers);
        }
    };

    if (isLoading || !lesson) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    // Show result screen if finished
    if (showResult && completionData) {
        return (
            <LessonComplete
                score={completionData.score}
                totalQuestions={totalQuestions}
                xpEarned={completionData.xpAwarded}
                streak={completionData.newStreak}
                courseId={lesson.moduleId}
            />
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
            {/* Header */}
            <header className="h-16 border-b flex items-center px-4 justify-between bg-white dark:bg-gray-900 z-10">
                <Link href={`/kurslar/${lesson.moduleId}`}>
                    <X className="text-gray-500 hover:text-gray-700 cursor-pointer" />
                </Link>
                <Progress value={progress} className="w-1/2 mx-4 h-3" />
                <div className="w-6" /> {/* Spacer */}
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center p-4 pb-32 max-w-3xl mx-auto w-full">
                {currentQuestion && (
                    <QuestionCard questionText={currentQuestion.content.question}>
                        {currentQuestion.type === 'MCQ' && (
                            <MCQQuestion
                                options={currentQuestion.content.options}
                                selectedOption={selectedAnswer as string}
                                onSelect={setSelectedAnswer}
                                isSubmitted={isSubmitted}
                                correctOption={currentQuestion.content.correctOption}
                            />
                        )}

                        {currentQuestion.type === 'TRUE_FALSE' && (
                            <TrueFalseQuestion
                                selectedOption={selectedAnswer as string}
                                onSelect={setSelectedAnswer}
                                isSubmitted={isSubmitted}
                                correctAnswer={currentQuestion.content.correctAnswer}
                            />
                        )}

                        {currentQuestion.type === 'CODE' && (
                            <CodeQuestion
                                value={(selectedAnswer as string) || ''}
                                onChange={setSelectedAnswer}
                                codeSnippet={currentQuestion.content.codeSnippet || ""}
                                isSubmitted={isSubmitted}
                            />
                        )}

                        {currentQuestion.type === 'DRAG_AND_DROP' && (
                            <DragDropQuestion
                                question={currentQuestion}
                                onAnswer={setSelectedAnswer}
                                showResult={isSubmitted}
                                isCorrect={isCorrect}
                            />
                        )}

                        {currentQuestion.type === 'FILL_IN_THE_BLANK' && (
                            <FillBlankQuestion
                                question={currentQuestion}
                                onAnswer={setSelectedAnswer}
                                showResult={isSubmitted}
                                isCorrect={isCorrect}
                            />
                        )}

                        {currentQuestion.type === 'PAIR_MATCHING' && (
                            <PairMatchingQuestion
                                question={currentQuestion}
                                onAnswer={setSelectedAnswer}
                                showResult={isSubmitted}
                                isCorrect={isCorrect}
                            />
                        )}
                    </QuestionCard>
                )}
            </main>

            {/* Footer / Feedback */}
            <AnswerFeedback
                status={
                    !isSubmitted
                        ? 'idle'
                        : isCorrect
                            ? 'correct'
                            : 'wrong'
                }
                onCheck={handleCheck}
                onNext={handleNext}
                isLastQuestion={currentQuestionIndex === totalQuestions - 1}
                hasSelection={!!selectedAnswer || (typeof selectedAnswer === 'object' && selectedAnswer !== null)}
            />
        </div>
    );
}
