'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

interface PairMatchingQuestionProps {
    question: {
        id: string;
        content: string;
    };
    onAnswer: (answer: any) => void;
    showResult?: boolean;
    isCorrect?: boolean;
}

interface PairItem {
    id: string;
    content: string;
    pairId: string; // ID of the matching item (shared between pairs)
}

interface QuestionContent {
    question: string;
    pairs: { left: string, right: string }[]; // Raw pairs from DB
}

export function PairMatchingQuestion({ question, onAnswer, showResult, isCorrect }: PairMatchingQuestionProps) {
    const [content, setContent] = useState<QuestionContent | null>(null);
    const [leftItems, setLeftItems] = useState<PairItem[]>([]);
    const [rightItems, setRightItems] = useState<PairItem[]>([]);

    const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
    const [selectedRight, setSelectedRight] = useState<string | null>(null);

    const [matchedPairs, setMatchedPairs] = useState<string[]>([]); // Array of pairIds that are matched

    // Attempted matches for visual feedback (can track user's progress)
    // Structure: { leftId: rightId }
    const [connections, setConnections] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        try {
            const parsed = JSON.parse(question.content);
            setContent(parsed);

            // Transform pairs into shuffled lists
            const lefts = parsed.pairs.map((p: any, idx: number) => ({
                id: `l-${idx}`,
                content: p.left,
                pairId: `pair-${idx}`
            }));
            const rights = parsed.pairs.map((p: any, idx: number) => ({
                id: `r-${idx}`,
                content: p.right,
                pairId: `pair-${idx}`
            }));

            // Shuffle function
            const shuffle = (arr: any[]) => [...arr].sort(() => Math.random() - 0.5);

            setLeftItems(shuffle(lefts));
            setRightItems(shuffle(rights));

        } catch (e) {
            console.error("Failed to parse matching question", e);
        }
    }, [question.content]);

    const handleSelect = (side: 'left' | 'right', id: string) => {
        if (showResult) return;

        // If matched already, ignore
        if (isMatched(side, id)) return;

        if (side === 'left') {
            setSelectedLeft(selectedLeft === id ? null : id);
        } else {
            setSelectedRight(selectedRight === id ? null : id);
        }
    };

    // Check for match whenever selections change
    useEffect(() => {
        if (selectedLeft && selectedRight) {
            // Record connection
            const newConnections = { ...connections, [selectedLeft]: selectedRight };
            setConnections(newConnections);
            onAnswer(newConnections);

            // In immediate feedback mode we could check correctness here, 
            // but for inconsistent feedback ("Submit to check") mode, we just visually link them.
            // For this UI, let's just mark them as 'connected' visually.

            // Clear selection
            setSelectedLeft(null);
            setSelectedRight(null);
        }
    }, [selectedLeft, selectedRight]);

    const isConnected = (side: 'left' | 'right', id: string) => {
        if (side === 'left') return connections[id] !== undefined;
        // Check if this right ID is a value in connections
        return Object.values(connections).includes(id);
    };

    const isMatched = (side: 'left' | 'right', id: string) => false; // Simplifying: allow re-selecting

    // Helper to get connected partner ID for coloring
    const getPartnerId = (side: 'left' | 'right', id: string) => {
        if (side === 'left') return connections[id];
        const entry = Object.entries(connections).find(([k, v]) => v === id);
        return entry ? entry[0] : null;
    }

    // Generate specific color for a connection pair (primitive hashing)
    const getConnectionColor = (id1: string | null) => {
        if (!id1) return "border-gray-200 dark:border-gray-700";
        // To ensure consistent color, trace back to the left side key
        // If passed right side ID, we need to find its key. 
        // But simply, we can just use blue for simplicity in MVP.
        return "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20";
    }


    if (!content) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
                {content.question}
            </h3>

            <div className="grid grid-cols-2 gap-8 md:gap-16 relative">
                {/* SVG Lines could go here in absolute overlay */}

                {/* Left Column */}
                <div className="space-y-4">
                    {leftItems.map((item) => {
                        const isSelected = selectedLeft === item.id;
                        const connected = isConnected('left', item.id);

                        return (
                            <div
                                key={item.id}
                                onClick={() => handleSelect('left', item.id)}
                                className={cn(
                                    "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md h-[4.5rem] flex items-center justify-center text-center",
                                    isSelected && "border-indigo-500 ring-2 ring-indigo-200",
                                    !isSelected && !connected && "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-indigo-300",
                                    connected && getConnectionColor(item.id)
                                )}
                            >
                                <span className="font-medium text-sm md:text-base">{item.content}</span>
                            </div>
                        );
                    })}
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                    {rightItems.map((item) => {
                        const isSelected = selectedRight === item.id;
                        const connected = isConnected('right', item.id);

                        return (
                            <div
                                key={item.id}
                                onClick={() => handleSelect('right', item.id)}
                                className={cn(
                                    "p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md h-[4.5rem] flex items-center justify-center text-center",
                                    isSelected && "border-indigo-500 ring-2 ring-indigo-200",
                                    !isSelected && !connected && "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-indigo-300",
                                    connected && getConnectionColor(getPartnerId('right', item.id))
                                )}
                            >
                                <span className="font-medium text-sm md:text-base">{item.content}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <p className="text-center text-sm text-gray-500 italic mt-4">
                Tap an item on the left, then its match on the right.
            </p>

            {showResult && (
                <div className={cn(
                    "mt-6 p-4 rounded-lg flex items-center space-x-3",
                    isCorrect ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                )}>
                    {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                    <span className="font-medium">
                        {isCorrect ? "All pairs matched correctly!" : "Some pairs are incorrect."}
                    </span>
                </div>
            )}
        </div>
    );
}
