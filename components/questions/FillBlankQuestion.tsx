'use client';

import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

interface FillBlankQuestionProps {
    question: {
        id: string;
        content: string; // JSON
    };
    onAnswer: (answer: any) => void;
    showResult?: boolean;
    isCorrect?: boolean;
}

interface QuestionContent {
    text: string; // "The variable name is {0} and value is {1}"
    blanks: string[]; // Correct answers ["foo", "bar"] - used for validation length mainly?
    // Actually for UI validation we might just need to know how many inputs to generate.
    // Let's assume text format uses {0}, {1} placeholders.
}

export function FillBlankQuestion({ question, onAnswer, showResult, isCorrect }: FillBlankQuestionProps) {
    const [content, setContent] = useState<QuestionContent | null>(null);
    const [answers, setAnswers] = useState<{ [key: string]: string }>({});
    const [parts, setParts] = useState<(string | number)[]>([]);

    useEffect(() => {
        try {
            const parsed = JSON.parse(question.content);
            setContent(parsed);

            // Parse text to separate strings and placeholders
            // e.g. "Var {0} = 10" -> ["Var ", 0, " = 10"]
            const regex = /\{(\d+)\}/g;
            const split = parsed.text.split(regex);
            // Result of split on "A {0} B" is ["A ", "0", " B"]
            // We need to map digits to numbers to identify them as inputs
            const newParts = split.map((part: string) => {
                if (/^\d+$/.test(part)) {
                    return parseInt(part, 10);
                }
                return part;
            });
            setParts(newParts);

        } catch (e) {
            console.error("Failed to parse fill blank content", e);
        }
    }, [question.content]);

    const handleInputChange = (index: number, value: string) => {
        const newAnswers = { ...answers, [index.toString()]: value };
        setAnswers(newAnswers);
        onAnswer(newAnswers);
    };

    if (!content) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
                Fill in the blanks:
            </h3>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 leading-loose text-lg">
                {parts.map((part, idx) => {
                    if (typeof part === 'number') {
                        return (
                            <span key={idx} className="inline-block mx-1">
                                <Input
                                    type="text"
                                    className={cn(
                                        "inline-block w-32 text-center font-mono h-9 border-b-2 border-t-0 border-x-0 rounded-none focus:ring-0 px-1 bg-gray-50 dark:bg-gray-900",
                                        showResult
                                            ? isCorrect
                                                ? "border-green-500 text-green-600"
                                                : "border-red-500 text-red-600"
                                            : "border-indigo-300 focus:border-indigo-600"
                                    )}
                                    placeholder="..."
                                    value={answers[part.toString()] || ''}
                                    onChange={(e) => handleInputChange(part, e.target.value)}
                                    disabled={showResult}
                                    autoComplete="off"
                                />
                            </span>
                        );
                    }
                    return <span key={idx} className="text-gray-700 dark:text-gray-300">{part}</span>;
                })}
            </div>

            {showResult && (
                <div className={cn(
                    "mt-6 p-4 rounded-lg flex items-center space-x-3",
                    isCorrect ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                )}>
                    {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                    <span className="font-medium">
                        {isCorrect ? "Perfect match!" : "Not quite. Check your spelling and syntax."}
                    </span>
                </div>
            )}
        </div>
    );
}
